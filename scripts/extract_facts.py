"""Write the facts block for chosen laws (atlas-law-page-spec v0.2, section 6).

For each law: read its stored source text, ask Sonnet for the facts, check every value against the text,
match related laws to rows we hold, and store the result in bill_facts. Laws whose text and status are
unchanged since their last run are skipped. A reviewer's overrides are kept. After a run, any
model-written "what it does" sentence that appears on more than three laws (laws with identical source
texts count once) is moved to the review list.

Two ways to run the model:
- Direct (default): one streamed request per law, several at once. Results in minutes; full price.
- Message Batches (--batch-submit, then --batch-collect): half price, results within 24 hours (usually
  within one). Submit writes a manifest; collect waits for the batch and stores each result exactly as a
  direct run would. Batches don't accept server-side refusal fallbacks, so a refusal is just reported.

Writes to the database in DATABASE_URL, or --dsn. Never point it at prod without approval.

    # Cost estimate only (counts tokens, no extraction):
    venv/Scripts/python scripts/extract_facts.py --ids 129517 130140 --estimate
    # Direct: extract and print, write nothing / extract and store:
    venv/Scripts/python scripts/extract_facts.py --ids 129517 --dry-run
    venv/Scripts/python scripts/extract_facts.py --ids 129517 130140 135316 107258 133274
    # Batch: submit, then collect (waits for the batch to end):
    venv/Scripts/python scripts/extract_facts.py --ids-file pilot.txt --batch-submit runs/pilot
    venv/Scripts/python scripts/extract_facts.py --batch-collect runs/pilot/manifest.json --save-raw runs/pilot/raw
"""
from __future__ import annotations

import argparse
import asyncio
import json
import os
import sys
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

# List prices per million tokens (input, output), first-party API, 2026-11. Batches cost half.
PRICES = {"claude-sonnet-5-5": (2.00, 10.00), "claude-haiku-5-5": (0.10, 0.50)}
PRICE_IN, PRICE_OUT = PRICES["claude-sonnet-5-5"]
BATCH_DISCOUNT = 0.5


def _cost(tin: int, tout: int, batch: bool = False) -> float:
    return (tin / 1e6 * PRICE_IN + tout / 1e6 * PRICE_OUT) * (BATCH_DISCOUNT if batch else 1)


@dataclass
class Prep:
    """One law ready for extraction: what the model reads and what the result is stored against."""
    bill: object
    text: str
    place: str
    src_hash: str
    proposed: bool


async def main(args) -> None:
    from sqlalchemy import select

    from app.database import AsyncSessionLocal as async_session
    from app.facts.extractor import SYSTEM, FactsExtractor, FactsResult, _user_prompt, parse_message
    from app.facts.relations import resolve_relations
    from app.facts.schema import FACTS_MODEL, FACTS_VERSION, OUTPUT_SCHEMA
    from app.facts.store import needs_extraction, text_hash
    from app.facts.validate import find_repeated_sentences, validate_facts
    from app.models import Bill, BillFacts, BillText
    from app.classification.sonnet_extractor import REGION_LABELS

    extractor = FactsExtractor(**({"model": args.model} if args.model else {}), effort=args.effort)
    totals = {"in": 0, "out": 0}

    # One short database session per step. A model call can run for minutes on a long law, and an idle
    # connection held across it gets closed under us, so nothing holds a connection while the model works.
    async def prepare(bill_id: int, out, *, check_changed: bool = True) -> Prep | None:
        async with async_session() as db:
            bill = await db.get(Bill, bill_id)
            text_row = await db.get(BillText, bill_id)
            row = await db.get(BillFacts, bill_id)
        if bill is None:
            out(f"{bill_id}: no such law")
            return None
        text = (text_row.text if text_row else None) or ""
        if len(text.strip()) < 200:
            # Too little to read facts from: Brazil's Câmara rows hold only the ementa. Fall back to
            # everything we hold, and say so.
            text = "\n".join(x for x in (bill.title_native, bill.title, bill.description, text) if x)
            out(f"{bill_id}: short source text ({len(text)} chars); using what we hold")
        src_hash = text_hash(text)
        if check_changed and not args.force and not needs_extraction(
                row, source_hash=src_hash, status=bill.status, version=FACTS_VERSION):
            out(f"{bill_id}: unchanged since last run; skipped")
            return None
        proposed = (bill.status or "").lower() not in ("enacted", "adopted", "signed", "repealed", "superseded")
        return Prep(bill=bill, text=text, place=_place(bill, REGION_LABELS), src_hash=src_hash, proposed=proposed)

    def body(p: Prep) -> dict:
        b = p.bill
        return extractor.params(place=p.place, number=b.bill_number, title=b.title, status=b.status,
                                text=p.text, common_name=b.short_title)

    async def finish(p: Prep, res: FactsResult, out, *, batch: bool = False) -> None:
        """Validate one model result and store it (the same for direct, batch and re-validation runs)."""
        bill = p.bill
        totals["in"] += res.input_tokens
        totals["out"] += res.output_tokens
        if res.raw is None:
            out(f"{bill.id}: FAILED ({res.error})")
            return
        # Keep the raw reply on disk too, so a failure after this point never costs a second model call.
        if args.save_raw and not args.from_raw:
            Path(args.save_raw).mkdir(parents=True, exist_ok=True)
            (Path(args.save_raw) / f"{bill.id}.json").write_text(json.dumps(res.raw, ensure_ascii=False), encoding="utf-8")
        if res.raw.get("source_check") == "not_this_law":
            # The stored text is not this law: store nothing (the page keeps its current summary) and list it
            # for text repair.
            out(f"{bill.id}: NOT THIS LAW - the stored text is something else; no facts stored (needs text repair)")
            if args.not_this_law_file and not args.dry_run:
                with open(args.not_this_law_file, "a", encoding="utf-8") as fh:
                    fh.write(f"{bill.id}\n")
            if not args.dry_run:
                async with async_session() as db:
                    row = await db.get(BillFacts, bill.id)
                    if row is not None:
                        await db.delete(row)
                        await db.commit()
            return
        facts, rejects = validate_facts(res.raw, p.text, proposed=p.proposed, known_names=[bill.short_title])
        async with async_session() as db:
            facts["relations"] = await resolve_relations(db, facts["relations"], region=bill.region, self_id=bill.id)
        out(f"\n=== {bill.id} {bill.bill_number} ({p.place}) · {res.input_tokens:,} in / {res.output_tokens:,} out"
            f" · ${_cost(res.input_tokens, res.output_tokens, batch):.3f}")
        if args.show:
            out(json.dumps({k: v for k, v in facts.items() if v}, ensure_ascii=False, indent=1)[:args.show])
        for r in rejects:
            out(f"  REJECTED {r['field']}[{r['index']}]: {r['reason']} :: {json.dumps(r['value'], ensure_ascii=False)[:160]}")
        if args.dry_run:
            return
        async with async_session() as db:
            row = await db.get(BillFacts, bill.id)
            if row is None:
                row = BillFacts(bill_id=bill.id)
                db.add(row)
            elif row.review_state == "reviewed":
                row.review_state = "automated"  # the text or status changed after review
            row.facts, row.rejected = facts, rejects
            row.source_text_hash, row.status_at_extraction = p.src_hash, bill.status
            row.facts_version, row.model = FACTS_VERSION, res.model
            if not args.from_raw:  # a re-validation keeps the original run's usage and time
                row.input_tokens, row.output_tokens = res.input_tokens, res.output_tokens
                row.generated_at = datetime.now(timezone.utc)
            await db.commit()

    def printer():
        lines: list[str] = []
        return lines, (lambda *a: lines.append(" ".join(str(x) for x in a)))

    ids = _ids(args)

    # ── Batch: submit ──
    if args.batch_submit:
        run_dir = Path(args.batch_submit)
        run_dir.mkdir(parents=True, exist_ok=True)
        preps = []
        for bill_id in ids:
            lines, out = printer()
            p = await prepare(bill_id, out)
            if lines:
                print("\n".join(lines))
            if p:
                preps.append(p)
        # Different laws holding the identical text is a broken text, not a shortcut: the test case was three
        # states' mercury-switch bills all holding one industry web page about Maine, and Rhode Island bills
        # holding the legislature's site menu. Skip every copy and list them for text repair; their pages keep
        # the summary they have.
        by_hash: dict[str, list] = {}
        for p in preps:
            by_hash.setdefault(p.src_hash, []).append(p)
        shared = [g for g in by_hash.values() if len(g) > 1]
        if shared:
            repair = run_dir / "shared_text_skipped.txt"
            repair.write_text("\n".join(" ".join(str(p.bill.id) for p in g) for g in shared) + "\n", encoding="utf-8")
            print(f"Skipped {sum(len(g) for g in shared)} laws in {len(shared)} groups that share an identical text "
                  f"(needs text repair): {repair}")
        keep = [g[0] for g in by_hash.values() if len(g) == 1]
        requests = [{"custom_id": str(p.bill.id), "params": body(p)} for p in keep]
        manifest_ids = [{"id": p.bill.id, "src_hash": p.src_hash} for p in keep]
        if not requests:
            print("Nothing to submit.")
            return
        # A batch holds at most 256 MB, so long runs go in parts: by count and by request size.
        parts, cur, cur_bytes = [], [], 0
        for req, mid in zip(requests, manifest_ids):
            size = len(json.dumps(req, ensure_ascii=False).encode("utf-8"))
            if cur and (len(cur) >= args.batch_size or cur_bytes + size > 150_000_000):
                parts.append(cur)
                cur, cur_bytes = [], 0
            cur.append((req, mid))
            cur_bytes += size
        parts.append(cur)
        for n, part in enumerate(parts, 1):
            batch = await extractor._client.messages.batches.create(requests=[r for r, _ in part])
            manifest = {"batch_id": batch.id, "created_at": datetime.now(timezone.utc).isoformat(),
                        "model": extractor.model, "effort": extractor.effort, "laws": [m for _, m in part]}
            name = "manifest.json" if len(parts) == 1 else f"manifest_{n}.json"
            (run_dir / name).write_text(json.dumps(manifest, indent=1), encoding="utf-8")
            print(f"Submitted batch {batch.id} with {len(part)} laws. Manifest: {run_dir / name}")
        return

    # ── Batch: collect ──
    if args.batch_collect:
        manifest = json.loads(Path(args.batch_collect).read_text(encoding="utf-8"))
        client = extractor._client
        while True:
            b = await client.messages.batches.retrieve(manifest["batch_id"])
            c = b.request_counts
            print(f"{datetime.now():%H:%M:%S} {b.processing_status}: {c.succeeded} succeeded, {c.errored} errored, "
                  f"{c.processing} processing", flush=True)
            if b.processing_status == "ended" or args.no_wait:
                break
            await asyncio.sleep(60)
        if b.processing_status != "ended":
            return
        expected = {str(x["id"]): x["src_hash"] for x in manifest["laws"]}
        results = [r async for r in await client.messages.batches.results(manifest["batch_id"])]
        for r in results:
            lines, out = printer()
            # Don't re-check "unchanged": the batch was submitted because the law needed it.
            p = await prepare(int(r.custom_id), out, check_changed=False)
            if p and p.src_hash != expected.get(r.custom_id):
                out(f"{r.custom_id}: source text changed since submission; result not stored")
                p = None
            if p:
                if r.result.type == "succeeded":
                    await finish(p, parse_message(r.result.message), out, batch=True)
                else:
                    detail = getattr(getattr(r.result, "error", None), "error", None)
                    out(f"{r.custom_id}: FAILED (batch {r.result.type}{': ' + detail.type if detail else ''})")
            print("\n".join(lines), flush=True)
        await _finish_run(args, async_session, select, BillFacts, find_repeated_sentences, totals, batch=True)
        return

    # ── Direct (and estimate / re-validate) ──
    sem = asyncio.Semaphore(args.concurrency)

    async def one(bill_id: int) -> None:
        lines, out = printer()
        try:
            async with sem:
                p = await prepare(bill_id, out)
                if not p:
                    return
                if args.estimate:
                    n = await extractor._client.messages.count_tokens(
                        model=FACTS_MODEL, system=SYSTEM,
                        messages=body(p)["messages"],
                        output_config={"format": {"type": "json_schema", "schema": OUTPUT_SCHEMA}},
                    )
                    # Output at high effort runs 2k tokens (short laws) to 20k (omnibus); budget by length.
                    guess = 2500 if len(p.text) < 20_000 else 9000 if len(p.text) < 100_000 else 16000
                    totals["in"] += n.input_tokens
                    totals["out"] += guess
                    out(f"{bill_id}: {n.input_tokens:,} input tokens ≈ ${_cost(n.input_tokens, guess):.3f}")
                    return
                if args.from_raw:
                    # Re-validate a saved reply: no model call, no cost. For testing validator changes.
                    raw_path = Path(args.from_raw) / f"{bill_id}.json"
                    if not raw_path.exists():
                        out(f"{bill_id}: no saved reply in {args.from_raw}")
                        return
                    res = FactsResult(raw=json.loads(raw_path.read_text(encoding="utf-8")), model=FACTS_MODEL)
                else:
                    b = p.bill
                    res = await extractor.extract(place=p.place, number=b.bill_number, title=b.title,
                                                  status=b.status, text=p.text, common_name=b.short_title)
                await finish(p, res, out)
        except Exception as e:  # one law's failure never stops the run
            out(f"{bill_id}: ERROR {type(e).__name__}: {e}")
        finally:
            print("\n".join(lines), flush=True)

    await asyncio.gather(*(one(i) for i in ids))
    await _finish_run(args, async_session, select, BillFacts, find_repeated_sentences, totals)


async def _finish_run(args, async_session, select, BillFacts, find_repeated_sentences, totals, batch=False) -> None:
    if not args.dry_run and not args.estimate:
        async with async_session() as db:
            await _repeat_check(db, select, BillFacts, find_repeated_sentences)
    note = " (estimate; half that through the Batch API)" if args.estimate else " (batch price)" if batch else ""
    print(f"\nTotal: {totals['in']:,} input / {totals['out']:,} output tokens ≈ "
          f"${_cost(totals['in'], totals['out'], batch):.2f}{note}")


async def _repeat_check(db, select, BillFacts, find_repeated_sentences) -> None:
    rows = (await db.execute(select(BillFacts))).scalars().all()
    repeated = find_repeated_sentences(
        [(r.bill_id, (r.facts or {}).get("what_it_does"), r.source_text_hash) for r in rows]
    )
    for r in rows:
        if r.bill_id in repeated and (r.facts or {}).get("what_it_does"):
            r.rejected = [*(r.rejected or []), {"field": "what_it_does", "index": None,
                                                 "value": r.facts["what_it_does"], "reason": "repeated on more than 3 laws"}]
            r.facts = {**r.facts, "what_it_does": None}
            print(f"{r.bill_id}: 'what it does' repeats on more than 3 laws; moved to review")
    await db.commit()


def _ids(args) -> list[int]:
    ids = list(args.ids or [])
    if args.ids_file:
        ids += [int(x) for x in Path(args.ids_file).read_text().split() if x.strip()]
    return list(dict.fromkeys(ids))


def _place(bill, labels: dict) -> str:
    # The same region labels the structured extraction gives the model; a bare code is the fallback.
    if bill.region == "US":
        return "United States (federal)" if (bill.state or "US") == "US" else f"{bill.state}, United States"
    country = labels.get(bill.region, bill.region)
    return country if (bill.state or bill.region) == bill.region else f"{bill.state}, {country}"


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--ids", type=int, nargs="+")
    ap.add_argument("--ids-file", default=None, help="File of law ids, whitespace-separated.")
    ap.add_argument("--dsn", default=None, help="Target DB (defaults to DATABASE_URL). Never prod without approval.")
    ap.add_argument("--dry-run", action="store_true", help="Extract and print; write nothing.")
    ap.add_argument("--estimate", action="store_true", help="Count tokens and print the cost; no extraction.")
    ap.add_argument("--force", action="store_true", help="Rerun even if the text and status are unchanged.")
    ap.add_argument("--show", type=int, default=6000, help="Characters of each result to print (0 for none).")
    ap.add_argument("--concurrency", type=int, default=4, help="Laws processed at once in a direct run (default 4).")
    ap.add_argument("--effort", default="high", choices=["low", "medium", "high"], help="Thinking effort (default high).")
    ap.add_argument("--model", default=None, help="Model instead of the default (e.g. claude-haiku-5-5 for a comparison).")
    ap.add_argument("--from-raw", default=None, help="Re-validate saved replies from this folder instead of calling the model.")
    ap.add_argument("--save-raw", default=None, help="Folder to keep each raw model reply in (one JSON per law).")
    ap.add_argument("--batch-submit", default=None, metavar="RUN_DIR", help="Submit the laws as one Message Batch; writes RUN_DIR/manifest.json.")
    ap.add_argument("--batch-collect", default=None, metavar="MANIFEST", help="Wait for a submitted batch, then validate and store its results.")
    ap.add_argument("--not-this-law-file", default=None, help="Append the ids of laws whose stored text is not the law to this file.")
    ap.add_argument("--batch-size", type=int, default=500, help="With --batch-submit: laws per batch (split further by size).")
    ap.add_argument("--no-wait", action="store_true", help="With --batch-collect: report the status once and stop if not ended.")
    a = ap.parse_args()
    if not (a.ids or a.ids_file or a.batch_collect):
        ap.error("give --ids, --ids-file or --batch-collect")
    if a.dsn:
        os.environ["DATABASE_URL"] = a.dsn
    if a.model in PRICES:
        PRICE_IN, PRICE_OUT = PRICES[a.model]
    asyncio.run(main(a))

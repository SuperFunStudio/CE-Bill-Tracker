"""Rewrite bill summaries that carry classifier reasoning instead of describing the measure.

Until 2026-11-27 the classifier pipeline stored its relevance rationale as `bills.ai_summary`
("...rather than EPR...", "classified as advances due to...", "not EPR, product stewardship, or circular
economy policy" on bills the same run flagged relevant). The pipeline now stores a separate plain
summary (app/classification/haiku_classifier.py `summary`); this script repairs the rows written before.

Every ce_relevant row is reviewed by the model: a summary that already describes the measure plainly is
kept byte-for-byte (verdict "keep"); anything else is rewritten from the title, the old summary and the
start of the stored bill text. Rules follow docs/copy-principles.md and the shared SUMMARY_RULES in
app/classification/summary_style.py (Dec 2026: open with what the measure requires and of whom; rows
with no stored text end with the fixed missing-text note, appended in code).

    # 1. propose (one Message Batch; writes nothing to the DB)
    venv/Scripts/python.exe scripts/regenerate_summaries.py --dsn "postgresql://...:5462/signalscout"
    # 2. read tmp/summary_proposals.json, then apply it
    venv/Scripts/python.exe scripts/regenerate_summaries.py --dsn "..." --apply tmp/summary_proposals.json

--apply only touches rows whose ai_summary still equals the proposal's `old`, so a row edited since the
proposal is skipped, and the proposals file doubles as the backup for a revert (--revert FILE).
"""
from __future__ import annotations

import argparse
import asyncio
import json
import sys
from pathlib import Path

import asyncpg

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(REPO))
from _llm_batch import MODEL, run_batch  # noqa: E402

from app.classification.summary_style import SUMMARY_RULES, finalize_summary  # noqa: E402

DEFAULT_OUT = REPO / "tmp" / "summary_proposals.json"
TEXT_CHARS = 3000

SYSTEM = """\
You write the summary shown under each measure on Atlas Circular, a reference site that \
tracks circular-economy law (extended producer responsibility, deposit return, right to repair, recycled \
content, bans, labeling, organics, incentives). Readers are compliance and policy professionals.

Rules for the summary:
""" + SUMMARY_RULES + """
- Use only facts present in the input. The status line tells you whether the measure is law yet.
- Do not mention whether Atlas has the measure's full text. A fixed note about that is added \
separately, so leave it out of your summary.

You are given the current summary. If it already follows every rule, return verdict "keep" and repeat \
it exactly (without any note about missing text). Otherwise return verdict "rewrite" with a new summary."""

SCHEMA = {
    "type": "object",
    "properties": {
        "verdict": {"type": "string", "enum": ["keep", "rewrite"]},
        "summary": {"type": "string"},
    },
    "required": ["verdict", "summary"],
    "additionalProperties": False,
}

SELECT = """
  SELECT b.id, b.region, b.state, b.bill_number, b.status, b.title, b.title_native, b.description,
         b.ai_summary, left(bt.text, $1) AS text
  FROM bills b LEFT JOIN bill_texts bt ON bt.bill_id = b.id
  WHERE b.ce_relevant {extra}
  ORDER BY b.id
"""


def user_message(r) -> str:
    parts = [
        f"Jurisdiction: {r['region']}/{r['state']}",
        f"Bill: {r['bill_number'] or ''} (status: {r['status'] or 'unknown'})",
        f"Title: {r['title'] or ''}",
    ]
    if r["title_native"] and r["title_native"] != r["title"]:
        parts.append(f"Native title: {r['title_native']}")
    if r["description"] and r["description"] != r["ai_summary"]:
        parts.append(f"Description: {r['description'][:800]}")
    parts.append(f"Current summary: {r['ai_summary'] or '(none)'}")
    if r["text"]:
        parts.append(f"Start of the measure's text:\n{r['text']}")
    return "\n".join(parts)


async def propose(conn, args) -> None:
    extra, params = "", [TEXT_CHARS]
    if args.ids:
        extra, params = "AND b.id = ANY($2::int[])", [TEXT_CHARS, [int(x) for x in args.ids.split(",")]]
    rows = await conn.fetch(SELECT.format(extra=extra), *params)
    if args.limit:
        rows = rows[: args.limit]
    print(f"{len(rows)} rows to review")
    by_cid = {f"b{r['id']}": r for r in rows}
    results = run_batch({cid: user_message(r) for cid, r in by_cid.items()},
                        system=SYSTEM, schema=SCHEMA, model=args.model)
    proposals, failed = [], []
    for cid, r in by_cid.items():
        res = results.get(cid)
        if res is None:
            failed.append(r["id"])
            continue
        # Meta-commentary stripped and the missing-text note appended in code, so every row ends the
        # same way (app/classification/summary_style.py). Falls back to the old text if nothing is left.
        new = finalize_summary(res["summary"], has_full_text=bool((r["text"] or "").strip())) \
            or (r["ai_summary"] or "").strip()
        # Any change is a rewrite, including a "keep" that only gained the missing-text note.
        verdict = "rewrite" if new != (r["ai_summary"] or "").strip() else "keep"
        proposals.append({"id": r["id"], "region": r["region"], "bill_number": r["bill_number"],
                          "title": r["title"], "verdict": verdict, "old": r["ai_summary"], "new": new})
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps({"model": args.model, "failed_ids": failed, "proposals": proposals},
                              indent=2, ensure_ascii=False), encoding="utf-8")
    n_rw = sum(p["verdict"] == "rewrite" for p in proposals)
    print(f"wrote {out}: {n_rw} rewrite, {len(proposals) - n_rw} keep, {len(failed)} failed {failed[:20]}")


async def apply(conn, path: str, revert: bool) -> None:
    data = json.loads(Path(path).read_text(encoding="utf-8"))
    todo = [p for p in data["proposals"] if p["verdict"] == "rewrite"]
    done = skipped = 0
    async with conn.transaction():
        for p in todo:
            frm, to = (p["new"], p["old"]) if revert else (p["old"], p["new"])
            status = await conn.execute(
                "UPDATE bills SET ai_summary = $1 WHERE id = $2 AND ai_summary IS NOT DISTINCT FROM $3",
                to, p["id"], frm)
            if status.endswith(" 1"):
                done += 1
            else:
                skipped += 1
    print(f"{'reverted' if revert else 'applied'} {done}; skipped {skipped} (changed since the proposal)")


async def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dsn", default=None, help="Target DSN (defaults to app DATABASE_URL).")
    ap.add_argument("--out", default=str(DEFAULT_OUT))
    ap.add_argument("--ids", default=None, help="Comma-separated bill ids to review (default: all ce_relevant).")
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--model", default=MODEL)
    ap.add_argument("--apply", metavar="FILE", default=None, help="Write the rewrites in FILE.")
    ap.add_argument("--revert", metavar="FILE", default=None, help="Undo an applied FILE.")
    args = ap.parse_args()
    import os
    dsn = args.dsn or os.environ.get("TARGET_DSN")  # TARGET_DSN keeps the password off the command line
    if not dsn:
        from app.config import settings
        dsn = settings.database_url
    conn = await asyncpg.connect(dsn, ssl=False)
    try:
        if args.apply or args.revert:
            await apply(conn, args.apply or args.revert, revert=bool(args.revert))
        else:
            await propose(conn, args)
    finally:
        await conn.close()


if __name__ == "__main__":
    asyncio.run(main())

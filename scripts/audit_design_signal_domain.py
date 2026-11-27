"""Find design signals filed under packaging that are about another product, and refile them.

The members' Design Guide shows signals whose `domain` is 'packaging' or 'both'. Some product-only
obligations landed there: crossed-out-bin marking on electrical equipment, battery capacity labels,
fiberglass warnings on mattresses. This asks the model, per live packaging-domain signal, whether the
obligation is about packaging, about the product itself, or both, from the law's title and materials and
the signal's action and source clause.

    venv/Scripts/python.exe scripts/audit_design_signal_domain.py --dsn "...:5462/signalscout"     # propose
    venv/Scripts/python.exe scripts/audit_design_signal_domain.py --dsn "..." --apply tmp/design_domain_proposals.json

--apply sets domain='product' only for signals the model judged product-only (removing them from the
packaging guide), and only where the domain is unchanged since the proposal. 'packaging' <-> 'both'
disagreements are reported, not applied: both values keep a signal in the guide. --revert FILE undoes.
"""
from __future__ import annotations

import argparse
import asyncio
import json
import sys
from pathlib import Path

import asyncpg

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _llm_batch import MODEL, run_batch  # noqa: E402

REPO = Path(__file__).resolve().parent.parent
DEFAULT_OUT = REPO / "tmp" / "design_domain_proposals.json"

SYSTEM = """\
You check how design obligations extracted from circular-economy law are filed. Atlas Circular's \
Design Guide covers PACKAGING design: containers, bottles, bags, wrapping, cups, labels and marks on \
packaging, packaging materials and formats, reuse and refill of packaging.

For one obligation, decide its domain:
- "packaging": it is about packaging (including marks or labels printed on packaging).
- "product": it is about the product itself or its end-of-life handling, not its packaging — tyres, \
batteries, electrical and electronic equipment, vehicles, mattresses, textiles, paint, furniture, \
marking a product, product composition, product take-back, or administrative duties with no packaging \
element.
- "both": it explicitly covers the product and its packaging (for example "mark the battery or its \
packaging").

Judge the obligation and its source clause, not only the law's title. Give a reason of at most 20 words."""

SCHEMA = {
    "type": "object",
    "properties": {
        "domain": {"type": "string", "enum": ["packaging", "product", "both"]},
        "reason": {"type": "string"},
    },
    "required": ["domain", "reason"],
    "additionalProperties": False,
}

SELECT = """
  SELECT s.id, s.lever, s.obligation_type, s.domain, s.review_status,
         coalesce(s.corrected_action, s.design_action) AS action, s.source_excerpt,
         b.id AS bill_id, b.region, b.state, b.bill_number, b.title, b.material_categories
  FROM bill_design_signal s JOIN bills b ON b.id = s.bill_id
  WHERE s.superseded_at IS NULL AND s.review_status <> 'rejected' AND s.domain IN ('packaging', 'both')
        AND b.ce_relevant {extra}
  ORDER BY s.id
"""


def user_message(r) -> str:
    mats = r["material_categories"]
    if isinstance(mats, str):
        mats = json.loads(mats)
    return "\n".join([
        f"Law: {r['title']} ({r['region']}/{r['state']} {r['bill_number']})",
        f"Law material categories: {', '.join(mats or []) or 'none'}",
        f"Design lever: {r['lever']} ({r['obligation_type']})",
        f"Obligation: {r['action']}",
        f"Source clause: {r['source_excerpt'][:1200]}",
    ])


async def propose(conn, args) -> None:
    extra, params = "", []
    if args.ids:
        extra, params = "AND s.id = ANY($1::int[])", [[int(x) for x in args.ids.split(",")]]
    rows = await conn.fetch(SELECT.format(extra=extra), *params)
    print(f"{len(rows)} live packaging-domain signals to check")
    by_cid = {f"s{r['id']}": r for r in rows}
    results = run_batch({cid: user_message(r) for cid, r in by_cid.items()},
                        system=SYSTEM, schema=SCHEMA, model=args.model, max_tokens=2000)
    proposals, failed = [], []
    for cid, r in by_cid.items():
        res = results.get(cid)
        if res is None:
            failed.append(r["id"])
            continue
        proposals.append({
            "signal_id": r["id"], "bill_id": r["bill_id"], "region": r["region"],
            "bill_number": r["bill_number"], "law": r["title"], "lever": r["lever"],
            "review_status": r["review_status"], "action": r["action"],
            "old_domain": r["domain"], "new_domain": res["domain"], "reason": res["reason"],
        })
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps({"model": args.model, "failed_ids": failed, "proposals": proposals},
                              indent=2, ensure_ascii=False), encoding="utf-8")
    moves = [p for p in proposals if p["new_domain"] == "product"]
    print(f"wrote {out}: {len(moves)} judged product-only (would leave the packaging guide), "
          f"{sum(p['new_domain'] != p['old_domain'] for p in proposals) - len(moves)} packaging/both "
          f"disagreements (report only); failed {len(failed)}")


async def apply(conn, path: str, revert: bool) -> None:
    data = json.loads(Path(path).read_text(encoding="utf-8"))
    todo = [p for p in data["proposals"] if p["new_domain"] == "product" and p["old_domain"] != "product"]
    done = skipped = 0
    async with conn.transaction():
        for p in todo:
            frm, to = ("product", p["old_domain"]) if revert else (p["old_domain"], "product")
            status = await conn.execute(
                "UPDATE bill_design_signal SET domain = $1 WHERE id = $2 AND domain = $3",
                to, p["signal_id"], frm)
            if status.endswith(" 1"):
                done += 1
            else:
                skipped += 1
    print(f"{'reverted' if revert else 'refiled'} {done}; skipped {skipped}")


async def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dsn", default=None)
    ap.add_argument("--out", default=str(DEFAULT_OUT))
    ap.add_argument("--ids", default=None, help="Comma-separated signal ids.")
    ap.add_argument("--model", default=MODEL)
    ap.add_argument("--apply", metavar="FILE", default=None)
    ap.add_argument("--revert", metavar="FILE", default=None)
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

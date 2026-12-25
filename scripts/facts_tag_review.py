"""The tag review list (Phase 2): each law's current Atlas tags against the categories of the products its
facts actually cover. Read-only: proposes changes, applies nothing.

Tags drive the Explore filters, rankings and the counts on Insights and the homepage, so a change is a
reviewed, separate step. This script only shows what would change and why.

- Suggested tags: the categories of the law's main products (bill_facts.facts.products with no
  narrower-purpose context). A product in scope only for public procurement, export limits or similar
  never adds a tag.
- "add": a category its products have and its tags lack, with the product names and evidence.
- "remove?": a tag none of its products support. Marked with a question mark because a law can carry a tag
  for a reason other than a listed product (an "organics" law whose duty is on food waste generators), so
  removals need the closest look.
- "all" and "other" tags are left alone: they are not product claims.

Policy (founder, 2026-12-24): "add" rows are applied only after a person reviews them; "remove?" rows are
never applied automatically. A removal happens only as a deliberate, separate edit after review.

    venv/Scripts/python scripts/facts_tag_review.py --ids-file pilot.txt --out runs/pilot/tag_review.csv
"""
from __future__ import annotations

import argparse
import asyncio
import csv
import os
import sys
from collections import Counter
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

NOT_PRODUCT_TAGS = {"all", "other"}


async def main(args) -> None:
    from sqlalchemy import select

    from app.database import AsyncSessionLocal
    from app.models import Bill, BillFacts

    ids = [int(x) for x in Path(args.ids_file).read_text().split()] if args.ids_file else None
    async with AsyncSessionLocal() as db:
        q = select(Bill, BillFacts).join(BillFacts, BillFacts.bill_id == Bill.id)
        if ids:
            q = q.where(Bill.id.in_(ids))
        rows = (await db.execute(q)).all()

    out_rows, tally = [], Counter()
    for bill, bf in rows:
        facts = bf.facts or {}
        current = set(bill.material_categories or []) - NOT_PRODUCT_TAGS
        main = [p for p in facts.get("products") or [] if not p.get("context") and p.get("categories")]
        by_cat: dict[str, list[dict]] = {}
        for p in main:
            for c in p["categories"]:
                if c != "other":
                    by_cat.setdefault(c, []).append(p)
        suggested = set(by_cat)
        if not main:
            tally["no products extracted"] += 1
            out_rows.append(_row(bill, "none", "", "no products extracted; tags left as they are", ""))
            continue
        adds, removes = sorted(suggested - current), sorted(current - suggested)
        tally["laws with a change" if adds or removes else "laws unchanged"] += 1
        tally["tags to add"] += len(adds)
        tally["tags to remove?"] += len(removes)
        for c in adds:
            ps = by_cat[c]
            out_rows.append(_row(bill, "add", c, "; ".join(p["name"] for p in ps[:4]),
                                 " | ".join(f"{p['evidence'].get('section') or ''} {p['evidence'].get('excerpt', '')[:140]}".strip() for p in ps[:2])))
        for c in removes:
            out_rows.append(_row(bill, "remove?", c, "no extracted product in this category", ""))
        if not adds and not removes:
            out_rows.append(_row(bill, "ok", ", ".join(sorted(current)), "tags match the products", ""))

    Path(args.out).parent.mkdir(parents=True, exist_ok=True)
    with open(args.out, "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=list(out_rows[0].keys()) if out_rows else ["bill_id"])
        w.writeheader()
        w.writerows(out_rows)
    print(f"{len(rows)} laws reviewed -> {args.out}")
    for k, v in tally.most_common():
        print(f"  {k}: {v}")


def _row(bill, action: str, category: str, products: str, evidence: str) -> dict:
    return {
        "bill_id": bill.id, "place": f"{bill.region}/{bill.state}", "number": bill.bill_number,
        "title": (bill.short_title or bill.title or "")[:90], "current_tags": ", ".join(bill.material_categories or []),
        "action": action, "category": category, "products": products, "evidence": evidence,
    }


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--ids-file", default=None, help="Limit to these law ids (default: every law with facts).")
    ap.add_argument("--out", required=True, help="CSV to write.")
    ap.add_argument("--dsn", default=None)
    a = ap.parse_args()
    if a.dsn:
        os.environ["DATABASE_URL"] = a.dsn
    asyncio.run(main(a))

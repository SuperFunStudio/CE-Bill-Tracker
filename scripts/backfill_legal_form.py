"""Set bills.legal_form (migration 062) on every row that has none, from app/ingestion/legal_form.py.
Dry run by default: prints the count per form and samples, writes nothing.

    venv/Scripts/python scripts/backfill_legal_form.py --dsn postgresql://... [--apply]

The nightly ingestion job does the same for new rows (attach_unplaced_bills_job); this is the one-off
pass for the rows that existed before migration 062. Rows already set (by hand, or "policy" from a deep
dive) are never changed.
"""
import argparse
import asyncio
import os
import sys
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

import asyncpg  # noqa: E402

from app.ingestion.legal_form import legal_form_of  # noqa: E402


async def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dsn", default=os.environ.get("BACKFILL_DSN"))
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()
    if not a.dsn:
        raise SystemExit("--dsn (or BACKFILL_DSN) is required")
    conn = await asyncpg.connect(a.dsn, ssl=False)
    try:
        if not a.apply:
            await conn.execute("SET default_transaction_read_only = on")
        rows = await conn.fetch("select id, region, state, title, celex_id, openstates_id, legiscan_bill_id, "
                                "foreign_id, ce_relevant from bills where legal_form is null")
        by_form, samples, in_scope = defaultdict(list), defaultdict(list), Counter()
        for r in rows:
            f = legal_form_of(region=r["region"], state=r["state"], title=r["title"], celex_id=r["celex_id"],
                              openstates_id=r["openstates_id"], legiscan_bill_id=r["legiscan_bill_id"],
                              foreign_id=r["foreign_id"])
            if r["ce_relevant"]:
                in_scope[f] += 1
            if f:
                by_form[f].append(r["id"])
                if r["region"] != "US" and len(samples[f]) < 6:
                    samples[f].append(f"{r['region']} {(r['title'] or '')[:80]}")
        print(f"{len(rows)} rows without a legal form; in scope by form: {dict(in_scope)}")
        for f, ids in sorted(by_form.items()):
            print(f"  {f}: {len(ids)}")
            for s in samples[f]:
                print(f"      {s}")
        if not a.apply:
            print("\nDRY RUN: nothing written. Re-run with --apply.")
            return
        async with conn.transaction():
            for f, ids in by_form.items():
                await conn.execute("update bills set legal_form = $1 where id = any($2) and legal_form is null", f, ids)
        print(f"APPLIED: {sum(len(v) for v in by_form.values())} rows set.")
    finally:
        await conn.close()


if __name__ == "__main__":
    asyncio.run(main())

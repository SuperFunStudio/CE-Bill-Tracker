"""Re-label bills.legal_form wherever the current rules (app/ingestion/legal_form.py) disagree with the
stored value. Dry run by default; backfill_legal_form.py only fills empty rows, this corrects set ones.

    venv/Scripts/python scripts/relabel_legal_form.py [--dsn postgresql://...] [--apply]

Without --dsn it connects from PGHOST / PGPORT / PGUSER / PGPASSWORD / PGDATABASE. --apply saves the
old label of every changed row to tmp/relabel_legal_form_backup_<stamp>.json, then writes all changes
in one transaction. A row whose new label is None keeps nothing (the old label is cleared).
"""
import argparse
import asyncio
import collections
import datetime
import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

import asyncpg  # noqa: E402

from app.ingestion.legal_form import legal_form_of  # noqa: E402


async def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dsn", default=os.environ.get("RELABEL_DSN"))
    ap.add_argument("--apply", action="store_true")
    args = ap.parse_args()
    conn = await (asyncpg.connect(args.dsn) if args.dsn else asyncpg.connect(ssl=False))
    try:
        if not args.apply:
            await conn.execute("SET default_transaction_read_only = on")
        rows = await conn.fetch(
            "select id, region, state, title, celex_id, openstates_id, legiscan_bill_id, foreign_id, "
            "ce_relevant, legal_form from bills where legal_form is not null")
        changes = []
        for r in rows:
            new = legal_form_of(region=r["region"], state=r["state"], title=r["title"], celex_id=r["celex_id"],
                                openstates_id=r["openstates_id"], legiscan_bill_id=r["legiscan_bill_id"],
                                foreign_id=r["foreign_id"])
            if new != r["legal_form"]:
                changes.append((r, new))
        counts = collections.Counter((r["legal_form"], new) for r, new in changes)
        print(f"{len(rows)} rows with a form; {len(changes)} to re-label")
        for (old, new), n in counts.most_common():
            print(f"  {old} -> {new}: {n}")
        for r, new in changes:
            print(f"  {r['id']} {r['region']}/{r['state']} {r['legal_form']} -> {new} | {(r['title'] or '')[:90]}")
        if not args.apply or not changes:
            print("dry run, nothing written" if not args.apply else "nothing to write")
            return
        stamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
        backup = ROOT / "tmp" / f"relabel_legal_form_backup_{stamp}.json"
        backup.parent.mkdir(exist_ok=True)
        backup.write_text(json.dumps([{"id": r["id"], "legal_form": r["legal_form"]} for r, _ in changes], indent=1),
                          encoding="utf-8")
        async with conn.transaction():
            for r, new in changes:
                await conn.execute("update bills set legal_form=$2 where id=$1", r["id"], new)
        print(f"re-labelled {len(changes)} rows; old labels in {backup}")
    finally:
        await conn.close()


if __name__ == "__main__":
    asyncio.run(main())

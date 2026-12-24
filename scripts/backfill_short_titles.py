"""Fill bills.short_title (migration 064) for EU and US rows that don't have one yet.

Same rules the ingest and the daily text refresh apply (app/ingestion/short_titles.py). Never
overwrites a short_title that is already set.

    venv/Scripts/python scripts/backfill_short_titles.py                 # dry run, local DB
    venv/Scripts/python scripts/backfill_short_titles.py --apply
    venv/Scripts/python scripts/backfill_short_titles.py --apply --dsn "postgresql+asyncpg://…"
"""
import argparse
import asyncio
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))


async def main(apply: bool, regions: tuple[str, ...]) -> None:
    from app.ingestion.short_titles import fill_short_titles  # after --dsn is applied

    named = await fill_short_titles(apply=apply, regions=regions)
    for bill_id, number, name in named:
        print(f"  {bill_id:>7} {number:<22} -> {name}")
    print(f"{len(named)} named{'' if apply else ' (dry run, nothing written)'}")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--apply", action="store_true", help="Write the names (default: dry run).")
    ap.add_argument("--regions", default="EU,US", help="CSV of regions (default EU,US).")
    ap.add_argument("--dsn", default=None, help="Target DB DSN (defaults to app DATABASE_URL).")
    args = ap.parse_args()
    if args.dsn:
        os.environ["DATABASE_URL"] = args.dsn
    asyncio.run(main(args.apply, tuple(r.strip().upper() for r in args.regions.split(",") if r.strip())))

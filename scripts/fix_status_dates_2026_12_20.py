"""Fill status_date for in-scope enacted laws that had none (2026-12-20 pass).

Applies data/corpus_fixes/status-dates-2026-12-20.json: 287 reviewed dates, already applied to prod on
2026-12-20 (enacted, in-scope rows with no status_date went 327 -> 39). Re-run it to bring dev or local in line.

Where the dates came from:
  * 239 from FAOLEX's "Date of text" on each record page (www.fao.org/faolex/en/documents/LEX-FAOC<6-digit id>).
    These were mostly backlog-seed laws (RS, BA, MK, TR, HR, CH, ...) whose seed carried no "date", so
    FaolexSeedClient stored none. The record page is client-rendered behind a Cloudflare check, and its
    data API requires an X-API-Key, so the dates were read in a real browser and reviewed by hand.
    The 27 that FAOLEX marks "estimated" are stored as Jan 1 of that year (the year-only convention, see
    Bill.date_precision).
  * 47 from the law's own title via app.ingestion.law_dates.derive_status_date (21 day-precise, 26 year).
  * 1 (CN Kunming, flk) from the flk adapter via scripts/redate_foreign.py.

Held back on review (title date isn't the law's own date):
  * 108431 LT Order D1-386: the title's date belongs to the 2001 order it amends. Still undated.
  * 131167 VN Decision 2149/QD-TTg ("2025" = the strategy's target year) and 130753 AT announcement on
    EN 13428:2000 ("2000" = the standard's year). FAOLEX settled both (17 Dec 2009, 31 Aug 2001); they
    are in the file with basis "faolex date of text".

Only rows whose status_date IS NULL are touched, so it's idempotent and never overwrites a real date.

    venv/Scripts/python.exe scripts/fix_status_dates_2026_12_20.py --dsn "postgresql://...:5462/signalscout" [--apply]
"""
import argparse
import asyncio
import datetime
import json
import sys
from collections import Counter
from pathlib import Path

import asyncpg

ROOT = Path(__file__).parent.parent
FIX_FILE = ROOT / "data" / "corpus_fixes" / "status-dates-2026-12-20.json"


async def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--dsn", required=True, help="postgresql://user:pw@host:port/db")
    ap.add_argument("--apply", action="store_true", help="write; default is a dry run")
    args = ap.parse_args()

    fixes = json.loads(FIX_FILE.read_text(encoding="utf-8"))
    conn = await asyncpg.connect(args.dsn.replace("postgresql+asyncpg://", "postgresql://"), ssl=False)
    try:
        ids = [f["id"] for f in fixes]
        current = {r["id"]: r["status_date"] for r in await conn.fetch(
            "SELECT id, status_date FROM bills WHERE id = ANY($1::int[])", ids)}
        todo = [f for f in fixes if f["id"] in current and current[f["id"]] is None]
        print(f"fix rows: {len(fixes)}   in this DB: {len(current)}   still undated (will fill): {len(todo)}")
        print("  by basis:", dict(Counter(f["basis"] for f in todo)))
        if not args.apply:
            print("[dry-run] no writes. Re-run with --apply.")
            return
        async with conn.transaction():
            await conn.executemany(
                "UPDATE bills SET status_date = $1 WHERE id = $2 AND status_date IS NULL",
                [(datetime.date.fromisoformat(f["status_date"]), f["id"]) for f in todo])
        left = await conn.fetchval(
            "SELECT count(*) FROM bills WHERE ce_relevant AND status = 'enacted' AND status_date IS NULL")
        print(f"applied {len(todo)}. In-scope enacted rows still undated: {left}")
    finally:
        await conn.close()


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))

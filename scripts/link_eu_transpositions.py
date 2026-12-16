"""Link national laws to the EU acts they transpose, from EUR-Lex's national implementing measures
(app/ingestion/eu_transposition.py). Dry run by default: prints every match with how it was made.

    venv/Scripts/python scripts/link_eu_transpositions.py --dsn postgresql://... [--apply]

Reads every EU act prod holds (sector-3 CELEX), fetches its NIMs from CELLAR, matches them to national
rows of EU member states and the UK, and with --apply inserts the new pairs into bill_transposition.
Idempotent: existing pairs are kept, never duplicated; nothing is deleted.
"""
import argparse
import asyncio
import os
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

import asyncpg  # noqa: E402

from app.ingestion.eu_transposition import ISO3, fetch_nims, match  # noqa: E402


async def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dsn", default=os.environ.get("LINK_DSN"))
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--show", type=int, default=400, help="matches to print")
    a = ap.parse_args()
    if not a.dsn:
        raise SystemExit("--dsn (or LINK_DSN) is required")
    conn = await asyncpg.connect(a.dsn, ssl=False)
    try:
        if not a.apply:
            await conn.execute("SET default_transaction_read_only = on")
        eu = {r["celex_id"]: r["id"] for r in await conn.fetch(
            "select id, celex_id from bills where region = 'EU' and celex_id like '3%'")}
        print(f"{len(eu)} EU acts; fetching their national implementing measures from CELLAR ...")
        nims = await fetch_nims(sorted(eu))
        print(f"{len(nims)} NIMs, by country: {dict(Counter(n['region'] for n in nims).most_common())}")
        rows = [dict(r) for r in await conn.fetch(
            "select id, region, title, title_native, bill_number, foreign_id, source_url, status_date "
            "from bills where region = any($1)", sorted(set(ISO3.values())))]
        pairs = match(nims, rows)
        uniq = {(p["bill_id"], eu[p["celex"]]): p for p in pairs}
        have = {(r["bill_id"], r["eu_bill_id"]) for r in await conn.fetch(
            "select bill_id, eu_bill_id from bill_transposition")} if await conn.fetchval(
            "select to_regclass('bill_transposition') is not null") else set()
        new = {k: v for k, v in uniq.items() if k not in have}
        info = {r["id"]: r for r in rows}
        scope = {r["id"] for r in await conn.fetch("select id from bills where ce_relevant and id = any($1)",
                                                    [k[0] for k in uniq])}
        print(f"{len(uniq)} national-law/EU-act pairs ({len(new)} new); "
              f"how: {dict(Counter(p['how'] for p in uniq.values()))}; "
              f"by country: {dict(Counter(info[k[0]]['region'] for k in uniq).most_common())}; "
              f"in-scope national laws linked: {len(scope)}")
        for (bid, _eid), p in sorted(uniq.items(), key=lambda kv: (info[kv[0][0]]["region"], kv[1]["celex"]))[:a.show]:
            r = info[bid]
            print(f"  {r['region']} {bid:>7} {p['how']:<6} {p['celex']}  {(r['title'] or '')[:58]:<58} <- {p['nim_title'][:60]}")
        if not a.apply:
            print("\nDRY RUN: nothing written. Re-run with --apply.")
            return
        async with conn.transaction():
            await conn.executemany(
                "insert into bill_transposition (bill_id, eu_bill_id, celex, nim_uri) values ($1,$2,$3,$4) "
                "on conflict (bill_id, eu_bill_id) do nothing",
                [(k[0], k[1], p["celex"], p["nim_uri"][:255]) for k, p in new.items()])
        print(f"APPLIED: {len(new)} pairs inserted.")
    finally:
        await conn.close()


if __name__ == "__main__":
    asyncio.run(main())

"""Move bill rows to a state, province or city code and its tree node. Dry run by default.

    venv/Scripts/python scripts/move_rows_to_jurisdiction.py [--dsn postgresql://...] \
        --move 128198=CH-BS --move 128200=CH-GE-GENEVE [--apply]

For rows filed under their country before their place had a code (the deep-dive rows of 2026-12-10,
written when prod held no CH-xx codes). Each move sets bills.state to the code and jurisdiction_id to
its node; the node must exist (deploy, then scripts/backfill_jurisdictions.py or the nightly job, seeds
it). A row whose region doesn't own the code is refused. --apply saves the before-state of every row to
tmp/move_rows_backup_<stamp>.json, then writes all moves in one transaction. Without --dsn it connects
from the standard PGHOST / PGPORT / PGUSER / PGPASSWORD / PGDATABASE variables.
"""
import argparse
import asyncio
import datetime
import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

import asyncpg  # noqa: E402

from app.geo.jurisdictions import canonical_code, jurisdiction_code  # noqa: E402


def parse_moves(items: list[str]) -> dict[int, str]:
    out: dict[int, str] = {}
    for item in items:
        bid, _, code = item.partition("=")
        out[int(bid)] = canonical_code(code.strip())
    return out


async def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dsn", default=os.environ.get("MOVE_DSN"))
    ap.add_argument("--move", action="append", default=[], help="bill_id=CODE, repeatable")
    ap.add_argument("--apply", action="store_true")
    args = ap.parse_args()
    moves = parse_moves(args.move)
    if not moves:
        sys.exit("need at least one --move")

    conn = await (asyncpg.connect(args.dsn) if args.dsn else asyncpg.connect(ssl=False))
    try:
        if not args.apply:
            await conn.execute("SET default_transaction_read_only = on")
        plan, before = [], []
        for bid, code in moves.items():
            row = await conn.fetchrow(
                "select id, region, state, jurisdiction_id, title from bills where id=$1", bid)
            if row is None:
                print(f"  ! {bid}: no such bill"); continue
            if not code.startswith(row["region"] + "-"):
                print(f"  ! {bid}: {code} is not under region {row['region']}"); continue
            node = await conn.fetchval("select id from jurisdictions where code=$1",
                                       jurisdiction_code(row["region"], code))
            if node is None:
                print(f"  ! {bid}: no tree node for {code} (seed the tree first)"); continue
            print(f"  {bid} {row['state']} -> {code} (node {row['jurisdiction_id']} -> {node}) {row['title'][:90]}")
            if row["state"] != code or row["jurisdiction_id"] != node:
                plan.append((bid, code, node))
                before.append(dict(row))
        print(f"{len(plan)} row(s) to move")
        if not args.apply or not plan:
            print("dry run, nothing written" if not args.apply else "nothing to write")
            return
        stamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
        backup = ROOT / "tmp" / f"move_rows_backup_{stamp}.json"
        backup.parent.mkdir(exist_ok=True)
        backup.write_text(json.dumps(before, default=str, indent=1), encoding="utf-8")
        async with conn.transaction():
            for bid, code, node in plan:
                await conn.execute("update bills set state=$2, jurisdiction_id=$3, updated_at=now() where id=$1",
                                   bid, code, node)
        print(f"moved {len(plan)} row(s); before-state in {backup}")
    finally:
        await conn.close()


if __name__ == "__main__":
    asyncio.run(main())

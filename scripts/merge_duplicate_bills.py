"""Merge duplicate bill rows into the one that stays visible. Dry run by default.

A duplicate is hidden, not deleted (ce_relevant = false, with a `_corrections` note), the convention from
scripts/hide_docket_shells.py. Before hiding it:
  - deadlines it holds that the keeper lacks (same type and date) move to the keeper;
  - its fee rows that are still in force move to the keeper and are marked reviewed, because the fee loader
    deletes unreviewed law-extraction rows whose bill is no longer in scope. A row whose rate_index the keeper's
    own extraction already uses moves to index 1000+, which the loader never writes;
  - fee rows that only repeat a row being kept are expired (listed in EXPIRE).

  python scripts/merge_duplicate_bills.py                 # dry run against $DATABASE_URL
  python scripts/merge_duplicate_bills.py --commit

The merge list is the electronics deep dive's (2026-12-12); add to MERGES for later ones.
"""
import argparse
import asyncio
import datetime
import json
import os

import asyncpg

MERGES = {  # duplicate -> keeper, with why
    108380: (108383, "PL: Sejm announcement of a consolidated text of the 2015 WEEE Act (2019)"),
    108379: (108383, "PL: consolidated text of the 2015 WEEE Act (2020)"),
    108376: (108383, "PL: consolidated text of the 2015 WEEE Act (2024)"),
    108377: (108383, "PL: consolidated text of the 2015 WEEE Act (2022)"),
    108381: (108383, "PL: consolidated text of the 2015 WEEE Act (2018)"),
    108384: (108386, "PL: consolidated text of the 2005 WEEE Act (2013)"),
    108588: (108583, "CA-BC: second record of the Recycling Regulation, B.C. Reg. 449/2004"),
    117356: (117368, "FI: EU TRIS notification of the draft that became Act 188/2026"),
}
EXPIRE = {  # fee row id -> the row it duplicates
    1775: 1769, 1791: 1769,   # education campaign contribution 0.1% of revenue
    1776: 1770, 1792: 1770,   # PRO education campaign 5% of revenue
}
TAG = "merge_duplicate_bills_2026-12-12"


async def run(dsn, commit):
    conn = await asyncpg.connect(dsn.replace("postgresql+asyncpg://", "postgresql://"))
    today = str(datetime.date.today())
    try:
        async with conn.transaction():
            for dup, (keeper, why) in MERGES.items():
                kd = {(r["deadline_type"], r["deadline_date"]) for r in await conn.fetch(
                    "select deadline_type, deadline_date from compliance_deadlines where bill_id=$1", keeper)}
                moved = 0
                for r in await conn.fetch("select id, deadline_type, deadline_date, description from compliance_deadlines "
                                          "where bill_id=$1 order by deadline_date", dup):
                    if (r["deadline_type"], r["deadline_date"]) in kd or (r["deadline_type"] == "effective"):
                        continue
                    await conn.execute("update compliance_deadlines set bill_id=$1 where id=$2", keeper, r["id"])
                    moved += 1
                fees = []
                for r in await conn.fetch("select id, label, rate_index, origin from producer_charge "
                                          "where bill_id=$1 and status <> 'expired'", dup):
                    if r["id"] in EXPIRE:
                        await conn.execute("update producer_charge set status='expired', reviewed=true, reviewed_by=$2, "
                                           "conditions=coalesce(conditions,'') || $3, updated_at=now() where id=$1",
                                           r["id"], TAG, f" [Duplicate of row {EXPIRE[r['id']]}; expired {today}.]")
                        fees.append(f"expired {r['id']}")
                        continue
                    clash = r["origin"] == "law_extraction" and await conn.fetchval(
                        "select 1 from producer_charge where bill_id=$1 and rate_index=$2 and origin='law_extraction'",
                        keeper, r["rate_index"])
                    if clash:   # the keeper's own extraction uses that index: move it to a range the loader never writes
                        idx = 1000 + r["rate_index"]
                        while await conn.fetchval("select 1 from producer_charge where bill_id=$1 and rate_index=$2 "
                                                  "and origin='law_extraction'", keeper, idx):
                            idx += 1
                        await conn.execute("update producer_charge set bill_id=$2, rate_index=$3, reviewed=true, reviewed_by=$4, "
                                           "updated_at=now() where id=$1", r["id"], keeper, idx, TAG)
                        fees.append(f"moved {r['id']} (as rate_index {idx})")
                    else:
                        await conn.execute("update producer_charge set bill_id=$2, reviewed=true, reviewed_by=$3, "
                                           "updated_at=now() where id=$1", r["id"], keeper, TAG)
                        fees.append(f"moved {r['id']}")
                note = {"on": today, "note": f"hidden as a duplicate of bill {keeper}: {why} ({TAG})"}
                await conn.execute(
                    "update bills set ce_relevant=false, compliance_details = jsonb_set(coalesce(compliance_details,'{}'::jsonb), "
                    "'{_corrections}', coalesce(compliance_details->'_corrections','[]'::jsonb) || $2::jsonb) where id=$1",
                    dup, json.dumps([note]))
                print(f"{dup} -> {keeper}: hidden; {moved} deadlines moved; fees: {', '.join(fees) or 'none'}")
            if not commit:
                raise _DryRun()
        print("COMMITTED")
    except _DryRun:
        print("Dry run: rolled back. Re-run with --commit.")
    finally:
        await conn.close()


class _DryRun(Exception):
    pass


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--commit", action="store_true")
    a = ap.parse_args()
    asyncio.run(run(os.environ["DATABASE_URL"], a.commit))

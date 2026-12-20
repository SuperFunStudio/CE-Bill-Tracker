"""Material-tag fixes found by the 2026-12-20 product duty-stack review (phones, batteries, mattresses). Dry run by default.

  python scripts/fix_product_tags_2026_12_20.py            # show what would change (DSN from DEEP_DIVE_DSN)
  python scripts/fix_product_tags_2026_12_20.py --apply    # one transaction

  * Mercury-thermostat laws tagged `electronics` -> ["mercury", "thermostats"], the tags the curated thermostat rows
    (104202-104210) already carry. A thermostat collection act is not an electronics law; the electronics tag put
    these rows on every phone and EEE stack.
  * 133721 Consumer Protection Act (Québec) had no material tags. Its 2023 c. 21 amendments (planned obsolescence,
    s. 38.1 guarantee of good working order, repairs, spare parts) apply to goods generally -> ["all", "electronics"].
  * 130407 Environment Protection (Waste to Resources) Policy 2010 (SA) bans computer monitors, televisions and other
    electrical or electronic equipment from landfill (Schedule 4 items 17-22) -> add "electronics".
  * 114747 VLAREMA (Flanders) carries the mattress acceptance obligation (subsection 3.4.8, applies from 2021-01-01)
    -> add "mattresses".
Each change appends a `_corrections` note; rerunning changes nothing.
"""
import argparse
import asyncio
import datetime
import json
import os

import asyncpg

NOTE = "2026-12-20 product duty-stack review: material tags corrected"
THERMOSTAT = ["mercury", "thermostats"]
FIXED = {133721: ["all", "electronics"]}
ADD = {130407: ["electronics"], 114747: ["mattresses"]}


async def run(dsn, apply):
    c = await asyncpg.connect(dsn)
    plan = []
    for r in await c.fetch("select id, state, status, title, material_categories from bills "
                           "where title ilike '%thermostat%' and material_categories @> '[\"electronics\"]'::jsonb"):
        plan.append((r["id"], r, THERMOSTAT))
    for bid, tags in FIXED.items():
        r = await c.fetchrow("select id, state, status, title, material_categories from bills where id=$1", bid)
        if r and sorted(json.loads(r["material_categories"] or "[]")) != sorted(tags):
            plan.append((bid, r, tags))
    for bid, extra in ADD.items():
        r = await c.fetchrow("select id, state, status, title, material_categories from bills where id=$1", bid)
        cur = json.loads(r["material_categories"] or "[]") if r else []
        if r and not set(extra) <= set(cur):
            plan.append((bid, r, cur + [t for t in extra if t not in cur]))
    for bid, r, tags in plan:
        print(f"{bid:>7} {r['state']:<6} {r['status']:<14} {r['title'][:60]:<60} {r['material_categories']} -> {tags}")
    print(f"{len(plan)} rows")
    if apply and plan:
        corr = json.dumps([{"on": str(datetime.date.today()), "note": NOTE}])
        async with c.transaction():
            for bid, _, tags in plan:
                await c.execute(
                    "update bills set material_categories=$1::jsonb, updated_at=now(), "
                    "compliance_details = jsonb_set(coalesce(compliance_details,'{}'::jsonb), '{_corrections}', "
                    "coalesce(compliance_details->'_corrections','[]'::jsonb) || $2::jsonb) where id=$3",
                    json.dumps(tags), corr, bid)
        print("APPLIED")
    await c.close()


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--dsn", default=os.environ.get("DEEP_DIVE_DSN"))
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()
    asyncio.run(run(a.dsn, a.apply))

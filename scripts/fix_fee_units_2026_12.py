"""Fee-unit corrections (2026-12-12): per-pound and US-ton rates filed as per metric tonne.

The extraction prompt offered no per-pound unit, so a law's "forty cents per pound" was stored as basis
per_ton, amount 0.40, and shown as "$0.40/t", about 2,200 times too low. A US law's "ton" (2,000 lb) was
stored and shown as a metric tonne, about 10% off. The prompt now has per_lb and per_short_ton
(app/classification/sonnet_extractor.py); this script re-types the rows already extracted.

Rules, for each rate in bills.compliance_details.fee_amounts.rates with basis per_ton:
  - its own descriptor says per pound / lb        -> per_lb (the amount is already the law's figure);
    where the descriptor quotes "$X/lb" and the amount differs, the amount becomes X (Indiana HB 1589
    stored 1.0 / 0.8 / 0.6 for a law that says $0.50 / $0.40 / $0.30 per pound);
  - a US law whose descriptor or excerpt doesn't say metric -> per_short_ton;
  - a descriptor that says "per acre"             -> unspecified (not a weight rate at all).
Each corrected bill gets a `_corrections` note. Afterwards rerun scripts/load_producer_charges.py so the
producer_charge rows (law_extraction) pick up the new units.

  python scripts/fix_fee_units_2026_12.py --dsn postgresql://...                    # report only
  python scripts/fix_fee_units_2026_12.py --dsn postgresql://... --apply --backup out.json
"""
import argparse
import asyncio
import copy
import json
import re

import asyncpg

FIXED_ON = "2026-12-12"
NOTE = "rate units: per-pound and US-ton rates had been filed as per metric tonne"

POUND = re.compile(r"\bper[- ]pound\b|\bper\s+lb\b|/\s*lb\b|\bpounds?\b.*\b(shortfall|below|short)\b|\b(shortfall|below)\b.*\bpounds?\b|\bper pound\b", re.I)
STATED_LB = re.compile(r"\$\s*(\d+(?:\.\d+)?)\s*/\s*lb\b", re.I)
METRIC = re.compile(r"\bmetric\b|\btonnes?\b", re.I)
ACRE = re.compile(r"\bper acre\b|\bacres? burned\b", re.I)


def fix_rate(r: dict, region: str, excerpt: str) -> str | None:
    """Correct one rate in place; return what changed, or None."""
    if r.get("basis") != "per_ton":
        return None
    m = r.get("material") or ""
    if ACRE.search(m):
        r["basis"] = "unspecified"
        return "per acre, not per ton -> unspecified"
    if POUND.search(m):
        r["basis"] = "per_lb"
        said = STATED_LB.search(m)
        if said and r.get("amount") is not None and abs(float(r["amount"]) - float(said.group(1))) > 1e-9:
            old = r["amount"]
            r["amount"] = float(said.group(1))
            return f"per_ton -> per_lb, amount {old} -> {r['amount']} (the law's own figure)"
        return "per_ton -> per_lb"
    if region == "US" and not METRIC.search(m) and not METRIC.search(excerpt):
        r["basis"] = "per_short_ton"
        return "per_ton -> per_short_ton (a US ton is 2,000 lb)"
    return None


async def main(dsn: str, apply: bool, backup: str | None):
    conn = await asyncpg.connect(dsn, ssl=False)
    rows = await conn.fetch(
        """select id, region, state, bill_number, compliance_details::text cd from bills
           where jsonb_typeof(compliance_details->'fee_amounts'->'rates') = 'array'
             and exists (select 1 from jsonb_array_elements(compliance_details->'fee_amounts'->'rates') x
                         where x->>'basis' = 'per_ton')
           order by region, state, bill_number""")
    saved, changed_bills, changed_rates = [], 0, 0
    for row in rows:
        cd = json.loads(row["cd"])
        before = copy.deepcopy(cd)
        fa = cd["fee_amounts"]
        excerpt = fa.get("source_excerpt") or ""
        notes = []
        for i, r in enumerate(fa["rates"]):
            amt = r.get("amount")
            what = fix_rate(r, row["region"], excerpt)
            if what:
                notes.append(what)
                print(f"  {row['region']}/{row['state']} {row['bill_number']} (bill {row['id']}) rate {i}: "
                      f"{amt} {r.get('currency') or ''} | {(r.get('material') or '')[:90]} | {what}")
        if not notes:
            continue
        changed_bills += 1
        changed_rates += len(notes)
        cd["_corrections"] = [e for e in (cd.get("_corrections") or []) if e.get("note") != NOTE] + \
            [{"on": FIXED_ON, "note": NOTE}]
        saved.append({"bill_id": row["id"], "compliance_details": before})
        if apply:
            await conn.execute(
                "update bills set compliance_details=$1::jsonb, updated_at=now() where id=$2",
                json.dumps(cd), row["id"])
    print(f"\n{changed_rates} rates in {changed_bills} bills {'corrected' if apply else 'would change'}.")
    if backup and saved:
        with open(backup, "w", encoding="utf-8") as f:
            json.dump(saved, f, ensure_ascii=False)
        print(f"Backup of {len(saved)} bills' compliance_details before the change: {backup}")
    await conn.close()


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--backup", help="write the affected bills' compliance_details, before the change, here")
    a = ap.parse_args()
    asyncio.run(main(a.dsn, a.apply, a.backup))

"""Make the 2026-12-08 hand fixes to law-extracted producer_charge rows survive the next reload.

load_producer_charges.py rebuilds law_extraction rows from bills.compliance_details.fee_amounts: it resets
status, dates and notes, and drops a row whose fee text no longer matches its classification. The cups
and bags deep dives corrected some of these rows by hand (dates, expiry, Bulgaria's item labels) and some
fee texts (Netherlands balloons and tobacco filters, Latvia's timber rate). This:
  1. copies the corrected fee text, amount and basis onto the row, so its classification still matches;
  2. marks the row reviewed, which the loader now leaves alone on upsert as well as on delete.

  python scripts/protect_charge_fixes.py --dsn postgresql://...            # report only
  python scripts/protect_charge_fixes.py --dsn postgresql://... --apply
"""
import argparse
import asyncio
import json
import sys
from pathlib import Path

import asyncpg

sys.path.insert(0, str(Path(__file__).parent))
import load_producer_charges as lpc  # noqa: E402

REVIEWER = "deep-dive fixes 2026-12-08"
# producer_charge ids (law_extraction) corrected by correct_bag_rule_details.py / correct_fee_rows_cup_recheck.py
IDS = [650, 651, 652, 653,            # WA charges: dates, statute
       473,                           # CY charge: expired 2023
       1757,                          # PL PLN 1 cap: note on the real rate
       1852,                          # DK DKK 4: since 2021
       230,                           # ZM: 1,000 fee units = ZMW 400
       1345,                          # ES plastic tax 450/t
       *range(1483, 1493),            # BG cup and container charges: labels, years, status
       1689, 1690, 1691, 1692,        # NL balloons and tobacco filters: units
       1898]                          # LV timber per m³

# Labels that must follow the corrected unit.
LABELS = {1689: "SUP contribution 2023, balloons, per tonne", 1690: "SUP contribution 2024, balloons, per tonne",
          1691: "SUP contribution 2023, tobacco filters, per filter", 1692: "SUP contribution 2024, tobacco filters, per filter"}


async def main(dsn, apply):
    conn = await asyncpg.connect(dsn, ssl=False)
    try:
        for cid in IDS:
            r = await conn.fetchrow("select id, bill_id, rate_index, label, product_scope, amount, basis, reviewed, origin "
                                    "from producer_charge where id=$1", cid)
            if not r or r["origin"] != "law_extraction":
                print(f"charge {cid}: not found or not law_extraction, skipped")
                continue
            fa = json.loads(await conn.fetchval("select compliance_details->'fee_amounts'->'rates' from bills where id=$1",
                                                r["bill_id"]) or "[]")
            rate = fa[r["rate_index"]] if r["rate_index"] < len(fa) else None
            sets = {}
            if rate:
                scope = (rate.get("material") or "")[:500] or None
                amt = lpc.num(rate.get("amount"))
                basis = lpc.basis_of(rate.get("basis"), r["label"])
                if scope != r["product_scope"]:
                    sets["product_scope"] = scope
                if amt is not None and (r["amount"] is None or float(r["amount"]) != float(amt)):
                    sets["amount"] = amt
                if basis != r["basis"]:
                    sets["basis"] = basis
            else:
                print(f"charge {cid}: no fee entry at index {r['rate_index']} (kept as is)")
            if cid in LABELS and r["label"] != LABELS[cid]:
                sets["label"] = LABELS[cid]
            if not r["reviewed"]:
                sets["reviewed"] = True
            if not sets:
                print(f"charge {cid}: already protected")
                continue
            print(f"charge {cid} ({r['label'][:50]}): " + "; ".join(
                f"{k}: {str(r[k])[:40]!r} -> {str(v)[:40]!r}" for k, v in sets.items()))
            if apply:
                sets.update(reviewed_by=REVIEWER)
                cols = ", ".join(f"{k}=${i + 2}" for i, k in enumerate(sets))
                await conn.execute(f"update producer_charge set {cols}, reviewed_at=now(), updated_at=now() where id=$1",
                                   cid, *sets.values())
        print("applied" if apply else "dry run: nothing written (pass --apply)")
    finally:
        await conn.close()


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()
    asyncio.run(main(a.dsn, a.apply))

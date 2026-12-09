"""Fee-row corrections found re-checking the cups deep dive against prod (2026-12-08).

Idempotent and guarded: every change names the row it expects (bill id + title fragment, or
producer_charge id + label fragment) and skips anything that doesn't match. Dry run by default.

  python scripts/correct_fee_rows_cup_recheck.py --dsn postgresql://...            # report only
  python scripts/correct_fee_rows_cup_recheck.py --dsn postgresql://... --apply

What it fixes (bills.compliance_details.fee_amounts.rates feed the dashboard's Fees section;
producer_charge feeds the cost estimator):
  - Spain, Law 7/2022: the plastic tax was stored as 0.45 per TONNE; it is €0.45/kg = €450/t.
  - Netherlands, the two SUP policy rules: category cost totals (e.g. "Drinking cups ... total cost
    share") were stored as rates; they are what the whole category pays, not a rate per producer, so
    they move to a note. Balloons were "per unit" though stated per kg; tobacco filters were stated
    per 1,000 units but stored as a per-unit amount.
  - Bulgaria, Decree 354/2021: Annex 1 Part A item 1 is cups and item 2 food containers; the rows
    called both "food/beverage containers". The law_extraction producer_charge rows get their years.
  - Latvia, Natural Resources Tax Law: unprocessed timber is €75 per cubic metre, stored as
    €75,000 per tonne.
  - Freiburg and Tübingen packaging taxes (producer_charge): start dates were missing; Freiburg's
    has applied since 1 Jan 2026 and is limited to drink and ice-cream cups from 2027 (council vote
    of 20 Oct 2026). Tübingen's since 1 Jan 2022.
"""
import argparse
import asyncio
import copy
import datetime
import json

import asyncpg

FIXED_ON = "2026-12-08"


# ── fee_amounts edits: bill id -> (title fragment, fn(rates, fee_amounts) -> note) ──────────────────

def fix_es(rates, fa):
    for r in rates:
        if (r.get("material") or "").startswith("Non-recycled plastic in non-reusable plastic packaging") \
                and r.get("basis") == "per_ton" and float(r.get("amount") or 0) == 0.45:
            r["amount"] = 450
    return "plastic tax: €0.45/kg stored as 0.45 per tonne; now 450 per tonne"


def _nl(rates, fa):
    moved = []
    for r in rates:
        m = r.get("material") or ""
        if "total cost share" in m or "total category cost share" in m:
            moved.append(f"{m}: €{float(r['amount']):,.2f}")
            continue
        if m.startswith("Balloons (ballonnen)") and r.get("basis") == "per_unit" and "per kg" in m:
            r["amount"] = round(float(r["amount"]) * 1000, 2)
            r["basis"] = "per_ton"
            r["material"] = m.replace("per kg", "per kg, shown per tonne")
        if m.startswith("Plastic-containing tobacco filters") and r.get("basis") == "per_unit" \
                and "per 1,000 uni" in m and float(r["amount"]) > 0.1:
            r["amount"] = round(float(r["amount"]) / 1000, 6)
            r["material"] = m.replace("per 1,000 units", "per 1,000 units, shown per unit")
    rates[:] = [r for r in rates if not ("total cost share" in (r.get("material") or "")
                                         or "total category cost share" in (r.get("material") or ""))]
    if moved:
        prior = [n for n in (fa.get("category_cost_totals") or []) if n not in moved]
        fa["category_cost_totals"] = prior + moved
    return ("category cost totals moved out of rates (not a per-producer rate); balloons per tonne; "
            "tobacco filters per unit")


def fix_bg(rates, fa):
    for r in rates:
        m = r.get("material") or ""
        if m.startswith("Annex 1 Part A t.1"):
            year = m.rsplit(",", 1)[-1].strip()
            r["material"] = f"Single-use plastic cups and lids (Annex 1 Part A item 1), minimum charge per cup, {year}"
        elif m.startswith("Annex 1 Part A t.2"):
            year = m.rsplit(",", 1)[-1].strip()
            r["material"] = (f"Single-use plastic food containers (Annex 1 Part A item 2), minimum charge per "
                             f"container, {year}")
    return "item 1 is cups, item 2 food containers (both were labelled food/beverage containers)"


def fix_lv(rates, fa):
    for r in rates:
        m = r.get("material") or ""
        if m.startswith("Unprocessed timber sold outside EU/EEA") and float(r.get("amount") or 0) == 75000:
            r["amount"] = 75
            r["basis"] = "unspecified"
            r["material"] = "Unprocessed timber sold outside EU/EEA (from 2027-01-01), per cubic metre"
    return "timber: €75 per m³, stored as €75,000 per tonne"


FEE_FIXES = {
    108267: ("Law 7/2022", fix_es),
    108262: ("Policy Rule on Articles 3.1 and 3.2", _nl),
    108263: ("Policy Rule on Articles 3.1 and 3.2", _nl),
    114736: ("Decree No. 354/2021", fix_bg),
    108422: ("Natural Resources Tax Law", fix_lv),
}

# ── producer_charge edits: id -> (label fragment, {column: value}) ──────────────────────────────────
D = datetime.date
CHARGE_FIXES = {
    1345: ("Plastic packaging tax", {"amount": 450}),  # ES law_extraction: 0.45 per_tonne -> 450
    13063: ("Freiburg packaging tax", {
        "effective_from": D(2026, 1, 1),
        "conditions": "Charged per component, uncapped. In force since 1 Jan 2026 for cups, food containers "
                      "(€0.50) and cutlery (€0.20). The council voted on 20 Oct 2026 to limit it to single-use "
                      "drink and ice-cream cups from 2027."}),
    13062: ("Tübingen packaging tax", {"effective_from": D(2022, 1, 1)}),
}
# Bulgaria's law_extraction rows: label -> (from, to, status). Curated rows already carry 2026/2027.
BG_YEARS = {
    "2023": (D(2023, 1, 1), D(2023, 12, 31), "expired"),
    "2024": (D(2024, 1, 1), D(2024, 12, 31), "expired"),
    "2025": (D(2025, 1, 1), D(2025, 12, 31), "expired"),
    "2026": (D(2026, 1, 1), D(2026, 12, 31), "in_force"),
    "from 2027": (D(2027, 1, 1), None, "scheduled"),
    "2027+": (D(2027, 1, 1), None, "scheduled"),
}


async def main(dsn, apply):
    conn = await asyncpg.connect(dsn, ssl=False)
    try:
        statuses = {r[0] for r in await conn.fetch("select distinct status from producer_charge")}
        for bid, (frag, fn) in FEE_FIXES.items():
            row = await conn.fetchrow("select title, compliance_details::text cd from bills where id=$1", bid)
            if not row or frag.lower() not in (row["title"] or "").lower():
                print(f"bill {bid}: not found or title doesn't match '{frag}', skipped")
                continue
            before = json.loads(row["cd"])
            after = copy.deepcopy(before)
            fa = after.get("fee_amounts") or {}
            rates = fa.get("rates") or []
            note = fn(rates, fa)
            if fa == (before.get("fee_amounts") or {}):
                print(f"bill {bid}: already correct")
                continue
            after["_corrections"] = [e for e in (after.get("_corrections") or []) if e.get("note") != note] + \
                [{"on": FIXED_ON, "note": note}]
            old_r = (before.get("fee_amounts") or {}).get("rates") or []
            print(f"bill {bid} ({row['title'][:50]}): {note}")
            for r in old_r:
                if r not in rates:
                    print(f"    - {r.get('amount')} {r.get('currency')} {r.get('basis')} | {(r.get('material') or '')[:80]}")
            for r in rates:
                if r not in old_r:
                    print(f"    + {r.get('amount')} {r.get('currency')} {r.get('basis')} | {(r.get('material') or '')[:80]}")
            if apply:
                await conn.execute("update bills set compliance_details=$1::jsonb, updated_at=now() where id=$2",
                                   json.dumps(after, ensure_ascii=False), bid)

        for cid, (frag, cols) in CHARGE_FIXES.items():
            row = await conn.fetchrow("select * from producer_charge where id=$1", cid)
            if not row or frag.lower() not in (row["label"] or "").lower():
                print(f"charge {cid}: not found or label doesn't match '{frag}', skipped")
                continue
            if cid == 1345 and not (row["basis"] == "per_tonne" and float(row["amount"]) == 0.45):
                print(f"charge {cid}: already correct")
                continue
            diff = {k: v for k, v in cols.items() if row[k] != v and not (k == "amount" and float(row[k]) == v)}
            if not diff:
                print(f"charge {cid}: already correct")
                continue
            print(f"charge {cid} ({row['label']}): " + "; ".join(f"{k}: {row[k]!r} -> {v!r}" for k, v in diff.items()))
            if apply:
                sets = ", ".join(f"{k}=${i + 2}" for i, k in enumerate(diff))
                await conn.execute(f"update producer_charge set {sets}, updated_at=now() where id=$1", cid, *diff.values())

        for row in await conn.fetch("select id, label, effective_from, effective_to, status from producer_charge "
                                    "where jurisdiction='BG' and origin='law_extraction' and label like 'SUP %'"):
            key = next((k for k in BG_YEARS if row["label"].endswith(f"{k}, per item")), None)
            if not key:
                print(f"charge {row['id']} ({row['label']}): no year in label, skipped")
                continue
            frm, to, status = BG_YEARS[key]
            if status not in statuses and status != "in_force":
                status = row["status"]  # only use statuses the table already holds
            label = row["label"].replace("SUP cup charge (Part A t.1)", "Single-use plastic cup charge (Annex 1 Part A item 1)") \
                                .replace("SUP food container charge (Part A t.2)", "Single-use plastic food container charge (Annex 1 Part A item 2)")
            want = {"effective_from": frm, "effective_to": to, "status": status, "label": label[:120]}
            diff = {k: v for k, v in want.items() if row[k] != v}
            if not diff:
                print(f"charge {row['id']}: already correct")
                continue
            print(f"charge {row['id']} ({row['label']}): " + "; ".join(f"{k}: {row[k]!r} -> {v!r}" for k, v in diff.items()))
            if apply:
                sets = ", ".join(f"{k}=${i + 2}" for i, k in enumerate(diff))
                await conn.execute(f"update producer_charge set {sets}, updated_at=now() where id=$1", row["id"], *diff.values())
        print("applied" if apply else "dry run: nothing written (pass --apply)")
    finally:
        await conn.close()


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()
    asyncio.run(main(a.dsn, a.apply))

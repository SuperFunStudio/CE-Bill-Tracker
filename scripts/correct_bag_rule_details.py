"""Carryout-bag corrections from the bags deep dive (2026-12-08), for records already on prod.

Idempotent and guarded: each fix names the row it expects (bill id + title fragment, or
producer_charge id + label fragment) and skips anything that doesn't match. Dry run by default.

  python scripts/correct_bag_rule_details.py --dsn postgresql://...           # report only
  python scripts/correct_bag_rule_details.py --dsn postgresql://... --apply

Out of scope here (listed in the deep dive): laws missing from prod altogether (CA SB 1053, NY, CT,
OR, ME, RI, the UK charges, Ireland, ...), which need adding as new rows, and fixes that need a source
read first (Delaware's "10 mil" reusable rule, Ecuador's recycled-content steps, the OR/CO 2026 kraft
rates behind the CAA portal, Poland's duplicate consolidated texts).
"""
import argparse
import asyncio
import copy
import datetime
import json
from decimal import Decimal

import asyncpg

FIXED_ON = "2026-12-08"
D = datetime.date


def _bans(cd):
    b = cd.get("bans_restrictions")
    return b.get("items") if isinstance(b, dict) and isinstance(b.get("items"), list) else []


def _set_ban_date(cd, match, date, target=None):
    for it in _bans(cd):
        if match(it.get("target") or ""):
            it["effective_date"] = date
            if target:
                it["target"] = target


def _drop_bans(cd, match):
    b = cd.get("bans_restrictions")
    if isinstance(b, dict) and isinstance(b.get("items"), list):
        b["items"] = [it for it in b["items"] if not match(it.get("target") or "")]


def _date_deadline(cd, match, date):
    for d in cd.get("deadlines") or []:
        if isinstance(d, dict) and d.get("date") is None and match(d.get("description") or ""):
            d["date"] = date


has = lambda *words: (lambda s: all(w.lower() in s.lower() for w in words))


# ── compliance_details edits: bill id -> (title fragment, fn(cd) -> note) ───────────────────────────

def nj(cd):
    _date_deadline(cd, has("single-use plastic carryout bags"), "2022-05-04")
    return "bag ban dated May 4, 2022 (two years after P.L. 2020, c.117 took effect)"


def de_hb212(cd):
    _set_ban_date(cd, has("carryout bags"), "2022-07-01")
    return "film carryout bag ban dated Jul 1, 2022 (the 2021 amendment's start)"


def wales(cd):
    for it in _bans(cd):
        if "bag" in (it.get("target") or "").lower() and it.get("effective_date"):
            it["effective_date"] = None
            it["target"] = it["target"].rstrip(".") + " (enacted, not yet commenced)"
    return "the Act's carrier-bag ban has not been commenced; no date"


def eu_720(cd):
    ct = cd.get("collection_targets")
    if isinstance(ct, dict):
        for t in ct.get("targets") or []:
            if (t.get("material") or "").startswith("lightweight plastic carrier bags"):
                cap = {"2019": 90, "2025": 40}.get(str(t.get("by_year")))
                if cap:
                    t["material"] = (f"lightweight plastic carrier bags: consumption cap of {cap} bags per person a year"
                                     + (" (and every year after)" if cap == 40 else ""))
    _drop_bans(cd, has("provided free of charge"))
    return ("consumption caps of 90 (2019) and 40 (2025 on) bags a person stated; 'no free bags' was an option "
            "for member states, not a sales ban; the directive's provisions lapse with Directive 94/62/EC on "
            "Aug 12, 2026 (PPWR)")


def eu_decision(cd):
    _drop_bans(cd, lambda s: True)
    return "a best-practice reference document, not binding law: no bans"


def nl_free_bags(cd):
    _drop_bans(cd, has("plastic carrier bags"))
    return "plastic carrier bags may be sold, just not given free: not a sales ban"


def at_awg(cd):
    _set_ban_date(cd, has("carrier bags"), "2020-01-01")
    return "plastic carrier bag ban dated Jan 1, 2020 (§13j)"


def gr_strategy(cd):
    _drop_bans(cd, has("plastic bags"))
    return "the strategy restates policy; the bag levy is Law 4496/2017 art. 6 (€0.07 a bag), not this text"


def in_2024(cd):
    _drop_bans(cd, lambda s: s in ("Non-woven carry bags less than 60 GSM", "Carry bags less than 120 micron thickness"))
    return "120 µm and 60 GSM limits belong to G.S.R. 571(E) of 2021 (Sep 30, 2021 and Dec 31, 2022), already on that row"


def vn_1746(cd):
    _drop_bans(cd, has("non-biodegradable plastic bags"))
    return "a non-binding action plan; the binding bag rule is Decree 08/2022 art. 64"


def ca_sor(cd):
    for it in _bans(cd):
        if it.get("type") == "design_ban" and it.get("target") == "Single-use plastic checkout bags":
            it["target"] = "Manufacture and import of single-use plastic checkout bags"
            it["effective_date"] = "2022-12-20"
    return "checkout bags: manufacture and import ban Dec 20, 2022; export ban Dec 20, 2025 added as a deadline"


def nsw(cd):
    _set_ban_date(cd, has("lightweight plastic bags"), "2022-06-01")
    _date_deadline(cd, has("lightweight plastic bags prohibition"), "2022-06-01")
    return "lightweight bag ban dated Jun 1, 2022"


def pe(cd):
    b = cd.setdefault("bans_restrictions", {"status": "present", "items": []})
    items = b.setdefault("items", [])
    t = "Non-reusable polymeric bags in supermarkets, self-service stores, warehouses and general commerce"
    if not any(i.get("target") == t for i in items):
        items.append({"type": "sales_ban", "target": t, "effective_date": "2021-12-19"})
    rr = cd.get("reuse_refill")
    if isinstance(rr, dict):
        rr["targets"] = [x for x in rr.get("targets") or [] if not (x.get("by_year") == "2021" and "Polymeric bags" in (x.get("scope") or ""))]
    return "the 2021 step is a ban on non-reusable bags (36 months after the law), not a reuse target"


def zm(cd):
    fa = cd.get("fee_amounts") or {}
    for r in fa.get("rates") or []:
        if r.get("currency") == "ZMW" and float(r.get("amount") or 0) == 1000 and "carrier" in (r.get("material") or "").lower():
            r["amount"] = 400
            r["material"] = (r.get("material") or "") + " (1,000 fee units at ZMW 0.40)"
    return "the fee is 1,000 fee units, which is ZMW 400, not ZMW 1,000"


BILL_FIXES = {
    83093: ("single-use plastic carryout bags", nj),
    82469: ("RECYCLING AND WASTE REDUCTION", de_hb212),
    108172: ("Single-use Plastic Products) (Wales) Act 2023", wales),
    107334: ("2015/720", eu_720),
    107285: ("2015/801", eu_decision),
    107600: ("2020/519", eu_decision),
    108241: ("Regeling beheer verpakkingen", nl_free_bags),
    108327: ("AWG 2002", at_awg),
    114722: ("National Circular Economy Strategy", gr_strategy),
    111387: ("Amendment) Rules, 2024", in_2024),
    115906: ("1746", vn_1746),
    108504: ("Single-use Plastics Prohibition Regulations", ca_sor),
    108643: ("Plastic Reduction and Circular Economy Act 2021", nsw),
    111349: ("Law 30884", pe),
    114004: ("Extended Producer Responsibility", zm),
}

# Bill status: id -> (title fragment, from, to, note)
STATUS_FIXES = {
    80773: ("Plastics and Packaging Reduction Act", "passed", "failed",
            "died in committee Mar 18, 2020; Maryland has no statewide bag law"),
    108217: ("Packaging Act (VerpackG)", "enacted", "repealed",
             "repealed Aug 12, 2026; replaced by the VerpackDG (bag ban now §12)"),
    108296: ("2016:1041", "enacted", "repealed", "repealed Jan 1, 2022"),
}

# producer_charge edits: id -> (label fragment, {column: value})
CHARGE_FIXES = {
    473: ("Thin plastic carrier bag charge", {
        "status": "expired", "effective_from": D(2018, 7, 1), "effective_to": D(2023, 2, 17),
        "conditions": "Replaced on Feb 18, 2023 by a ban on plastic bags under 50 µm (KDP 68/2022)."}),
    1757: ("Light plastic bag recycling fee, max per bag", {
        "conditions": "Statutory maximum. The rate actually charged is PLN 0.20 a bag, set by regulation (Dz.U. 2019 poz. 1639)."}),
    1852: ("Carrier bag minimum charge", {"effective_from": D(2021, 1, 1)}),
    13294: ("Environmental Protection Fund fee, plastic carrier bags", {
        "confidence": "unverified",
        "conditions": "Equals HRK 1,500/t at the euro conversion rate: an old kuna rate, not a confirmed 2026 rate."}),
    13105: ("GEKAP), plastic carrier bag", {"payer": "retailer_or_outlet"}),
    230: ("EPR registration, plastic bags", {
        "amount": Decimal("400"), "conditions": "1,000 fee units at ZMW 0.40 a unit."}),
    650: ("Paper carryout bag charge, per bag", {
        "status": "expired", "effective_to": D(2025, 12, 31),
        "conditions": "RCW 70A.530 (SB 5323, 2020), to Dec 31, 2025; this row's bill only amended the paper spec."}),
    651: ("Reusable plastic bag charge, per bag", {
        "status": "expired", "effective_to": D(2025, 12, 31),
        "conditions": "RCW 70A.530 (SB 5323, 2020), to Dec 31, 2025."}),
    652: ("Paper carryout bag charge from 2026", {
        "effective_from": D(2026, 1, 1),
        "conditions": "RCW 70A.530 as amended by ESHB 1293 (2025). Paper bags under 882 cubic inches need no charge, per Ecology."}),
    653: ("Reusable plastic bag charge from 2026", {
        "effective_from": D(2026, 1, 1),
        "conditions": "RCW 70A.530 as amended by ESHB 1293 (2025). Film reusables must be 4 mil from Jan 1, 2028."}),
}

# New curated producer_charge rows, matched on (jurisdiction, label) so reruns don't duplicate.
NEW_CHARGES = [
    {"jurisdiction": "PL", "region": "PL", "category": "packaging", "line_type": "collected_charge",
     "label": "Plastic carrier bag recycling fee, per bag", "payer": "consumer", "basis": "per_unit",
     "amount": Decimal("0.20"), "currency": "PLN", "effective_from": D(2018, 1, 1), "status": "in_force",
     "confidence": "verified", "origin": "deep_dive", "product_scope": "plastic carrier bags",
     "conditions": "Charged on plastic bags of any thickness except very light bags under 15 µm needed for hygiene or "
                   "loose food. The retailer remits it to the state budget.",
     "source_label": "Regulation on the recycling fee rate (Dz.U. 2019 poz. 1639)",
     "source_url": "https://api.sejm.gov.pl/eli/acts/DU/2019/1639"},
]

# New compliance_deadlines rows: (bill id, title fragment, date, type, description, source url)
NEW_DEADLINES = [
    (83093, "single-use plastic carryout bags", D(2022, 5, 4), "compliance",
     "Ban on single-use plastic carryout bags (all stores and food service businesses) and single-use paper "
     "carryout bags (grocery stores of 2,500 sq ft or more) takes effect", "https://pub.njleg.gov/bills/2020/PL20/117_.PDF"),
    (108643, "Plastic Reduction and Circular Economy Act 2021", D(2022, 6, 1), "compliance",
     "Ban on lightweight plastic bags (with handles, 35 microns or less) takes effect",
     "https://www.epa.nsw.gov.au/Your-environment/Plastics/About-the-bans"),
    (108504, "Single-use Plastics Prohibition Regulations", D(2025, 12, 20), "compliance",
     "Prohibition on manufacture for export of single-use plastic checkout bags, cutlery, foodservice ware, "
     "stir sticks and straws comes into force",
     "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2022-138/FullText.html"),
]


async def main(dsn, apply):
    conn = await asyncpg.connect(dsn, ssl=False)
    try:
        async def title_ok(bid, frag):
            t = await conn.fetchval("select title from bills where id=$1", bid)
            if not t or frag.lower() not in t.lower():
                print(f"bill {bid}: not found or title doesn't match '{frag}', skipped")
                return False
            return True

        for bid, (frag, fn) in BILL_FIXES.items():
            if not await title_ok(bid, frag):
                continue
            row = await conn.fetchrow("select title, compliance_details::text cd from bills where id=$1", bid)
            before = json.loads(row["cd"] or "{}")
            after = copy.deepcopy(before)
            note = fn(after)
            if {k: v for k, v in after.items() if k != "_corrections"} == {k: v for k, v in before.items() if k != "_corrections"}:
                print(f"bill {bid}: already correct")
                continue
            after["_corrections"] = [e for e in (after.get("_corrections") or []) if e.get("note") != note] + \
                [{"on": FIXED_ON, "note": note}]
            changed = sorted(k for k in after if k != "_corrections" and after.get(k) != before.get(k))
            print(f"bill {bid} ({row['title'][:55]}): {note} [{', '.join(changed)}]")
            if apply:
                await conn.execute("update bills set compliance_details=$1::jsonb, updated_at=now() where id=$2",
                                   json.dumps(after, ensure_ascii=False), bid)

        for bid, (frag, frm, to, note) in STATUS_FIXES.items():
            if not await title_ok(bid, frag):
                continue
            st = await conn.fetchval("select status from bills where id=$1", bid)
            if st == to:
                print(f"bill {bid}: status already {to}")
                continue
            if st != frm:
                print(f"bill {bid}: status is {st}, expected {frm}; skipped")
                continue
            print(f"bill {bid}: status {frm} -> {to} ({note})")
            if apply:
                cd = json.loads(await conn.fetchval("select compliance_details::text from bills where id=$1", bid) or "{}")
                cd["_corrections"] = [e for e in (cd.get("_corrections") or []) if e.get("note") != note] + \
                    [{"on": FIXED_ON, "note": note}]
                await conn.execute("update bills set status=$1, compliance_details=$2::jsonb, updated_at=now() where id=$3",
                                   to, json.dumps(cd, ensure_ascii=False), bid)

        for cid, (frag, cols) in CHARGE_FIXES.items():
            row = await conn.fetchrow("select * from producer_charge where id=$1", cid)
            if not row or frag.lower() not in (row["label"] or "").lower():
                print(f"charge {cid}: not found or label doesn't match '{frag}', skipped")
                continue
            diff = {k: v for k, v in cols.items()
                    if not (row[k] == v or (k == "amount" and row[k] is not None and float(row[k]) == v))}
            if not diff:
                print(f"charge {cid}: already correct")
                continue
            print(f"charge {cid} ({row['label'][:50]}): " + "; ".join(f"{k}: {row[k]!r} -> {v!r}" for k, v in diff.items()))
            if apply:
                sets = ", ".join(f"{k}=${i + 2}" for i, k in enumerate(diff))
                await conn.execute(f"update producer_charge set {sets}, updated_at=now() where id=$1", cid, *diff.values())

        for ch in NEW_CHARGES:
            exists = await conn.fetchval("select id from producer_charge where jurisdiction=$1 and label=$2 and origin=$3",
                                         ch["jurisdiction"], ch["label"], ch["origin"])
            if exists:
                print(f"new charge {ch['jurisdiction']} '{ch['label']}': already there (id {exists})")
                continue
            print(f"new charge {ch['jurisdiction']} '{ch['label']}': {ch['amount']} {ch['currency']} {ch['basis']}")
            if apply:
                cols = list(ch)
                await conn.execute(f"insert into producer_charge ({', '.join(cols)}, created_at, updated_at) values "
                                   f"({', '.join(f'${i + 1}' for i in range(len(cols)))}, now(), now())", *ch.values())

        for bid, frag, date, dtype, desc, url in NEW_DEADLINES:
            if not await title_ok(bid, frag):
                continue
            if await conn.fetchval("select 1 from compliance_deadlines where bill_id=$1 and deadline_date=$2 and description=$3",
                                   bid, date, desc):
                print(f"deadline {bid} {date}: already there")
                continue
            print(f"deadline {bid} {date}: add '{desc[:70]}'")
            if apply:
                b = await conn.fetchrow("select state, region from bills where id=$1", bid)
                await conn.execute("insert into compliance_deadlines (bill_id, state, region, deadline_type, deadline_date, "
                                   "description, source_url, reminder_sent) values ($1,$2,$3,$4,$5,$6,$7,false)",
                                   bid, b["state"], b["region"], dtype, date, desc, url)
        print("applied" if apply else "dry run: nothing written (pass --apply)")
    finally:
        await conn.close()


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()
    asyncio.run(main(a.dsn, a.apply))

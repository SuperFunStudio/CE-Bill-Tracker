"""Correct cup-related rules in bills.compliance_details that the extractor got wrong or left out.

Found in the Dec 2026 review of cup rules (PET, PP, foamed PS, coated paper). Each fix was checked
against the law's own text:

1. California SB 54 (2022), the Plastic Pollution Prevention and Packaging Producer Responsibility Act.
   The record was a summary-level extraction. From the chaptered text stored in bill_texts, it now adds:
   - the expanded polystyrene food service ware rule (Pub. Res. Code 42057(i)): EPS food service ware may
     not be sold unless producers show EPS meets 25% recycling from 2025, 30% from 2028, 50% from 2030
     and 65% from 2032;
   - the 30% (2028) and 40% (2030) recycling steps for plastic covered material (42050(c));
   - the source-reduction schedule (42057(a)): 10% by 2027, 20% by 2030, 25% by 2032;
   - the small-business exemption under $1M California gross sales (42060(a)(5)), which doesn't lift
     the 2032 recyclable-or-compostable duty;
   - a date on the PRO-participation sales ban (plan approval or 1 Jan 2027, whichever is sooner).
2. EU PPWR (Regulation 2025/40): the 2029 item read as if EPS cups were first banned in 2029. EPS food
   containers, beverage containers and cups have been banned since 3 Jul 2021 (Directive 2019/904,
   Annex Part B). PPWR art. 67(5) adds extruded polystyrene (XPS) to that ban from 12 Feb 2029 (art. 71),
   and member states must transpose it.
3. Latvia, Natural Resources Tax Law: "single-use plastic-containing cups and lids" was stored as a
   material restriction. There's no ban. Since 1 Jan 2024 the seller pays the natural resources tax on
   them per kg (arts. 3(1)(3), 24(1), Annex 7) and the recovery-scheme exemption doesn't apply (art. 8(1¹)).
4. Italy, Decree-law 143/2026 (compostability of certain packaging): the details were right, but the row
   had no effective_date. Set to 8 Aug 2026, the day after publication in GU 182.

5. US state foam bans added on 2026-12-04 with scripts/add_bill_from_legiscan.py (ME LD 289, MD HB 109, VT S.113,
   WA SB 5022, VA HB 1902, DE SB 51, RI H 5090, DC B20-573, and NY's 2020 budget Part PP), then extracted from
   their chaptered text. Fixes on top:
   - New Jersey S864 (P.L. 2020, c. 117): status was "introduced" (fixed by the re-add), and the foam items had no
     date. The ban started 4 May 2022, 18 months after approval. Notes the DEP rule's temporary exemptions.
   - Virginia HB 1902: the Code still says 2023 and 2025, but the 2024 budget (HB 6001 Item 362 C) set 1 Jul 2025
     for chains with 20+ locations and 1 Jul 2026 for all vendors. Ban items and deadline rows move.
   - Maine LD 289: notes the amendments that end the raw-meat/egg exclusion and the wholesale exemption 1 Jul 2027.
   - New York: titled as Part PP, since the row carries the whole budget bill's LegiScan id.
   - The new rows get their state jurisdiction and is_amending=false.

Sweden's ordinance 2021:996 was checked too: its § 14 ban on single-use cups with more than 15% plastic,
from 1 Jan 2024, is stored correctly, so it isn't touched.

Each changed envelope gets `_corrected` + `_basis` and the row gets a `_corrections` log entry, as in
scripts/correct_india_epr_details.py. Idempotent: a second run changes nothing. Rows are found by id and
checked against a title fragment, so a run against another database skips rather than edits the wrong row.

    venv/Scripts/python scripts/correct_cup_rule_details.py --dsn postgresql://signalscout:PW@127.0.0.1:5436/signalscout
    venv/Scripts/python scripts/correct_cup_rule_details.py --dsn ... --apply
"""
import argparse
import asyncio
import copy
import datetime
import json

import asyncpg

FIXED_ON = "2026-12-04"

# ── California SB 54 ──────────────────────────────────────────────────────────────────────────────
SB54_EPS_ITEM = {
    "type": "sales_ban",
    "target": "Expanded polystyrene food service ware, including foam cups, unless producers show all EPS meets "
              "the recycling rates: 25% from 1 Jan 2025, 30% from 2028, 50% from 2030, 65% from 2032 and "
              "every year after",
    "effective_date": "2025",
    "_corrected": True,
}
SB54_EPS_EXCERPT = (
    "(i) Producers of expanded polystyrene food service ware shall not sell, offer for sale, distribute, or "
    "import in or into the state expanded polystyrene food service ware unless the producer demonstrates to "
    "the department that all expanded polystyrene meets the following recycling rates: (A) Not less than 25 "
    "percent on and after January 1, 2025. (B) Not less than 30 percent on and after January 1, 2028. (C) Not "
    "less than 50 percent on and after January 1, 2030. (D) Not less than 65 percent on and after January 1, "
    "2032, and annually thereafter.")
SB54_PLASTIC = "Plastic covered material"
SB54_EPS = "Expanded polystyrene food service ware (condition for continued sale, 42057(i))"
SB54_TARGETS = (
    [{"basis": "weight", "by_year": y, "percent": p, "material": SB54_PLASTIC}
     for y, p in [("2028", 30), ("2030", 40), ("2032", 65)]]
    + [{"basis": "weight", "by_year": y, "percent": p, "material": SB54_EPS}
       for y, p in [("2025", 25), ("2028", 30), ("2030", 50), ("2032", 65)]])
SB54_EXEMPTION = (
    "Small producers, retailers and wholesalers with under $1,000,000 in California gross sales in the most "
    "recent calendar year (42060(a)(5)). They still must meet the 2032 recyclable-or-compostable rule, and "
    "CalRecycle can deny the exemption if it would stop a material category from complying.")
SB54_PHASES = [
    "1 Jan 2024: producers of covered material form and join a PRO (42051(a))",
    "1 Jan 2025: EPS food service ware must reach 25% recycling to stay on sale (42057(i))",
    "From plan approval or 1 Jan 2027, whichever is sooner: producers may sell covered material only through an "
    "approved PRO plan or an approved individual plan",
    "1 Jan 2027: source reduction of plastic covered material at least 10%, of which at least 2% through reuse "
    "or refill (42057(a)(2)(C)); PRO's $500 million yearly surcharge starts",
    "1 Jan 2028: plastic covered material recycling at least 30%; EPS food service ware at least 30%",
    "1 Jan 2030: source reduction at least 20%, of which at least 4% through reuse or refill; plastic recycling "
    "at least 40%; EPS at least 50%",
    "1 Jan 2032: source reduction 25% by weight and by plastic component, at least 10% through reuse, refill or "
    "eliminating a plastic component; all covered material recyclable or compostable; plastic and EPS "
    "recycling at least 65%",
    "1 Jan 2037: the yearly surcharge ends",
]


def fix_sb54(cd):
    br = cd.get("bans_restrictions") or {}
    items = []
    for i in (br.get("items") or []):
        t = i.get("target", "") if isinstance(i, dict) else ""
        if t.startswith("Expanded polystyrene food service ware"):
            continue
        if t.startswith("Producers not approved to participate"):
            i = {**i, "target": "Covered material from producers not approved to participate in a PRO's plan "
                                "or an approved individual plan (from plan approval or 1 Jan 2027, whichever "
                                "is sooner)", "effective_date": "2027", "_corrected": True}
        items.append(i)
    br.update({"items": items + [SB54_EPS_ITEM], "status": "present"})
    cd["bans_restrictions"] = br

    ct = cd.get("collection_targets") or {}
    kept = [t for t in (ct.get("targets") or [])
            if t.get("material") not in (SB54_PLASTIC, SB54_EPS)]
    ct.update({"status": "present", "targets": SB54_TARGETS + kept, "_corrected": True,
               "_basis": "statute text: 42050(c) plastic recycling steps and 42057(i) EPS food service ware rates",
               "eps_source_excerpt": SB54_EPS_EXCERPT})
    cd["collection_targets"] = ct
    cd["exemptions"] = [SB54_EXEMPTION]
    cd["implementation_phases"] = SB54_PHASES
    return ("added the EPS food service ware rule, the 2028/2030 recycling steps, the source-reduction "
            "schedule and the small-business exemption, from the chaptered text")


# ── EU PPWR ───────────────────────────────────────────────────────────────────────────────────────
PPWR_XPS_TARGET = (
    "Food containers, beverage containers and cups made of extruded polystyrene (XPS), including lids: PPWR "
    "art. 67(5) adds XPS to Directive 2019/904's Part B ban from 12 Feb 2029, for member states to transpose. "
    "The same items in expanded polystyrene (EPS) have been banned since 3 Jul 2021.")


def fix_ppwr(cd):
    br = cd.get("bans_restrictions") or {}
    items = []
    for i in (br.get("items") or []):
        t = i.get("target", "") if isinstance(i, dict) else ""
        if t.startswith("Food containers, beverage containers and cups made of e"):
            i = {**i, "target": PPWR_XPS_TARGET, "effective_date": "2029-02-12", "_corrected": True,
                 "source_url": "http://publications.europa.eu/resource/celex/32025R0040"}
        items.append(i)
    br["items"] = items
    cd["bans_restrictions"] = br
    return "EPS/XPS item: XPS is what's new in 2029; EPS has been banned since 2021 under Directive 2019/904"


# ── Latvia natural resources tax ──────────────────────────────────────────────────────────────────
LV_CUP_RATE = {
    "basis": "per_ton", "amount": 1250, "currency": "EUR",
    "material": "Single-use plastic-containing cups and lids, plastic part (from 2024-01-01; polystyrene €2,200/t, "
                "foam polymers €24,400/t, EPS €44,000/t, paper and bioplastic €240/t). Paid by the seller, and "
                "joining a recovery scheme doesn't exempt them (arts. 3(1)(3), 8(1¹))",
    "_corrected": True,
}


def fix_lv(cd):
    br = cd.get("bans_restrictions") or {}
    br["items"] = [i for i in (br.get("items") or [])
                   if not (isinstance(i, dict) and i.get("target") == "Single-use plastic-containing cups and lids")]
    br["_corrected"] = True
    br["_basis"] = ("statute text: the cups-and-lids item was a tax rule, not a restriction; it moved to "
                    "fee_amounts")
    cd["bans_restrictions"] = br
    fa = cd.get("fee_amounts") or {}
    rates = [r for r in (fa.get("rates") or []) if not str(r.get("material", "")).startswith("Single-use plastic-containing cups")]
    fa.update({"rates": rates + [LV_CUP_RATE], "status": "present"})
    cd["fee_amounts"] = fa
    return "cups and lids: not a restriction; the natural resources tax always applies to them (moved to fee_amounts)"


# ── US state foam bans (added 2026-12-04 from LegiScan chaptered texts, then extracted) ─────────────
NJ_URL = "https://pub.njleg.gov/bills/2020/PL20/117_.PDF"
NJ_NOTE = ("from 4 May 2022 (18 months after P.L. 2020, c. 117 was approved on 4 Nov 2020); covers hot and cold "
           "beverage cups")


def fix_nj(cd):
    br = cd.get("bans_restrictions") or {}
    items = []
    for i in (br.get("items") or []):
        t = i.get("target", "") if isinstance(i, dict) else ""
        if t.startswith("Polystyrene foam food service products"):
            i = {**i, "target": t.split(" — ")[0] + " — " + NJ_NOTE, "effective_date": "2022-05-04",
                 "_corrected": True}
        items.append(i)
    br["items"] = items
    cd["bans_restrictions"] = br
    ex = [e for e in (cd.get("exemptions") or []) if not e.startswith("Foam ban exemptions (DEP rule)")]
    cd["exemptions"] = ex + [
        "Foam ban exemptions (DEP rule): N.J.A.C. 7:26L-1.6, adopted 7 Apr 2025, keeps temporary exemptions for raw "
        "meat and fish trays, food prepackaged by the manufacturer, and products for patient or resident health "
        "and safety in hospitals, nursing homes and prisons, to 4 May 2026. A further extension to 4 May 2027 is "
        "reported but not verified."]
    return "foam ban dated 4 May 2022 (18 months after approval) and the DEP rule's temporary exemptions noted"


VA_BUDGET_URL = "https://budget.lis.virginia.gov/item/2024/2/HB6001/Chapter/1/362/"
VA_NOTE = ("Budget provisions override the dates in Code §10.1-1424.3: the 2022 budget (HB 30, Item 377 C) moved them "
           "to 2028 and 2030, and the 2024 budget (HB 6001, ch. 2, Item 362 C) reset them to 1 Jul 2025 for chains "
           "with 20 or more locations and 1 Jul 2026 for all food vendors. A 2026 repeal bill (SB 11) died in "
           "committee on 20 Jan 2026.")


def fix_va(cd):
    br = cd.get("bans_restrictions") or {}
    items = []
    for i in (br.get("items") or []):
        t = i.get("target", "") if isinstance(i, dict) else ""
        if t.startswith("Expanded polystyrene food service containers used by chain"):
            i = {**i, "effective_date": "2025-07-01", "_corrected": True}
        elif t.startswith("Expanded polystyrene food service containers used by all"):
            i = {**i, "effective_date": "2026-07-01", "_corrected": True}
        items.append(i)
    br.update({"items": items, "_basis": VA_NOTE})
    cd["bans_restrictions"] = br
    return "foam ban dates moved to 1 Jul 2025 (chains) and 1 Jul 2026 (all vendors) by the 2024 budget"


ME_NOTE = ("Raw meat, poultry, fish, seafood and egg packaging is excluded until 1 Jul 2027, and the exemption for "
           "food bought prepackaged at wholesale is repealed on that date (P.L. 2021, c. 208 and P.L. 2025, c. 151).")


def fix_me(cd):
    ex = [e for e in (cd.get("exemptions") or []) if not e.startswith("Raw meat, poultry, fish, seafood and egg")]
    cd["exemptions"] = ex + [ME_NOTE]
    return "noted the 2021 and 2025 amendments: raw-meat/egg exclusion and wholesale exemption end 1 Jul 2027"


# SB 54 steps added to compliance_deadlines (the 2022, 2027 surcharge, 2032 recyclable and 2037 rows exist).
SB54_URL = "http://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202120220SB54"
SB54_DEADLINES = [
    (datetime.date(2025, 1, 1), "EPS food service ware, including foam cups, may stay on sale only if producers show "
                                "expanded polystyrene reaches 25% recycling (rising to 30% in 2028, 50% in 2030 and "
                                "65% in 2032)"),
    (datetime.date(2027, 1, 1), "Producers may sell covered material only through an approved PRO plan or individual "
                                "plan (from plan approval if sooner); plastic covered material source-reduced at "
                                "least 10%, of which at least 2% through reuse or refill"),
    (datetime.date(2028, 1, 1), "Plastic covered material must reach 30% recycling; EPS food service ware 30%"),
    (datetime.date(2030, 1, 1), "Plastic covered material source-reduced at least 20% (at least 4% through reuse or "
                                "refill) and 40% recycled; EPS food service ware 50% recycled"),
    (datetime.date(2032, 1, 1), "Plastic covered material source-reduced 25% by weight and by plastic component (at "
                                "least 10% through reuse, refill or eliminating a component) and 65% recycled; EPS "
                                "food service ware 65% recycled"),
]


# id -> (title fragment that must match, fix)
FIXES = {
    865: ("plastic food service ware", fix_sb54),
    107258: ("2025/40", fix_ppwr),
    108422: ("Natural Resources Tax", fix_lv),
    83093: ("single-use plastic carryout bags", fix_nj),
    125680: ("Expanded polystyrene food service containers", fix_va),
    125676: ("Disposable Food Service Containers", fix_me),
}
# Deadline rows to add: id -> (title fragment, state, source url, [(date, description)])
DEADLINE_ADDS = {
    865: ("plastic food service ware", "CA", SB54_URL, SB54_DEADLINES),
    83093: ("single-use plastic carryout bags", "NJ", NJ_URL, [(datetime.date(2022, 5, 4),
            "Ban on polystyrene foam food service products, including hot and cold beverage cups, takes effect "
            "(sale by anyone, and use by food service businesses)")]),
}
# Deadline rows to re-date: id -> (title fragment, [(old date, new date, new description)])
DEADLINE_MOVES = {
    125680: ("Expanded polystyrene food service containers", [
        (datetime.date(2023, 7, 1), datetime.date(2025, 7, 1),
         "Ban on expanded polystyrene food service containers, including cups, takes effect for food vendors with "
         "20 or more locations (date set by the 2024 budget, HB 6001 Item 362 C)"),
        (datetime.date(2025, 7, 1), datetime.date(2026, 7, 1),
         "Ban on expanded polystyrene food service containers, including cups, takes effect for all food vendors "
         "(date set by the 2024 budget, HB 6001 Item 362 C)")]),
}
# New US rows from add_bill_from_legiscan.py: set the jurisdiction and mark them as original acts.
# id -> title fragment
NEW_US_ROWS = {125676: "Disposable Food Service Containers", 125677: "Expanded Polystyrene",
               125678: "single-use products", 125679: "management of certain materials",
               125680: "Expanded polystyrene", 125681: "Single-service Plasti", 125682: "Disposable Food Service",
               125683: "Sustainable Dc Omnibus", 83275: "prohibitions for certain products",
               125684: "Expanded polystyrene foam container ban"}
# New York's foam ban is Part PP of the 2020 budget bill (S7508-B, L. 2020 ch. 58). The row carries the
# budget bill's LegiScan id, but its text is DEC's compiled ECL Art. 27 Title 30 (amended through ch. 83 of
# 2025), so the title says which part of the budget it stands for.
# id -> (current title fragment, new title)
TITLE_FIXES = {125684: ("Enacts into law major components",
                        "Expanded polystyrene foam container ban (2020 budget bill S7508-B, Part PP; L. 2020, ch. 58; "
                        "ECL Art. 27 Title 30 as amended through 2025)")}
# id -> (title fragment, effective_date)
EFFECTIVE_DATES = {117594: ("compostability", datetime.date(2026, 8, 8))}


async def main(dsn, apply):
    conn = await asyncpg.connect(dsn, ssl=False)
    try:
        for bid, (frag, fix) in FIXES.items():
            row = await conn.fetchrow("select id, title, compliance_details::text cd from bills where id=$1", bid)
            if not row or frag.lower() not in (row["title"] or "").lower():
                print(f"bill {bid}: not found or title doesn't match '{frag}', skipped")
                continue
            before = json.loads(row["cd"])
            after = copy.deepcopy(before)
            note = fix(after)
            after["_corrections"] = [e for e in (after.get("_corrections") or []) if e.get("note") != note] + \
                [{"on": FIXED_ON, "note": note}]
            changed = {k for k in after if k != "_corrections" and after.get(k) != before.get(k)}
            if not changed:
                print(f"bill {bid}: already correct")
                continue
            print(f"bill {bid} ({row['title'][:60]}): {note}; fields: {sorted(changed)}")
            if apply:
                await conn.execute("update bills set compliance_details=$1::jsonb, updated_at=now() where id=$2",
                                   json.dumps(after, ensure_ascii=False), bid)
        for bid, (frag, eff) in EFFECTIVE_DATES.items():
            row = await conn.fetchrow("select title, effective_date from bills where id=$1", bid)
            if not row or frag.lower() not in (row["title"] or "").lower():
                print(f"bill {bid}: not found or title doesn't match '{frag}', skipped")
            elif row["effective_date"] == eff:
                print(f"bill {bid}: effective_date already {eff}")
            else:
                print(f"bill {bid}: effective_date {row['effective_date']} -> {eff}")
                if apply:
                    await conn.execute("update bills set effective_date=$1, updated_at=now() where id=$2", eff, bid)
        async def title_ok(bid, frag):
            t = await conn.fetchval("select title from bills where id=$1", bid)
            if not t or frag.lower() not in t.lower():
                print(f"bill {bid}: not found or title doesn't match '{frag}', skipped")
                return False
            return True

        for bid, (frag, state, url, rows) in DEADLINE_ADDS.items():
            if not await title_ok(bid, frag):
                continue
            for day, desc in rows:
                if await conn.fetchval("select 1 from compliance_deadlines where bill_id=$1 and deadline_date=$2 "
                                       "and description=$3", bid, day, desc):
                    continue
                print(f"bill {bid}: add deadline {day}: {desc[:70]}")
                if apply:
                    await conn.execute(
                        "insert into compliance_deadlines (bill_id, state, region, deadline_type, deadline_date, "
                        "description, source_url, reminder_sent) values ($1, $2, 'US', 'compliance', $3, $4, $5, "
                        "false)", bid, state, day, desc, url)
        for bid, (frag, moves) in DEADLINE_MOVES.items():
            if not await title_ok(bid, frag):
                continue
            for old, new, desc in moves:
                if await conn.fetchval("select 1 from compliance_deadlines where bill_id=$1 and deadline_date=$2 "
                                       "and description=$3", bid, new, desc):
                    continue
                rid = await conn.fetchval("select id from compliance_deadlines where bill_id=$1 and deadline_date=$2 "
                                          "and deadline_type='compliance' and description not like '%2024 budget%'",
                                          bid, old)
                if not rid:
                    print(f"bill {bid}: no {old} deadline row to move, skipped")
                    continue
                print(f"bill {bid}: move deadline {old} -> {new}")
                if apply:
                    await conn.execute("update compliance_deadlines set deadline_date=$1, description=$2 where id=$3",
                                       new, desc, rid)
        for bid, (frag, new_title) in TITLE_FIXES.items():
            t = await conn.fetchval("select title from bills where id=$1", bid)
            if t == new_title:
                continue
            if not t or frag.lower() not in t.lower():
                print(f"bill {bid}: not found or title doesn't match '{frag}', skipped")
                continue
            print(f"bill {bid}: title -> {new_title[:70]}")
            if apply:
                await conn.execute("update bills set title=$1, updated_at=now() where id=$2", new_title, bid)
        for bid, frag in NEW_US_ROWS.items():
            if not await title_ok(bid, frag):
                continue
            jid = await conn.fetchval("select j.id from bills b join jurisdictions j on j.code = 'US-' || b.state "
                                      "where b.id=$1", bid)
            cur = await conn.fetchrow("select jurisdiction_id, is_amending from bills where id=$1", bid)
            if cur["jurisdiction_id"] == jid and cur["is_amending"] is False:
                continue
            print(f"bill {bid}: jurisdiction_id {cur['jurisdiction_id']} -> {jid}, is_amending -> false")
            if apply:
                await conn.execute("update bills set jurisdiction_id=$1, is_amending=false, updated_at=now() "
                                   "where id=$2", jid, bid)
        print("applied" if apply else "dry run: nothing written (pass --apply)")
    finally:
        await conn.close()


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()
    asyncio.run(main(a.dsn, a.apply))

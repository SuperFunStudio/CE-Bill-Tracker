"""Correct three India plastic-rule extractions in bills.compliance_details, from the gazette text.

1. PWM Amendment 2022 (gsr-133e-2022), the EPR Guidelines: recycled-content minimums ran one year early
   (Category I 30% in 2024-25). The table's year row was lost in PDF extraction, so the extractor took
   the years from the recycling table above it, which starts in 2024-25. The gazette's own Example 6
   applies the 10% flexible minimum in 2025-26, and G.S.R. 237(E) (2026) prints the same table under
   2025-26 to 2028-29. The implementation phases carried the same shift.
2. PWM Amendment 2024 (227249): "recycled_content" held the minimum-recycling table that sub-paragraph
   (7.8)(iv) sets for makers and importers of plastic raw material that supply micro and small
   producers. It moves to collection_targets. The amendment sets no recycled-content numbers; its (7.8)(i)
   proviso keeps that duty on the micro and small producers.
3. PWM Amendment 2021 (gsr-571e-2021), the single-use plastic ban: the rule lists "cups" without saying
   whether plastic-coated paper cups count. The environment ministry's national task force said on
   24 Jun 2022 they get no exemption, and the Rajasthan High Court relied on that in 2023. Added as a
   ban item marked as an interpretation, not rule text.
4. Tamil Nadu G.O.(Ms) No. 84 (tn-go-84-2018): its stored text is the Supreme Court judgment of 20 Oct
   2023, which quotes only part of the order's list. Thermocol plates and cups come from the state board's
   presentation (a secondary source), and the non-woven bag item notes the Supreme Court's remand.

Each corrected envelope gets `_corrected` + `_basis`, and the row gets a `_corrections` log entry, like
scripts/correct_management_model.py. extract_foreign_compliance.py only fills rows with no details, so a
re-run won't overwrite these. Idempotent: it writes exact values, so a second run changes nothing.

    venv/Scripts/python scripts/correct_india_epr_details.py --dsn postgresql://signalscout:PW@127.0.0.1:5436/signalscout
    venv/Scripts/python scripts/correct_india_epr_details.py --dsn ... --apply
"""
import argparse
import asyncio
import copy
import json

import asyncpg

FIXED_ON = "2026-12-04"
YEARS = ["2025-26", "2026-27", "2027-28", "2028-29"]


def _minimums(rows):
    return [{"by_year": y, "percent": p, "material": m} for m, pcts in rows for y, p in zip(YEARS, pcts)]


RC_2022 = _minimums([
    ("Category I plastic packaging (rigid)", (30, 40, 50, 60)),
    ("Category II plastic packaging (flexible)", (10, 10, 20, 20)),
    ("Category III plastic packaging (multilayered)", (5, 5, 10, 10)),
])
RC_2022_BASIS = ("gazette text: the recycled-content table's year row was lost in PDF extraction and the "
                 "years were taken from the recycling table (2024-25 start). Example 6 of the Annexure applies "
                 "the Category II minimum in 2025-26, and G.S.R. 237(E) (31 Mar 2026) prints the table under "
                 "2025-26 to 2028-29 and onwards.")

PHASES_2022 = [
    "Phase 1 (FY 2022-23 and 2023-24): Registration on CPCB portal; EPR targets begin; reuse quantities for "
    "Category I rigid packaging in these years are reduced from total Category I packaging",
    "Phase 2 (FY 2024-25): Minimum recycling — Category I: 50%, Category II: 30%, Category III: 30%, "
    "Category IV: 50% of EPR target",
    "Phase 3 (FY 2025-26): Minimum recycling — Category I: 60%, Category II: 40%, Category III: 40%, "
    "Category IV: 60%; recycled content begins — Category I: 30%, Category II: 10%, Category III: 5%",
    "Phase 4 (FY 2026-27): Minimum recycling — Category I: 70%, Category II: 50%, Category III: 50%, "
    "Category IV: 70%; recycled content — Category I: 40%, Category II: 10%, Category III: 5%",
    "Phase 5 (FY 2027-28): Minimum recycling reaches its final level — Category I: 80%, Category II: 60%, "
    "Category III: 60%, Category IV: 80%; recycled content — Category I: 50%, Category II: 20%, "
    "Category III: 10%",
    "Phase 6 (FY 2028-29 and onwards): Recycled content — Category I: 60%, Category II: 20%, Category III: "
    "10%; Brand Owner reuse obligation for Category I rigid packaging ≥0.9L/<4.9L: 25%; ≥4.9L: 85%",
    "Review of reuse, recycling and recycled content obligations every five years based on available "
    "technologies",
]

RECYCLING_2024 = [
    {"by_year": y, "percent": p, "basis": "weight",
     "material": f"{cat} plastic packaging — minimum recycling, % of EPR target (makers and importers of "
                 f"plastic raw material supplying micro and small producers)"}
    for cat, pcts in [("Category I", (50, 60, 70, 80)), ("Category II", (30, 40, 50, 60)),
                      ("Category III", (30, 40, 50, 60))]
    for y, p in zip(["2024-25", "2025-26", "2026-27", "2027-28"], pcts)
]
RECYCLING_2024_EXCERPT = (
    "(iv) While fulfilling the Extended Producer Responsibility target the manufacturer or importer of plastic "
    "raw material shall ensure minimum level of recycling (excluding end of life disposal) of plastic packaging "
    "waste collected under the Extended Producer Responsibility Target, category-wise, as given in the Table "
    "below, namely: - TABLE Minimum level of recycling (excluding end of life disposal) of plastic packaging "
    "waste (% of Extended Producer Responsibility Target) Plastic packaging category 2024-25 2025-26 2026-27 "
    "2027-28 and onwards Category I 50 60 70 80 Category II 30 40 50 60 Category III 30 40 50 60")
RC_2024 = {
    "status": "present",
    "minimums": [],
    "source_excerpt": "Provided that the target for use of recycled plastic content shall be fulfilled by such "
                      "producers.",
    "_corrected": True,
    "_basis": "gazette text: the minimums stored here were the (7.8)(iv) minimum-recycling table (moved to "
              "collection_targets). The amendment sets no recycled-content numbers; the (7.8)(i) proviso "
              "keeps the duty on micro and small producers, at the Schedule II levels.",
}

COATED_CUP_ITEM = {
    "type": "sales_ban",
    "target": "Plastic-coated paper cups — not named in the rule; the environment ministry's national task "
              "force said on 24 Jun 2022 they get no exemption from the \"cups\" ban, and the Rajasthan High "
              "Court relied on that in 2023",
    "effective_date": "2022",
    "basis": "interpretation",
    "source_url": "https://www.livelaw.in/pdf_upload/2052001129920225-1-474869.pdf",
    "_corrected": True,
}


def fix_2022(cd):
    rc = cd.get("recycled_content") or {}
    rc.update({"status": "present", "minimums": RC_2022, "_corrected": True, "_basis": RC_2022_BASIS})
    cd["recycled_content"] = rc
    cd["implementation_phases"] = PHASES_2022
    return "recycled-content minimums and phases moved one year later (2025-26 start), per the gazette"


def fix_2024(cd):
    ct = cd.get("collection_targets") or {}
    kept = [t for t in (ct.get("targets") or []) if t.get("percent") is not None and t not in RECYCLING_2024]
    ct.update({"status": "present", "targets": RECYCLING_2024 + kept,
               "source_excerpt": RECYCLING_2024_EXCERPT, "_corrected": True,
               "_basis": "gazette text: (7.8)(iv) minimum-recycling table, moved from recycled_content"})
    cd["collection_targets"] = ct
    cd["recycled_content"] = RC_2024
    return "minimum-recycling table moved from recycled_content to collection_targets"


def fix_2021(cd):
    br = cd.get("bans_restrictions") or {}
    items = [i for i in (br.get("items") or []) if not (isinstance(i, dict) and i.get("basis") == "interpretation"
                                                         and "coated paper cups" in i.get("target", ""))]
    items.append(COATED_CUP_ITEM)
    br["items"] = items
    br.setdefault("status", "present")
    cd["bans_restrictions"] = br
    return "added plastic-coated paper cups as a ban item, marked as the task-force interpretation"


TN_PRESENTATION = "https://www.cpcb.nic.in/success-stories/upload/TNPCB_Plastic_Pollution_Free_Presentation.pdf"
TN_THERMOCOL_ITEM = {
    "type": "sales_ban",
    "target": "Thermocol (expanded polystyrene) plates and cups",
    "effective_date": "2019",
    "basis": "secondary",
    "source_url": TN_PRESENTATION,
    "_corrected": True,
}
TN_NONWOVEN = ("Non-woven polypropylene carry bags (added by the 8 Dec 2018 clarification; on 20 Oct 2023 the "
               "Supreme Court sent this item back to the Tamil Nadu Pollution Control Board to reconsider)")


def fix_tn(cd):
    """Tamil Nadu G.O.(Ms) No. 84: the stored text is the Supreme Court judgment, which quotes only part of
    the order's list. Thermocol plates and cups are on the 14-item list in the state board's presentation
    (hosted by CPCB) but not in the judgment, so they're added as a secondary-source item."""
    br = cd.get("bans_restrictions") or {}
    items = []
    for i in (br.get("items") or []):
        if isinstance(i, dict) and "thermocol" in i.get("target", "").lower():
            continue
        if isinstance(i, dict) and i.get("target", "").lower().startswith("non-woven"):
            i = {**i, "target": TN_NONWOVEN, "_corrected": True}
        items.append(i)
    br["items"] = items + [TN_THERMOCOL_ITEM]
    br.setdefault("status", "present")
    cd["bans_restrictions"] = br
    return ("added thermocol plates and cups (secondary source: state board presentation) and noted the "
            "Supreme Court's remand of non-woven bags")


FIXES = {"IN:faolex:gsr-133e-2022": fix_2022, "IN:faolex:227249": fix_2024, "IN:faolex:gsr-571e-2021": fix_2021,
         "IN:faolex:tn-go-84-2018": fix_tn}


async def main(dsn, apply):
    conn = await asyncpg.connect(dsn, ssl=False)
    try:
        for fid, fix in FIXES.items():
            row = await conn.fetchrow("select id, compliance_details::text cd from bills where foreign_id=$1", fid)
            if not row:
                print(f"{fid}: not found, skipped")
                continue
            before = json.loads(row["cd"])
            after = copy.deepcopy(before)
            note = fix(after)
            log = [e for e in (after.get("_corrections") or []) if e.get("note") != note]
            after["_corrections"] = log + [{"on": FIXED_ON, "note": note}]
            changed = {k for k in after if k != "_corrections" and after.get(k) != before.get(k)}
            if not changed:
                print(f"{fid} (bill {row['id']}): already correct")
                continue
            print(f"{fid} (bill {row['id']}): {note}; fields: {sorted(changed)}")
            if apply:
                await conn.execute("update bills set compliance_details=$1::jsonb, updated_at=now() where id=$2",
                                   json.dumps(after, ensure_ascii=False), row["id"])
        print("applied" if apply else "dry run: nothing written (pass --apply)")
    finally:
        await conn.close()


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()
    asyncio.run(main(a.dsn, a.apply))

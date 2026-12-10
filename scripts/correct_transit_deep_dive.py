"""Corrections from the transit-packaging deep dive (pallets, drums, stretch film; 2026-12-09), for law
records already on prod. Fee-line fixes (Léko Pro, NPA, Citeo Pro, the Spain and UK plastic taxes) are in
scripts/producer_charges_curated.py and land with load_producer_charges.py --commit.

Idempotent and guarded: each fix names the row it expects (bill id + title fragment, and the value it expects
to replace) and skips anything that doesn't match. Dry run by default.

  python scripts/correct_transit_deep_dive.py --dsn postgresql://...            # report only
  python scripts/correct_transit_deep_dive.py --dsn postgresql://... --apply

Every figure was read at the primary text on 2026-12-09:
  - Spain RD 1055/2022 (BOE-A-2022-22690): art. 8.1 reuse targets, art. 11.3–11.4 recycled content, in force
    Dec 29, 2022 (final provision 5).
  - Chile DS 12/2020 (leychile 1157019): art. 21 household and art. 23 non-household targets (tables are images
    in the official text), art. 47 commencement (Titles III and IV 30 months after publication on Mar 16, 2021,
    i.e. Sep 16, 2023; the transitional article prorates the first year, so year 1 = 2023).
  - France Décret 2025-1081 of Nov 17, 2025 and the arrêté of Nov 3, 2026 moving the start to Jan 1, 2027
    (AIDA copies of the JO texts; Légifrance refuses scripted requests).
  - Austria BGBl. II Nr. 18/2026, issued Jan 27, 2026 (RIS).
  - New Jersey P.L.2021, c.391, approved Jan 18, 2022.
  - UK SI 1997/648 and SI 1999/3447, both revoked by SI 2005/3468 Sch. 11 (made Dec 15, 2005,
    in force the next day). With the bills repealed, the next load_producer_charges.py run drops their
    £750/£950 rows.
  - UK Plastic Packaging Tax started Apr 1, 2022 (HMRC).

Not done here, and why:
  - Colorado HB22-1355 is stored twice (72416 from OpenStates, 104215 from the historical seed, which holds the 13
    deadlines). This hides 72416 (ce_relevant=false, the repo's "kept for audit, hidden" convention) unless fees or
    deadlines hang off it; its pathway duplicates 104215's.
  - Italy's CONAI rates from Oct 1, 2026, Citeo Pro and Twiice 2027: the schedules need a manual download.
"""
import argparse
import asyncio
import copy
import datetime
import json

import asyncpg

FIXED_ON = "2026-12-09"
D = datetime.date


# ── compliance_details edits: bill id -> (title fragment, fn(cd) -> note) ───────────────────────────

def es_rd1055(cd):
    t = lambda scope, pct, yr: {"scope": scope, "percent": pct, "by_year": yr}
    rr = cd.setdefault("reuse_refill", {"status": "present"})
    rr["status"] = "present"
    rr["targets"] = [
        t("HORECA bottled water, share of hectolitres in reusable packaging", 30, 2025),
        t("HORECA bottled water, share of hectolitres in reusable packaging", 40, 2030),
        t("HORECA bottled water, share of hectolitres in reusable packaging", 50, 2035),
        t("HORECA beer", 80, 2025), t("HORECA beer", 85, 2030), t("HORECA beer", 90, 2035),
        t("HORECA soft drinks", 60, 2025), t("HORECA soft drinks", 70, 2030), t("HORECA soft drinks", 80, 2035),
        t("HORECA other beverages", 20, 2025), t("HORECA other beverages", 25, 2030), t("HORECA other beverages", 30, 2035),
        t("Same beverages sold for home use, share of hectolitres", 10, 2030),
        t("Household packaging, share by weight", 5, 2030), t("Household packaging, share by weight", 10, 2035),
        t("Commercial packaging, share by weight", 20, 2030), t("Commercial packaging, share by weight", 30, 2035),
        t("Industrial packaging (pallets, drums, IBCs, crates), share by weight", 20, 2030),
        t("Industrial packaging (pallets, drums, IBCs, crates), share by weight", 30, 2035),
    ]
    rr["source_excerpt"] = ("Art. 8.1.d: La proporción de envases comerciales y de envases industriales reutilizables, "
                            "respecto al total de envases en peso para cada una de estas categorías, deberá ser del "
                            "20 % en 2030 y del 30 % en 2035.")
    m = lambda mat, pct, yr: {"material": mat, "percent": pct, "by_year": yr}
    rc = cd.setdefault("recycled_content", {"status": "present"})
    rc["status"] = "present"
    rc["minimums"] = [
        m("PET packaging, producer average", 25, 2025), m("Other plastic packaging, producer average", 20, 2025),
        m("All plastic packaging, producer average", 30, 2030),
        m("Plastic bottles, jugs and similar up to 5 L, per pack", 35, 2030),
        m("Plastic pots, tubs, trays and similar, per pack", 15, 2030),
        m("Primary plastic film (bags, liners, lids, wraps), per pack", 15, 2030),
        m("Secondary and tertiary plastic film (shrink and stretch wrap, sacks, bubble wrap), per pack", 30, 2030),
        m("Plastic pallets, crates, drums and bulk containers, per pack", 60, 2030),
    ]
    rc["source_excerpt"] = ("Art. 11.4: d) 30 % para películas de plástico utilizadas en aplicaciones de envasado "
                            "secundario o terciario, como envolturas retráctiles... e) 60 % para palés, cajas, bidones y "
                            "contenedores de almacenamiento al por mayor y otros artículos similares de plástico.")
    return "reuse targets (art. 8.1) and recycled-content aims (art. 11.3–11.4) filled from the BOE text"


def cl_ds12(cd):
    hh = {"Cartón para líquidos": [5, 8, 11, 15, 19, 23, 27, 31, 36, 40, 50, 60],
          "Metal": [6, 9, 12, 15, 17, 21, 25, 29, 32, 36, 45, 55],
          "Papel y cartón": [5, 9, 14, 18, 23, 28, 34, 39, 45, 50, 60, 70],
          "Plástico": [3, 6, 8, 11, 14, 17, 20, 23, 27, 30, 37, 45],
          "Vidrio": [11, 15, 19, 22, 26, 31, 37, 42, 47, 52, 58, 65]}
    nd = {"Metal": [23, 32, 42, 51, 61, 64, 66, 68, 70],
          "Papel y cartón": [48, 54, 60, 65, 71, 74, 78, 81, 85],
          "Plástico": [13, 19, 25, 32, 38, 42, 46, 51, 55]}
    rows = []
    for kind, table in (("domiciliary", hh), ("non-domiciliary", nd)):
        for mat, pcts in table.items():
            for i, pct in enumerate(pcts):
                last = i == len(pcts) - 1
                rows.append({"basis": "weight", "material": f"{mat} ({kind})", "percent": pct, "by_year": 2023 + i,
                             **({"note": "and every year after"} if last else {})})
    ct = cd.setdefault("collection_targets", {})
    ct["status"] = "present"
    ct["targets"] = rows
    ct["year_basis"] = ("Year 1 = 2023: Titles III and IV took effect Sep 16, 2023 (art. 47) and the first year is "
                        "prorated (transitional art. 1).")
    ct["flexibility"] = ("First four years: up to 50% of a household subcategory target (100% for non-household) may "
                         "be met with tonnage from other subcategories; glass excluded for household (arts. 21, 23).")
    marker = "[Non-household, art. 23: hasta un 100%.]"
    if marker not in (ct.get("source_excerpt") or ""):
        ct["source_excerpt"] = (ct.get("source_excerpt") or "").replace("excluyendo al vidrio.",
                                                                        "excluyendo al vidrio. " + marker, 1)
    return "household (12-year) and non-household (9-year) targets filled from the decree's art. 21 and 23 tables"


BILL_FIXES = {
    108268: ("Royal Decree 1055/2022", es_rd1055),
    108277: ("Decree 12/2020", cl_ds12),
}

# Column fixes: id -> (title fragment, {column: (expected current value, new value)}, note)
COLUMN_FIXES = {
    107795: ("Decree No. 2025-1081", {"status_date": (D(2025, 1, 1), D(2025, 11, 17)),
                                      "effective_date": (None, D(2027, 1, 1))},
             "decree of Nov 17, 2025 (JO Nov 18); producer contributions start Jan 1, 2027 (arrêté of Nov 3, 2026)"),
    108268: ("Royal Decree 1055/2022", {"status_date": (D(2022, 1, 1), D(2022, 12, 27)),
                                        "effective_date": (None, D(2022, 12, 29))},
             "dated Dec 27, 2022; in force Dec 29, 2022 (BOE Dec 28, final provision 5)"),
    108277: ("Decree 12/2020", {"effective_date": (D(2020, 6, 8), D(2021, 3, 16))},
             "in force on publication, Mar 16, 2021; targets from Sep 16, 2023 (art. 47)"),
    111603: ("Plastic Packaging Tax", {"effective_date": (None, D(2022, 4, 1))}, "tax in force since Apr 1, 2022"),
    117362: ("Verpackungsabgrenzungsverordnung", {"status": ("introduced", "enacted"),
                                                  "status_date": (D(2025, 8, 11), D(2026, 1, 27))},
             "made as BGBl. II Nr. 18/2026, issued Jan 27, 2026 (the stored row was the TRIS draft 2025/0436/AT)"),
    81727: ("postconsumer recycled content", {"status": ("passed", "enacted"),
                                              "status_date": (D(2022, 1, 10), D(2022, 1, 18))},
            "enacted as P.L.2021, c.391, approved Jan 18, 2022; covers rigid containers, bags and trash bags, not film"),
    108139: ("Packaging Waste) Regulations 1997", {"status": ("enacted", "repealed")},
             "revoked by SI 2005/3468 Sch. 11 (in force Dec 16, 2005)"),
    108137: ("(Amendment) (No. 2) Regulations 1999", {"status": ("enacted", "repealed")},
             "revoked by SI 2005/3468 Sch. 11 (in force Dec 16, 2005)"),
}

AIDA_EPRO = "https://aida.ineris.fr/node/46799"
BOE_1055 = "https://www.boe.es/buscar/act.php?id=BOE-A-2022-22690"
NEW_DEADLINES = [
    (107795, "Decree No. 2025-1081", D(2027, 1, 1), "compliance",
     "Professional packaging EPR starts: producers must join Citeo Pro, Léko Pro or Twiice, or run an approved "
     "individual system, and owe contributions from this date", AIDA_EPRO),
    (108268, "Royal Decree 1055/2022", D(2030, 1, 1), "compliance",
     "Reusable packaging must reach 20% by weight of commercial packaging and of industrial packaging (art. 8.1.d); "
     "aim of 30% recycled content in secondary and tertiary film and 60% in plastic pallets, drums and crates "
     "(art. 11.4)", BOE_1055),
    (108268, "Royal Decree 1055/2022", D(2035, 1, 1), "compliance",
     "Reusable packaging must reach 30% by weight of commercial packaging and of industrial packaging (art. 8.1.d)",
     BOE_1055),
    (108277, "Decree 12/2020", D(2023, 9, 16), "effective",
     "Collection and recovery targets for household and non-household packaging take effect (Titles III and IV, "
     "art. 47); the first year is prorated", "https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=1157019"),
]

CO_DUP, CO_KEEP = 72416, 104215
CHILD_TABLES = [("producer_charge", "bill_id"), ("compliance_deadlines", "bill_id"), ("compliance_pathway", "bill_id")]


def _stamp(cd, note):
    cd["_corrections"] = [e for e in (cd.get("_corrections") or []) if e.get("note") != note] + \
        [{"on": FIXED_ON, "note": note}]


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
            before = json.loads(await conn.fetchval("select compliance_details::text from bills where id=$1", bid) or "{}")
            after = copy.deepcopy(before)
            note = fn(after)
            strip = lambda d: {k: v for k, v in d.items() if k != "_corrections"}
            if strip(after) == strip(before):
                print(f"bill {bid}: details already correct")
                continue
            _stamp(after, note)
            changed = sorted(k for k in after if k != "_corrections" and after.get(k) != before.get(k))
            print(f"bill {bid}: {note} [{', '.join(changed)}]")
            if apply:
                await conn.execute("update bills set compliance_details=$1::jsonb, updated_at=now() where id=$2",
                                   json.dumps(after, ensure_ascii=False), bid)

        for bid, (frag, cols, note) in COLUMN_FIXES.items():
            if not await title_ok(bid, frag):
                continue
            row = await conn.fetchrow(f"select {', '.join(cols)}, compliance_details::text cd from bills where id=$1", bid)
            sets, skip = {}, False
            for col, (expect, new) in cols.items():
                if row[col] == new:
                    continue
                if row[col] != expect:
                    print(f"bill {bid}: {col} is {row[col]!r}, expected {expect!r}; skipped")
                    skip = True
                    break
                sets[col] = new
            if skip:
                continue
            if not sets:
                print(f"bill {bid}: columns already correct")
                continue
            print(f"bill {bid}: " + "; ".join(f"{k} {cols[k][0]} -> {v}" for k, v in sets.items()) + f" ({note})")
            if apply:
                cd = json.loads(row["cd"] or "{}")
                _stamp(cd, note)
                assigns = ", ".join(f"{k}=${i + 2}" for i, k in enumerate(sets))
                await conn.execute(f"update bills set {assigns}, compliance_details=${len(sets) + 2}::jsonb, "
                                   f"updated_at=now() where id=$1", bid, *sets.values(), json.dumps(cd, ensure_ascii=False))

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

        # Colorado duplicate: hide the extra row only when nothing hangs off it.
        dup = await conn.fetchrow("select id, title, bill_number, ce_relevant from bills where id=$1", CO_DUP)
        keep = await conn.fetchval("select bill_number from bills where id=$1", CO_KEEP)
        if not dup or (dup["bill_number"] or "").replace("-", "").upper() != "HB221355" \
                or (keep or "").replace("-", "").upper() != "HB221355":
            print(f"bill {CO_DUP}: not the expected HB22-1355 pair, skipped")
        elif not dup["ce_relevant"]:
            print(f"bill {CO_DUP}: already hidden")
        else:
            links = {t: await conn.fetchval(f"select count(*) from {t} where {c}=$1", CO_DUP) for t, c in CHILD_TABLES}
            # A pathway is fine when the kept row has its own (each bill gets one); fees or deadlines are not.
            if links["compliance_pathway"] and await conn.fetchval(
                    "select count(*) from compliance_pathway where bill_id=$1", CO_KEEP):
                links["compliance_pathway"] = 0
            if any(links.values()):
                print(f"bill {CO_DUP}: has linked rows {links}; left visible, needs a merge (dedupe_bills.py) instead")
            else:
                print(f"bill {CO_DUP}: hide duplicate of {CO_KEEP} (ce_relevant -> false)")
                if apply:
                    cd = json.loads(await conn.fetchval("select compliance_details::text from bills where id=$1", CO_DUP) or "{}")
                    _stamp(cd, f"duplicate of bill {CO_KEEP} (same law, same source URL); hidden, kept for audit")
                    await conn.execute("update bills set ce_relevant=false, compliance_details=$1::jsonb, updated_at=now() "
                                       "where id=$2", json.dumps(cd, ensure_ascii=False), CO_DUP)

        print("applied" if apply else "dry run: nothing written (pass --apply)")
    finally:
        await conn.close()


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()
    asyncio.run(main(a.dsn, a.apply))

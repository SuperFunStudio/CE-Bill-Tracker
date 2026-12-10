"""Close the country-profile errors in the deep-dive gap ledger (audit 2026-12-10). Idempotent, guarded, dry run by default.

  python scripts/correct_country_profile_errors.py --dsn postgresql://...            # report only
  python scripts/correct_country_profile_errors.py --dsn postgresql://... --apply    # one transaction

Every change is guarded by a title match, skips when already correct, stamps a `_corrections` note on the
bill, and (on --apply) writes the before-values of every touched row to tmp/country_fixes_backup_<ts>.json.
Sources for each fix are in the comment beside it. German single-use-plastics-fund pathways are fixed by
re-running build_compliance_pathways.py --region DE afterwards (new de-uba-divid entity + overrides).
"""
import argparse
import asyncio
import datetime
import json
import re
import sys
from pathlib import Path

import asyncpg

sys.path.insert(0, str(Path(__file__).parent.parent))
from app.ingestion.law_dates import derive_title_date  # noqa: E402

FIXED_ON = "2026-12-10"
D = datetime.date.fromisoformat

# (bill id, title fragment, {column: new value}, note). Notes containing "deadline" close the JP ledger items.
FIELD_FIXES = [
    # India — E-Waste Rules 2022 commenced 1 Apr 2023 in supersession of the 2016 rules (MoEFCC, PIB 1986201;
    # MoEFCC affidavit in NGT OA 1363/2024). SWM Rules 2026 (S.O. 388(E)) commenced 1 Apr 2026 and superseded
    # the 2016 rules (PIB 2246814; JSA Prism Feb 2026).
    (111388, "E-Waste (Management) Rules, 2016", {"status": "repealed"},
     "superseded by the E-Waste (Management) Rules, 2022 from 1 Apr 2023"),
    (111390, "Solid Waste Management Rules, 2016", {"status": "repealed"},
     "superseded by the Solid Waste Management Rules, 2026 (S.O. 388(E)) from 1 Apr 2026"),
    (111389, "E-Waste (Management) Rules, 2022", {"effective_date": D("2023-04-01")},
     "in force 1 Apr 2023 (notified 2 Nov 2022)"),
    (117593, "Solid Waste Management Rules, 2026", {"effective_date": D("2026-04-01")},
     "in force 1 Apr 2026 (notified 27-28 Jan 2026)"),
    # 571(E): r.1(2) "shall come into force on the date of their publication"; dated 12 Aug 2021 in the text.
    (118187, "571(E)", {"effective_date": D("2021-08-12")}, "in force on publication, 12 Aug 2021 (r. 1(2))"),
    # Mexico — LGAAS has no jurisdiction, so Ask the Atlas counts 3 MX laws. LGEC: DOF 19 Jan 2026, in force
    # the next day (transitorio primero).
    (117591, "LGAAS", {"jurisdiction_id": 86}, "jurisdiction set to Mexico"),
    (114002, "General Law of Circular Economy", {"effective_date": D("2026-01-20")},
     "published in the DOF 19 Jan 2026, in force 20 Jan 2026"),
    # Japan — dates from e-Gov API v2 law_revisions. Act 41/2024: promulgated 29 May 2024; partial 1 Feb 2025;
    # main provisions 21 Nov 2025. Ship Recycling Act 61/2018: main provisions 26 Jun 2025 (Hong Kong
    # Convention in force). Food recycling registration ordinance: promulgated and in force 1 May 2001; 1 Apr
    # 2024 is only its latest amendment.
    (107853, "Advancement of Recycling Businesses",
     {"status_date": D("2024-05-29"), "effective_date": D("2025-11-21")},
     "promulgated 29 May 2024 (Act No. 41); partly in force 1 Feb 2025, main provisions 21 Nov 2025 (e-Gov)"),
    (107856, "Recycling-Oriented Dismantling", {"effective_date": D("2025-06-26")},
     "main provisions in force 26 Jun 2025 with the Hong Kong Convention (e-Gov)"),
    (107920, "Registration of Persons Conducting Recycling Businesses", {"effective_date": D("2001-05-01")},
     "in force 1 May 2001; the 2006 and 2024 deadline rows were amendment dates, not obligations, and are removed"),
    # Poland — the six consolidated texts of the Batteries Act carry its commencement date one day early:
    # ELI gives 12 Jun 2009 (Dz.U. 2009 nr 79 poz. 666, published 28 May 2009). Fee-rate draft is EPR, not an incentive.
    *[(bid, "Announcement of the Marshal", {"effective_date": D("2009-06-12")},
       "Batteries Act in force 12 Jun 2009 (ELI DU/2009/666), was 11 Jun")
      for bid in (108387, 108388, 108389, 108392, 108393, 108396)],
    # France — three key acts whose titles carry no date; the date is read from each act's own stored text
    # ("<number> du <date>"). Decrees 2020-1757, 2024-1166, 2020-1455 and Loi 2023-305 stay year-only: their
    # stored texts don't state it.
    (107838, "2020-105", {"status_date": D("2020-02-10")}, "Loi n° 2020-105 du 10 février 2020 (from its text)"),
    (107783, "2015-992", {"status_date": D("2015-08-17")}, "Loi n° 2015-992 du 17 août 2015 (from its text)"),
    (107782, "2021-1104", {"status_date": D("2021-08-22")}, "Loi n° 2021-1104 du 22 août 2021 (from its text)"),
    (117413, "single-use plastic products being a packaging",
     {"instrument_type": "epr", "instrument_types": ["epr"]}, "an EPR fee-rate regulation, not an incentive"),
]

# UK — packaging-waste instruments revoked (legislation.gov.uk changes feed, checked 2026-12-10; the last four
# are listed in Schedule 17 to SI 2024/1332). uksi/2017/1221 and ssi/2023/160 amend revoked parents but were
# never themselves revoked, so they are left alone.
UK_REVOKED = {
    "ssi/2000/451": "revoked (legislation.gov.uk)", "ssi/2002/147": "revoked (legislation.gov.uk)",
    "ssi/2005/271": "revoked by SI 2005/3468", "uksi/1999/1361": "revoked (legislation.gov.uk)",
    "uksi/2000/3375": "revoked (legislation.gov.uk)", "uksi/2002/732": "revoked (legislation.gov.uk)",
    "wsi/2002/813": "revoked by SI 2005/3468", "uksi/2008/1941": "revoked by SI 2024/1332",
    "uksi/2013/1857": "revoked (legislation.gov.uk)", "uksi/2016/1146": "revoked (legislation.gov.uk)",
    "uksi/2016/241": "revoked (legislation.gov.uk)",
    "uksi/2012/3082": "revoked 1 Jan 2026 by SI 2024/1332, Sch. 17 para 2(h)",
    "uksi/2023/1244": "revoked 1 Jan 2026 by SI 2024/1332, Sch. 17 para 2(z)",
    "nisr/2023/25": "revoked by SI 2024/1332, Sch. 17 para 1(e)",
    "nisr/2023/106": "revoked by SI 2024/1332, Sch. 17 para 1(f)",
}

# Japan deadline rows that are amendment dates, not obligations: (deadline id, bill id, date).
# 1184 describes the 2025 penal-code switch to 拘禁刑 but is dated 2007-06-01.
JP_DEADLINE_DELETES = [(1184, 107876, "2007-06-01"), (1236, 107920, "2006-04-01"), (1237, 107920, "2024-04-01")]

UMA_2026 = 117.31   # INEGI, DOF 9 Jan 2026, in force 1 Feb 2026
PT_MONTHS = {m: i for i, m in enumerate(["JANEIRO", "FEVEREIRO", "MARÇO", "ABRIL", "MAIO", "JUNHO", "JULHO", "AGOSTO",
                                         "SETEMBRO", "OUTUBRO", "NOVEMBRO", "DEZEMBRO"], 1)}


def note(cd, text):
    cd["_corrections"] = [e for e in (cd.get("_corrections") or []) if e.get("note") != text] + [{"on": FIXED_ON, "note": text}]


class Fixer:
    def __init__(self, conn, apply):
        self.conn, self.apply, self.backup, self.changes = conn, apply, [], 0

    async def bill(self, bid, frag):
        r = await self.conn.fetchrow("select * from bills where id=$1", bid)
        if not r or frag.lower() not in (r["title"] or "").lower():
            print(f"  bill {bid}: not found or title doesn't contain '{frag}', SKIPPED")
            return None
        return r

    async def save(self, r, fields, cd, msg):
        """Write `fields` (plus compliance_details) to bill r, recording before-values."""
        self.changes += 1
        print(f"  bill {r['id']}: {msg}")
        self.backup.append({"table": "bills", "id": r["id"],
                            "before": {k: (str(r[k]) if r[k] is not None else None) for k in fields} |
                                      {"compliance_details": r["compliance_details"]}})
        if self.apply:
            cols = list(fields) + ["compliance_details"]
            sets = ", ".join(f"{c}=${i + 2}" + ("::jsonb" if c in ("compliance_details", "instrument_types") else "")
                             for i, c in enumerate(cols))
            vals = [json.dumps(v) if c == "instrument_types" else v for c, v in fields.items()]
            await self.conn.execute(f"update bills set {sets}, updated_at=now() where id=$1", r["id"], *vals,
                                    json.dumps(cd, ensure_ascii=False))

    async def field_fix(self, bid, frag, fields, why):
        r = await self.bill(bid, frag)
        if not r:
            return
        cur = {k: (json.loads(r[k]) if k == "instrument_types" and isinstance(r[k], str) else r[k]) for k in fields}
        diff = {k: v for k, v in fields.items() if cur[k] != v}
        if not diff:
            print(f"  bill {bid}: already correct ({', '.join(fields)})")
            return
        cd = json.loads(r["compliance_details"] or "{}")
        note(cd, why)
        await self.save(r, diff, cd, "; ".join(f"{k} {cur[k]} -> {v}" for k, v in diff.items()) + f"  [{why}]")

    async def note_only(self, bid, frag, why):
        r = await self.bill(bid, frag)
        if not r:
            return
        cd = json.loads(r["compliance_details"] or "{}")
        if any(e.get("note") == why for e in cd.get("_corrections") or []):
            print(f"  bill {bid}: already noted")
            return
        note(cd, why)
        await self.save(r, {}, cd, f"note: {why[:80]}")

    async def cd_fix(self, bid, frag, mutate, msg):
        r = await self.bill(bid, frag)
        if not r:
            return
        cd = json.loads(r["compliance_details"] or "{}")
        before = json.dumps(cd, sort_keys=True)
        why = mutate(cd)
        if json.dumps({k: v for k, v in cd.items() if k != "_corrections"}, sort_keys=True) == \
           json.dumps({k: v for k, v in json.loads(before).items() if k != "_corrections"}, sort_keys=True):
            print(f"  bill {bid}: already correct ({msg})")
            return
        note(cd, why)
        await self.save(r, {}, cd, msg)


# ── compliance_details mutations: each returns the correction note ──────────────────────────────────
def in_cert_band(cd):
    fa = cd.get("fee_amounts") or {}
    band = [x for x in fa.get("rates") or [] if x.get("basis") == "percent_revenue" and "EPR certificate" in (x.get("material") or "")]
    if band:
        cd["epr_certificate_price_band"] = {
            "floor_pct_of_environmental_compensation": 30, "ceiling_pct_of_environmental_compensation": 100,
            "source_excerpt": fa.get("source_excerpt")}
        fa["rates"] = [x for x in fa["rates"] if x not in band]
        if not fa["rates"]:
            fa.update(status="absent", source_excerpt=None)
    return ("para 8.8 sets a price band for EPR certificates (30-100% of the environmental-compensation rate), "
            "not a fee on revenue; moved out of fee_amounts")


def mx_fine(cd):
    p = cd.setdefault("penalties", {})
    p.update(max_amount=round(50000 * UMA_2026), currency="MXN",
             note="Art. 112 V: 20 to 50,000 days of the general minimum wage, now read as UMA; at the 2026 UMA "
                  "(MXN 117.31, from 1 Feb 2026) the maximum is MXN 5,865,500")
    return "max fine is 50,000 days of minimum wage (UMA), not MXN 50,000; converted at the 2026 UMA of MXN 117.31"


def mx_lgpgir_deadlines(cd):
    cd["deadlines"] = [d for d in cd.get("deadlines") or [] if d.get("date") != "2026-07-19"]
    return "the 19 Jul 2026 LGEC regulation and state-harmonization deadlines belong to the LGEC row and were moved"


def mx_lgec_deadlines(moved):
    def f(cd):
        have = {(d.get("date"), d.get("description")) for d in cd.get("deadlines") or []}
        cd["deadlines"] = (cd.get("deadlines") or []) + [d for d in moved if (d.get("date"), d.get("description")) not in have]
        cd["effective_date"] = "2026-01-20"
        for d in cd["deadlines"]:
            if d.get("date") == "2026-01-19" and "takes effect" in (d.get("description") or ""):
                d["date"] = "2026-01-20"
        return "LGEC regulation (Transitorio Segundo) and state-harmonization (Cuarto) deadlines of 19 Jul 2026 moved here from the LGPGIR row; in force 20 Jan 2026"
    return f


def jp_ship_fine(cd):
    cd.setdefault("penalties", {}).update(max_amount=1000000, currency="JPY")
    return "max fine is JPY 1,000,000 (Art. 44: up to 3 years' detention or JPY 1M), not 10M"


def jp_food_ord(cd):
    cd["effective_date"] = "2001-05-01"
    return "effective 1 May 2001; deadline rows for the 2006 and 2024 amendments removed (not obligations)"


def de_verpackdg_fine(cd):
    cd.setdefault("penalties", {}).update(
        max_amount=200000, currency="EUR",
        source_excerpt="§ 66 (3): Die Ordnungswidrigkeit kann ... mit einer Geldbuße bis zu zweihunderttausend Euro, "
                       "... bis zu hunderttausend Euro und in den übrigen Fällen ... bis zu zehntausend Euro geahndet werden.")
    return "§66(3) fines: up to EUR 200,000 / 100,000 / 10,000 by offence"


# ── date parsing for FR (Légifrance) and BR (Planalto) Jan-1 placeholders ───────────────────────────
def br_text_date(text):
    t = re.sub(r"\s+", " ", (text or "")[:1500]).upper()
    m = re.search(r"N[º°O]\.?\s*[\d.]+,?\s+DE\s+(\d{1,2})[º°O]?\s+DE\s+([A-ZÇ]+)\s+DE\s+(\d{4})", t)
    if m and m.group(2) in PT_MONTHS:
        return datetime.date(int(m.group(3)), PT_MONTHS[m.group(2)], int(m.group(1)))
    return None


async def redate(fx, where, label, text_parser=None):
    rows = await fx.conn.fetch(f"select b.id, b.title, b.title_native, b.status_date, b.compliance_details, "
                               f"left(t.text, 1500) head from bills b left join bill_texts t on t.bill_id=b.id "
                               f"where {where} and extract(doy from b.status_date)=1")
    done = skipped = 0
    via = {}
    for r in rows:
        src, d = "title", derive_title_date(r["title"]) or derive_title_date(r["title_native"])
        if not d:
            src = "text"
            d = text_parser(r["head"]) if text_parser else derive_title_date(re.sub(r"\s+", " ", r["head"] or "")[:400])
        if not d or d.year != r["status_date"].year or d == r["status_date"]:
            skipped += 1
            continue
        done += 1
        via[src] = via.get(src, 0) + 1
        if src == "text" and via[src] <= 4:
            print(f"    (from text) {r['id']}: -> {d}  {r['title'][:60]} | head: {re.sub(chr(10), ' ', (r['head'] or '')[:120])}")
        if done <= 6:
            print(f"    {r['id']}: {r['status_date']} -> {d}  {r['title'][:70]}")
        fx.backup.append({"table": "bills", "id": r["id"], "before": {"status_date": str(r["status_date"])}})
        if fx.apply:
            await fx.conn.execute("update bills set status_date=$2, updated_at=now() where id=$1", r["id"], d)
    fx.changes += done
    print(f"  {label}: {done} of {len(rows)} Jan-1 dates replaced by the act's own date {via}; {skipped} left "
          f"(no same-year date in title or text head)")


async def main(dsn, apply):
    conn = await asyncpg.connect(dsn, ssl=False)
    fx = Fixer(conn, apply)
    tx = conn.transaction()
    await tx.start()
    try:
        print("Field fixes (IN, MX, JP, PL):")
        for bid, frag, fields, why in FIELD_FIXES:
            await fx.field_fix(bid, frag, fields, why)
        # India 133(E): date from its own text ("New Delhi, the 16th February, 2022"), only if found.
        r = await fx.bill(118188, "133(E)")
        if r:
            t = re.sub(r"\s+", " ", await conn.fetchval("select left(text, 6000) from bill_texts where bill_id=118188") or "")
            m = re.search(r"New Delhi,? the (\d{1,2})(?:st|nd|rd|th)? (February),? (2022)", t)
            if m and r["effective_date"] is None:
                await fx.field_fix(118188, "133(E)", {"effective_date": D(f"2022-02-{int(m.group(1)):02d}")},
                                   f"in force on publication, {m.group(1)} Feb 2022 (r. 1(2))")
            elif r["effective_date"] is None:
                print("  bill 118188: no 'New Delhi, the <day> February, 2022' in the text; left NULL")

        print("\ncompliance_details fixes (IN, MX, JP, DE):")
        await fx.cd_fix(111387, "Plastic Waste Management (Amendment) Rules, 2024", in_cert_band,
                        "fee_amounts: EPR certificate 30%/100% band -> epr_certificate_price_band")
        await fx.cd_fix(111332, "LGPGIR", mx_fine, f"penalties.max_amount MXN 50,000 -> MXN {round(50000 * UMA_2026):,}")
        r = await fx.bill(111332, "LGPGIR")
        moved = [d for d in json.loads(r["compliance_details"] or "{}").get("deadlines") or [] if d.get("date") == "2026-07-19"] if r else []
        await fx.cd_fix(114002, "General Law of Circular Economy", mx_lgec_deadlines(moved),
                        f"deadlines: +{len(moved)} from LGPGIR (19 Jul 2026); takes-effect 19 -> 20 Jan 2026")
        await fx.cd_fix(111332, "LGPGIR", mx_lgpgir_deadlines, "deadlines: 19 Jul 2026 LGEC items removed")
        await fx.cd_fix(107856, "Recycling-Oriented Dismantling", jp_ship_fine, "penalties.max_amount JPY 10,000,000 -> 1,000,000")
        await fx.cd_fix(107920, "Registration of Persons Conducting Recycling Businesses", jp_food_ord,
                        "effective_date 2024-04-01 -> 2001-05-01")
        await fx.cd_fix(113142, "VerpackDG", de_verpackdg_fine, "penalties.max_amount NULL -> EUR 200,000 (§66(3))")

        print("\nDeadline rows:")
        n = await conn.fetchval("select count(*) from compliance_deadlines where bill_id=111332 and deadline_date='2026-07-19'")
        if n:
            print(f"  move {n} row(s) dated 2026-07-19 from LGPGIR 111332 to LGEC 114002")
            if apply:
                await conn.execute("update compliance_deadlines set bill_id=114002 where bill_id=111332 and deadline_date='2026-07-19'")
            fx.changes += 1
        else:
            print("  MX: no 2026-07-19 rows left on LGPGIR")
        n = await conn.fetchval("select count(*) from compliance_deadlines where bill_id=114002 and deadline_date='2026-01-19'")
        if n:
            print(f"  LGEC takes-effect row 2026-01-19 -> 2026-01-20 ({n})")
            if apply:
                await conn.execute("update compliance_deadlines set deadline_date='2026-01-20' where bill_id=114002 and deadline_date='2026-01-19'")
        for did, bid, date in JP_DEADLINE_DELETES:
            row = await conn.fetchrow("select * from compliance_deadlines where id=$1 and bill_id=$2 and deadline_date=$3", did, bid, D(date))
            if row:
                print(f"  delete deadline {did} (bill {bid}, {date}): {row['description'][:80]}")
                fx.backup.append({"table": "compliance_deadlines", "id": did, "before": {k: str(v) for k, v in row.items()}})
                fx.changes += 1
                if apply:
                    await conn.execute("delete from compliance_deadlines where id=$1", did)
            else:
                print(f"  deadline {did}: already gone")
        await fx.note_only(107876, "Home Appliances",
                           "deadline row of 2007-06-01 removed: it described the 2025 penal-code change (拘禁刑) and was not an obligation")

        print("\nUK revocations:")
        for bn, why in UK_REVOKED.items():
            r = await conn.fetchrow("select id, title, status from bills where region='UK' and bill_number=$1", bn)
            if not r:
                print(f"  {bn}: not on prod, SKIPPED")
            elif r["status"] == "repealed":
                print(f"  {bn}: already repealed")
            else:
                await fx.field_fix(r["id"], "Packaging Waste", {"status": "repealed"}, why)

        print("\nPathways on repealed UK/DE laws (baseline text only; curated and AI-verified kept):")
        stale = await conn.fetch(
            "select p.id, p.bill_id, b.bill_number, left(p.action_summary, 60) s from compliance_pathway p join bills b on b.id=p.bill_id "
            "where b.region in ('UK','DE') and p.basis='region_default' and (b.status='repealed' or b.bill_number = any($1::text[]))",
            list(UK_REVOKED))
        for p in stale:
            print(f"  delete pathway {p['id']} ({p['bill_number']}): {p['s']}")
            fx.backup.append({"table": "compliance_pathway", "id": p["id"], "before": {"bill_id": p["bill_id"]}})
        if stale:
            fx.changes += len(stale)
            if apply:
                await conn.execute("delete from compliance_pathway where id = any($1::int[])", [p["id"] for p in stale])

        print("\nPoland consolidated texts (keep the newest per act; older ones stop counting as separate laws):")
        rows = await conn.fetch("select id, bill_number, title, status_date, is_amending, compliance_details from bills "
                                "where region='PL' and ce_relevant and title ilike 'Announcement of the Marshal%consolidated text of the %'")
        def act(t):
            a = t.lower().split("consolidated text of the ", 1)[1]
            for key in ("electrical", "batteries", "packaging", "food waste"):
                if key in a:
                    return key
            return "waste" if re.search(r"act on waste\b", a) else a
        groups = {}
        for r in rows:
            groups.setdefault(act(r["title"]), []).append(r)
        for a, rs in sorted(groups.items()):
            rs.sort(key=lambda r: (r["status_date"] or datetime.date.min, r["bill_number"]), reverse=True)
            keep, older = rs[0], rs[1:]
            todo = [r for r in older if not r["is_amending"]]
            print(f"  {a}: keep {keep['bill_number']} ({keep['status_date']}); mark {len(todo)} older as superseded")
            for r in todo:
                full = await fx.bill(r["id"], "consolidated text")
                cd = json.loads(full["compliance_details"] or "{}")
                note(cd, f"superseded consolidated text; {keep['bill_number']} is the current one, so this stops counting as a separate law")
                await fx.save(full, {"is_amending": True}, cd, f"is_amending -> true ({r['bill_number']})")

        print("\nStatus dates (FR Légifrance, BR Planalto):")
        await redate(fx, "b.region='FR' and b.foreign_id like 'FR:legifrance:%'", "FR")
        await redate(fx, "b.region='BR' and b.foreign_id like 'BR:planalto:%'", "BR", text_parser=br_text_date)

        if apply:
            await tx.commit()
            out = Path(__file__).parent.parent / "tmp" / f"country_fixes_backup_{datetime.datetime.now():%Y%m%d_%H%M%S}.json"
            out.parent.mkdir(exist_ok=True)
            out.write_text(json.dumps(fx.backup, ensure_ascii=False, indent=1, default=str), encoding="utf-8")
            print(f"\nAPPLIED {fx.changes} changes; before-values in {out}")
        else:
            await tx.rollback()
            print(f"\nDRY RUN: {fx.changes} changes planned, nothing written (pass --apply)")
    except Exception:
        await tx.rollback()
        raise
    finally:
        await conn.close()


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()
    asyncio.run(main(a.dsn, a.apply))

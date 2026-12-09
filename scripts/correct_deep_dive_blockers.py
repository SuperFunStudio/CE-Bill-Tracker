"""Close the deep-dive gap ledger's blocking errors (2026-12-08). Idempotent, guarded, dry run by default.

  python scripts/correct_deep_dive_blockers.py --dsn postgresql://...            # report only
  python scripts/correct_deep_dive_blockers.py --dsn postgresql://... --apply

  - Germany: BattG is repealed (replaced by the BattDG, already on prod as 108220). VerpackDG applies from
    12 Aug 2026.
  - France: Decree 2021-517's 3R targets ran to 31 Dec 2025; recorded as lapsed (prod has no "expired"
    status, so the status stays and the record says so).
  - Delaware HB 212: the summary said reusable plastic bags must be 10 mils. The current code (7 Del. C.
    § 6099A) allows only fabric bags with stitched handles: film of any thickness is out from 1 Jul 2022.
  - Ecuador: art. 11's table (an image in the Registro Oficial PDF, so the extractor never saw it) sets
    recycled-content steps at 18, 36 and 48 months after 21 Dec 2020; prod said "defined by regulation".
  - Japan: the Solar Panel Act's main provisions take effect 4 Dec 2027, so e-Gov's current version is
    only the table of contents and supplementary provisions (971 chars on prod). Store the 2027 revision.
"""
import argparse
import asyncio
import copy
import datetime
import json
import re
import sys
from pathlib import Path

import asyncpg
import httpx

sys.path.insert(0, str(Path(__file__).parent.parent))
from app.ingestion.foreign import _strip_tags  # noqa: E402

FIXED_ON = "2026-12-08"
D = datetime.date

DE_HB212_SUMMARY = (
    "Amends Delaware's carryout bag law. From July 1, 2022, stores of any size may not provide plastic film "
    "carryout bags of any thickness; a reusable bag must be made of fabric (cloth, polypropylene or PET "
    "nonwoven, nylon, cotton, jute or hemp) with stitched handles. Restaurants are not \"stores\" under the law.")

EC_STEPS = [  # (material, 18 months, 36 months, 48 months)
    ("Plastic carrier bags (fundas plásticas de acarreo)", 50, 55, 60),
    ("Expanded polystyrene containers", 8, 12, 18),
    ("Plastic cups and tubs (vasos/tarrinas)", 10, 25, 30),
    ("Plastic cutlery", 10, 25, 30),
    ("PET bottles", 5, 15, 30),
]
EC_DATES = ["2022-06-21", "2023-12-21", "2024-12-21"]   # 18, 36, 48 months after 21 Dec 2020
JP_SOLAR_REV = "508AC0000000033_20271204_000000000000000"


def note(cd, text):
    cd["_corrections"] = [e for e in (cd.get("_corrections") or []) if e.get("note") != text] + [{"on": FIXED_ON, "note": text}]


def ec_fix(cd):
    rc = cd.setdefault("recycled_content", {"status": "present", "minimums": []})
    keep = [m for m in rc.get("minimums") or []
            if "defined by regulation" not in (m.get("material") or "") or "bags and wrappings" in (m.get("material") or "")]
    keep = [m for m in keep if not any((m.get("material") or "").startswith(s[0]) for s in EC_STEPS)]
    for mat, *pcts in EC_STEPS:
        for pct, when in zip(pcts, EC_DATES):
            keep.append({"by_year": when[:4], "percent": pct, "material": f"{mat}, from {when} (art. 11)"})
    rc["minimums"] = keep
    note(cd, "art. 11 table: carrier bags 50/55/60%, EPS containers 8/12/18%, cups and tubs 10/25/30%, cutlery "
             "10/25/30%, PET bottles 5/15/30% at 18/36/48 months (from 21 Dec 2020); the table is an image in "
             "the Registro Oficial PDF")


async def main(dsn, apply):
    conn = await asyncpg.connect(dsn, ssl=False)

    async def row(bid, frag):
        r = await conn.fetchrow("select id, title, status, effective_date, ai_summary, compliance_details::text cd "
                                "from bills where id=$1", bid)
        if not r or frag.lower() not in (r["title"] or "").lower():
            print(f"bill {bid}: not found or title doesn't match '{frag}', skipped")
            return None
        return r

    async def save_cd(bid, cd, msg):
        print(f"bill {bid}: {msg}")
        if apply:
            await conn.execute("update bills set compliance_details=$1::jsonb, updated_at=now() where id=$2",
                               json.dumps(cd, ensure_ascii=False), bid)

    try:
        # Germany: BattG repealed
        if (r := await row(108219, "Batteries Act (BattG)")):
            if r["status"] == "repealed":
                print("bill 108219: already repealed")
            else:
                cd = json.loads(r["cd"] or "{}"); note(cd, "repealed; replaced by the Batteries Implementation Act (BattDG)")
                print("bill 108219: status enacted -> repealed")
                if apply:
                    await conn.execute("update bills set status='repealed', compliance_details=$1::jsonb, updated_at=now() "
                                       "where id=108219", json.dumps(cd, ensure_ascii=False))
        # Germany: VerpackDG date
        if (r := await row(113142, "VerpackDG")):
            if r["effective_date"] == D(2026, 8, 12):
                print("bill 113142: effective_date already 2026-08-12")
            else:
                print(f"bill 113142: effective_date {r['effective_date']} -> 2026-08-12")
                if apply:
                    await conn.execute("update bills set effective_date='2026-08-12', updated_at=now() where id=113142")
        # France: 3R decree lapsed
        if (r := await row(107815, "2021-517")):
            cd = json.loads(r["cd"] or "{}"); before = copy.deepcopy(cd)
            note(cd, "its 3R targets ran to 31 Dec 2025 and have lapsed; the 2026-2030 targets come from a new decree")
            if cd != before:
                await save_cd(107815, cd, "noted as lapsed (targets 2021-2025)")
            else:
                print("bill 107815: already noted")
        # Delaware HB 212 summary
        if (r := await row(82469, "RECYCLING AND WASTE REDUCTION")):
            if r["ai_summary"] == DE_HB212_SUMMARY:
                print("bill 82469: summary already correct")
            else:
                cd = json.loads(r["cd"] or "{}")
                note(cd, "summary corrected: no plastic film bag qualifies as reusable (7 Del. C. § 6099A); "
                         "the '10 mils' reading was wrong")
                print(f"bill 82469: summary '{(r['ai_summary'] or '')[:70]}…' -> fabric-only reusable bags")
                if apply:
                    await conn.execute("update bills set ai_summary=$1, compliance_details=$2::jsonb, updated_at=now() "
                                       "where id=82469", DE_HB212_SUMMARY, json.dumps(cd, ensure_ascii=False))
        # Ecuador art. 11 table
        if (r := await row(113987, "Single-Use Plastics")):
            cd = json.loads(r["cd"] or "{}"); before = copy.deepcopy(cd)
            ec_fix(cd)
            if cd.get("recycled_content") != before.get("recycled_content"):
                await save_cd(113987, cd, f"recycled_content: {len(cd['recycled_content']['minimums'])} minimums "
                                          "(art. 11 steps for 5 product groups)")
            else:
                print("bill 113987: recycled content already correct")
        # Japan Solar Panel Act text
        if (r := await row(107852, "Solar Panel")):
            have = await conn.fetchval("select char_len from bill_texts where bill_id=107852") or 0
            async with httpx.AsyncClient(timeout=60) as c:
                x = (await c.get(f"https://laws.e-gov.go.jp/api/2/law_data/{JP_SOLAR_REV}",
                                 params={"response_format": "xml"})).text
            i, j = x.find("<LawBody"), x.rfind("</LawBody>")
            text = _strip_tags(x[i:j + 10]) if i >= 0 and j > i else ""
            if len(text) <= have:
                print(f"bill 107852: stored text ({have}c) already as long as the 2027 revision ({len(text)}c)")
            else:
                print(f"bill 107852: text {have}c -> {len(text)}c (e-Gov revision in force 4 Dec 2027); "
                      f"effective_date {r['effective_date']} -> 2027-12-04")
                if apply:
                    await conn.execute(
                        "insert into bill_texts (bill_id, text, char_len, source, fetched_at) values (107852,$1,$2,'egov',now()) "
                        "on conflict (bill_id) do update set text=excluded.text, char_len=excluded.char_len, "
                        "source=excluded.source, fetched_at=excluded.fetched_at", text, len(text))
                    cd = json.loads(r["cd"] or "{}")
                    note(cd, "main provisions take effect 4 Dec 2027; text is e-Gov's 2027 revision (the current "
                             "version holds only the contents and supplementary provisions)")
                    await conn.execute("update bills set effective_date='2027-12-04', compliance_details=$1::jsonb, "
                                       "updated_at=now() where id=107852", json.dumps(cd, ensure_ascii=False))
        print("applied" if apply else "dry run: nothing written (pass --apply)")
    finally:
        await conn.close()


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()
    asyncio.run(main(a.dsn, a.apply))

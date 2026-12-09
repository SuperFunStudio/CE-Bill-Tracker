"""Finish the US statewide bag laws added with add_bill_from_legiscan.py (bags deep dive, 2026-12-08).

add_bill_from_legiscan.py inserts the bill and its classification only. This sets what it leaves out:
  - bill_texts: the law's text. For CA, OR, ME and RI that is the bill text from LegiScan. New York's and
    Connecticut's bag laws were sections of 2019 budget bills (NY S1508-C Part H; CT HB 7424 §§355–357),
    so their rows carry the codified statute instead, as the NY foam-ban row does: NY ECL Art. 27
    Title 28 (NYS Open Legislation) and CGS 22a-246a (cga.ct.gov). Their titles say which part of the
    budget they stand for.
  - jurisdiction_id (US-<state>) and is_amending=false; jurisdictions.bill_count refreshed.
Then run reextract_deadlines_targeted.py run --ids <ids> for compliance details and deadlines.

  python scripts/add_bag_law_followup.py --dsn postgresql://...           # report only
  python scripts/add_bag_law_followup.py --dsn postgresql://... --apply
"""
import argparse
import asyncio
import html
import json
import os
import re
import subprocess
import sys
from pathlib import Path
from types import SimpleNamespace

import asyncpg
import httpx

sys.path.insert(0, str(Path(__file__).parent.parent))

from app.ingestion.bill_text import SOURCE_NONE, fetch_clean_text  # noqa: E402
from app.ingestion.legiscan import LegiScanClient  # noqa: E402
from app.ingestion.nysenate import NYSenateClient  # noqa: E402
from app.ingestion.openstates import OpenStatesClient  # noqa: E402

# Budget-bill rows: the classifier read the whole budget, so set what the bag sections are.
BUDGET_CLASS = {"instrument_type": "disposal_ban", "material_categories": ["plastic_packaging", "paper_packaging"]}

# (state, legiscan_bill_id) -> (title override or None, text source)
LAWS = {
    ("CA", 1841986): (None, "legiscan"),        # SB 1053 (2024)
    ("OR", 1146638): (None, "legiscan"),        # HB 2509 (2019), Sustainable Shopping Initiative
    ("OR", 1913529): (None, "legiscan"),        # SB 551 (2025), all film checkout bags from 2027 (already on prod)
    ("ME", 1249675): (None, "legiscan"),        # LD 1532 (2019)
    ("RI", 1551559): (None, "legiscan"),        # H 7065 (2022), Plastic Waste Reduction Act
    ("NY", 1164888): ("Bag Waste Reduction Act (2019 budget bill S1508-C, Part H; L. 2019, ch. 58; "
                      "ECL Art. 27 Title 28 as amended)", "ny_ecl_27_28"),
    ("CT", 1266122): ("Single-use checkout bags: fee, then ban (2019 budget act HB 7424, §§355–357; "
                      "P.A. 19-117; CGS 22a-246a)", "ct_22a_246a"),
}


async def ny_ecl_27_28() -> str:
    key = os.environ.get("NYS_API_KEY") or _env("NYS_API_KEY")
    parts = []
    async with httpx.AsyncClient(timeout=30) as c:
        for sec in ("27-2801", "27-2803", "27-2805", "27-2807", "27-2809"):
            r = await c.get(f"https://legislation.nysenate.gov/api/3/laws/ENV/{sec}", params={"key": key})
            res = (r.json() or {}).get("result") or {}
            if res.get("text"):
                # The API returns line breaks as a literal backslash-n.
                body = res["text"].replace("\\n", "\n").strip()
                parts.append(f"§ {sec}. {res.get('title', '')}\n{body}")
    return "New York Environmental Conservation Law, Article 27, Title 28: Bag Waste Reduction Act\n\n" + "\n\n".join(parts)


async def ct_22a_246a() -> str:
    # cga.ct.gov serves an incomplete certificate chain that Python's TLS rejects; curl (system store) accepts it.
    t = subprocess.run(["curl", "-s", "-A", "Mozilla/5.0", "https://www.cga.ct.gov/current/pub/chap_446d.htm"],
                       capture_output=True, check=True, timeout=60).stdout.decode("latin-1")
    starts = [m.start() for m in re.finditer(r"Sec\. 22a-246a\.", t)]
    body = t[starts[-1]:]
    end = body.find("Sec. 22a-246b.")
    s = re.sub(r"<[^>]+>", " ", body[:end if end > 0 else 20000])
    return "Connecticut General Statutes " + html.unescape(re.sub(r"\s+", " ", s)).strip()


def _env(name):
    for line in Path(__file__).parent.parent.joinpath(".env").read_text(encoding="utf-8").splitlines():
        if line.startswith(name + "="):
            return line.split("=", 1)[1].strip().strip('"')
    return None


async def main(dsn, apply):
    conn = await asyncpg.connect(dsn, ssl=False)
    try:
        async with LegiScanClient() as ls, OpenStatesClient() as os_c, NYSenateClient() as ny:
            for (state, lsid), (title, src) in LAWS.items():
                b = await conn.fetchrow("select id, state, bill_number, title, openstates_id, legiscan_bill_id, source_url, "
                                        "change_hash, status_date, last_action_date, jurisdiction_id, is_amending "
                                        "from bills where region='US' and state=$1 and legiscan_bill_id=$2", state, lsid)
                if not b:
                    print(f"{state} legiscan {lsid}: not on prod yet (run add_bill_from_legiscan.py --commit first)")
                    continue
                tag = f"{state} {b['bill_number']} (id {b['id']})"
                if src == "legiscan":
                    text, source = await fetch_clean_text(ls, os_c, SimpleNamespace(**dict(b)), 0.0, ny_client=ny)
                else:
                    text, source = await globals()[src](), "statute"
                have = await conn.fetchval("select char_len from bill_texts where bill_id=$1", b["id"])
                if not text or source == SOURCE_NONE:
                    print(f"{tag}: no text found")
                else:
                    print(f"{tag}: text {len(text)}c from {source} (stored now: {have or 0}c)")
                jid = await conn.fetchval("select id from jurisdictions where code=$1", f"US-{state}")
                print(f"{tag}: jurisdiction {b['jurisdiction_id']} -> {jid}; is_amending {b['is_amending']} -> False"
                      + (f"; title -> {title[:60]}…" if title and b["title"] != title else ""))
                if not apply:
                    continue
                if text and source != SOURCE_NONE:
                    await conn.execute(
                        "insert into bill_texts (bill_id, text, char_len, source, indexed_change_hash, fetched_at) "
                        "values ($1,$2,$3,$4,$5,now()) on conflict (bill_id) do update set text=excluded.text, "
                        "char_len=excluded.char_len, source=excluded.source, fetched_at=excluded.fetched_at",
                        b["id"], text, len(text), source, b["change_hash"])
                await conn.execute("update bills set jurisdiction_id=$1, is_amending=false, ce_relevant=true, "
                                   "title=coalesce($2, title), updated_at=now() where id=$3", jid, title, b["id"])
                if title:  # budget-bill row
                    await conn.execute("update bills set instrument_type=$1, instrument_types=$2::jsonb, material_categories=$3::jsonb "
                                       "where id=$4", BUDGET_CLASS["instrument_type"], json.dumps([BUDGET_CLASS["instrument_type"]]),
                                       json.dumps(BUDGET_CLASS["material_categories"]), b["id"])
            if apply:
                await conn.execute("update jurisdictions j set bill_count=(select count(*) from bills b where b.jurisdiction_id=j.id) "
                                   "where j.code = any($1::text[])", [f"US-{s}" for s, _ in LAWS])
        print("applied" if apply else "dry run: nothing written (pass --apply)")
    finally:
        await conn.close()


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()
    asyncio.run(main(a.dsn, a.apply))

"""Replace private Claude Doc links as fee-row sources with the public sources those docs cite.

22 producer_charge rows and 5 fee_program rows cited a country profile or the textiles deck (claude.ai/artifact/...), which
open only for their owner. Each row now points at the source the doc itself used for that figure
(2026-12-08). Every URL below was checked to resolve except Legifrance, which refuses automated
requests; its ELI link is the standard official form.

  python scripts/fix_private_charge_sources.py --dsn postgresql://...            # report only
  python scripts/fix_private_charge_sources.py --dsn postgresql://... --apply
"""
import argparse
import asyncio

import asyncpg

JCPRA = ("JCPRA recycling fee schedule, FY2027 (approved 27 Oct 2026), with FY2024–FY2026 rates",
         "https://www.jcpra.or.jp/Portals/0/tokuji/tanka/r09/r09itakutanka.pdf")
EURECICLO = ("eureciclo indicative certificate prices, ABRAGER deck (Oct 2025)",
             "https://www.abrager.com.br/wp-content/uploads/2025/10/21.10.19-Solucao_Eureciclo.pdf")
PL_SUP = ("Regulation of 7 Dec 2023 on single-use plastic fee rates (Dz.U. 2023 poz. 2679)",
          "https://api.sejm.gov.pl/eli/acts/DU/2023/2679/text.html")
PL_CLEANUP = ("Regulation of 9 Dec 2023 on clean-up cost rates (Dz.U. 2023 poz. 2686)",
              "https://api.sejm.gov.pl/eli/acts/DU/2023/2686/text.html")
PL_PRODUCT = ("Regulation on packaging product-fee rates, consolidated text (Dz.U. 2025 poz. 988)",
              "https://api.sejm.gov.pl/eli/acts/DU/2025/988/text.pdf")
PL_DRS = ("Kaucja.pl guide for producers: deposit-system product fee (May 2025)",
          "https://cdn.kaucja.pl/gcdeposits/media/pdf/2025/05/Kaucja.pl-broszura-dla-wprowadzajacych.pdf")
PL_FINES = ("Act amending the packaging act, art. 40a–40b (Dz.U. 2023 poz. 877)",
            "https://api.sejm.gov.pl/eli/acts/DU/2023/877/text.html")
IN_CERT = ("Down To Earth, 'Plastic regime needs transparency' (Sep 2026): market prices at the G.S.R. 201(E) floor",
           "https://www.downtoearth.org.in/waste/plastic-regime-needs-transparency")
REFASHION_MOD = ("Refashion eco-modulation guide 2026 (version of 3 Jun 2026)",
                 "https://media-pro.refashion.fr/2026/06/ecomodulations-guide-refashion-en.pdf")
FR_MALUS = ("Arrêté of 20 Oct 2026 amending the textiles EPR specifications (NOR TECP2627746A), under L541-10-27",
            "https://www.legifrance.gouv.fr/eli/arrete/2026/10/20/TECP2627746A/jo/texte")
STUPV = ("Stichting UPV Textiel, 2026 member fee", "https://www.stichtingupvtextiel.nl/")
TUEBINGEN = ("City of Tübingen, packaging tax", "https://www.tuebingen.de/verpackungssteuer")
FREIBURG = ("City of Freiburg, packaging tax", "https://www.freiburg.de/pb/,Lde/2658072.html")
VERPACKDG_66 = ("VerpackDG §66 (fines)", "https://www.gesetze-im-internet.de/verpackdg/__66.html")

# id -> (label fragment, (source_label, source_url))
FIXES = {
    13086: ("JCPRA recycling fee, plastic", JCPRA),
    13087: ("JCPRA recycling fee, plastic", JCPRA),
    13088: ("JCPRA recycling fee, paper", JCPRA),
    13089: ("Recycling certificate, plastic", EURECICLO),
    13090: ("Recycling certificate, glass", EURECICLO),
    13091: ("Recycling certificate, metal", EURECICLO),
    13092: ("Recycling certificate, paper", EURECICLO),
    13068: ("Single-use plastic cup charge", PL_SUP),
    13069: ("Single-use plastic food container charge", PL_SUP),
    13070: ("Single-use plastics clean-up fee", PL_CLEANUP),
    13071: ("Product fee on missed recycling target", PL_PRODUCT),
    13072: ("Deposit-system shortfall fee", PL_DRS),
    13073: ("Deposit-system shortfall fee", PL_DRS),
    13074: ("Fine for breaching single-use plastic rules", PL_FINES),
    13093: ("EPR certificate, rigid plastic", IN_CERT),
    13094: ("EPR certificate, flexible plastic", IN_CERT),
    13011: ("Refashion durability bonus", REFASHION_MOD),
    13012: ("Ultra-fast-fashion malus", FR_MALUS),
    13023: ("STUPV textile fee", STUPV),
    13062: ("Tübingen packaging tax", TUEBINGEN),
    13063: ("Freiburg packaging tax", FREIBURG),
    13067: ("Fine for no registration or no system participation", VERPACKDG_66),
}

# fee_program rows: id -> (jurisdiction, (source_label, source_url))
PROGRAM_FIXES = {
    356: ("DE", ("Packaging Law Implementation Act (VerpackDG)", "https://www.gesetze-im-internet.de/verpackdg/")),
    361: ("PL", ("Act on packaging and packaging waste, consolidated text (Dz.U. 2026 poz. 619)",
                 "https://api.sejm.gov.pl/eli/acts/DU/2026/619/text.pdf")),
    395: ("BR", ("Decree 11.413/2023 (recycling certificates)",
                 "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/decreto/d11413.htm")),
    396: ("JP", ("JCPRA recycling fee schedule, FY2027 (approved 27 Oct 2026)", JCPRA[1])),
    397: ("IN", ("Down To Earth, 'Plastic regime needs transparency' (Sep 2026)", IN_CERT[1])),
}


async def main(dsn, apply):
    conn = await asyncpg.connect(dsn, ssl=False)
    try:
        for cid, (frag, (label, url)) in FIXES.items():
            row = await conn.fetchrow("select label, source_label, source_url from producer_charge where id=$1", cid)
            if not row or frag.lower() not in (row["label"] or "").lower():
                print(f"charge {cid}: not found or label doesn't match '{frag}', skipped")
                continue
            if row["source_url"] == url and row["source_label"] == label:
                print(f"charge {cid}: already correct")
                continue
            print(f"charge {cid} ({row['label'][:45]}): {row['source_label']} -> {label}\n      {url}")
            if apply:
                await conn.execute("update producer_charge set source_label=$1, source_url=$2, updated_at=now() where id=$3",
                                   label, url, cid)
        for pid, (jur, (label, url)) in PROGRAM_FIXES.items():
            row = await conn.fetchrow("select jurisdiction, source_label, source_url from fee_program where id=$1", pid)
            if not row or row["jurisdiction"] != jur:
                print(f"program {pid}: not found or not {jur}, skipped")
                continue
            if row["source_url"] == url and row["source_label"] == label:
                print(f"program {pid}: already correct")
                continue
            print(f"program {pid} ({jur}): {row['source_label']} -> {label}")
            if apply:
                await conn.execute("update fee_program set source_label=$1, source_url=$2, updated_at=now() where id=$3",
                                   label, url, pid)
        left = await conn.fetchval("select (select count(*) from producer_charge where source_url ilike '%claude.ai%') + "
                                   "(select count(*) from fee_program where source_url ilike '%claude.ai%')")
        print(f"rows still citing claude.ai: {left}" + ("" if apply else " (before this run)"))
        print("applied" if apply else "dry run: nothing written (pass --apply)")
    finally:
        await conn.close()


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()
    asyncio.run(main(a.dsn, a.apply))

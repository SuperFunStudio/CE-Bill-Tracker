"""Curated producer_charge rows: PRO tariffs, government levies, city taxes, customer charges and fines
that prod's law extraction doesn't hold, transcribed from research already done.

Sources, and the only places these figures may come from:
- scripts/pro_fee_reference.py, rows tiered V (verified at primary source, 2026-08-11 research and the
  2026-10-29 Yum export). Its URLs are carried on each row.
- The country deep dives (Claude Docs, Nov 2026): Germany, Poland, Japan, Brazil, India, and the EU
  Textile EPR Briefing deck. Their verified facts are recorded in the project memory notes.

Amounts are in the source's native currency. Per-kg tariffs quoted in cents (Citeo's c/kg) are stored
as per_kg in major units. Tariffs reset every year: re-verify before budgeting, and when one changes,
add the new program year as a new row rather than editing the old one.

Loaded by scripts/load_producer_charges.py (origin curated_reference or deep_dive).
"""

import datetime
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from app.geo.jurisdictions import canonical_code  # noqa: E402

REF = "scripts/pro_fee_reference.py"

# Primary sources named in the reference file.
CITEO = "https://www.citeo.com/le-mag/economie-circulaire-et-rep-ce-qui-change-en-2026/"
ECOEMBES = "https://ecoembesempresas.com/es/precios"
BOE_7_2022 = "https://www.boe.es/buscar/act.php?id=BOE-A-2022-5809"   # Ley 7/2022 (was RD 1055/2022's id)
CONAI = "https://www.conai.org/download/guida-al-contributo-ambientale-2026/"
CONAI_GUIDE = "Guida CONAI 2026 (update of Dec 2025), rate table p. 3"
CONAI_GUIDE_PALLETS = "Guida CONAI 2026 (update of Dec 2025), wood-pallet weight reductions"
REPAK = "https://repak.ie/images/uploads/downloads/Repak_Regular_Member_Guide_2026.pdf"
VERPACT = "https://www.verpact.nl/nl/tarieven"
EWKFONDS = "https://www.gesetze-im-internet.de/ewkfondsv/__2.html"
LUCID = "https://www.verpackungsregister.org/ppwr/serviceverpackungen"

# Deep dives: the internal research docs these rows came from. Their links open only for the owner, so a
# row never cites the doc itself: PUBLIC_SOURCES gives each row the public source the doc used for that
# figure (2026-12-08; scripts/fix_private_charge_sources.py applied the same to prod). A row missing from
# PUBLIC_SOURCES fails loudly instead of falling back to a private link.
DD_DE = "Germany country profile (18 Nov 2026)"
DD_PL = "Poland country profile (18 Nov 2026)"
DD_JP = "Japan country profile (16 Nov 2026)"
DD_BR = "Brazil country profile (18 Nov 2026)"
DD_IN = "India country profile (11 Nov 2026)"
DD_TEX = "EU textile EPR briefing (16 Nov 2026)"

_JCPRA = ("JCPRA recycling fee schedule, FY2027 (approved 27 Oct 2026), with FY2024–FY2026 rates",
          "https://www.jcpra.or.jp/Portals/0/tokuji/tanka/r09/r09itakutanka.pdf")
_EURECICLO = ("eureciclo indicative certificate prices, ABRAGER deck (Oct 2025)",
              "https://www.abrager.com.br/wp-content/uploads/2025/10/21.10.19-Solucao_Eureciclo.pdf")
_PL_SUP = ("Regulation of 7 Dec 2023 on single-use plastic fee rates (Dz.U. 2023 poz. 2679)",
           "https://api.sejm.gov.pl/eli/acts/DU/2023/2679/text.html")
_PL_DRS = ("Kaucja.pl guide for producers: deposit-system product fee (May 2025)",
           "https://cdn.kaucja.pl/gcdeposits/media/pdf/2025/05/Kaucja.pl-broszura-dla-wprowadzajacych.pdf")
_IN_CERT = ("Down To Earth, 'Plastic regime needs transparency' (Sep 2026): market prices at the G.S.R. 201(E) floor",
            "https://www.downtoearth.org.in/waste/plastic-regime-needs-transparency")
PUBLIC_SOURCES = {
    "Refashion durability bonus, per item (credit)": (
        "Refashion eco-modulation guide 2026 (version of 3 Jun 2026)",
        "https://media-pro.refashion.fr/2026/06/ecomodulations-guide-refashion-en.pdf"),
    "Ultra-fast-fashion malus, per item": (
        "Arrêté of 20 Oct 2026 amending the textiles EPR specifications (NOR TECP2627746A), under L541-10-27",
        "https://www.legifrance.gouv.fr/eli/arrete/2026/10/20/TECP2627746A/jo/texte"),
    "STUPV textile fee, per kg": ("Stichting UPV Textiel, 2026 member fee", "https://www.stichtingupvtextiel.nl/"),
    "Tübingen packaging tax, per cup or dish": ("City of Tübingen, packaging tax", "https://www.tuebingen.de/verpackungssteuer"),
    "Freiburg packaging tax, per cup or dish": ("City of Freiburg, packaging tax", "https://www.freiburg.de/pb/,Lde/2658072.html"),
    "Fine for no registration or no system participation": (
        "VerpackDG §66 (fines)", "https://www.gesetze-im-internet.de/verpackdg/__66.html"),
    "Single-use plastic cup charge, per cup": _PL_SUP,
    "Single-use plastic food container charge, per container": _PL_SUP,
    "Single-use plastics clean-up fee, per kg": (
        "Regulation of 9 Dec 2023 on clean-up cost rates (Dz.U. 2023 poz. 2686)",
        "https://api.sejm.gov.pl/eli/acts/DU/2023/2686/text.html"),
    "Product fee on missed recycling target, plastic, per kg": (
        "Regulation on packaging product-fee rates, consolidated text (Dz.U. 2025 poz. 988)",
        "https://api.sejm.gov.pl/eli/acts/DU/2025/988/text.pdf"),
    "Deposit-system shortfall fee, per kg": _PL_DRS,
    "Fine for breaching single-use plastic rules": (
        "Act amending the packaging act, art. 40a–40b (Dz.U. 2023 poz. 877)",
        "https://api.sejm.gov.pl/eli/acts/DU/2023/877/text.html"),
    "JCPRA recycling fee, plastic, per kg": _JCPRA,
    "JCPRA recycling fee, paper, per kg": _JCPRA,
    **{f"Recycling certificate, {m}, per tonne": _EURECICLO for m in ("plastic", "glass", "metal", "paper")},
    **{f"EPR certificate, {s}, per tonne": _IN_CERT for s in ("rigid plastic", "flexible plastic")},
}


def _r(jurisdiction, category, line_type, label, payer, basis, *, amount=None, amount_min=None,
       amount_max=None, currency=None, payee=None, conditions=None, product_scope=None,
       program_year=None, effective_from=None, effective_to=None, status="in_force",
       confidence="verified", origin="curated_reference", source_label=None, source_url=None):
    # canonical_code: the deep-dive batch files (data/deep_dives/charges, source_fixes) predate the ISO
    # scheme and still say "UK-ENGLAND" or "DE-FREIBURG"; every row is stored under its current code.
    jurisdiction = canonical_code(jurisdiction)
    return {
        "jurisdiction": jurisdiction, "region": jurisdiction.split("-")[0][:2], "category": category,
        "line_type": line_type, "label": label, "payer": payer, "payee_name": payee, "basis": basis,
        "amount": amount, "amount_min": amount_min, "amount_max": amount_max, "currency": currency,
        "conditions": conditions, "product_scope": product_scope, "program_year": program_year,
        "effective_from": effective_from, "effective_to": effective_to, "status": status,
        "confidence": confidence, "origin": origin, "source_label": source_label, "source_url": source_url,
    }


def _ref(*a, **k):
    k.setdefault("source_label", f"{REF} (verified tier)")
    return _r(*a, **k)


def _dd(dd, *a, **k):
    label = a[3]
    if "source_url" not in k and label not in PUBLIC_SOURCES:
        raise KeyError(f"{label!r} (from {dd}) needs a public source in PUBLIC_SOURCES")
    src_label, src_url = PUBLIC_SOURCES.get(label, (None, None))
    k.setdefault("source_label", src_label)
    k.setdefault("source_url", src_url)
    k.setdefault("origin", "deep_dive")
    return _r(*a, **k)


ROWS = []

# ── France · packaging ────────────────────────────────────────────────────────────────────────────
_citeo = [("rigid PE/PP", 0.7701), ("rigid PET", 0.8401), ("PS/XPS", 0.8051), ("flexible PP", 0.8401),
          ("PVC", 2.1001), ("steel", 0.0649), ("aluminium", 0.2434)]
for mat, rate in _citeo:
    ROWS.append(_ref("FR", "packaging", "pro_fee", f"Citeo household fee, {mat}, per kg", "producer", "per_kg",
                     amount=rate, currency="EUR", payee="Citeo", program_year=2026, product_scope=mat,
                     conditions="Weight component only; a per-unit component, litter and reuse components and "
                                "eco-modulation are added on top.", source_url=CITEO))
ROWS += [
    _ref("FR", "packaging", "pro_fee", "Citeo minimum annual fee", "producer", "flat_annual", amount=110,
         currency="EUR", payee="Citeo", program_year=2026, conditions="Excluding VAT.", source_url=CITEO),
    _ref("FR", "packaging", "pro_fee", "Citeo delivered-meal fee, per order", "producer", "per_order",
         amount_min=0.0676, amount_max=0.1829, currency="EUR", payee="Citeo", program_year=2026,
         conditions="Delivered restaurant meals billed per order (street food €0.1829). The flat per-order "
                    "route is for declarants of 10k–500k units a year.", source_url=CITEO),
]
# Professional packaging (EPRO), from Jan 1, 2027 (arrêté of Nov 3, 2026). The Citeo Pro rows that sat here
# came from its June 2026 schedule, withdrawn when the start moved from Jul 1, 2026; the 2027 rows below replace
# them. Léko Pro's 2027 tariff, read at its own PDF on 2026-12-09:
LEKO_PRO = ("Léko Pro, Barème des emballages professionnels applicable au 1er janvier 2027",
            "https://www.leko-organisme.fr/wp-content/uploads/Bareme-Leko-Pro-2027-Tariff-2027.pdf")
CITEO_PRO_2027 = ("Citeo Pro, Guide Tarif 2027 Emballages professionnels (Oct 5, 2026), p. 10",
                  "https://www.citeopro.com/tarif-emballages-professionnels/")
TWIICE = ("Twiice eco-contribution calculator (2027 rate guide, applicable Jan 1, 2027)",
          "https://www.twiice.org/calculatrice/")
_LEKO_TERMS = ("Per tonne by material, before modulation. New reusable packaging pays 50% (0% in an adopted standard "
               "range); reused packaging is exempt once it has paid on first placing. Minimum €220 a year.")
for mat, rate in [("plastic", 259.00), ("paper and board", 34.65), ("wood", 8.07),
                  ("other materials (steel, aluminium, glass, textile)", 5.05),
                  ("non-plastic packaging of dangerous goods", 82.69)]:
    ROWS.append(_r("FR", "packaging", "pro_fee", f"Léko Pro professional packaging fee, {mat}, per tonne",
                   "producer", "per_tonne", amount=rate, currency="EUR", payee="Léko Pro", program_year=2027,
                   product_scope=mat, effective_from="2027-01-01", effective_to="2027-12-31", status="scheduled",
                   conditions=_LEKO_TERMS, source_label=LEKO_PRO[0], source_url=LEKO_PRO[1]))
ROWS += [
    _r("FR", "packaging", "pro_fee", "Léko Pro flat fee under 4 tonnes", "producer", "flat_annual", amount=220,
       currency="EUR", payee="Léko Pro", program_year=2027, effective_from="2027-01-01", effective_to="2027-12-31",
       status="scheduled", conditions="Optional for producers placing under 4 t of professional packaging a year.",
       source_label=LEKO_PRO[0], source_url=LEKO_PRO[1]),
    # Citeo Pro 2027, from its Guide Tarif 2027 REP EPRO (Oct 5, 2026), p. 9–13; downloaded by the founder
    # through the form on its rates page and read 2026-12-09.
    *[_r("FR", "packaging", "pro_fee", f"Citeo Pro 2027 professional packaging fee, {mat}, per tonne", "producer",
         "per_tonne", amount=rate, currency="EUR", payee="Citeo Pro", program_year=2027, product_scope=mat,
         effective_from="2027-01-01", effective_to="2027-12-31", status="scheduled",
         conditions="Per tonne by material, before eco-modulation. New reusable packaging pays 50%; reused packaging "
                    "is exempt once it has paid on first placing. Minimum bill €240.",
         source_label=CITEO_PRO_2027[0], source_url=CITEO_PRO_2027[1])
      for mat, rate in [("plastic", 281.84), ("paper and board", 35.47), ("wood and cork", 9.00), ("steel", 8.90),
                        ("steel packaging of hazardous waste", 82.80), ("aluminium", 8.00),
                        ("other materials (ceramic, stoneware, glass)", 8.00)]],
    _r("FR", "packaging", "pro_fee", "Citeo Pro 2027 flat fee, 4 tonnes or less", "producer", "flat_annual", amount=240,
       currency="EUR", payee="Citeo Pro", program_year=2027, effective_from="2027-01-01", effective_to="2027-12-31",
       status="scheduled", conditions="Excluding VAT; for producers placing 4 t or less of professional packaging in 2027.",
       source_label=CITEO_PRO_2027[0], source_url=CITEO_PRO_2027[1]),
    # Twiice 2027, from its calculator, which encodes its "Guide des tarifs d'éco-contributions 2027" (the guide PDF is
    # members-only). Read 2026-12-09; matches its rates page (plastic €264.54/t, flat fee €200).
    *[_r("FR", "packaging", "pro_fee", f"Twiice professional packaging fee, {mat}, per tonne", "producer", "per_tonne",
         amount=rate, currency="EUR", payee="Twiice", program_year=2027, product_scope=mat,
         effective_from="2027-01-01", effective_to="2027-12-31", status="scheduled",
         conditions="Before eco-modulation. Reusable packaging −50%, reused packaging €0; minimum contribution €50.",
         source_label=TWIICE[0], source_url=TWIICE[1])
      for mat, rate in [("plastic", 264.54), ("paper and board", 34.34), ("wood", 7.91), ("steel", 23.84),
                        ("aluminium", 5.90), ("glass, textile, ceramic and other materials", 5.94)]],
    *[_r("FR", "packaging", "pro_fee", f"Twiice professional packaging fee, {what}, per unit", "producer", "per_unit",
         amount=rate, currency="EUR", payee="Twiice", program_year=2027, product_scope=what,
         effective_from="2027-01-01", effective_to="2027-12-31", status="scheduled",
         conditions="Flat per IBC instead of per material weight.", source_label=TWIICE[0], source_url=TWIICE[1])
      for what, rate in [("IBC", 3.00), ("reconditioned IBC with a new inner bag", 1.50)]],
    _r("FR", "packaging", "pro_fee", "Twiice flat fee under 4 tonnes", "producer", "flat_annual", amount=200,
       currency="EUR", payee="Twiice", program_year=2027, effective_from="2027-01-01", effective_to="2027-12-31",
       status="scheduled", conditions="Excluding VAT; for producers placing up to 4 t of packaging a year.",
       source_label=TWIICE[0], source_url=TWIICE[1]),
    _ref("FR", "packaging", "penalty", "Fine for missing producer ID or registration", "producer", "per_violation",
         amount_max=30000, currency="EUR", payee="French state",
         conditions="Up to €30,000, plus up to €20,000 a day.", source_url=CITEO),
    _ref("FR", "packaging", "penalty", "Fine for no reusable dine-in tableware", "retailer_or_outlet",
         "per_violation", amount_max=15000, currency="EUR", payee="French state",
         conditions="Restaurants seating 20 or more at once; up to €15,000 plus €1,500 a day, per site.",
         source_url=CITEO),
]

# ── France · textiles ─────────────────────────────────────────────────────────────────────────────
ROWS += [
    _dd(DD_TEX, "FR", "textiles", "pro_fee", "Refashion durability bonus, per item (credit)", "producer", "per_unit",
        amount=-0.70, currency="EUR", payee="Refashion", program_year=2026,
        conditions="A credit against the eco-contribution, on the first 100,000 pieces."),
    _dd(DD_TEX, "FR", "textiles", "pro_fee", "Ultra-fast-fashion malus, per item", "producer", "per_unit",
        amount_min=0.25, amount_max=12, currency="EUR", program_year=2026, effective_from="2027-01-01",
        status="scheduled", product_scope="ultra-fast-fashion products",
        conditions="L541-10-27; arrêté of 20 Oct 2026 sets T-shirt €2, coat €12. Capped at 50% of the price. "
                   "First invoiced 2027; rises to €2–20 from 2030. Collection route to verify."),
]

# ── Netherlands ───────────────────────────────────────────────────────────────────────────────────
for mat, rate in [("rigid plastic", 1.220), ("flexible plastic", 1.320), ("beverage cartons", 0.920),
                  ("aluminium", 0.340), ("glass", 0.100), ("paper and board", 0.017), ("reusable cups", 0.280)]:
    ROWS.append(_ref("NL", "packaging", "pro_fee", f"Verpact fee, {mat}, per kg", "producer", "per_kg",
                     amount=rate, currency="EUR", payee="Verpact", program_year=2026, product_scope=mat,
                     conditions="Recyclability discounts up to €0.60/kg.", source_url=VERPACT))
ROWS += [
    _ref("NL", "packaging", "pro_fee", "Single-use plastics litter charge (SUP-opslag), per item", "producer",
         "per_unit", amount=0.0021, currency="EUR", payee="Verpact", program_year=2026,
         conditions="€2.10 per 1,000 single-use plastic items, reported from the first unit.", source_url=VERPACT),
    _ref("NL", "packaging", "deposit", "Deposit, bottles up to 1 litre and cans", "consumer", "per_unit",
         amount=0.15, currency="EUR", source_url=VERPACT),
    _ref("NL", "packaging", "deposit", "Deposit, bottles over 1 litre", "consumer", "per_unit", amount=0.25,
         currency="EUR", source_url=VERPACT),
    _dd(DD_TEX, "NL", "textiles", "pro_fee", "STUPV textile fee, per kg", "producer", "per_kg", amount=0.24,
        currency="EUR", payee="Stichting UPV Textiel", program_year=2026,
        conditions="Flat rate, no eco-modulation in practice. Footwear not in scope until the 2028 rewrite."),
]

# ── Spain ─────────────────────────────────────────────────────────────────────────────────────────
for mat, rate in [("film and flexibles", 1.269), ("other rigid plastics", 0.773), ("PET", 0.682), ("HDPE", 0.282),
                  ("paper and board", 0.117), ("beverage cartons", 0.544), ("compostables", 0.205),
                  ("aluminium", 0.040), ("steel", 0.197)]:
    ROWS.append(_ref("ES", "packaging", "pro_fee", f"Ecoembes household fee, {mat}, per kg", "producer", "per_kg",
                     amount=rate, currency="EUR", payee="Ecoembes", program_year=2027, product_scope=mat,
                     effective_from="2027-01-01", status="scheduled",
                     conditions="Plus about €0.011/kg for single-use plastic items. Takeaway packaging is "
                                "household service packaging; the restaurant is the packer.", source_url=ECOEMBES))
ROWS += [
    _ref("ES", "packaging", "product_tax", "Plastic packaging tax, non-recycled plastic, per kg", "producer", "per_kg",
         amount=0.45, currency="EUR", payee="Agencia Tributaria", effective_from="2023-01-01",
         conditions="Ley 7/2022 arts. 67–83 (Title VII, in force Jan 1, 2023). Owed by manufacturers, importers and "
                    "intra-EU buyers, including on film wrapping imported goods; paying Ecoembes does not discharge "
                    "it.", source_url=BOE_7_2022),
    _ref("ES", "packaging", "collected_charge", "Itemized charge for single-use cups and food containers",
         "consumer", "per_unit", currency="EUR",
         conditions="Ley 7/2022 art. 55.2: the charge must be shown separately; amount set by the seller.",
         source_url=BOE_7_2022),
    _ref("ES", "packaging", "penalty", "Fine, serious breach", "producer", "per_violation", amount_max=100000,
         currency="EUR", conditions="Very serious breaches up to €3.5m.", source_url=BOE_7_2022),
]

# Spain: Envalora 2027 tariffs for single-use commercial and industrial packaging (PDF p. 2; its text layer is
# scrambled, so the table was read as rendered, then each figure matched in the text). Metal is one category.
ENVALORA = ("Envalora, Tarifas RAP 2027", "https://envalora.es/wp-content/uploads/2026/10/Envalora-Tarifas-RAP-2027.pdf")
for cat, ind, com in [("paper and cardboard, wood, metal", 15, 40), ("plastic, primary", 30, 160),
                      ("plastic, secondary and tertiary (incl. stretch film)", 6, 160),
                      ("hazardous packaging and non-hazardous aerosols", 210, 280), ("hazardous aerosols", 900, 900),
                      ("glass, textile and other materials", 90, 160), ("pallets", 6, 6), ("IBCs", 15, 15),
                      ("drums of 60 L or more, non-hazardous", 40, 40), ("drums of 60 L or more, hazardous", 120, 120)]:
    for kind, rate in (("industrial", ind), ("commercial", com)):
        ROWS.append(_r("ES", "packaging", "pro_fee", f"Envalora {kind} packaging fee, {cat}, per tonne", "producer",
                       "per_tonne", amount=rate, currency="EUR", payee="Envalora", program_year=2027,
                       product_scope=cat, effective_from="2027-01-01", effective_to="2027-12-31", status="scheduled",
                       conditions="Single-use packaging. Envalora is one of several approved systems for commercial "
                                  "and industrial packaging; each sets its own rates.",
                       source_label=ENVALORA[0], source_url=ENVALORA[1]))

# ── Italy ─────────────────────────────────────────────────────────────────────────────────────────
for scope, rate in [("plastic band A1.1 (best)", 40), ("plastic band C (worst, incl. PVC and carbon black)", 790),
                    ("PP cups, band B2.1", 611), ("PET cups, band B1.2", 228), ("PE film, band A2", 258),
                    ("glass", 40), ("steel", 5), ("aluminium", 12)]:
    ROWS.append(_ref("IT", "packaging", "pro_fee", f"CONAI environmental contribution, {scope}, per tonne",
                     "producer", "per_tonne", amount=rate, currency="EUR", payee="CONAI", program_year=2026,
                     product_scope=scope, effective_from="2026-01-01",
                     **({"effective_to": "2026-09-30", "status": "expired"} if "band" in scope else {}),
                     conditions="Paid at first transfer: built into the supplier's invoice when bought in Italy; "
                                "importers declare it."
                                + (" Replaced on Oct 1, 2026." if "band" in scope else ""),
                     source_label=CONAI_GUIDE, source_url=CONAI))
# Plastic bands from Oct 1, 2026 (CONAI board, May 25, 2026). CONAI's band-list page still shows the July 2025
# values, so the source is the press release; conai.org refuses scripted reads, so these came from the founder's
# retrieval on 2026-12-09 and match BDO's June 2026 table.
CONAI_PR = ("CONAI press release, new plastic contribution values (May 25, 2026)",
            "https://www.conai.org/news-e-press/imballaggi-in-plastica-definiti-i-nuovi-valori-del-contributo-ambientale-conai/")
for band, rate in [("A1.1", 51), ("A1.2", 92), ("A2", 264), ("B1.1", 260), ("B1.2", 304), ("B2.1", 639),
                   ("B2.2", 856), ("B2.3", 917), ("C", 922)]:
    ROWS.append(_r("IT", "packaging", "pro_fee", f"CONAI environmental contribution, plastic band {band}, per tonne",
                   "producer", "per_tonne", amount=rate, currency="EUR", payee="CONAI", program_year=2026,
                   product_scope=f"plastic band {band}", effective_from="2026-10-01",
                   conditions="Band A covers commercial and industrial packaging with established sorting and "
                              "recycling; the band lists say which formats fall where (the CONAI guide's example "
                              "prices shrink film at A2). Simplified import rates from Oct 2026: €131/t per tara, "
                              "0.25% (food) or 0.11% (non-food) of value.",
                   source_label=CONAI_PR[0], source_url=CONAI_PR[1]))
ROWS += [
    # Wood and the pallet rules, Guida CONAI 2026 p. 3 (rate) and the wood-pallet section (Circolare CONAI
    # 10.12.2012 as extended): used pallets put back on the market pay on 60% of their weight; pallets built to a
    # coded specification and used in controlled circuits (EPAL-type pools), new or reused, pay on 10%.
    _ref("IT", "packaging", "pro_fee", "CONAI environmental contribution, wood, per tonne", "producer", "per_tonne",
         amount=10, currency="EUR", payee="CONAI", program_year=2026, product_scope="wood (pallets, crates, cases)",
         effective_from="2026-01-01", conditions="€9/t until Dec 31, 2025.", source_label=CONAI_GUIDE,
         source_url=CONAI),
    _ref("IT", "packaging", "pro_fee", "CONAI contribution, used wood pallets put back on the market, per tonne of pallet",
         "producer", "per_tonne", amount=6, currency="EUR", payee="CONAI", program_year=2026,
         product_scope="used or repaired wood pallets", effective_from="2026-01-01",
         conditions="The €10/t wood rate applied to 60% of the pallet's weight.", source_label=CONAI_GUIDE_PALLETS,
         source_url=CONAI),
    _ref("IT", "packaging", "pro_fee", "CONAI contribution, pooled wood pallets in controlled circuits, per tonne of pallet",
         "producer", "per_tonne", amount=1, currency="EUR", payee="CONAI", program_year=2026,
         product_scope="wood pallets built to a coded specification, used in controlled circuits",
         effective_from="2026-01-01",
         conditions="The €10/t wood rate applied to 10% of the pallet's weight, new or reused (since Jan 1, 2022).",
         source_label=CONAI_GUIDE_PALLETS, source_url=CONAI),
    _ref("IT", "packaging", "pro_fee", "CONAI environmental contribution, paper, per tonne", "producer", "per_tonne",
         amount_min=45, amount_max=285, currency="EUR", payee="CONAI", program_year=2026, product_scope="paper",
         source_url=CONAI),
    _ref("IT", "packaging", "pro_fee", "CONAI environmental contribution, bioplastic, per tonne", "producer",
         "per_tonne", amount=130, currency="EUR", payee="CONAI", program_year=2026, product_scope="bioplastic",
         effective_to="2026-06-30", status="expired", source_url=CONAI),
    _ref("IT", "packaging", "pro_fee", "CONAI environmental contribution, bioplastic, per tonne", "producer",
         "per_tonne", amount=246, currency="EUR", payee="CONAI", program_year=2026, product_scope="bioplastic",
         effective_from="2026-07-01", source_url=CONAI),
    _ref("IT", "packaging", "product_tax", "Plastic tax (MACSI), per kg", "producer", "per_kg", amount=0.45,
         currency="EUR", effective_from="2027-01-01", status="deferred",
         conditions="Not in force; deferred to 1 Jan 2027 (the 8th postponement).", source_url=CONAI),
]

# ── Ireland ───────────────────────────────────────────────────────────────────────────────────────
for scope, rate in [("non-recycled plastic", 620.22), ("recycled plastic", 169.70),
                    ("non-recycled composite", 620.22), ("paper and board", 45.60), ("glass", 23.14),
                    ("steel", 68.76)]:
    ROWS.append(_ref("IE", "packaging", "pro_fee", f"Repak fee, {scope}, per tonne", "producer", "per_tonne",
                     amount=rate, currency="EUR", payee="Repak", program_year=2026, product_scope=scope,
                     conditions="Regular Member rates; a QSR with branded packaging pays on full weight. "
                                "On-site consumption counts toward the 10 t threshold.", source_url=REPAK))
ROWS.append(_ref("IE", "packaging", "collected_charge", "Disposable cup charge (latte levy), per cup", "consumer",
                 "per_unit", amount=0.20, currency="EUR", status="deferred",
                 conditions="Legislated in 2022 but not commenced.", source_url=REPAK))

# ── Germany ───────────────────────────────────────────────────────────────────────────────────────
ROWS += [
    _ref("DE", "packaging", "registration_admin", "LUCID producer registration", "producer", "flat_annual",
         amount=0, currency="EUR", payee="Zentrale Stelle Verpackungsregister",
         conditions="Mandatory and free.", source_url=LUCID),
    _ref("DE", "packaging", "pro_fee", "Dual-system licence fee, per kg by material", "producer", "per_kg",
         currency="EUR", payee="Dual system (e.g. Der Grüne Punkt, Interzero, Landbell)",
         conditions="Private contract; prices are not published. Own-brand service packaging makes the chain "
                    "the producer from 12 Aug 2026; supplier pre-licences run to 31 Dec 2026.", source_url=LUCID),
]
for scope, rate in [("single-use beverage cups", 1.236), ("light carrier bags", 3.801),
                    ("single-use food containers", 0.177), ("bags and film packaging", 0.876),
                    ("non-deposit beverage containers", 0.181)]:
    ROWS.append(_ref("DE", "packaging", "government_epr_fee", f"Single-use plastics fund levy, {scope}, per kg",
                     "producer", "per_kg", amount=rate, currency="EUR", payee="Umweltbundesamt (DIVID)",
                     product_scope=scope,
                     conditions="EWKFondsG; register in DIVID and report by 15 May. Rates unchanged since 2023.",
                     source_url=EWKFONDS))
ROWS += [
    _dd(DD_DE, "DE-BW-TUEBINGEN", "packaging", "municipal_tax", "Tübingen packaging tax, per cup or dish",
        "retailer_or_outlet", "per_unit", amount=0.50, currency="EUR", payee="City of Tübingen",
        effective_from="2022-01-01",
        conditions="Takeaway outlets in the city; €0.20 per cutlery set or straw."),
    _dd(DD_DE, "DE-BW-FREIBURG", "packaging", "municipal_tax", "Freiburg packaging tax, per cup or dish",
        "retailer_or_outlet", "per_unit", amount=0.50, currency="EUR", payee="City of Freiburg",
        effective_from="2026-01-01",
        conditions="Charged per component, uncapped. In force since 1 Jan 2026 for cups, food containers (€0.50) "
                   "and cutlery (€0.20). The council voted on 20 Oct 2026 to limit it to single-use drink and "
                   "ice-cream cups from 2027."),
    _r("DE-BW-KONSTANZ", "packaging", "municipal_tax", "Konstanz packaging tax, per cup or dish", "retailer_or_outlet",
       "per_unit", amount=0.50, currency="EUR", payee="City of Konstanz", effective_from="2025-01-01",
       conditions="Net, per single-use cup, plate, bowl or box sold for immediate consumption; €0.20 per "
                  "cutlery set or straw.",
       source_label="Konstanz Verpackungssteuersatzung (from 1 Jan 2025)",
       source_url="https://www.konstanz.de/leben+in+konstanz/umwelt/verpackungssteuer"),
    _r("DE-BB-POTSDAM", "packaging", "municipal_tax", "Potsdam packaging tax, per cup or dish", "retailer_or_outlet",
       "per_unit", amount=0.50, currency="EUR", payee="City of Potsdam", effective_from="2026-10-01",
       conditions="Owed by end sellers of food and drink, per single-use cup, can, bottle, dish or food "
                  "container; €0.20 per cutlery set. Filed quarterly.",
       source_label="Potsdam Verpackungssteuer (city information page)",
       source_url="http://www.potsdam.de/de/wichtige-informationen-zur-verpackungssteuer"),
    _ref("DE", "packaging", "deposit", "Single-use deposit (Pfand), per container", "consumer", "per_unit",
         amount=0.25, currency="EUR", conditions="At least €0.25."),
    _dd(DD_DE, "DE", "packaging", "penalty", "Fine for no registration or no system participation", "producer",
        "per_violation", amount_max=200000, currency="EUR",
        conditions="Up to €100,000 without registration, €200,000 without system participation (§66(3) "
                   "VerpackDG). PPWR breaches fineable from 12 Feb 2027."),
]

# ── Poland ────────────────────────────────────────────────────────────────────────────────────────
ROWS += [
    _dd(DD_PL, "PL", "packaging", "collected_charge", "Single-use plastic cup charge, per cup", "consumer",
        "per_unit", amount=0.20, currency="PLN", payee="Voivodeship marshal", effective_from="2024-01-01",
        conditions="Plus VAT. Any plastic content, including lined paper and PLA. The seller remits it by 15 "
                   "March; not a deposit."),
    _dd(DD_PL, "PL", "packaging", "collected_charge", "Single-use plastic food container charge, per container",
        "consumer", "per_unit", amount=0.25, currency="PLN", payee="Voivodeship marshal",
        effective_from="2024-01-01", conditions="Plus VAT. Remitted by the seller by 15 March."),
    _dd(DD_PL, "PL", "packaging", "government_epr_fee", "Single-use plastics clean-up fee, per kg", "producer",
        "per_kg", amount=0.10, currency="PLN", payee="Voivodeship marshal", effective_from="2024-01-01",
        product_scope="single-use plastic drink cups incl. lids, food containers, wrappers, beverage containers, light bags",
        conditions="Dz.U. 2023/2686 § 1 ust. 1 pkt 1 lit. d (cups); paid by the first business to place "
                   "it on the market, not the restaurant."),
    _dd(DD_PL, "PL", "packaging", "shortfall_levy", "Product fee on missed recycling target, plastic, per kg",
        "producer", "per_kg", amount=2.70, currency="PLN", conditions="Dz.U. 2023/2683; owed only on the shortfall."),
    *[_r("PL", "packaging", "shortfall_levy", f"Product fee on missed recycling target, {mat}, per kg", "producer",
         "per_kg", amount=rate, currency="PLN", effective_from="2024-01-01", product_scope=mat,
         conditions="Owed only on a shortfall: mass × (target % − achieved %) × rate. Applies to unit, collective "
                    "and transport packaging.",
         source_label="Regulation on packaging product-fee rates (Dec 9, 2023), consolidated Dz.U. 2025 poz. 988, "
                      "annex table 2", source_url="https://api.sejm.gov.pl/eli/acts/DU/2025/988/text.pdf")
      for mat, rate in [("ferrous metal (steel)", 0.80), ("wood", 0.30)]],
    _dd(DD_PL, "PL", "packaging", "shortfall_levy", "Deposit-system shortfall fee, per kg", "producer", "per_kg",
        amount=1, currency="PLN", effective_to="2026-12-31", status="in_force"),
    _dd(DD_PL, "PL", "packaging", "shortfall_levy", "Deposit-system shortfall fee, per kg", "producer", "per_kg",
        amount=5, currency="PLN", effective_from="2027-01-01", status="scheduled",
        conditions="Three times this outside a deposit scheme."),
    _dd(DD_PL, "PL", "packaging", "penalty", "Fine for breaching single-use plastic rules", "retailer_or_outlet",
        "per_violation", amount_min=500, amount_max=20000, currency="PLN", confidence="unverified",
        conditions="From a summary of art. 40b; not checked against the text."),
]

# ── Bulgaria ──────────────────────────────────────────────────────────────────────────────────────
# Ordinance on reducing the impact of certain plastic products (Decree 354/2021), read in the prod text
# 2026-12-04: art. 5 makes outlets charge the end customer for single-use plastic cups (Annex 1 Part A
# pt 1, "cups for beverages, their covers and lids") and food containers (pt 2), shown separately on the
# receipt; §5 sets the minimum per item by year. The law states BGN; Bulgaria adopted the euro on
# 1 Jan 2026, so the conditions give the euro value at the fixed rate.
BG_SUP = "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC207012/"
for label, bgn, start, end, status in [
        ("Single-use plastic cup charge, minimum per cup", 0.20, "2026-01-01", "2026-12-31", "in_force"),
        ("Single-use plastic cup charge, minimum per cup", 0.25, "2027-01-01", None, "scheduled"),
        ("Single-use plastic food container charge, minimum per container", 0.35, "2026-01-01", "2026-12-31", "in_force"),
        ("Single-use plastic food container charge, minimum per container", 0.40, "2027-01-01", None, "scheduled")]:
    ROWS.append(_r("BG", "packaging", "collected_charge", label, "consumer", "per_unit", amount=bgn, currency="BGN",
                   effective_from=start, effective_to=end, status=status,
                   conditions=f"Statutory minimum (about €{bgn / 1.95583:.2f} at the euro conversion rate): the outlet "
                              "must charge at least this per item and show it separately on the receipt. The "
                              "minimum has risen every year since 2023.",
                   source_label="Ordinance on reducing the impact of certain plastic products (Decree 354/2021), "
                                "art. 5 and §5",
                   source_url=BG_SUP))

# Latvia: natural resources tax on single-use plastic-containing cups and lids, from 1 Jan 2024. The seller
# in catering or retail pays it (art. 3(1)(3)), and the usual exemption for joining a recovery scheme
# doesn't apply to these cups (art. 8(1¹)), so unlike the packaging rows above it is always owed. Charged
# per kg of each material in the cup at the Annex 7 point 2 rates (art. 24(1)). Read on likumi.lv,
# version of 15 Jul 2026.
LV_NRT = "https://likumi.lv/ta/id/124707-dabas-resursu-nodokla-likums"
for mat, eur_kg in [("plastic", 1.25), ("composite cardboard", 1.25), ("polystyrene", 2.2),
                    ("foam polymers", 24.4), ("expanded polystyrene", 44.0), ("bioplastic", 0.24),
                    ("paper and wood", 0.24)]:
    ROWS.append(_r("LV", "packaging", "product_tax", f"Natural resources tax on single-use cups and lids, {mat}, per kg",
                   "retailer_or_outlet", "per_kg", amount=eur_kg, currency="EUR", payee="State Revenue Service",
                   product_scope=f"single-use plastic-containing cups and lids ({mat})", effective_from="2024-01-01",
                   conditions="Owed by the outlet that sells the cups, per kg of each material in the cup and lid. "
                              "Joining a recovery scheme does not exempt these cups, unlike other packaging.",
                   source_label="Natural Resources Tax Law, arts. 3(1)(3), 8(1¹), 24(1) and Annex 7 point 2",
                   source_url=LV_NRT))

# ── Japan, Brazil, India ──────────────────────────────────────────────────────────────────────────
ROWS += [
    # Labels made distinct per fiscal year by the bags deep dive (fix batch 2026-12-10-bags2): the two plastic rows
    # used to share one label, so a label-matched source fix could not tell them apart.
    _dd(DD_JP, "JP", "packaging", "pro_fee",
        "JCPRA FY2026 recycling commission fee, plastic containers and packaging (incl. retailer carry bags)",
        "producer", "per_kg", amount=71, currency="JPY", payee="Japan Containers and Packaging Recycling Association (JCPRA)",
        program_year=2026, effective_from="2026-04-01", effective_to="2027-03-31",
        product_scope="plastic specified containers and packaging, including plastic carry bags handed out by retailers",
        conditions="Excl. tax. Paid by specified container/packaging users and makers, including retailers that use bags "
                   "for goods they sell; small businesses below the sales threshold exempt (Act Art. 2(11), 2(13)); "
                   "fee = volume x coefficient x unit price. Source locator: table 1, プラスチック製容器包装, 令和8年度 column.",
        source_label="JCPRA 令和9年度再商品化実施委託単価 (FY2026 reference column)", source_url=_JCPRA[1]),
    _dd(DD_JP, "JP", "packaging", "pro_fee",
        "JCPRA FY2027 recycling commission fee, plastic containers and packaging (incl. retailer carry bags)",
        "producer", "per_kg", amount=74, currency="JPY", payee="Japan Containers and Packaging Recycling Association (JCPRA)",
        program_year=2027, status="scheduled", effective_from="2027-04-01", effective_to="2028-03-31",
        product_scope="plastic specified containers and packaging, including plastic carry bags handed out by retailers",
        conditions="Excl. tax; retailers using bags for goods they sell are obligated users unless below the small-business "
                   "threshold (Act Art. 2(11), 2(13)). Source locator: table 1, プラスチック製容器包装, 令和9年度 column.",
        source_label="JCPRA 令和9年度再商品化実施委託単価", source_url=_JCPRA[1]),
    _dd(DD_JP, "JP", "packaging", "pro_fee",
        "JCPRA FY2027 recycling commission fee, paper containers and packaging (incl. retailer paper bags)",
        "producer", "per_kg", amount=27, currency="JPY", payee="Japan Containers and Packaging Recycling Association (JCPRA)",
        program_year=2027, status="scheduled", effective_from="2027-04-01", effective_to="2028-03-31",
        product_scope="paper specified containers and packaging, including paper carry bags handed out by retailers",
        conditions="Excl. tax. Source locator: table 1, 紙製容器包装, 令和9年度 column.",
        source_label="JCPRA 令和9年度再商品化実施委託単価", source_url=_JCPRA[1]),
]
for mat, rate in [("plastic", 88.59), ("glass", 92.01), ("metal", 64.90), ("paper", 8.87)]:
    ROWS.append(_dd(DD_BR, "BR", "packaging", "pro_fee", f"Recycling certificate, {mat}, per tonne", "producer",
                    "per_tonne", amount=rate, currency="BRL", program_year=2025, confidence="web_checked",
                    product_scope=mat,
                    conditions="Market price, not a tariff (eureciclo list, Oct 2025); no 2026 plastic quote found."))
for scope, rate in [("rigid plastic", 870), ("flexible plastic", 1500)]:
    ROWS.append(_dd(DD_IN, "IN", "packaging", "pro_fee", f"EPR certificate, {scope}, per tonne", "producer",
                    "per_tonne", amount=rate, currency="INR", confidence="web_checked", product_scope=scope,
                    conditions="Approximate market price, trading at the floor (30% of the environmental-"
                               "compensation rate)."))


# ── Added 2026-12-03 (program-status research pass) ──────────────────────────────────────────────────
PACKUK = "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
GEKAP = "https://webdosya.csb.gov.tr/v2/cygm/2025/12/TBL-33123gekap-20261-2-20251230105416.pdf"
LANDBELL_CA = "https://www.americancirculartextiles.com/sb-707-implementation-tracker"
CA_SB1215 = "https://calrecycle.ca.gov/electronics/embeddedbatteries/"

# UK: PackUK's confirmed 2026/27 disposal fees (published 25 Nov 2026). Amber is the base rate; red is
# 1.2x amber; green plastic is shown where reported. Further materials to add from the GOV.UK table.
for mat, rate in [("plastic", 505), ("paper and card", 215), ("glass", 207), ("wood", 581)]:
    ROWS.append(_r("UK", "packaging", "government_epr_fee", f"PackUK disposal fee, {mat} (amber), per tonne", "producer",
                   "per_tonne", amount=rate, currency="GBP", payee="PackUK", program_year=2026,
                   effective_from="2026-04-01", effective_to="2027-03-31", confidence="web_checked",
                   conditions="2026/27 confirmed fee at the amber (base) rating; red-rated packaging pays 1.2x, "
                              "green less. Large producers only.",
                   source_label="PackUK confirmed fees 2026 to 2027 (GOV.UK, 25 Nov 2026)", source_url=PACKUK))
ROWS.append(_r("UK", "packaging", "government_epr_fee", "PackUK disposal fee, plastic (green), per tonne", "producer",
               "per_tonne", amount=467, currency="GBP", payee="PackUK", program_year=2026,
               effective_from="2026-04-01", effective_to="2027-03-31", confidence="web_checked",
               conditions="2026/27 confirmed fee for green-rated plastic.",
               source_label="PackUK confirmed fees 2026 to 2027 (GOV.UK, 25 Nov 2026)", source_url=PACKUK))
# Plastic Packaging Tax: the 2026/27 rate (HMRC page, updated Feb 12, 2026) and the announced 2027/28 rate (Budget
# 2026 annex A), both read 2026-12-09.
ROWS.append(_r("UK", "packaging", "product_tax", "Plastic packaging tax, per tonne", "producer", "per_tonne",
               amount=228.82, currency="GBP", payee="HMRC", program_year=2026, effective_from="2026-04-01",
               effective_to="2027-03-31",
               conditions="On plastic packaging components with under 30% recycled plastic, made in or imported into "
                          "the UK; 10 t registration threshold. Transport packaging (pallet wrap, straps, reusable "
                          "pallets) on imported goods is exempt; IBCs are not.",
               source_label="HMRC, Plastic Packaging Tax: steps to take",
               source_url="https://www.gov.uk/guidance/check-if-you-need-to-register-for-plastic-packaging-tax"))
ROWS.append(_r("UK", "packaging", "product_tax", "Plastic packaging tax, per tonne", "producer", "per_tonne",
               amount=236.56, currency="GBP", payee="HMRC", program_year=2027, effective_from="2027-04-01",
               effective_to="2028-03-31", status="proposed",
               conditions="Announced in Budget 2026; legislated in Finance Bill 2026-27. From the same date "
                          "pre-consumer plastic no longer counts toward the 30% threshold, and mass balance starts for "
                          "chemically recycled plastic.",
               source_label="GOV.UK, Budget 2026 OOTLAR, Annex A: rates and allowances",
               source_url="https://www.gov.uk/government/publications/budget-2026-overview-of-tax-legislation-and-rates-ootlar/annex-a-rates-and-allowances"))

# Türkiye: recovery contribution fee (GEKAP), 2026 amounts, Official Gazette 30 Dec 2025 (Tebliğ 2026/1).
for label, basis, rate in [("plastic packaging (not bags), per kg", "per_kg", 7.00),
                           ("metal packaging, per kg", "per_kg", 8.00),
                           ("composite packaging, per kg", "per_kg", 8.00),
                           ("paper and board packaging, per kg", "per_kg", 3.30),
                           ("glass packaging, per kg", "per_kg", 3.30),
                           ("plastic carrier bag, per item", "per_unit", 1.07)]:
    ROWS.append(_r("TR", "packaging", "government_epr_fee", f"Recovery contribution fee (GEKAP), {label}",
                   # The bag fee is collected at the point of sale, not from the producer (bags deep dive).
                   "retailer_or_outlet" if basis == "per_unit" else "producer", basis, amount=rate, currency="TRY",
                   payee="Ministry of Environment (GEKAP)",
                   program_year=2026, effective_from="2026-01-01", effective_to="2026-12-31",
                   confidence="web_checked",
                   # Corrected 2026-12-09 (transit/cups coverage sweep): scheme membership does NOT waive GEKAP.
                   conditions="Owed by those placing packaging on the market and importers; carrier bags are "
                              "charged at the till. Joining an authorised packaging scheme does not waive it (GEKAP "
                              "Regulation Art. 5(9)). Not owed on exports, on primary packaging of products that "
                              "themselves pay GEKAP (Art. 5(12)), or on packaging in a Ministry-approved deposit scheme.",
                   source_label="GEKAP Tebliğ 2026/1, Resmî Gazete 33123 (30 Dec 2025)", source_url=GEKAP))

# Carryout bag charges from the bags deep dive (8 Dec 2026), each with the law or regulator page it cites.
# Collected from the customer at the till; who keeps the money is in `payee`.
_BAG = "carryout bags"
ROWS += [
    _r("PL", "packaging", "collected_charge", "Plastic carrier bag recycling fee, per bag", "consumer", "per_unit",
       amount=0.20, currency="PLN", payee="State budget (remitted by the retailer)", effective_from="2018-01-01",
       product_scope=_BAG, origin="deep_dive",
       conditions="Plastic bags of any thickness except very light bags under 15 µm needed for hygiene or loose food. "
                  "The act caps the fee at PLN 1.",
       source_label="Regulation on the recycling fee rate (Dz.U. 2019 poz. 1639)",
       source_url="https://api.sejm.gov.pl/eli/acts/DU/2019/1639"),
    _r("UK-ENG", "packaging", "collected_charge", "Single-use carrier bag charge (England), minimum per bag",
       "consumer", "per_unit", amount=0.10, currency="GBP", payee="Seller (keeps it and reports the proceeds)",
       effective_from="2021-05-21", product_scope=_BAG, origin="deep_dive",
       conditions="Plastic bags with handles, 70 µm or thinner, from any seller. Bags holding only unwrapped food "
                  "are exempt.",
       source_label="Single Use Carrier Bags Charges (England) Order 2015 (SI 2015/776), as amended",
       source_url="https://www.legislation.gov.uk/uksi/2015/776"),
    _r("UK-SCT", "packaging", "collected_charge", "Single-use carrier bag charge (Scotland), minimum per bag",
       "consumer", "per_unit", amount=0.10, currency="GBP", payee="Seller", effective_from="2021-04-01",
       product_scope=_BAG, origin="deep_dive",
       conditions="Plastic, paper and plant-based single-use bags. Bags for unpackaged food are exempt.",
       source_label="Single Use Carrier Bags Charge (Scotland) Regulations 2014 (SSI 2014/161), as amended",
       source_url="https://www.legislation.gov.uk/ssi/2014/161"),
    _r("UK-WLS", "packaging", "collected_charge", "Single-use carrier bag charge (Wales), minimum per bag",
       "consumer", "per_unit", amount=0.05, currency="GBP", payee="Seller", effective_from="2011-10-01",
       product_scope=_BAG, origin="deep_dive",
       conditions="Plastic, paper and plant-based single-use bags. Bags for unpackaged food are exempt.",
       source_label="Single Use Carrier Bags Charge (Wales) Regulations 2010 (WSI 2010/2880)",
       source_url="https://www.legislation.gov.uk/wsi/2010/2880"),
    _r("UK-NIR", "packaging", "collected_charge", "Carrier bag levy (Northern Ireland), per bag", "consumer",
       "per_unit", amount=0.25, currency="GBP", payee="DAERA (levy paid to the state)", effective_from="2022-04-01",
       product_scope=_BAG, origin="deep_dive",
       conditions="Bags of any material priced £5 or less. Bags for hot food eaten off the premises are exempt.",
       source_label="Carrier Bags (Amendment) Regulations (Northern Ireland) 2022 (NISR 2022/33)",
       source_url="https://www.legislation.gov.uk/nisr/2022/33"),
    _r("IE", "packaging", "collected_charge", "Plastic bag environmental levy, per bag", "consumer", "per_unit",
       amount=0.22, currency="EUR", payee="Revenue (levy paid to the state)", effective_from="2007-07-01",
       product_scope=_BAG, origin="deep_dive",
       conditions="Plastic carrier bags supplied at the point of sale; the retailer collects and remits it.",
       source_label="Revenue: plastic bag environmental levy",
       source_url="https://revenue.ie/en/companies-and-charities/plastic-bag-environmental-levy/index.aspx"),
    _r("PT", "packaging", "collected_charge", "Light plastic bag contribution, per bag", "consumer", "per_unit",
       amount=0.08, currency="EUR", payee="State (passed on and itemised)", effective_from="2015-02-15",
       product_scope=_BAG, origin="deep_dive",
       conditions="Light plastic bags of 50 µm or less. Bags in contact with food are exempt.",
       source_label="Lei 82-D/2014 (green tax reform)",
       source_url="https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/Lei_82D_2014.pdf"),
    _r("PT", "packaging", "collected_charge", "Very light plastic bag contribution, per bag", "consumer", "per_unit",
       amount=0.04, currency="EUR", payee="State (passed on and itemised)", product_scope=_BAG, origin="deep_dive",
       confidence="web_checked",
       conditions="Very light bags under 15 µm. Start date not confirmed in the law text.",
       source_label="Lei 82-D/2014 (green tax reform), as amended",
       source_url="https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/Lei_82D_2014.pdf"),
    _r("GR", "packaging", "collected_charge", "Plastic carrier bag environmental levy, per bag", "consumer",
       "per_unit", amount=0.07, currency="EUR", payee="Tax authority (levy paid to the state)",
       effective_from="2019-01-01", product_scope=_BAG, origin="deep_dive",
       conditions="Plus VAT. All plastic bags except certified compostable ones.",
       source_label="Law 4496/2017, art. 6",
       source_url="https://www.lawspot.gr/nomothesia/n-4496-2017/arthro-6-nomos-4496-2017/"),
    _r("US-DC", "packaging", "collected_charge", "Disposable carryout bag fee, per bag", "consumer", "per_unit",
       amount=0.05, currency="USD", payee="Business keeps 1¢; the rest goes to the Anacostia River fund",
       effective_from="2010-01-01", product_scope=_BAG, origin="deep_dive",
       conditions="Paper and plastic carryout bags from businesses selling food or alcohol. Restaurant paper "
                  "takeout bags are excluded.",
       source_label="D.C. Code § 8-102.02 (Anacostia River Clean Up and Protection Act of 2009)",
       source_url="https://code.dccouncil.gov/us/dc/council/code/sections/8-102.02"),
]

# Circular Action Alliance 2027 schedules (published 1 Oct 2026) for bag materials, checked against the PDFs on
# 2026-12-08 (bags deep dive). Cents per pound, stored per tonne (x 22.0462). Oregon's are net of its reserve
# drawdown; the 2026 rates sit behind the CAA producer portal.
_CAA_OR27 = ("Circular Action Alliance, Oregon 2027 fee schedule",
             "https://static1.squarespace.com/static/64260ed078c36925b1cf3385/t/6af2364b347c165b292ce9cb/1794258507506/OR-2027FeeSchedule_1126.pdf")
_CAA_CO27 = ("Circular Action Alliance, Colorado 2027 producer dues schedule",
             "https://static1.squarespace.com/static/64260ed078c36925b1cf3385/t/6af2362fa2d26372d9f732e8/1794258479328/CO-2027DuesSchedule_1126.pdf")
for _jur, _src, _items in [
        ("US-OR", _CAA_OR27, [("kraft paper", 2, "base 7¢ less a 5¢ reserve drawdown"),
                              ("HDPE/LDPE flexible and film", 12, "base 29¢ less a 17¢ reserve drawdown"),
                              ("PP flexible and film", 56, "base 97¢ less a 41¢ reserve drawdown"),
                              ("PLA/PHA/PHB flexible and film", 56, "base 97¢ less a 41¢ reserve drawdown"),
                              ("plastic laminates and other flexible plastic", 56, "base 97¢ less a 41¢ reserve drawdown"),
                              # Transit packaging (transit deep dive, 2026-12-09). Oregon exempts rigid pallets and
                              # pallet wrap added by a non-producer (ORS 459A.863(6)(b)(D), (H)).
                              ("HDPE/LDPE pallet wrap, non-consumer", 12, "base 20¢ less an 8¢ reserve drawdown"),
                              ("wood and other organic materials", 48, "base 71¢ less a 23¢ reserve drawdown"),
                              ("steel containers", 4, "base 9¢ less a 5¢ reserve drawdown"),
                              ("steel, other forms", 34, "base 51¢ less a 17¢ reserve drawdown"),
                              ("HDPE pails and buckets", 10, "base 15¢ less a 5¢ reserve drawdown")]),
        ("US-CO", _CAA_CO27, [("kraft paper", 9, None), ("HDPE/LDPE flexible and film", 62, None),
                              ("PP flexible and film", 69, "includes a 4¢ adjustment"),
                              ("compostable flexible plastic (ASTM D6400)", 27, "includes a 17¢ adjustment"),
                              ("plastic laminates and other flexible plastic", 78, "includes a 4¢ adjustment")])]:
    for _mat, _cents, _cond in _items:
        ROWS.append(_r(_jur, "packaging", "pro_fee", f"Circular Action Alliance 2027 fee, {_mat}, per tonne", "producer",
                       "per_tonne", amount=round(_cents * 22.0462, 2), currency="USD", payee="Circular Action Alliance",
                       program_year=2027, effective_from="2027-01-01", effective_to="2027-12-31", status="scheduled",
                       conditions=f"{_cents}¢ per lb" + (f"; {_cond}." if _cond else "."),
                       source_label=_src[0], source_url=_src[1]))

# California SB 707 (textiles): Landbell USA's first-cycle flat fee.
ROWS.append(_r("US-CA", "textiles", "pro_fee", "Landbell USA first-cycle fee", "producer", "flat_annual",
               amount=1000, currency="USD", payee="Landbell USA", program_year=2026,
               effective_from="2026-07-01", effective_to="2027-06-30", confidence="web_checked",
               conditions="Flat fee for July 2026 to June 2027, funding the needs assessment; per-item fees "
                          "come only after CalRecycle approves the plan. Producers under $1M worldwide revenue "
                          "reported exempt.",
               source_label="SB 707 implementation tracker (American Circular Textiles)", source_url=LANDBELL_CA))

# California SB 1215: fee on products with embedded batteries, collected at retail since 1 Jan 2026.
ROWS.append(_r("US-CA", "batteries", "collected_charge", "Battery-embedded product fee, % of price", "consumer",
               "percent_value", amount=1.5, currency="USD", payee="CDTFA (CalRecycle program)",
               effective_from="2026-01-01", confidence="web_checked",
               conditions="1.5% of the retail price, capped at $15 per product; retailers collect and remit.",
               source_label="CalRecycle SB 1215 covered battery-embedded products", source_url=CA_SB1215))

# Chile: ReSimple "Tarifario 2026" (published Oct 2025), household (domiciliario) packaging, non-hazardous,
# without grease, UF per tonne (currency CLF = Unidad de Fomento). Read at the primary page 2026-12-03.
RESIMPLE = "https://resimple.cl/empresas/tarifas/"
for label, rate in [("aluminium cans", 1.98), ("tinplate steel", 3.02), ("PET bottles", 2.99),
                    ("other PET packaging", 4.06), ("flexible PE/PP", 2.95), ("rigid PE/PP", 4.18),
                    ("PS and EPS", 5.09), ("PVC and other plastics", 5.09), ("paper and cardboard", 2.92),
                    ("beverage cartons", 4.24), ("glass", 0.75), ("compostable plastic", 5.09)]:
    ROWS.append(_r("CL", "packaging", "pro_fee", f"ReSimple household fee, {label}, per tonne", "producer",
                   "per_tonne", amount=rate, currency="CLF", payee="ReSimple", program_year=2026,
                   effective_from="2026-01-01", effective_to="2026-12-31",
                   conditions="Household packaging, non-hazardous, clean; greasy plastics UF 5.09/t, packaging of "
                              "hazardous products UF 6.11/t. Non-household packaging pays far less (PET UF 0.21/t).",
                   source_label="ReSimple Tarifario 2026 (published Oct 2025)", source_url=RESIMPLE))

# France: Refashion 2026 eco-contribution, per piece, excl. VAT (official barème, Nov 2025, read at the
# primary PDF 2026-12-03). Adult women's and men's rates; children's rates are lower.
REFASHION = "https://media-pro.refashion.fr/2025/11/refashion_baremes_eco-contribution_2026_vdef.pdf"
for item, code, women, men in [("T-shirt", "V-11", 0.0323, 0.0396), ("shirt", "V-12", 0.0323, 0.0481),
                               ("sweater", "V-13", 0.0614, 0.0844), ("jeans", "V-16", 0.0831, 0.1098),
                               ("trousers (not jeans)", "V-17", 0.0662, 0.0844), ("coat", "V-25", 0.1582, 0.1666),
                               ("trainers (pair)", "C-04", 0.1134, 0.1243)]:
    for who, rate in [("women's", women), ("men's", men)]:
        ROWS.append(_r("FR", "textiles", "pro_fee", f"Refashion eco-contribution, {who} {item}, per item", "producer",
                       "per_unit", amount=rate, currency="EUR", payee="Refashion", program_year=2026,
                       effective_from="2026-01-01", effective_to="2026-12-31", product_scope=f"{who} {item} ({code})",
                       conditions="Before eco-modulation (durability bonus, coming malus). Under 5,000 pieces a "
                                  "year, a flat €0.5799 per clothing piece or €0.6414 per pair of shoes may apply.",
                       source_label="Refashion barèmes éco-contribution 2026 (Nov 2025)", source_url=REFASHION))

# Spain: Ecoembes household Punto Verde 2026, EUR/kg, as transcribed by eprrates.com from Ecoembes's
# Precios 2026 sheet (approved 24 Jun 2025); the primary site blocks automated reads.
ECOEMBES_2026 = "https://eprrates.com/spain/2026/"
for label, rate in [("PET other bottles", 0.26), ("PET single-use beverage bottles", 0.271),
                    ("PET trays and other rigid", 0.659), ("HDPE rigid", 0.285),
                    ("other rigid plastics (PP, PS, PVC, EPS)", 0.748), ("film and flexibles", 1.243),
                    ("paper and board", 0.115), ("paper and board with plastic (single-use)", 0.126),
                    ("beverage and food cartons", 0.533), ("steel", 0.197), ("aluminium", 0.04),
                    ("compostables", 0.205), ("wood and cork", 0.03)]:
    ROWS.append(_r("ES", "packaging", "pro_fee", f"Ecoembes household fee 2026, {label}, per kg", "producer",
                   "per_kg", amount=rate, currency="EUR", payee="Ecoembes", program_year=2026,
                   effective_from="2026-01-01", effective_to="2026-12-31", confidence="web_checked",
                   conditions="Single-use-plastics (SUP) versions of each material pay about €0.011/kg more.",
                   source_label="Ecoembes Precios 2026, via eprrates.com (verified 16 Sep 2026)",
                   source_url=ECOEMBES_2026))

# France: Citeo household 2026 rates for materials the verified reference lacks, from a secondary table
# (eprrepresentative.com) that matches Citeo's verified 2026 figures on all seven overlapping materials.
CITEO_2026_SECONDARY = "https://eprrepresentative.com/baremes-rep-2026"
for label, rate in [("paper and board", 0.2581), ("beverage cartons", 0.4679), ("glass", 0.0201),
                    ("clear PET bottles", 0.70), ("coloured PET bottles", 0.7351), ("flexible PE", 0.7701),
                    ("complex or other plastics (not PVC)", 1.4001), ("compostable plastic", 0.8401)]:
    ROWS.append(_r("FR", "packaging", "pro_fee", f"Citeo household fee, {label}, per kg", "producer", "per_kg",
                   amount=rate, currency="EUR", payee="Citeo", program_year=2026, effective_from="2026-01-01",
                   effective_to="2026-12-31", confidence="web_checked",
                   conditions="Weight rate before eco-modulation; a per-unit component is charged on top.",
                   source_label="Citeo 2026 rates, via eprrepresentative.com", source_url=CITEO_2026_SECONDARY))

# Hungary: MOHU EPR fee on textile products, 2026 (HUF 164/kg; textile packaging is HUF 148/kg).
ROWS.append(_r("HU", "textiles", "pro_fee", "MOHU EPR fee, textile products, per kg", "producer", "per_kg",
               amount=164, currency="HUF", payee="MOHU", program_year=2026, effective_from="2026-01-01",
               confidence="web_checked",
               conditions="Invoiced quarterly by MOHU, the state concession operator, plus 27% VAT.",
               source_label="EPR Hungary 2026 fee table (Decree 33/2025 annex); PwC tax summary agrees",
               source_url="https://eprhungary.com/blog/hungary-epr-fees-and-costs"))

# Latvia: natural resources tax on textiles for producers outside a scheme; the scheme fee is an estimate.
ROWS.append(_r("LV", "textiles", "shortfall_levy", "Natural resources tax on textiles outside a scheme, per kg",
               "producer", "per_kg", amount=0.50, currency="EUR", payee="State Revenue Service",
               effective_from="2024-07-01", confidence="web_checked",
               conditions="Owed only by producers that don't join a licensed textile scheme.",
               source_label="Gramta on Latvia's natural resources tax", source_url="https://gramta.com/articles/epr-latvia"))
ROWS.append(_r("LV", "textiles", "pro_fee", "Textile scheme fee (estimated), per kg", "producer", "per_kg",
               amount=0.13, currency="EUR", payee="Licensed textile scheme", effective_from="2024-07-01",
               confidence="unverified",
               conditions="OECD's 2024 estimate of the collective scheme fee; schemes set their own prices.",
               source_label="OECD, EPR in the garments sector (2024)",
               source_url="https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/12/extended-producer-responsibility-in-the-garments-sector_3a2dec33/8ee5adb2-en.pdf"))

# Taiwan: container recycling, clearance and disposal fees (NT$/kg), from the Ministry of Environment's
# 2026 (ROC 115) producer handbook. Other container classes not captured (handbook layout garbled).
TW_HANDBOOK = ("https://recycle1.moenv.gov.tw/sys/Business/doc/download/%E6%89%8B%E5%86%8A/"
               "%E5%AE%B9%E5%99%A8%E5%AE%A3%E5%B0%8E%E6%89%8B%E5%86%8A1150601.pdf")
for label, rate in [("PET bottles (class A)", 8.5), ("aluminium containers", 1.0), ("steel containers", 1.64),
                    ("sealed paper cartons (not disposable tableware)", 3.32)]:
    ROWS.append(_r("TW", "packaging", "government_epr_fee", f"Recycling fee, {label}, per kg", "producer", "per_kg",
                   amount=rate, currency="TWD", payee="Ministry of Environment recycling fund", program_year=2026,
                   effective_from="2026-01-01", confidence="web_checked",
                   conditions="Paid by makers and importers on volume sold, by container class.",
                   source_label="MOENV container producer handbook (ROC 115 / 2026)", source_url=TW_HANDBOOK))

# US mattresses: Mattress Recycling Council per-unit fees, collected at sale and remitted.
for st, fee, start, url in [
        ("US-CA", 18.00, "2026-04-01", "https://mattressrecyclingcouncil.org/2026-california-mattress-recycling-fee-adjustment/"),
        ("US-CT", 19.50, "2026-10-01", "https://mattressrecyclingcouncil.org/new-recycling-fee-set-for-connecticut/"),
        ("US-RI", 22.50, "2026-01-01", "https://mattressrecyclingcouncil.org/2026-rhode-island-recycling-fee-adjustment/"),
        ("US-OR", 22.50, None, "https://www.oregon.gov/deq/recycling/Documents/MRC090326slides.pdf")]:
    ROWS.append(_r(st, "furniture", "collected_charge", "Mattress recycling fee, per mattress or foundation", "consumer",
                   "per_unit", amount=fee, currency="USD", payee="Mattress Recycling Council", effective_from=start,
                   confidence="web_checked",
                   conditions="Added at sale by the retailer and remitted to the Mattress Recycling Council.",
                   source_label="Mattress Recycling Council", source_url=url))

# US paint: PaintCare fees per container, as listed on PaintCare's fee page (read 2026-12-03). Paint makers
# pay PaintCare and pass the fee through the price; half pints and smaller are exempt.
PAINTCARE = "https://www.paintcare.org/fee"
_PAINT_SIZES = ("over a half pint, under 1 gallon", "1 to 2 gallons", "over 2 up to 5 gallons")
for st, fees in [("US-CA", (0.30, 0.65, 1.50)), ("US-CO", (0.50, 1.15, 2.25)), ("US-CT", (0.50, 1.15, 2.25)),
                 ("US-DC", (0.30, 0.70, 1.60)), ("US-IL", (0.45, 0.95, 1.95)), ("US-ME", (0.50, 1.10, 2.00)),
                 ("US-MD", (0.50, 1.15, 2.25)), ("US-MN", (0.49, 0.99, 1.99)), ("US-NY", (0.45, 0.95, 1.95)),
                 ("US-OR", (0.45, 0.95, 1.95)), ("US-RI", (0.35, 0.75, 1.60)), ("US-VT", (0.65, 1.35, 2.45)),
                 ("US-WA", (0.65, 1.45, 2.75))]:
    for size, fee in zip(_PAINT_SIZES, fees):
        ROWS.append(_r(st, "chemicals", "collected_charge", f"PaintCare fee, container {size}", "consumer", "per_unit",
                       amount=fee, currency="USD", payee="PaintCare",
                       effective_to="2027-04-30" if st in ("US-CA", "US-OR") else None,
                       conditions="Paint makers pay PaintCare per container sold and pass it through the price.",
                       source_label="PaintCare fee page", source_url=PAINTCARE))
for st, fees in [("US-CA", (0.45, 0.95, 1.95)), ("US-OR", (0.65, 1.45, 2.75))]:
    for size, fee in zip(_PAINT_SIZES, fees):
        ROWS.append(_r(st, "chemicals", "collected_charge", f"PaintCare fee from May 2027, container {size}", "consumer",
                       "per_unit", amount=fee, currency="USD", payee="PaintCare", effective_from="2027-05-01",
                       status="scheduled", conditions="Increase approved by the state agency.",
                       source_label="PaintCare fee page", source_url=PAINTCARE))

# ── EU and Canada: 2026 household packaging tariffs, via eprrates.com (verified 16 Sep 2026), each
#    transcribed from the scheme's or authority's own 2026 sheet (cited per scheme below). Secondary,
#    so web_checked. Scheme prices are market prices where several schemes compete.
def _tariff(jur, payee, currency, basis, items, sheet, *, line_type="pro_fee", conditions=None, url=None):
    for label, rate in items:
        ROWS.append(_r(jur, "packaging", line_type, f"{payee} fee, {label}, per {'kg' if basis == 'per_kg' else 'tonne'}",
                       "producer", basis, amount=rate, currency=currency, payee=payee, program_year=2026,
                       effective_from="2026-01-01", effective_to="2026-12-31", confidence="web_checked",
                       conditions=conditions, source_label=f"{sheet}, via eprrates.com",
                       source_url=url))

_tariff("AT", "ARA", "EUR", "per_kg", [("paper", 0.208), ("glass", 0.108), ("steel (ferrous)", 0.45),
        ("aluminium", 0.48), ("plastic, all types", 1.04), ("beverage cartons", 1.02), ("other composites", 1.14)],
        "ARA tariff rates 2026", url="https://eprrates.com/austria/2026/",
        conditions="ARA's price; competing systems (Interzero, Reclay, ERP) set their own.")
_tariff("BE", "Fost Plus", "EUR", "per_kg", [("paper and cardboard", 0.1503), ("glass", 0.1052), ("steel", 0.1864),
        ("aluminium, rigid", 0.0491), ("aluminium, thin foil", 0.4513), ("beverage cartons", 0.808),
        ("clear PET bottles", 0.3604), ("light-blue PET bottles", 0.5527), ("coloured PET bottles", 1.2568),
        ("opaque PET bottles", 0.8776), ("rigid PP", 1.0161), ("rigid PE", 0.8019), ("PE film", 1.0804),
        ("PP and other films", 2.2095)], "Fost Plus packaging EPR rates 2026", url="https://eprrates.com/belgium/2026/")
_tariff("FI", "Rinki", "EUR", "per_kg", [("paper fibre packaging, class A", 0.079), ("paper fibre packaging, class B", 0.162),
        ("paper fibre packaging, class C", 0.241), ("plastic packaging, class A", 0.214),
        ("plastic packaging, class B", 0.274), ("plastic packaging, class C", 0.36), ("metal packaging, class A", 0.029),
        ("metal packaging, class B", 0.044), ("metal packaging, class C", 0.063), ("glass, class A", 0.076),
        ("glass, class B", 0.097)], "Rinki/SPT price list 2026", url="https://eprrates.com/finland/2026/",
        conditions="Consumer packaging (kuluttajapakkaukset) rates; business packaging has separate, lower "
                   "rates. Graded by recyclability class: A is easiest to recycle.")
_tariff("PT", "Sociedade Ponto Verde", "EUR", "per_kg", [("glass", 0.0868), ("paper and cardboard", 0.3104),
        ("beverage cartons", 0.514), ("steel", 0.5219), ("aluminium", 0.0399), ("plastics, all types", 0.5432),
        ("wood", 0.0599)], "Valor Ponto Verde 2026", url="https://eprrates.com/portugal/2026/",
        conditions="Base rate; eco-modulated rates are about 10% lower for qualifying packaging.")
_tariff("LU", "Valorlux", "EUR", "per_kg", [("glass", 0.0203), ("paper and cardboard", 0.0389), ("beverage cartons", 0.281),
        ("steel", 0.0396), ("aluminium", 0.0151), ("clear PET bottles", 0.2498), ("coloured PET bottles", 0.3739),
        ("other-colour PET bottles", 0.4857), ("opaque PET bottles", 0.4871), ("PET trays", 0.7806),
        ("HDPE rigid", 0.3058), ("PP rigid", 0.4279), ("PS rigid", 0.4372), ("PE film", 0.712)],
        "Valorlux Point Vert 2026", url="https://eprrates.com/luxembourg/2026/")
_tariff("EE", "ETO", "EUR", "per_tonne", [("glass", 84), ("paper and cardboard", 86.25), ("composite paper", 97.5),
        ("plastic, mono-material", 230), ("plastic beverage bottles", 354.2), ("plastic composite", 285),
        ("ferrous metal", 182), ("aluminium", 145), ("beverage cartons", 86.25)], "ETO service fees 2026",
        url="https://eprrates.com/estonia/2026/", conditions="ETO's price; other recovery organisations set their own.")
_tariff("LT", "Gamtos ateitis", "EUR", "per_tonne", [("glass", 190), ("paper", 289), ("plastic", 540), ("PET", 790),
        ("composite", 952), ("ferrous metal", 375), ("aluminium", 120)], "Gamtos ateitis 2026 rates",
        url="https://eprrates.com/lithuania/2026/",
        conditions="Some lines are per tonne placed on the market, others per tonne handled; non-recyclable "
                   "packaging €992/t.")
_tariff("BG", "Ecopack", "EUR", "per_kg", [("plastic beverage bottles", 0.151), ("other plastics", 0.125),
        ("paper and cardboard", 0.118), ("glass", 0.144), ("steel", 0.066), ("aluminium", 0.152), ("composite", 0.174)],
        "Ecopack Bulgaria 2026 contributions", url="https://eprrates.com/bulgaria/2026/",
        conditions="Up to 30% off for timely reporting and payment above 10 t a year; €80 minimum a year.")
_tariff("HR", "Environmental Protection Fund", "EUR", "per_tonne", [("PET", 54.42), ("glass", 19.91),
        ("aluminium cans", 54.42), ("steel cans", 29.86), ("multi-layer beverage cartons", 54.42),
        ("paper and cardboard", 49.77), ("other plastics (polymers)", 99.54), ("plastic carrier bags", 199.08)],
        "Regulation NN 137/2024 (transitional)", line_type="government_epr_fee", url="https://eprrates.com/croatia/2026/",
        conditions="Statutory fee, multiplied by eco-modulation and recovery coefficients; owed unless an approved "
                   "organisation covers the packaging.")
# The carrier-bag line equals HRK 1,500/t at the conversion rate: an old kuna rate, not a confirmed 2026 one.
for _row in ROWS:
    if _row["jurisdiction"] == "HR" and _row["label"].endswith("plastic carrier bags, per tonne"):
        _row.update(confidence="unverified",
                    conditions="Equals HRK 1,500/t at the euro conversion rate: an old kuna rate, not a confirmed 2026 rate.")
_tariff("LV", "State Revenue Service", "EUR", "per_kg", [("glass", 0.44), ("paper and cardboard", 0.24), ("metal", 1.1),
        ("plastics", 1.25), ("polystyrene", 2.2), ("expanded polystyrene", 44)],
        "Natural Resources Tax Law, Annex 7", line_type="shortfall_levy", url="https://eprrates.com/latvia/2026/",
        conditions="Natural resources tax, owed only on packaging not covered by an approved recovery system.")
# Sweden: NPA's own fee sheet (decided 2026-11-30, published 2026-12-01), read 2026-12-09. Household ("privat
# bruk") and non-household ("annat än privat bruk", i.e. commercial and transport packaging) rates, 2026 and 2027.
NPA = ("NPA Förpackningsavgifter, decided Nov 30, 2026",
       "https://admin.npa.se/wp-content/uploads/2026/12/Forpackningsavgifter-2026-och-2027-version-20261130-01-SWE.pdf")


def _npa(label, rate, frm, to, year, conditions):
    today = datetime.date.today().isoformat()
    ROWS.append(_r("SE", "packaging", "pro_fee", f"NPA fee, {label}, per kg", "producer", "per_kg", amount=rate,
                   currency="SEK", payee="NPA", program_year=year, effective_from=frm, effective_to=to,
                   status="expired" if to and to < today else ("scheduled" if frm > today else "in_force"),
                   conditions=conditions, source_label=NPA[0], source_url=NPA[1]))


_NPA_HH = "Household packaging; NPA is one of two approved organisations."
for year in (2026, 2027):
    frm, to = f"{year}-01-01", f"{year}-12-31"
    for label, rate in [("paper, recyclable", 6.67), ("paper, partly recyclable", 9.65), ("plastic, recyclable", 13.40),
                        ("plastic, partly recyclable", 18.02), ("plastic, not recyclable", 19.56), ("aluminium", 12.59),
                        ("steel", 21.49), ("glass", 2.80)]:
        _npa(label, rate, frm, to, year, _NPA_HH)
    for label, rate in [("paper, recyclable", 0.01), ("paper, partly or not recyclable", 0.05),
                        ("plastic, recyclable", 0.10), ("plastic in a reuse system", 0.05),
                        ("plastic, partly or not recyclable", 10.55), ("aluminium", 0.01), ("steel", 0.01),
                        ("glass", 6.70), ("wood, single-use", 2.50), ("wood in a reuse system", 0.05),
                        ("textile, ceramic and other materials", 0.23)]:
        _npa(f"non-household {label}", rate, frm, to, year,
             "Packaging not for private use (commercial, industrial and transport packaging).")
_npa("wood", 13.70, "2026-01-01", "2026-03-31", 2026, _NPA_HH + " Single-use wood; rose to SEK 15.70 on Apr 1, 2026.")
_npa("wood", 15.70, "2026-04-01", "2026-12-31", 2026, _NPA_HH + " Single-use wood.")
_npa("wood", 15.70, "2027-01-01", "2027-12-31", 2027, _NPA_HH + " Single-use wood.")

# ── Commercial and industrial (B2B) packaging tariffs: pallets, drums, stretch film ─────────────────
# Transit-packaging deep dive (2026-12-09). Each read at the scheme's own page or PDF that day.
def _b2b(jur, payee, label, basis, rate, currency, year, frm, to, src, conditions=None):
    ROWS.append(_r(jur, "packaging", "pro_fee", f"{payee} {label}, per {'kg' if basis == 'per_kg' else 'tonne'}",
                   "producer", basis, amount=rate, currency=currency, payee=payee, program_year=year,
                   effective_from=frm, effective_to=to, product_scope=label.split(", ", 1)[-1],
                   status="scheduled" if frm > datetime.date.today().isoformat() else "in_force",
                   conditions=conditions, source_label=src[0], source_url=src[1]))


VALIPAC = ("Valipac, tariffs 2026 and from Jan 1, 2027", "https://www.valipac.be/vous-netes-pas-client/")
for label, rate in [("industrial packaging fee, recyclable non-plastic (wood, metal, paper)", 20),
                    ("industrial packaging fee, recyclable plastic", 63), ("industrial packaging fee, non-recyclable", 126),
                    ("industrial packaging fee, reusable packaging", 0)]:
    _b2b("BE", "Valipac", label, "per_tonne", rate, "EUR", 2026, "2026-01-01", "2026-12-31", VALIPAC)
for label, rate in [("industrial packaging fee, recyclable non-plastic (wood, metal, paper)", 25.50),
                    ("industrial packaging fee, clear film, rigid and expanded plastic, strapping", 85),
                    ("industrial packaging fee, coloured or printed film", 160), ("industrial packaging fee, woven plastic", 170),
                    ("industrial packaging fee, other plastic", 170), ("industrial packaging fee, non-recyclable", 340),
                    ("industrial packaging fee, reusable packaging", 0)]:
    _b2b("BE", "Valipac", label, "per_tonne", rate, "EUR", 2027, "2027-01-01", "2027-12-31", VALIPAC,
         "Plus, from 2027, an EPRiBEL regional tax (€50–500) and registration fee (€125–500) by 2026 tonnage band.")

VERPACT_B2B = ("Verpact policy 2026 (v3.3), §4.1.5 Table 3 and §3.1.3",
               "https://www.verpact.nl/sites/default/files/2026-01/Beleid%202026_concept.pdf")
for label, rate in [("B2B packers' tariff, flexible plastic", 0.2499), ("B2B packers' tariff, rigid plastic", 0.2319),
                    ("B2B packers' tariff, other metals (steel)", 0.0771), ("B2B packers' tariff, aluminium", 0.0735),
                    ("B2B packers' tariff, wood", 0.0150), ("B2B packers' tariff, paper and board", 0.0154),
                    ("B2B packers' tariff, glass", 0.0303)]:
    _b2b("NL", "Verpact", label, "per_kg", rate, "EUR", 2026, "2026-01-01", "2026-12-31", VERPACT_B2B,
         "Only for producers enrolled as B2B packers (the whole chain is industrial users). Logistics aids pay no "
         "fee at all: pallets, IBCs, drums and jerrycans of 20 L or more, crates of 8 L or more, big bags; "
         "single-use ones are still declared.")

ARA_2027 = ("ARA list of tariff rates 2027 (version of Sep 28, 2026)",
            "https://www.ara.at/uploads/Dokumente/Tarifbl%C3%A4tter/ARA-tariff-rates-2027.pdf")
for label, rate in [("commercial packaging fee, foils", 0.180), ("commercial packaging fee, ferrous metal", 0.070),
                    ("commercial packaging fee, wood", 0.020), ("commercial packaging fee, moulded containers", 0.100),
                    ("commercial packaging fee, EPS", 0.350), ("commercial packaging fee, paper", 0.070),
                    ("commercial packaging fee, aluminium", 0.090), ("commercial packaging fee, textile fibres", 0.100)]:
    _b2b("AT", "ARA", label, "per_kg", rate, "EUR", 2026, "2026-01-01", "2027-12-31", ARA_2027,
         "Same rate from Jan 1, 2026 and Jan 1, 2027. Pallets, strapping and tape are presumed about 92% commercial "
         "(BGBl. II 18/2026). Competing systems set their own prices.")

# Repak's other materials (steel, plastic, paper, glass) are already above, from its 2026 member guide; wood is not.
REPAK_2026 = ("Repak Regular Member fees 2026", "https://repak.ie/images/uploads/downloads/Repak_Regular_Member_2026_Fees_Sheet.pdf")
ROWS.append(_r("IE", "packaging", "pro_fee", "Repak fee, recycled wood, per tonne", "producer", "per_tonne", amount=18.18,
               currency="EUR", payee="Repak", program_year=2026, effective_from="2026-01-01", effective_to="2026-12-31",
               product_scope="wood (pallets, crates)",
               conditions="Total per tonne across the supply chain: brand holder or importer €14.18, manufacturer and "
                          "converter €1 each, retailer €2.",
               source_label=REPAK_2026[0], source_url=REPAK_2026[1]))

EKOKOM_2026 = ("EKO-KOM price list valid from Jan 1, 2026",
               "https://www.ekokom.cz/wp-content/uploads/2025/11/Price_list_valid_from_1_1_2026.pdf")
for label, rate in [("transport and group packaging fee, plastic (virgin)", 830),
                    ("transport and group packaging fee, plastic (recycled)", 200),
                    ("transport and group packaging fee, steel and aluminium", 325),
                    ("transport and group packaging fee, wood and chipboard", 1817),
                    ("transport and group packaging fee, paper and board", 398),
                    ("transport and group packaging fee, reusable packaging", 0)]:
    _b2b("CZ", "EKO-KOM", label, "per_tonne", rate, "CZK", 2026, "2026-01-01", "2026-12-31", EKOKOM_2026,
         "One-way group and transport packaging (industrial one-way packaging is priced the same). Reusable packaging "
         "meeting §13(3) of Act 477/2001 pays nothing.")

VANA_2026 = ("VANA base prices, quantities over 8 tonnes, valid from Aug 1, 2026",
             "https://www.vana.dk/en/membership/prices/vanas-base-prices/")
for label, rate in [("commercial packaging fee, wood", 3.15), ("commercial packaging fee, plastic", 3.28),
                    ("commercial packaging fee, metal", 1.22), ("commercial packaging fee, cardboard", 2.60),
                    ("commercial packaging fee, paper", 2.14), ("commercial packaging fee, glass", 3.12)]:
    _b2b("DK", "VANA", label, "per_kg", rate, "DKK", 2026, "2026-08-01", None, VANA_2026,
         "Base price for members over 8 t (under 8 t: a flat DKK 3.40/kg). Plastic and metal are eco-modulated: "
         "plastic red 4.33, green 3.05. Reusable packaging is registered once and taken back by the producer, outside "
         "the collective scheme.")

# Canada · British Columbia: Recycle BC 2026 fee schedule (cents/kg, stored in CAD/kg), read at the
# primary page 2026-12-03. Stored as CA-BC: provincial programs, billed under Canada.
for label, cents in [("corrugated cardboard", 60), ("boxboard", 37), ("kraft paper", 77), ("gable-top cartons", 80),
                     ("aseptic cartons", 91), ("paper laminates", 77), ("PET bottles", 97), ("PET thermoforms", 134),
                     ("HDPE bottles", 47), ("other plastics", 101), ("rigid polystyrene", 151),
                     ("expanded polystyrene", 407), ("plastic film", 184), ("glass", 58), ("aluminium containers", 48),
                     ("other aluminium", 70), ("steel", 68), ("steel aerosols", 48)]:
    ROWS.append(_r("CA-BC", "packaging", "pro_fee", f"Recycle BC fee, {label}, per kg", "producer", "per_kg",
                   amount=cents / 100, currency="CAD", payee="Recycle BC", program_year=2026,
                   effective_from="2026-01-01", effective_to="2026-12-31",
                   conditions="Sales into British Columbia only.",
                   source_label="Recycle BC fee schedule 2026",
                   source_url="https://recyclebc.ca/producers/reporting-fees/fee-schedule/"))

# Washington: CAA 2027 early fees ($/lb, published Oct 1, 2026), read at CAA's own PDF 2026-12-03.
# Stored per kg (x 2.20462); the label keeps the published per-pound figure.
WA_EARLY = "https://circularactionalliance.org/wa-2027-early-fees"
for label, per_lb in [("printing and writing paper", 0.016), ("glass and ceramics", 0.002), ("metal", 0.009),
                      ("paper and fiber packaging", 0.005), ("rigid plastic", 0.011), ("flexible plastic", 0.025),
                      ("wood and other organic materials", 0.030), ("compostable materials", 0.017)]:
    ROWS.append(_r("US-WA", "packaging", "pro_fee", f"CAA early fee 2027, {label} (${per_lb:.3f}/lb), per kg",
                   "producer", "per_kg", amount=round(per_lb * 2.20462, 5), currency="USD",
                   payee="Circular Action Alliance", program_year=2027, effective_from="2027-01-01",
                   effective_to="2027-12-31", status="scheduled",
                   conditions="Early fees fund program start-up; first invoices planned for January 2027.",
                   source_label="CAA 2027 Washington Early Fees Schedule (Oct 1, 2026)", source_url=WA_EARLY))

# Czechia: EKO-KOM 2026 price list (CZK/t, stored per kg), via eprrates.com; EKO-KOM's fees page confirms the
# list is valid 1 Jan to 31 Dec 2026.
_tariff("CZ", "EKO-KOM", "CZK", "per_kg", [("paper and board", 7.152), ("glass", 1.852),
        ("clear PET bottles", 15.42), ("coloured PET bottles", 20.614), ("opaque PET bottles", 22.585),
        ("rigid plastics (PE, PP, PS, PVC)", 15.839), ("flexible plastics", 15.546), ("XPS and EPS", 17.142),
        ("plastic composite", 24.066), ("beverage cartons", 10.967), ("aluminium, rigid", 5.22),
        ("aluminium foil", 18.032), ("steel", 2.611)], "EKO-KOM ceník od 1. 1. 2026",
        url="https://www.ekokom.cz/cz/klienti/poplatky/",
        conditions="Primary-resin rates; recycled PET bottles pay less (clear rPET CZK 2.822/kg).")

# ── Deep-dive fix batches (docs/deep-dive-process.md, step 4) ─────────────────────────────────────
# Fee rows confirmed against the law or the PRO's own schedule by the deep-dive verification agents, and
# approved for prod. scripts/apply_deep_dive_fixes.py writes one JSON file per batch, only on `apply`.
# Each row carries its own primary source_url and a locator (page, table or article) in its conditions.
import json as _json  # noqa: E402
from pathlib import Path as _Path  # noqa: E402

# Source fixes to the curated rows above (data/deep_dives/source_fixes/<batch>.json, written by
# apply_deep_dive_fixes.py on apply): a verification agent re-read the figure in the law or the PRO's own
# schedule, so the row takes that primary source and locator (and any corrected label, dates or status).
# Matched on (jurisdiction, label as it stood in prod).
for _f in sorted((_Path(__file__).parent.parent / "data" / "deep_dives" / "source_fixes").glob("*.json")):
    for _e in _json.loads(_f.read_text(encoding="utf-8")):
        _hits = [r for r in ROWS if r["jurisdiction"] == canonical_code(_e["jurisdiction"]) and r["label"] == _e["label"]]
        if not _hits:
            raise ValueError(f"source fix {_f.name}: no curated row {_e['jurisdiction']} '{_e['label']}'")
        _fx = dict(_e["fields"])
        _loc = _fx.pop("locator", None)
        _fx.pop("payee_name", None)
        _fx.pop("materials", None)
        for _row in _hits:
            if _fx.get("conditions") is None:
                _fx.pop("conditions", None)
            _row.update(_fx)
            if _loc:
                _row["conditions"] = " ".join(x for x in (_row.get("conditions"), f"Source locator: {_loc}.") if x)
            if _fx.get("source_url") and _row.get("confidence") in ("web_checked", "unverified"):
                _row["confidence"] = "verified"
            if _fx.get("effective_from"):
                _row["program_year"] = int(str(_fx["effective_from"])[:4])

for _f in sorted((_Path(__file__).parent.parent / "data" / "deep_dives" / "charges").glob("*.json")):
    for _c in _json.loads(_f.read_text(encoding="utf-8")):
        _cond = " ".join(x for x in (_c.get("conditions"), f"Source locator: {_c['locator']}." if _c.get("locator") else None) if x)
        ROWS.append(_r(_c["jurisdiction"], _c.get("category") or "packaging", _c["line_type"], _c["label"][:120], _c["payer"],
                       _c["basis"], amount=_c["amount"], currency=_c["currency"], payee=_c.get("payee"),
                       conditions=_cond or None, product_scope=_c.get("product_scope"),
                       program_year=int(_c["effective_from"][:4]) if _c.get("effective_from") else None,
                       effective_from=_c.get("effective_from"), effective_to=_c.get("effective_to"),
                       status=_c["status"], origin="deep_dive",
                       source_label=(_c.get("source_label") or f"Deep-dive fix batch {_f.stem}")[:200],
                       source_url=_c["source_url"]))

# A city tax's fee rows point at the bylaw that levies it. Keyed by jurisdiction + line type; the value is
# the law's bills.foreign_id (set by its adapter), resolved to bill_id when the rows are loaded.
LAW_LINKS = {
    ("DE-BW-TUEBINGEN", "municipal_tax"): "DE:city:tuebingen-verpackungssteuer",
    ("DE-BW-KONSTANZ", "municipal_tax"): "DE:city:konstanz-verpackungssteuer",
    ("DE-BW-FREIBURG", "municipal_tax"): "DE:city:freiburg-verpackungssteuer",
    ("DE-BB-POTSDAM", "municipal_tax"): "DE:city:potsdam-verpackungssteuer",
}

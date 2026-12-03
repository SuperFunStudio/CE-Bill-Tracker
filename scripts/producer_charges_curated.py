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

REF = "scripts/pro_fee_reference.py"

# Primary sources named in the reference file.
CITEO = "https://www.citeo.com/le-mag/economie-circulaire-et-rep-ce-qui-change-en-2026/"
CITEO_PRO = "https://www.unfea.org/wp-content/uploads/2025/12/CITEO-PRO-offre-et-tarif-11-Juin-2026.pdf"
ECOEMBES = "https://ecoembesempresas.com/es/precios"
BOE_7_2022 = "https://www.boe.es/buscar/act.php?id=BOE-A-2022-22690"
CONAI = "https://www.conai.org/download/guida-al-contributo-ambientale-2026/"
REPAK = "https://repak.ie/images/uploads/downloads/Repak_Regular_Member_Guide_2026.pdf"
VERPACT = "https://www.verpact.nl/nl/tarieven"
EWKFONDS = "https://www.gesetze-im-internet.de/ewkfondsv/__2.html"
LUCID = "https://www.verpackungsregister.org/ppwr/serviceverpackungen"

# Deep dives (internal Claude Docs; cite them by name).
DD_DE = ("Germany country profile (Claude Docs, 18 Nov 2026)", "https://claude.ai/artifact/UfSDGF8fitp6nRKc8ZJYjB")
DD_PL = ("Poland country profile (Claude Docs, 18 Nov 2026)", "https://claude.ai/artifact/F4frTCPVGZHQjHjCyNvN11")
DD_JP = ("Japan country profile (Claude Docs, 16 Nov 2026)", "https://claude.ai/artifact/C5Mv3yTRtjJtVyXN6AmmMj")
DD_BR = ("Brazil country profile (Claude Docs, 18 Nov 2026)", "https://claude.ai/artifact/CYzNACVGwxnZ2m6TyXt1h2")
DD_IN = ("India country profile (Claude Docs, 11 Nov 2026)", "https://claude.ai/artifact/SqCATvu3pjcBKXhHFC3RiJ")
DD_TEX = ("EU Textile EPR Briefing deck (16 Nov 2026)", "https://claude.ai/artifact/TZgPVpWpgQ6BxDrTESU6Ms")


def _r(jurisdiction, category, line_type, label, payer, basis, *, amount=None, amount_min=None,
       amount_max=None, currency=None, payee=None, conditions=None, product_scope=None,
       program_year=None, effective_from=None, effective_to=None, status="in_force",
       confidence="verified", origin="curated_reference", source_label=None, source_url=None):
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
    k.setdefault("source_label", dd[0])
    k.setdefault("source_url", dd[1])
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
for mat, rate in [("plastic", 221.10), ("paper and board", 40.90), ("steel", 30.20), ("aluminium", 16.80)]:
    ROWS.append(_ref("FR", "packaging", "pro_fee", f"Citeo Pro professional packaging fee, {mat}, per tonne",
                     "producer", "per_tonne", amount=rate, currency="EUR", payee="Citeo Pro", program_year=2026,
                     product_scope=mat, effective_from="2027-01-01", status="scheduled",
                     conditions="Professional-packaging EPR (EPRO) starts 1 Jan 2027 per the arrêté of 3 Nov "
                                "2026; Citeo Pro invoiced from H2 2026.", source_url=CITEO_PRO))
ROWS += [
    _ref("FR", "packaging", "pro_fee", "Citeo Pro flat fee under 4 tonnes", "producer", "flat_annual", amount=145,
         currency="EUR", payee="Citeo Pro", program_year=2026, effective_from="2027-01-01", status="scheduled",
         conditions="Professional-packaging EPR (EPRO) starts 1 Jan 2027; Citeo Pro invoiced from H2 2026.",
         source_url=CITEO_PRO),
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
    _dd(DD_TEX, "FR", "textiles", "pro_fee", "Refashion eco-contribution, men's T-shirt, per item", "producer",
        "per_unit", amount=0.0396, currency="EUR", payee="Refashion", program_year=2026, product_scope="men's T-shirt",
        conditions="Rising about 10% a year. Declared in units, not kg."),
    _dd(DD_TEX, "FR", "textiles", "pro_fee", "Refashion eco-contribution, men's trainers, per item", "producer",
        "per_unit", amount=0.1243, currency="EUR", payee="Refashion", program_year=2026,
        product_scope="men's trainers"),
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
         amount=0.45, currency="EUR", payee="Agencia Tributaria",
         conditions="Ley 7/2022 arts. 67–83. Owed by manufacturers, importers and intra-EU buyers; paying "
                    "Ecoembes does not discharge it.", source_url=BOE_7_2022),
    _ref("ES", "packaging", "collected_charge", "Itemized charge for single-use cups and food containers",
         "consumer", "per_unit", currency="EUR",
         conditions="Ley 7/2022 art. 55.2: the charge must be shown separately; amount set by the seller.",
         source_url=BOE_7_2022),
    _ref("ES", "packaging", "penalty", "Fine, serious breach", "producer", "per_violation", amount_max=100000,
         currency="EUR", conditions="Very serious breaches up to €3.5m.", source_url=BOE_7_2022),
]

# ── Italy ─────────────────────────────────────────────────────────────────────────────────────────
for scope, rate in [("plastic band A1.1 (best)", 40), ("plastic band C (worst, incl. PVC and carbon black)", 790),
                    ("PP cups, band B2.1", 611), ("PET cups, band B1.2", 228), ("PE film, band A2", 258),
                    ("glass", 40), ("steel", 5), ("aluminium", 12)]:
    ROWS.append(_ref("IT", "packaging", "pro_fee", f"CONAI environmental contribution, {scope}, per tonne",
                     "producer", "per_tonne", amount=rate, currency="EUR", payee="CONAI", program_year=2026,
                     product_scope=scope,
                     conditions="Paid at first transfer: built into the supplier's invoice when bought in Italy; "
                                "importers declare it.", source_url=CONAI))
ROWS += [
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
    _dd(DD_DE, "DE-TUEBINGEN", "packaging", "municipal_tax", "Tübingen packaging tax, per cup or dish",
        "retailer_or_outlet", "per_unit", amount=0.50, currency="EUR", payee="City of Tübingen",
        conditions="Takeaway outlets in the city; €0.20 per cutlery set or straw."),
    _dd(DD_DE, "DE-FREIBURG", "packaging", "municipal_tax", "Freiburg packaging tax, per cup or dish",
        "retailer_or_outlet", "per_unit", amount=0.50, currency="EUR", payee="City of Freiburg",
        conditions="Charged per component, uncapped; cups only from 1 Jan 2027."),
    _r("DE-KONSTANZ", "packaging", "municipal_tax", "Konstanz packaging tax, per cup or dish", "retailer_or_outlet",
       "per_unit", amount=0.50, currency="EUR", payee="City of Konstanz", effective_from="2025-01-01",
       conditions="Net, per single-use cup, plate, bowl or box sold for immediate consumption; €0.20 per "
                  "cutlery set or straw.",
       source_label="Konstanz Verpackungssteuersatzung (from 1 Jan 2025)",
       source_url="https://www.konstanz.de/leben+in+konstanz/umwelt/verpackungssteuer"),
    _dd(DD_DE, "DE-POTSDAM", "packaging", "municipal_tax", "Potsdam packaging tax", "retailer_or_outlet",
        "per_unit", currency="EUR", payee="City of Potsdam", effective_from="2026-10-01",
        conditions="Live from 1 Oct 2026; rates not captured."),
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
        "per_kg", amount=0.10, currency="PLN", conditions="Dz.U. 2023/2686; paid by the first business to place "
                                                           "it on the market, not the restaurant."),
    _dd(DD_PL, "PL", "packaging", "shortfall_levy", "Product fee on missed recycling target, plastic, per kg",
        "producer", "per_kg", amount=2.70, currency="PLN", conditions="Dz.U. 2023/2683; owed only on the shortfall."),
    _dd(DD_PL, "PL", "packaging", "shortfall_levy", "Deposit-system shortfall fee, per kg", "producer", "per_kg",
        amount=1, currency="PLN", effective_to="2026-12-31", status="in_force"),
    _dd(DD_PL, "PL", "packaging", "shortfall_levy", "Deposit-system shortfall fee, per kg", "producer", "per_kg",
        amount=5, currency="PLN", effective_from="2027-01-01", status="scheduled",
        conditions="Three times this outside a deposit scheme."),
    _dd(DD_PL, "PL", "packaging", "penalty", "Fine for breaching single-use plastic rules", "retailer_or_outlet",
        "per_violation", amount_min=500, amount_max=20000, currency="PLN", confidence="unverified",
        conditions="From a summary of art. 40b; not checked against the text."),
]

# ── Japan, Brazil, India ──────────────────────────────────────────────────────────────────────────
ROWS += [
    _dd(DD_JP, "JP", "packaging", "pro_fee", "JCPRA recycling fee, plastic, per kg", "producer", "per_kg",
        amount=71, currency="JPY", payee="JCPRA", program_year=2026, conditions="FY2026."),
    _dd(DD_JP, "JP", "packaging", "pro_fee", "JCPRA recycling fee, plastic, per kg", "producer", "per_kg",
        amount=74, currency="JPY", payee="JCPRA", program_year=2027, status="scheduled", conditions="FY2027."),
    _dd(DD_JP, "JP", "packaging", "pro_fee", "JCPRA recycling fee, paper, per kg", "producer", "per_kg",
        amount=27, currency="JPY", payee="JCPRA", program_year=2027, status="scheduled",
        conditions="FY2027, up 59%."),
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

# Türkiye: recovery contribution fee (GEKAP), 2026 amounts, Official Gazette 30 Dec 2025 (Tebliğ 2026/1).
for label, basis, rate in [("plastic packaging (not bags), per kg", "per_kg", 7.00),
                           ("metal packaging, per kg", "per_kg", 8.00),
                           ("composite packaging, per kg", "per_kg", 8.00),
                           ("paper and board packaging, per kg", "per_kg", 3.30),
                           ("glass packaging, per kg", "per_kg", 3.30),
                           ("plastic carrier bag, per item", "per_unit", 1.07)]:
    ROWS.append(_r("TR", "packaging", "government_epr_fee", f"Recovery contribution fee (GEKAP), {label}",
                   "producer", basis, amount=rate, currency="TRY", payee="Ministry of Environment (GEKAP)",
                   program_year=2026, effective_from="2026-01-01", effective_to="2026-12-31",
                   confidence="web_checked",
                   conditions="Owed by those placing packaging on the market unless they meet recovery "
                              "obligations through an authorized scheme; carrier bags are charged at the till.",
                   source_label="GEKAP Tebliğ 2026/1, Resmî Gazete 33123 (30 Dec 2025)", source_url=GEKAP))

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

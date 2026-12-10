"""Where each market's fee program stands: one fee_program row (migration 058) per market and category.

Each row is the one dated sentence the Producer Check shows on a market's bill, so it must be true on
`checked_on` and short. Confidence:
- verified     read at the primary source (regulator, PRO, gazette) on `checked_on`.
- web_checked  secondary sources agreed on `checked_on`; the primary wasn't read.
- unverified   desk knowledge, not re-checked: the page shows no "checked" date for it.

`recheck_days` is how long a row stays fresh: 30 for programs mid-launch (California, Maine, Kenya), 90
by default, 180 for long-settled schemes. The loader lists overdue rows on every run.

`bill` names the law in prod as (region, state, bill_number); the loader resolves it to bills.id and
leaves it empty when the number doesn't match.

Rows with jurisdiction "EU" are the bloc-wide frame shown under every member state's own status.
Markets with no row here fall back to what Atlas's law records show (laws in force, bills moving).

Research pass: 2026-12-03 (Producer Check fee bills). Sources are the URLs on each row; conflicting
sources are recorded in `notes`.
"""

C = "2026-12-03"

# Research still owed, listed in the weekly admin re-check reminder (app/alerts/fee_recheck.py) until
# cleared. Clear an item by deleting it here once done, updating the row's checked_on, and reloading.
OPEN_ITEMS = {
    ("FR", "packaging"): "Twiice 2027 wood and steel rates (its rate table loads dynamically; plastic and the flat "
                         "fee are loaded). Citeo Pro and Léko Pro 2027 are loaded from their own guides.",
    ("CA", "packaging"): "Ontario (Circular Materials) 2026 rates are portal-only; other provinces are in the CM "
                         "national workbook (knowledge.werecycle.ca), not loaded.",
    ("KR", "packaging"): "Find the official 2026 recycling-contribution unit costs (환경부 고시 / KORA); none loaded.",
    ("KR", "electronics"): "Find 2026 WEEE cooperative fee rates; none loaded.",
    ("US-CA", "packaging"): "CalRecycle decision on CAA's program plan due by Jan 1, 2027; load the approved 2027 "
                            "rates.",
    ("US-CA", "textiles"): "Watch the AAFA suit against Landbell USA's selection and the plan timeline.",
    ("US-ME", "packaging"): "Maine's re-tender for a stewardship organization; update when a contract is signed.",
    ("KE", "packaging"): "Confirm NEMA's decision on KEPRO's revised fee structure.",
    ("TW", "packaging"): "Load the remaining container classes from the 2026 MOENV handbook and the April 2026 "
                         "rate revision outcome.",
    ("US-MN", "packaging"): "Track MPCA rulemaking and CAA's fee setting ahead of Feb 1, 2029.",
    ("US-MD", "packaging"): "Load fees once MDE approves CAA's program plan.",
    ("ES", "textiles"): "Spain's textile EPR royal decree expected December 2026; update stage and any fees.",
    ("IT", "textiles"): "Italy's textile EPR decree awaiting final sign-off; update stage.",
    ("DE", "textiles"): "Germany's draft textile EPR law; update when published.",
    ("CO", "packaging"): "Unverified: confirm Colombia's packaging EPR plan structure and any published fees.",
    ("EU", "electronics"): "Unverified frame: confirm against the WEEE Directive text.",
}


def _p(jurisdiction, category, stage, summary, *, source_url=None, source_label=None, checked_on=C,
       confidence="web_checked", recheck_days=90, next_step=None, next_date=None, pro_name=None, bill=None,
       notes=None, open_item=None):
    return {
        "open_item": OPEN_ITEMS.get((jurisdiction, category), open_item),
        "jurisdiction": jurisdiction, "category": category, "stage": stage, "summary": summary,
        "source_url": source_url, "source_label": source_label, "checked_on": checked_on,
        "confidence": confidence, "recheck_days": recheck_days, "next_step": next_step, "next_date": next_date,
        "pro_name": pro_name, "bill": bill, "notes": notes,
    }


def _u(jurisdiction, category, stage, summary, **k):
    """Desk knowledge, not re-checked this pass."""
    k.setdefault("confidence", "unverified")
    k.setdefault("source_label", "Atlas research notes (not re-checked)")
    return _p(jurisdiction, category, stage, summary, **k)


PROGRAMS = [
    # ── EU frames ────────────────────────────────────────────────────────────────────────────────
    _p("EU", "packaging", "fees_in_force",
       "EU packaging rules (PPWR) apply from Aug 12, 2026: every member state runs packaging EPR, and fees are "
       "to be modulated by recyclability grade.",
       source_url="https://environment.ec.europa.eu/news/new-eu-rules-packaging-enter-application-2026-08-11_en",
       source_label="European Commission, PPWR application (Aug 2026)", recheck_days=180,
       notes="Date for recyclability-based fee modulation not confirmed in sources (2028 vs 2030)."),
    _p("EU", "textiles", "enacted",
       "EU law (Directive 2025/1892) requires every member state to run textile EPR with eco-modulated fees "
       "by Apr 17, 2028.",
       next_step="National laws due by Jun 17, 2027; micro-enterprises join by Apr 17, 2029.",
       next_date="2028-04-17",
       source_url="https://expra.eu/2025/12/20/eu-publishes-revised-waste-framework-directive-mandatory-textile-epr-and-food-waste-targets-enter-into-force/",
       source_label="EXPRA on Directive (EU) 2025/1892", recheck_days=180),
    _u("EU", "electronics", "fees_in_force",
       "The WEEE Directive requires producer-funded take-back in every member state; fees are set by national "
       "compliance schemes.", recheck_days=365),
    _p("EU", "batteries", "fees_in_force",
       "The EU Batteries Regulation (2023/1542) has required producer responsibility for all batteries since "
       "Aug 18, 2025; fees are set by national schemes.", recheck_days=365,
       source_url="https://eur-lex.europa.eu/eli/reg/2023/1542", source_label="Regulation (EU) 2023/1542 (EUR-Lex)"),
    _p("EU", "vehicles", "enacted",
       "A new End-of-Life Vehicles Regulation entered into force Aug 13, 2026, adding recycled-content targets and "
       "stronger producer responsibility; the 2000 directive applies until it does, about two years on.",
       source_url="https://environment.ec.europa.eu/waste/elv/", source_label="European Commission, End-of-life vehicles",
       notes="Application date (~2028) from secondary sources; confirm in the Official Journal."),

    # ── United States: packaging ─────────────────────────────────────────────────────────────────
    _p("US-CA", "packaging", "pro_approved",
       "Circular Action Alliance is the approved PRO; its program plan, with one 2027 fee rate per material, "
       "awaits CalRecycle approval, due by Jan 1, 2027.",
       next_step="CalRecycle's decision on CAA's program plan is due; the first fee payment follows Mar 1, 2027.",
       next_date="2027-01-01",
       pro_name="Circular Action Alliance", bill=("US", "CA", "SB-54"), recheck_days=30,
       source_url="https://epratlas.com/updates/2026-10-12-caa-submits-final-draft-california-plan-to-calrecycle/",
       source_label="CAA final draft California plan, submitted Oct 13, 2026",
       notes="Oct 2026 draft budget $1.105bn for 2027. Rates non-binding until approval."),
    _p("US-OR", "packaging", "fees_in_force",
       "Producers have paid Circular Action Alliance fees since Jul 1, 2025.",
       pro_name="Circular Action Alliance", bill=("US", "OR", "SB-582"),
       source_url="https://circularactionalliance.org/producer-resource-center",
       source_label="Circular Action Alliance producer resources"),
    _p("US-CO", "packaging", "fees_in_force",
       "Producers have paid Circular Action Alliance dues since Jan 1, 2026.",
       pro_name="Circular Action Alliance", bill=("US", "CO", "HB22-1355"),
       source_url="https://circularactionalliance.org/producer-resource-center",
       source_label="Circular Action Alliance producer resources"),
    _p("US-MN", "packaging", "pro_approved",
       "Circular Action Alliance is the registered PRO; fees aren't set, and producers must fund at least half "
       "of program costs from Feb 1, 2029.",
       next_date="2029-02-01", pro_name="Circular Action Alliance",
       source_url="https://epratlas.com/epr-laws-by-state/", source_label="EPR Atlas state tracker",
       notes="Needs assessment comments closed Nov 13, 2026; supply reports due each May 31."),
    _p("US-ME", "packaging", "enacted",
       "Maine's first tender for a stewardship organization drew no bids; a new one is being prepared, and no "
       "fee date is set.", recheck_days=30,
       source_url="https://www.packagingdive.com/news/maine-extended-producer-responsibility-packaging-timeline/819335/",
       source_label="Packaging Dive on Maine's timeline",
       notes="CAA declined to bid. Revised RFP at state procurement as of Oct 28, 2026."),
    _p("US-MD", "packaging", "pro_approved",
       "Circular Action Alliance is the approved PRO and first regulations took effect May 25, 2026; fees are "
       "set when the program plan is approved.",
       pro_name="Circular Action Alliance",
       source_url="https://www.hklaw.com/en/insights/publications/2026/05/maryland-finalizes-first-set-of-epr-regulations",
       source_label="Holland & Knight on Maryland's first EPR regulations"),
    _p("US-WA", "packaging", "fees_published",
       "Circular Action Alliance published 2027 early fees per pound on Oct 1, 2026; first invoices are planned "
       "for January 2027.",
       next_date="2027-01-01", pro_name="Circular Action Alliance", recheck_days=30,
       source_url="https://circularactionalliance.org/wa-2027-early-fees", source_label="CAA 2027 Washington Early Fees",
       confidence="verified",
       notes="CAA 2027 early fee PDF read 2026-12-03; rates loaded as scheduled."),

    # ── United States: other categories ──────────────────────────────────────────────────────────
    _p("US-CA", "textiles", "pro_approved",
       "Landbell USA is the approved PRO (Feb 27, 2026) and charges a $1,000 first-cycle fee; per-item fees wait "
       "for CalRecycle to approve its plan. AAFA is challenging the selection in court.",
       pro_name="Landbell USA", bill=("US", "CA", "SB-707"), recheck_days=30,
       next_step="Per-item fees after plan approval; full program by Jul 1, 2030.", next_date="2030-07-01",
       source_url="https://www.americancirculartextiles.com/sb-707-implementation-tracker",
       source_label="SB 707 implementation tracker (American Circular Textiles)",
       notes="AAFA suit filed Mar 27, 2026, Sacramento County Superior Court; no ruling found. Joinder deadline "
             "Jul 1, 2026."),
    _p("US-CA", "batteries", "fees_in_force",
       "Since Jan 1, 2026, retailers collect 1.5% of the price, up to $15, on products with embedded batteries "
       "(SB 1215).",
       bill=("US", "CA", "SB-1215"),
       source_url="https://calrecycle.ca.gov/electronics/embeddedbatteries/",
       source_label="CalRecycle, SB 1215 covered battery-embedded products"),

    # ── Europe: packaging ────────────────────────────────────────────────────────────────────────
    _p("FR", "packaging", "fees_in_force",
       "Producers pay Citeo (or Léko) per kg by material for household packaging; business packaging joins EPR on "
       "Jan 1, 2027, through Citeo Pro, Léko Pro or Twiice.", next_date="2027-01-01", pro_name="Citeo",
       next_step="Business (professional) packaging fees start; producers must join an approved scheme by then.",
       recheck_days=30,
       source_url="https://www.banquedesterritoires.fr/emballages-professionnels-le-demarrage-de-la-filiere-rep-officiellement-reporte-au-1er-janvier-2027",
       source_label="Banque des Territoires on the EPRO start (Jan 1, 2027)",
       notes="No professional fees on 2026 volumes (2026 barèmes withdrawn). 2027 professional rates loaded from "
             "Citeo Pro's and Léko Pro's own guides (Oct 2026) and Twiice's rates page (plastic and flat fee only). "
             "Household paper/glass/carton rates from a secondary table that matches Citeo's verified rates on 7 "
             "materials."),
    _p("DE", "packaging", "fees_in_force",
       "Producers license packaging with a dual system at privately negotiated rates, pay the single-use "
       "plastics fund levy, and four cities tax takeaway packaging.", checked_on="2026-11-18",
       source_label="Packaging Law Implementation Act (VerpackDG)",
       source_url="https://www.gesetze-im-internet.de/verpackdg/",
       notes="Potsdam €0.50 confirmed on the city's page (live Oct 1, 2026)."),
    _p("ES", "packaging", "fees_in_force",
       "Producers pay Ecoembes per kg; its 2027 rates were published Jul 2, 2026, and Spain also taxes "
       "non-recycled plastic packaging at €0.45/kg.", pro_name="Ecoembes",
       source_url="https://ecoembesempresas.com/en/prices", source_label="Ecoembes prices",
       notes="2026 rates checked against Ecoembes's own Precios 2026 PDF (ecoembesempresas.com, read 2026-12-09)."),
    _p("IT", "packaging", "fees_in_force",
       "Producers pay CONAI's environmental contribution per tonne by material, collected on the first "
       "transfer of packaging.", pro_name="CONAI",
       source_url="https://www.conai.org/download/guida-al-contributo-ambientale-2026/", checked_on="2026-08-11", confidence="verified",
       recheck_days=180, source_label="pro_fee_reference.py (verified tier)"),
    _p("NL", "packaging", "fees_in_force",
       "Producers pay Verpact's waste management contribution per kg by material.", pro_name="Verpact",
       source_url="https://www.verpact.nl/nl/tarieven", checked_on="2026-08-11", confidence="verified",
       recheck_days=180, source_label="pro_fee_reference.py (verified tier)"),
    _p("IE", "packaging", "fees_in_force",
       "Producers above the threshold join Repak and pay fees per tonne by material.", pro_name="Repak",
       source_url="https://repak.ie/", checked_on="2026-08-11", confidence="verified",
       recheck_days=180, source_label="pro_fee_reference.py (verified tier)"),
    _p("PL", "packaging", "fees_in_force",
       "Producers pay a product fee on missed recycling targets and the outlet collects a till charge on "
       "takeaway cups and containers; a full packaging EPR reform is still pending.",
       checked_on="2026-11-18", source_label="Act on packaging and packaging waste, consolidated text (Dz.U. 2026 poz. 619)",
       source_url="https://api.sejm.gov.pl/eli/acts/DU/2026/619/text.pdf"),
    _p("HU", "packaging", "fees_in_force",
       "Producers pay MOHU, the state concession operator, an EPR fee per kg by material code, invoiced "
       "quarterly.", pro_name="MOHU",
       source_url="https://eprhungary.com/blog/hungary-epr-fees-and-costs", source_label="EPR Hungary on 2026 fees",
       notes="2026 fees HUF 22–219/kg by material (Decree 33/2025), from secondary sources."),
    _p("AT", "packaging", "fees_in_force", "Producers license packaging with a collection system; ARA charges household packaging per kg by material (plastic €1.04/kg in 2026, unchanged for 2027).", pro_name="ARA", source_url="https://www.ara.at/uploads/Dokumente/Tarifbl%C3%A4tter/ARA-tariff-rates-2026.pdf", source_label="ARA List of Tariff Rates 2026 (ara.at)"),
    _p("BE", "packaging", "fees_in_force", "Producers pay Fost Plus (household) per kg by material and color in 2026, from €0.05/kg (aluminium ≥50 µm) to €2.21/kg (PP and other films) for recycled streams, and €4.42/kg for non-recyclable packaging.", pro_name="Fost Plus", source_url="https://www.fostplus.be/en/media/1930/download", source_label="Fost Plus, Green Dot rates 2026 (fostplus.be)"),
    _p("CZ", "packaging", "fees_in_force", "Producers pay EKO-KOM per kg by material under its 2026 price list "
       "(rigid plastics CZK 15.84/kg), less for recycled PET.", pro_name="EKO-KOM",
       source_url="https://www.ekokom.cz/wp-content/uploads/2025/11/Price_list_valid_from_1_1_2026.pdf",
       source_label="EKO-KOM price list valid from 1 January 2026"),
    _p("FI", "packaging", "fees_in_force", "Producers pay Rinki per kg, graded by recyclability class (consumer plastic packaging €0.21–0.36/kg in 2026).", pro_name="Rinki", source_url="https://rinkiin.fi/app/uploads/2026/09/2026-Hinnasto-SPT.pdf", source_label="Suomen Pakkaustuottajat (Rinki), hinnasto 2026 (rinkiin.fi)"),
    _p("LU", "packaging", "fees_in_force", "Producers pay Valorlux per kg by material and color (PET bottles €0.25–0.49/kg in 2026, €0.28–0.57/kg in 2027).", pro_name="Valorlux", source_url="https://www.valorlux.lu/media/ea7f3361-3412-43cf-b63b-e93370830938/green-dot-tariffs-2027detailed.pdf", source_label="Valorlux, Green Dot tariffs 2027 (detailed reporting), 2026 column (valorlux.lu)"),
    _p("PT", "packaging", "fees_in_force", "Producers pay Sociedade Ponto Verde per kg by material (plastics €0.54/kg), with 10% off for packaging that meets all eco-modulation criteria.", pro_name="Sociedade Ponto Verde", source_url="https://www.pontoverde.pt/wp-content/uploads/2026/06/Tabela-VPV-2026.pdf", source_label="Sociedade Ponto Verde, Tabela VPV 2026 (pontoverde.pt)"),
    _p("SK", "packaging", "fees_in_force", "Producers contract with a producer responsibility organization (e.g. NATUR-PACK, ENVI-PAK); per-material rates are not published, and NATUR-PACK sends its price list on request.", source_url="https://www.naturpack.sk/sluzby/vyrobcovia/ako-sa-stat-klientom/", source_label="NATUR-PACK, Ako sa stať klientom"),
    _p("SI", "packaging", "fees_in_force", "Producers pay one of several packaging schemes, which don't publish tariffs; a single designated scheme cleared the Constitutional Court in January 2026 but isn't running yet.", source_url="https://podcrto.si/the-problems-with-plastics-slovenia-risks-eu-fines-while-the-new-epr-regulation-is-under-constitutional-review-part-2/", source_label="Pod črto on Slovenia's EPR regulation", confidence="web_checked"),
    _p("GR", "packaging", "fees_in_force", "Producers join HERRCO under a one-year contract and pay published per-tonne contributions (plastics €70.50/t, paper €55.50/t) plus a per-unit fee.", pro_name="HERRCO", source_url="https://www.herrco.gr/wp-content/uploads/2026/05/ΣΥΜΒΑΣΗ-ΣΥΝΕΡΓΑΣΙΑΣ-V-25.1.doc", source_label="HERRCo (EEAA) Participation Contract V25.1, Annex B1"),
    _p("MT", "packaging", "fees_in_force", "Producers pay GreenPak (or another licensed scheme) member fees by quantity placed on the market; packaging rates aren't published.", source_url="https://www.pro-e.org/Financing_malta.html", source_label="PRO Europe, financing in Malta", confidence="web_checked"),
    _p("CY", "packaging", "fees_in_force", "Green Dot Cyprus is the only approved packaging system; contributions depend on material and quantity and are quoted on request.", source_url="https://lappa.org/guides/epr/cyprus-epr/", source_label="Lappa, Cyprus EPR guide", confidence="web_checked"),
    _p("EE", "packaging", "fees_in_force", "Producers pay a recovery organization; ETO, one of them, publishes 2026 fees per tonne (mono-material plastic sales packaging €230/t, ex VAT).", pro_name="ETO", source_url="https://www.eto.ee/pakendiettevotjale/teenustasud/", source_label="ETO teenustasud 2026"),
    _p("LT", "packaging", "fees_in_force", "Producers pay a licensed scheme; Gamtos ateitis publishes 2027 rates per tonne (recyclable plastic €545/t, non-recyclable packaging €1,034/t).", pro_name="Gamtos ateitis", source_url="https://gamtosateitis.lt/tvarkymo-ikainiai/", source_label="Gamtos ateitis, Atliekų tvarkymo įkainiai"),
    _p("LV", "packaging", "fees_in_force", "Producers join an approved recovery system or pay the natural resources tax per kg (plastics €1.25/kg).", source_url="https://likumi.lv/ta/id/124707-dabas-resursu-nodokla-likums", source_label="Dabas resursu nodokļa likums, Annex 7"),
    _p("BG", "packaging", "fees_in_force", "Producers pay a recovery organization; Ecopack publishes per-kg contributions (other plastics €0.125/kg in 2026, €0.135/kg from 1 January 2027).", pro_name="Ecopack", source_url="https://www.ecopack.bg/bg/za-chlenove/ceni-i-tyrgovska-politika", source_label="Ecopack Bulgaria, Цени и търговска политика"),
    _p("HR", "packaging", "fees_in_force", "Producers whose packaging is not in an approved organization's system pay the Environmental Protection Fund a statutory fee per tonne (PET €54.42/t) until the Fund sets its own rates.", source_url="https://narodne-novine.nn.hr/clanci/sluzbeni/2024_11_137_2258.html", source_label="Uredba NN 137/2024, Art. 10(1)(7)"),
    _p("RO", "packaging", "fees_in_force", "Producers transfer their obligations to a licensed OIREP, each setting its own rates; missed targets cost 2 lei/kg in Environment Fund contributions.", source_url="https://legislatie.just.ro/Public/DetaliiDocumentAfis/185996", source_label="OUG 196/2005 privind Fondul pentru mediu, Art. 9(1)(d) and (v)"),
    _p("UK", "packaging", "fees_in_force",
       "PackUK confirmed 2026/27 fees on Nov 25, 2026 (amber plastic £505/t); notices of liability go out from "
       "late November 2026.", pro_name="PackUK", recheck_days=60,
       source_url="https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027",
       source_label="PackUK confirmed fees 2026 to 2027 (GOV.UK)"),
    _p("TR", "packaging", "fees_in_force",
       "Producers pay the 2026 recovery contribution fee (GEKAP) per kg, unless an authorized scheme meets their "
       "recovery obligation.",
       source_url="https://webdosya.csb.gov.tr/v2/cygm/2025/12/TBL-33123gekap-20261-2-20251230105416.pdf",
       source_label="GEKAP Tebliğ 2026/1 (Resmî Gazete, 30 Dec 2025)"),
    _p("NO", "packaging", "fees_in_force", "Producers pay Grønt Punkt Norge fees per kg (plastic, paper) or per "
       "unit (glass, cans); household plastic is NOK 6.00/kg.", pro_name="Grønt Punkt Norge",
       source_url="https://www.grontpunkt.no/medlemskap/vederlagssatser", source_label="Grønt Punkt Norge vederlagssatser",
       notes="Page states no year; detailed list is members-only. No rates loaded."),

    # ── Europe: textiles ─────────────────────────────────────────────────────────────────────────
    _p("FR", "textiles", "fees_in_force",
       "Producers pay Refashion a fee per piece by garment type (2026: €0.03–0.17 for adult clothing), with a "
       "durability bonus now and an ultra-fast-fashion malus from 2027.",
       pro_name="Refashion", confidence="verified", next_date="2027-01-01",
       next_step="Ultra-fast-fashion malus starts.",
       source_label="Refashion barèmes éco-contribution 2026",
       source_url="https://media-pro.refashion.fr/2025/11/refashion_baremes_eco-contribution_2026_vdef.pdf"),
    _p("NL", "textiles", "fees_in_force",
       "Producers pay Stichting UPV Textiel €0.24 per kg of textiles placed on the Dutch market in 2026, settled "
       "against actual sales each April.", pro_name="Stichting UPV Textiel", confidence="verified",
       source_label="Stichting UPV Textiel, producers", source_url="https://www.stichtingupvtextiel.nl/producenten/"),
    _p("HU", "textiles", "fees_in_force",
       "Textiles are in MOHU's EPR system: producers pay a fee per kg, invoiced quarterly.", pro_name="MOHU",
       source_url="https://eprhungary.com/blog/hungary-epr-fees-and-costs", source_label="EPR Hungary, 2026 fee table",
       notes="2026: textile products HUF 164/kg, textile packaging HUF 148/kg (PwC tax summary agrees). Decree "
             "basis cited as 33/2025 or 80/2023; annex not read."),
    _p("LV", "textiles", "fees_in_force",
       "Textile EPR has run since Jul 1, 2024: producers join a licensed scheme or pay the natural resources tax.",
       source_url="https://gramta.com/articles/epr-latvia", source_label="Gramta on Latvia's natural resources tax",
       notes="Scheme fee reported ~€0.13/kg; tax outside schemes €0.50/kg. Not read at primary source."),
    _p("ES", "textiles", "proposed",
       "A royal decree on textile and footwear EPR cleared EU review in August 2026 and is expected to be adopted "
       "in December 2026; no fees are set.", recheck_days=30,
       source_url="https://technical-regulation-information-system.ec.europa.eu/en/notification/27983",
       source_label="TRIS notification 2026/0266/ES"),
    _p("IT", "textiles", "proposed",
       "Italy's textile EPR decree was approved by the Unified Conference on Jul 23, 2026 and awaits final "
       "sign-off; CORIT would coordinate the schemes.", recheck_days=60,
       source_url="https://resourcemedia.eco/newsfeed/italys-textile-epr-rules-move-closer-to-final-approval",
       source_label="Resource Media on Italy's textile EPR decree"),
    _p("DE", "textiles", "proposed",
       "Germany has a ministry policy paper (Mar 2026) but no draft textile EPR law yet; no fees are set.",
       recheck_days=60,
       source_url="https://erp-recycling.org/news-and-events/2026/10/textile-epr-draft-expected/",
       source_label="ERP on Germany's expected textile EPR draft"),

    # ── Americas (outside the US) ────────────────────────────────────────────────────────────────
    _p("CA", "packaging", "fees_in_force",
       "Packaging EPR is provincial: Ontario's producers have funded all residential recycling since Jan 1, 2026, "
       "and BC has run Recycle BC since 2014 (2026 rates loaded); PROs set the fees.",
       source_url="https://www.dlapiper.com/en/insights/publications/2026/09/epr-across-north-america",
       source_label="DLA Piper, EPR across North America (Sep 2026)"),
    _p("CL", "packaging", "fees_in_force",
       "Under Ley REP, producers pay a management scheme such as ReSimple per tonne; 2026 rates rose by up to "
       "166%.", pro_name="ReSimple",
       source_url="https://resimple.cl/empresas/tarifas/", source_label="ReSimple Tarifario 2026",
       confidence="verified",
       notes="ReSimple household 2026 rates loaded (UF/t). Other schemes (e.g. PROREP) not captured."),
    _p("CO", "packaging", "fees_in_force",
       "Producers meet recovery targets through collective or individual plans (Resolution 1407); scheme fees "
       "are set privately and not published.",
       source_url="https://www.enhesa.com/resources/article/exploring-diverse-approaches-to-epr-in-latin-america/",
       source_label="Enhesa on EPR in Latin America", confidence="unverified"),
    _p("UY", "packaging", "fees_in_force",
       "Under Plan Vale, producers and importers of non-returnable packaging must register (enforced from May 2, "
       "2026) and fund recovery, with a deposit-refund for beverage containers coming.",
       source_url="https://www.gub.uy/ministerio-ambiente/comunicacion/noticias/gobierno-industrias-aceleran-plan-vale-inversiones-millonarias",
       source_label="Ministerio de Ambiente on Plan Vale",
       notes="Contribution rates not found; enforcement date from TÜV summary."),
    _p("MX", "packaging", "enacted",
       "The General Circular Economy Law (January 2026) sets up producer responsibility, but its rules and fees "
       "aren't issued yet.", checked_on="2026-11-11",
       source_label="Mexico country profile (Claude Docs, 11 Nov 2026)"),
    _p("BR", "packaging", "fees_in_force",
       "Producers buy recycling certificates at market prices to meet reverse-logistics targets (Decree "
       "12.688).", checked_on="2026-11-18",
       source_label="Decree 11.413/2023 (recycling certificates)",
       source_url="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/decreto/d11413.htm"),

    # ── Asia-Pacific ─────────────────────────────────────────────────────────────────────────────
    _p("JP", "packaging", "fees_in_force",
       "Producers pay JCPRA recycling fees per kg; the plastic rate rises to ¥74/kg in FY2027.",
       pro_name="JCPRA", checked_on="2026-11-16",
       source_label="JCPRA recycling fee schedule, FY2027 (approved 27 Oct 2026)",
       source_url="https://www.jcpra.or.jp/Portals/0/tokuji/tanka/r09/r09itakutanka.pdf"),
    _p("IN", "packaging", "fees_in_force",
       "Producers buy EPR certificates for plastic packaging, trading near the floor price.", checked_on="2026-11-11",
       source_label="Down To Earth, 'Plastic regime needs transparency' (Sep 2026)",
       source_url="https://www.downtoearth.org.in/waste/plastic-regime-needs-transparency"),
    _p("KR", "packaging", "fees_in_force",
       "Producers pay recycling contributions per kg through recycling cooperatives, at rates set yearly; "
       "national rate tables aren't captured yet.",
       source_url="https://recore-circpack.veolia.com/national-and-local-reports/asia-oceania/south-korea/",
       source_label="Veolia ReCore on Korea's packaging EPR",
       notes="Press (Hankook Ilbo, Dec 2025): film/sheet resin ~KRW 379/kg, clear PET ~KRW 162/kg; 2026 rates "
             "indexed +2.5%. Official 2026 notice not found; no rates loaded."),
    _p("KR", "electronics", "fees_in_force",
       "Since January 2026 EPR covers all electrical and electronic products; producers pay recycling "
       "cooperative fees, which aren't published as a public schedule.",
       source_url="https://enviliance.com/regions/east-asia/kr/report_13678",
       source_label="Enviliance on Korea's 2026 EPR expansion"),
    _p("TW", "packaging", "fees_in_force",
       "Producers and importers pay recycling, clearance and disposal fees per kg into the national recycling "
       "fund; container rates were put out for revision in April 2026.",
       source_url="https://recycle.epa.gov.tw/en/NAV04Content.htm", source_label="Taiwan Ministry of Environment, recycling system",
       notes="2026 handbook rates loaded for PET A, aluminium, steel, sealed paper cartons; other classes and "
             "plastic sheet (NT$10.2/kg PET from Jul 2025) not loaded."),
    _p("TW", "electronics", "fees_published",
       "New electronics recycling fees take effect Jan 1, 2027, with lower rates for products with compliant "
       "recycled plastic.", next_date="2027-01-01",
       source_url="https://enviliance.com/regions/east-asia/tw/report_17219",
       source_label="Enviliance on Taiwan's electronics fee increase"),
    _p("MY", "packaging", "proposed",
       "Packaging EPR starts on a voluntary basis in 2026 and is due to become mandatory by 2030; no fees are set.",
       source_url="https://enviliance.com/regions/southeast-asia/my/report_14272",
       source_label="Enviliance on Malaysia's packaging EPR"),
    _p("ID", "packaging", "enacted",
       "Producers are asked to cut their packaging waste 30% by 2029 (Regulation 75/2019); a mandatory "
       "fee-based scheme is planned but not issued.",
       source_url="https://rkcmpd-eria.org/extended-producer-responsibility/legal-framework/indonesia",
       source_label="ERIA, EPR legal framework in Indonesia"),
    _p("PH", "packaging", "enacted",
       "Large companies must recover or offset 60% of their plastic packaging footprint in 2026 (80% from "
       "2028); the cost is recovery or offset credits, not a fee.",
       source_url="https://foodpackagingforum.org/news/philippines-steps-up-enforcement-of-plastic-packaging-recovery-requirements",
       source_label="Food Packaging Forum on Philippine enforcement"),
    _p("AU", "packaging", "proposed", "Australia has no mandatory packaging EPR fee; a crossbench bill for a national scheme went to a Senate inquiry in May 2026, and the government hasn't committed.", source_url="https://tuv.com/ae-en/market-access-services/regulations-and-standards/australia-extended-producer-responsibility-scheme-for-packaging-no-time-to-waste-6084", source_label="TÜV on the EPR Scheme for Packaging (No Time to Waste) Bill 2026", confidence="web_checked"),

    # ── Africa ───────────────────────────────────────────────────────────────────────────────────
    _p("KE", "packaging", "enacted",
       "EPR regulations (2024) require producers to join a compliance scheme such as KEPRO; on Jun 26, 2026 NEMA "
       "ruled KEPRO's KSh 150-per-item fee non-compliant and ordered a revised fee structure, not yet published.",
       recheck_days=30, pro_name="KEPRO",
       source_url="https://www.kenyans.co.ke/news/124662-nema-orders-review-epr-fee-collection-over-compliance-concerns",
       source_label="Kenyans.co.ke on NEMA's KEPRO fee order",
       notes="Outlets differ on whether collection was suspended or only put under review. No update found after "
             "late June 2026; check NEMA and KEPRO."),

    # ── United States: furniture, paint, carpet, electronics ─────────────────────────────────────
    _p("US-CA", "furniture", "fees_in_force",
       "Retailers collect an $18 recycling fee per mattress (since Apr 1, 2026) for the Mattress Recycling Council; "
       "carpet makers pay a CARE assessment per square yard.",
       source_url="https://mattressrecyclingcouncil.org/2026-california-mattress-recycling-fee-adjustment/",
       source_label="Mattress Recycling Council", notes="CARE carpet 2026 assessment conflicting ($0.68–1.49/sq yd)."),
    _p("US-CT", "furniture", "fees_in_force",
       "Retailers collect a $19.50 recycling fee per mattress from Oct 1, 2026 for the Mattress Recycling Council.",
       source_url="https://mattressrecyclingcouncil.org/new-recycling-fee-set-for-connecticut/",
       source_label="Mattress Recycling Council"),
    _p("US-RI", "furniture", "fees_in_force",
       "Retailers collect a $22.50 recycling fee per mattress (since Jan 1, 2026) for the Mattress Recycling Council.",
       source_url="https://mattressrecyclingcouncil.org/2026-rhode-island-recycling-fee-adjustment/",
       source_label="Mattress Recycling Council"),
    _p("US-OR", "furniture", "fees_in_force",
       "Retailers collect a $22.50 stewardship assessment per mattress for the Mattress Recycling Council.",
       source_url="https://www.oregon.gov/deq/recycling/Documents/MRC090326slides.pdf",
       source_label="MRC budget slides, Oregon DEQ (Sep 2026)"),
] + [
    _p("SE", "packaging", "fees_in_force",
       "Producers pay NPA (or another approved producer responsibility organization) per kg by material and recyclability (household plastic SEK 13.40–19.56/kg in 2026, unchanged for 2027).", pro_name="NPA",
       source_url="https://admin.npa.se/wp-content/uploads/2026/12/Forpackningsavgifter-2026-och-2027-version-20261130-01-SWE.pdf",
       source_label="NPA, Förpackningsavgifter 2026 och 2027 (decided 30 Nov 2026, npa.se)"),
    _p("DK", "packaging", "fees_in_force",
       "Producer responsibility for packaging has applied since Oct 1, 2025: register with Dansk Producentansvar and join a producer responsibility organization, which sets its own prices.",
       source_url="https://www.retsinformation.dk/eli/lta/2026/851",
       source_label="BEK nr 851 af 28/09/2026 om supplerende bestemmelser til forordning om emballage og emballageaffald (retsinformation.dk), §§ 15, 31, 77"),
] + [
    _p(st, "chemicals", "fees_in_force",
       f"PaintCare charges {lo}–{hi} per container of paint, built into the retail price{extra}.",
       source_url="https://www.paintcare.org/fee", source_label="PaintCare fee page", confidence="verified",
       next_date="2027-05-01" if extra else None, next_step="PaintCare fees rise." if extra else None)
    for st, lo, hi, extra in [
        ("US-CA", "$0.30", "$1.50", "; rising May 1, 2027"), ("US-CO", "$0.50", "$2.25", ""),
        ("US-CT", "$0.50", "$2.25", ""), ("US-DC", "$0.30", "$1.60", ""), ("US-IL", "$0.45", "$1.95", ""),
        ("US-ME", "$0.50", "$2.00", ""), ("US-MD", "$0.50", "$2.25", ""), ("US-MN", "$0.49", "$1.99", ""),
        ("US-NY", "$0.45", "$1.95", ""), ("US-OR", "$0.45", "$1.95", "; rising May 1, 2027"),
        ("US-RI", "$0.35", "$1.60", ""), ("US-VT", "$0.65", "$2.45", ""), ("US-WA", "$0.65", "$2.75", "")]
]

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


def _p(jurisdiction, category, stage, summary, *, source_url=None, source_label=None, checked_on=C,
       confidence="web_checked", recheck_days=90, next_step=None, next_date=None, pro_name=None, bill=None,
       notes=None):
    return {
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
    _u("EU", "batteries", "fees_in_force",
       "The EU Batteries Regulation (2023/1542) has required producer responsibility for all batteries since "
       "Aug 18, 2025; fees are set by national schemes.", recheck_days=365),
    _u("EU", "vehicles", "fees_in_force",
       "The End-of-Life Vehicles Directive requires producers to take back vehicles at no cost to the last "
       "owner; a replacement regulation is in negotiation.", recheck_days=365),

    # ── United States: packaging ─────────────────────────────────────────────────────────────────
    _p("US-CA", "packaging", "pro_approved",
       "Circular Action Alliance is the approved PRO; its program plan, with one 2027 fee rate per material, "
       "awaits CalRecycle approval, due by Jan 1, 2027.",
       next_step="First fee payment due Mar 1, 2027, once the plan is approved.", next_date="2027-03-01",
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
       source_url="https://epratlas.com/washington/", source_label="EPR Atlas, Washington",
       notes="Rates in secondary sources ($0.01/lb rigid plastic, $0.03/lb flexible) not yet read at CAA."),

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
       "Producers pay Citeo (or Léko) per kg by material; Citeo Pro starts charging for business packaging on "
       "Jan 1, 2027.", next_date="2027-01-01", pro_name="Citeo", checked_on="2026-11-18",
       next_step="Citeo Pro starts charging for business (professional) packaging.",
       source_label="France country profile (Claude Docs, 18 Nov 2026)",
       source_url="https://www.citeo.com/le-mag/economie-circulaire-et-rep-ce-qui-change-en-2026/",
       notes="GAP: Citeo household paper/board 2026 rate not loaded; secondary sources conflict (€0.108–0.26/kg). "
             "Read the official barème."),
    _p("DE", "packaging", "fees_in_force",
       "Producers license packaging with a dual system at privately negotiated rates, pay the single-use "
       "plastics fund levy, and four cities tax takeaway packaging.", checked_on="2026-11-18",
       source_label="Germany country profile (Claude Docs, 18 Nov 2026)",
       source_url="https://claude.ai/artifact/UfSDGF8fitp6nRKc8ZJYjB",
       notes="Potsdam's rate (reported €0.50 like the others) not yet read in its statute."),
    _p("ES", "packaging", "fees_in_force",
       "Producers pay Ecoembes per kg; its 2027 rates were published Jul 2, 2026, and Spain also taxes "
       "non-recycled plastic packaging at €0.45/kg.", pro_name="Ecoembes",
       source_url="https://ecoembesempresas.com/en/prices", source_label="Ecoembes prices",
       notes="2026 rates: aggregators give PET other bottles ~€0.26/kg, paper €0.115/kg; not read at Ecoembes."),
    _u("IT", "packaging", "fees_in_force",
       "Producers pay CONAI's environmental contribution per tonne by material, collected on the first "
       "transfer of packaging.", pro_name="CONAI",
       source_url="https://www.conai.org/download/guida-al-contributo-ambientale-2026/"),
    _u("NL", "packaging", "fees_in_force",
       "Producers pay Verpact's waste management contribution per kg by material.", pro_name="Verpact",
       source_url="https://www.verpact.nl/nl/tarieven"),
    _u("IE", "packaging", "fees_in_force",
       "Producers above the threshold join Repak and pay fees per tonne by material.", pro_name="Repak",
       source_url="https://repak.ie/"),
    _p("PL", "packaging", "fees_in_force",
       "Producers pay a product fee on missed recycling targets and the outlet collects a till charge on "
       "takeaway cups and containers; a full packaging EPR reform is still pending.",
       checked_on="2026-11-18", source_label="Poland country profile (Claude Docs, 18 Nov 2026)",
       source_url="https://claude.ai/artifact/F4frTCPVGZHQjHjCyNvN11"),
    _p("HU", "packaging", "fees_in_force",
       "Producers pay MOHU, the state concession operator, an EPR fee per kg by material code, invoiced "
       "quarterly.", pro_name="MOHU",
       source_url="https://eprhungary.com/blog/hungary-epr-fees-and-costs", source_label="EPR Hungary on 2026 fees",
       notes="2026 fees HUF 22–219/kg by material (Decree 33/2025), from secondary sources."),
    _u("AT", "packaging", "fees_in_force", "Producers license packaging with a collection system such as ARA and pay per kg.",
       pro_name="ARA"),
    _u("BE", "packaging", "fees_in_force", "Producers pay Fost Plus (household) or Valipac (business) per kg.",
       pro_name="Fost Plus"),
    _u("CZ", "packaging", "fees_in_force", "Producers pay EKO-KOM per kg by material.", pro_name="EKO-KOM"),
    _u("FI", "packaging", "fees_in_force", "Producers pay Rinki per kg by material.", pro_name="Rinki"),
    _u("LU", "packaging", "fees_in_force", "Producers pay Valorlux per kg by material.", pro_name="Valorlux"),
    _u("PT", "packaging", "fees_in_force", "Producers pay a licensed scheme such as Sociedade Ponto Verde per kg.",
       pro_name="Sociedade Ponto Verde"),
    _u("SK", "packaging", "fees_in_force", "Producers pay a licensed producer responsibility organization per kg."),
    _u("SI", "packaging", "fees_in_force", "Producers pay a licensed packaging scheme per kg."),
    _u("GR", "packaging", "fees_in_force", "Producers pay a licensed scheme such as HERRCO per kg.", pro_name="HERRCO"),
    _u("MT", "packaging", "fees_in_force", "Producers pay a licensed scheme such as GreenPak per kg.", pro_name="GreenPak"),
    _u("CY", "packaging", "fees_in_force", "Producers pay Green Dot Cyprus per kg.", pro_name="Green Dot Cyprus"),
    _u("EE", "packaging", "fees_in_force", "Producers pay a packaging recovery organization per kg, or the packaging excise."),
    _u("LT", "packaging", "fees_in_force", "Producers pay a licensed packaging scheme, or the pollution tax if they don't."),
    _u("LV", "packaging", "fees_in_force", "Producers pay a licensed scheme, or the natural resources tax if they don't."),
    _u("BG", "packaging", "fees_in_force", "Producers pay a recovery organization such as Ecopack, or the product fee if they don't."),
    _u("HR", "packaging", "fees_in_force", "Producers pay packaging fees to the Environmental Protection and Energy Efficiency Fund."),
    _u("RO", "packaging", "fees_in_force", "Producers pay a licensed scheme (OIREP), or the Environment Fund contribution if they miss targets."),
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
    _u("NO", "packaging", "fees_in_force", "Producers pay Grønt Punkt Norge per kg by material.",
       pro_name="Grønt Punkt Norge"),

    # ── Europe: textiles ─────────────────────────────────────────────────────────────────────────
    _p("FR", "textiles", "fees_in_force",
       "Producers pay Refashion per item, with a durability bonus and an ultra-fast-fashion malus coming.",
       pro_name="Refashion", checked_on="2026-11-16",
       source_label="EU Textile EPR Briefing deck (16 Nov 2026)",
       source_url="https://claude.ai/artifact/TZgPVpWpgQ6BxDrTESU6Ms"),
    _p("NL", "textiles", "fees_in_force",
       "Producers pay STUPV per kg of textiles placed on the market.", pro_name="STUPV", checked_on="2026-11-16",
       source_label="EU Textile EPR Briefing deck (16 Nov 2026)",
       source_url="https://claude.ai/artifact/TZgPVpWpgQ6BxDrTESU6Ms"),
    _p("HU", "textiles", "fees_in_force",
       "Textiles are in MOHU's EPR system: producers pay a fee per kg, invoiced quarterly.", pro_name="MOHU",
       source_url="https://cogma.hu/en/blog/epr-fee-hungary-2026.html", source_label="Cogma on Hungary's 2026 EPR fees",
       notes="Sources give 148 or 164 HUF/kg for textiles; unresolved."),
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
       "and BC has run Recycle BC since 2014; PROs set the fees.",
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
    _u("UY", "packaging", "fees_in_force",
       "Under the packaging law (17.849), producers and importers fund the national packaging plan through a "
       "levy."),
    _p("MX", "packaging", "enacted",
       "The General Circular Economy Law (January 2026) sets up producer responsibility, but its rules and fees "
       "aren't issued yet.", checked_on="2026-11-11",
       source_label="Mexico country profile (Claude Docs, 11 Nov 2026)"),
    _p("BR", "packaging", "fees_in_force",
       "Producers buy recycling certificates at market prices to meet reverse-logistics targets (Decree "
       "12.688).", checked_on="2026-11-18",
       source_label="Brazil country profile (Claude Docs, 18 Nov 2026)",
       source_url="https://claude.ai/artifact/CYzNACVGwxnZ2m6TyXt1h2"),

    # ── Asia-Pacific ─────────────────────────────────────────────────────────────────────────────
    _p("JP", "packaging", "fees_in_force",
       "Producers pay JCPRA recycling fees per kg; the plastic rate rises to ¥74/kg in FY2027.",
       pro_name="JCPRA", checked_on="2026-11-16",
       source_label="Japan country profile (Claude Docs, 16 Nov 2026)",
       source_url="https://claude.ai/artifact/C5Mv3yTRtjJtVyXN6AmmMj"),
    _p("IN", "packaging", "fees_in_force",
       "Producers buy EPR certificates for plastic packaging, trading near the floor price.", checked_on="2026-11-11",
       source_label="India country profile (Claude Docs, 11 Nov 2026)",
       source_url="https://claude.ai/artifact/SqCATvu3pjcBKXhHFC3RiJ"),
    _p("KR", "packaging", "fees_in_force",
       "Producers pay recycling contributions per kg through recycling cooperatives, at rates set yearly; "
       "national rate tables aren't captured yet.",
       source_url="https://recore-circpack.veolia.com/national-and-local-reports/asia-oceania/south-korea/",
       source_label="Veolia ReCore on Korea's packaging EPR",
       notes="Plastic toys joined Jan 2026 at a KRW 343/kg standard cost. Check KORA / ministry notices (Korean)."),
    _p("KR", "electronics", "fees_in_force",
       "Since January 2026 EPR covers all electrical and electronic products; producers pay recycling "
       "cooperative fees, which aren't published as a public schedule.",
       source_url="https://enviliance.com/regions/east-asia/kr/report_13678",
       source_label="Enviliance on Korea's 2026 EPR expansion"),
    _p("TW", "packaging", "fees_in_force",
       "Producers and importers pay recycling, clearance and disposal fees per kg into the national recycling "
       "fund; container rates were put out for revision in April 2026.",
       source_url="https://recycle.epa.gov.tw/en/NAV04Content.htm", source_label="Taiwan Ministry of Environment, recycling system",
       notes="Current per-kg container table not captured; plastic sheet NT$10.2/kg (PET) from Jul 2025."),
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
    _u("AU", "packaging", "proposed",
       "Australia has no mandatory packaging EPR fee; national packaging reform is under way."),

    # ── Africa ───────────────────────────────────────────────────────────────────────────────────
    _p("KE", "packaging", "enacted",
       "EPR regulations (2024) require producers to join a compliance scheme such as KEPRO; in June 2026 NEMA "
       "ordered KEPRO's fee framework suspended and reassessed.", recheck_days=30, pro_name="KEPRO",
       source_url="https://nema.go.ke/extended-producer-responsibility-epr/",
       source_label="NEMA, Extended Producer Responsibility",
       notes="Suspension reported by one aggregator (Jun 26, 2026); confirm at NEMA."),
]

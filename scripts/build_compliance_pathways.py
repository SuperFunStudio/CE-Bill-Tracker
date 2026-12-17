"""Seed the compliance-entity directory and build a compliance_pathway per enacted law.

This is the "now what do I do" rung: it turns the management_model classification
(bills.compliance_details.management, see scripts/extract_management_model.py +
correct_management_model.py) into a concrete next-action a producer can act on —
join THIS PRO / file an individual plan with THIS state / register with the program —
plus the soonest deadline and whether a fee applies.

Two parts, both idempotent:
  1. Upsert the curated ENTITY directory (real PROs + key agencies, slug-keyed).
  2. Rebuild a PATHWAY row per enacted law from its management_model, linking the
     entity by source_url domain (high precision) or material, and snapshotting the
     next future deadline + fee presence.

Usage:
  venv/Scripts/python scripts/build_compliance_pathways.py --test   # print, no writes
  venv/Scripts/python scripts/build_compliance_pathways.py
  venv/Scripts/python scripts/build_compliance_pathways.py --prod-dsn "..."
"""
import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent))

from sqlalchemy import create_engine, text

from app.classification.haiku_classifier import REGION_LABELS  # noqa: E402
from app.config import settings

# --- Curated directory. These are stable real-world bodies; hand-curated for accuracy. ---
ENTITIES = [
    # PROs
    dict(slug="circular-action-alliance", name="Circular Action Alliance", entity_type="pro",
         url="https://circularactionalliance.org",
         registration_url="https://circularactionalliance.org/",  # was /producers (404, audit 2026-06-18)
         jurisdiction_scope="multistate",
         materials=["plastic_packaging", "paper_packaging", "packaging", "paper"],
         description="The packaging & paper-products PRO designated across CA, CO, MD, MN, OR, WA and "
                     "other packaging-EPR states."),
    dict(slug="paintcare", name="PaintCare", entity_type="pro",
         url="https://www.paintcare.org",
         registration_url="https://www.paintcare.org/manufacturers/",
         jurisdiction_scope="multistate", materials=["paint"],
         description="Nonprofit paint stewardship PRO operating every U.S. state paint-EPR program."),
    dict(slug="or-obrc", name="Oregon Beverage Recycling Cooperative (OBRC)", entity_type="pro",
         url="https://www.obrc.com/", registration_url="https://www.obrc.com/",
         jurisdiction_scope="single_state", home_state="OR", materials=None,
         description="Distributor cooperative that runs Oregon's bottle-bill redemption system (BottleDrop)."),
    # Call2Recycle rebranded to "Battery Network" in 2025; the call2recycle.org links now WAF-block
    # bots (audit 2026-06-18). Slug kept stable so existing domain/material routing still resolves.
    dict(slug="call2recycle", name="Battery Network (formerly Call2Recycle)", entity_type="pro",
         url="https://batterynetwork.org",
         registration_url="https://batterynetwork.org/battery-stewardship/",
         jurisdiction_scope="national", materials=["batteries"],
         description="The national battery stewardship PRO (rebranded from Call2Recycle to Battery "
                     "Network); operator for most state battery-EPR programs."),
    dict(slug="mattress-recycling-council", name="Mattress Recycling Council", entity_type="pro",
         url="https://mattressrecyclingcouncil.org",
         registration_url="https://mattressrecyclingcouncil.org/",
         jurisdiction_scope="multistate", materials=["mattresses"],
         description="The mattress-recycling PRO running the Bye Bye Mattress programs (CA, CT, OR, RI)."),
    dict(slug="thermostat-recycling-corp", name="Thermostat Recycling Corporation (TRC)",
         entity_type="pro", url="https://www.thermostat-recycle.org",
         registration_url="https://www.thermostat-recycle.org/",
         jurisdiction_scope="multistate", materials=["thermostats", "mercury"],
         description="Industry PRO collecting mercury-containing thermostats across ~ a dozen states."),
    dict(slug="elv-solutions", name="End of Life Vehicle Solutions (ELVS)", entity_type="pro",
         url="https://www.elvsolutions.org", registration_url="https://www.elvsolutions.org/",
         jurisdiction_scope="national", materials=["auto_switches", "mercury"],
         description="Automaker-funded PRO recovering mercury switches from end-of-life vehicles."),
    dict(slug="med-project", name="MED-Project", entity_type="pro",
         url="https://med-project.org",
         registration_url="https://med-project.org/",  # was /covered-manufacturers/ (404, audit 2026-06-18)
         jurisdiction_scope="multistate", materials=["pharmaceuticals", "medical_sharps"],
         description="Pharmaceutical & sharps take-back PRO operating many drug-stewardship programs."),
    # Mercury-added products: the reporting obligation is the multi-state IMERC clearinghouse (run by
    # NEWMOA), NOT a PRO. Several "no producer obligation" laws actually require an IMERC filing.
    dict(slug="newmoa-imerc", name="IMERC — Interstate Mercury Education & Reduction Clearinghouse (NEWMOA)",
         entity_type="agency", url="https://www.newmoa.org/programs/mercury-clearinghouse/",
         registration_url="https://www.newmoa.org/programs/mercury-clearinghouse/imerc-guidance/report/",
         jurisdiction_scope="multistate",
         materials=["mercury", "mercury_added_products", "lighting", "thermostats"],
         description="Multi-state clearinghouse where producers of mercury-added products (lamps, "
                     "thermostats, switches) file required notifications and sales reports."),
    # California's mercury-product rules (e.g. thermostats) are administered by DTSC, distinct from
    # CalRecycle. Curated separately so CA mercury laws don't get pointed at CalRecycle.
    dict(slug="ca-dtsc", name="California Dept. of Toxic Substances Control (DTSC)", entity_type="agency",
         url="https://dtsc.ca.gov",
         registration_url="https://dtsc.ca.gov/toxics-in-products/mercury-thermostat-requirements/",
         jurisdiction_scope="single_state", home_state="CA", materials=["mercury", "thermostats"],
         description="California agency administering mercury-added product requirements (thermostats, etc.)."),
    dict(slug="carpet-america-recovery-effort", name="Carpet America Recovery Effort (CARE)",
         entity_type="pro", url="https://carpetrecovery.org",
         registration_url="https://carpetrecovery.org/", jurisdiction_scope="multistate",
         materials=["carpet"], description="Carpet stewardship PRO administering California's program."),
    # Agencies (individual-plan / state-run administrators)
    dict(slug="calrecycle", name="CalRecycle (CA Dept. of Resources Recycling & Recovery)",
         entity_type="agency", url="https://calrecycle.ca.gov", registration_url=None,
         jurisdiction_scope="single_state", home_state="CA",
         materials=None, description="California's recycling agency; administers CA's state-run programs."),
    dict(slug="wa-ecology", name="Washington State Department of Ecology", entity_type="agency",
         url="https://ecology.wa.gov", registration_url=None, jurisdiction_scope="single_state",
         home_state="WA", materials=None, description="Washington's environmental agency."),
]

# State environmental/recycling agency that administers EPR / producer-plan filings, for the
# states with enacted individual- or government-run laws. (CA, WA already in ENTITIES above.)
# name, homepage — the "where to start" link; the specific program page varies post-rulemaking.
_AGENCIES = [
    ("ME", "me-dep", "Maine Department of Environmental Protection", "https://www.maine.gov/dep"),
    ("OR", "or-deq", "Oregon Department of Environmental Quality (DEQ)", "https://www.oregon.gov/deq"),
    ("VT", "vt-dec", "Vermont Department of Environmental Conservation", "https://dec.vermont.gov"),
    ("CO", "co-cdphe", "Colorado Dept. of Public Health & Environment (CDPHE)", "https://cdphe.colorado.gov"),
    ("IL", "il-epa", "Illinois Environmental Protection Agency", "https://epa.illinois.gov"),
    ("IN", "in-idem", "Indiana Dept. of Environmental Management (IDEM)", "https://www.in.gov/idem"),
    ("MD", "md-mde", "Maryland Department of the Environment (MDE)", "https://mde.maryland.gov"),
    ("MI", "mi-egle", "Michigan Dept. of Environment, Great Lakes & Energy (EGLE)", "https://www.michigan.gov/egle"),
    ("MN", "mn-mpca", "Minnesota Pollution Control Agency (MPCA)", "https://www.pca.state.mn.us"),
    ("NC", "nc-deq", "North Carolina Department of Environmental Quality", "https://www.deq.nc.gov"),
    ("NJ", "nj-dep", "New Jersey Department of Environmental Protection", "https://dep.nj.gov"),
    ("OK", "ok-deq", "Oklahoma Department of Environmental Quality", "https://www.deq.ok.gov"),
    ("PA", "pa-dep", "Pennsylvania Department of Environmental Protection", "https://www.dep.pa.gov"),
    ("RI", "ri-dem", "Rhode Island Department of Environmental Management", "https://dem.ri.gov"),
    ("SC", "sc-des", "South Carolina Department of Environmental Services", "https://des.sc.gov"),
    ("TX", "tx-tceq", "Texas Commission on Environmental Quality (TCEQ)", "https://www.tceq.texas.gov"),
    ("UT", "ut-deq", "Utah Department of Environmental Quality", "https://deq.utah.gov"),
    ("VA", "va-deq", "Virginia Department of Environmental Quality", "https://www.deq.virginia.gov"),
    ("WI", "wi-dnr", "Wisconsin Department of Natural Resources", "https://dnr.wisconsin.gov"),
    ("WV", "wv-dep", "West Virginia Department of Environmental Protection", "https://dep.wv.gov"),
    ("FL", "fl-dep", "Florida Department of Environmental Protection", "https://floridadep.gov"),
    ("CT", "ct-deep", "Connecticut Dept. of Energy & Environmental Protection (DEEP)", "https://portal.ct.gov/deep"),
    ("DC", "dc-doee", "DC Department of Energy & Environment (DOEE)", "https://doee.dc.gov"),
    ("IA", "ia-dnr", "Iowa Department of Natural Resources", "https://www.iowadnr.gov"),
    # HI's enacted e-waste law (Act 13, 2008 Sp. Sess.) points producers at the DOH e-waste program;
    # the homepage IS the program page, so it doubles as the registration link.
    ("HI", "hi-doh", "Hawaii Department of Health — Electronic Waste Program", "https://health.hawaii.gov/ewaste/"),
]
for _st, _slug, _name, _url in _AGENCIES:
    ENTITIES.append(dict(slug=_slug, name=_name, entity_type="agency", url=_url,
                         registration_url=None, jurisdiction_scope="single_state",
                         home_state=_st, materials=None,
                         description=f"{_st} environmental agency; administers the state's EPR/producer-plan filings."))

# --- EU starter directory (region="EU"). EU-central Regulations apply EU-wide; there is no single
# EU PRO — producers register in each member state's national register. These entities point at the
# authoritative EU guidance / national-register hubs. Per-member-state national PROs are Phase B. ---
EU_ENTITIES = [
    dict(slug="eu-packaging-registers", region="EU",
         name="National Packaging Producer Registers (EU PPWR)", entity_type="agency",
         url="https://environment.ec.europa.eu/topics/waste-and-recycling/packaging-waste_en",
         registration_url="https://environment.ec.europa.eu/topics/waste-and-recycling/packaging-waste_en",
         jurisdiction_scope="multistate",
         materials=["plastic_packaging", "paper_packaging", "packaging", "glass", "metals"],
         description="Under the EU Packaging & Packaging Waste Regulation, producers register and "
                     "report in each member state's national packaging register and meet recycled-content, "
                     "reuse and labelling obligations."),
    dict(slug="eu-weee-registers", region="EU",
         name="National WEEE Registers (EU)", entity_type="agency",
         url="https://environment.ec.europa.eu/topics/waste-and-recycling/waste-electrical-and-electronic-equipment-weee_en",
         registration_url="https://environment.ec.europa.eu/topics/waste-and-recycling/waste-electrical-and-electronic-equipment-weee_en",
         jurisdiction_scope="multistate", materials=["electronics"],
         description="Under the WEEE Directive, EEE producers register in each member state's national "
                     "WEEE register, finance collection/recycling and report quantities placed on market."),
    dict(slug="eu-batteries", region="EU",
         name="EU Batteries Regulation — National Producer Registers", entity_type="agency",
         url="https://environment.ec.europa.eu/topics/waste-and-recycling/batteries_en",
         registration_url="https://environment.ec.europa.eu/topics/waste-and-recycling/batteries_en",
         jurisdiction_scope="multistate", materials=["batteries"],
         description="Under the EU Batteries Regulation, battery producers register in each member "
                     "state and meet due-diligence, carbon-footprint, recycled-content and collection duties."),
    dict(slug="eu-sup", region="EU",
         name="EU Single-Use Plastics — National Measures", entity_type="agency",
         url="https://environment.ec.europa.eu/topics/plastics/single-use-plastics_en",
         registration_url="https://environment.ec.europa.eu/topics/plastics/single-use-plastics_en",
         jurisdiction_scope="multistate", materials=["plastic_packaging", "plastics"],
         description="The Single-Use Plastics Directive is transposed nationally: market restrictions, "
                     "EPR for certain items, labelling and recycled-content rules for bottles."),
    dict(slug="eu-textile-registers", region="EU",
         name="National Textile & Footwear Producer Registers (EU)", entity_type="agency",
         url="https://environment.ec.europa.eu/topics/waste-and-recycling/textiles_en",
         registration_url="https://environment.ec.europa.eu/topics/waste-and-recycling/textiles_en",
         jurisdiction_scope="multistate", materials=["textiles"],
         description="Under the Waste Framework Directive as amended by Directive (EU) 2025/1892, "
                     "producers of textile, textile-related and FOOTWEAR products (Annex IVc, CN 4203 "
                     "and 6401-6405) register in each member state's national register and join a "
                     "producer responsibility organisation. Fees are eco-modulated on ESPR ecodesign "
                     "criteria. Schemes must be operational by 17 April 2028."),
    dict(slug="eu-espr", region="EU",
         name="EU Ecodesign for Sustainable Products (ESPR)", entity_type="agency",
         url="https://commission.europa.eu/energy-climate-change-environment/standards-tools-and-labels/products-labelling-rules-and-requirements/ecodesign-sustainable-products-regulation_en",
         registration_url=None, jurisdiction_scope="multistate", materials=None,
         description="ESPR sets product-specific ecodesign and Digital Product Passport requirements "
                     "via delegated acts; track the delegated acts covering your product groups."),
    dict(slug="eu-commission-env", region="EU",
         name="European Commission — Environment (Circular Economy)", entity_type="agency",
         url="https://environment.ec.europa.eu/topics/circular-economy_en",
         registration_url=None, jurisdiction_scope="multistate", materials=None,
         description="EU circular-economy policy hub; the generic starting point when a measure has no "
                     "dedicated producer register yet."),
]
ENTITIES += EU_ENTITIES

# EU material -> entity slug (the EU analog of MATERIAL_TO_SLUG), for acts without a curated override.
EU_MATERIAL_TO_SLUG = {
    "plastic_packaging": "eu-packaging-registers", "paper_packaging": "eu-packaging-registers",
    "packaging": "eu-packaging-registers", "glass": "eu-packaging-registers",
    "metals": "eu-packaging-registers", "electronics": "eu-weee-registers",
    "batteries": "eu-batteries", "plastics": "eu-sup",
    # Textiles must precede nothing in particular (dict lookup is per-material), but WITHOUT this key
    # Directive 2025/1892 — a textiles/footwear EPR act that also carries packaging materials from the
    # parent WFD — routed to the PPWR packaging register. See _eu_material_slug.
    "textiles": "eu-textile-registers",
}

# --- Foreign national directory (region != US/EU). Foreign acts carry no US-style management_model,
# so they route through build_pathway_foreign: a per-region national producer register / éco-organisme
# hub (so the frontend has an entity to render a link), which scripts/propose_compliance_links.py then
# upgrades to the bill-specific registration page. Wave 1 = FR/JP/UK/DE (EU handled separately). Long-
# tail regions fall back to their bill source_url until curated. ---
FOREIGN_ENTITIES = [
    # France — SYDEREP (ADEME's national producer register) is the hub; per-filière éco-organismes below.
    dict(slug="fr-syderep", region="FR", name="ADEME — Registre SYDEREP (French EPR producer register)",
         entity_type="agency", url="https://www.syderep.ademe.fr/",
         registration_url="https://www.syderep.ademe.fr/", jurisdiction_scope="single_state",
         home_state=None, materials=None,
         description="France's national register where producers declare under each REP filière (managed by ADEME)."),
    dict(slug="fr-citeo", region="FR", name="Citeo (packaging & paper éco-organisme)", entity_type="pro",
         url="https://www.citeo.com/", registration_url="https://www.citeo.com/nous-rejoindre",
         jurisdiction_scope="single_state", home_state=None,
         materials=["packaging", "plastic_packaging", "paper_packaging", "paper"],
         description="Designated éco-organisme for household packaging and graphic paper in France."),
    dict(slug="fr-ecologic", region="FR", name="Ecologic (WEEE & batteries éco-organisme)", entity_type="pro",
         url="https://www.ecologic-france.com/", registration_url="https://www.ecologic-france.com/producteurs",
         jurisdiction_scope="single_state", home_state=None, materials=["electronics", "batteries"],
         description="French éco-organisme for electrical & electronic equipment and batteries."),
    dict(slug="fr-refashion", region="FR", name="Refashion (textiles & footwear éco-organisme)",
         entity_type="pro", url="https://refashion.fr/",
         registration_url="https://refashion.fr/pro/fr/adherer", jurisdiction_scope="single_state",
         home_state=None, materials=["textiles"],
         description="Designated éco-organisme for the clothing, household-linen and footwear REP in France."),
    # Japan — no single register; producers comply via designated corporations per recycling law. METI/MOE hub.
    dict(slug="jp-meti", region="JP", name="METI/MOE — Japan recycling schemes", entity_type="agency",
         url="https://www.meti.go.jp/policy/recycle/", registration_url=None,
         jurisdiction_scope="single_state", home_state=None, materials=None,
         description="Ministry hub for Japan's product-specific recycling laws (containers, appliances, small electronics)."),
    dict(slug="jp-jcpra", region="JP", name="Japan Containers and Packaging Recycling Association (JCPRA)",
         entity_type="pro", url="https://www.jcpra.or.jp/",
         registration_url="https://www.jcpra.or.jp/business/", jurisdiction_scope="single_state",
         home_state=None, materials=["packaging", "plastic_packaging", "paper_packaging", "glass"],
         description="Designated body specified businesses pay into under Japan's Containers & Packaging Recycling Law."),
    # United Kingdom — gov.uk producer-responsibility services (packaging EPR, WEEE via approved schemes).
    dict(slug="uk-producer-responsibility", region="UK", name="GOV.UK — Producer responsibility",
         entity_type="agency", url="https://www.gov.uk/guidance/producer-responsibility-regulations",
         registration_url="https://www.gov.uk/guidance/producer-responsibility-regulations",
         jurisdiction_scope="single_state", home_state=None, materials=None,
         description="UK guidance hub for packaging, WEEE, batteries and ELV producer-responsibility duties."),
    dict(slug="uk-epr-packaging", region="UK", name="GOV.UK — Extended producer responsibility for packaging",
         entity_type="agency", url="https://www.gov.uk/guidance/extended-producer-responsibility-for-packaging-who-is-affected-and-what-to-do",
         registration_url="https://www.gov.uk/guidance/report-packaging-data",
         jurisdiction_scope="single_state", home_state=None,
         materials=["packaging", "plastic_packaging", "paper_packaging"],
         description="UK packaging EPR: obligated producers register and report packaging data via the RPD service."),
    dict(slug="uk-weee", region="UK", name="GOV.UK — WEEE producer responsibility", entity_type="agency",
         url="https://www.gov.uk/guidance/electrical-and-electronic-equipment-eee-producer-responsibility",
         registration_url="https://www.gov.uk/guidance/electrical-and-electronic-equipment-eee-producer-responsibility",
         jurisdiction_scope="single_state", home_state=None, materials=["electronics"],
         description="EEE producers must join an approved WEEE producer compliance scheme (PCS) and register."),
    # Germany — LUCID (packaging register) and stiftung ear (EEE/batteries register).
    dict(slug="de-lucid", region="DE", name="Stiftung Zentrale Stelle Verpackungsregister (LUCID)",
         entity_type="agency", url="https://www.verpackungsregister.org/",
         registration_url="https://lucid.verpackungsregister.org/", jurisdiction_scope="single_state",
         home_state=None, materials=["packaging", "plastic_packaging", "paper_packaging", "glass"],
         description="Germany's mandatory packaging register (VerpackG); producers register in LUCID before selling."),
    dict(slug="de-ear", region="DE", name="stiftung ear (EEE & batteries register)", entity_type="agency",
         url="https://www.stiftung-ear.de/", registration_url="https://www.stiftung-ear.de/en/registration",
         jurisdiction_scope="single_state", home_state=None, materials=["electronics", "batteries"],
         description="Germany's registration authority for electrical equipment (ElektroG) and batteries (BattG)."),
    # Neutral DE hub — the default for German laws with no material-specific register (ELV, waste wood,
    # bio-waste, etc.), so an unresolved baseline doesn't point at the packaging register by mistake.
    dict(slug="de-bmuv", region="DE", name="German Environment Ministry (BMUV) — waste & circular economy",
         entity_type="agency", url="https://www.bmuv.de/themen/wasser-ressourcen-abfall",
         registration_url=None, jurisdiction_scope="single_state", home_state=None, materials=None,
         description="Federal ministry hub for German waste and circular-economy law; starting point where no dedicated register applies."),
    # Single-use plastics fund (EWKFondsG): producers register, report and pay the levy on UBA's DIVID
    # platform, not in LUCID (the packaging register).
    dict(slug="uk-hmrc-ppt", region="UK", name="HM Revenue & Customs — Plastic Packaging Tax",
         entity_type="agency", url="https://www.gov.uk/government/collections/plastic-packaging-tax",
         registration_url="https://www.gov.uk/guidance/register-for-plastic-packaging-tax",
         jurisdiction_scope="single_state", home_state=None, materials=None,
         description="HMRC registration, returns and payment for the UK Plastic Packaging Tax."),
    dict(slug="de-uba-divid", region="DE", name="Umweltbundesamt — Einwegkunststofffonds (DIVID)",
         entity_type="agency", url="https://www.umweltbundesamt.de/ewkf",
         registration_url="https://www.einwegkunststofffonds.de/", jurisdiction_scope="single_state",
         home_state=None, materials=None,
         description="UBA's DIVID platform for the single-use plastics fund: producer registration, annual "
                     "volume reports and levy payment under the EWKFondsG."),
    # India — no PRO / éco-organisme model. Producers, importers and brand owners (PIBOs) register
    # directly with the Central Pollution Control Board on its per-stream EPR portals (one Single
    # Sign-On at epr.cpcb.gov.in). URLs are the ones CPCB itself lists at
    # cpcb.gov.in/all-epr-portals-of-cpcb/. The portals refuse non-Indian traffic, so the link auditor
    # will bucket them as "blocked", not dead.
    dict(slug="in-cpcb-plastic-epr", region="IN", name="CPCB — EPR Portal for Plastic Packaging",
         entity_type="agency", url="https://cpcb.gov.in/all-epr-portals-of-cpcb/",
         registration_url="https://eprplastic.cpcb.gov.in/#/plastic/home",
         jurisdiction_scope="single_state", home_state=None,
         materials=["plastic_packaging", "packaging", "plastics"],
         description="CPCB's centralized portal where plastic-packaging PIBOs register, report category-wise "
                     "quantities, buy EPR certificates and file annual returns."),
    dict(slug="in-cpcb-ewaste-epr", region="IN", name="CPCB — EPR Portal for E-Waste",
         entity_type="agency", url="https://cpcb.gov.in/all-epr-portals-of-cpcb/",
         registration_url="https://eprewaste.cpcb.gov.in", jurisdiction_scope="single_state",
         home_state=None, materials=["electronics"],
         description="CPCB portal for producer registration, EPR targets and returns under the E-Waste Rules."),
    dict(slug="in-cpcb-battery-epr", region="IN", name="CPCB — EPR Portal for Battery Waste",
         entity_type="agency", url="https://cpcb.gov.in/all-epr-portals-of-cpcb/",
         registration_url="https://eprbattery.cpcb.gov.in/", jurisdiction_scope="single_state",
         home_state=None, materials=["batteries"],
         description="CPCB portal for producer registration, EPR targets and returns under the Battery Waste Rules."),
    # Neutral IN hub for laws with no EPR portal (solid-waste rules are enforced by urban local bodies
    # and the state pollution control boards), so they don't point at a stream portal by mistake.
    dict(slug="in-cpcb", region="IN", name="Central Pollution Control Board (CPCB)", entity_type="agency",
         url="https://cpcb.gov.in/", registration_url=None, jurisdiction_scope="single_state",
         home_state=None, materials=None,
         description="India's national pollution-control regulator; runs the EPR portals and issues waste-rule guidance."),
    # First Indian state regulator: enforces Tamil Nadu's own plastic ban (G.O.(Ms) No. 84, 2018).
    # Its site refuses non-Indian traffic, so the link auditor will bucket it as "blocked", not dead.
    dict(slug="in-tnpcb", region="IN", name="Tamil Nadu Pollution Control Board (TNPCB)", entity_type="agency",
         url="https://tnpcb.gov.in/plasticWaste.php", registration_url=None, jurisdiction_scope="single_state",
         home_state=None, materials=None,
         description="Tamil Nadu's state pollution-control board; enforces the state's ban on use-and-throw "
                     "plastics and approves alternatives."),
]
ENTITIES += FOREIGN_ENTITIES

# (region, material) -> foreign entity slug; falls back to FOREIGN_REGION_DEFAULT when no material match.
FOREIGN_MATERIAL_TO_SLUG = {}
for _fe in FOREIGN_ENTITIES:
    for _m in (_fe.get("materials") or []):
        FOREIGN_MATERIAL_TO_SLUG.setdefault((_fe["region"], _m), _fe["slug"])

# Stream routing rule, shared by the US (PRO laws), EU and foreign paths. A law goes to a stream-specific
# body only when its FIRST material tag maps to one and the law isn't horizontal. Scanning every tag for the
# first one that maps let a stray tag decide the route: vehicle and appliance laws carrying an incidental
# plastic_packaging tag went to the packaging registers, and framework laws listing 5-20 streams went to
# whichever stream happened to be listed first (audit 2026-12-10: ~120 misroutes across EU/FR/JP/UK/DE/US).
# Anything else falls back to the neutral hub, which is never wrong, only less specific; landmark laws that
# need a specific body get a curated override.
HORIZONTAL_TAG_COUNT = 5


def stream_tag(mats, maps_to_body):
    """The material tag that decides a law's stream body, or None to use the neutral hub."""
    mats = mats or []
    if not mats or len(mats) >= HORIZONTAL_TAG_COUNT:
        return None
    return mats[0] if maps_to_body(mats[0]) else None


# The generic per-region hub entity used when no material-specific éco-organisme is known.
FOREIGN_REGION_DEFAULT = {"FR": "fr-syderep", "JP": "jp-meti", "UK": "uk-producer-responsibility",
                          "DE": "de-bmuv", "IN": "in-cpcb"}
# Human-readable jurisdiction names for the action_summary framing: the classifier's region names, so
# a newly added region is named here too instead of showing its bare code ("of PL").
FOREIGN_REGION_LABELS = {**REGION_LABELS, "UK": "the United Kingdom", "NL": "the Netherlands"}

# source_url domain -> entity slug (highest-precision link signal)
DOMAIN_TO_SLUG = {
    "paintcare.org": "paintcare",
    "mattressrecyclingcouncil.org": "mattress-recycling-council",
    "thermostat-recycle.org": "thermostat-recycling-corp",
    "batterynetwork.org": "call2recycle",
    "call2recycle": "call2recycle",
    "elvsolutions.org": "elv-solutions",
    "carpetrecovery.org": "carpet-america-recovery-effort",
    "med-project.org": "med-project",
}
# material -> PRO slug, used only for pro_* laws with no domain match
MATERIAL_TO_SLUG = {
    "plastic_packaging": "circular-action-alliance", "paper_packaging": "circular-action-alliance",
    "packaging": "circular-action-alliance", "paper": "circular-action-alliance",
    "batteries": "call2recycle", "paint": "paintcare",
    "mattresses": "mattress-recycling-council", "thermostats": "thermostat-recycling-corp",
    "auto_switches": "elv-solutions", "pharmaceuticals": "med-project",
    "medical_sharps": "med-project", "carpet": "carpet-america-recovery-effort",
}
STATE_AGENCY = {"CA": "calrecycle", "WA": "wa-ecology",
                **{st: slug for st, slug, _n, _u in _AGENCIES}}

# --- Curated overrides: where automated (model + material) resolution is wrong or too coarse. ---
# These are the cases where a human found the authoritative "how to comply" page the classifier
# can't infer — a material-specific program page, or a "no obligation"-classified law that actually
# carries a reporting duty. Two granularities:
#   PROGRAM_PAGES[(state, material)] — generalizes across every law of that material in the state
#                                      (e.g. all RI electronics laws -> RI DEM e-waste page).
#   BILL_OVERRIDES[(state, norm_bill_number)] — pins ONE law, for when (state, material) collides
#                                      (e.g. CA+batteries is BOTH SB-1215/CalRecycle and AB-2440/PRO).
# A match sets basis="manual". BILL_OVERRIDES wins over PROGRAM_PAGES. Each value may set any of:
#   entity_slug, url, action_type, action_summary  (only the keys present are applied).
PROGRAM_PAGES = {
    # HI Act 13 has no management_model -> classifier lands it on "none", but the DOH e-waste program
    # is a real registration path. (state, material) flips every HI electronics law onto it.
    ("HI", "electronics"): dict(
        entity_slug="hi-doh",
        url="https://health.hawaii.gov/ewaste/",
        action_type="register_with_state",
        action_summary="Register your covered electronic devices with Hawaii DOH's e-waste program."),
    ("RI", "electronics"): dict(
        entity_slug="ri-dem",
        url="https://dem.ri.gov/environmental-protection-bureau/land-revitalization-and-sustainable-materials-management/ewaste",
        action_type="register_with_state",
        action_summary="Register your covered electronic products with RI DEM's e-waste program."),
}


def _norm_bn(bn):
    return (bn or "").replace(" ", "").upper()


BILL_OVERRIDES = {
    # Oregon's bottle bill runs through the distributors' cooperative, not packaging EPR (Circular Action
    # Alliance). SB 1520 charges distributors outside the cooperative for redemption.
    ("OR", _norm_bn("SB-1520")): dict(
        entity_slug="or-obrc", action_type="join_pro", has_fee=True,
        action_summary="Beverage distributors either join the Oregon Beverage Recycling Cooperative, which "
                       "runs redemption through BottleDrop, or provide redemption services themselves and "
                       "pay the law's fees; the cooperative reports annually, and canned wine carries a "
                       "refund value from July 1, 2025."),
    # Washington's packaging EPR. Pinned because the bill's management model was wiped by a re-extraction
    # (2026-12-08), which would otherwise drop the PRO on any rebuild.
    ("WA", _norm_bn("SB-5284")): dict(
        entity_slug="circular-action-alliance", action_type="join_pro",
        action_summary="Join Circular Action Alliance and report your packaging."),
    # US EPR laws with no management model on prod but a known, single program body (verified 2026-12-10:
    # MPCA registration 18 Feb 2025; CalRecycle lists CARE as the sole carpet steward; WA DOH lists MED-Project
    # as the sole drug take-back operator since Inmar left on 30 Jun 2026).
    ("CA", _norm_bn("SB-54")): dict(
        entity_slug="circular-action-alliance", action_type="join_pro",
        action_summary="Join Circular Action Alliance, the producer responsibility organization for California's "
                       "SB 54 program, and report the single-use packaging and plastic food service ware you sell "
                       "into the state."),
    ("MN", _norm_bn("HF-3911")): dict(
        entity_slug="circular-action-alliance", action_type="join_pro",
        action_summary="Join Circular Action Alliance, the producer responsibility organization the MPCA "
                       "registered in February 2025, and report your packaging."),
    **{("MD", _norm_bn(bn)): dict(
        entity_slug="paintcare", action_type="join_pro",
        action_summary="Join PaintCare, which runs the state paint stewardship programs, and register the "
                       "architectural paint brands you sell in Maryland.") for bn in ("SB-325", "HB-1")},
    **{("CA", _norm_bn(bn)): dict(
        entity_slug="carpet-america-recovery-effort", action_type="join_pro", has_fee=True,
        action_summary="Join CARE (Carpet America Recovery Effort), California's sole carpet stewardship "
                       "organization, and remit the stewardship assessment on carpet sold in the state.")
       for bn in ("AB-904", "AB-863")},
    **{(st, _norm_bn(bn)): dict(
        entity_slug="thermostat-recycling-corp", action_type="join_pro",
        action_summary="Manufacturers of mercury thermostats fund and run collection through the Thermostat "
                       "Recycling Corporation.")
       for st, bn in (("CA", "AB-2347"), ("CA", "AB-707"), ("NH", "SB-528"), ("VT", "H-515"),
                      ("NY", "A-11392"), ("NY", "S-7458"), ("NY", "A-10284"), ("NY", "A-8596"))},
    ("MT", _norm_bn("HB-26")): dict(
        action_type="monitor",
        action_summary="Repeals Montana's mercury thermostat collection requirement; no producer duty remains."),
    **{("DC", _norm_bn(bn)): dict(
        entity_slug="call2recycle", action_type="join_pro",
        action_summary="Battery producers join a stewardship organization; Call2Recycle runs the District's "
                       "battery stewardship program.")
       for bn in ("B-24-0535", "B-24-0534", "PR-24-0911", "PR-24-0498")},
    **{("WA", _norm_bn(bn)): dict(
        entity_slug="med-project", action_type="join_pro",
        action_summary="Drug manufacturers fund Washington's Safe Medication Return program through MED-Project, "
                       "its only approved program operator.")
       for bn in ("HB-1161", "HB-1422")},
    # Right to repair, not e-waste: the RI electronics program page doesn't apply.
    ("RI", _norm_bn("SB-884")): dict(
        action_type="monitor",
        action_summary="No registration. Original manufacturers of power wheelchair equipment must give "
                       "independent service providers the repair information and tools needed to maintain "
                       "and repair it."),
    ("RI", _norm_bn("HB-5017")): dict(
        action_type="monitor",
        action_summary="No registration. Manufacturers of assistive technology devices, including powered "
                       "wheelchairs, must make documentation, parts, software and software updates available "
                       "to owners and independent repair providers."),
    ("CA", _norm_bn("AB-732")): dict(
        entity_slug="ca-dtsc",
        url="https://dtsc.ca.gov/toxics-in-products/mercury-thermostat-requirements/",
        action_type="register_with_state",
        action_summary="Comply with California DTSC's mercury-added product requirements "
                       "(e.g. thermostat collection)."),
    ("CA", _norm_bn("SB-1215")): dict(
        entity_slug="calrecycle",
        url="https://calrecycle.ca.gov/electronics/embeddedbatteries/noticeguide/",
        action_type="register_with_state",
        action_summary="Follow CalRecycle's embedded-battery requirements for covered "
                       "electronic devices (notice & recycling guide)."),
    ("MA", _norm_bn("H-5112")): dict(
        entity_slug="newmoa-imerc",
        url="https://www.newmoa.org/programs/mercury-clearinghouse/imerc-guidance/report/",
        action_type="register_with_state",
        action_summary="Report your mercury-added lamps/products to IMERC, the multi-state "
                       "mercury clearinghouse (NEWMOA)."),
    ("IL", _norm_bn("SB-2313")): dict(
        entity_slug="call2recycle",
        url="https://batterynetwork.org/recycling-laws-by-state/",
        action_type="join_pro",
        action_summary="Battery producers register with Battery Network (formerly Call2Recycle) "
                       "for the Illinois program."),
    # Found by scripts/propose_compliance_links.py (2026-06-18, verified alive, conf 0.93); was
    # classified "none" with a bare CalRecycle homepage. entity_slug is required to render the link.
    ("CA", _norm_bn("AB-2398")): dict(
        entity_slug="carpet-america-recovery-effort",
        url="https://carpetrecovery.org/carpet-manufacturer-registration-for-the-care-stewardship-plan-for-california-ab-2398/",
        action_type="join_pro",
        action_summary="Carpet manufacturers selling into California must register with and join "
                       "the Carpet America Recovery Effort (CARE) to be covered under its "
                       "CalRecycle-approved carpet stewardship plan and comply with AB 2398."),
    # Found by propose_compliance_links.py (2026-06-18, verified alive, conf 0.95); was a bare
    # CalRecycle homepage. Deep beverage-container distributor/manufacturer registration page.
    ("CA", _norm_bn("SB-1013")): dict(
        entity_slug="calrecycle",
        url="https://calrecycle.ca.gov/bevcontainer/bevdistman/",
        action_type="register_with_state",
        action_summary="Beverage manufacturers and distributors of newly covered containers "
                       "(including wine and distilled spirits) must register with CalRecycle's "
                       "Beverage Container Recycling Program and file distributor reports plus "
                       "CRV/processing-fee payments."),
    # Found by propose_compliance_links.py (2026-06-18, verified alive, conf 0.95). CORRECTS a
    # known mislabel: SB-1143 is a PAINT law previously pointed at CalRecycle; the PRO is PaintCare.
    ("CA", _norm_bn("SB-1143")): dict(
        entity_slug="paintcare",
        url="https://www.paintcare.org/manufacturers/",
        action_type="join_pro",
        action_summary="A paint manufacturer must register its company and brands with PaintCare, "
                       "the designated paint stewardship organization, to comply with California's "
                       "architectural paint stewardship program."),
    # === Layer-3 homepage batch, applied 2026-06-19 (verified links; see compliance_link_proposals_homepage_full.txt) ===
    # CA AB899 — AB 899 (Ch. 627, 2025) amends PRC §14549.7 to raise the Glass Market Development Payment rate, and this is the official CalRecycle .gov program page describing how glass beverage container manufacturers qualify, report, and claim that government-run payment.
    #   verify: [alive] ok  |  confidence=0.74  |  suggested entity: California Department of Resources Recycling and Recovery (CalRecycle) — Glass Market Development Payment (GMDP) Program (agency)
    ("CA", _norm_bn("AB899")): dict(
        url="https://calrecycle.ca.gov/bevcontainer/wine-spirits/",
        action_type="report_to_program",
        action_summary="A California glass beverage container manufacturer that buys in-state recycled glass should file a GMD Determination of Eligibility and submit quarterly Glass Market Development Payment claim/reports to CalRecycle (Statistical Information Section, MarketInformation@calrecycle.ca.gov) under PRC \u00a714549.7 to receive the per-ton payment."),
    # CA SB-1181 — SB-1181 amends the state-run California Tire Recycling Act (manifest/hauler tracking moving to CalRecycle's electronic system); CalRecycle's official tires program page is the authoritative state registration/reporting hub, as there is no designated producer PRO for tires in California.
    #   verify: [alive] ok  |  confidence=0.55  |  suggested entity: California Department of Resources Recycling and Recovery (CalRecycle) (agency)
    ("CA", _norm_bn("SB-1181")): dict(
        url="https://calrecycle.ca.gov/tires/",
        action_type="register_with_state",
        action_summary="Register with CalRecycle's Waste Tire Management Program (e.g., as a waste/used tire hauler obtain a Tire Program ID and use CalRecycle's electronic manifest system under SB-1181), and register a California Tire Fee account with CDTFA to report and remit the tire fee."),
    # CA SB-1723 — This is DPR's official program page implementing FAC 12841.4, which states the section requires every covered pesticide registrant to participate in a recycling program and annually certify compliance to the director.
    #   verify: [redirected] redirected to a different location  |  confidence=0.9  |  suggested entity: California Department of Pesticide Regulation (DPR) (agency)
    ("CA", _norm_bn("SB-1723")): dict(
        url="https://www.cdpr.ca.gov/docs/mill/container_recycling/pest_container.htm",
        action_type="report_to_program",
        action_summary="If you are a registrant of a production agricultural- or structural-use pesticide sold in California in rigid nonrefillable HDPE containers of 55 gallons or less, establish or participate in an ANSI/ASABE S596-compliant recycling program and submit an annual certifying document to the Department of Pesticide Regulation director."),
    # CA SB-212 — This is CalRecycle's official SB 212 'Covered Entities' requirements page, which spells out exactly what sharps producers must do to comply, citing the governing Public Resources Code sections.
    #   verify: [alive] ok  |  confidence=0.92  |  suggested entity: California Department of Resources Recycling and Recovery (CalRecycle) (agency)
    ("CA", _norm_bn("SB-212")): dict(
        entity_slug="med-project",
        url="https://calrecycle.ca.gov/epr/pharmasharps/coveredentities/",
        action_type="join_pro",
        action_summary="A sharps manufacturer (covered entity) must establish and implement a CalRecycle-approved home-generated sharps stewardship program\u2014typically by joining the designated stewardship organization MED-Project\u2014and submit product lists to the Board of Pharmacy plus a stewardship plan, budget, and annual reports to CalRecycle."),
    # CA SB-38 — This is CalRecycle's official registration page stating that distributors and manufacturers must register with the state to meet the program's reporting and payment requirements for beverage containers (glass, metal, plastic).
    #   verify: [alive] ok  |  confidence=0.92  |  suggested entity: California Department of Resources Recycling and Recovery (CalRecycle) (agency)
    ("CA", _norm_bn("SB-38")): dict(
        url="https://www2.calrecycle.ca.gov/BevContainerDetermination/",
        action_type="register_with_state",
        action_summary="Beverage manufacturers and distributors must register with CalRecycle by submitting the Beverage Manufacturer & Distributor Registration Form to meet the reporting and payment requirements of California's Beverage Container Recycling and Litter Reduction Act."),
    # CO HB26-1111 — The CDA Pesticides Program page is the official state agency page administering the HB26-1111 Pesticide Disposal and Recycling Program, explicitly developing rules for product registration and disposal fees for pesticide registrants.
    #   verify: [alive] ok  |  confidence=0.85  |  suggested entity: Colorado Department of Agriculture (CDA), Pesticides Program — Pesticide Disposal and Recycling Program (agency)
    ("CO", _norm_bn("HB26-1111")): dict(
        url="https://ag.colorado.gov/plants/pesticides",
        action_type="register_with_state",
        action_summary="Pesticide producers/registrants must register their products with and pay disposal fees to the Colorado Department of Agriculture's Pesticide Disposal and Recycling Program (Enterprise) created by HB26-1111."),
    # CT HB-7249 — This is the official CT DEEP program page that explicitly states manufacturers must register their brand(s) with DEEP using the ERCC online registration to comply with the CT Electronics Recycling Law (CGS §§22a-629–640).
    #   verify: [alive] ok  |  confidence=0.95  |  suggested entity: Connecticut Department of Energy and Environmental Protection (DEEP) (agency)
    ("CT", _norm_bn("HB-7249")): dict(
        url="https://portal.ct.gov/DEEP/Reduce-Reuse-Recycle/Electronics/Requirements-for-Manufacturers",
        action_type="register_with_state",
        action_summary="Manufacturers of covered electronic devices (computers, monitors, printers, televisions) must register their brands annually with Connecticut DEEP via the Electronics Recycling Coordination Clearinghouse (ERCC) online 'eCycle' registration system and pay the annual registration fee."),
    # FL Fla. Stat. 403.7192 — It is the Florida DEP (state agency) program page that specifically administers and explains the Fla. Stat. 403.7192 manufacturer/marketer 'unit management system' obligation for rechargeable batteries; the statute creates no separate online producer-registration portal or designated PRO.
    #   verify: [blocked] server refused / unavailable  |  confidence=0.8  |  suggested entity: Florida Department of Environmental Protection (DEP) (agency)
    ("FL", _norm_bn("Fla. Stat. 403.7192")): dict(
        url="https://floridadep.gov/waste/permitting-compliance-assistance/content/battery-main-page",
        action_type="file_individual_plan",
        action_summary="A manufacturer or marketer of nickel-cadmium or small sealed lead-acid rechargeable batteries (and products containing them) sold in Florida must implement and operate a 'unit management program' for collection, labeling, and recycling/disposal of the units\u2014done individually, through a representative manufacturers' organization, or by contract\u2014per Fla. Stat. 403.7192 as administered by the Florida DEP."),
    # IN HB-1589 — This is the official IDEM (in.gov) Indiana E-Cycle program page implementing the Indiana E-Waste Law (IC 13-20.5), which explicitly states manufacturers must submit online registration and an annual report.
    #   verify: [alive] ok  |  confidence=0.97  |  suggested entity: Indiana Department of Environmental Management (IDEM) — Indiana E-Cycle Program (agency)
    ("IN", _norm_bn("HB-1589")): dict(
        url="https://www.in.gov/idem/recycle/indiana-e-cycle/",
        action_type="register_with_state",
        action_summary="Manufacturers of video display devices sold to Indiana households must submit an online manufacturer registration and annual report to IDEM's Indiana E-Cycle Program (via its Re-TRAC portal) by March 1 and pay the registration fee."),
    # MD HB-575 — This official MDE .gov program page describes the Statewide Electronics Recycling Program's manufacturer registration requirement and links directly to the registration form and guidelines.
    #   verify: [alive] ok  |  confidence=0.95  |  suggested entity: Maryland Department of the Environment (MDE) — Statewide Electronics Recycling Program (agency)
    ("MD", _norm_bn("HB-575")): dict(
        url="https://mde.maryland.gov/programs/land/WasteManagement/Pages/eCycling.aspx",
        action_type="register_with_state",
        action_summary="A covered electronic device manufacturer must register annually with the Maryland Department of the Environment (by March) and pay the annual fee, using MDE's Electronic Manufacturer Registration Form."),
    # ME LD-1921 — This is the official Maine DEP (Bureau of Remediation and Waste Management) program page specifically for mercury auto-switch recycling under 38 MRSA §1665-A, and it names ELVS as the collective compliance program manufacturers pay into.
    #   verify: [alive] ok  |  confidence=0.82  |  suggested entity: End of Life Vehicle Solutions (ELVS) — national mercury switch recovery program designated by Maine DEP (pro)
    ("ME", _norm_bn("LD-1921")): dict(
        entity_slug="elv-solutions",
        url="https://www.maine.gov/dep/waste/motorvehiclerecycling/hg-recycling.html",
        action_type="join_pro",
        action_summary="A motor vehicle manufacturer satisfies its 38 MRSA \u00a71665-A 'individually or collectively' obligation by funding/participating in the ELVS collective mercury auto-switch collection and recycling program that Maine DEP directs producers to (sign up at elvsolutions.org, $4/switch), rather than running a separate plan."),
    # MI SB-897 — This is the official EGLE state agency program page for Michigan's Electronics Recycling Act (Act 451, Part 173), which explicitly states manufacturers must annually register brands and links to the Ecycle registration portal.
    #   verify: [alive] ok  |  confidence=0.95  |  suggested entity: Michigan Department of Environment, Great Lakes, and Energy (EGLE) (agency)
    ("MI", _norm_bn("SB-897")): dict(
        url="https://www.michigan.gov/egle/about/organization/materials-management/ewaste/takeback-program",
        action_type="register_with_state",
        action_summary="Manufacturers of covered electronic devices must annually register each of their brands with Michigan EGLE's Electronic Waste Takeback Program (via the Ecycle registration system at ecycleregistration.org) and operate a free consumer takeback program."),
    # MN HF-854 — This is the MPCA's official program page for electronics manufacturers under the Minnesota Electronics Recycling Act, detailing the required registration form, fee, and recycling obligation.
    #   verify: [alive] ok  |  confidence=0.96  |  suggested entity: Minnesota Pollution Control Agency (MPCA) (agency)
    ("MN", _norm_bn("HF-854")): dict(
        url="https://www.pca.state.mn.us/business-with-us/electronics-manufacturers",
        action_type="register_with_state",
        action_summary="Manufacturers of video display devices must register with the Minnesota Pollution Control Agency (MPCA), pay an annual registration fee, and meet a recycling obligation based on their Minnesota market share by filing the manufacturer registration form (w-gen2-52) by August 15 each year."),
    # NC SB-1492 — This is the official NC DEQ state program page for electronics management that lists the manufacturer registration deadlines, fees, annual reporting, and links to the e-Cycle Registration portal and required forms.
    #   verify: [alive] ok  |  confidence=0.95  |  suggested entity: North Carolina Department of Environmental Quality (NC DEQ), Division of Waste Management, Solid Waste Section (agency)
    ("NC", _norm_bn("SB-1492")): dict(
        url="https://www.deq.nc.gov/about/divisions/waste-management/solid-waste-section/special-wastes-and-alternative-handling/electronics-management",
        action_type="register_with_state",
        action_summary="Computer and television manufacturers must register annually with NC DEQ's Division of Waste Management (via the e-Cycle Registration portal linked on the Electronics Management page), pay annual registration fees, and submit annual reports; computer manufacturers must also file a recycling plan."),
    # NJ A-3572 — This is the official NJDEP E-Cycle Manufacturers program page on the state's dep.nj.gov domain, dedicated specifically to manufacturer obligations under the NJ Electronic Waste Management Act.
    #   verify: [alive] ok  |  confidence=0.92  |  suggested entity: New Jersey Department of Environmental Protection (NJDEP), Division of Sustainable Waste Management — E-Cycle Program (agency)
    ("NJ", _norm_bn("A-3572")): dict(
        url="https://dep.nj.gov/dshw/rhwm/e-waste/e-cycle-manu/",
        action_type="register_with_state",
        action_summary="Manufacturers of covered electronic devices must register annually with the NJDEP E-Cycle program and submit a collection/recycling plan to comply."),
    # OK SB-1631 — This is the official Oklahoma DEQ program page for OCERA (27A O.S. § 2-11-601, SB-1631) that links the statute, rules, recovery plan guide, and annual report form, and details manufacturer registration/reporting obligations.
    #   verify: [alive] ok  |  confidence=0.97  |  suggested entity: Oklahoma Department of Environmental Quality (DEQ) (agency)
    ("OK", _norm_bn("SB-1631")): dict(
        url="https://oklahoma.gov/deq/divisions/land-protection/sust-materials-management/recycling/electronics-recycling/ocera.html",
        action_type="file_individual_plan",
        action_summary="A manufacturer that sells, imports, or produces 50+ covered computers/monitors per year in Oklahoma must implement an individual take-back recovery plan, submit an annual manufacturer report, and pay an annual fee to the Oklahoma DEQ by March 1 each year (email OCERA.Reporting@deq.ok.gov / cat.ecker@deq.ok.gov)."),
    # OR HB-2626 — This is the official Oregon.gov DEQ Oregon E-Cycles 'For Manufacturers' page that states covered electronics manufacturers must register with DEQ by Dec. 31 and provides the registration process and fees.
    #   verify: [alive] ok  |  confidence=0.97  |  suggested entity: Oregon Department of Environmental Quality (DEQ) — Oregon E-Cycles (agency)
    ("OR", _norm_bn("HB-2626")): dict(
        url="https://www.oregon.gov/deq/ecycles/pages/manufacturers.aspx",
        action_type="register_with_state",
        action_summary="Manufacturers of computers, monitors, TVs, and desktop printers sold in or into Oregon must register their brands with Oregon DEQ (and submit annual sales data) to comply with the Oregon E-Cycles program."),
    # OR HB-3273 — This is the official Oregon DEQ program page that administers HB-3273 (ORS 459A.200+), names the DEQ-approved program operators manufacturers must join, and links the manufacturer participation guidance.
    #   verify: [alive] ok  |  confidence=0.9  |  suggested entity: Oregon Department of Environmental Quality (DEQ) (agency)
    ("OR", _norm_bn("HB-3273")): dict(
        entity_slug="med-project",
        url="https://www.oregon.gov/deq/mm/pages/drugtakeback.aspx",
        action_type="join_pro",
        action_summary="A covered drug manufacturer must participate in and fund a DEQ-approved drug take-back program operator (e.g., Drug Takeback Solutions Foundation or MED-Project USA, LLC) and ensure its covered drugs are listed via the Oregon Board of Pharmacy registration, as overseen by Oregon DEQ."),
    # SC H-4093 — This is the official SCDES program page implementing the Act, which expressly states manufacturers must register and pay fees and provides the registration contact/portal.
    #   verify: [alive] ok  |  confidence=0.92  |  suggested entity: South Carolina Department of Environmental Services (SCDES) (agency)
    ("SC", _norm_bn("H-4093")): dict(
        url="https://des.sc.gov/community/recycling-waste-reduction/electronics-recycling/electronics-recycling-businesses-retailers-and-manufacturers",
        action_type="register_with_state",
        action_summary="Manufacturers of covered computer/monitor/television devices must register with the SC Department of Environmental Services (SCDES) through its e-permitting system (contact e-register@des.sc.gov), pay the applicable fee, and provide or fund a no-cost recovery program."),
    # TX HB-2714 — This is the official TCEQ program page for HB 2714's Texas Recycles Computers Program, citing 30 TAC 328.137 and providing the manufacturer notification/recovery-plan and annual report forms.
    #   verify: [alive] ok  |  confidence=0.95  |  suggested entity: Texas Commission on Environmental Quality (TCEQ) — Texas Recycles Computers Program (agency)
    ("TX", _norm_bn("HB-2714")): dict(
        url="https://www.tceq.texas.gov/p2/recycle/electronics/computer-recycling.html",
        action_type="file_individual_plan",
        action_summary="A computer-equipment manufacturer selling new equipment in or into Texas must submit a notification and recovery plan (TCEQ-20597) to the TCEQ Texas Recycles Computers Program to get on TCEQ's manufacturer list, and file an annual recycling report by January 31 each year."),
    # UT SB-184 — The enacted statute (Utah Code 19-6-1203, the codification of SB-184) is the authoritative source that defines the manufacturer's annual reporting obligation 'to the department' (Utah DEQ), and DEQ provides no separate dedicated e-waste producer reporting portal.
    #   verify: [alive] ok  |  confidence=0.78  |  suggested entity: Utah Department of Environmental Quality, Division of Waste Management and Radiation Control (agency)
    ("UT", _norm_bn("SB-184")): dict(
        url="https://le.utah.gov/xcode/Title19/Chapter6/C19-6-P12_1800010118000101.pdf",
        action_type="report_to_program",
        action_summary="A manufacturer of consumer electronic devices must prepare and submit an annual report (listing eligible recycling programs) to the Utah Department of Environmental Quality on or before August 1 each year before offering devices for sale in Utah."),
    # VA HB-344 — This is the official Virginia DEQ statewide-recycling program page for the Computer Recovery and Recycling Act and hosts the Computer Manufacturer Registration Form, Annual Report Form, and recovery-plan requirements.
    #   verify: [blocked] server refused / unavailable  |  confidence=0.97  |  suggested entity: Virginia Department of Environmental Quality (DEQ) (agency)
    ("VA", _norm_bn("HB-344")): dict(
        url="https://www.deq.virginia.gov/land-waste/waste-management/recycling/statewide-recycling-programs/computer-electronics-recycling",
        action_type="file_individual_plan",
        action_summary="A computer manufacturer that sold more than 500 computer units under its brand in Virginia must file its own recovery/recycling plan with the Virginia DEQ (using the Computer Manufacturer Registration Form) before its products can be sold in the state."),
    # VT S-77 — This is the official Vermont DEC (.gov) E-Cycles program page for manufacturers, which states non-exempt manufacturers must register with the state and links directly to the state registration form.
    #   verify: [alive] ok  |  confidence=0.97  |  suggested entity: Vermont Department of Environmental Conservation – E-Cycles Program (agency)
    ("VT", _norm_bn("S-77")): dict(
        url="https://dec.vermont.gov/e-cycles-manufacturers-and-retailers",
        action_type="register_with_state",
        action_summary="An electronics manufacturer selling covered devices (computers, monitors, printers, TVs) in Vermont must register and pay registration and implementation fees through the Vermont DEC E-Cycles Program before its brand can be legally sold in the state."),
    # WA SB-5939 — This is the official Washington Department of Ecology (.gov) program page dedicated to the PV Module Stewardship and Takeback Program created by SB 5939, citing the statute and linking to the manufacturer stewardship-plan guidance.
    #   verify: [alive] ok  |  confidence=0.92  |  suggested entity: Washington State Department of Ecology (agency)
    ("WA", _norm_bn("SB-5939")): dict(
        url="https://ecology.wa.gov/waste-toxics/reducing-recycling-waste/our-recycling-programs/solar-panels",
        action_type="file_individual_plan",
        action_summary="A solar panel (PV module) manufacturer must develop and submit a stewardship/takeback plan to the Washington Department of Ecology for approval (per Chapter 70A.510.010 RCW), following Ecology's manufacturer plan guidance, before selling modules in or into Washington."),
    # WI SB-107 — This is the official Wisconsin DNR program page specifically for electronics manufacturers, detailing who must register and the registration requirements under the E-Cycle Wisconsin law.
    #   verify: [alive] ok  |  confidence=0.97  |  suggested entity: E-Cycle Wisconsin, Wisconsin Department of Natural Resources (DNR) (agency)
    ("WI", _norm_bn("SB-107")): dict(
        url="https://dnr.wisconsin.gov/topic/Ecycle/Manufacturers.html",
        action_type="register_with_state",
        action_summary="Manufacturers of covered electronic devices sold to Wisconsin households or K-12 schools must register annually with E-Cycle Wisconsin (administered by the Wisconsin DNR) and meet their assigned recycling targets."),
    # WV SB-746 — This is WVDEP's official .gov 'Covered Electronic Device Manufacturer and Retailer Compliance Information' page, which directly cites SB-746 and the WV Code §22-15A-25 manufacturer registration requirement.
    #   verify: [alive] ok  |  confidence=0.97  |  suggested entity: West Virginia Department of Environmental Protection (WVDEP), Rehabilitation Environmental Action Plan (REAP) – Covered Electronic Devices Program (agency)
    ("WV", _norm_bn("SB-746")): dict(
        url="https://dep.wv.gov/environmental-advocate/reap/cedprogram/Pages/default.aspx",
        action_type="register_with_state",
        action_summary="A manufacturer that sells or leases covered electronic devices in West Virginia must register annually (by January 1 each year) with the WV Department of Environmental Protection's REAP Covered Electronic Devices program and pay the registration fee."),
    # CA AB-1311 — beverage-container law; Layer-3 candidate 404'd on a stale /Registration/
    #   subpath, substituted CalRecycle's working bev-distributor/manufacturer page (verified 200).
    ("CA", _norm_bn("AB-1311")): dict(
        entity_slug="calrecycle",
        url="https://calrecycle.ca.gov/bevcontainer/bevdistman/",
        action_type="register_with_state",
        action_summary="Beverage manufacturers and distributors of covered containers must register with CalRecycle's Beverage Container Recycling Program (Beverage Distributor/Manufacturer registration) and file the required reports and CRV/processing-fee payments."),
    # CA AB-962 — beverage-container law; Layer-3 candidate 404'd on a stale /Registration/
    #   subpath, substituted CalRecycle's working bev-distributor/manufacturer page (verified 200).
    ("CA", _norm_bn("AB-962")): dict(
        entity_slug="calrecycle",
        url="https://calrecycle.ca.gov/bevcontainer/bevdistman/",
        action_type="register_with_state",
        action_summary="Beverage manufacturers and distributors of covered containers must register with CalRecycle's Beverage Container Recycling Program (Beverage Distributor/Manufacturer registration) and file the required reports and CRV/processing-fee payments."),
    # CA SB1113 — beverage-container law; Layer-3 candidate 404'd on a stale /Registration/
    #   subpath, substituted CalRecycle's working bev-distributor/manufacturer page (verified 200).
    ("CA", _norm_bn("SB1113")): dict(
        entity_slug="calrecycle",
        url="https://calrecycle.ca.gov/bevcontainer/bevdistman/",
        action_type="register_with_state",
        action_summary="Beverage manufacturers and distributors of covered containers must register with CalRecycle's Beverage Container Recycling Program (Beverage Distributor/Manufacturer registration) and file the required reports and CRV/processing-fee payments."),
    # CA SB353 — beverage-container law; Layer-3 candidate 404'd on a stale /Registration/
    #   subpath, substituted CalRecycle's working bev-distributor/manufacturer page (verified 200).
    ("CA", _norm_bn("SB353")): dict(
        entity_slug="calrecycle",
        url="https://calrecycle.ca.gov/bevcontainer/bevdistman/",
        action_type="register_with_state",
        action_summary="Beverage manufacturers and distributors of covered containers must register with CalRecycle's Beverage Container Recycling Program (Beverage Distributor/Manufacturer registration) and file the required reports and CRV/processing-fee payments."),
    # CA SB-20 — Electronic Waste Recycling Act of 2003; recovered CalRecycle CEW manufacturer
    #   page (verified 200) after the Layer-3 candidate 404'd.
    ("CA", _norm_bn("SB-20")): dict(
        entity_slug="calrecycle",
        url="https://calrecycle.ca.gov/electronics/manufacturer/",
        action_type="register_with_state",
        action_summary="Manufacturers of covered electronic devices must comply with CalRecycle's Covered Electronic Waste (CEW) program requirements for manufacturers under the Electronic Waste Recycling Act of 2003 (SB 20)."),
}


def apply_override(state, bn, mats, p, entities_by_slug):
    """Apply a curated override (per-bill, else per-material) onto a computed pathway dict."""
    ov = BILL_OVERRIDES.get((state, _norm_bn(bn)))
    if ov is None:
        # Same first-tag rule as stream routing: a program page applies only to laws OF that stream.
        tag = stream_tag(mats, lambda m: (state, m) in PROGRAM_PAGES)
        if tag:
            ov = PROGRAM_PAGES[(state, tag)]
    if not ov:
        return p
    if ov.get("entity_slug"):
        ent = entities_by_slug.get(ov["entity_slug"])
        if ent:
            p["entity_slug"] = ent["slug"]
            p["registration_url"] = ov.get("url") or ent.get("registration_url") or ent.get("url")
    if ov.get("url"):
        p["registration_url"] = ov["url"]
    if ov.get("action_type"):
        p["action_type"] = ov["action_type"]
    if ov.get("action_summary"):
        p["action_summary"] = ov["action_summary"]
    if ov.get("has_fee") is not None:
        # has_fee is otherwise derived from compliance_details, which is silent for acts that delegate
        # the fee scale to a cahier des charges (the whole French TLC filière) — so it read False on
        # laws whose single obligation is to pay. A curated override states the fee exists.
        p["has_fee"] = ov["has_fee"]
    p["basis"] = "manual"
    return p

# Most-specific material first, for the "report your covered X" phrasing.
MATERIAL_LABEL_PRIORITY = [
    ("plastic_packaging", "packaging"), ("paper_packaging", "packaging"), ("packaging", "packaging"),
    ("batteries", "batteries"), ("paint", "paint"), ("mattresses", "mattresses"),
    ("thermostats", "thermostats"), ("auto_switches", "mercury auto switches"),
    ("pharmaceuticals", "covered drugs"), ("medical_sharps", "sharps"), ("carpet", "carpet"),
    ("electronics", "covered electronic devices"), ("solar_panels", "solar panels"),
    ("tires", "waste tires"), ("lighting", "mercury lighting"), ("pesticides", "pesticide containers"),
]


MATERIAL_LABELS = {**dict(MATERIAL_LABEL_PRIORITY),
                   "plastics": "plastics", "glass": "glass", "metals": "metals", "textiles": "textiles",
                   "vehicles": "end-of-life vehicles", "organics": "organic waste", "construction": "construction materials",
                   "hazardous_materials": "hazardous materials", "used_oil": "used oil", "furniture": "furniture",
                   "paper": "paper", "biobased": "bio-based materials", "agriculture": "agricultural materials"}


def material_label(mats):
    """The stream a law is about, for "affecting X" / "report your X". Follows the routing rule: the FIRST
    tag names the stream (a priority list made a vehicles law with a stray packaging tag read "affecting
    packaging"), and a horizontal law covers several streams."""
    mats = mats or []
    if len(mats) >= HORIZONTAL_TAG_COUNT:
        return "multiple waste streams"
    return MATERIAL_LABELS.get(mats[0], "covered products") if mats else "covered products"


def pick_entity_slug(model, mats, source_url):
    surl = (source_url or "").lower()
    for dom, slug in DOMAIN_TO_SLUG.items():
        if dom in surl:
            return slug, "pro_domain"
    if model in ("pro_collective", "pro_multiple"):
        tag = stream_tag(mats, MATERIAL_TO_SLUG.__contains__)
        if tag:
            return MATERIAL_TO_SLUG[tag], "material"
    return None, None


# --- EU pathways. EU acts have no management_model (that extraction is US-only), so they route via a
# curated CELEX override map (the EU analog of BILL_OVERRIDES), falling back to a material-based
# national-register pointer. Keyed by the CELEX number, which is the EU bill_number. ---
EU_OVERRIDES = {
    _norm_bn("32025R0040"): dict(  # PPWR
        entity_slug="eu-packaging-registers", action_type="register_with_state",
        action_summary="Register as a packaging producer in each EU member state where you place "
                       "packaging on the market (appoint an authorised representative where required), "
                       "and meet the PPWR's recycled-content, recyclability, reuse and labelling duties."),
    _norm_bn("32023R1542"): dict(  # Batteries Regulation
        entity_slug="eu-batteries", action_type="register_with_state",
        action_summary="Register as a battery producer in each member state and meet the EU Batteries "
                       "Regulation's due-diligence, carbon-footprint, recycled-content, labelling and "
                       "collection obligations (including the battery passport for LMT/EV batteries)."),
    _norm_bn("32012L0019"): dict(  # WEEE
        entity_slug="eu-weee-registers", action_type="register_with_state",
        action_summary="Register in each member state's national WEEE register, finance the collection "
                       "and recycling of your electrical & electronic equipment, and report quantities "
                       "placed on the market."),
    _norm_bn("32019L0904"): dict(  # SUP
        entity_slug="eu-sup", action_type="monitor",
        action_summary="Comply with national transpositions of the Single-Use Plastics Directive: "
                       "market restrictions on listed items, EPR for certain products, marking "
                       "requirements, and recycled-content targets for PET/plastic bottles."),
    _norm_bn("32024R1781"): dict(  # ESPR
        entity_slug="eu-espr", action_type="monitor",
        action_summary="Track the ESPR delegated acts setting ecodesign and Digital Product Passport "
                       "requirements for your product groups, and prepare to meet them as they enter force."),
    _norm_bn("31994L0062"): dict(  # Packaging Directive (superseded by PPWR)
        entity_slug="eu-packaging-registers", action_type="register_with_state",
        action_summary="Packaging EPR obligations under the Packaging & Packaging Waste Directive are "
                       "administered through national packaging registers (now superseded/strengthened "
                       "by the PPWR — see Regulation (EU) 2025/40)."),
    _norm_bn("32018L0852"): dict(  # amends the Packaging Directive; 5 material tags, so pinned here
        entity_slug="eu-packaging-registers", action_type="register_with_state",
        action_summary="Amends the Packaging Directive: packaging recycling targets of 65% by end-2025 and "
                       "70% by end-2030, and EPR schemes for all packaging by end-2024. Packaging producers "
                       "register with the national packaging register in each member state; now largely "
                       "superseded by the PPWR (Regulation (EU) 2025/40)."),
    _norm_bn("32008L0098"): dict(  # Waste Framework Directive
        entity_slug="eu-commission-env", action_type="monitor",
        action_summary="The Waste Framework Directive sets the EPR minimum requirements transposed into "
                       "national law; monitor your member-state EPR schemes for the streams you place "
                       "on the market."),
    _norm_bn("32025L1892"): dict(  # WFD textile + FOOTWEAR EPR amendment
        entity_slug="eu-textile-registers", action_type="register_with_state", has_fee=True,
        action_summary="Register as a producer of textile, textile-related or footwear products "
                       "(Annex IVc: CN 4203 and 6401-6405) in every member state where you first make "
                       "them available, appoint an authorised representative where you sell "
                       "cross-border, and join the national PRO. Fees are eco-modulated on ESPR "
                       "ecodesign criteria, and may be modulated further for fast-fashion practices. "
                       "Transposition 17 June 2027; schemes operational 17 April 2028."),
    _norm_bn("32026R0296"): dict(  # ESPR delegated reg — unsold consumer products (Annex VII)
        entity_slug="eu-textile-registers", action_type="monitor",
        action_summary="Supplements the ESPR ban on destroying unsold consumer products. Annex VII "
                       "covers apparel, clothing accessories and FOOTWEAR: the prohibition binds large "
                       "enterprises from 19 July 2026 and medium-sized ones from 19 July 2030. Track "
                       "the disclosure and derogation conditions for your unsold stock."),
    _norm_bn("32000L0053"): dict(  # ELV
        entity_slug="eu-commission-env", action_type="register_with_state",
        action_summary="Vehicle producers must meet the End-of-Life Vehicles rules transposed in each "
                       "member state (free take-back, treatment standards, recovery/recycling targets)."),
}


# --- Foreign per-bill overrides (region != US/EU). The analog of BILL_OVERRIDES, keyed on
# (region, normalized bill_number). Human-curated entries land here; the finder's auto-writes go
# straight to compliance_pathway (basis='ai_verified') and are NOT clobbered on rebuild. ---
FOREIGN_OVERRIDES = {
    # ("FR", _norm_bn("...")): dict(entity_slug="fr-refashion", url="...",
    #     action_type="join_pro", action_summary="..."),

    # France TLC (textiles d'habillement, CHAUSSURES, linge de maison). These are not "monitor" acts:
    # R.543-223 makes it an offence to place a pair of shoes on the market without having paid the
    # contribution to an approved éco-organisme, so the action is join-and-pay, today.
    ("FR", _norm_bn("JORFTEXT000019074839")): dict(  # Décret 2008-602 — created the TLC filière
        entity_slug="fr-refashion", action_type="join_pro", has_fee=True,
        action_summary="Join Refashion (or run an approved individual system) and pay the eco-modulated "
                       "TLC contribution before placing apparel, FOOTWEAR or household linen on the "
                       "French market — R.543-223 penalises placing a pair of shoes on the market "
                       "without it. The bonus/malus scale is set in Refashion's cahier des charges."),
    ("FR", _norm_bn("JORFTEXT000031739877")): dict(  # Décret 2015-1826 — TLC filière commission
        entity_slug="fr-refashion", action_type="join_pro", has_fee=True,
        action_summary="Covered by the French TLC filière (textiles, footwear, household linen): join "
                       "Refashion or an approved individual system and pay the eco-modulated contribution."),
    ("FR", _norm_bn("JORFTEXT000050749111")): dict(  # Décret 2024-1166
        entity_slug="fr-refashion", action_type="join_pro", has_fee=True,
        action_summary="Covered by the French TLC filière (textiles, footwear, household linen): join "
                       "Refashion or an approved individual system and pay the eco-modulated contribution."),
    ("FR", _norm_bn("JORFTEXT000046005259")): dict(  # Décret 2022-975 — textile decor extension
        entity_slug="fr-refashion", action_type="join_pro", has_fee=True,
        action_summary="Extends the French TLC filière to textile decoration items: join Refashion or "
                       "an approved individual system and pay the eco-modulated contribution."),

    # France EPRO (professional packaging), Décret 2025-1081. Tagged with 5 materials, so pinned here.
    ("FR", _norm_bn("JORFTEXT000052587525")): dict(
        entity_slug="fr-citeo", action_type="join_pro", has_fee=True,
        action_summary="From 1 January 2027, producers of professional (non-household) packaging must join "
                       "an éco-organisme approved for the EPRO filière (Citeo Pro, Léko Pro or Twiice, each "
                       "approved to 31 December 2031) and pay its eco-modulated contribution."),
    # UK Plastic Packaging Tax: a tax paid to HMRC, not packaging EPR (PackUK).
    ("UK", _norm_bn("ukpga/2021/26")): dict(
        entity_slug="uk-hmrc-ppt", action_type="register_with_state", has_fee=True,
        action_summary="Register with HMRC if you manufacture or import 10 tonnes or more of plastic "
                       "packaging in 12 months, and pay the tax on packaging with less than 30% recycled "
                       "plastic: GBP 228.82 a tonne from 1 April 2026, GBP 236.56 from 1 April 2027."),
    # Germany: single-use plastics fund. The levy is registered, reported and paid on UBA's DIVID platform;
    # the packaging register (LUCID) the material routing picks is the wrong body.
    ("DE", _norm_bn("ewkfondsg")): dict(
        entity_slug="de-uba-divid", action_type="register_with_state", has_fee=True,
        action_summary="Producers of the single-use plastic products the act lists (including food "
                       "containers, beverage containers and cups, wrappers, light carrier bags, wet wipes, "
                       "balloons and tobacco filters) register with the "
                       "Umweltbundesamt on its DIVID platform, report the weight placed on the German "
                       "market each year by 15 May, and pay the levy the EWKFondsV sets per kilogram."),
    ("DE", _norm_bn("ewkfondsv")): dict(
        entity_slug="de-uba-divid", action_type="register_with_state", has_fee=True,
        action_summary="Sets the per-kilogram levy rates for the single-use plastics fund (for example "
                       "EUR 0.177/kg for food containers and EUR 1.236/kg for cups). Report volumes and pay "
                       "on UBA's DIVID platform."),

    # India. Producers register directly with CPCB, so the generic "national register / éco-organisme"
    # text was wrong for every IN law. Every IN row is pinned here: the solid-waste rules carry ten
    # material tags with plastic first, so material routing alone would send them to the plastic portal.
    ("IN", _norm_bn("183721")): dict(  # PWM Rules 2016 (parent)
        entity_slug="in-cpcb-plastic-epr", action_type="register_with_state",
        action_summary="Parent rules for India's plastic EPR. Producers, importers and brand owners "
                       "(PIBOs) of plastic packaging register with CPCB on its EPR portal. The obligations "
                       "themselves are set by the 2022 EPR Guidelines (Schedule II), as amended in 2024 "
                       "and 2026."),
    ("IN", _norm_bn("227249")): dict(  # PWM Amendment 2024
        entity_slug="in-cpcb-plastic-epr", action_type="register_with_state",
        action_summary="Amends India's plastic EPR framework. PIBOs keep registering and filing returns "
                       "on CPCB's EPR portal; EPR certificate prices are bounded between 30% and 100% of "
                       "the environmental-compensation rate."),
    ("IN", _norm_bn("gsr-133e-2022")): dict(  # PWM Amendment 2022 — the EPR Guidelines
        entity_slug="in-cpcb-plastic-epr", action_type="register_with_state",
        action_summary="Register with CPCB on its EPR portal as a producer, importer or brand owner. "
                       "Report plastic packaging placed on the market by category (I rigid, II flexible, "
                       "III multilayer, IV compostable), meet the Schedule II recycling, recycled-content "
                       "and rigid-reuse targets with EPR certificates from registered processors, and "
                       "file annual returns by 30 June of the following financial year."),
    ("IN", _norm_bn("gsr-571e-2021")): dict(  # PWM Amendment 2021 — single-use plastic ban
        entity_slug="in-cpcb", action_type="monitor",
        action_summary="A product ban, not a registration. Since 1 July 2022 India prohibits making, "
                       "importing, stocking, selling or using single-use plastic plates, cups, glasses, "
                       "cutlery, straws, stirrers, trays, sweet-box wrapping film and polystyrene "
                       "decoration; compostable-plastic versions of the tableware items are exempt. The "
                       "rule doesn't mention plastic-coated paper cups, but the environment ministry's "
                       "national task force said on 24 June 2022 they get no exemption, and the Rajasthan "
                       "High Court relied on that in 2023. Plastic carry bags must be at least 120 microns "
                       "from 31 December 2022. Audit foodservice disposables against the list."),
    ("IN", _norm_bn("gsr-237e-2026")): dict(  # PWM Amendment 2026
        entity_slug="in-cpcb-plastic-epr", action_type="register_with_state",
        action_summary="Keeps the Schedule II recycled-content targets but waives them where FSSAI, CDSCO, "
                       "the Central Insecticide Board or a mandatory Indian standard bars recycled "
                       "plastic. The unmet 2025-26 food-contact target can be carried forward for up to "
                       "three years from 2026-27, multilayer recycled content counts only the plastic "
                       "layers, and registered environment auditors may verify. File on CPCB's EPR portal."),
    ("IN", _norm_bn("183711")): dict(  # E-Waste Rules 2016
        entity_slug="in-cpcb-ewaste-epr", action_type="register_with_state",
        action_summary="Replaced by the E-Waste (Management) Rules, 2022 from 1 April 2023. Producers of "
                       "covered electrical and electronic equipment register and file under the 2022 "
                       "Rules on CPCB's e-waste EPR portal."),
    ("IN", _norm_bn("227250")): dict(  # E-Waste Rules 2022
        entity_slug="in-cpcb-ewaste-epr", action_type="register_with_state",
        action_summary="Producers, manufacturers, refurbishers and recyclers of covered electrical and "
                       "electronic equipment register with CPCB on its e-waste EPR portal, meet "
                       "collection targets through EPR certificates from registered recyclers, and file "
                       "returns there."),
    ("IN", _norm_bn("227293")): dict(  # Battery Waste Rules 2022
        entity_slug="in-cpcb-battery-epr", action_type="register_with_state",
        action_summary="Producers and importers of batteries (portable, automotive, industrial, EV) "
                       "register with CPCB on its battery EPR portal, meet collection, recycling and "
                       "recycled-content targets through EPR certificates, and file returns there."),
    ("IN", _norm_bn("183723")): dict(  # SWM Rules 2016
        entity_slug="in-cpcb", action_type="monitor",
        action_summary="Replaced by the Solid Waste Management Rules, 2026 from 1 April 2026. No EPR "
                       "registration: waste generators segregate at source, enforced by urban local "
                       "bodies and the state pollution control boards."),
    ("IN", _norm_bn("swm-2026")): dict(  # SWM Rules 2026
        entity_slug="in-cpcb", action_type="monitor",
        action_summary="No EPR registration. Bulk waste generators (20,000 m² floor area, 40,000 L of "
                       "water or 100 kg of waste a day) must segregate waste into four streams at source "
                       "and process wet waste on site or buy EBWGR certificates; in force 1 April 2026. "
                       "Check each outlet against the thresholds with its urban local body."),
    ("IN", _norm_bn("tn-go-84-2018")): dict(  # Tamil Nadu G.O.(Ms) No. 84, 2018 — state ban
        entity_slug="in-tnpcb", action_type="monitor",
        action_summary="A Tamil Nadu product ban, not a registration. Since 1 January 2019 the state "
                       "prohibits making, storing, supplying, selling or using 14 use-and-throw plastics "
                       "regardless of thickness, including plastic-coated paper cups and plates, thermocol "
                       "plates and cups, plastic tumblers, cling film, carry bags and straws. The Supreme "
                       "Court upheld the coated-cup ban on 20 October 2023. Since June 2020, alternatives "
                       "other than compostable plastics need CIPET testing and Tamil Nadu Pollution "
                       "Control Board approval. Audit every outlet in the state against the list."),
}


def apply_foreign_override(region, bn, p, entities_by_slug):
    """Apply a curated FOREIGN_OVERRIDES entry (per region+bill) onto a computed foreign pathway."""
    ov = FOREIGN_OVERRIDES.get((region, _norm_bn(bn)))
    if not ov:
        return p
    if ov.get("entity_slug"):
        ent = entities_by_slug.get(ov["entity_slug"])
        if ent:
            p["entity_slug"] = ent["slug"]
            p["registration_url"] = ov.get("url") or ent.get("registration_url") or ent.get("url")
    if ov.get("url"):
        p["registration_url"] = ov["url"]
    if ov.get("action_type"):
        p["action_type"] = ov["action_type"]
    if ov.get("action_summary"):
        p["action_summary"] = ov["action_summary"]
    if ov.get("has_fee") is not None:
        # has_fee is otherwise derived from compliance_details, which is silent for acts that delegate
        # the fee scale to a cahier des charges (the whole French TLC filière) — so it read False on
        # laws whose single obligation is to pay. A curated override states the fee exists.
        p["has_fee"] = ov["has_fee"]
    p["basis"] = "manual"
    return p


def build_pathway_foreign(law, entities_by_slug, region):
    """Foreign national law: attach the per-region register/éco-organisme hub (material-specific if
    known) so a link renders, default action to 'monitor', then apply any curated override. The
    bill-specific registration page is filled later by propose_compliance_links.py (basis='ai_verified')."""
    state, bn, model, scope, conf, mats, surl, next_dl, has_fee = law[:9]
    mat = material_label(mats)
    tag = stream_tag(mats, lambda m: (region, m) in FOREIGN_MATERIAL_TO_SLUG)
    slug = FOREIGN_MATERIAL_TO_SLUG[(region, tag)] if tag else FOREIGN_REGION_DEFAULT.get(region)
    entity = entities_by_slug.get(slug) if slug else None
    reg = (entity.get("registration_url") or entity.get("url")) if entity else surl
    country = FOREIGN_REGION_LABELS.get(region, region)
    if region == "FR":
        # "Éco-organisme" is France's own term for its approved producer organisations (Citeo, Ecologic…).
        summary = (f"National EPR law of {country} affecting {mat}. Register with the designated "
                   f"national producer register / éco-organisme and monitor implementing decrees for "
                   f"your obligations.")
    else:
        # Elsewhere the route differs by country and the law may not be EPR at all (a ban, a landfill
        # rule), so this baseline neither names a French body nor tells the reader to register; a
        # curated FOREIGN_OVERRIDES entry or the link finder supplies the specific route.
        summary = (f"National law of {country} affecting {mat}. Check whether it requires you to "
                   f"register with a national producer register or join a producer responsibility "
                   f"organisation (PRO), and monitor implementing rules for your obligations.")
    p = dict(entity_slug=(entity["slug"] if entity else None), action_type="monitor",
             action_summary=summary,
             registration_url=reg, management_model=None, next_deadline_date=next_dl,
             has_fee=has_fee, confidence=conf, basis="region_default")
    return apply_foreign_override(region, bn, p, entities_by_slug)


def _eu_material_slug(mats):
    # NOTE: this is a weak heuristic — it returns whichever material happens to come first in the
    # classifier's output. It cannot tell a stream-specific act from a HORIZONTAL waste act that
    # merely enumerates twenty materials (the European Waste Catalogue decisions, the landfill
    # directive, Reg. 1013/2006 all list "textiles" without being textile law). Reordering it by
    # stream specificity was tried and swept those horizontal acts into the textile register — so
    # landmark stream-specific acts get a curated EU_OVERRIDES entry instead, which is exact.
    # Superseded 2026-12-10: only the FIRST tag routes, and horizontal acts go to the hub (stream_tag).
    tag = stream_tag(mats, EU_MATERIAL_TO_SLUG.__contains__)
    return EU_MATERIAL_TO_SLUG[tag] if tag else "eu-commission-env"


def build_pathway_eu(law, entities_by_slug):
    """EU pathway: curated CELEX override first, else a material-based national-register pointer."""
    state, bn, model, scope, conf, mats, surl, next_dl, has_fee = law[:9]
    mat = material_label(mats)
    ov = EU_OVERRIDES.get(_norm_bn(bn))
    if ov:
        slug = ov.get("entity_slug")
        entity = entities_by_slug.get(slug) if slug else None
        reg = ov.get("url") or (entity.get("registration_url") or entity.get("url") if entity else surl)
        return dict(entity_slug=(entity["slug"] if entity else None),
                    action_type=ov.get("action_type", "register_with_state"),
                    action_summary=ov["action_summary"], registration_url=reg,
                    management_model=None, next_deadline_date=next_dl,
                    has_fee=(has_fee if ov.get("has_fee") is None else ov["has_fee"]),
                    confidence=conf, basis="manual")
    slug = _eu_material_slug(mats)
    entity = entities_by_slug.get(slug)
    reg = (entity.get("registration_url") or entity.get("url")) if entity else surl
    return dict(entity_slug=(entity["slug"] if entity else None), action_type="monitor",
                action_summary=f"EU-wide measure affecting {mat}. Register via the relevant national "
                               f"register in each member state where you place products on the market, "
                               f"and monitor national transposition.",
                registration_url=reg, management_model=None, next_deadline_date=next_dl,
                has_fee=has_fee, confidence=conf, basis="region_default")


# US laws with no management model on record (the extraction never reached prod for most). The old fallback
# said "statutory text unavailable" for all of them, which was false for nearly every one. This gives an honest
# baseline from the instrument type instead; a management-model extraction or a BILL_OVERRIDES entry replaces it.
US_INSTRUMENT_FALLBACK = {
    "disposal_ban": ("monitor", "No producer registration. This law bans or restricts certain {mat} or their "
                                "disposal; check which items it covers, who it binds and from when."),
    "product_ban": ("monitor", "No producer registration. This law bans or restricts selling or handing out "
                               "certain {mat}; check which items it covers, who it binds and from when."),
    "labeling": ("monitor", "No producer registration. This law sets labeling or marketing-claim rules for {mat}; "
                            "check your labels and claims against it."),
    "recycled_content": ("monitor", "This law sets recycled-content requirements for {mat}; check the minimums, "
                                    "their dates, and whether you must report or certify compliance."),
    "deposit_return": ("monitor", "A beverage container deposit (bottle bill) law; check whether you must "
                                  "charge deposits, register containers or provide redemption."),
    "right_to_repair": ("monitor", "No registration. A right-to-repair law: manufacturers of {mat} must "
                                   "make parts, tools and repair information available; check which products it covers."),
    "incentives": ("monitor", "A funding, grant or incentive measure for {mat}, not a producer duty; check "
                              "whether you qualify."),
    "organics_diversion": ("monitor", "Check whether your business generates enough organic waste to be covered, "
                                      "and which separation or diversion duties apply."),
    "chemical_restriction": ("monitor", "This law restricts chemicals in {mat}; check your products against the "
                                        "listed substances, dates and any reporting duty."),
    "preemption": ("monitor", "Limits what local governments can require for {mat}; check whether local rules "
                              "you follow are affected."),
    "epr": ("monitor", "An extended producer responsibility law for {mat}. How it is run hasn't been assessed "
                       "yet; check whether producers must join a producer responsibility organization (PRO), "
                       "file their own plan or register with the state."),
}


def us_instrument_fallback(instrument, mat, has_text):
    if not has_text:
        return "none", "Compliance pathway not yet determined (statutory text unavailable)."
    action, text = US_INSTRUMENT_FALLBACK.get(instrument or "", (
        "none", "Compliance pathway not yet determined; check the law for who it covers and what it requires."))
    if mat in ("multiple waste streams", "covered products"):
        mat = "products"
    return action, text.format(mat=mat)


def build_pathway(law, entities_by_slug, region="US"):
    if region == "EU":
        return build_pathway_eu(law, entities_by_slug)
    if region != "US":  # any foreign national law — never run through US management-model logic
        return build_pathway_foreign(law, entities_by_slug, region)
    state, bn, model, scope, conf, mats, surl, next_dl, has_fee = law[:9]
    instrument, has_text = (law[9], law[10]) if len(law) > 10 else (None, True)
    mat = material_label(mats)
    slug, basis = pick_entity_slug(model, mats, surl)
    entity = entities_by_slug.get(slug) if slug else None
    reg = (entity.get("registration_url") or entity.get("url")) if entity else surl

    if model in ("pro_collective", "pro_multiple"):
        action = "join_pro"
        if entity:
            extra = " (more than one PRO may be available)" if model == "pro_multiple" else ""
            summary = f"Join {entity['name']} and report your {mat}{extra}."
        else:
            summary = f"Join the program's producer responsibility organization (PRO) and report your {mat}."
            basis = basis or "management_model"
    elif model == "individual":
        action = "file_individual_plan"
        slug = STATE_AGENCY.get(state)
        entity = entities_by_slug.get(slug) if slug else None
        agency = entity["name"] if entity else f"the {state} environmental agency"
        summary = f"File your own individual producer/manufacturer plan for {mat} with {agency}."
        reg = (entity.get("url") if entity else None) or surl
        basis = "management_model"
    elif model == "government_run":
        action = "register_with_state"
        slug = STATE_AGENCY.get(state)
        entity = entities_by_slug.get(slug) if slug else None
        agency = entity["name"] if entity else f"the {state} state program"
        summary = f"Register with and report to {agency}'s state-run {mat} program."
        reg = (entity.get("url") if entity else None) or surl
        basis = "management_model"
    elif model == "market_contract":
        action = "arrange_collection"; entity = None
        summary = f"No PRO — arrange collection of {mat} through a permitted handler as the statute requires."
        basis = "management_model"
    elif model == "not_specified":
        action = "monitor"; entity = None
        summary = "No producer registration established by this law; monitor for implementing rules / fees."
        basis = "management_model"
    else:  # no management model assessed: an honest baseline from the law's instrument type
        action, summary = us_instrument_fallback(instrument, mat, has_text)
        entity = None
        basis = "instrument_default"

    p = dict(entity_slug=(entity["slug"] if entity else None), action_type=action,
             action_summary=summary, registration_url=reg, management_model=model,
             next_deadline_date=next_dl, has_fee=has_fee, confidence=conf, basis=basis)
    return apply_override(state, bn, mats, p, entities_by_slug)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--test", action="store_true")
    ap.add_argument("--prod-dsn", default=None)
    ap.add_argument("--only-existing", action="store_true",
                    help="Rebuild only laws that already have a pathway (don't create pathways for new laws).")
    ap.add_argument("--region", default="US",
                    help="US (default), EU, or all — which region's enacted laws to build pathways for.")
    args = ap.parse_args()
    engine = create_engine(args.prod_dsn or settings.database_url)
    region = args.region.upper()

    # 1) Upsert entities (always the full directory — US + EU — so links resolve regardless of region).
    if not args.test:
        with engine.begin() as c:
            for e in ENTITIES:
                c.execute(text("""
                    insert into compliance_entity
                      (slug,name,entity_type,region,url,registration_url,jurisdiction_scope,home_state,materials,description)
                    values (:slug,:name,:entity_type,:region,:url,:registration_url,:jurisdiction_scope,:home_state,
                            cast(:materials as jsonb),:description)
                    on conflict (slug) do update set
                      name=excluded.name, entity_type=excluded.entity_type, region=excluded.region, url=excluded.url,
                      registration_url=excluded.registration_url, jurisdiction_scope=excluded.jurisdiction_scope,
                      home_state=excluded.home_state, materials=excluded.materials, description=excluded.description
                """), {**e, "region": e.get("region", "US"),
                       "materials": json.dumps(e.get("materials")),
                       "home_state": e.get("home_state")})
    print(f"Entities upserted: {len(ENTITIES)}")

    # entity slug -> id + fields
    with engine.connect() as c:
        ents = {r[0]: {"id": r[1], "slug": r[0], "name": r[2], "url": r[3], "registration_url": r[4]}
                for r in c.execute(text(
                    "select slug,id,name,url,registration_url from compliance_entity"))}

    # 2) Build pathways for every enacted law. Region filter: US excludes federal (state='US');
    # EU takes all EU rows; "all" does both. `b.region` drives per-row routing (US model-based vs EU
    # CELEX-based) so an EU act is never run through US management-model logic.
    if region == "US":
        region_clause = "and b.region='US' and b.state!='US'"
    elif region == "ALL":
        region_clause = "and ((b.region='US' and b.state!='US') or b.region!='US')"
    elif "," in region:
        # Explicit CSV list, e.g. FR,JP,UK,DE,EU. Codes are validated (alnum, <=4) before interpolation.
        codes = [c.strip() for c in region.split(",") if c.strip()]
        if not all(c.isalnum() and len(c) <= 4 for c in codes):
            sys.exit(f"invalid --region list: {region}")
        # US in the list means "US bills excluding the federal state='US' pseudo-row".
        parts = []
        if "US" in codes:
            parts.append("(b.region='US' and b.state!='US')")
        foreign = [c for c in codes if c != "US"]
        if foreign:
            parts.append("b.region in (" + ",".join(f"'{c}'" for c in foreign) + ")")
        region_clause = "and (" + " or ".join(parts) + ")"
    else:
        region_clause = "and b.region=:region"
    sql = text(f"""
        select b.id, b.region, b.state, b.bill_number,
               b.compliance_details->'management'->>'management_model',
               b.compliance_details->'management'->>'coordination_scope',
               (b.compliance_details->'management'->>'confidence')::float,
               b.material_categories, b.source_url,
               (select min(d.deadline_date) from compliance_deadlines d
                  where d.bill_id=b.id and d.deadline_date>=current_date),
               exists(select 1 from bill_fee_citation f where f.bill_id=b.id),
               b.instrument_type,
               exists(select 1 from bill_texts t where t.bill_id=b.id)
        from bills b
        where b.ce_relevant and b.status='enacted' {region_clause}
          {"and exists (select 1 from compliance_pathway x where x.bill_id=b.id)" if args.only_existing else ""}
    """)
    params = {} if (region in ("US", "ALL") or "," in region) else {"region": region}
    with engine.connect() as c:
        rows = list(c.execute(sql, params))

    tally = {}
    samples = []
    for r in rows:
        bid, bregion = r[0], r[1]
        p = build_pathway(r[2:], ents, region=bregion)
        tally[p["action_type"]] = tally.get(p["action_type"], 0) + 1
        if len(samples) < 12:
            samples.append((r[2], r[3], p))
        if not args.test:
            ent_id = ents[p["entity_slug"]]["id"] if p["entity_slug"] else None
            with engine.begin() as c:
                c.execute(text("""
                    insert into compliance_pathway
                      (bill_id,entity_id,region,management_model,action_type,action_summary,
                       registration_url,next_deadline_date,has_fee,confidence,basis)
                    values (:bid,:eid,:region,:mm,:at,:sm,:reg,:dl,:fee,:conf,:basis)
                    on conflict (bill_id) do update set
                      entity_id=excluded.entity_id, region=excluded.region,
                      management_model=excluded.management_model,
                      action_type=excluded.action_type, action_summary=excluded.action_summary,
                      registration_url=excluded.registration_url, next_deadline_date=excluded.next_deadline_date,
                      has_fee=excluded.has_fee, confidence=excluded.confidence, basis=excluded.basis
                    where compliance_pathway.basis is distinct from 'ai_verified'
                """), {"bid": bid, "eid": ent_id, "region": bregion, "mm": p["management_model"],
                       "at": p["action_type"], "sm": p["action_summary"], "reg": p["registration_url"],
                       "dl": p["next_deadline_date"], "fee": p["has_fee"], "conf": p["confidence"],
                       "basis": p["basis"]})

    print(f"Pathways built: {len(rows)}  region={region}  (test={args.test})\n")
    print("ACTION TYPE tally:")
    for k, v in sorted(tally.items(), key=lambda x: -x[1]):
        print(f"  {v:3d}  {k}")
    print("\nSamples:")
    for st, bn, p in samples:
        ent = p["entity_slug"] or "-"
        print(f"  {st} {bn:16s} [{p['action_type']:>20s} via {ent}]  {p['action_summary'][:80]}")


if __name__ == "__main__":
    main()

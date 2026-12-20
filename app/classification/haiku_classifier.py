import json
import re
from dataclasses import dataclass, field

import anthropic
import structlog

from app.classification.summary_style import SUMMARY_RULES, finalize_summary
from app.config import settings
from app.utils.retry import retry_with_backoff

log = structlog.get_logger()

HAIKU_MODEL = "claude-haiku-4-5-20251001"

# Instruments that are circular-economy policy by definition. A bill the classifier tags with
# one of these is in scope on its own, independent of the narrow "is_ce_relevant" judgment:
# right-to-repair, deposit-return, etc. are tracked policy instruments even though they aren't
# EPR in the strict sense (e.g. CA SB-244 "Right to Repair Act").
TRACKED_INSTRUMENTS = frozenset({
    "epr", "right_to_repair", "recycled_content", "deposit_return", "waste_shipment",
    "product_ban", "disposal_ban", "sharing",
})
# "sharing" (founder decision 2026-12-20) — laws that enable, regulate, fund or require the SHARED USE of
# products instead of individual ownership: car-sharing (station-based, free-floating, peer-to-peer),
# bike / e-scooter sharing schemes, tool and product lending libraries, product-as-a-service / leasing
# models promoted for circular aims, sharing-economy promotion ordinances. It is the "Share" step of the
# butterfly diagram, which had no source before this tag. Ride-hailing / taxi apps (TNCs) and short-term
# home rentals stay OUT: they share a ride or a home, not a product whose production sharing avoids.
# Bans count in scope on the tag alone (founder decision 2026-12-16): a ban decides what a producer may
# sell into a market ("product_ban": single-use items, carry-out bags, foam foodware) or how a material
# must be managed at end of life ("disposal_ban": landfill / incineration bans). It is circular-economy
# law whether or not the market also has EPR. Anti-littering rules are NOT product bans (they forbid
# dropping an item, not selling it) and stay out, as do waste collection, sorting and sanitation rules
# that place no duty on producers and no end-of-life management requirement.
# "waste_shipment" — transboundary / cross-border movement, import/export, and interjurisdictional
# transfer of WASTE, SCRAP, and RECYCLABLE / SECONDARY materials for recovery, recycling, or disposal
# (Basel/Waigani-style controls, hazardous-waste export-import regimes, e-scrap and scrap-metal trade).
# Tracked so a bill the classifier tags with it lands in scope on that basis alone, independent of the
# narrow is_ce_relevant judgment (which historically, confidently, excluded these). Requested by an
# e-scrap recovery customer; existing corpus is flipped + tagged adjacency='transboundary' by
# scripts/backfill_adjacency.py. See docs/SCOPE_FACET_AND_MATERIAL_NAVIGATION.md.
# The biological cycle of the circular economy — bio-based / biomanufactured materials,
# regenerative agriculture & soil health, organics recycling / composting — is in scope too,
# but it's modeled on the MATERIAL axis (material_categories: "biobased", "agriculture",
# "organics"), not as instruments. Those bills use ordinary policy levers (grants, incentives,
# standards, disposal bans), so their instrument_type is whatever mechanism applies (often
# "other"). They ride into scope via is_ce_relevant=True — the system prompt explicitly names
# the biological cycle as relevant — rather than a tracked-instrument tag. (We don't auto-track
# on material because material_categories is a loose multi-value tag and would over-capture,
# e.g. a pesticide bill tagged "agriculture".)
# "labeling" and "preemption" are deliberately NOT here. Both are generic instruments that apply
# far outside circular-economy policy — ingredient/nutrition/country-of-origin labeling, or
# preemption of tobacco, firearm, employment, and tax rules. Counting them in scope on the tag
# alone forced obvious non-EPR bills into the tracker (WV HB-4985 foreign-ownership preemption,
# WI AB-1213 menstrual-product labeling, OK firearm preemption) whose own reasoning said "not
# product stewardship, EPR, or circular economy policy". So a labeling/preemption bill now
# counts as in scope only when the classifier independently set is_ce_relevant=True (recycling-
# label mandates, preemption of bottle-bill / EPR laws). scripts/hide_negated_labeling_preemption.py
# applies the same correction to existing rows.
# "chemical_restriction", "budget" (generic appropriations), and "other" are excluded for the
# same reason: not circular-economy instruments. chemical_restriction surfaced chemical-safety
# bills like CA SB-236 (hair relaxer ingredients). The classifier may still tag a bill with any
# of these; it just won't count as in-scope on that basis alone.
# "incentives" — the FINANCIAL lever (tax credits/deductions/rebates, appropriations/grants/
# funding programs, procurement/tenders) — is also NOT tracked: it rides into scope via
# is_ce_relevant, like the biological cycle, because money only counts when it funds a
# circular-economy outcome (a recycling grant or compost tax credit — yes; a generic
# appropriation — no). It supersedes the in-scope use of "budget", which now means only
# circularity-unrelated appropriations. See scripts/reclassify_incentives.py.

# Region code -> human label injected into the prompts. The taxonomy (instruments, materials) is
# region-neutral; only the framing changes so the same classifier works on EU/UK text. See
# plan serene-munching-brook (EU lean spike).
REGION_LABELS = {
    "US": "United States",
    "EU": "European Union",
    "UK": "United Kingdom",
    "JP": "Japan",
    "FR": "France",
    "DE": "Germany",
    "NL": "Netherlands",
    "ES": "Spain",
    "CL": "Chile",
    "SE": "Sweden",
    "IE": "Ireland",
    "AT": "Austria",
    "BR": "Brazil",
    "CH": "Switzerland",
    "PL": "Poland",
    "KR": "South Korea",
    "TW": "Taiwan",
    "RU": "Russia",
    "ZA": "South Africa",
    "KE": "Kenya",
    "RW": "Rwanda",
    "DK": "Denmark",
    "FI": "Finland",
    "LU": "Luxembourg",
    "EE": "Estonia",
    "LV": "Latvia",
    "SK": "Slovakia",
    "LT": "Lithuania",
    "SI": "Slovenia",
    "CZ": "Czechia",
    "CA": "Canada",
    "AU": "Australia",
    "CN": "China",
    "MX": "Mexico",
    "CO": "Colombia",
    "UY": "Uruguay",
    "PE": "Peru",
    "CR": "Costa Rica",
    "HN": "Honduras",
    "IN": "India",
    "IT": "Italy",
    "NO": "Norway",
    "TR": "Türkiye",
    "EC": "Ecuador",
    "MY": "Malaysia",
    "ID": "Indonesia",
    "PH": "Philippines",
    "VN": "Vietnam",
    "TH": "Thailand",
    "NZ": "New Zealand",
    "WS": "Samoa",
    "MK": "North Macedonia",
    "BA": "Bosnia and Herzegovina",
    "AL": "Albania",
    "UA": "Ukraine",
    "SG": "Singapore",
    "RS": "Serbia",
    "RO": "Romania",
    "PT": "Portugal",
    "HU": "Hungary",
    "GR": "Greece",
    "HR": "Croatia",
    "MT": "Malta",
    "BG": "Bulgaria",
    "CY": "Cyprus",
    "BE": "Belgium",
}


def region_label(region: str | None) -> str:
    # Fall back to the jurisdiction tree so a newly added country is named, never left as a bare code
    # ("MD" would read as Maryland).
    from app.geo.jurisdictions import COUNTRIES
    code = (region or "US").upper()
    return REGION_LABELS.get(code) or (COUNTRIES.get(code) or (region or "United States",))[0]


SYSTEM_PROMPT_TEMPLATE = """\
You are an expert in {region} environmental policy and Extended Producer Responsibility (EPR) legislation. \
Analyze legislative and regulatory measures and classify their relevance to EPR, product stewardship, \
circular economy policy, right-to-repair, recycled content mandates, deposit return schemes, or measures \
that preempt or override such laws. \
Many jurisdictions — especially in Latin America — implement producer responsibility under DIFFERENT names; \
treat these as in-scope forms of EPR (instrument_type "epr"): shared / co-responsibility for the product \
life cycle (responsabilidade compartilhada, responsabilidad compartida, corresponsabilidad), extended \
producer responsibility (responsabilidad extendida del productor / REP, responsabilidade estendida do \
produtor), reverse logistics / take-back systems (logística reversa, logística inversa, sistema de \
logística reversa), sectoral take-back agreements (acordo setorial), and producer/importer waste-management \
plan obligations (plan de manejo, plano de gerenciamento de resíduos, gestión integral de residuos). \
Circular economy scope includes both the technical cycle (the above) and the biological cycle: \
bio-based / biomanufactured materials (biopolymers, bioplastics, compostable materials), regenerative \
agriculture & soil health (healthy soils, cover crops, carbon farming, biochar), and organics recycling / \
composting infrastructure (source-separated organics, anaerobic digestion, compost market development). \
The inner loops between use and recycling are in scope in both cycles: SHARING (shared use of products \
instead of individual ownership), REUSE, UPCYCLING and REPURPOSING of \
products and materials (including duties on retailers or institutions to repurpose packaging, and funding \
for upcycling programs), and BY-PRODUCTS and CASCADING use — by-product status under waste law, animal \
by-products and derived products not intended for human consumption, surplus-food donation and edible-food \
recovery, and residues processed into feed, fertiliser or new materials. Burning a by-product for heat or \
power is energy recovery, not cascading use. \
The technical cycle also covers the END-OF-LIFE and DECOMMISSIONING of durable products and infrastructure \
assets — mandatory take-back, removal, recycling, and site restoration at the end of service life \
(end-of-life vehicles, electronics, batteries, solar panels and utility-scale solar/wind facilities, \
oil/gas wells), and the FINANCIAL-ASSURANCE mechanisms that guarantee it (decommissioning bonds, surety, \
dedicated decommissioning funds) — but only when a physical product or material stream is retired. \
Two adjacent subjects are in scope ONLY through their circular-economy tie: material LEAKAGE into or \
RECOVERY from waterways (microplastics, marine litter, biosolids / water reuse) and BIODIVERSITY as an \
outcome of material or sourcing choices (deforestation-free sourcing, regenerative / nature-positive \
outcomes) — never general water-quality or species-conservation law. \
MARKET-ACCESS RESTRICTIONS on products and packaging are in scope even with no producer-responsibility \
scheme attached: bans, phase-outs or restrictions on making, selling, distributing or handing out \
single-use items, carry-out / shopping bags, take-out foodware and food-service packaging, foam / \
polystyrene, straws, cutlery and similar products, and mandatory charges on single-use items meant to cut \
their use. They decide what a producer may put on the market, which is core circular-economy law. OUT of \
scope: anti-littering rules (they forbid dropping an item, not selling it), and municipal waste \
collection, sorting, street-cleaning or sanitation rules — unless they place obligations on producers \
or govern end-of-life management of a product or material stream.\
"""

USER_TEMPLATE = """\
Analyze this {region} legislative or regulatory measure and respond with ONLY valid JSON — no prose, no markdown.

Jurisdiction: {state}
Bill: {bill_number}
Status: {status}
Title: {title}
Description: {description}
Text excerpt (first 2000 chars):
{text_excerpt}

Return this exact JSON structure:
{{
  "is_ce_relevant": <true or false>,
  "confidence": <float 0.0-1.0>,
  "material_categories": <list from: ["plastic_packaging","paper_packaging","glass","metals","electronics","batteries","paint","carpet","mattresses","tires","vehicles","construction","furniture","used_oil","pharmaceuticals","solar_panels","textiles","organics","biobased","agriculture","hazardous_materials","water","biodiversity","other"]>,
  "instrument_types": <list of one or more from: "epr","right_to_repair","recycled_content","deposit_return","incentives","labeling","chemical_restriction","preemption","disposal_ban","product_ban","organics_diversion","waste_shipment","sharing","budget","other"; put the primary/most-central instrument FIRST. A law is often several at once (e.g. an EPR law with recycled-content + labeling mandates)>,
  "stance": <one of: "advances","weakens","neutral">,
  "urgency": <one of: "high","medium","low">,
  "reasoning": "<1 sentence max>",
  "summary": "<what the measure requires, and of whom; follow the Summary rules below>",
  "title_language": "<ISO 639-1 code of the language the Title is written in, e.g. \\"en\\", \\"ru\\", \\"pl\\">",
  "english_title": "<if the Title is NOT in English: a faithful English translation of the official title, keeping official numbering and dates, no commentary; if the Title is already in English: \\"\\">"
}}

Summary rules (the reader-facing summary; Status above tells you whether the measure is law yet):
{summary_rules}

Stance = the bill's direction relative to its instrument, NOT whether you favor it:
  - "advances": establishes, strengthens, broadens, or funds the policy (e.g. creates a
    repair mandate or EPR program), OR repeals/limits a preemption that blocked it.
  - "weakens": exempts or carves out products/entities from the policy, narrows its scope,
    repeals it, or newly preempts local authority to enact it. A small-producer carve-out
    inside an otherwise-establishing bill is still "advances" — judge the bill's net effect.
  - "neutral": study/task-force/appropriations-only/administrative, or genuinely unclear.

Urgency guide: high = enrolled/passed/enacted or imminent deadline; medium = passed committee or floor vote scheduled; low = introduced/early committee.

Missing text: if no text excerpt (and little/no description) is provided, classify from the TITLE.
A title that is itself an unambiguous in-scope signal — it names extended producer responsibility or
"producer responsibility", packaging/plastic reduction, recycled content, right to repair, a deposit
return / bottle bill, single-use plastic or carry-out bag restrictions, organics/compost diversion, upcycling or
repurposing, by-products or food donation/recovery, or circular economy — is sufficient to set is_ce_relevant=true with confidence >= 0.6. Do NOT set
is_ce_relevant=false or report low confidence MERELY because the full text is unavailable; only do so
when the title/description themselves indicate the bill is out of scope.

Producer-responsibility variants: the same policy goes by different names across jurisdictions — set
is_ce_relevant=true and put "epr" in instrument_types when a measure establishes or strengthens any of:
shared / co-responsibility for a product's life cycle (responsabilidade compartilhada pelo ciclo de vida,
responsabilidad compartida, corresponsabilidad), extended producer responsibility (responsabilidad
extendida del productor / REP), reverse logistics or take-back systems (logística reversa, logística
inversa, sistema de logística reversa), sectoral take-back agreements (acordo setorial), or an obligation
on producers/importers/distributors to run a waste-management plan for their products (plan de manejo,
plano de gerenciamento de resíduos sólidos). These are EPR even when the text never says "EPR". A generic
integrated-waste-management or recycling-targets law that assigns NO producer/importer obligation is
circular-economy relevant but not "epr" — tag its actual lever instead.

End-of-life & decommissioning: a measure that governs how a durable product or infrastructure asset is
RETIRED — mandatory take-back / removal, recycling or safe disposal, and SITE RESTORATION at the end of
its service life (end-of-life vehicles, e-waste, batteries, solar panels and utility-scale solar/wind
facilities, oil/gas wells) — is circular-economy relevant; set is_ce_relevant=true and tag the material
(e.g. "solar_panels","vehicles","batteries","electronics","construction","tires"). Pick the instrument by
the LEVER: a producer/owner duty to take back, remove, or decommission the product at end of life → "epr";
a FINANCIAL-ASSURANCE requirement that guarantees decommissioning — a bond, surety, or dedicated
decommissioning fund — → "incentives"; an end-of-life landfill/disposal prohibition → "disposal_ban"; else
"other". A law may carry several (e.g. a removal duty backed by a bond → ["epr","incentives"]). IN SCOPE
ONLY when a physical product or material stream is retired — NOT human/medical end-of-life, and NOT
financial or real-property abandonment (foreclosure, abandoned buildings/vehicles with no
material-recovery or decommissioning duty).

Biological cycle: bills on bio-based / biomanufactured materials (biopolymers, bioplastics,
compostable materials), regenerative agriculture & soil health (healthy soils, cover crops,
carbon farming, biochar), or organics recycling / composting (source-separated organics,
anaerobic digestion, compost market development) ARE circular-economy relevant — set
is_ce_relevant=true. Tag their material as "biobased", "agriculture", or "organics"; include the
actual policy lever in instrument_types (an organics diversion / mandatory-composting mandate →
"organics_diversion"; a landfill/disposal ban → "disposal_ban"; another standard/ban → its type;
a financial lever → "incentives"; else "other").

Incentives: when the bill's PRIMARY lever is financial — a tax credit / deduction / rebate, an
appropriation / grant / funding program, a public procurement / tender, or a mandatory charge / levy /
tax on a product meant to discourage its use (a single-use bag or cup charge) — and it serves a
circular-economy or biological-cycle outcome (recycling, reuse, repair, composting, soil
health, bio-based materials, an EPR/stewardship program), include "incentives" in instrument_types
and set is_ce_relevant=true. A generic appropriation NOT tied to a circular-economy outcome is "budget".

Product ban (market access): a ban, phase-out or restriction on MAKING, SELLING, DISTRIBUTING, IMPORTING
or HANDING OUT a product or packaging — single-use plastics, carry-out / shopping bags (plastic or paper),
foam / polystyrene foodware, straws, cutlery, cups and lids, take-out containers, microbeads, single-use
hotel toiletries — set is_ce_relevant=true and put "product_ban" in instrument_types. Tag the material:
bags, foodware and take-out packaging are "plastic_packaging" (and "paper_packaging" when paper items are
covered). A mandatory CHARGE, levy, tax or minimum price on such items (a single-use bag charge, a cup
levy) is in scope too, but it is a financial disincentive, not a ban: set is_ce_relevant=true and tag it
"incentives". A charge does NOT restrict market access — the item can still be sold — so a charge,
levy or tax ALONE is never "product_ban" (e.g. the UK Single Use Carrier Bags Charge, Ireland's plastic bag
levy, a municipal packaging tax → ["incentives"] only). Add "product_ban" only when the same measure also
bans, phases out or restricts the item (e.g. a thin-bag ban plus a charge on thicker bags). Do NOT use
"product_ban" for an anti-littering rule (forbidding dropping or abandoning an item — out of scope) or a
substance restriction in a product (PFAS, BPA → "chemical_restriction").

Disposal ban vs organics diversion (two mechanism instruments, kept distinct):
  - "disposal_ban": the lever is a PROHIBITION on end-of-life disposal — a bill that bans or
    restricts sending specified materials to landfill or incineration to force diversion (e.g. an
    e-waste, battery, yard-waste, food-waste, or C&D landfill ban; "may not be disposed of in a
    landfill"). The mechanism is the ban itself; tag the material separately. A ban on SELLING or
    HANDING OUT a product is "product_ban", not "disposal_ban".
  - "organics_diversion": the lever is a POSITIVE mandate to divert organic / food waste from
    disposal — mandatory source-separation or curbside organics collection, a commercial-generator
    organics-recycling requirement, an anaerobic-digestion / composting mandate, or a food-donation /
    food-rescue requirement. Use this (not "disposal_ban") for organics-specific diversion duties;
    material stays "organics". If an organics bill is ONLY a landfill ban with no diversion duty, use
    "disposal_ban". Do not use either for a purely financial composting grant — that is "incentives".

Waste shipment / transboundary movement: a measure that governs the CROSS-BORDER or INTERJURISDICTIONAL
MOVEMENT of waste, scrap, or recyclable / secondary materials — import / export controls, transboundary
or cross-border / interstate / interprovincial shipment, notification-and-consent regimes, or trade of
these material streams for recovery, recycling, reuse, or disposal. This is the Basel / Waigani
Convention family and hazardous-waste export-import law, plus e-scrap (used electronics) and scrap-metal
trade. Set is_ce_relevant=true and put "waste_shipment" FIRST in instrument_types; tag the material
(e.g. "electronics","batteries","metals","hazardous_materials"). IN SCOPE ONLY when the thing being
moved is WASTE / SCRAP / END-OF-LIFE / RECYCLABLE / SECONDARY material — NOT ordinary trade or
import/export of new consumer goods, food / beverages, fuel, alcohol, animal feed, or agricultural
commodities, which are out of scope regardless of any "import"/"export" wording. Nuclear / radioactive
waste and medical-waste shipment stay OUT (their own segments) unless the measure also carries a
circular mechanism (recycling / recovery / reuse / EPR).

Sharing: a measure that enables, regulates, funds or requires the SHARED USE of products instead of
individual ownership — car-sharing (station-based, free-floating or peer-to-peer car-sharing programs),
bike, e-bike or e-scooter sharing schemes, tool / product lending libraries, product-as-a-service or
leasing models promoted for circular aims, and ordinances or strategies promoting the sharing economy of
goods. It includes parking, licensing, insurance, tax and procurement rules written specifically for
these schemes, and it holds even when the measure reads as transport, traffic or licensing law: a
car-sharing act, a shared-bicycle or shared-mobility licensing act, or a rental e-scooter trial order is
in scope, because sharing a vehicle replaces vehicles that would otherwise be made and owned. Set is_ce_relevant=true and put "sharing" in instrument_types (FIRST when sharing is the
measure's subject; a funding lever also gets "incentives"); tag the material ("vehicles" for car-sharing,
"other" for bikes / scooters / tools). OUT of scope: ride-hailing / taxi-app (transportation network
company) regulation, short-term home or room rentals, general public-transport law, and traffic rules
that only mention shared vehicles in passing.

Ecodesign implementing measures (founder decision 2026-12-20): an ecodesign / energy-related-products
regulation for a product group is in scope when it sets RESOURCE-EFFICIENCY requirements — spare-part
availability, repair and maintenance information for repairers, removability or replaceability of parts
or batteries, dismantling for recycling, recyclability or recycled-content information. Put
"right_to_repair" in instrument_types when it sets spare-part or repair duties. A regulation that sets
ONLY energy-efficiency, standby or emission limits is out of scope (is_ce_relevant=false).

Landfill and disposal taxes (founder decision 2026-12-20): a tax or levy charged per tonne of waste sent
to landfill or disposal (landfill tax, landfill levy, waste disposal levy, landfill disposals tax) is a
financial disincentive in scope: set is_ce_relevant=true and put "incentives" in instrument_types. This
covers the principal act or regulations and the orders that set the rates; commencement orders,
administration, records and collection-procedure regulations stay out.

Water & biodiversity: two cross-cutting subjects, in scope ONLY through their circular-economy tie —
NOT as general environmental law. Tag "water" for material LEAKAGE into or RECOVERY from waterways —
microplastics / microfibers, marine litter & plastic pollution in waterways, biosolids / sewage-sludge
reuse, water reuse / reclaimed water, nutrient recovery — NOT drinking-water standards, water rights,
dams, flooding, or general water quality. Tag "biodiversity" when a measure targets biodiversity as an
OUTCOME of material or sourcing choices — deforestation-/conversion-free supply chains, regenerative /
pollinator outcomes, nature-positive procurement — NOT endangered-species protection, habitat / land
conservation, or hunting / fishing. If a bill is purely conservation or water-quality with no material
or circular angle, set is_ce_relevant=false. Include the actual policy lever in instrument_types (a
standard/ban → its type; a financial lever → "incentives"; else "other").

Material notes: "vehicles" = end-of-life vehicles / automotive recycling (ELV). "construction" =
construction & demolition materials (concrete, aggregate, lumber, gypsum). "furniture" = furniture
and mattresses-adjacent furnishings EPR. "used_oil" = used lubricating/motor oil stewardship.
"water" = material leakage/recovery in waterways (microplastics, marine litter, biosolids / water
reuse, nutrient recovery) — NOT general water quality. "biodiversity" = biodiversity as an outcome of
material/sourcing choices (deforestation-free sourcing, pollinator / regenerative outcomes) — NOT
species conservation.
"""


SUMMARIZE_TEMPLATE = """\
Write the reader-facing summary of this {region} legislative or regulatory measure from its text. \
Respond with ONLY valid JSON — no prose, no markdown: {{"summary": "<the summary>"}}

Jurisdiction: {state}
Bill: {bill_number}
Status: {status}
Title: {title}
Text excerpt:
{text_excerpt}

Summary rules (Status above tells you whether the measure is law yet):
{summary_rules}
"""


_VALID_STANCES = frozenset({"advances", "weakens", "neutral"})


@dataclass
class HaikuResult:
    is_ce_relevant: bool
    confidence: float
    material_categories: list[str]
    instrument_type: str  # representative "primary" (first of instrument_types)
    urgency: str
    reasoning: str
    stance: str = "neutral"
    # Plain description of what the measure requires, and of whom (summary_style.py), plus the
    # missing-text note when there was no text excerpt. Shown to readers as the bill summary;
    # `reasoning` is the classification rationale and is not reader copy (Copy Principles, "Bill
    # modals"). Empty when the model omits it; callers keep the stored summary then.
    summary: str = ""
    instrument_types: list[str] = field(default_factory=list)  # full set, primary first
    raw_response: str = ""
    # English rendering of a non-English title, and the title's language (ISO 639-1). The pipeline
    # stores the original in bills.title_native and shows this one (apply_english_title in
    # title_style.py). Empty when the title is already English or the model omitted it.
    english_title: str = ""
    title_language: str = ""


_CHARGE_WORDS = re.compile(
    r"\b(charges?|levy|levies|tax(es)?|fees?|pric(e|es|ing)|paid use|surcharge|skatt|abgabe|steuer\w*|"
    r"redevance|taxa|cobro|cobran[çc]a|tasa|contribui[çc][ãa]o|Ücret)\b", re.I)
_BAN_WORDS = re.compile(
    r"\b(bans?|banned|banning|prohibit\w*|prohibition|phase[- ]?outs?|phas(e|es|ing) out|forbid\w*|"
    r"verbot\w*|interdi\w*|proibi\w*|prohib\w*|禁止)\b", re.I)


def drop_ban_tag_for_charge_only(instruments: list[str], *texts: str) -> list[str]:
    """A charge, levy or tax on a single-use item is a financial disincentive ("incentives"), not a
    product ban: the item can still be sold. The model tends to add "product_ban" next to "incentives"
    anyway, so when the title / reasoning describe a charge and name no ban, the ban tag is dropped."""
    if "product_ban" not in instruments or "incentives" not in instruments:
        return instruments
    blob = " ".join(t for t in texts if t)
    if _CHARGE_WORDS.search(blob) and not _BAN_WORDS.search(blob):
        return [i for i in instruments if i != "product_ban"]
    return instruments


def _parse_instruments(data: dict) -> list[str]:
    """Read instrument_types (list) with back-compat for the old single instrument_type. Cleans
    blanks, dedups (order-preserving), defaults to ['other']."""
    raw = data.get("instrument_types")
    if not isinstance(raw, list):
        one = data.get("instrument_type")
        raw = [one] if one else []
    out: list[str] = []
    for i in raw:
        if isinstance(i, str) and i and i not in out:
            out.append(i)
    return out or ["other"]


class HaikuClassifier:
    def __init__(self, client: anthropic.AsyncAnthropic | None = None):
        # 60s per-request timeout so a hung call fails fast and the retry wrapper handles it,
        # rather than the SDK's long default timeout freezing a whole classification batch.
        self._client = client or anthropic.AsyncAnthropic(
            api_key=settings.anthropic_api_key, timeout=60.0, max_retries=0
        )

    @retry_with_backoff(max_attempts=3, base_delay=1.0)
    async def classify(
        self,
        state: str,
        bill_number: str,
        title: str,
        description: str = "",
        text_excerpt: str = "",
        region: str = "US",
        status: str = "",
    ) -> HaikuResult:
        label = region_label(region)
        prompt = USER_TEMPLATE.format(
            region=label,
            state=state,
            bill_number=bill_number or "Unknown",
            status=status or "unknown",
            summary_rules=SUMMARY_RULES,
            title=title or "",
            description=(description or "")[:500],
            text_excerpt=text_excerpt[:2000],
        )
        resp = await self._client.messages.create(
            model=HAIKU_MODEL,
            max_tokens=500,  # +100 for english_title
            temperature=0,
            system=SYSTEM_PROMPT_TEMPLATE.format(region=label),
            messages=[{"role": "user", "content": prompt}],
        )
        raw = resp.content[0].text.strip()
        try:
            data = json.loads(raw)
        except json.JSONDecodeError:
            # Try extracting JSON from response
            import re
            match = re.search(r"\{.*\}", raw, re.DOTALL)
            if match:
                data = json.loads(match.group())
            else:
                log.warning("haiku_json_parse_failed", raw=raw[:200])
                return HaikuResult(
                    is_ce_relevant=False,
                    confidence=0.0,
                    material_categories=[],
                    instrument_type="other",
                    instrument_types=["other"],
                    urgency="low",
                    reasoning="parse_error",
                    raw_response=raw,
                )
        stance = str(data.get("stance", "neutral")).lower()
        if stance not in _VALID_STANCES:
            stance = "neutral"
        instruments = drop_ban_tag_for_charge_only(_parse_instruments(data), title, data.get("reasoning", ""))
        return HaikuResult(
            is_ce_relevant=data.get("is_ce_relevant", False),
            confidence=float(data.get("confidence", 0.0)),
            material_categories=data.get("material_categories", []),
            instrument_type=instruments[0],
            instrument_types=instruments,
            urgency=data.get("urgency", "low"),
            reasoning=data.get("reasoning", ""),
            # Meta-commentary stripped and the missing-text note appended in code (summary_style.py).
            summary=finalize_summary(data.get("summary"), has_full_text=bool((text_excerpt or "").strip())),
            stance=stance,
            raw_response=raw,
            english_title=str(data.get("english_title") or "").strip(),
            title_language=str(data.get("title_language") or "").strip().lower(),
        )

    @retry_with_backoff(max_attempts=3, base_delay=1.0)
    async def summarize(
        self,
        state: str,
        bill_number: str,
        title: str,
        text_excerpt: str,
        region: str = "US",
        status: str = "",
    ) -> str:
        """Reader-facing summary only, written from the bill text. For a bill whose summary was written
        before its text arrived (it ends with MISSING_TEXT_NOTE): relevance and tags are left as they
        are, only the summary is rewritten. Returns "" when the model gives nothing usable."""
        prompt = SUMMARIZE_TEMPLATE.format(
            region=region_label(region),
            state=state,
            bill_number=bill_number or "Unknown",
            status=status or "unknown",
            summary_rules=SUMMARY_RULES,
            title=title or "",
            text_excerpt=(text_excerpt or "")[:4000],
        )
        resp = await self._client.messages.create(
            model=HAIKU_MODEL,
            max_tokens=200,
            temperature=0,
            messages=[{"role": "user", "content": prompt}],
        )
        raw = resp.content[0].text.strip()
        match = re.search(r"\{.*\}", raw, re.DOTALL)
        try:
            data = json.loads(match.group() if match else raw)
        except json.JSONDecodeError:
            log.warning("haiku_summarize_parse_failed", raw=raw[:200])
            return ""
        return finalize_summary(data.get("summary"), has_full_text=bool((text_excerpt or "").strip()))

    async def classify_batch(
        self,
        bills: list[dict],
        max_calls: int = 100,
    ) -> list[tuple[dict, HaikuResult]]:
        """Classify up to max_calls bills. Each bill dict needs: state, bill_number, title, description."""
        results = []
        for bill in bills[:max_calls]:
            try:
                result = await self.classify(
                    state=bill.get("state", ""),
                    bill_number=bill.get("bill_number", ""),
                    title=bill.get("title", ""),
                    description=bill.get("description", ""),
                    text_excerpt=bill.get("text_excerpt", ""),
                    region=bill.get("region", "US"),
                    status=bill.get("status") or "",
                )
                results.append((bill, result))
            except Exception as e:
                log.error("haiku_classify_failed", bill_number=bill.get("bill_number"), error=str(e), error_type=type(e).__name__)
        return results

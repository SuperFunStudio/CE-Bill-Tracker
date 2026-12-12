"""Vocabulary for producer_charge rows (migration 057): one row per line on a producer's itemized bill.

A Snapshot "receipt" is the set of rows that apply to one market, one product category and one payer
role, multiplied by the client's volumes. Every amount a business owes because it places a product or
its packaging on a market is a line, whoever it is paid to: a PRO, a ministry, a tax office or a city.

The lists below are mirrored in the migration's CHECK constraints; tests/test_producer_charges.py fails
if the two drift.
"""

# What kind of money the line is. Order is the order lines print on a receipt.
LINE_TYPES = (
    "pro_fee",             # paid to a PRO, compliance scheme or deposit-system operator
    "government_epr_fee",  # EPR fee paid to an authority, public fund or state-run scheme
    "product_tax",         # tax on products/packaging placed on the market, owed regardless of scheme
    "registration_admin",  # registration, licence, application, subsistence or reporting fees
    "municipal_tax",       # a city's tax on products or packaging
    "shortfall_levy",      # owed only if a target is missed, or as the alternative to joining a scheme
    "collected_charge",    # collected from customers and remitted (bag, cup or container charges)
    "deposit",             # refundable deposit or deposit-system handling fee
    "penalty",             # fine or sanction
    "other_party_cost",    # borne by someone else (waste operators, landfill taxes, facility permits)
)

# Lines that only bite on failure, and lines the business collects and passes on rather than bears.
CONTINGENT_TYPES = frozenset({"shortfall_levy", "penalty"})
PASS_THROUGH_TYPES = frozenset({"collected_charge", "deposit"})
# Lines that never appear on the producer's own receipt (kept for completeness and for clients who
# also run take-back or treatment).
OFF_RECEIPT_TYPES = frozenset({"other_party_cost"})

PAYERS = (
    "producer",            # brand owner, manufacturer or first business to place it on the market
    "importer",
    "franchisor",
    "retailer_or_outlet",  # the shop, restaurant or seller (a franchisee is an outlet)
    "consumer",
    "pro_or_scheme",
    "waste_operator",
    "public_body",
    "unclear",
)

CATEGORIES = (
    "packaging", "textiles", "electronics", "batteries", "vehicles", "furniture", "chemicals",
    "pharma", "solar", "construction", "other",
)

BASES = (
    "per_kg", "per_tonne", "per_lb", "per_short_ton", "per_unit", "per_order", "flat_annual", "percent_revenue", "percent_value",
    "per_violation", "other",
)

# Rates by weight, and each one's factor to a metric tonne: a law's own unit is kept (a US law's "ton"
# is 2,000 lb) and the per-tonne equivalent is worked out from it.
WEIGHT_BASES = ("per_kg", "per_tonne", "per_lb", "per_short_ton")
TO_PER_TONNE = {"per_kg": 1000.0, "per_tonne": 1.0, "per_lb": 2204.62262, "per_short_ton": 1.10231131}

# Where the row came from. law_extraction rows are re-derived from bills.compliance_details.fee_amounts
# and keyed by (bill_id, rate_index); every other origin is curated.
ORIGINS = ("law_extraction", "pro_tariff", "authority_schedule", "curated_reference", "deep_dive", "encoded_schedule")

STATUSES = ("in_force", "scheduled", "proposed", "deferred", "expired", "illustrative")

# How far to trust the figure. verified = checked at the primary source; web_checked = secondary
# sources; extracted = read from law text by the extractor, unreviewed; unverified = desk knowledge.
CONFIDENCE = ("verified", "web_checked", "extracted", "unverified")

# ── Program status (fee_program, migration 058) ───────────────────────────────────────────────────

# Where a market's fee program stands, in the order it moves. A bill with no priced line shows the
# stage's sentence instead of a blank.
STAGES = (
    "none",            # no producer fee law for this category
    "proposed",        # bills pending, nothing enacted
    "enacted",         # law in force or adopted; no PRO or fee yet
    "pro_approved",    # PRO appointed or approved; fees not set
    "plan_approved",   # program plan approved; fee schedule still to come
    "fees_published",  # fees published, not yet charged
    "fees_in_force",   # producers are paying
)

# The bill material tags (bills.material_categories) that belong to each fee category: used to count the
# laws and pending bills behind a market's bill. Mirrors STREAMS in dashboard-next/src/lib/producerProfile.ts.
CATEGORY_MATERIALS = {
    "packaging": ("plastic_packaging", "paper_packaging", "glass", "metals"),
    "textiles": ("textiles",),
    "electronics": ("electronics", "lighting"),
    "batteries": ("batteries", "nickel_cadmium"),
    "solar": ("solar_panels",),
    "furniture": ("furniture", "mattresses", "carpet"),
    "vehicles": ("vehicles", "tires", "used_oil", "auto_switches"),
    "construction": ("construction",),
    "chemicals": ("paint", "hazardous_materials", "mercury", "pesticides"),
    "pharma": ("pharmaceuticals", "medical_sharps"),
}

PENDING_STATUSES = ("introduced", "in_committee", "passed_chamber", "passed")

# A program's re-check window tightens as its next dated step nears: a status read a month ago is fine
# for a settled scheme, not for one whose plan is due for approval next week.
NEAR_DEADLINE_DAYS = 60     # within this many days of next_date...
NEAR_DEADLINE_RECHECK = 7   # ...a check older than this is due


def program_due(row: dict, as_of=None) -> str | None:
    """Why a fee_program row needs re-checking on `as_of`, or None when it's fresh.

    - "deadline_passed": its next dated step has arrived since it was checked, so the sentence is
      probably out of date (a plan approved, fees started).
    - "deadline_near": the next step is within NEAR_DEADLINE_DAYS and the check is over a week old.
    - "window": older than its own recheck_days.
    """
    from datetime import date
    as_of = _d(as_of) or date.today()
    checked = _d(row["checked_on"])
    nxt = _d(row.get("next_date"))
    age = (as_of - checked).days
    if nxt and checked < nxt <= as_of:
        return "deadline_passed"
    if nxt and 0 <= (nxt - as_of).days <= NEAR_DEADLINE_DAYS and age > NEAR_DEADLINE_RECHECK:
        return "deadline_near"
    if age > (row.get("recheck_days") or 90):
        return "window"
    return None

# ── Fee classes: which rate applies to an item (producer_charge.fee_class) ─────────────────────────

# A small shared vocabulary for per-kg and per-item rates, so an estimate can pick, in each program,
# the rates that apply to one item. *_any classes are a program's single rate for a whole material family.
FEE_CLASSES = (
    "paper_board", "carton", "glass", "aluminium", "steel", "metal_any",
    "rigid_pet", "rigid_pe_pp", "rigid_ps", "rigid_other_plastic", "flexible_plastic", "plastic_any",
    "compostable", "wood", "composite",
    "sup_cup", "sup_food_container", "sup_bev_container", "sup_bag", "sup_cutlery",
    "textile_kg", "textile_tshirt", "textile_shirt", "textile_sweater", "textile_jeans", "textile_trousers",
    "textile_coat", "textile_footwear", "textile_item",
)

_MATERIAL_TAG_CLASS = {
    "aluminum_packaging": "aluminium", "glass_packaging": "glass", "plastic_film": "flexible_plastic",
    "paper_packaging": "paper_board", "compostable_packaging": "compostable", "wood_packaging": "wood",
    "pet_bottle_packaging": "rigid_pet", "plastic_packaging": "plastic_any",
}


def fee_class(label: str, category: str, basis: str, materials=None) -> str | None:
    """The fee class of a curated or encoded rate, from its label (and material tags as a fallback).
    None when the line isn't a volume rate an item estimate should use: flat fees, credits and
    maluses, reusable-item rates, ceramics."""
    import re
    if basis not in ("per_kg", "per_tonne", "per_lb", "per_short_ton", "per_unit"):
        return None
    t = (label or "").lower()
    if re.search(r"\b(bonus|credit|malus|penalt)", t) or "reusable" in t or ("ceramic" in t and "glass" not in t) \
            or re.search(r"non-consumer|tertiary|transport packaging|pallet", t):
        return None
    if category == "textiles":
        if "t-shirt" in t or "tee" in t.split():
            return "textile_tshirt"
        if re.search(r"trainer|shoe|footwear|sneaker", t):
            return "textile_footwear"
        if re.search(r"trouser|pants", t):
            return "textile_trousers"
        if re.search(r"jeans|denim", t):
            return "textile_jeans"
        if re.search(r"\bshirt|blouse", t):
            return "textile_shirt"
        if re.search(r"sweater|jumper|knit|pullover", t):
            return "textile_sweater"
        if re.search(r"\bcoat|jacket", t):
            return "textile_coat"
        return "textile_kg" if basis in WEIGHT_BASES else "textile_item"
    if category != "packaging":
        return None
    # Single-use plastics items (fund levies, city taxes, litter charges) before materials.
    if re.search(r"carrier bag|light.*bag", t):
        return "sup_bag"
    if re.search(r"cutlery|straw", t):
        return "sup_cutlery"
    if re.search(r"\bcups?\b", t):
        return "sup_cup"
    if re.search(r"food container|food packaging|takeaway|take-away|single-use container|tableware|\bplates?\b|\bbowls?\b", t):
        return "sup_food_container"
    if re.search(r"beverage container|drinks? container", t):
        return "sup_bev_container"
    if "composite" in t:
        return "composite"
    if re.search(r"\bcartons?\b|aseptic|gable-top", t):
        return "carton"
    if re.search(r"flexible|film|\bbags?\b|wrap|pouch", t) and not re.search(r"kraft|paper", t):
        return "flexible_plastic"
    if re.search(r"\bpet\b", t):
        return "rigid_pet"
    if re.search(r"\bps\b|xps|\beps\b|polystyrene", t):
        return "rigid_ps"
    if re.search(r"hdpe|ldpe|\bpe\b|\bpp\b|pe/pp|polyethylene|polypropylene", t):
        return "rigid_pe_pp"
    if re.search(r"pvc|other rigid|mixed rigid|other plastic|other / mixed", t):
        return "rigid_other_plastic"
    if "compostable" in t:
        return "compostable"
    if "glass" in t:
        return "glass"
    if "alumin" in t:
        return "aluminium"
    if re.search(r"steel|\btin\b|ferrous", t):
        return "steel"
    if re.search(r"paper|board|kraft|corrugated", t):
        return "paper_board"
    if "plastic" in t:
        return "plastic_any"
    if re.search(r"\bmetals?\b", t):
        return "metal_any"
    if "wood" in t:
        return "wood"
    for m in materials or ():
        if m in _MATERIAL_TAG_CLASS:
            return _MATERIAL_TAG_CLASS[m]
    return None


# ── The receipt ────────────────────────────────────────────────────────────────────────────────────

# Business roles that sit on the producer's side of the counter. A consumer-paid line is still shown
# when the business must collect it (collected_charge, deposit), as a pass-through.
BUSINESS_PAYERS = frozenset({"producer", "importer", "franchisor", "retailer_or_outlet", "unclear"})

COST_TYPES = ("pro_fee", "government_epr_fee", "product_tax", "registration_admin", "municipal_tax")


def _d(v):
    """A date from an ISO string, a date, or None."""
    from datetime import date
    if v is None or isinstance(v, date):
        return v
    return date.fromisoformat(str(v)[:10])


def build_receipt(rows, jurisdiction, category, *, payers=None, as_of=None, include_proposed=False):
    """Group producer_charge rows (dicts) into an itemized bill for one market and product category.

    - `jurisdiction` is the market code ("DE", "US-OR"). Rows for its cities ("DE-FREIBURG",
      "US-OR-PORTLAND") are included and marked with `where`.
    - Curated and encoded rows outrank the law extraction: when any non-extracted row exists for a line
      type, the extracted rows of that type are dropped and counted in `superseded` instead, since the
      tariff is the operative figure and the law text usually restates or caps it.
    - `payers` limits cost lines to the roles the client plays (default: every business role). Lines
      paid by other roles go to `paid_by_others`.
    - Lines not yet in force (scheduled after `as_of`, deferred, or proposed) go to `upcoming`;
      expired lines are dropped.

    Sections: costs, contingent (owed only on failure or breach), pass_through (collected from
    customers), upcoming, paid_by_others, other_parties. Each line keeps its row.
    """
    from datetime import date
    as_of = _d(as_of) or date.today()
    roles = set(payers) if payers else set(BUSINESS_PAYERS)
    prefix = jurisdiction + "-"
    pick = [r for r in rows
            if r["category"] == category and (r["jurisdiction"] == jurisdiction or r["jurisdiction"].startswith(prefix))]

    def expired(r):
        end = _d(r.get("effective_to"))
        return r["status"] == "expired" or (end is not None and end < as_of)

    def not_yet(r):
        start = _d(r.get("effective_from"))
        return (
            r["status"] == "deferred"
            or (r["status"] == "proposed" and not include_proposed)
            or (start is not None and start > as_of)
            or (r["status"] == "scheduled" and start is None)  # scheduled with no start date: next cycle
        )

    # Only a tariff that applies on `as_of` outranks the law text: next year's tariff must not hide
    # this year's charges.
    curated_types = {r["line_type"] for r in pick
                     if r["origin"] != "law_extraction" and not expired(r) and not not_yet(r)}
    superseded = sum(1 for r in pick if r["origin"] == "law_extraction" and r["line_type"] in curated_types)
    pick = [r for r in pick if not (r["origin"] == "law_extraction" and r["line_type"] in curated_types)]
    # Likewise a confirmed tariff replaces an illustrative schedule for the same kind of fee (PackUK's
    # confirmed 2026/27 rates over the encoded illustrative ones).
    # Matched on line type and fee class, so an illustrative rate for a material the tariff doesn't
    # cover yet (UK aluminium, steel) stays.
    def cls(r):
        return r.get("fee_class") or fee_class(r["label"], r["category"], r.get("basis"), r.get("materials"))

    confirmed = {(r["line_type"], cls(r)) for r in pick
                 if r["origin"] != "law_extraction" and r["status"] != "illustrative"
                 and r.get("basis") in WEIGHT_BASES and not expired(r) and not not_yet(r)}
    replaced = [r for r in pick if r["status"] == "illustrative" and (r["line_type"], cls(r)) in confirmed]
    superseded += len(replaced)
    pick = [r for r in pick if not any(r is x for x in replaced)]

    out = {k: [] for k in ("costs", "contingent", "pass_through", "upcoming", "paid_by_others", "other_parties")}
    for r in pick:
        if expired(r):
            continue
        line = dict(r)
        if r["jurisdiction"] != jurisdiction:
            line["where"] = r["jurisdiction"][len(prefix):]
        lt = r["line_type"]
        if not_yet(r):
            out["upcoming"].append(line)
        elif lt in OFF_RECEIPT_TYPES:
            out["other_parties"].append(line)
        elif lt in PASS_THROUGH_TYPES:
            out["pass_through"].append(line)
        elif r["payer"] not in roles:
            out["paid_by_others"].append(line)
        elif lt in CONTINGENT_TYPES:
            out["contingent"].append(line)
        else:
            out["costs"].append(line)

    order = {t: i for i, t in enumerate(LINE_TYPES)}
    for k in out:
        out[k].sort(key=lambda x: (order.get(x["line_type"], 99), x.get("where") or "", x["label"]))
    out["superseded_by_tariffs"] = superseded
    return out

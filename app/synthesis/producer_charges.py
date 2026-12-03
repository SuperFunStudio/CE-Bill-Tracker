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
    "per_kg", "per_tonne", "per_unit", "per_order", "flat_annual", "percent_revenue", "percent_value",
    "per_violation", "other",
)

# Where the row came from. law_extraction rows are re-derived from bills.compliance_details.fee_amounts
# and keyed by (bill_id, rate_index); every other origin is curated.
ORIGINS = ("law_extraction", "pro_tariff", "authority_schedule", "curated_reference", "deep_dive", "encoded_schedule")

STATUSES = ("in_force", "scheduled", "proposed", "deferred", "expired", "illustrative")

# How far to trust the figure. verified = checked at the primary source; web_checked = secondary
# sources; extracted = read from law text by the extractor, unreviewed; unverified = desk knowledge.
CONFIDENCE = ("verified", "web_checked", "extracted", "unverified")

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

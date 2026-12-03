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

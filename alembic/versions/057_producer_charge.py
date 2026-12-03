"""producer_charge: one row per line on a producer's itemized bill

Revision ID: 057
Revises: 056
Create Date: 2026-12-02

A producer's cost of placing a product on a market is several kinds of money paid to several bodies:
PRO fees, government EPR fees, product taxes, registration fees, city taxes, levies owed only when a
target is missed, charges collected from customers, deposits and fines. Prod held these only as an
unlabelled list inside bills.compliance_details.fee_amounts, with no payer and no tariffs from PROs at
all. This table holds every such line, typed and attributed, from five origins: the per-law extraction,
PRO tariffs, authority schedules, the curated reference (scripts/pro_fee_reference.py), the country deep
dives and the encoded fee schedules (dashboard-next/src/lib/feeSchedule.ts).

Kept out of compliance_details because re-extraction rewrites that JSON. Rows from the extraction are
keyed by (bill_id, rate_index) so the loader is idempotent; curated rows carry their own source.

Vocabulary: app/synthesis/producer_charges.py (mirrored in the CHECK constraints below).
"""
import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects.postgresql import JSONB

revision = "057"
down_revision = "056"
branch_labels = None
depends_on = None

LINE_TYPES = ("pro_fee", "government_epr_fee", "product_tax", "registration_admin", "municipal_tax",
              "shortfall_levy", "collected_charge", "deposit", "penalty", "other_party_cost")
PAYERS = ("producer", "importer", "franchisor", "retailer_or_outlet", "consumer", "pro_or_scheme",
          "waste_operator", "public_body", "unclear")
CATEGORIES = ("packaging", "textiles", "electronics", "batteries", "vehicles", "furniture", "chemicals",
              "pharma", "solar", "construction", "other")
BASES = ("per_kg", "per_tonne", "per_unit", "per_order", "flat_annual", "percent_revenue", "percent_value",
         "per_violation", "other")
ORIGINS = ("law_extraction", "pro_tariff", "authority_schedule", "curated_reference", "deep_dive",
           "encoded_schedule")
STATUSES = ("in_force", "scheduled", "proposed", "deferred", "expired", "illustrative")
CONFIDENCE = ("verified", "web_checked", "extracted", "unverified")


def _in(col: str, values: tuple) -> str:
    return f"{col} IN ({', '.join(repr(v) for v in values)})"


def upgrade() -> None:
    op.create_table(
        "producer_charge",
        sa.Column("id", sa.Integer(), primary_key=True),
        # Where it applies. `jurisdiction` is the market code used across the site: a country or bloc
        # ("FR", "EU"), a US state as "US-CA", a city as "DE-FREIBURG".
        sa.Column("jurisdiction", sa.String(32), nullable=False),
        sa.Column("region", sa.String(2), nullable=False),
        sa.Column("category", sa.String(16), nullable=False),
        sa.Column("materials", JSONB(), nullable=True),          # finer scope: material_category slugs
        sa.Column("product_scope", sa.Text(), nullable=True),     # e.g. "single-use cups", "men's T-shirt"
        # What it is and who pays whom.
        sa.Column("line_type", sa.String(24), nullable=False),
        sa.Column("label", sa.String(120), nullable=False),       # the receipt line, in English
        sa.Column("payer", sa.String(24), nullable=False),
        sa.Column("payee_name", sa.String(200), nullable=True),
        sa.Column("payee_entity_id", sa.Integer(),
                  sa.ForeignKey("compliance_entity.id", ondelete="SET NULL"), nullable=True),
        # How much. A single rate fills `amount`; a band fills min/max. Native currency, no FX.
        sa.Column("basis", sa.String(16), nullable=False),
        sa.Column("amount", sa.Numeric(18, 6), nullable=True),
        sa.Column("amount_min", sa.Numeric(18, 6), nullable=True),
        sa.Column("amount_max", sa.Numeric(18, 6), nullable=True),
        sa.Column("currency", sa.String(3), nullable=True),
        sa.Column("conditions", sa.Text(), nullable=True),        # thresholds, exemptions, eco-modulation
        # When and how firm.
        sa.Column("effective_from", sa.Date(), nullable=True),
        sa.Column("effective_to", sa.Date(), nullable=True),
        sa.Column("program_year", sa.Integer(), nullable=True),
        sa.Column("status", sa.String(16), nullable=False),
        sa.Column("confidence", sa.String(16), nullable=False),
        # Where it came from.
        sa.Column("origin", sa.String(24), nullable=False),
        sa.Column("bill_id", sa.Integer(), sa.ForeignKey("bills.id", ondelete="CASCADE"), nullable=True),
        sa.Column("rate_index", sa.Integer(), nullable=True),     # position in fee_amounts.rates
        sa.Column("source_label", sa.String(200), nullable=True),  # e.g. "Citeo household tariff 2026"
        sa.Column("source_url", sa.Text(), nullable=True),
        sa.Column("source_excerpt", sa.Text(), nullable=True),
        sa.Column("classified_by", sa.String(40), nullable=True),  # model or person that typed the line
        sa.Column("reviewed", sa.Boolean(), nullable=False, server_default=sa.text("false")),
        sa.Column("reviewed_by", sa.String(255), nullable=True),
        sa.Column("reviewed_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.CheckConstraint(_in("line_type", LINE_TYPES), name="ck_producer_charge_line_type"),
        sa.CheckConstraint(_in("payer", PAYERS), name="ck_producer_charge_payer"),
        sa.CheckConstraint(_in("category", CATEGORIES), name="ck_producer_charge_category"),
        sa.CheckConstraint(_in("basis", BASES), name="ck_producer_charge_basis"),
        sa.CheckConstraint(_in("origin", ORIGINS), name="ck_producer_charge_origin"),
        sa.CheckConstraint(_in("status", STATUSES), name="ck_producer_charge_status"),
        sa.CheckConstraint(_in("confidence", CONFIDENCE), name="ck_producer_charge_confidence"),
        # An extracted row always points at its law and position; a curated row always names a source.
        sa.CheckConstraint(
            "(origin = 'law_extraction' AND bill_id IS NOT NULL AND rate_index IS NOT NULL)"
            " OR (origin <> 'law_extraction' AND (source_url IS NOT NULL OR source_label IS NOT NULL))",
            name="ck_producer_charge_provenance",
        ),
    )
    # The receipt query: one market, one category, then filter by payer and line type.
    op.create_index("ix_producer_charge_market", "producer_charge", ["jurisdiction", "category"])
    op.create_index("ix_producer_charge_bill", "producer_charge", ["bill_id"])
    # Idempotent reload of extracted lines.
    op.create_index(
        "uq_producer_charge_extracted", "producer_charge", ["bill_id", "rate_index"], unique=True,
        postgresql_where=sa.text("origin = 'law_extraction'"),
    )


def downgrade() -> None:
    op.drop_index("uq_producer_charge_extracted", table_name="producer_charge")
    op.drop_index("ix_producer_charge_bill", table_name="producer_charge")
    op.drop_index("ix_producer_charge_market", table_name="producer_charge")
    op.drop_table("producer_charge")

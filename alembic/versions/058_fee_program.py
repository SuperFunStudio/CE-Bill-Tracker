"""fee_program: where each market's fee program stands, in one dated sentence; producer_charge.fee_class

Revision ID: 058
Revises: 057
Create Date: 2026-12-03

A bill with no priced line used to say only "this market isn't researched yet". Most such markets have
a known state: a law enacted but no PRO yet, a PRO approved but no fees set (California SB 707), fees
published but not yet charged. One row per market and product category holds that state as a stage and
a sentence, with the date someone last checked it, so the page can say how fresh it is and the loader
can list rows overdue for a re-check. Rows with jurisdiction "EU" are the bloc-wide frame shown under
each member state's own status.

producer_charge.fee_class puts each per-kg or per-item rate in a small shared vocabulary (rigid PET,
paper and board, single-use cup...) so a rough estimate can pick the rates that apply to one item.

Vocabulary: app/synthesis/producer_charges.py (STAGES, FEE_CLASSES).
"""
import sqlalchemy as sa
from alembic import op

revision = "058"
down_revision = "057"
branch_labels = None
depends_on = None

STAGES = ("none", "proposed", "enacted", "pro_approved", "plan_approved", "fees_published", "fees_in_force")
CATEGORIES = ("packaging", "textiles", "electronics", "batteries", "vehicles", "furniture", "chemicals",
              "pharma", "solar", "construction", "other")


def _in(col: str, values: tuple) -> str:
    return f"{col} IN ({', '.join(repr(v) for v in values)})"


def upgrade() -> None:
    op.create_table(
        "fee_program",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("jurisdiction", sa.String(32), nullable=False),   # "FR", "US-CA", "EU"
        sa.Column("category", sa.String(16), nullable=False),
        sa.Column("stage", sa.String(16), nullable=False),
        sa.Column("summary", sa.Text(), nullable=False),             # the one sentence a reader sees
        sa.Column("next_step", sa.Text(), nullable=True),            # "Per-unit fees after plan approval"
        sa.Column("next_date", sa.Date(), nullable=True),
        sa.Column("pro_name", sa.String(200), nullable=True),
        sa.Column("bill_id", sa.Integer(), sa.ForeignKey("bills.id", ondelete="SET NULL"), nullable=True),
        sa.Column("source_label", sa.String(200), nullable=True),
        sa.Column("source_url", sa.Text(), nullable=True),
        sa.Column("checked_on", sa.Date(), nullable=False),          # when a person or agent last verified it
        # verified = read at the primary source (regulator, PRO, gazette); web_checked = secondary sources
        # agree; unverified = desk knowledge not yet re-checked (shown without a "checked" date).
        sa.Column("confidence", sa.String(16), nullable=False, server_default="unverified"),
        sa.Column("recheck_days", sa.Integer(), nullable=False, server_default=sa.text("90")),
        sa.Column("notes", sa.Text(), nullable=True),                # internal: caveats, conflicting sources
        # Internal: what research is still owed on this row ("load Citeo Pro 2027 rates"). Rows with one
        # are listed in the weekly admin re-check reminder until it is cleared.
        sa.Column("open_item", sa.Text(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.CheckConstraint(_in("stage", STAGES), name="ck_fee_program_stage"),
        sa.CheckConstraint(_in("category", CATEGORIES), name="ck_fee_program_category"),
        sa.CheckConstraint("confidence IN ('verified', 'web_checked', 'unverified')", name="ck_fee_program_confidence"),
        sa.CheckConstraint("source_url IS NOT NULL OR source_label IS NOT NULL", name="ck_fee_program_source"),
        sa.UniqueConstraint("jurisdiction", "category", name="uq_fee_program_market"),
    )
    op.add_column("producer_charge", sa.Column("fee_class", sa.String(32), nullable=True))


def downgrade() -> None:
    op.drop_column("producer_charge", "fee_class")
    op.drop_table("fee_program")

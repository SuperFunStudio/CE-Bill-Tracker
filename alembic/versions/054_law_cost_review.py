"""Review recording for the Design Guide's cost panel

Revision ID: 054
Revises: 053
Create Date: 2026-11-07

The cost panel ("What it can cost") shows three facts per law from bills.compliance_details:
penalties, fee_amounts and eco_modulation (app/synthesis/design_costs.py). They're auto-extracted, and
compliance re-extraction rewrites compliance_details, so reviews can't live in that JSON. This table
holds one review per (law, fact):

  * review_status  approved | corrected | rejected (no row = unreviewed)
  * corrected      the reviewer's figures, in the panel's normalized shape; shown instead of the
                   extracted fact
  * extracted_hash md5 of the normalized extracted fact when it was reviewed. An approval only counts
                   while the extracted fact still hashes the same; a re-extraction that changes it
                   puts the fact back in the queue as "changed since review". Corrections and
                   rejections stand regardless.
"""
import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects.postgresql import JSONB

revision = "054"
down_revision = "053"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "law_cost_review",
        sa.Column("id", sa.Integer, primary_key=True),
        sa.Column("bill_id", sa.Integer, sa.ForeignKey("bills.id", ondelete="CASCADE"), nullable=False),
        sa.Column("field", sa.String(16), nullable=False),
        sa.Column("review_status", sa.String(12), nullable=False),
        sa.Column("corrected", JSONB, nullable=True),
        sa.Column("extracted_hash", sa.String(32), nullable=True),
        sa.Column("review_note", sa.Text, nullable=True),
        sa.Column("reviewed_by", sa.String(255), nullable=True),
        sa.Column("reviewed_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.UniqueConstraint("bill_id", "field", name="uq_law_cost_review_bill_field"),
    )


def downgrade() -> None:
    op.drop_table("law_cost_review")

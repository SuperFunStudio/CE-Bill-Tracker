"""bill_facts: the law-page facts block (atlas-law-page-spec v0.2).

One row per law: the facts Sonnet read from the stored source text that passed validation (each with its
evidence excerpt and article number), the items that failed (the review list), a reviewer's overrides,
and the review state. A side table, not more keys in bills.compliance_details: the facts have their own
lifecycle (rerun on a text or status change, reset review on change, overrides never overwritten), and
keeping them apart leaves the existing extraction and everything that reads it untouched.

Additive only: no change to bills.
"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects.postgresql import JSONB

revision = "065"
down_revision = "064"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "bill_facts",
        sa.Column("bill_id", sa.Integer(), sa.ForeignKey("bills.id", ondelete="CASCADE"), primary_key=True),
        sa.Column("facts", JSONB(), nullable=True),
        sa.Column("rejected", JSONB(), nullable=True),
        sa.Column("overrides", JSONB(), nullable=True),
        sa.Column("source_text_hash", sa.String(64), nullable=True),
        sa.Column("status_at_extraction", sa.String(50), nullable=True),
        sa.Column("facts_version", sa.Integer(), nullable=False, server_default="1"),
        sa.Column("model", sa.String(64), nullable=True),
        sa.Column("input_tokens", sa.Integer(), nullable=True),
        sa.Column("output_tokens", sa.Integer(), nullable=True),
        sa.Column("generated_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("review_state", sa.String(16), nullable=False, server_default="automated"),
        sa.Column("reviewer", sa.String(255), nullable=True),
        sa.Column("reviewed_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )


def downgrade() -> None:
    op.drop_table("bill_facts")

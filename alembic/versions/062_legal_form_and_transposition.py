"""Legal form of each law, and national transposition links to EU acts

Revision ID: 062
Revises: 061
Create Date: 2026-12-16

  bills.legal_form   what kind of document a row is, apart from what it does (instrument_type):
                     statute, regulation, ordinance, directive, decision, policy, court_order. NULL =
                     not yet assessed. "policy" marks an official notice with no published legal text
                     (a state government's policy, a ministry directive page): shown with a label and
                     kept out of "laws in force". Filled by app/geo/legal_form.py (nightly for new rows,
                     scripts/backfill_legal_form.py for the rest). docs/SUBNATIONAL_CITY_EXPANSION_PLAN.md.

  bill_transposition a national law (bill_id) that transposes or implements an EU act (eu_bill_id), from
                     EUR-Lex's national implementing measures (CELLAR). One row per pair; `celex` is the
                     EU act's CELEX and `nim_uri` the CELLAR resource the link came from.
"""
from alembic import op
import sqlalchemy as sa

revision = "062"
down_revision = "061"
branch_labels = None
depends_on = None


def upgrade() -> None:
    # ADD COLUMN needs ACCESS EXCLUSIVE on the hot `bills` table; end abandoned idle-in-transaction
    # sessions first so the deploy's lock_timeout doesn't starve (same guard as migrations 025, 026, 061).
    conn = op.get_bind()
    conn.exec_driver_sql(
        """
        SELECT pg_terminate_backend(pid)
        FROM pg_stat_activity
        WHERE datname = current_database()
          AND pid <> pg_backend_pid()
          AND state = 'idle in transaction'
          AND xact_start < now() - interval '5 seconds'
        """
    )
    op.add_column("bills", sa.Column("legal_form", sa.String(length=16), nullable=True))
    op.create_table(
        "bill_transposition",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("bill_id", sa.Integer(), sa.ForeignKey("bills.id", ondelete="CASCADE"), nullable=False),
        sa.Column("eu_bill_id", sa.Integer(), sa.ForeignKey("bills.id", ondelete="CASCADE"), nullable=False),
        sa.Column("celex", sa.String(length=32), nullable=False),
        sa.Column("nim_uri", sa.String(length=255), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.UniqueConstraint("bill_id", "eu_bill_id", name="uq_bill_transposition_pair"),
    )
    op.create_index("ix_bill_transposition_eu_bill_id", "bill_transposition", ["eu_bill_id"])


def downgrade() -> None:
    op.drop_index("ix_bill_transposition_eu_bill_id", table_name="bill_transposition")
    op.drop_table("bill_transposition")
    op.drop_column("bills", "legal_form")

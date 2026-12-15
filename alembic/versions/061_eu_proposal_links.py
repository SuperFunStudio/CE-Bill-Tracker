"""Link EU Commission proposals to the acts they become

Revision ID: 061
Revises: 060
Create Date: 2026-12-15

Pending EU law is stored as the Commission's proposal (a COM document, CELEX 5…PC…, status
"introduced"). When the Parliament and Council adopt it, the act arrives as its own row (CELEX 3…). Both
belong to one interinstitutional procedure, which CELLAR exposes as a dossier.

  eu_procedure        the procedure number, e.g. "2022/0396" (PPWR). Set on the proposal and on the
                      adopted act. NULL for everything else.
  adopted_as_bill_id  on a proposal: the bill row of the act it became. The proposal is then hidden
                      (ce_relevant = false), like a merged duplicate, so lists and counts show the law once;
                      the act's page names its proposal instead.

Both nullable, no default: only EU proposal and act rows ever carry them.
"""
from alembic import op
import sqlalchemy as sa

revision = "061"
down_revision = "060"
branch_labels = None
depends_on = None


def upgrade() -> None:
    # ADD COLUMN needs ACCESS EXCLUSIVE on the hot `bills` table; end abandoned idle-in-transaction
    # sessions first so the deploy's lock_timeout doesn't starve (same guard as migrations 025 and 026).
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
    op.add_column("bills", sa.Column("eu_procedure", sa.String(length=16), nullable=True))
    op.add_column(
        "bills",
        sa.Column(
            "adopted_as_bill_id",
            sa.Integer(),
            sa.ForeignKey("bills.id", ondelete="SET NULL"),
            nullable=True,
        ),
    )


def downgrade() -> None:
    op.drop_column("bills", "adopted_as_bill_id")
    op.drop_column("bills", "eu_procedure")

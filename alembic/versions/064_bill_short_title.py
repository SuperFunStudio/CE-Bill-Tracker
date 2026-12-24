"""bills.short_title: the name people use for a law, shown above its official title and searched.

The official EU title ("Proposal for a REGULATION OF THE EUROPEAN PARLIAMENT AND OF THE COUNCIL on the
circular economy") never carries the name the Commission and the press use ("Circular Economy Act"),
so a search for that name found nothing. Proposals print the name on their cover page; well-known
enacted acts get a curated one (PPWR, ESPR). Filled by app.ingestion.eurlex.eu_short_title at ingest
and by scripts/backfill_short_titles.py for existing rows.

Nullable, no default: NULL means show the official title alone.
"""
from alembic import op
import sqlalchemy as sa

revision = "064"
down_revision = "063"
branch_labels = None
depends_on = None


def upgrade() -> None:
    # Same guard as 025/026/063: an abandoned "idle in transaction" connection from the always-on API
    # can hold a lock on `bills` and starve ADD COLUMN. Terminate only those; the API reconnects.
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
    op.add_column("bills", sa.Column("short_title", sa.Text(), nullable=True))


def downgrade() -> None:
    op.drop_column("bills", "short_title")

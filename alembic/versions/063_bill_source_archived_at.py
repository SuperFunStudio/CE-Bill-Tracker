"""bills.source_url_archived_at: when an Internet Archive copy of the source page was confirmed.

  source_url_archived_at  set once the Wayback Machine holds a snapshot of source_url (either one
                          it already had, or one we asked it to save). NULL = not yet archived.

The nightly link audit (app/scheduler/jobs.py run_source_link_audit_cycle) fills it for working
links, shown laws first, so a law whose government page later disappears still has a dated copy
of the page its details came from. The frontend's dead-link fallback for non-US laws points there.

Nullable, no default, no backfill: the nightly job fills it a batch at a time.
"""
from alembic import op
import sqlalchemy as sa

revision = "063"
down_revision = "062"
branch_labels = None
depends_on = None


def upgrade() -> None:
    # Same guard as 025/026: the always-on API can leave an "idle in transaction" connection holding
    # a lock on `bills`, which starves ADD COLUMN's ACCESS EXCLUSIVE lock. Terminate only those
    # abandoned transactions; active queries are left alone and the API reconnects.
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
    op.add_column(
        "bills",
        sa.Column("source_url_archived_at", sa.DateTime(timezone=True), nullable=True),
    )


def downgrade() -> None:
    op.drop_column("bills", "source_url_archived_at")

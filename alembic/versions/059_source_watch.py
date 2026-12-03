"""source_watch + source_watch_item: regulator feeds and pages watched for fee-program news

Revision ID: 059
Revises: 058
Create Date: 2026-12-03

A fee_program status goes stale when the body that sets the rules publishes something: CalRecycle approves
a plan, PackUK posts next year's fees, a ministry gazettes a decree. source_watch lists, per market and
category, the feeds (RSS/Atom, filtered by keywords) and the pages (fingerprinted text) to watch. A daily
job (app/alerts/source_watch.py) records new matching items and page changes in source_watch_item; the
weekly admin reminder (app/alerts/fee_recheck.py) reports them once and stamps reported_at.

Watch list: scripts/source_watches_curated.py, loaded by scripts/load_producer_charges.py (upserted by
`key`, keeping each watch's state).
"""
import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects.postgresql import JSONB

revision = "059"
down_revision = "058"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "source_watch",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("key", sa.String(120), nullable=False, unique=True),   # "US-CA:packaging:calrecycle-feed"
        sa.Column("jurisdiction", sa.String(32), nullable=False),
        sa.Column("category", sa.String(16), nullable=True),
        sa.Column("kind", sa.String(8), nullable=False),                  # feed | page
        sa.Column("url", sa.Text(), nullable=False),
        sa.Column("label", sa.String(200), nullable=False),
        sa.Column("keywords", JSONB(), nullable=False, server_default=sa.text("'[]'::jsonb")),
        # Match keywords in item titles only: for feeds whose summaries are newsletter roundups.
        sa.Column("title_only", sa.Boolean(), nullable=False, server_default=sa.text("false")),
        sa.Column("active", sa.Boolean(), nullable=False, server_default=sa.text("true")),
        sa.Column("last_checked_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("last_status", sa.Integer(), nullable=True),
        sa.Column("last_error", sa.Text(), nullable=True),
        sa.Column("page_hash", sa.String(64), nullable=True),             # pages: fingerprint of the text
        sa.Column("page_text", sa.Text(), nullable=True),                 # pages: last text, for the change excerpt
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.CheckConstraint("kind IN ('feed', 'page')", name="ck_source_watch_kind"),
    )
    op.create_table(
        "source_watch_item",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("watch_id", sa.Integer(), sa.ForeignKey("source_watch.id", ondelete="CASCADE"), nullable=False),
        sa.Column("guid", sa.String(500), nullable=False),               # feed item id/link, or the page hash
        sa.Column("title", sa.Text(), nullable=False),
        sa.Column("link", sa.Text(), nullable=True),
        sa.Column("published_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("matched", JSONB(), nullable=True),                     # keywords that matched
        sa.Column("excerpt", sa.Text(), nullable=True),                   # summary, or what changed on the page
        sa.Column("found_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column("reported_at", sa.DateTime(timezone=True), nullable=True),
        sa.UniqueConstraint("watch_id", "guid", name="uq_source_watch_item"),
    )
    op.create_index("ix_source_watch_item_unreported", "source_watch_item", ["reported_at"])


def downgrade() -> None:
    op.drop_index("ix_source_watch_item_unreported", table_name="source_watch_item")
    op.drop_table("source_watch_item")
    op.drop_table("source_watch")

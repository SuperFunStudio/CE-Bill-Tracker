"""Exposure Estimates: private client pages with open, forward and share tracking

Revision ID: 056
Revises: 055
Create Date: 2026-12-02

An Exposure Estimate is the SKU-level fee estimate delivered to a client (DESIGN.md §8.5). Each one
is a private page at /estimate/?t=<token>, created by an admin from rows pasted out of the Packaging
Supply Chain Database's Category map.

Three tables:

- exposure_estimates: the estimate itself. Rows are JSONB because their shape is the page's, not
  the database's, and they are only ever read whole.
- estimate_share_links: a sub-link minted when a viewer presses "Share", so an open through it is
  attributed to that share.
- estimate_events: opens, prints and shares. `visitor_id` is a random id the page keeps in the
  viewer's browser; nothing else identifies the viewer (no IP address, no user agent). The referrer
  is stored as a host name only.
"""
import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects.postgresql import JSONB, UUID

revision = "056"
down_revision = "055"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "exposure_estimates",
        sa.Column("id", UUID(as_uuid=True), primary_key=True, server_default=sa.text("gen_random_uuid()")),
        sa.Column("token", sa.String(64), nullable=False, unique=True),
        sa.Column("company_name", sa.String(200), nullable=False),
        sa.Column("regions", JSONB(), nullable=False, server_default="[]"),
        sa.Column("summary", sa.Text(), nullable=True),
        sa.Column("method_note", sa.Text(), nullable=True),
        sa.Column("as_of", sa.Date(), nullable=False),
        sa.Column("rows", JSONB(), nullable=False, server_default="[]"),
        sa.Column("recipient_label", sa.String(200), nullable=True),
        sa.Column("status", sa.String(16), nullable=False, server_default="active"),
        sa.Column("created_by", sa.String(200), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column("revoked_at", sa.DateTime(timezone=True), nullable=True),
    )
    op.create_table(
        "estimate_share_links",
        sa.Column("id", UUID(as_uuid=True), primary_key=True, server_default=sa.text("gen_random_uuid()")),
        sa.Column("estimate_id", UUID(as_uuid=True),
                  sa.ForeignKey("exposure_estimates.id", ondelete="CASCADE"), nullable=False),
        sa.Column("token", sa.String(64), nullable=False, unique=True),
        sa.Column("created_by_visitor", sa.String(64), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )
    op.create_index("ix_estimate_share_links_estimate", "estimate_share_links", ["estimate_id"])
    op.create_table(
        "estimate_events",
        sa.Column("id", sa.BigInteger(), primary_key=True, autoincrement=True),
        sa.Column("estimate_id", UUID(as_uuid=True),
                  sa.ForeignKey("exposure_estimates.id", ondelete="CASCADE"), nullable=False),
        sa.Column("event", sa.String(24), nullable=False),
        sa.Column("visitor_id", sa.String(64), nullable=False),
        sa.Column("share_link_id", UUID(as_uuid=True),
                  sa.ForeignKey("estimate_share_links.id", ondelete="SET NULL"), nullable=True),
        sa.Column("referrer_host", sa.String(120), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )
    op.create_index("ix_estimate_events_estimate_time", "estimate_events", ["estimate_id", "created_at"])


def downgrade() -> None:
    op.drop_index("ix_estimate_events_estimate_time", table_name="estimate_events")
    op.drop_table("estimate_events")
    op.drop_index("ix_estimate_share_links_estimate", table_name="estimate_share_links")
    op.drop_table("estimate_share_links")
    op.drop_table("exposure_estimates")

"""Design-signal review recording + per-signal packaging scope

Revision ID: 053
Revises: 052
Create Date: 2026-11-07

Two gaps in bill_design_signal, the table the Design Guide is generated from:

1. Reviews had nowhere to live. The founder reviewed the guide several times, but `reviewed` was never
   set and `synthesize_design_principles.py --persist` deleted and re-inserted every row, so a flag
   would have been wiped on the next run anyway. This adds review fields plus a stable `signal_key`
   (md5 of bill_id | lever | obligation_type | normalized excerpt). The persist step now upserts on
   that key and marks vanished rows `superseded_at` instead of deleting them, so reviews survive
   re-synthesis.

2. Signals had no material or product of their own. The only material tag was the law's
   (bills.material_categories), and 384 of 605 laws cover several materials, so filtering on it put
   battery rules under plastic packaging. `domain` / `materials` / `forms` / `scope` are filled per
   signal by scripts/tag_design_signal_scope.py (app/synthesis/design_scope.py).

Columns only, plus a Python backfill of signal_key over the existing rows (about 2,200). The key
function is inlined here (not imported) so this migration never changes meaning if the app's helper
does; tests/test_synthesis/test_design_guide_filters.py checks the two agree.
"""
import hashlib
import re

import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects.postgresql import JSONB

revision = "053"
down_revision = "052"
branch_labels = None
depends_on = None


def _key(bill_id, lever, obligation_type, excerpt) -> str:
    norm = re.sub(r"\s+", " ", excerpt or "").strip().lower()
    raw = f"{bill_id}|{lever}|{obligation_type}|{norm}"
    return hashlib.md5(raw.encode("utf-8")).hexdigest()


def upgrade() -> None:
    cols = [
        sa.Column("signal_key", sa.String(32), nullable=True),
        sa.Column("review_status", sa.String(12), nullable=False, server_default="unreviewed"),
        sa.Column("reviewed_by", sa.String(255), nullable=True),
        sa.Column("reviewed_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("review_note", sa.Text, nullable=True),
        sa.Column("corrected_action", sa.Text, nullable=True),
        sa.Column("superseded_at", sa.DateTime(timezone=True), nullable=True),
        # packaging | product | both — NULL = not yet tagged
        sa.Column("domain", sa.String(10), nullable=True),
        sa.Column("materials", JSONB, nullable=True),
        sa.Column("forms", JSONB, nullable=True),
        # general | material | form — derived from the tags
        sa.Column("scope", sa.String(10), nullable=True),
        sa.Column("scope_tagged_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("scope_model", sa.String(50), nullable=True),
    ]
    for c in cols:
        op.add_column("bill_design_signal", c)

    bind = op.get_bind()
    rows = bind.execute(sa.text(
        "SELECT id, bill_id, lever, obligation_type, source_excerpt FROM bill_design_signal"
    )).fetchall()
    for r in rows:
        bind.execute(
            sa.text("UPDATE bill_design_signal SET signal_key = :k WHERE id = :id"),
            {"k": _key(r.bill_id, r.lever, r.obligation_type, r.source_excerpt), "id": r.id},
        )
    # Already-reviewed rows (none on prod today) carry over as approved.
    bind.execute(sa.text(
        "UPDATE bill_design_signal SET review_status = 'approved' WHERE reviewed = true"
    ))

    # Not unique: ~11 existing (bill, lever, obligation, excerpt) duplicates. The persist step dedupes.
    op.create_index("ix_bill_design_signal_key", "bill_design_signal", ["signal_key"])
    op.create_index("ix_bill_design_signal_bill", "bill_design_signal", ["bill_id"])


def downgrade() -> None:
    op.drop_index("ix_bill_design_signal_bill", table_name="bill_design_signal")
    op.drop_index("ix_bill_design_signal_key", table_name="bill_design_signal")
    for name in ("scope_model", "scope_tagged_at", "scope", "forms", "materials", "domain",
                 "superseded_at", "corrected_action", "review_note", "reviewed_at", "reviewed_by",
                 "review_status", "signal_key"):
        op.drop_column("bill_design_signal", name)

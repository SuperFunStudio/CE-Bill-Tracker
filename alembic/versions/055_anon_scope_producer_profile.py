"""Store regions and the Producer Check answers on anonymous scope

Revision ID: 055
Revises: 054
Create Date: 2026-11-26

The scope editor now asks the Producer Check questions: what you make (product streams), where you
sell, how you're set up (role, franchisees, packaging sourcing) and what you need it for (horizon).
Signed-in readers keep these in user_settings.prefs['scope'], which is JSONB and needs no change.
anon_scope has fixed columns, so this adds them.

`regions` is added too. The client has sent it since regions joined the scope, but there was no
column, so it was dropped on arrival and anonymous scopes only ever recorded US states.

All are closed vocabularies or booleans, validated in app/api/scope.py, so the table stays a
product-interest signal and can't carry free text. The single-choice answers are nullable because
"not answered" is different from every answer.
"""
import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects.postgresql import JSONB

revision = "055"
down_revision = "054"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("anon_scope", sa.Column("regions", JSONB(), nullable=False, server_default="[]"))
    op.add_column("anon_scope", sa.Column("streams", JSONB(), nullable=False, server_default="[]"))
    op.add_column("anon_scope", sa.Column("role", sa.String(length=24), nullable=True))
    op.add_column("anon_scope", sa.Column("franchised", sa.Boolean(), nullable=True))
    op.add_column("anon_scope", sa.Column("sourcing", sa.String(length=24), nullable=True))
    op.add_column("anon_scope", sa.Column("horizon", sa.String(length=16), nullable=True))


def downgrade() -> None:
    for col in ("horizon", "sourcing", "franchised", "role", "streams", "regions"):
        op.drop_column("anon_scope", col)

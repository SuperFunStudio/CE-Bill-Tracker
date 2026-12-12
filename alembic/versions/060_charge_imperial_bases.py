"""producer_charge.basis: per_lb and per_short_ton, so US rates keep the unit their law states

Revision ID: 060
Revises: 059
Create Date: 2026-12-12

The extraction prompt offered no per-pound unit, so per-pound rates ("forty cents per pound") were filed
as per_ton and shown as "$0.40/t", about 2,200 times too low; and a US "ton" (2,000 lb) was shown as a
metric tonne. Rates now keep the law's unit (per_lb, per_short_ton) and the site shows the per-tonne
equivalent beside them. Existing rows were corrected by scripts/fix_fee_units_2026_12.py.
"""
from alembic import op

revision = "060"
down_revision = "059"
branch_labels = None
depends_on = None

OLD = ("per_kg", "per_tonne", "per_unit", "per_order", "flat_annual", "percent_revenue", "percent_value",
       "per_violation", "other")
NEW = OLD[:2] + ("per_lb", "per_short_ton") + OLD[2:]


def _in(col: str, values: tuple) -> str:
    return f"{col} in ({', '.join(repr(v) for v in values)})"


def upgrade() -> None:
    op.drop_constraint("ck_producer_charge_basis", "producer_charge", type_="check")
    op.create_check_constraint("ck_producer_charge_basis", "producer_charge", _in("basis", NEW))


def downgrade() -> None:
    op.drop_constraint("ck_producer_charge_basis", "producer_charge", type_="check")
    op.create_check_constraint("ck_producer_charge_basis", "producer_charge", _in("basis", OLD))

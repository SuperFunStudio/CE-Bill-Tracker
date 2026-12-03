"""The producer_charge vocabulary lives twice: in app/synthesis/producer_charges.py (used by code) and
in migration 057's CHECK constraints (frozen at migration time). These tests fail if they drift."""
import importlib.util
from pathlib import Path

from app.synthesis import producer_charges as pc

_MIGRATION = Path(__file__).resolve().parents[1] / "alembic" / "versions" / "057_producer_charge.py"


def _migration():
    spec = importlib.util.spec_from_file_location("m057", _MIGRATION)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def test_vocabulary_matches_migration():
    m = _migration()
    assert set(m.LINE_TYPES) == set(pc.LINE_TYPES)
    assert set(m.PAYERS) == set(pc.PAYERS)
    assert set(m.CATEGORIES) == set(pc.CATEGORIES)
    assert set(m.BASES) == set(pc.BASES)
    assert set(m.ORIGINS) == set(pc.ORIGINS)
    assert set(m.STATUSES) == set(pc.STATUSES)
    assert set(m.CONFIDENCE) == set(pc.CONFIDENCE)


def test_derived_sets_are_line_types():
    for s in (pc.CONTINGENT_TYPES, pc.PASS_THROUGH_TYPES, pc.OFF_RECEIPT_TYPES):
        assert s <= set(pc.LINE_TYPES)
    # A line is either a cost the business bears, a pass-through, a contingency or someone else's cost.
    assert not (pc.CONTINGENT_TYPES & pc.PASS_THROUGH_TYPES)

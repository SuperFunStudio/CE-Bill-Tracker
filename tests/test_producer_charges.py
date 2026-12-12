"""The producer_charge vocabulary lives twice: in app/synthesis/producer_charges.py (used by code) and
in migration 057's CHECK constraints (frozen at migration time). These tests fail if they drift."""
import importlib.util
from pathlib import Path

from app.synthesis import producer_charges as pc

_MIGRATION = Path(__file__).resolve().parents[1] / "alembic" / "versions" / "057_producer_charge.py"


def _migration(name: str | None = None):
    path = _MIGRATION if name is None else _MIGRATION.with_name(name)
    spec = importlib.util.spec_from_file_location(f"m{path.name[:3]}", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def test_vocabulary_matches_migration():
    m = _migration()
    assert set(m.LINE_TYPES) == set(pc.LINE_TYPES)
    assert set(m.PAYERS) == set(pc.PAYERS)
    assert set(m.CATEGORIES) == set(pc.CATEGORIES)
    # Migration 060 widened the basis check (per_lb, per_short_ton); the code's list matches the widest.
    assert set(_migration("060_charge_imperial_bases.py").NEW) == set(pc.BASES)
    assert set(m.ORIGINS) == set(pc.ORIGINS)
    assert set(m.STATUSES) == set(pc.STATUSES)
    assert set(m.CONFIDENCE) == set(pc.CONFIDENCE)


def test_derived_sets_are_line_types():
    for s in (pc.CONTINGENT_TYPES, pc.PASS_THROUGH_TYPES, pc.OFF_RECEIPT_TYPES):
        assert s <= set(pc.LINE_TYPES)
    # A line is either a cost the business bears, a pass-through, a contingency or someone else's cost.
    assert not (pc.CONTINGENT_TYPES & pc.PASS_THROUGH_TYPES)


# ── Loader row builders and the receipt ──────────────────────────────────────────────────────────
import sys
from datetime import date

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import load_producer_charges as loader  # noqa: E402
import producer_charges_curated as curated  # noqa: E402


def test_every_curated_row_passes_the_table_constraints():
    assert len(curated.ROWS) > 50
    for row in curated.ROWS:
        loader.validate(dict(row))


def test_encoded_schedule_rows():
    sched = [{
        "id": "us-or-caa-2026", "jurisdiction": "US-OR", "program": "CAA Oregon", "currency": "USD",
        "rateUnit": "cents_per_lb", "effectiveFrom": None, "effectiveTo": None, "sourceUrl": "https://x",
        "provenance": "Oregon PY2026 CONFIRMED — binding", "modulation": [],
        "formats": [{"id": "g", "label": "Glass", "category": "glass_packaging", "nativeRate": 10,
                     "ratePerTonne": 220.462, "recyclable": True}],
    }]
    (row,) = loader.encoded_rows(sched)
    loader.validate(row)
    assert row["line_type"] == "pro_fee" and row["status"] == "in_force" and row["confidence"] == "verified"
    assert row["basis"] == "per_tonne" and float(row["amount"]) == 220.462 and row["program_year"] == 2026


def test_extracted_row_mapping_and_skips():
    bill = {"id": 7, "region": "US", "state": "OR-PORTLAND", "status": "enacted", "bill_number": "X-1",
            "source_url": None, "effective_date": None, "material_categories": ["plastic_packaging"]}
    cls = {"line_type": "collected_charge", "payer": "consumer", "category": "packaging", "label": "Bag fee"}
    row = loader.extracted_row(bill, 2, {"material": "Bags", "basis": "per_unit", "amount": "0.10", "currency": "USD"},
                               cls, "excerpt")
    loader.validate(row)
    assert row["jurisdiction"] == "US-OR-PORTLAND" and row["rate_index"] == 2 and row["status"] == "in_force"
    assert loader.extracted_row(bill, 0, {}, dict(cls, line_type="not_a_charge"), "") is None
    assert loader.extracted_row(dict(bill, status="failed"), 0, {}, cls, "") is None
    assert loader.extracted_row(dict(bill, status="introduced"), 0, {"material": "x"}, cls, "")["status"] == "proposed"


def _row(**k):
    base = {"jurisdiction": "DE", "category": "packaging", "line_type": "pro_fee", "label": "x", "payer": "producer",
            "origin": "curated_reference", "status": "in_force", "effective_from": None, "effective_to": None}
    base.update(k)
    return base


def test_receipt_sections_and_precedence():
    rows = [
        _row(label="Dual system"),
        _row(line_type="pro_fee", origin="law_extraction", label="law restates fee"),       # superseded
        _row(line_type="government_epr_fee", origin="law_extraction", label="levy in law"),  # kept: no curated levy
        _row(jurisdiction="DE-FREIBURG", line_type="municipal_tax", payer="retailer_or_outlet", label="city tax"),
        _row(line_type="deposit", payer="consumer", label="Pfand"),
        _row(line_type="penalty", label="fine"),
        _row(line_type="other_party_cost", payer="waste_operator", label="landfill"),
        _row(status="scheduled", effective_from="2099-01-01", label="future fee"),
        _row(status="expired", label="old fee"),
        _row(category="textiles", label="other category"),
        _row(jurisdiction="DK", label="other market"),
    ]
    rec = pc.build_receipt(rows, "DE", "packaging", as_of=date(2026, 12, 3))
    labels = {k: [l["label"] for l in v] for k, v in rec.items() if isinstance(v, list)}
    assert labels["costs"] == ["Dual system", "levy in law", "city tax"]
    assert [l.get("where") for l in rec["costs"]] == [None, None, "FREIBURG"]
    assert labels["pass_through"] == ["Pfand"] and labels["contingent"] == ["fine"]
    assert labels["other_parties"] == ["landfill"] and labels["upcoming"] == ["future fee"]
    assert rec["superseded_by_tariffs"] == 1


def test_receipt_payer_filter():
    rows = [_row(label="brand fee"), _row(line_type="municipal_tax", payer="retailer_or_outlet", label="city tax")]
    rec = pc.build_receipt(rows, "DE", "packaging", payers={"franchisor", "producer"}, as_of=date(2026, 12, 3))
    assert [l["label"] for l in rec["costs"]] == ["brand fee"]
    assert [l["label"] for l in rec["paid_by_others"]] == ["city tax"]


def test_future_tariff_does_not_hide_current_law_charges():
    rows = [
        _row(jurisdiction="ES", status="scheduled", effective_from="2027-01-01", label="Ecoembes 2027"),
        _row(jurisdiction="ES", origin="law_extraction", label="fee stated in law"),
    ]
    rec = pc.build_receipt(rows, "ES", "packaging", as_of=date(2026, 12, 3))
    assert [l["label"] for l in rec["costs"]] == ["fee stated in law"]
    assert [l["label"] for l in rec["upcoming"]] == ["Ecoembes 2027"]
    assert rec["superseded_by_tariffs"] == 0
    # From 2027 the tariff takes over.
    rec = pc.build_receipt(rows, "ES", "packaging", as_of=date(2027, 2, 1))
    assert [l["label"] for l in rec["costs"]] == ["Ecoembes 2027"] and rec["superseded_by_tariffs"] == 1


# ── Migration 058: fee_program and fee_class ─────────────────────────────────────────────────────────

def test_stages_match_migration_058():
    spec = importlib.util.spec_from_file_location(
        "m058", Path(__file__).resolve().parents[1] / "alembic" / "versions" / "058_fee_program.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    assert set(mod.STAGES) == set(pc.STAGES)
    assert set(mod.CATEGORIES) == set(pc.CATEGORIES)


def test_every_program_row_validates():
    import load_producer_charges as L
    import fee_programs_curated as fp
    seen = set()
    for r in fp.PROGRAMS:
        row = L.validate_program(dict(r))
        key = (row["jurisdiction"], row["category"])
        assert key not in seen, f"duplicate program {key}"
        seen.add(key)
        assert row["confidence"] in ("verified", "web_checked", "unverified")
        assert len(row["summary"]) <= 300


def test_fee_class_examples():
    f = pc.fee_class
    assert f("Citeo household fee, rigid PET, per kg", "packaging", "per_kg") == "rigid_pet"
    assert f("Single-use plastics fund levy, single-use beverage cups, per kg", "packaging", "per_kg") == "sup_cup"
    assert f("Single-use plastics fund levy, light carrier bags, per kg", "packaging", "per_kg") == "sup_bag"
    assert f("Ecoembes household fee, film and flexibles, per kg", "packaging", "per_kg") == "flexible_plastic"
    assert f("Oregon RMA: Kraft paper (bags, wraps)", "packaging", "per_tonne") == "paper_board"
    assert f("Oregon RMA: HDPE/LDPE pallet wrap — non-consumer", "packaging", "per_tonne") is None
    assert f("Verpact fee, reusable cups, per kg", "packaging", "per_kg") is None
    assert f("Refashion durability bonus, per item (credit)", "textiles", "per_unit") is None
    assert f("Refashion eco-contribution, men's T-shirt, per item", "textiles", "per_unit") == "textile_tshirt"
    assert f("STUPV textile fee, per kg", "textiles", "per_kg") == "textile_kg"
    assert f("Citeo minimum annual fee", "packaging", "flat_annual") is None
    assert all(c in pc.FEE_CLASSES for c in ("rigid_pet", "sup_cup", "composite", "textile_kg"))


def test_confirmed_tariff_replaces_illustrative_rate_of_same_material_only():
    base = dict(jurisdiction="UK", category="packaging", line_type="government_epr_fee", payer="producer",
                basis="per_tonne", currency="GBP", effective_from=None, effective_to=None)
    rows = [
        dict(base, label="PackUK disposal fee, plastic (amber), per tonne", amount=505, status="in_force",
             origin="curated_reference", fee_class="plastic_any"),
        dict(base, label="UK pEPR (PackUK): Plastic", amount=455, status="illustrative",
             origin="encoded_schedule", fee_class="plastic_any"),
        dict(base, label="UK pEPR (PackUK): Steel", amount=290, status="illustrative",
             origin="encoded_schedule", fee_class="steel"),
    ]
    rec = pc.build_receipt(rows, "UK", "packaging", as_of="2026-12-03")
    labels = [r["label"] for r in rec["costs"]]
    assert "UK pEPR (PackUK): Plastic" not in labels
    assert "UK pEPR (PackUK): Steel" in labels
    assert rec["superseded_by_tariffs"] == 1


def test_program_due_tightens_near_deadlines():
    row = {"checked_on": "2026-12-03", "next_date": "2027-01-01", "recheck_days": 90}
    assert pc.program_due(row, "2026-12-08") is None             # checked 5 days ago
    assert pc.program_due(row, "2026-12-12") == "deadline_near"  # 9 days old, deadline in 20 days
    assert pc.program_due(row, "2027-01-02") == "deadline_passed"
    far = {"checked_on": "2026-12-03", "next_date": "2028-04-17", "recheck_days": 90}
    assert pc.program_due(far, "2027-01-15") is None
    assert pc.program_due(far, "2027-03-15") == "window"

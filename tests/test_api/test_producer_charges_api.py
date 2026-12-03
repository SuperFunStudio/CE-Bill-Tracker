"""producer-charges API: the pure helpers, plus validation through the router (no database needed)."""
from datetime import date

from fastapi import FastAPI
from fastapi.testclient import TestClient

from app.api.producer_charges import base_market, coverage, router, to_line
from app.database import get_db


def _r(**k):
    base = {"jurisdiction": "DE", "category": "packaging", "line_type": "pro_fee", "payer": "producer",
            "amount": 1, "amount_max": None, "status": "in_force", "origin": "curated_reference",
            "effective_from": None, "effective_to": None}
    base.update(k)
    return base


def test_base_market_rolls_cities_up():
    assert base_market("DE-FREIBURG") == "DE"
    assert base_market("US-OR") == "US-OR"
    assert base_market("US-OR-PORTLAND") == "US-OR"


def test_coverage_counts_current_priced_business_lines_only():
    rows = [
        _r(),                                                   # DE verified
        _r(jurisdiction="DE-FREIBURG", line_type="municipal_tax", payer="retailer_or_outlet"),
        _r(jurisdiction="PL", origin="law_extraction"),         # counts, not verified
        _r(jurisdiction="FR", line_type="deposit"),             # pass-through: no
        _r(jurisdiction="SE", line_type="penalty"),             # fine: no
        _r(jurisdiction="CH", amount=None),                     # unpriced: no
        _r(jurisdiction="AT", status="proposed"),               # not in force: no
        _r(jurisdiction="IT", effective_from=date(2099, 1, 1)), # future: no
        _r(jurisdiction="EU"),                                  # the bloc: no
        _r(jurisdiction="NL", category="textiles", payer="waste_operator"),  # not a business payer: no
    ]
    c = coverage(rows, date(2026, 12, 3))
    assert c["markets"] == 2 and c["verified_markets"] == 1
    assert c["by_category"] == {"packaging": ["DE", "PL"]}


def test_to_line_serialises_numbers_and_dates():
    from decimal import Decimal
    line = to_line({"label": "x", "amount": Decimal("0.177"), "effective_from": date(2026, 1, 1), "where": "FREIBURG",
                    "product_scope": "y" * 300})
    assert line["amount"] == 0.177 and line["effective_from"] == "2026-01-01" and line["where"] == "FREIBURG"
    assert len(line["product_scope"]) == 200


def test_receipt_rejects_bad_market_and_category_before_querying():
    app = FastAPI()
    app.include_router(router)

    class NoQueries:
        async def execute(self, *a, **k):
            raise AssertionError("no query may run for an invalid request")

    async def no_db():
        yield NoQueries()

    app.dependency_overrides[get_db] = no_db
    client = TestClient(app)
    assert client.get("/compliance/producer-charges/receipt", params={"market": "DE;drop", "category": "packaging"}).status_code == 422
    assert client.get("/compliance/producer-charges/receipt", params={"market": "DE", "category": "toys"}).status_code == 422


def test_to_program_marks_rows_past_their_recheck_window():
    from datetime import date
    from app.api.producer_charges import to_program
    row = {"jurisdiction": "US-CA", "stage": "pro_approved", "summary": "PRO approved; fees not set.",
           "checked_on": date(2026, 12, 3), "recheck_days": 30, "confidence": "web_checked"}
    assert to_program(row, date(2026, 12, 20))["stale"] is False
    out = to_program(row, date(2027, 1, 10))
    assert out["stale"] is True and out["checked_on"] == "2026-12-03"
    assert to_program(None, date(2026, 12, 3)) is None

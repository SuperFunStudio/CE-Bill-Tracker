"""Tests for Exposure Estimates — app/api/estimates.py.

The public routes are unauthenticated writes, so most of this is what they must refuse: free text in
the visitor id, full referrer URLs, unknown events. The rest pins down the tracking definitions the
admin reads (recipient, likely forward, share open), which live in the pure `summarize()`.
"""
import uuid
from datetime import date, datetime, timedelta, timezone

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient
from pydantic import ValidationError

from app.api.estimates import (
    Ev,
    EstimateRow,
    clean_token,
    clean_visitor_id,
    estimate_url,
    referrer_host,
    router,
    summarize,
)
from app.database import get_db

T0 = datetime(2026, 12, 2, 9, 0, tzinfo=timezone.utc)


def at(minutes: int) -> datetime:
    return T0 + timedelta(minutes=minutes)


# --- What an unauthenticated write must not carry ------------------------------------------------

def test_visitor_id_must_be_a_minted_random_string():
    assert clean_visitor_id("a1B2-c3_D4e5") == "a1B2-c3_D4e5"
    for bad in ["anna@example.com", "short", "has space in it", "x" * 65, "", None, "<script>"]:
        assert clean_visitor_id(bad) is None


def test_tokens_are_urlsafe_and_bounded():
    assert clean_token("AbC_def-123") == "AbC_def-123"
    assert clean_token("../../etc") is None
    assert clean_token("x" * 65) is None


def test_referrer_keeps_the_host_only():
    """The path or query of a referrer can carry a mailbox id or a search; only the host is kept."""
    assert referrer_host("https://mail.google.com/mail/u/0/#inbox/FMfcgz") == "mail.google.com"
    assert referrer_host("https://www.linkedin.com/feed/?q=anna") == "www.linkedin.com"
    assert referrer_host("not a url") is None
    assert referrer_host(None) is None


def test_share_urls_use_the_static_query_form():
    assert estimate_url("tok") == "https://www.atlascircular.com/estimate/?t=tok"
    assert estimate_url("tok", "sub").endswith("/estimate/?t=tok&via=sub")


# --- Rows -------------------------------------------------------------------------------------------

def _row(**kw):
    base = dict(sku="Dips: 8 oz IML PP tub + lid", region="CA", fee_low=0.0196)
    base.update(kw)
    return EstimateRow(**base)


def test_a_fee_range_must_be_ordered():
    assert _row(fee_high=0.03).fee_high == 0.03
    with pytest.raises(ValidationError):
        _row(fee_low=0.03, fee_high=0.02)


def test_source_links_must_be_http():
    assert _row(source_url="https://calrecycle.ca.gov/").source_url == "https://calrecycle.ca.gov/"
    with pytest.raises(ValidationError):
        _row(source_url="javascript:alert(1)")


def test_negative_fees_and_volumes_are_rejected():
    with pytest.raises(ValidationError):
        _row(fee_low=-1)
    with pytest.raises(ValidationError):
        _row(units_per_year=-5)


# --- Tracking definitions ------------------------------------------------------------------------

def test_first_viewer_on_the_original_link_is_the_recipient():
    s = summarize([Ev("open", "recipient01", None, at(0)), Ev("open", "recipient01", None, at(90))], {})
    assert s["opens"] == 2 and s["viewers"] == 1
    assert s["labels"] == {"recipient01": "Recipient"}
    assert s["forwards"] == 0


def test_a_new_viewer_on_the_original_link_is_a_likely_forward():
    s = summarize([Ev("open", "recipient01", None, at(0)), Ev("open", "colleague01", None, at(60))], {})
    assert s["forwards"] == 1
    assert s["labels"]["colleague01"] == "Viewer 2"


def test_opens_through_a_share_link_are_share_opens_not_forwards():
    link = uuid.uuid4()
    events = [
        Ev("open", "recipient01", None, at(0)),
        Ev("share", "recipient01", link, at(5)),
        Ev("open", "cfo00000001", link, at(30)),
    ]
    s = summarize(events, {link: "recipient01"})
    assert s["shares"] == 1 and s["share_opens"] == 1 and s["forwards"] == 0


def test_the_sharer_opening_their_own_share_link_is_not_a_share_open():
    link = uuid.uuid4()
    s = summarize([Ev("open", "sharer00001", link, at(0))], {link: "sharer00001"})
    assert s["share_opens"] == 0


def test_no_opens_means_no_recipient_yet():
    s = summarize([], {})
    assert s["opens"] == 0 and s["first_open_at"] is None and s["labels"] == {}


# --- Route-level rejection before the database ---------------------------------------------------

@pytest.fixture
def client():
    app = FastAPI()
    app.include_router(router)

    async def no_db():
        raise AssertionError("the database must not be touched")
        yield  # pragma: no cover

    app.dependency_overrides[get_db] = no_db
    return TestClient(app, raise_server_exceptions=False)


def test_create_requires_admin(client):
    r = client.post("/admin/estimates", json={"company_name": "X", "as_of": str(date.today()), "rows": []})
    assert r.status_code in (401, 403, 422)

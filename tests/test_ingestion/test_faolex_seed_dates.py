"""FAOLEX seeds land dated: the record's Date of text fills in when a seed has no date of its own, and a
new seed that would land undated fails here instead of quietly dropping off the by-year charts."""
import datetime
import json

import httpx
import pytest

from app.ingestion import foreign
from app.ingestion.foreign import FaolexSeedClient, faolex_page, faolex_record_date

BASELINE = foreign.EXTRA_SEEDS_DIR / "faolex_undated_baseline.json"


@pytest.fixture
def dates_file(tmp_path, monkeypatch):
    """Point the record-date lookup at a temporary faolex_dates.json."""
    def write(rows: dict):
        (tmp_path / "faolex_dates.json").write_text(json.dumps(rows), encoding="utf-8")
        foreign._faolex_dates.cache_clear()
    monkeypatch.setattr(foreign, "EXTRA_SEEDS_DIR", tmp_path)
    foreign._faolex_dates.cache_clear()
    yield write
    foreign._faolex_dates.cache_clear()


def test_new_faolex_seeds_have_a_date():
    """Every FAOLEX seed needs a date from its seed, faolex_dates.json, or its id/label, unless it is in
    the 2026-12-20 backlog baseline. Fix: scripts/faolex_seed_dates.py todo --new-only, read the dates in
    a browser, then merge them."""
    baseline = set(json.loads(BASELINE.read_text(encoding="utf-8")))
    new = sorted({seed["id"] for key, seed in foreign.faolex_seeds()
                  if foreign.faolex_seed_date(seed) is None and seed["id"] not in baseline})
    assert not new, (f"{len(new)} FAOLEX seeds would be stored with no date: {new[:10]}. "
                     "Run scripts/faolex_seed_dates.py todo --new-only and add their Date of text.")


def test_record_page_pads_the_id_to_six_digits():
    assert faolex_page("73966").endswith("/LEX-FAOC073966/")
    assert faolex_page("204263").endswith("/LEX-FAOC204263/")
    assert faolex_page("abc-1").endswith("/LEX-FAOCabc-1/")


def test_record_date_reads_padded_or_unpadded_ids(dates_file):
    dates_file({"73966": {"date": "2002-03-22"}})
    assert faolex_record_date("73966") == datetime.date(2002, 3, 22)
    assert faolex_record_date("073966") == datetime.date(2002, 3, 22)
    assert faolex_record_date("99999") is None
    assert faolex_record_date("not-a-number") is None


def test_estimated_date_is_stored_year_only(dates_file):
    dates_file({"204263": {"date": "2011-12-01", "estimated": True}})
    assert faolex_record_date("204263") == datetime.date(2011, 1, 1)


class _Client(FaolexSeedClient):
    region, prefix = "BA", "bih"
    seeds = [{"id": "204263", "en": "Regulation on the management of packaging"},
             {"id": "204264", "en": "Packaging regulation", "date": "2013-04-05"}]


def _pdf_response(req):
    return httpx.Response(200, headers={"content-type": "application/pdf"}, content=b"%PDF")


@pytest.mark.asyncio
async def test_fetch_uses_seed_date_then_record_date(dates_file, monkeypatch):
    dates_file({"204263": {"date": "2011-12-01"}, "204264": {"date": "1999-01-01"}})
    monkeypatch.setattr(foreign, "_pdf_to_text", lambda content: "Article 1. " * 50)
    client = _Client()
    client._client = httpx.AsyncClient(transport=httpx.MockTransport(_pdf_response))
    from_record = await client.fetch("204263", "Regulation on the management of packaging")
    from_seed = await client.fetch("204264", "Packaging regulation")
    assert from_record.status_date == datetime.date(2011, 12, 1)
    assert from_record.source_url.endswith("/LEX-FAOC204263/")
    assert from_seed.status_date == datetime.date(2013, 4, 5)  # the seed's own date wins

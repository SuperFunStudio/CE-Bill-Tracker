"""Tests for the anonymous scope endpoint — app/api/scope.py.

This is the only UNAUTHENTICATED write in the API that isn't a lead-capture form, so the tests are
weighted toward what an unauthenticated write must never do: accept free text, accept unbounded
input, or accept an id we didn't mint. The happy path is one row; the abuse paths are the point.

The sanitizers are pure, so most of this needs no DB. The 422 path is exercised through the router
because the rejection has to happen before anything touches the database.
"""
import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient

from app.api.scope import _clean_materials, _clean_states, router
from app.database import get_db
from app.schemas import _CLIENT_ID_RE


# --- Free text must not survive ---------------------------------------------------

def test_material_slugs_outside_the_vocabulary_are_dropped():
    """The closed vocabulary is what stops this being an anonymous storage channel."""
    assert _clean_materials(["plastic_packaging", "'; DROP TABLE bills;--"]) == ["plastic_packaging"]
    assert _clean_materials(["mailto:someone@example.com"]) == []


def test_states_must_be_two_letter_codes():
    assert _clean_states(["ca", "OR"]) == ["CA", "OR"]
    # Anything that isn't a bare two-letter alpha code is not a state code.
    assert _clean_states(["California", "C4", "", "  ", "N"]) == []


def test_partial_validity_keeps_the_good_half():
    """A stale client shipping one unknown slug shouldn't cost us the rest of the signal —
    dropping beats 422ing, because the remaining selections are still a true answer."""
    assert _clean_materials(["electronics", "unobtainium", "batteries"]) == [
        "electronics",
        "batteries",
    ]


# --- Bounded input ----------------------------------------------------------------

def test_lists_are_capped():
    """Caps bound the row size; without them an unauthenticated POST sets the size of a JSONB
    column. 51 states + DC is the real ceiling, so a 500-element list is abuse, not a user."""
    assert len(_clean_states([f"{a}{b}" for a in "ABCDEFGH" for b in "ABCDEFGHIJ"])) <= 60
    assert len(_clean_materials(["electronics"] * 500)) == 1  # dedupe also holds


def test_duplicates_collapse_and_order_is_preserved():
    assert _clean_states(["OR", "CA", "OR"]) == ["OR", "CA"]
    assert _clean_materials(["glass", "glass", "metals"]) == ["glass", "metals"]


# --- The id must be one we could have minted ---------------------------------------

def test_client_id_accepts_a_uuid_and_rejects_a_tracking_key():
    assert _CLIENT_ID_RE.match("3f2504e0-4f89-11d3-9a0c-0305e82c3301")
    # An email, a uid, or anything long/structured is not a randomUUID.
    assert not _CLIENT_ID_RE.match("someone@example.com")
    assert not _CLIENT_ID_RE.match("firebase-uid-with-letters-zzz")
    assert not _CLIENT_ID_RE.match("short")
    assert not _CLIENT_ID_RE.match("x" * 80)


def test_bad_client_id_never_reaches_a_write():
    """A malformed id must 422 without the handler issuing a statement. FastAPI resolves the DB
    dependency before the body either way, so the assertion that matters is that nothing was
    EXECUTED — the session stub raises if the endpoint tries."""

    class _ExplodingSession:
        async def execute(self, *a, **kw):
            raise AssertionError("endpoint issued a query despite an invalid client_id")

        async def commit(self):
            raise AssertionError("endpoint committed despite an invalid client_id")

    app = FastAPI()
    app.include_router(router)
    app.dependency_overrides[get_db] = lambda: _ExplodingSession()
    client = TestClient(app)

    res = client.post(
        "/anon-scope",
        json={"client_id": "not-a-uuid@example.com", "states": ["CA"], "material_categories": []},
    )
    assert res.status_code == 422
    # The rejection names the offending field rather than failing opaquely.
    assert "client_id" in res.text


@pytest.mark.parametrize("field", ["states", "material_categories"])
def test_missing_lists_default_to_empty(field):
    """An explicit "show me everything" is a real answer, so the schema must accept a scope with
    nothing selected rather than requiring a selection."""
    from app.schemas import AnonScopeUpsert

    payload = AnonScopeUpsert(client_id="3f2504e0-4f89-11d3-9a0c-0305e82c3301")
    assert getattr(payload, field) == []


# --- Producer Check answers (migration 055) ----------------------------------------

import re
from pathlib import Path

from app.api.scope import (
    _HORIZONS, _MATERIALS, _ROLES, _SOURCING, _STREAMS, _clean_regions, _clean_streams, _one_of,
)

_FRONTEND = Path(__file__).resolve().parents[2] / "dashboard-next" / "src"


def _ts_block(path: Path, const: str) -> str:
    """The body of `export const <const> = {...}` / `[...]` in a TS file."""
    src = path.read_text(encoding="utf-8")
    m = re.search(rf"export const {const}\b[^=]*=\s*([\[{{])", src)
    assert m, f"{const} not found in {path.name}"
    open_ch = m.group(1)
    close_ch = "]" if open_ch == "[" else "}"
    depth, i = 0, m.end(1) - 1
    for j in range(i, len(src)):
        depth += {open_ch: 1, close_ch: -1}.get(src[j], 0)
        if depth == 0:
            return src[i + 1 : j]
    raise AssertionError(f"unterminated {const}")


def _top_level_keys(body: str) -> set[str]:
    """Keys at nesting depth 0 of an object literal body."""
    keys, depth = set(), 0
    for line in body.splitlines():
        if depth == 0:
            k = re.match(r"\s*([a-z_]+)\s*:", line)
            if k:
                keys.add(k.group(1))
        depth += line.count("{") - line.count("}")
    return keys


def test_vocabularies_match_the_frontend():
    """The anonymous write accepts only these slugs. If the frontend adds a stream, role or answer
    and this set isn't updated, every visitor who picks it is silently recorded as not answering."""
    profile = _FRONTEND / "lib" / "producerProfile.ts"
    assert _top_level_keys(_ts_block(profile, "STREAMS")) == _STREAMS
    assert _top_level_keys(_ts_block(profile, "ROLES")) == _ROLES
    assert _top_level_keys(_ts_block(profile, "SOURCING")) == _SOURCING
    assert _top_level_keys(_ts_block(profile, "HORIZONS")) == _HORIZONS


def test_every_frontend_material_is_accepted():
    """Streams expand into material slugs; a slug missing here was being dropped on arrival."""
    filters = _FRONTEND / "components" / "bills" / "BillFilters.tsx"
    frontend = set(re.findall(r"'([a-z_]+)'", _ts_block(filters, "MATERIAL_CATEGORIES")))
    assert frontend - _MATERIALS == set()
    implied = set(re.findall(r"'([a-z_]+)'", _ts_block(_FRONTEND / "lib" / "producerProfile.ts", "STREAMS")))
    assert implied - _MATERIALS == set()


def test_streams_are_a_closed_vocabulary():
    assert _clean_streams(["electronics", "Electronics", "made_up", "solar"]) == ["electronics", "solar"]


def test_regions_are_shape_checked_codes():
    assert _clean_regions(["us", "EU", "jp", "US"]) == ["US", "EU", "JP"]
    # Not a code: too long, digits, punctuation, non-ASCII.
    assert _clean_regions(["Germany", "D3", "E-U", "ÉU", ""]) == []


def test_single_choice_answers_drop_unknowns_to_not_answered():
    assert _one_of("Brand", _ROLES) == "brand"
    assert _one_of("someone@example.com", _ROLES) is None
    assert _one_of(None, _HORIZONS) is None


def test_profile_fields_are_optional():
    """An older client sends none of these; the scope it does send must still be accepted."""
    from app.schemas import AnonScopeUpsert

    p = AnonScopeUpsert(client_id="3f2504e0-4f89-11d3-9a0c-0305e82c3301", states=["CA"])
    assert (p.regions, p.streams, p.role, p.franchised, p.sourcing, p.horizon) == ([], [], None, None, None, None)

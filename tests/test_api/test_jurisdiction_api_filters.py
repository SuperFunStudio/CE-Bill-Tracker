"""Pins the place filters an API caller uses to find sub-national and city law.

- GET /jurisdictions lists the tree so a caller can discover codes (AT-9, DE-NI-OSNABRUECK) instead of
  guessing them, and marks cities ISO codes as states or countries.
- GET /bills takes under= (a node and everything beneath it, every region), legal_form= (CSV) and
  city_states= (tier=city also takes Vienna, Berlin, Seoul, Washington DC ...).
Stubbed session, no DB: the tests read the SQL the endpoints send.
"""
from fastapi import FastAPI
from fastapi.testclient import TestClient
from sqlalchemy.dialects import postgresql

from app.api import bills, jurisdictions
from app.database import get_db
from app.geo.jurisdictions import CITY_STATES, seed_nodes


class _Result:
    def __init__(self, rows):
        self._rows = rows

    def all(self):
        return self._rows

    def scalars(self):
        return self

    def one_or_none(self):
        return None


class _Recorder:
    def __init__(self, rows=None):
        self.sql: list[str] = []
        self.rows = rows or []

    async def execute(self, stmt, *_a, **_k):
        self.sql.append(str(stmt.compile(dialect=postgresql.dialect(), compile_kwargs={"literal_binds": True})))
        return _Result(self.rows)


def _client(rec):
    app = FastAPI()
    app.include_router(bills.router)
    app.include_router(jurisdictions.router)
    app.dependency_overrides[get_db] = lambda: rec
    return TestClient(app)


def test_every_city_state_is_a_tree_node():
    codes = {n["code"] for n in seed_nodes()}
    assert CITY_STATES <= codes, CITY_STATES - codes


def test_under_filters_by_subtree_and_drops_the_us_default():
    rec = _Recorder()
    assert _client(rec).get("/bills?under=DE").status_code == 200
    sql = rec.sql[0]
    assert "jurisdictions.path" in sql and "'DE'" in sql
    assert "bills.region = 'US'" not in sql


def test_legal_form_csv():
    rec = _Recorder()
    _client(rec).get("/bills?regions=all&legal_form=policy,Ordinance")
    assert "bills.legal_form IN ('policy', 'ordinance')" in rec.sql[0]


def test_city_states_widen_city_tier_only_when_asked():
    rec = _Recorder()
    c = _client(rec)
    c.get("/bills?regions=all&tier=city")
    c.get("/bills?regions=all&tier=city&city_states=true")
    assert "'AT-9'" not in rec.sql[0]
    assert "'AT-9'" in rec.sql[1] and "'KR-11'" in rec.sql[1]


def test_jurisdictions_endpoint_shapes_nodes():
    class _J:
        code, name, level, bill_count = "AT-9", "Vienna", "state", 3

    rec = _Recorder(rows=[(_J(), "AT")])
    body = _client(rec).get("/jurisdictions?under=AT").json()
    assert body == [{"code": "AT-9", "name": "Vienna", "level": "state", "tier": "state",
                     "parent_code": "AT", "bill_count": 3, "city_state": True}]
    assert "jurisdictions.path" in rec.sql[0]

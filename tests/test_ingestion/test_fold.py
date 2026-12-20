"""fold_into: a duplicate law row folds into its keeper (references move, duplicate leaves scope with a note)."""
import asyncio
import json
from types import SimpleNamespace

from app.ingestion.fold import REPOINT, fold_into


class _Res:
    def __init__(self, rows=(), rowcount=0):
        self._rows, self.rowcount = list(rows), rowcount

    def all(self):
        return self._rows


class FakeSession:
    def __init__(self, rows):
        self.rows, self.sql = rows, []

    async def execute(self, stmt, params=None):
        sql = str(stmt)
        self.sql.append((sql, params or {}))
        if sql.startswith("select id, foreign_id"):
            return _Res(self.rows)
        if sql.startswith("update compliance_deadlines"):
            return _Res(rowcount=2)
        return _Res()


def _row(i, fid, in_scope, cd):
    return SimpleNamespace(id=i, foreign_id=fid, ce_relevant=in_scope, cd=json.dumps(cd))


def _updates(db, bill_id):
    return [(s, p) for s, p in db.sql if s.startswith("update bills") and p.get("id") == bill_id]


def test_fold_moves_references_and_takes_duplicate_out_of_scope():
    db = FakeSession([_row(1, "dd:CL:Ley 1.234", True, {"notes": "dive", "_corrections": [{"note": "dive call"}]}),
                      _row(2, "CL:leychile:99", True, {"_corrections": []})])
    res = asyncio.run(fold_into(db, 1, 2))
    assert res == {"dup": 1, "keep": 2, "moved": {"compliance_deadlines": 2}, "scope_carried": False}
    (keep_sql, keep_p), = _updates(db, 2)
    kcd = json.loads(keep_p["cd"])
    assert kcd["notes"] == "dive" and "merged duplicate row 1" in kcd["_corrections"][-1]["note"]
    assert "ce_relevant=true" not in keep_sql
    (dup_sql, dup_p), = _updates(db, 1)
    assert "ce_relevant=false" in dup_sql and "duplicate of 2" in json.loads(dup_p["cd"])["_corrections"][-1]["note"]
    assert {t for t, _ in REPOINT} <= {s.split()[1] for s, _ in db.sql if s.startswith("update ") and "set bill_id" in s
                                       or "set related_law_id" in s}
    # Charges extracted from the duplicate's own text stay with it (the charge loader drops them).
    charge_sql, = [s for s, _ in db.sql if s.startswith("update producer_charge")]
    assert "origin <> 'law_extraction'" in charge_sql


def test_in_scope_duplicate_carries_scope_to_keeper():
    db = FakeSession([_row(1, "dd:UK:nisr/2013/4", True, {}), _row(2, "UK:leggov:nisr/2013/4", False, {})])
    res = asyncio.run(fold_into(db, 1, 2))
    assert res["scope_carried"] is True
    (keep_sql, keep_p), = _updates(db, 2)
    assert "ce_relevant=true" in keep_sql and "carried from duplicate row 1" in keep_p["cd"]


def test_folded_row_is_marked_and_recognised():
    from app.ingestion.fold import is_folded
    db = FakeSession([_row(1, "CA:bclaws:18_2002_pit", True, {"_duplicate_of": 9}), _row(2, "CA:bclaws:18_2002", True, {})])
    asyncio.run(fold_into(db, 1, 2))
    (_, dup_p), = _updates(db, 1)
    (_, keep_p), = _updates(db, 2)
    assert json.loads(dup_p["cd"])["_duplicate_of"] == 2
    assert "_duplicate_of" not in json.loads(keep_p["cd"])  # the marker never travels to the keeper
    assert is_folded(json.loads(dup_p["cd"]))
    assert is_folded({"_corrections": [{"note": "duplicate of 5 (x); out of scope so the law counts once"}]})  # pre-marker folds
    assert not is_folded(json.loads(keep_p["cd"])) and not is_folded(None)

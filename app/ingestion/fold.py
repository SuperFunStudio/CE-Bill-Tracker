"""Fold a duplicate law row into the row that keeps it: the one convention for a law held twice.

The keeper takes any compliance_details key it lacks and the duplicate's correction notes; rows pointing at
the duplicate (deadlines, charges, programs, watchlists, cases, outcomes, transposition links) move to the
keeper; the duplicate is taken out of scope with a note, not deleted, so anything that references it (deep-dive
research files, verdicts) still resolves. Typical case: a deep dive added a law by hand ("dd:" row) that an
adapter later ingests; the adapter row keeps it, because the adapter refreshes the text.

Used by sync_foreign (automatically, when a new adapter law matches a dd: row by law number) and by
scripts/fold_duplicate_rows.py (by hand, with a dry run and a backup).
"""
from __future__ import annotations

import datetime
import json

from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession

REPOINT = [("compliance_deadlines", "bill_id"), ("producer_charge", "bill_id"), ("fee_program", "bill_id"),
           ("user_watchlist", "bill_id"), ("litigation_cases", "related_law_id"), ("bill_outcome", "bill_id"),
           ("bill_transposition", "bill_id")]


async def fold_into(db: AsyncSession, dup_id: int, keep_id: int, *, carry_scope: bool = True) -> dict:
    """Fold row `dup_id` into `keep_id` in the caller's transaction (the caller commits).

    carry_scope: if the duplicate was in scope and the keeper isn't, the keeper is put in scope with a note,
    since an in-scope duplicate is usually a deep dive's verified call and the keeper a fresh classifier one.
    """
    today = datetime.date.today().isoformat()
    rows = {r.id: r for r in (await db.execute(
        text("select id, foreign_id, ce_relevant, coalesce(compliance_details,'{}'::jsonb)::text cd "
             "from bills where id in (:a, :b)"), {"a": dup_id, "b": keep_id})).all()}
    dup, keep = rows[dup_id], rows[keep_id]
    kcd, dcd = json.loads(keep.cd), json.loads(dup.cd)
    for k, v in dcd.items():
        if k != "_corrections" and k not in kcd:
            kcd[k] = v
    kcd.setdefault("_corrections", []).extend(dcd.get("_corrections") or [])
    kcd["_corrections"].append({"on": today, "note": f"merged duplicate row {dup.id} ({dup.foreign_id}) into this one"})
    dcd.setdefault("_corrections", []).append(
        {"on": today, "note": f"duplicate of {keep.id} ({keep.foreign_id}); out of scope so the law counts once"})
    scope_carried = bool(carry_scope and dup.ce_relevant and not keep.ce_relevant)
    if scope_carried:
        kcd["_corrections"].append({"on": today, "note": f"in scope: carried from duplicate row {dup.id} ({dup.foreign_id})"})
    await db.execute(text("update bills set compliance_details=cast(:cd as jsonb), updated_at=now()"
                          + (", ce_relevant=true, needs_review=false" if scope_carried else "") + " where id=:id"),
                     {"cd": json.dumps(kcd), "id": keep.id})
    await db.execute(text("update bills set ce_relevant=false, confidence_score=1.0, compliance_details=cast(:cd as jsonb), "
                          "updated_at=now() where id=:id"), {"cd": json.dumps(dcd), "id": dup.id})
    moved = {}
    for t, c in REPOINT:
        if t == "bill_transposition":  # the pair may already exist on the keeper
            await db.execute(text(f"delete from {t} where {c}=:d and eu_bill_id in (select eu_bill_id from {t} where {c}=:k)"),
                             {"d": dup.id, "k": keep.id})
        res = await db.execute(text(f"update {t} set {c}=:k where {c}=:d"), {"k": keep.id, "d": dup.id})
        if res.rowcount:
            moved[t] = res.rowcount
    return {"dup": dup.id, "keep": keep.id, "moved": moved, "scope_carried": scope_carried}

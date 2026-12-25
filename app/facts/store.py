"""Reading and writing a law's facts row, and building what the page shows.

bill_facts keeps three layers apart:
- facts: what passed validation, as the model wrote it.
- rejected: what failed, with the reason. Never shown; it is the review list.
- overrides: a reviewer's fixes, keyed by field. Applied on top of facts when shown, and never touched
  by a later extraction run (spec section 6).

A rerun happens only when the source text or status changes (source_text_hash, status_at_extraction).
If a reviewed law changes, review goes back to "automated".
"""
from __future__ import annotations

import hashlib

from app.models import BillFacts


def text_hash(text: str | None) -> str:
    return hashlib.sha256((text or "").encode("utf-8")).hexdigest()


def needs_extraction(row: BillFacts | None, *, source_hash: str, status: str | None, version: int) -> bool:
    if row is None:
        return True
    return row.source_text_hash != source_hash or (row.status_at_extraction or "") != (status or "") or (
        row.facts_version or 0) < version


def public_facts(row: BillFacts | None) -> dict | None:
    """The facts as the page shows them: validated facts with reviewer overrides on top, plus the review
    line. None when the law has no facts row, or none of its facts survived validation."""
    if row is None or not row.facts:
        return None
    shown = {**row.facts, **(row.overrides or {})}
    if not any(shown.get(k) for k in ("plain_title", "what_it_does", "changes", "dates", "products", "affected")):
        return None
    shown["review"] = {
        "state": row.review_state,
        "reviewer": row.reviewer if row.review_state == "reviewed" else None,
        "reviewed_at": row.reviewed_at.date().isoformat() if row.review_state == "reviewed" and row.reviewed_at else None,
    }
    shown["generated_at"] = row.generated_at.date().isoformat() if row.generated_at else None
    return shown

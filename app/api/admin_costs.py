"""Admin review queue for the Design Guide's cost panel. Admin-allowlist only.

One item per law in the members' guide (enacted, ce_relevant, with live packaging design signals)
that states a cost fact. Each law has three facts (penalty, fees, eco_modulation) extracted from
bills.compliance_details by app/synthesis/design_costs.law_costs. Reviews go to law_cost_review
(migration 054), never into compliance_details, so re-extraction can't wipe them. Driven by the
"Cost review" tab in dashboard-next /admin.
"""
from __future__ import annotations

from datetime import datetime, timezone

import structlog
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy import delete, select, text
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.auth import AuthedUser, require_admin
from app.database import get_db
from app.models import LawCostReview
from app.synthesis.design_costs import (
    FEE_BASES,
    FIELDS,
    PENALTY_PER,
    fact_hash,
    law_costs,
    normalize_correction,
    review_state,
)
from app.synthesis.design_filter import jurisdiction_code

log = structlog.get_logger()
router = APIRouter(prefix="/admin/law-costs", tags=["admin"])

STATES = ("unreviewed", "stale", "approved", "corrected", "rejected")
MAX_LIMIT = 100

# The laws the members' guide can cite (mirrors app/api/design.fetch_packaging_signals, enacted only).
GUIDE_LAWS_SQL = text("""
    SELECT b.id AS bill_id, b.bill_number, b.title AS bill_title, b.region, b.state, b.status,
           b.compliance_details
    FROM bills b
    WHERE b.ce_relevant = true AND b.status IN ('enacted', 'signed')
      AND EXISTS (SELECT 1 FROM bill_design_signal s
                  WHERE s.bill_id = b.id AND s.superseded_at IS NULL AND s.review_status <> 'rejected'
                    AND s.domain IN ('packaging', 'both'))
""")


def _review_payload(r: LawCostReview | None) -> dict | None:
    if not r:
        return None
    return {
        "review_status": r.review_status,
        "corrected": r.corrected,
        "extracted_hash": r.extracted_hash,
        "review_note": r.review_note,
        "reviewed_by": r.reviewed_by,
        "reviewed_at": r.reviewed_at.isoformat() if r.reviewed_at else None,
    }


def queue_items(laws: list[dict], reviews: dict[tuple[int, str], dict]) -> list[dict]:
    """One item per law with any extracted or corrected fact; each fact carries its review state."""
    items = []
    for law in laws:
        extracted = law_costs(law.get("compliance_details")) or {f: None for f in FIELDS}
        facts = {}
        for f in FIELDS:
            rev = reviews.get((law["bill_id"], f))
            facts[f] = {"extracted": extracted[f], "review": rev, "state": review_state(extracted[f], rev)}
        if not any(v["extracted"] or v["review"] for v in facts.values()):
            continue
        items.append({
            "bill_id": law["bill_id"],
            "bill_number": law.get("bill_number"),
            "bill_title": law.get("bill_title"),
            "jurisdiction": law["jurisdiction"],
            "facts": facts,
        })
    return items


def _open(item: dict) -> bool:
    return any(v["extracted"] and v["state"] in ("unreviewed", "stale") for v in item["facts"].values())


def _has_amount(item: dict) -> bool:
    ex = {k: v["extracted"] or {} for k, v in item["facts"].items()}
    return bool(ex["penalty"].get("max_amount") or ex["fees"].get("rates"))


def filter_items(items: list[dict], *, state: str | None, field: str | None, jurisdiction: str | None,
                 q: str | None) -> list[dict]:
    def keep(it: dict) -> bool:
        if jurisdiction and it["jurisdiction"] != jurisdiction.upper():
            return False
        if q:
            hay = " ".join(filter(None, [it["bill_number"], it["bill_title"], it["jurisdiction"]])).lower()
            if q.lower() not in hay:
                return False
        fields = [field] if field else list(FIELDS)
        facts = [it["facts"][f] for f in fields]
        if field and not (facts[0]["extracted"] or facts[0]["review"]):
            return False
        if state:
            return any(v["state"] == state and (v["extracted"] or v["review"]) for v in facts)
        return True
    # Open work first, then laws stating actual amounts (what members read first), then by market.
    return sorted((it for it in items if keep(it)),
                  key=lambda it: (not _open(it), not _has_amount(it), it["jurisdiction"], it["bill_number"] or ""))


async def _load(db: AsyncSession) -> tuple[list[dict], dict]:
    laws = []
    for m in (await db.execute(GUIDE_LAWS_SQL)).mappings().all():
        r = dict(m)
        r["jurisdiction"] = jurisdiction_code(r.pop("region"), r.pop("state"))
        laws.append(r)
    rows = (await db.execute(select(LawCostReview))).scalars().all()
    return laws, {(r.bill_id, r.field): _review_payload(r) for r in rows}


@router.get("")
async def list_law_costs(
    state: str | None = "unreviewed",
    field: str | None = None,
    jurisdiction: str | None = None,
    q: str | None = None,
    limit: int = 25,
    offset: int = 0,
    _: AuthedUser = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
):
    if state and state not in STATES:
        raise HTTPException(422, detail=f"state must be one of {list(STATES)}")
    if field and field not in FIELDS:
        raise HTTPException(422, detail=f"field must be one of {list(FIELDS)}")
    laws, reviews = await _load(db)
    items = queue_items(laws, reviews)
    counts = {s: 0 for s in STATES}
    for it in items:
        for v in it["facts"].values():
            if v["extracted"] or v["review"]:
                counts[v["state"]] += 1
    picked = filter_items(items, state=state, field=field, jurisdiction=jurisdiction, q=q)
    limit = max(1, min(limit, MAX_LIMIT))
    return {
        "total": len(picked),
        "counts": counts,
        "vocab": {"fields": list(FIELDS), "penalty_per": list(PENALTY_PER), "fee_bases": list(FEE_BASES)},
        "items": picked[max(0, offset):max(0, offset) + limit],
    }


class CostReviewPatch(BaseModel):
    review_status: str  # approved | corrected | rejected | unreviewed
    corrected: dict | None = None
    review_note: str | None = None


async def _extracted(db: AsyncSession, bill_id: int, field: str) -> dict | None:
    row = (await db.execute(text("SELECT compliance_details FROM bills WHERE id = :id"), {"id": bill_id})).first()
    if not row:
        raise HTTPException(404, detail="law not found")
    return (law_costs(row[0]) or {}).get(field)


async def _set_review(db: AsyncSession, bill_id: int, field: str, status: str, email: str,
                      corrected: dict | None = None, note: str | None = None) -> dict | None:
    extracted = await _extracted(db, bill_id, field)
    await db.execute(delete(LawCostReview).where(LawCostReview.bill_id == bill_id, LawCostReview.field == field))
    if status == "unreviewed":
        return None
    r = LawCostReview(bill_id=bill_id, field=field, review_status=status,
                      corrected=corrected if status == "corrected" else None,
                      extracted_hash=fact_hash(extracted), review_note=(note or "").strip() or None,
                      reviewed_by=email, reviewed_at=datetime.now(timezone.utc))
    db.add(r)
    return _review_payload(r)


@router.patch("/{bill_id}/{field}")
async def review_law_cost(
    bill_id: int,
    field: str,
    patch: CostReviewPatch,
    admin: AuthedUser = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
):
    """Approve, correct, reject or reset one cost fact of one law."""
    if field not in FIELDS:
        raise HTTPException(422, detail=f"field must be one of {list(FIELDS)}")
    if patch.review_status not in ("approved", "corrected", "rejected", "unreviewed"):
        raise HTTPException(422, detail="review_status must be approved, corrected, rejected or unreviewed")
    corrected = None
    if patch.review_status == "corrected":
        try:
            corrected = normalize_correction(field, patch.corrected or {})
        except ValueError as e:
            raise HTTPException(422, detail=str(e)) from e
    elif patch.review_status == "approved" and await _extracted(db, bill_id, field) is None:
        raise HTTPException(422, detail="nothing was extracted to approve; add figures as a correction")
    review = await _set_review(db, bill_id, field, patch.review_status, admin.email, corrected, patch.review_note)
    await db.commit()
    extracted = await _extracted(db, bill_id, field)
    log.info("admin_law_cost_review", bill_id=bill_id, field=field, by=admin.email, review_status=patch.review_status)
    return {"bill_id": bill_id, "field": field, "extracted": extracted, "review": review,
            "state": review_state(extracted, review)}


class CostBulk(BaseModel):
    items: list[dict]  # [{bill_id, field}]
    review_status: str


@router.post("/bulk-review")
async def bulk_review_law_costs(
    payload: CostBulk,
    admin: AuthedUser = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
):
    """Approve, reject or reset many facts at once. Facts with nothing extracted are skipped for
    approval (there's nothing to approve)."""
    if payload.review_status not in ("approved", "rejected", "unreviewed"):
        raise HTTPException(422, detail="bulk review_status must be approved, rejected or unreviewed")
    n = 0
    for it in payload.items[:500]:
        bid, field = it.get("bill_id"), it.get("field")
        if not isinstance(bid, int) or field not in FIELDS:
            continue
        if payload.review_status == "approved" and await _extracted(db, bid, field) is None:
            continue
        await _set_review(db, bid, field, payload.review_status, admin.email)
        n += 1
    await db.commit()
    log.info("admin_law_cost_bulk", n=n, by=admin.email, review_status=payload.review_status)
    return {"updated": n, "review_status": payload.review_status}

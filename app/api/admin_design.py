"""Admin review queue for the Pro Design Guide (bill_design_signal). Admin-allowlist only.

Approve / correct / reject a signal, fix its packaging tags, or approve everything a filtered view
shows in one go. Reviews survive re-synthesis because persisting upserts on signal_key
(app/synthesis/design_store.py). Driven by the "Design guide" tab in dashboard-next /admin.
"""
from __future__ import annotations

from datetime import datetime, timezone

import structlog
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy import func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.auth import AuthedUser, require_admin
from app.database import get_db
from app.models import Bill, BillDesignSignal
from app.synthesis.design_filter import jurisdiction_code
from app.synthesis.design_levers import LEVERS
from app.synthesis.design_scope import DOMAINS, PACKAGING_FORMS, PACKAGING_MATERIALS, derive_scope
from app.synthesis.design_store import REVIEW_STATUSES

log = structlog.get_logger()
router = APIRouter(prefix="/admin/design-signals", tags=["admin"])

MAX_LIMIT = 200
ENACTED = ("enacted", "signed")


def _payload(s: BillDesignSignal, b: Bill) -> dict:
    return {
        "id": s.id,
        "bill_id": s.bill_id,
        "bill_number": b.bill_number,
        "bill_title": b.title,
        "jurisdiction": jurisdiction_code(b.region, b.state),
        "law_status": b.status,
        "lever": s.lever,
        "obligation_type": s.obligation_type,
        "design_action": s.design_action,
        "corrected_action": s.corrected_action,
        "source_excerpt": s.source_excerpt,
        "threshold_value": s.threshold_value,
        "threshold_unit": s.threshold_unit,
        "confidence": s.confidence,
        "domain": s.domain,
        "materials": s.materials or [],
        "forms": s.forms or [],
        "scope": s.scope,
        "review_status": s.review_status,
        "reviewed_by": s.reviewed_by,
        "reviewed_at": s.reviewed_at.isoformat() if s.reviewed_at else None,
        "review_note": s.review_note,
    }


def _query(lever, jurisdiction, review_status, domain, law_status, q):
    stmt = (
        select(BillDesignSignal, Bill)
        .join(Bill, Bill.id == BillDesignSignal.bill_id)
        .where(BillDesignSignal.superseded_at.is_(None))
    )
    if lever:
        stmt = stmt.where(BillDesignSignal.lever == lever)
    if review_status:
        stmt = stmt.where(BillDesignSignal.review_status == review_status)
    if domain == "untagged":
        stmt = stmt.where(BillDesignSignal.domain.is_(None))
    elif domain == "packaging":
        stmt = stmt.where(BillDesignSignal.domain.in_(("packaging", "both")))
    elif domain:
        stmt = stmt.where(BillDesignSignal.domain == domain)
    if law_status == "enacted":
        stmt = stmt.where(Bill.status.in_(ENACTED))
    if jurisdiction:
        j = jurisdiction.upper()
        if j.startswith("US-"):
            stmt = stmt.where(Bill.region == "US", Bill.state == j[3:])
        else:
            stmt = stmt.where(Bill.region == j)
    if q:
        like = f"%{q}%"
        stmt = stmt.where(or_(
            BillDesignSignal.design_action.ilike(like),
            BillDesignSignal.source_excerpt.ilike(like),
            Bill.bill_number.ilike(like),
        ))
    return stmt


@router.get("")
async def list_design_signals(
    lever: str | None = None,
    jurisdiction: str | None = None,
    review_status: str | None = None,
    domain: str | None = "packaging",
    law_status: str | None = "enacted",
    q: str | None = None,
    limit: int = 100,
    offset: int = 0,
    _: AuthedUser = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
):
    """Signals for review: unreviewed first, then enacted law, then lowest confidence."""
    limit = max(1, min(limit, MAX_LIMIT))
    stmt = _query(lever, jurisdiction, review_status, domain, law_status, q)
    total = (await db.execute(select(func.count()).select_from(stmt.subquery()))).scalar() or 0
    counts = dict((await db.execute(
        select(BillDesignSignal.review_status, func.count())
        .where(BillDesignSignal.superseded_at.is_(None))
        .group_by(BillDesignSignal.review_status)
    )).all())
    rows = (await db.execute(
        stmt.order_by(
            (BillDesignSignal.review_status != "unreviewed").asc(),
            Bill.status.notin_(ENACTED).asc(),
            BillDesignSignal.confidence.asc().nullsfirst(),
            BillDesignSignal.id,
        ).limit(limit).offset(max(0, offset))
    )).all()
    return {
        "total": total,
        "counts": {k: counts.get(k, 0) for k in REVIEW_STATUSES},
        "vocab": {"materials": PACKAGING_MATERIALS, "forms": PACKAGING_FORMS, "domains": list(DOMAINS)},
        "items": [_payload(s, b) for s, b in rows],
    }


class DesignSignalPatch(BaseModel):
    review_status: str | None = None
    # Re-file under another principle (e.g. a recycling-RATE target misfiled as recycled content).
    # signal_key is the identity of what was extracted and doesn't change, so re-synthesis matches
    # the row and never resets the lever (the upsert doesn't touch it).
    lever: str | None = None
    corrected_action: str | None = None
    review_note: str | None = None
    domain: str | None = None
    materials: list[str] | None = None
    forms: list[str] | None = None


def validate_patch(fields: dict) -> None:
    if "review_status" in fields and fields["review_status"] not in REVIEW_STATUSES:
        raise HTTPException(422, detail=f"review_status must be one of {list(REVIEW_STATUSES)}")
    if "lever" in fields and fields["lever"] not in LEVERS:
        raise HTTPException(422, detail=f"lever must be one of {list(LEVERS)}")
    if "domain" in fields and fields["domain"] not in DOMAINS:
        raise HTTPException(422, detail=f"domain must be one of {list(DOMAINS)}")
    for key, vocab in (("materials", PACKAGING_MATERIALS), ("forms", PACKAGING_FORMS)):
        bad = [v for v in (fields.get(key) or []) if v not in vocab]
        if bad:
            raise HTTPException(422, detail=f"unknown {key}: {bad}")
    if fields.get("review_status") == "corrected" and not (fields.get("corrected_action") or "").strip():
        raise HTTPException(422, detail="a correction needs corrected_action")


def apply_review(s: BillDesignSignal, status: str, email: str) -> None:
    s.review_status = status
    s.reviewed = status in ("approved", "corrected")
    s.reviewed_by = None if status == "unreviewed" else email
    s.reviewed_at = None if status == "unreviewed" else datetime.now(timezone.utc)
    if status != "corrected":
        s.corrected_action = None


def apply_patch(s: BillDesignSignal, fields: dict, email: str) -> None:
    for key in ("review_note", "lever", "domain", "materials", "forms"):
        if key in fields:
            setattr(s, key, fields[key])
    if s.domain == "product":
        s.materials, s.forms = [], []
    if {"domain", "materials", "forms"} & fields.keys():
        s.scope = derive_scope(s.materials or [], s.forms or [])
        s.scope_tagged_at = datetime.now(timezone.utc)
        s.scope_model = "human"
    if "review_status" in fields:
        apply_review(s, fields["review_status"], email)
    if "corrected_action" in fields:
        s.corrected_action = (fields["corrected_action"] or "").strip() or None


@router.patch("/{signal_id}")
async def update_design_signal(
    signal_id: int,
    patch: DesignSignalPatch,
    admin: AuthedUser = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
):
    """Review one signal and/or fix its packaging tags. Only the keys sent are applied."""
    row = (await db.execute(
        select(BillDesignSignal, Bill).join(Bill, Bill.id == BillDesignSignal.bill_id)
        .where(BillDesignSignal.id == signal_id)
    )).first()
    if not row:
        raise HTTPException(status_code=404, detail="design signal not found")
    s, b = row
    fields = patch.model_dump(exclude_unset=True)
    validate_patch(fields)
    apply_patch(s, fields, admin.email)
    await db.commit()
    await db.refresh(s)
    log.info("admin_design_signal_patch", signal_id=s.id, by=admin.email, fields=sorted(fields),
             review_status=s.review_status)
    return _payload(s, b)


class DesignSignalBulk(BaseModel):
    ids: list[int]
    review_status: str


@router.post("/bulk-review")
async def bulk_review_design_signals(
    payload: DesignSignalBulk,
    admin: AuthedUser = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
):
    """Approve, reject or reset many signals at once (e.g. everything a filtered view shows).
    'corrected' isn't allowed in bulk: a correction needs its own wording."""
    if payload.review_status not in ("approved", "rejected", "unreviewed"):
        raise HTTPException(422, detail="bulk review_status must be approved, rejected or unreviewed")
    ids = list(dict.fromkeys(payload.ids))[:1000]
    rows = (await db.execute(
        select(BillDesignSignal).where(BillDesignSignal.id.in_(ids))
    )).scalars().all()
    for s in rows:
        apply_review(s, payload.review_status, admin.email)
    await db.commit()
    log.info("admin_design_signal_bulk", n=len(rows), by=admin.email, review_status=payload.review_status)
    return {"updated": len(rows), "review_status": payload.review_status}

"""Exposure Estimates — private client pages with open, forward and share tracking (migration 056).

An admin creates an estimate from Category-map rows; the client receives a private link,
/estimate/?t=<token>. The page reports three things back:

- **open**: once per viewer per 30 minutes;
- **print**: the viewer pressed "Download PDF";
- **share**: the viewer pressed "Share", which mints a sub-link (?via=<sub-token>) so opens
  through it are attributed to that share.

What the admin sees, derived in `summarize()`:

- the **recipient** is the first viewer to open the original link;
- a **forward** is any other viewer who opened the original link — a likely forward, since the
  same person on a second device also counts as a new viewer;
- **share opens** are viewers who arrived through a share sub-link minted by someone else.

Viewers are told apart only by a random id the page keeps in their browser (`visitor_id`). No IP
address or user agent is stored, and the referrer is kept as a host name.

The public endpoints are unauthenticated writes, so input is closed-vocabulary and bounded, and an
estimate that isn't active is a 404 for every public route.
"""
from __future__ import annotations

import re
import secrets
import uuid
from dataclasses import dataclass
from datetime import date, datetime, timedelta, timezone
from urllib.parse import urlparse

import structlog
from fastapi import APIRouter, Depends, HTTPException, Response
from pydantic import BaseModel, Field, field_validator, model_validator
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.alerts.applinks import DASHBOARD_URL
from app.api.auth import AuthedUser, require_admin
from app.database import get_db
from app.models import EstimateEvent, EstimateShareLink, ExposureEstimate

log = structlog.get_logger()

router = APIRouter(tags=["estimates"])

EVENTS = ("open", "print", "share")
OPEN_DEDUPE = timedelta(minutes=30)
MAX_EVENTS_PER_VISITOR_HOUR = 60
MAX_ROWS = 300

_VISITOR_RE = re.compile(r"^[A-Za-z0-9_-]{8,64}$")
_TOKEN_RE = re.compile(r"^[A-Za-z0-9_-]{8,64}$")


# ---- Pure helpers (tested in tests/test_api/test_estimates.py) ------------------------------------

def clean_visitor_id(v: str | None) -> str | None:
    """A visitor id is a random string the page minted; anything else is rejected, so the column
    can't carry an email address or free text."""
    v = (v or "").strip()
    return v if _VISITOR_RE.match(v) else None


def clean_token(v: str | None) -> str | None:
    v = (v or "").strip()
    return v if _TOKEN_RE.match(v) else None


def referrer_host(url: str | None) -> str | None:
    """Keep only the host of a referrer ("mail.google.com"), never the path or query."""
    if not url:
        return None
    try:
        host = (urlparse(url).hostname or "").lower()
    except ValueError:
        return None
    if not host or len(host) > 120 or not re.match(r"^[a-z0-9.-]+$", host):
        return None
    return host


def estimate_url(token: str, via: str | None = None) -> str:
    # Query-param form, not a path: the dashboard is a static export (same as /r/ and /p/).
    return f"{DASHBOARD_URL}/estimate/?t={token}" + (f"&via={via}" if via else "")


@dataclass(frozen=True)
class Ev:
    event: str
    visitor_id: str
    share_link_id: uuid.UUID | None
    created_at: datetime


def summarize(events: list[Ev], link_creators: dict[uuid.UUID, str | None]) -> dict:
    """Roll an estimate's events up into what the admin reads. `link_creators` maps each share
    sub-link to the visitor who minted it.

    Returns counts plus `labels` (visitor_id → "Recipient" / "Viewer 2" …, in first-seen order) and
    `first_via` (visitor_id → the share link they first arrived through, or None)."""
    events = sorted(events, key=lambda e: e.created_at)
    opens = [e for e in events if e.event == "open"]
    first_open: dict[str, Ev] = {}
    for e in opens:
        first_open.setdefault(e.visitor_id, e)

    recipient = next((v for v, e in first_open.items() if e.share_link_id is None), None)
    labels: dict[str, str] = {}
    n = 1
    for v in first_open:
        if v == recipient:
            labels[v] = "Recipient"
        else:
            n += 1
            labels[v] = f"Viewer {n}"
    # Viewers who only ever shared or printed without a recorded open still get a label.
    for e in events:
        if e.visitor_id not in labels:
            n += 1
            labels[e.visitor_id] = f"Viewer {n}"

    forwarded = [v for v, e in first_open.items() if v != recipient and e.share_link_id is None]
    via_share = [
        v for v, e in first_open.items()
        if e.share_link_id is not None and link_creators.get(e.share_link_id) != v
    ]
    return {
        "opens": len(opens),
        "viewers": len(first_open),
        "forwards": len(forwarded),
        "shares": len(link_creators),
        "share_opens": len(via_share),
        "prints": sum(1 for e in events if e.event == "print"),
        "first_open_at": opens[0].created_at if opens else None,
        "last_open_at": opens[-1].created_at if opens else None,
        "labels": labels,
        "first_via": {v: e.share_link_id for v, e in first_open.items()},
    }


# ---- Schemas -----------------------------------------------------------------------------------

class EstimateRow(BaseModel):
    """One SKU × region line (DESIGN.md §6.6). Fees are USD per unit; a range when fee_high is set.
    `units_per_year` turns the per-unit fee into the annual estimate."""
    sku: str = Field(min_length=1, max_length=200)
    material: str | None = Field(default=None, max_length=200)
    region: str = Field(min_length=1, max_length=60)
    fee_basis: str | None = Field(default=None, max_length=500)
    fee_low: float = Field(ge=0, le=1_000)
    fee_high: float | None = Field(default=None, ge=0, le=1_000)
    units_per_year: int | None = Field(default=None, ge=0, le=100_000_000_000)
    source_url: str | None = Field(default=None, max_length=1000)
    source_label: str | None = Field(default=None, max_length=200)
    basis_date: date | None = None

    @field_validator("source_url")
    @classmethod
    def _http_only(cls, v: str | None) -> str | None:
        if v and not re.match(r"^https?://", v):
            raise ValueError("source_url must be an http(s) link")
        return v or None

    @model_validator(mode="after")
    def _range_order(self) -> "EstimateRow":
        if self.fee_high is not None and self.fee_high < self.fee_low:
            raise ValueError("fee_high must be at least fee_low")
        return self


class EstimateIn(BaseModel):
    company_name: str = Field(min_length=1, max_length=200)
    regions: list[str] = Field(default_factory=list, max_length=60)
    summary: str | None = Field(default=None, max_length=600)
    method_note: str | None = Field(default=None, max_length=4000)
    as_of: date
    recipient_label: str | None = Field(default=None, max_length=200)
    rows: list[EstimateRow] = Field(min_length=1, max_length=MAX_ROWS)


class EstimatePublic(BaseModel):
    company_name: str
    regions: list[str]
    summary: str | None
    method_note: str | None
    as_of: date
    rows: list[dict]


class EventIn(BaseModel):
    event: str
    visitor_id: str
    via: str | None = None
    referrer: str | None = Field(default=None, max_length=2000)


class ShareIn(BaseModel):
    visitor_id: str


class ShareOut(BaseModel):
    url: str


# ---- Public routes -----------------------------------------------------------------------------

async def _active(db: AsyncSession, token: str) -> ExposureEstimate:
    tok = clean_token(token)
    est = None
    if tok:
        est = (await db.execute(
            select(ExposureEstimate).where(ExposureEstimate.token == tok,
                                           ExposureEstimate.status == "active"))).scalar_one_or_none()
    if not est:
        raise HTTPException(status_code=404, detail="Not found.")
    return est


@router.get("/estimates/{token}", response_model=EstimatePublic)
async def read_estimate(token: str, db: AsyncSession = Depends(get_db)) -> EstimatePublic:
    """PUBLIC read of an estimate. Never returns tracking data, the recipient label or the creator."""
    est = await _active(db, token)
    return EstimatePublic(company_name=est.company_name, regions=est.regions or [], summary=est.summary,
                          method_note=est.method_note, as_of=est.as_of, rows=est.rows or [])


@router.post("/estimates/{token}/events", status_code=204)
async def record_event(token: str, body: EventIn, db: AsyncSession = Depends(get_db)) -> Response:
    est = await _active(db, token)
    visitor = clean_visitor_id(body.visitor_id)
    if body.event not in EVENTS or not visitor:
        raise HTTPException(status_code=422, detail="Unknown event or visitor.")
    now = datetime.now(timezone.utc)

    recent = (await db.execute(
        select(func.count()).select_from(EstimateEvent).where(
            EstimateEvent.estimate_id == est.id, EstimateEvent.visitor_id == visitor,
            EstimateEvent.created_at > now - timedelta(hours=1)))).scalar_one()
    if recent >= MAX_EVENTS_PER_VISITOR_HOUR:
        return Response(status_code=204)
    if body.event == "open":
        dup = (await db.execute(
            select(EstimateEvent.id).where(
                EstimateEvent.estimate_id == est.id, EstimateEvent.visitor_id == visitor,
                EstimateEvent.event == "open", EstimateEvent.created_at > now - OPEN_DEDUPE).limit(1))).first()
        if dup:
            return Response(status_code=204)

    link_id = None
    via = clean_token(body.via)
    if via:
        link_id = (await db.execute(
            select(EstimateShareLink.id).where(EstimateShareLink.token == via,
                                               EstimateShareLink.estimate_id == est.id))).scalar_one_or_none()
    db.add(EstimateEvent(estimate_id=est.id, event=body.event, visitor_id=visitor,
                         share_link_id=link_id, referrer_host=referrer_host(body.referrer)))
    await db.commit()
    return Response(status_code=204)


@router.post("/estimates/{token}/share", response_model=ShareOut)
async def share_estimate(token: str, body: ShareIn, db: AsyncSession = Depends(get_db)) -> ShareOut:
    """Mint (or reuse) this viewer's share sub-link. One per viewer per estimate, so pressing Share
    twice doesn't count as two shares."""
    est = await _active(db, token)
    visitor = clean_visitor_id(body.visitor_id)
    if not visitor:
        raise HTTPException(status_code=422, detail="Unknown visitor.")
    link = (await db.execute(
        select(EstimateShareLink).where(EstimateShareLink.estimate_id == est.id,
                                        EstimateShareLink.created_by_visitor == visitor))).scalar_one_or_none()
    if not link:
        link = EstimateShareLink(estimate_id=est.id, token=secrets.token_urlsafe(12), created_by_visitor=visitor)
        db.add(link)
        await db.flush()
        db.add(EstimateEvent(estimate_id=est.id, event="share", visitor_id=visitor, share_link_id=link.id))
        await db.commit()
    return ShareOut(url=estimate_url(est.token, link.token))


# ---- Admin routes ------------------------------------------------------------------------------

class AdminEstimateOut(BaseModel):
    id: str
    url: str
    company_name: str
    recipient_label: str | None
    regions: list[str]
    as_of: date
    status: str
    created_at: datetime
    row_count: int
    stats: dict


class TimelineItem(BaseModel):
    at: datetime
    event: str
    viewer: str
    via: str | None
    referrer_host: str | None


class AdminEstimateDetail(AdminEstimateOut):
    summary: str | None
    method_note: str | None
    rows: list[dict]
    timeline: list[TimelineItem]


async def _events_for(db: AsyncSession, ids: list[uuid.UUID]):
    if not ids:
        return {}, {}
    evs = (await db.execute(select(EstimateEvent).where(EstimateEvent.estimate_id.in_(ids)))).scalars().all()
    links = (await db.execute(
        select(EstimateShareLink).where(EstimateShareLink.estimate_id.in_(ids)))).scalars().all()
    by_est: dict[uuid.UUID, list[EstimateEvent]] = {}
    for e in evs:
        by_est.setdefault(e.estimate_id, []).append(e)
    links_by: dict[uuid.UUID, dict[uuid.UUID, str | None]] = {}
    for link in links:
        links_by.setdefault(link.estimate_id, {})[link.id] = link.created_by_visitor
    return by_est, links_by


def _stats_public(s: dict) -> dict:
    return {k: v for k, v in s.items() if k not in ("labels", "first_via")}


def _out(est: ExposureEstimate, stats: dict) -> AdminEstimateOut:
    return AdminEstimateOut(
        id=str(est.id), url=estimate_url(est.token), company_name=est.company_name,
        recipient_label=est.recipient_label, regions=est.regions or [], as_of=est.as_of, status=est.status,
        created_at=est.created_at, row_count=len(est.rows or []), stats=_stats_public(stats))


@router.post("/admin/estimates", response_model=AdminEstimateOut)
async def create_estimate(body: EstimateIn, admin: AuthedUser = Depends(require_admin),
                          db: AsyncSession = Depends(get_db)) -> AdminEstimateOut:
    est = ExposureEstimate(
        token=secrets.token_urlsafe(16), company_name=body.company_name.strip(),
        regions=[r.strip() for r in body.regions if r.strip()][:60], summary=body.summary,
        method_note=body.method_note, as_of=body.as_of, recipient_label=body.recipient_label,
        rows=[r.model_dump(mode="json") for r in body.rows], created_by=admin.email)
    db.add(est)
    await db.commit()
    await db.refresh(est)
    log.info("estimate_created", estimate_id=str(est.id), rows=len(body.rows))
    return _out(est, summarize([], {}))


@router.get("/admin/estimates", response_model=list[AdminEstimateOut])
async def list_estimates(_: AuthedUser = Depends(require_admin),
                         db: AsyncSession = Depends(get_db)) -> list[AdminEstimateOut]:
    ests = (await db.execute(
        select(ExposureEstimate).order_by(ExposureEstimate.created_at.desc()).limit(200))).scalars().all()
    by_est, links_by = await _events_for(db, [e.id for e in ests])
    out = []
    for est in ests:
        evs = [Ev(e.event, e.visitor_id, e.share_link_id, e.created_at) for e in by_est.get(est.id, [])]
        out.append(_out(est, summarize(evs, links_by.get(est.id, {}))))
    return out


@router.get("/admin/estimates/{estimate_id}", response_model=AdminEstimateDetail)
async def estimate_detail(estimate_id: uuid.UUID, _: AuthedUser = Depends(require_admin),
                          db: AsyncSession = Depends(get_db)) -> AdminEstimateDetail:
    est = await db.get(ExposureEstimate, estimate_id)
    if not est:
        raise HTTPException(status_code=404, detail="Not found.")
    by_est, links_by = await _events_for(db, [est.id])
    raw = sorted(by_est.get(est.id, []), key=lambda e: e.created_at)
    links = links_by.get(est.id, {})
    stats = summarize([Ev(e.event, e.visitor_id, e.share_link_id, e.created_at) for e in raw], links)
    labels = stats["labels"]

    def via_label(link_id: uuid.UUID | None) -> str | None:
        if link_id is None:
            return None
        creator = links.get(link_id)
        return f"{labels.get(creator, 'a viewer')}'s share" if creator else "a share link"

    timeline = [TimelineItem(at=e.created_at, event=e.event, viewer=labels.get(e.visitor_id, "Viewer"),
                             via=via_label(e.share_link_id), referrer_host=e.referrer_host)
                for e in reversed(raw)]
    base = _out(est, stats)
    return AdminEstimateDetail(**base.model_dump(), summary=est.summary, method_note=est.method_note,
                               rows=est.rows or [], timeline=timeline)


@router.post("/admin/estimates/{estimate_id}/revoke", response_model=AdminEstimateOut)
async def revoke_estimate(estimate_id: uuid.UUID, _: AuthedUser = Depends(require_admin),
                          db: AsyncSession = Depends(get_db)) -> AdminEstimateOut:
    est = await db.get(ExposureEstimate, estimate_id)
    if not est:
        raise HTTPException(status_code=404, detail="Not found.")
    est.status = "revoked"
    est.revoked_at = datetime.now(timezone.utc)
    await db.commit()
    return _out(est, summarize([], {}))

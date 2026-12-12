"""The Pro Design Guide: design obligations from enacted law, filterable by packaging material,
packaging format and market.

The free teaser ships in the dashboard bundle (src/data/designGuideTeaser.ts). Members with the
design_guide capability (see app/api/auth.py PLAN_CAPS) get the live, filterable guide from
GET /design-guide/principles. It replaced the static HTML guide (app/static/design_guide.html),
retired 2026-11.

Rows come from bill_design_signal: live (not superseded, not rejected) and tagged packaging or both
by scripts/tag_design_signal_scope.py. Filtering is app/synthesis/design_filter.py.
"""
import json

from fastapi import APIRouter, Depends, Query
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.auth import CAP_DESIGN_GUIDE, AuthedUser, require_capability
from app.database import get_db
from app.synthesis.bill_levers import levers_for
from app.synthesis.design_costs import build_costs
from app.synthesis.design_filter import build_guide, jurisdiction_code
from app.synthesis.design_store import LIVE_SIGNAL_SQL

router = APIRouter(prefix="/design-guide", tags=["design-guide"])


def _csv(v: str | None) -> list[str]:
    return [x.strip() for x in (v or "").split(",") if x.strip()]


def _list(v) -> list:
    if isinstance(v, str):
        try:
            v = json.loads(v)
        except json.JSONDecodeError:
            return []
    return v or []


async def fetch_packaging_signals(db: AsyncSession) -> list[dict]:
    sql = text(f"""
        SELECT s.id, s.bill_id, s.lever, s.obligation_type, s.design_action, s.corrected_action,
               s.source_excerpt, s.threshold_value, s.threshold_unit, s.confidence,
               s.materials, s.forms, s.scope, s.review_status,
               b.region, b.state, b.bill_number, b.title AS bill_title, b.status AS law_status
        FROM bill_design_signal s JOIN bills b ON b.id = s.bill_id
        WHERE {LIVE_SIGNAL_SQL}
          AND s.domain IN ('packaging', 'both')
          AND b.ce_relevant = true
    """)
    rows = []
    for m in (await db.execute(sql)).mappings().all():
        r = dict(m)
        r["materials"] = _list(r["materials"])
        r["forms"] = _list(r["forms"])
        r["jurisdiction"] = jurisdiction_code(r.pop("region"), r.pop("state"))
        rows.append(r)
    return rows


@router.get("/bill-levers")
async def bill_levers(db: AsyncSession = Depends(get_db)):
    """Every ce-relevant law's design levers, read from its structured extraction (app/synthesis/
    bill_levers.py), as {bill_id: [lever, ...]}. Public: the dashboard counts the levers in a reader's
    scope from this, for any product category."""
    rows = (await db.execute(text(
        """select id, jsonb_build_object(
                  'eco_modulation', compliance_details->'eco_modulation',
                  'recycled_content', compliance_details->'recycled_content',
                  'labeling', compliance_details->'labeling',
                  'repairability', compliance_details->'repairability',
                  'remanufacturing', compliance_details->'remanufacturing',
                  'reuse_refill', compliance_details->'reuse_refill',
                  'bans_restrictions', compliance_details->'bans_restrictions') d
           from bills where ce_relevant and compliance_details is not null"""))).all()
    out = {}
    for bill_id, d in rows:
        levers = levers_for(d if isinstance(d, dict) else json.loads(d))
        if levers:
            out[str(bill_id)] = levers
    return {"levers": out}


@router.get("/principles")
async def principles(
    materials: str | None = Query(default=None, description="CSV of packaging materials, e.g. plastic,paper"),
    forms: str | None = Query(default=None, description="CSV of packaging formats, e.g. cup,bottle"),
    markets: str | None = Query(default=None, description="CSV of jurisdictions, e.g. US-CA,FR,EU"),
    law_status: str = Query(default="enacted", pattern="^(enacted|all)$"),
    reviewed_only: bool = False,
    _user: AuthedUser = Depends(require_capability(CAP_DESIGN_GUIDE)),
    db: AsyncSession = Depends(get_db),
):
    """Packaging design principles, each split into general obligations (apply to all packaging a
    law covers) and ones specific to the selected materials or formats. Members only."""
    rows = await fetch_packaging_signals(db)
    guide = build_guide(rows, materials=_csv(materials), forms=_csv(forms), markets=_csv(markets),
                        law_status=law_status, reviewed_only=reviewed_only)
    ids = guide_bill_ids(guide)
    guide["costs"] = build_costs(await fetch_laws(db, ids), _csv(markets), await fetch_cost_reviews(db, ids))
    return guide


async def fetch_cost_reviews(db: AsyncSession, bill_ids: list[int]) -> dict[tuple[int, str], dict]:
    if not bill_ids:
        return {}
    sql = text("""
        SELECT bill_id, field, review_status, corrected, extracted_hash, review_note, reviewed_by, reviewed_at
        FROM law_cost_review WHERE bill_id = ANY(:ids)
    """)
    out = {}
    for m in (await db.execute(sql, {"ids": bill_ids})).mappings().all():
        r = dict(m)
        if isinstance(r["corrected"], str):
            r["corrected"] = json.loads(r["corrected"])
        out[(r["bill_id"], r["field"])] = r
    return out


def guide_bill_ids(guide: dict) -> list[int]:
    return sorted({s["bill_id"] for lv in guide["levers"] for s in (*lv["general"], *lv["specific"])})


async def fetch_laws(db: AsyncSession, bill_ids: list[int]) -> list[dict]:
    """The laws a guide view cites, with their compliance_details (for the cost panel)."""
    if not bill_ids:
        return []
    sql = text("""
        SELECT id AS bill_id, bill_number, title AS bill_title, region, state, compliance_details
        FROM bills WHERE id = ANY(:ids)
    """)
    laws = []
    for m in (await db.execute(sql, {"ids": bill_ids})).mappings().all():
        r = dict(m)
        r["jurisdiction"] = jurisdiction_code(r.pop("region"), r.pop("state"))
        laws.append(r)
    return laws

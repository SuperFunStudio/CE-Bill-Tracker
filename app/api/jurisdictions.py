"""The jurisdiction tree, so API callers can discover codes instead of guessing them.

GET /jurisdictions lists the nodes (world -> bloc/country -> state -> municipality) with each node's
code, name, level, tier, parent and bill count. The codes are what GET /bills takes in `state=` (one
jurisdiction) and `under=` (a jurisdiction and everything beneath it). Read-only and public: the tree is
the same seed data as app/geo/jurisdictions.py, and the counts are refreshed by
scripts/backfill_jurisdictions.py.
"""
from fastapi import APIRouter, Depends, Query, Response
from sqlalchemy import func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import aliased

from app.database import get_db
from app.geo.jurisdictions import CITY_STATES, canonical_code, tier_of_level
from app.models import Jurisdiction
from app.schemas import JurisdictionNode

router = APIRouter(prefix="/jurisdictions", tags=["jurisdictions"])


@router.get("", response_model=list[JurisdictionNode])
async def list_jurisdictions(
    # world | bloc | country | state | municipality
    level: str | None = Query(default=None, pattern="^(world|bloc|country|state|municipality)$"),
    # A code: return that node and everything beneath it ("DE", "US-CA").
    under: str | None = None,
    # Case-insensitive match on the name, the code or any alias ("vienna", "Wien", "AT-9").
    q: str | None = None,
    # Leave out nodes with no law attached.
    has_bills: bool = False,
    # With level=municipality (or alone), also return cities ISO codes as states or countries.
    city_states: bool = False,
    response: Response = None,  # noqa: B008
    db: AsyncSession = Depends(get_db),
):
    if response is not None:
        response.headers["Cache-Control"] = "public, max-age=3600, stale-while-revalidate=3600"
    parent = aliased(Jurisdiction)
    stmt = select(Jurisdiction, parent.code.label("parent_code")).outerjoin(
        parent, Jurisdiction.parent_id == parent.id
    )
    if level:
        if city_states and level == "municipality":
            stmt = stmt.where(or_(Jurisdiction.level == level, Jurisdiction.code.in_(sorted(CITY_STATES))))
        else:
            stmt = stmt.where(Jurisdiction.level == level)
    elif city_states:
        stmt = stmt.where(or_(Jurisdiction.level == "municipality", Jurisdiction.code.in_(sorted(CITY_STATES))))
    if under:
        code = canonical_code(under.strip().upper()) or under.strip().upper()
        node_path = select(Jurisdiction.path).where(Jurisdiction.code == code).scalar_subquery()
        stmt = stmt.where(
            or_(Jurisdiction.path == node_path, Jurisdiction.path.like(func.concat(node_path, ".%")))
        )
    if q:
        needle = q.strip().lower()
        stmt = stmt.where(
            or_(
                func.lower(Jurisdiction.name).contains(needle),
                func.lower(Jurisdiction.code) == needle,
                func.array_to_string(Jurisdiction.aliases, " ").ilike(f"%{needle}%"),
            )
        )
    if has_bills:
        stmt = stmt.where(Jurisdiction.bill_count > 0)
    rows = (await db.execute(stmt.order_by(Jurisdiction.path))).all()
    return [
        JurisdictionNode(
            code=j.code,
            name=j.name,
            level=j.level,
            tier=tier_of_level(j.level),
            parent_code=parent_code,
            bill_count=j.bill_count,
            city_state=j.code in CITY_STATES,
        )
        for j, parent_code in rows
    ]

"""Producer fee bills: what a business pays, line by line, to place a product on a market.

Reads producer_charge (migration 057, loaded by scripts/load_producer_charges.py) and groups it with
build_receipt() (app/synthesis/producer_charges.py).

  GET /compliance/producer-charges/receipt?market=DE&category=packaging[&payers=producer,franchisor]
  GET /compliance/producer-charges/coverage

Open to everyone: the Producer Check runs for anonymous visitors, and every figure here is published by
the PRO, authority or law it cites.
"""
import re
from datetime import date
from decimal import Decimal

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.synthesis import producer_charges as pc

router = APIRouter(prefix="/compliance/producer-charges", tags=["compliance"])

_MARKET_RE = re.compile(r"^[A-Z]{2}(-[A-Z0-9]{1,14}){0,2}$")

# Fields a line carries to the client. Excerpts and internal review fields stay server-side.
_LINE_FIELDS = (
    "label", "line_type", "payer", "payee_name", "basis", "amount", "amount_min", "amount_max", "currency",
    "conditions", "product_scope", "status", "confidence", "origin", "source_label", "source_url", "bill_id",
    "effective_from", "effective_to", "program_year",
)
_SECTIONS = ("costs", "contingent", "pass_through", "upcoming", "paid_by_others", "other_parties")

# A market "adds up" when a business pays at least one current, priced line there, other than a deposit,
# a customer charge or a fine: the lines that make up what it costs to be on the market.
_PRICED_TYPES = ("pro_fee", "government_epr_fee", "product_tax", "registration_admin", "municipal_tax",
                 "shortfall_levy")


def base_market(jurisdiction: str) -> str:
    """The market a jurisdiction belongs to: a city rolls up to its country or US state."""
    parts = jurisdiction.split("-")
    return "-".join(parts[:2]) if parts[0] == "US" else parts[0]


def _json(v):
    if isinstance(v, Decimal):
        return float(v)
    if isinstance(v, date):
        return v.isoformat()
    return v


def to_line(row: dict) -> dict:
    line = {k: _json(row.get(k)) for k in _LINE_FIELDS}
    if row.get("where"):
        line["where"] = row["where"]
    if line["product_scope"] and len(line["product_scope"]) > 200:
        line["product_scope"] = line["product_scope"][:199] + "…"
    return line


def coverage(rows, as_of: date) -> dict:
    """Markets with at least one current, priced line a business pays, overall and per category.
    `verified` counts only markets backed by a curated tariff or a coded schedule."""
    business = pc.BUSINESS_PAYERS
    by_cat, verified = {}, set()
    for r in rows:
        if r["line_type"] not in _PRICED_TYPES or r["payer"] not in business:
            continue
        if r["amount"] is None and r["amount_max"] is None:
            continue
        if r["status"] not in ("in_force", "illustrative"):
            continue
        start, end = r.get("effective_from"), r.get("effective_to")
        if (start and start > as_of) or (end and end < as_of):
            continue
        m = base_market(r["jurisdiction"])
        if m == "EU":  # the bloc sets frames; producers pay in member states
            continue
        by_cat.setdefault(r["category"], set()).add(m)
        if r["origin"] != "law_extraction":
            verified.add(m)
    markets = set().union(*by_cat.values()) if by_cat else set()
    return {
        "markets": len(markets),
        "verified_markets": len(verified),
        "by_category": {k: sorted(v) for k, v in sorted(by_cat.items())},
        "verified": sorted(verified),
    }


@router.get("/receipt")
async def receipt(
    market: str = Query(..., description="Market code: 'DE', 'US-OR'. City lines are included."),
    category: str = Query("packaging"),
    payers: str | None = Query(None, description="Comma-separated payer roles the business plays."),
    include_proposed: bool = Query(False),
    db: AsyncSession = Depends(get_db),
):
    market = market.upper()
    if not _MARKET_RE.match(market):
        raise HTTPException(422, "market must look like 'DE' or 'US-OR'")
    if category not in pc.CATEGORIES:
        raise HTTPException(422, f"category must be one of {', '.join(pc.CATEGORIES)}")
    roles = None
    if payers:
        roles = {p.strip() for p in payers.split(",") if p.strip() in pc.PAYERS} or None

    res = await db.execute(
        text("""select * from producer_charge
                where category = :c and (jurisdiction = :m or jurisdiction like :prefix)"""),
        {"c": category, "m": market, "prefix": market + "-%"},
    )
    rows = [dict(r) for r in res.mappings()]
    as_of = date.today()
    rec = pc.build_receipt(rows, market, category, payers=roles, as_of=as_of, include_proposed=include_proposed)
    return {
        "market": market,
        "category": category,
        "as_of": as_of.isoformat(),
        "sections": {s: [to_line(r) for r in rec[s]] for s in _SECTIONS},
        "superseded_by_tariffs": rec["superseded_by_tariffs"],
    }


@router.get("/coverage")
async def charge_coverage(db: AsyncSession = Depends(get_db)):
    res = await db.execute(text(
        """select jurisdiction, category, line_type, payer, amount, amount_max, status, origin,
                  effective_from, effective_to
           from producer_charge"""))
    return coverage([dict(r) for r in res.mappings()], date.today())

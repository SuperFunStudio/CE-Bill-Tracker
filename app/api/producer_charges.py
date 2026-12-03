"""Producer fee bills: what a business pays, line by line, to place a product on a market.

Reads producer_charge (migration 057, loaded by scripts/load_producer_charges.py) and groups it with
build_receipt() (app/synthesis/producer_charges.py).

  GET /compliance/producer-charges/receipt?market=DE&category=packaging[&payers=producer,franchisor]
  GET /compliance/producer-charges/coverage
  GET /compliance/producer-charges/markets?region=US&category=packaging

A receipt also carries where the market's program stands (fee_program, migration 058: a stage, one
sentence and the date it was last checked), the EU frame for member states, and the laws and moving bills
behind it, so a bill with no priced line still says something true and dated.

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
    "effective_from", "effective_to", "program_year", "fee_class",
)
_PROGRAM_FIELDS = ("jurisdiction", "stage", "summary", "next_step", "next_date", "pro_name", "bill_id",
                   "source_label", "source_url", "checked_on", "confidence")
EU_MEMBERS = frozenset("AT BE BG CY CZ DE DK EE ES FI FR GR HR HU IE IT LT LU LV MT NL PL PT RO SE SI SK".split())
# A bill counts as moving when it had an action in this window.
PENDING_WINDOW_DAYS = 365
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


def to_program(row: dict | None, as_of: date) -> dict | None:
    """A fee_program row for the client, with `stale` once it is past its re-check window."""
    if not row:
        return None
    out = {k: _json(row.get(k)) for k in _PROGRAM_FIELDS}
    # Stale once past its window, or once its next dated step has arrived since the check; a check
    # that's merely due because a deadline is near isn't shown as stale to readers.
    due = pc.program_due(row, as_of)
    out["stale"] = due in ("window", "deadline_passed")
    return out


def _bill_scope(market: str) -> tuple[str, dict]:
    """SQL predicate and params selecting a market's bills: a US state's own bills, or every bill of a
    country (its provinces and regions included)."""
    parts = market.split("-")
    if parts[0] == "US" and len(parts) >= 2:
        return "b.region = 'US' and b.state = :st", {"st": parts[1]}
    return "b.region = :rg", {"rg": parts[0]}


async def law_context(db: AsyncSession, market: str, category: str, as_of: date) -> dict:
    """The enacted laws and the moving bills on this category in this market."""
    mats = list(pc.CATEGORY_MATERIALS.get(category, ()))
    if not mats:
        return {"enacted": 0, "pending": 0, "pending_bills": []}
    where, params = _bill_scope(market)
    params.update({"mats": mats, "pend": list(pc.PENDING_STATUSES),
                   "since": date.fromordinal(as_of.toordinal() - PENDING_WINDOW_DAYS)})
    base = f"""from bills b where b.ce_relevant and {where}
               and b.material_categories ?| cast(:mats as text[])"""
    enacted = (await db.execute(text(
        f"select count(*) {base} and b.status = 'enacted' and not coalesce(b.is_amending, false)"), params)).scalar()
    res = await db.execute(text(
        f"""select b.id, b.bill_number, b.title, b.status, coalesce(b.last_action_date, b.status_date) as last_action
            {base} and b.status = any(cast(:pend as text[]))
              and coalesce(b.last_action_date, b.status_date) >= :since
            order by coalesce(b.last_action_date, b.status_date) desc"""), params)
    pend = [{k: _json(v) for k, v in dict(r).items()} for r in res.mappings()]
    return {"enacted": enacted or 0, "pending": len(pend), "pending_bills": pend[:3]}


async def _programs(db: AsyncSession, keys: list[tuple[str, str]]) -> dict:
    if not keys:
        return {}
    res = await db.execute(text(
        """select * from fee_program where (jurisdiction, category) in
           (select * from unnest(cast(:j as text[]), cast(:c as text[])))"""),
        {"j": [k[0] for k in keys], "c": [k[1] for k in keys]})
    return {(r["jurisdiction"], r["category"]): dict(r) for r in res.mappings()}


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
    country = market.split("-")[0]
    progs = await _programs(db, [(market, category), ("EU", category)])
    return {
        "program": to_program(progs.get((market, category)), as_of),
        "frame": to_program(progs.get(("EU", category)), as_of) if country in EU_MEMBERS else None,
        "laws": await law_context(db, market, category, as_of),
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


@router.get("/markets")
async def program_markets(
    region: str = Query("US", pattern="^[A-Z]{2}$"),
    category: str = Query("packaging"),
    db: AsyncSession = Depends(get_db),
):
    """Every market under a region with a fee program past "none" or a priced line in this category:
    what the Producer Check lists when someone sells across the US without naming states."""
    if category not in pc.CATEGORIES:
        raise HTTPException(422, f"category must be one of {', '.join(pc.CATEGORIES)}")
    as_of = date.today()
    prefix = region + "-%"
    progs = (await db.execute(text(
        "select * from fee_program where category = :c and jurisdiction like :p and stage <> 'none'"),
        {"c": category, "p": prefix})).mappings().all()
    priced = (await db.execute(text(
        """select jurisdiction, count(*) n from producer_charge
           where category = :c and jurisdiction like :p and (amount is not null or amount_max is not null)
             and line_type = any(cast(:t as text[])) and payer = any(cast(:b as text[]))
             and status in ('in_force', 'illustrative', 'scheduled')
           group by 1"""),
        {"c": category, "p": prefix, "t": list(_PRICED_TYPES), "b": list(pc.BUSINESS_PAYERS)})).mappings().all()
    out: dict[str, dict] = {}
    for r in progs:
        m = base_market(r["jurisdiction"])
        out.setdefault(m, {"market": m, "program": None, "priced_lines": 0})
        if r["jurisdiction"] == m:
            out[m]["program"] = to_program(dict(r), as_of)
    for r in priced:
        m = base_market(r["jurisdiction"])
        out.setdefault(m, {"market": m, "program": None, "priced_lines": 0})
        out[m]["priced_lines"] += r["n"]
    order = {s: i for i, s in enumerate(pc.STAGES)}
    rows = sorted(out.values(), key=lambda x: (-order.get((x["program"] or {}).get("stage", "none"), 0),
                                               -x["priced_lines"], x["market"]))
    return {"region": region, "category": category, "markets": rows}

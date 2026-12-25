"""Match a cited law to a row we hold, so Related laws can link to its page.

A citation we can't match stays plain text (spec section 7). Matching is deliberately narrow: an exact
match on a normalised bill number in the same region, or an EU act's CELEX number built from its citation.
A wrong link is worse than no link, and a link only ever points at a law that has a page (ce_relevant).
"""
from __future__ import annotations

import re

from sqlalchemy import func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Bill

_EU_ACT = re.compile(
    r"\b(Regulation|Directive|Decision)\s*(?:\((?:EU|EC|EEC|Euratom)\)\s*)?(?:No\.?\s*)?(\d{2,4})/(\d{1,4})(?:/(EU|EC|EEC))?",
    re.I,
)
_EU_KIND = {"regulation": "R", "directive": "L", "decision": "D"}


def eu_celex(citation: str) -> str | None:
    """'Directive 94/62/EC' -> '31994L0062'; 'Regulation (EU) 2025/40' -> '32025R0040'."""
    m = _EU_ACT.search(citation or "")
    if not m:
        return None
    kind, a, b = _EU_KIND[m.group(1).lower()], m.group(2), m.group(3)
    # Before 2015 directives were cited year/number ("94/62/EC"); since 2015 every act is year/number too
    # ("2025/40"). Older regulations were number/year ("No 1013/2006").
    def is_year(x: str) -> bool:
        return (len(x) == 4 and 1950 <= int(x) <= 2100) or len(x) == 2

    if len(b) == 4 and is_year(b) and not (len(a) == 4 and is_year(a)):
        num, year = a, b  # "No 1013/2006"
    elif is_year(a):
        year, num = a, b  # "2025/40", "94/62/EC"
    else:
        return None
    if len(year) == 2:
        year = ("19" if int(year) > 50 else "20") + year
    return f"3{year}{kind}{int(num):04d}"


def norm_number(s: str | None) -> str:
    return re.sub(r"[^a-z0-9]", "", (s or "").lower())


async def resolve_relations(db: AsyncSession, relations: list[dict], *, region: str, self_id: int) -> list[dict]:
    """Adds target_law_id to each relation we can match. Never matches the law to itself."""
    out = []
    for rel in relations:
        cite = rel.get("target_citation") or ""
        target_id = None
        celex = eu_celex(cite)
        if celex:
            target_id = (await db.execute(
                select(Bill.id).where(Bill.celex_id == celex, Bill.id != self_id, Bill.ce_relevant.is_(True)).limit(1)
            )).scalar_one_or_none()
        if target_id is None:
            n = norm_number(cite)
            # Swedish citations often carry an "SFS"/"NFS" prefix in one place and not the other.
            bare = re.sub(r"^(sfs|nfs)", "", n)
            if len(n) >= 4:
                target_id = (await db.execute(
                    select(Bill.id).where(
                        Bill.region == region,
                        Bill.id != self_id,
                        Bill.ce_relevant.is_(True),
                        or_(
                            func.regexp_replace(func.lower(Bill.bill_number), "[^a-z0-9]", "", "g") == n,
                            func.regexp_replace(func.lower(Bill.bill_number), "[^a-z0-9]", "", "g") == bare,
                        ),
                    ).limit(1)
                )).scalar_one_or_none()
        if target_id is None:
            # Nordic and similar "year:number" citations ("förordningen (2021:1002)", "NFS 2025:2"): match a
            # bill number that carries the same year:number, in the same region.
            m = re.search(r"\b(\d{4}):(\d{1,5})\b", cite)
            if m:
                target_id = (await db.execute(
                    select(Bill.id).where(
                        Bill.region == region, Bill.id != self_id, Bill.ce_relevant.is_(True),
                        Bill.bill_number.op("~")(rf"(^|[^0-9]){m.group(1)}:{m.group(2)}([^0-9]|$)"),
                    ).limit(1)
                )).scalar_one_or_none()
        target = await db.get(Bill, target_id) if target_id else None
        # Number and title ride along so the page can build the target's canonical URL (billHref).
        out.append({**rel, "target_law_id": target_id,
                    "target_number": target.bill_number if target else None,
                    "target_title": target.title if target else None})
    return out

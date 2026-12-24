"""bills.short_title: the name people use for a law (migration 064).

Official titles rarely carry it. The EU's "Proposal for a REGULATION … on the circular economy" is the
"Circular Economy Act"; a US bill titled "Requires paint producers to implement…" is the "Architectural
Paint Stewardship Act". Search for the name found nothing, so the name is stored, shown above the
official title, and searched.

Rules by region:
- EU: app.ingestion.eurlex.eu_short_title (curated names, a name in the title, a proposal's cover label).
- US: the bill's own "This Act may be cited as the X Act" line (cited_short_title).
- Elsewhere: none yet. A read-only prod test (2026-12-23) found foreign titles already short and
  scanned texts garbling the cited name ("Pr oducer"); nicknames such as AGEC need a curated list.

fill_short_titles() sweeps rows that have text but no name. It runs after the daily text refresh and
from scripts/backfill_short_titles.py. It never overwrites a name already set.
"""
from __future__ import annotations

import re

import structlog

log = structlog.get_logger()

_CITE_RE = re.compile(
    r"(?:may be cited as|shall be known (?:and (?:may be )?cited )?as|shall be cited as|may be referred to as)"
    r"\s*(?:the\s+)?(?P<rest>.{4,220})",
    re.I | re.S,
)
_KIND = r"(?:Act|Law|Program|Programme|Code|Regulations?|Order|Rules)(?:,? (?:of )?(?:19|20)\d{2})?"
# Greedy: the name runs to the LAST kind word, so "X Act 2024 (Commencement No. 3) Regulations" isn't
# cut at "Act 2024".
_TAIL_RE = re.compile(r"^(?P<name>.*\b" + _KIND + r")", re.S)
_NAMED_IN_TITLE_RE = re.compile(r"[\"“”]?([A-Z][\w'(),. -]{3,100}?\b(?:Act|Law|Program))\b")


def _clean_pdf(s: str) -> str:
    """Drop PDF line numbers that land inside words and between them ("Re-4 pair" -> "Repair")."""
    s = re.sub(r"(\w)-\s*\d{1,3}\s+(\w)", r"\1\2", s)
    s = re.sub(r"(?<=[\w,])\s+\d{1,3}\s+(?=[A-Za-z])", " ", s)
    return re.sub(r"\s+", " ", s)


def _norm(x: str | None) -> str:
    return re.sub(r"[^a-z0-9]+", " ", (x or "").lower()).strip()


def cited_short_title(text: str | None, title: str | None = None) -> str | None:
    """The name a bill gives itself ("may be cited as the Digital Fair Repair Act"), or None.

    Refused, because each misled in the prod test:
    - a name the official title already contains (adds nothing; for a UK commencement order it is the
      parent act's name, not the order's);
    - a repeal bill (it would wear the name of the law it repeals);
    - a name different from one the title itself gives, unless the bill amends (the first "cited as"
      was a cross-reference: Ohio SB-73, the Digital Fair Repair Act, cites the CROWN Act).
    """
    if not text:
        return None
    m = _CITE_RE.search(text[:60000])
    if not m:
        return None
    rest = re.sub(r"^[^A-Za-z0-9]+", "", _clean_pdf(m.group("rest")))  # leading quotes / mojibake
    rest = re.split(r"[\"“”]|\.(?:\s|$)|;|\bshall\b|\bmeans\b", rest)[0]
    e = _TAIL_RE.match(rest)
    if not e:
        return None
    name = e.group("name").strip(" ,")
    if not (6 <= len(name) <= 120) or not name[0].isupper() or re.search(r"[�\x00-\x1f]", name):
        return None
    t = _norm(title)
    if _norm(name) in t:
        return None
    if re.match(r"\s*(an act )?to repeal\b", t):
        return None
    other = [n for n in _NAMED_IN_TITLE_RE.findall(title or "") if _norm(n) != _norm(name)]
    if other and not re.search(r"\bamend", t):
        return None
    return name


def short_title_for(region: str | None, celex: str | None, title: str | None, text: str | None) -> str | None:
    """The short name for one row under its region's rule, or None."""
    if region == "EU":
        from app.ingestion.eurlex import eu_short_title

        return eu_short_title(celex, title, text if celex and "PC" in celex else None)
    if region == "US":
        return cited_short_title(text, title)
    return None


async def fill_short_titles(*, apply: bool = True, regions: tuple[str, ...] = ("EU", "US"),
                            limit: int | None = None,
                            text_since_hours: int | None = None) -> list[tuple[int, str, str]]:
    """Name rows in `regions` that have no short_title yet. Returns [(bill_id, number, name)].

    EU rows are tried with or without text (curated names need none); US rows need stored text.
    With apply=False nothing is written. text_since_hours limits the sweep to text fetched that
    recently (the daily job), so rows that never yield a name aren't re-read every day.
    """
    import datetime

    from sqlalchemy import func
    from sqlalchemy import select

    from app.database import AsyncSessionLocal
    from app.models import Bill, BillText

    named: list[tuple[int, str, str]] = []
    async with AsyncSessionLocal() as db:
        q = (
            select(Bill, func.left(BillText.text, 60000))  # the cover and "cited as" line sit early
            .outerjoin(BillText, BillText.bill_id == Bill.id)
            .where(Bill.short_title.is_(None), Bill.region.in_(regions))
            .where((Bill.region == "EU") | BillText.text.isnot(None))
            .order_by(Bill.id)
        )
        if text_since_hours:
            cutoff = datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(hours=text_since_hours)
            q = q.where(BillText.fetched_at >= cutoff)
        if limit:
            q = q.limit(limit)
        for bill, text in (await db.execute(q)).all():
            try:
                name = short_title_for(bill.region, bill.celex_id, bill.title, text)
            except Exception as e:  # noqa: BLE001 — one odd text must not stop the sweep
                log.warning("short_title_failed", bill_id=bill.id, error=str(e))
                continue
            if not name:
                continue
            named.append((bill.id, bill.bill_number or bill.celex_id or "", name))
            if apply:
                bill.short_title = name
        if apply:
            await db.commit()
    log.info("short_titles_filled", named=len(named), applied=apply)
    return named

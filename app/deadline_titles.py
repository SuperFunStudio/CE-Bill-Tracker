"""Display titles, who-it-binds tags and de-duplication for compliance deadlines, applied at read time.

The Deadlines page lists each entry as "{Place}: {action}", e.g.
"Wales: ban on supplying single-use plastic wet wipes takes effect", using the law's common name,
never its legal code (the code stays in the secondary line, which the client builds from
bill_number). Each entry also carries who it binds: "Producers" or "Government", e.g.
"EU: Commission review of the WEEE Directive due" -> Government.

Nothing here writes to the database. Stored descriptions keep whatever the extractor wrote; these
helpers only shape the API response (app/api/bills.py `_merge_deadlines`). New extractions carry
`binds` and a place-free action phrase directly (sonnet_extractor.py `deadlines[]`).
"""
from __future__ import annotations

import re
from typing import Iterable, Literal, Protocol

from app.classification.haiku_classifier import REGION_LABELS
from app.jurisdictions import EU_MEMBERS, US_STATES

Binds = Literal["Producers", "Government"]

# Regions shown by their short form, as the copy guide does ("EU: …", "UK: …").
_SHORT_PLACE = {"EU": "EU", "UK": "UK", "GB": "UK", "US": "United States"}

# UK devolved nations, read from the instrument's own title ("… (Wales) Regulations 2025").
_UK_NATIONS = ("Northern Ireland", "Scotland", "Wales", "England")

_GENERIC_TAIL_RE = re.compile(
    r"^(?P<who>.*?)\s*(?P<verb>takes effect|take effect|compliance date|effective date|"
    r"enters into force|comes into force|in force)\.?$",
    re.IGNORECASE,
)
_GENERIC_SUBJECTS = {"", "bill", "the bill", "law", "the law", "act", "the act", "measure", "the measure",
                     "regulation", "the regulation"}

# Who-it-binds signals. A government actor as the subject wins; then any regulated party; then a
# government action; otherwise a deadline on a compliance calendar binds producers.
_GOV_SUBJECT_RE = re.compile(
    r"^(?:the\s+)?(?:european\s+)?(?:commission|member states?|secretary|department|agency|ministry|"
    r"minister|government|legislature|governor|state(?:\s+agency)?|board|council|regulator|authority|"
    r"epa|calrecycle|director|administrator|parliament|congress|federal government|local authorit(?:y|ies)|"
    r"municipalit(?:y|ies)|counties|county)\b",
    re.IGNORECASE,
)
_REGULATED_RE = re.compile(
    r"\b(?:producers?|manufacturers?|brand[- ]owners?|importers?|distributors?|retailers?|sellers?|"
    r"PROs?|producer responsibility organi[sz]ations?|stewardship organi[sz]ations?|businesses|"
    r"operators?|obligated|registrants?|suppliers?|restaurants?|food[- ]service)\b",
    re.IGNORECASE,
)
_GOV_ACTION_RE = re.compile(
    r"\b(?:review of|evaluation of|report to (?:the )?(?:legislature|parliament|council|congress|commission)|"
    r"adopt(?:s|ion of)? (?:rules|regulations|implementing acts|delegated acts|standards)|rulemaking|"
    r"implementing acts?|delegated acts?|transpos(?:e|ition))\b",
    re.IGNORECASE,
)


class _DeadlineLike(Protocol):
    bill_id: int | None
    deadline_date: object
    description: str | None


def place_name(region: str | None, state: str | None, bill_title: str | None = None) -> str:
    """Human place for a (region, state) pair: a US state name, "EU", an EU member's name, a
    country name, or a UK nation read from the instrument's title. Falls back to the raw code."""
    rg = (region or "US").upper()
    st = (state or "").upper()
    if rg == "US":
        if st in ("", "US"):
            return _SHORT_PLACE["US"]
        return US_STATES.get(st, st)
    if rg in ("UK", "GB"):
        title = bill_title or ""
        for nation in _UK_NATIONS:
            if re.search(rf"\b{nation}\b", title):
                return nation
        return _SHORT_PLACE["UK"]
    if rg == "EU":
        if st in ("", "EU"):
            return _SHORT_PLACE["EU"]
        return EU_MEMBERS.get(st, REGION_LABELS.get(st, st))
    return REGION_LABELS.get(rg, rg)


def short_law_name(bill_title: str | None, bill_number: str | None, max_len: int = 100) -> str:
    """The law's common name for a title line: its title in sentence case when stored all caps,
    trimmed of the EU's "of the European Parliament and of the Council …" tail and cut at a word
    boundary. Falls back to the bill number, then "The law"."""
    t = re.sub(r"\s+", " ", (bill_title or "")).strip().rstrip(".")
    if not t:
        return (bill_number or "").strip() or "The law"
    if t.isupper():
        t = t[0] + t[1:].lower()
    t = re.split(r",?\s+of the European Parliament and of the Council\b", t, maxsplit=1)[0]
    if len(t) > max_len:
        cut = t[:max_len].rsplit(" ", 1)[0].rstrip(",;:-–— ")
        t = f"{cut}…"
    return t


def _norm_code(s: str | None) -> str:
    return re.sub(r"[\s\-_.]", "", (s or "").lower())


def is_generic_description(desc: str | None, bill_number: str | None, bill_title: str | None = None) -> bool:
    """True when a description only restates the law's code or name plus "takes effect" /
    "compliance date" (what the backfill scripts and the merge write when the extractor gave no
    action), or is empty. A specific entry on the same date for the same law supersedes it."""
    d = (desc or "").strip()
    if not d:
        return True
    m = _GENERIC_TAIL_RE.match(d)
    if not m:
        return False
    who = m.group("who").strip().rstrip(":").strip()
    if who.lower() in _GENERIC_SUBJECTS:
        return True
    if bill_number and _norm_code(who) == _norm_code(bill_number):
        return True
    return bool(bill_title) and who.lower() == short_law_name(bill_title, bill_number).lower()


def deadline_action(desc: str | None, deadline_type: str | None, bill_number: str | None,
                    bill_title: str | None, place: str = "") -> str:
    """The action half of the title, with the law's common name in place of its code."""
    d = re.sub(r"\s+", " ", (desc or "")).strip().rstrip(".")
    name = short_law_name(bill_title, bill_number)
    if is_generic_description(d, bill_number, bill_title):
        m = _GENERIC_TAIL_RE.match(d) if d else None
        verb = (m.group("verb").lower() if m else "") or ""
        if verb in ("takes effect", "take effect", "effective date", "enters into force", "comes into force", "in force"):
            return f"{name} takes effect"
        kind = (deadline_type or "compliance").replace("_", " ")
        if kind in ("effective", "effective date"):
            return f"{name} takes effect"
        return f"{kind} deadline under {name}"
    # Drop a leading "Place:" the extractor may have written, so the title never doubles it.
    if place and d.lower().startswith(place.lower() + ":"):
        d = d[len(place) + 1 :].strip()
    return d


def deadline_title(*, region: str | None, state: str | None, description: str | None,
                   deadline_type: str | None, bill_number: str | None, bill_title: str | None) -> str:
    """'{Place}: {action}', e.g. 'Wales: ban on supplying single-use plastic wet wipes takes effect'."""
    place = place_name(region, state, bill_title)
    action = deadline_action(description, deadline_type, bill_number, bill_title, place)
    return f"{place}: {action}" if place else action


def deadline_binds(*, description: str | None, deadline_type: str | None = None,
                   who_affected: str | None = None, declared: str | None = None) -> Binds | None:
    """Who the deadline binds. An extractor-declared value wins ("producers" / "government"); then
    who_affected; then the description's wording. None when there is nothing to read."""
    if declared:
        v = declared.strip().lower()
        if v.startswith("gov"):
            return "Government"
        if v.startswith("prod"):
            return "Producers"
    for text in (who_affected, description):
        t = (text or "").strip()
        if not t:
            continue
        if _GOV_SUBJECT_RE.search(t):
            return "Government"
        if _REGULATED_RE.search(t):
            return "Producers"
        if _GOV_ACTION_RE.search(t):
            return "Government"
    if (description or "").strip() or deadline_type in ("registration", "reporting", "fee_payment"):
        return "Producers"
    return None


def _norm_desc(desc: str | None) -> str:
    return re.sub(r"[^a-z0-9]+", " ", (desc or "").lower()).strip()


def dedupe_same_instrument(rows: Iterable[_DeadlineLike], *, generic: dict[int, bool]) -> list:
    """Drop entries that repeat another entry for the same law on the same date: a generic
    "<code> takes effect" when a specific entry shares its law and date (or when another generic
    entry already stands for it), and exact repeats of the same description. Order is kept, so
    earlier (curated) rows win. `generic` maps id(row) -> bool, computed by the caller before any
    description rewrite. Rows with no bill are never merged."""
    rows = list(rows)
    has_specific: set[tuple] = set()
    for r in rows:
        if r.bill_id is not None and not generic.get(id(r), False):
            has_specific.add((r.bill_id, r.deadline_date))
    out, seen_desc, seen_generic = [], set(), set()
    for r in rows:
        if r.bill_id is None:
            out.append(r)
            continue
        key = (r.bill_id, r.deadline_date)
        if generic.get(id(r), False):
            if key in has_specific or key in seen_generic:
                continue
            seen_generic.add(key)
        dkey = (key, _norm_desc(r.description))
        if dkey in seen_desc:
            continue
        seen_desc.add(dkey)
        out.append(r)
    return out

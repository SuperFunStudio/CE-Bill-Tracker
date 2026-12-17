"""Law-number identifiers pulled from titles and citations, for matching the same law across sources.

A deep dive cites "Ley 21.847" or "DS 30/2024 MMA"; an adapter labels the same act "Ley 21.847 (2026) amending
Ley 21.368: ..." or "Decreto 30/2024 MMA: ...". Titles differ too much for word overlap, but the number is
shared. Used by sync_foreign (an adapter law adopts the dive's hand-added row instead of duplicating it) and
by scripts/deep_dive_adapter_backlog.py (which cited laws production now holds).

Only numbers that identify an act count: a dotted, slashed or dashed number ("21.847", "30/2024",
"2019/904", "IX-517", "P.75/MENLHK/...") or a number of 3+ digits right after an act word ("Decree 1041",
"Act No. 673"). A bare year never counts.
"""
from __future__ import annotations

import re

_SEP_NUM = re.compile(r"(?<![\w.])(?:[IVXLC]{1,6}-)?\d{1,5}(?:[./-]\d{1,5})+(?![\w])", re.I)
_DATE = re.compile(r"^\d{1,2}[./-]\d{1,2}[./-](?:19|20)\d{2}$|^(?:19|20)\d{2}[./-]\d{1,2}[./-]\d{1,2}$")
_ROMAN_NUM = re.compile(r"(?<![\w.])[IVXLC]{1,6}-\d{2,5}(?![\w])")
_ACT_NUM = re.compile(
    r"\b(?:law|ley|lei|loi|legge|gesetz|act|decree|decreto|d[ée]cret|decreto-lei|ds|dl|resolution|resoluci[oó]n|"
    r"ordinance|order|regulation|reglamento|regulamento|no|n[ºo°]|nr|num(?:ber|ero)?)\.?\s*(?:no\.?\s*|n[ºo°]\.?\s*)?"
    r"(\d{3,6})\b(?![./-]\d)",  # not the head of "009-2019": that is matched whole above
    re.I,
)


# Acts named by date ("Loi du 21 mars 2012", "Law of 21 March 2012", "Gesetz vom 5. Juli 2017"): the date
# is the identifier. Month names in the languages the corpus cites most.
_MONTHS = {
    1: "january janvier januar januari enero janeiro gennaio jan", 2: "february fevrier février februar februari febrero fevereiro febbraio feb",
    3: "march mars märz maerz maart marzo março mar", 4: "april avril abril aprile apr",
    5: "may mai mei mayo maio maggio", 6: "june juin juni junio junho giugno jun",
    7: "july juillet juli julio julho luglio jul", 8: "august aout août augustus agosto aug",
    9: "september septembre settembre septiembre setembro sep sept",
    10: "october octobre oktober octubre outubro ottobre oct okt",
    11: "november novembre noviembre novembro nov", 12: "december decembre décembre dezember diciembre dezembro dicembre dec dez",
}
_MONTH_OF = {w: m for m, ws in _MONTHS.items() for w in ws.split()}
_DATE_ACT = re.compile(
    r"\b(?:loi|law|act|gesetz|wet|decreet|décret|decret|decree|arrêté|arrete|besluit|verordnung|ordonnance|"
    r"règlement|reglement|regulation|ordinance|royal decree|koninklijk besluit|bvr|decreto|ley|lei|legge)\b"
    r"[^.;()\d]{0,40}?\b(?:du|of|vom|van|de|del|di|dated)?\s*(\d{1,2})(?:er|st|nd|rd|th|\.)?\s+"
    r"([a-zäéû]{3,10})\.?\s+((?:19|20)\d{2})\b",
    re.I,
)


# German-style statute abbreviations ("VerpackDG", "KrWG", "EAG-BehandV", "EWKFondsV"): mixed case with 2+
# capitals, ending in G (Gesetz), V or VO (Verordnung). Cited far more often than the full title.
_ABBR = re.compile(r"(?<![\w-])(?=[A-Za-z-]*[a-z])(?=(?:[a-z-]*[A-Z]){2})[A-Z][A-Za-z-]{1,14}(?:G|V|VO)(?![\w-])")


# Gazette numbering: India's "G.S.R. 571(E)" / "S.O. 1234(E)", and "No. 65 of 2018" / "Act No 31 of 2021"
# (same id as "65/2018").
_GAZ = re.compile(r"\b(G\.?\s?S\.?\s?R|S\.?\s?O)\.?\s*(\d{1,5})\s*\(E\)", re.I)
_GO = re.compile(r"\bG\.?\s?O\.?\s*\(\s*(?:Ms|Rt|D|P)\s*\)\.?\s*(?:No\.?)?\s*(\d{1,5})", re.I)  # Indian state orders
_NO_OF = re.compile(r"\b(?:no\.?|n[ºo°]\.?|number)\s*(\d{1,5})\s+of\s+((?:19|20)\d{2})\b", re.I)
# A FAOLEX record, however it is written: a PDF URL (".../docs/pdf/zam228997.pdf"), a LEX-FAOC id, or our
# foreign_id ("ZM:faolex:228997").
_FAOLEX = re.compile(r"(?:faolex\.fao\.org/docs/pdf/[a-z]{2,4}|LEX-FAOC|:faolex:)(\d{4,7})\b", re.I)


def source_identifiers(text: str) -> set[str]:
    """Record ids from a source URL or foreign_id (FAOLEX for now): a second way to match a cited law."""
    return {f"FAOLEX:{m.group(1)}" for m in _FAOLEX.finditer(text or "")}


def _norm(tok: str) -> str:
    if tok.startswith(("A:", "GSR:", "SO:", "GO:")) or (tok.startswith("D") and tok.count("-") == 2):  # abbreviation / gazette / date id
        return tok
    parts = re.split(r"[./-]", tok.upper())
    return "/".join(p.lstrip("0") or "0" if p.isdigit() else p for p in parts)


def law_identifiers(text: str) -> list[str]:
    """Identifiers in order of appearance, normalized ("21.847" -> "21/847", "IX-517" -> "IX/517")."""
    if not text:
        return []
    found: list[tuple[int, str]] = []
    for rx in (_SEP_NUM, _ROMAN_NUM):
        found += [(m.start(), m.group(0)) for m in rx.finditer(text) if not _DATE.match(m.group(0))]
    found += [(m.start(), "A:" + m.group(0).lower()) for m in _ABBR.finditer(text)]
    found += [(m.start(), ("GSR:" if m.group(1).upper().startswith("G") else "SO:") + m.group(2)) for m in _GAZ.finditer(text)]
    found += [(m.start(1), f"{m.group(1)}/{m.group(2)}") for m in _NO_OF.finditer(text)]
    found += [(m.start(), f"GO:{m.group(1)}") for m in _GO.finditer(text)]
    for m in _DATE_ACT.finditer(text):
        month = _MONTH_OF.get(m.group(2).lower())
        if month:
            found.append((m.start(1), f"D{m.group(3)}-{month:02d}-{int(m.group(1)):02d}"))
    for m in _ACT_NUM.finditer(text):
        n = m.group(1)
        if not (len(n) == 4 and n[:2] in ("19", "20")):  # "Law 2024" is a year, not a number
            found.append((m.start(1), n))
    out: list[str] = []
    for _, tok in sorted(found):
        k = _norm(tok)
        if k not in out:
            out.append(k)
    return out


def own_identifiers(title: str, *own_numbers: str) -> set[str]:
    """A stored row's OWN numbers: the first in its title, plus every number in its bill number / source id.
    Not later title numbers: "Law XIV-2951 amending Packaging Law IX-517" is not Law IX-517."""
    out = set(law_identifiers(title)[:1])
    for n in own_numbers:
        out |= set(law_identifiers(n or ""))
    return out


def primary_identifier(text: str) -> str | None:
    """The first identifier: the act's own number, before any it amends or implements."""
    ids = law_identifiers(text)
    return ids[0] if ids else None

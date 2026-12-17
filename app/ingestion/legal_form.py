"""What kind of legal document a bill row is: bills.legal_form (migration 062).

statute      an act of a legislature: Act, Law, Loi, Gesetz, Ley, Lei, Code; a US state or federal bill
regulation   made under a statute: regulation, rules, ordinance (national), decree, order, notice, S.R.O.
ordinance    a city's own law (any row in the city tier)
directive    an EU directive
decision     an EU decision
policy       an official policy with no binding text of its own: a plan, strategy, roadmap, programme,
             guidelines, State Council opinions; or a notice set as policy by hand (deep-dive rows)
court_order  a court judgment or order

instrument_type says what a law does (a ban, EPR, a fee); this says what the document is. Rows of form
"policy" are labelled on the site and left out of "laws in force". The rule for titles: the document-type
word that comes FIRST wins, so "Decree 30/2024: regulation of Law 21.368" is a regulation and "Law 12.305
— National Solid Waste Policy" a statute. A title with no such word stays NULL (unknown), not a guess.
"""
from __future__ import annotations

import re

from app.geo.jurisdictions import tier_of

FORMS = ("statute", "regulation", "ordinance", "directive", "decision", "policy", "court_order")

# Not "judgment" alone: Japan's ministerial ordinances set "Criteria for Judgment" by manufacturers.
_COURT = re.compile(r"\b(High Court|Supreme Court|Court of Appeal|Court of Justice|suo motu|W\.P\.\s*\(C\))")
# Sources whose every row is one form, whatever its (often English summary) title says.
_SOURCE_FORM = {"camara": "statute", "senado": "statute",       # bills before Brazil's Congress
                "legifrance-code": "statute"}                    # articles of a French code
# (form, pattern) — every pattern is searched and the earliest match in the title decides. Case-sensitive:
# titles capitalise the document word, and prose ("in order to", "the plan") must not decide the form.
_WORDS: list[tuple[str, re.Pattern]] = [
    ("statute", re.compile(
        r"\b(Act|Acts|Law|Laws|Loi|Gesetz\w*|\w+gesetz|Code|Codice|Código|Ley|Lei|Legge|Wet|Lag|Lov|"
        r"zákon\w*|seadus\w*|likums|Ustawa|Decree-Law|Legislative Decree|Bill|Statute|Federal Act|"
        r"Cooperation Agreement|"
        r"Testo Unico|Leggi)\b"
        r"|\w+lag(?= \(\d{4}:\d+\))")),  # Swedish SFS titles: "Plan- och bygglag (2010:900)"
    ("regulation", re.compile(
        r"\b(Regulations?|Rules|Ordinance|Ordinances|Verordnung\w*|\w+verordnung|Decree|Décret|Decreto|"
        r"Arrêté|Order|Orders|Besluit|Regeling|Reglamento|Regulamento|Rozporządzenie|Förordning|forskrift|"
        r"Notification|Notice|S\.?R\.?O\.?|G\.S\.R\.|S\.O\.\s*\d|Resolution|Resolución|Measures for|Standards for|"
        r"Enforcement Decree|Enforcement Rule|Executive Order|Ministerial Agreement|Uredba|Instruction|"
        r"Circular(?=\s+(?:No\b|Nr\b|Letter\b|\(|\d+/))|Pergub|Governor Regulation|Legal Notice|Gazette Notice|Statutory Instrument|"
        r"GB \d{4,5}|Technical Regulation|Royal Decree|Government Decree|Provisions|"
        r"Procedures and Principles|besluit|NAE-[A-Z]+|NOM-\d+|By-law|Bylaw|O\. Reg|G\.O|Arrete|"
        r"Measure|Declaration|föreskrift\w*|Kungörelse|\w*förordning\w*|Ordenanza|Ordonnance|"
        r"Ausführungsvorschrift|Verwaltungsvorschrift)\b"
        # South Australia's Environment Protection Policies are binding instruments made under the
        # Environment Protection Act 1993 (s 28), not policy statements.
        r"|\bEnvironment Protection \([^)]*\) Policy\b")),
    ("policy", re.compile(
        r"\b(Plan(?!-)|Plans|Strategy|Strategie|Stratégie|Estrategia|Roadmap|Programme|Program|Action Plan|"
        r"Guiding Opinions|Opinions|Guidelines|Guidance|White Paper|Framework Programme|Vision|Visie|Policy Note|"
        r"Beleidsnota|Implementation Agenda|Uitvoeringsagenda|Route Map)\b")),
]
_TRAILING_INSTRUMENT = re.compile(r"\b(Regulations|Regulation|Order|Rules|Scheme)( \(\w+\))? \d{4}\s*$")
# Chinese titles end in the document word, with no word boundaries: 条例/规定/办法 are regulations, a
# title ending in 法 a statute (中华人民共和国固体废物污染环境防治法).
_CJK = [("regulation", re.compile(r"(条例|规定|办法|细则|决定)")), ("statute", re.compile(r"法$"))]
_EU_DIRECTIVE = re.compile(r"\bDirective\b", re.I)
_EU_DECISION = re.compile(r"\bDecision\b", re.I)
_EU_REGULATION = re.compile(r"\bRegulation\b", re.I)


def _celex_form(celex: str | None) -> str | None:
    """Sector-3 CELEX ('32019L0904') carries the act type: L directive, R regulation, D decision."""
    m = re.match(r"^3\d{4}([LRD])", celex or "")
    return {"L": "directive", "R": "regulation", "D": "decision"}.get(m.group(1)) if m else None


def legal_form_of(*, region: str | None, state: str | None, title: str | None, celex_id: str | None = None,
                  openstates_id: str | None = None, legiscan_bill_id: int | None = None,
                  foreign_id: str | None = None) -> str | None:
    """The legal form of one bill row, or None when the evidence doesn't say."""
    t = (title or "").strip()
    if tier_of(region, state) == "city":
        # A city's own strategy or plan (Paris PLPDMA, Sydney waste strategy) is policy; anything else a
        # city adopts is an ordinance (by-law, Satzung, ordenanza, decree), whatever its title calls it.
        policy = _WORDS[2][1].search(t) and not any(p.search(t) for _f, p in _WORDS[:2])
        return "policy" if policy else "ordinance"
    if (region or "").upper() == "EU":
        form = _celex_form(celex_id)
        if form:
            return form
        # A Commission proposal (CELEX 5…PC…) or an act without a sector-3 CELEX: name the act type it is.
        hits = [(m.start(), f) for f, p in (("directive", _EU_DIRECTIVE), ("regulation", _EU_REGULATION),
                                            ("decision", _EU_DECISION)) for m in [p.search(t)] if m]
        return min(hits)[1] if hits else None
    src = (foreign_id or "").split(":")[1] if (foreign_id or "").count(":") >= 2 else ""
    if src in _SOURCE_FORM:
        return _SOURCE_FORM[src]
    if (region or "").upper() == "US" and not foreign_id:
        # US rows are bills before a state legislature or Congress (OpenStates, LegiScan).
        if openstates_id or legiscan_bill_id:
            return "statute"
    # A title that ENDS in an instrument word and year names the instrument itself, whatever Act it cites
    # first: "The Circular Economy (Scotland) Act 2024 (Commencement No. 3) Regulations 2026".
    if _TRAILING_INSTRUMENT.search(t):
        return "regulation"
    # Earliest statute/regulation word decides; "policy" only when the title has neither (a "Stewardship
    # Program Regulation" is a regulation). A title in capitals ("DRAFT LAW AMENDING ...") gets a second,
    # case-blind pass when the first finds nothing.
    for text in (t, t.title() if t.isupper() else None):
        if not text:
            continue
        hits = [(m.start(), form) for form, pat in [*_WORDS[:2], ("court_order", _COURT), *_CJK]
                for m in [pat.search(text)] if m]
        if hits:
            return min(hits)[1]
        if _WORDS[2][1].search(text):
            return "policy"
    return None


async def fill_legal_form(db, *, limit: int | None = None) -> tuple[int, dict[str, int]]:
    """Set legal_form on rows that have none. Returns (rows set, count per form). Caller commits."""
    from collections import Counter

    from sqlalchemy import select, update

    from app.models import Bill

    q = (select(Bill.id, Bill.region, Bill.state, Bill.title, Bill.celex_id, Bill.openstates_id,
                Bill.legiscan_bill_id, Bill.foreign_id)
         .where(Bill.legal_form.is_(None)))
    if limit:
        q = q.limit(limit)
    rows = (await db.execute(q)).all()
    by_form: dict[str, list[int]] = {}
    for r in rows:
        form = legal_form_of(region=r.region, state=r.state, title=r.title, celex_id=r.celex_id,
                             openstates_id=r.openstates_id, legiscan_bill_id=r.legiscan_bill_id,
                             foreign_id=r.foreign_id)
        if form:
            by_form.setdefault(form, []).append(r.id)
    for form, ids in by_form.items():
        for i in range(0, len(ids), 1000):
            await db.execute(update(Bill).where(Bill.id.in_(ids[i:i + 1000])).values(legal_form=form))
    counts = Counter({f: len(ids) for f, ids in by_form.items()})
    return sum(counts.values()), dict(counts)

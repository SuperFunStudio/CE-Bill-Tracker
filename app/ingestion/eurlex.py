"""EUR-Lex / CELLAR ingestion — EU-central circular-economy law (the EU lean spike).

EU law is free and machine-readable through the Publications Office's CELLAR repository. We use
two access paths (see plan serene-munching-brook / the deep-research findings):

  1. A curated SEED list of CELEX ids for the core EPR / circular-economy instruments (PPWR, WEEE,
     Batteries Regulation, SUP, Packaging Directive, ELV, Waste Framework, ESPR). This guarantees
     the spike surfaces the acts that matter on day one, independent of discovery.
  2. Best-effort discovery via the public CELLAR SPARQL endpoint, filtered by EuroVoc subject
     labels (packaging, waste, recycling, producer responsibility, batteries, …).

For each CELEX we fetch the English HTML rendering of the act and strip it to plain text. The act's
official title is long and descriptive (e.g. "Regulation (EU) 2023/1542 … concerning batteries and
waste batteries"), which gives the existing Haiku classifier strong signal with no EU-specific
tuning beyond the region-aware prompt.

This client is deliberately standalone — it is NOT wired into the US IngestionCoordinator loop. The
driver is scripts/ingest_eurlex.py. The pluggable multi-source refactor is deferred.
"""
from __future__ import annotations

import datetime
import io
import re
from dataclasses import dataclass

import httpx
import structlog

log = structlog.get_logger()

# Public CELLAR SPARQL endpoint (verified live in the research pass). HTTP per the official docs.
SPARQL_ENDPOINT = "http://publications.europa.eu/webapi/rdf/sparql"
# Human-facing EUR-Lex page for an act (used as source_url).
EURLEX_PAGE = "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:{celex}"
# Server-rendered English HTML of the act body (no JS shell), for full-text extraction.
EURLEX_HTML = "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:{celex}"
# PDF original — fallback for acts EUR-Lex has no HTML rendering for (mostly older or annex-heavy acts).
EURLEX_PDF = "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:{celex}"
# CELLAR content negotiation for the same act — the fallback when EUR-Lex answers its bot challenge (HTTP
# 202, empty body) instead of the rendering. Same XHTML, served by the Publications Office directly.
CELLAR_RESOURCE = "http://publications.europa.eu/resource/celex/{celex}"
_CELLAR_HEADERS = {"Accept": "application/xhtml+xml, text/html;q=0.9", "Accept-Language": "eng"}
# Below this many chars the HTML body is treated as missing → try CELLAR, then the PDF.
_MIN_BODY_CHARS = 400

_BROWSER_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/124.0 Safari/537.36"
    )
}

_SCRIPT_STYLE_RE = re.compile(r"<(script|style|head)\b[^>]*>.*?</\1>", re.I | re.S)
_TAG_RE = re.compile(r"<[^>]+>")
_WS_RE = re.compile(r"[ \t ]+")
_BLANKLINES_RE = re.compile(r"\n{3,}")
# The act's official title block in the body starts with the act type and runs until the enacting
# clause ("THE EUROPEAN PARLIAMENT…", "Having regard…"). The HTML <title> tag is only the OJ
# filename (e.g. "L_2023191EN.01000101.xml"), so we extract the title from the body instead.
_ACT_START_RE = re.compile(
    r"^(COMMISSION\s+)?(REGULATION|DIRECTIVE|DECISION|RECOMMENDATION)\b", re.I
)
_ACT_STOP_RE = re.compile(
    r"^(THE EUROPEAN PARLIAMENT|THE COUNCIL|THE COMMISSION|HAVING REGARD|HAS ADOPTED)", re.I
)


# Core EU circular-economy instruments. CELEX = sector(3) + year + type letter + number.
# These are adopted EU law, so status maps to "enacted" in our vocabulary. The classifier sets
# instrument_type / material_categories itself; the material hint here is just documentation.
# Names people use for well-known EU acts, by CELEX. The official titles never carry them ("Regulation
# (EU) 2025/40 … on packaging and packaging waste" is "PPWR" to everyone who searches for it).
EU_SHORT_TITLES: dict[str, str] = {
    "32025R0040": "Packaging and Packaging Waste Regulation (PPWR)",
    "31994L0062": "Packaging and Packaging Waste Directive (PPWD)",
    "32012L0019": "WEEE Directive",
    "32023R1542": "Batteries Regulation",
    "32019L0904": "Single-Use Plastics Directive (SUPD)",
    "32000L0053": "End-of-Life Vehicles Directive (ELV)",
    "32008L0098": "Waste Framework Directive (WFD)",
    "32024R1781": "Ecodesign for Sustainable Products Regulation (ESPR)",
    "32024R3110": "Construction Products Regulation (CPR)",
    "32024R1157": "Waste Shipments Regulation",
    "32024R1252": "Critical Raw Materials Act (CRMA)",
    "32024L1799": "Right to Repair Directive",
    "31999L0031": "Landfill Directive",
    "32011L0065": "RoHS Directive",
    "32006R1907": "REACH Regulation",
    "32024L1785": "Industrial Emissions Directive (IED 2.0)",
    "32010L0075": "Industrial Emissions Directive (IED)",
    "32024L0825": "Empowering Consumers for the Green Transition Directive",
}

SEED_ACTS: list[dict] = [
    {"celex": "32025R0040", "name": "Packaging & Packaging Waste Regulation (PPWR)", "material": "packaging"},
    {"celex": "32012L0019", "name": "WEEE Directive (e-waste)", "material": "electronics"},
    {"celex": "32023R1542", "name": "Batteries Regulation", "material": "batteries"},
    {"celex": "32019L0904", "name": "Single-Use Plastics Directive (SUP)", "material": "plastics"},
    {"celex": "31994L0062", "name": "Packaging & Packaging Waste Directive", "material": "packaging"},
    {"celex": "32000L0053", "name": "End-of-Life Vehicles Directive (ELV)", "material": "vehicles"},
    {"celex": "32008L0098", "name": "Waste Framework Directive", "material": "waste"},
    {"celex": "32024R1781", "name": "Ecodesign for Sustainable Products Regulation (ESPR)", "material": "multi"},
    # The 2019 ecodesign package: the first EU repair / spare-part / dismantling duties (in scope 2026-12-20).
    {"celex": "32019R2019", "name": "Ecodesign requirements for refrigerating appliances", "material": "electronics"},
    {"celex": "32019R2020", "name": "Ecodesign requirements for light sources and separate control gears", "material": "electronics"},
    {"celex": "32019R2021", "name": "Ecodesign requirements for electronic displays", "material": "electronics"},
    {"celex": "32019R2022", "name": "Ecodesign requirements for household dishwashers", "material": "electronics"},
    {"celex": "32019R2023", "name": "Ecodesign requirements for household washing machines and washer-dryers", "material": "electronics"},
    {"celex": "32019R2024", "name": "Ecodesign requirements for refrigerating appliances with a direct sales function", "material": "electronics"},
    {"celex": "32019R0424", "name": "Ecodesign requirements for servers and data storage products", "material": "electronics"},
    {"celex": "32019R1784", "name": "Ecodesign requirements for welding equipment", "material": "electronics"},
    {"celex": "32024R3110", "name": "Construction Products Regulation (CPR)", "material": "construction"},
]


# EuroVoc concept IDs for the circular-economy / EPR domain, used to enumerate the relevant slice of
# EU law via SPARQL (resolved live from EuroVoc by label, then hand-curated to drop noise like
# "bank deposit"/"ore deposit"). This is the EU analog of the US epr_keywords filter — it pre-narrows
# CELLAR's ~hundreds-of-thousands of acts to the waste/packaging/recycling cluster; the Haiku
# classifier then judges true relevance (same confidence floor as the US pipeline).
EUROVOC_CONCEPTS = [
    "1158",  # waste management
    "2947",  # waste recycling
    "720",   # packaging
    "2746",  # packaging product
    "2589",  # pre-packaging
    "6411",  # electronic waste
    "3651",  # recycling technology
    "5819",  # recycled product
    "5533",  # deposit on a polluting product
    "718",   # waste disposal
    "343",   # waste
    "344",   # agricultural waste
    "345",   # industrial waste
    "5294",  # metal waste
    "346",   # non-recoverable waste
    "6103",  # hazardous waste
    # Added 2026-12-16 so the EU slice follows the shared scope topics (app/ingestion/scope_topics.py):
    # the biological cycle, design and the circular-economy frame, not only waste and packaging. +147
    # acts measured live. Batteries and end-of-life vehicles have no EuroVoc concept of their own (their
    # acts carry the waste tags above); "pneumatic tyre" and "textile product" were left out because they
    # pull hundreds of UNECE type-approval and old textile-quota acts.
    "c_1138d9d2",  # circular economy
    "c_2b70515a",  # plastic waste
    "c_fa0acac6",  # food waste
    "c_18802d13",  # ecodesign
    "6408",   # sewage sludge
    "82377",  # bio-based product
    "767",    # organic fertiliser
    "1269",   # used oil
    "4891",   # biodegradability
]
# Act types we ingest: R=regulation, L=directive, D=decision. Excludes A (international agreements),
# Y (other), H (recommendations), G — none of which are producer-facing compliance instruments.
ACT_TYPES = "RLD"

# Commission legislative proposals (COM documents: CELEX sector 5, type "PC", e.g. 52026PC0183 =
# COM(2026) 183). Pending EU law, stored with status "introduced" until the act is adopted. Only ~400
# are published a year, and few touch our scope, so candidates are picked by English title keywords OR
# the EUROVOC_CONCEPTS tags (CELLAR tags them within days), then Haiku judges relevance as usual.
# Checked live 2026-12-15: 479 proposals since Nov 2025; tags were present even on 2-day-old ones.
PROPOSAL_TITLE_RE = re.compile(
    r"waste|packaging|circular|recycl|producer responsibility|eco-?design|sustainable products|"
    r"batter|electrical and electronic|textile|plastic|end-of-life|landfill|raw material|"
    r"deposit|re-?use|repair|single-use|microplastic|pellet|"
    # Amendments often name the act only by number: PPWR, WEEE, Batteries, SUP, Packaging Dir., ELV,
    # Waste Framework, ESPR, CPR, Waste Shipments, Critical Raw Materials.
    r"\b(2025/40|2012/19|2023/1542|2019/904|94/62|2000/53|2008/98|2024/1781|2024/3110|2024/1157|2024/1252)\b",
    re.I,
)
# Proposal types worth tracking: regulations, directives and decisions, Council ones included (e.g. the
# EU position at the Basel Convention). Leaves out recommendations, which create no duties.
_PROPOSAL_KIND_RE = re.compile(r"^Proposal for an? (COUNCIL )?(REGULATION|DIRECTIVE|DECISION)\b", re.I)


def com_number(celex: str) -> str:
    """52026PC0183 -> "COM(2026) 183" (the citation the Commission and press use)."""
    m = re.fullmatch(r"5(\d{4})PC0*(\d+)", celex)
    return f"COM({m.group(1)}) {m.group(2)}" if m else celex


@dataclass
class EurLexAct:
    celex: str
    title: str
    summary: str        # short text fed to the classifier as `description`
    full_text: str      # cleaned plain text of the act body (stored in bill_texts)
    source_url: str
    status: str = "enacted"  # adopted EU law

    @property
    def bill_number(self) -> str:
        # Surface a readable act label as the "bill number" (CELEX is also stored in celex_id).
        return self.celex


def _strip_html(raw: str) -> str:
    no_blocks = _SCRIPT_STYLE_RE.sub(" ", raw)
    no_tags = _TAG_RE.sub(" ", no_blocks)
    # Unescape common entities then collapse whitespace.
    text = (
        no_tags.replace("&nbsp;", " ")
        .replace("&amp;", "&")
        .replace("&lt;", "<")
        .replace("&gt;", ">")
        .replace("&#160;", " ")
    )
    text = _WS_RE.sub(" ", text)
    text = "\n".join(line.strip() for line in text.splitlines())
    return _BLANKLINES_RE.sub("\n\n", text).strip()


def _extract_title(full_text: str, fallback: str) -> str:
    """Assemble the act's official title from the body — the type line ("REGULATION (EU) …") plus the
    "of <date>" and "concerning/laying down …" lines, up to the enacting clause."""
    lines = [ln.strip() for ln in full_text.splitlines()]
    start = next((i for i, ln in enumerate(lines) if _ACT_START_RE.match(ln)), None)
    if start is not None:
        collected: list[str] = []
        for ln in lines[start : start + 14]:
            if not ln:
                continue
            if _ACT_STOP_RE.match(ln):
                break
            collected.append(ln)
        title = re.sub(r"\(Text with EEA relevance\)", "", " ".join(collected), flags=re.I)
        title = _WS_RE.sub(" ", title).strip()
        if len(title) > 20:
            return title[:500]
    # Fall back to the first substantial body line, else the seed name.
    for ln in lines:
        if len(ln) > 25 and not ln.lower().endswith(".xml"):
            return ln[:500]
    return fallback


class EurLexClient:
    """Async client for fetching EU acts from EUR-Lex/CELLAR. Use as an async context manager."""

    def __init__(self, timeout: float = 45.0):
        self._timeout = timeout
        self._client: httpx.AsyncClient | None = None

    async def __aenter__(self) -> "EurLexClient":
        self._client = httpx.AsyncClient(
            timeout=self._timeout, follow_redirects=True, headers=_BROWSER_HEADERS
        )
        return self

    async def __aexit__(self, *exc) -> None:
        if self._client:
            await self._client.aclose()

    async def _pdf_text(self, celex: str) -> str:
        """Extract text from the act's PDF original (digital PDFs only; scanned/image PDFs yield
        little and are left to the caller's fallback). Best-effort — never raises."""
        from pypdf import PdfReader  # lazy: only when HTML was thin

        try:
            resp = await self._client.get(EURLEX_PDF.format(celex=celex))
            if resp.status_code != 200 or "pdf" not in resp.headers.get("content-type", ""):
                return ""
            reader = PdfReader(io.BytesIO(resp.content))
            return "\n".join((page.extract_text() or "") for page in reader.pages).strip()
        except Exception as e:  # noqa: BLE001 — pypdf raises a zoo of errors on odd PDFs
            log.warning("eurlex_pdf_failed", celex=celex, error=str(e))
            return ""

    async def _cellar_parts(self, listing: str, celex: str, max_parts: int = 8) -> str:
        """Join the parts named in a CELLAR 300 Multiple-Choice listing (links to .../DOC_n, listed in
        stream order). Best-effort: a part that fails is skipped."""
        links = re.findall(r'href="(https?://publications\.europa\.eu/resource/cellar/[^"]+/DOC_\d+)"', listing)
        texts: list[str] = []
        for url in list(dict.fromkeys(links))[:max_parts]:
            try:
                r = await self._client.get(url, headers=_CELLAR_HEADERS)
                r.raise_for_status()
                texts.append(_strip_html(r.text))
            except httpx.HTTPError as e:
                log.warning("cellar_part_failed", celex=celex, url=url, error=str(e))
        return "\n\n".join(t for t in texts if t)

    async def fetch_act(self, celex: str, fallback_name: str = "") -> EurLexAct | None:
        """Fetch one act's title + full text by CELEX. Tries the HTML rendering first, then falls back
        to extracting the PDF original (recovers older/annex-heavy acts EUR-Lex has no HTML for).
        Returns None only when neither yields usable text and there's no fallback name."""
        assert self._client is not None, "use EurLexClient as an async context manager"
        url = EURLEX_HTML.format(celex=celex)
        full_text = ""
        try:
            resp = await self._client.get(url)
            resp.raise_for_status()
            full_text = _strip_html(resp.text)
        except httpx.HTTPError as e:
            log.warning("eurlex_html_failed", celex=celex, error=str(e))

        if len(full_text) < _MIN_BODY_CHARS:
            # EUR-Lex's WAF returns 202 + empty body (raise_for_status passes it); CELLAR serves the
            # same XHTML without the challenge.
            try:
                resp = await self._client.get(CELLAR_RESOURCE.format(celex=celex), headers=_CELLAR_HEADERS)
                if resp.status_code == 300:
                    # A multi-part document (e.g. a COM proposal: act + annexes) answers 300 with a list
                    # of its parts. Fetch them in stream order and join them.
                    cellar_text = await self._cellar_parts(resp.text, celex)
                else:
                    resp.raise_for_status()
                    cellar_text = _strip_html(resp.text)
                if len(cellar_text) > len(full_text):
                    full_text = cellar_text
            except httpx.HTTPError as e:
                log.warning("cellar_html_failed", celex=celex, error=str(e))

        if len(full_text) < _MIN_BODY_CHARS:
            # No (or thin) HTML rendering — try the PDF original.
            pdf_text = await self._pdf_text(celex)
            if len(pdf_text) > len(full_text):
                full_text = pdf_text

        if len(full_text) < _MIN_BODY_CHARS:
            # Neither HTML nor PDF gave usable text (e.g. a pre-digital scanned Decision).
            log.warning("eurlex_no_text", celex=celex, chars=len(full_text))
            if not fallback_name:
                return None
        title = _extract_title(full_text, fallback_name or celex)
        # Description fed to the classifier: title carries most signal; prepend a slice of the body.
        summary = (title + "\n\n" + full_text[:1200]).strip()
        return EurLexAct(
            celex=celex,
            title=title,
            summary=summary,
            full_text=full_text,
            source_url=EURLEX_PAGE.format(celex=celex),
        )

    async def discover_celex(
        self,
        in_force_only: bool = True,
        concepts: list[str] | None = None,
        act_types: str = ACT_TYPES,
        limit: int = 5000,
    ) -> list[str]:
        """Enumerate circular-economy / EPR acts from CELLAR by EuroVoc concept.

        Queries works tagged with any of EUROVOC_CONCEPTS, returns their base sector-3 CELEX ids
        (no consolidated '-date' suffix), optionally restricted to in-force acts and to act_types
        (R/L/D). Wrapped in try/except: an endpoint hiccup must not break ingestion — the SEED list
        is the guaranteed fallback. Returns CELEX ids (possibly empty).
        """
        assert self._client is not None
        ids_uris = " ".join(
            f"<http://eurovoc.europa.eu/{c}>" for c in (concepts or EUROVOC_CONCEPTS)
        )
        in_force_clause = (
            '?w <http://publications.europa.eu/ontology/cdm#resource_legal_in-force> ?inforce .\n'
            '  FILTER(STR(?inforce) = "true")'
            if in_force_only
            else ""
        )
        query = f"""
PREFIX cdm: <http://publications.europa.eu/ontology/cdm#>
SELECT DISTINCT ?celex WHERE {{
  VALUES ?concept {{ {ids_uris} }}
  ?w cdm:work_is_about_concept_eurovoc ?concept .
  ?w cdm:resource_legal_id_celex ?celex .
  {in_force_clause}
  FILTER(STRSTARTS(STR(?celex), "3"))
  FILTER(!CONTAINS(STR(?celex), "-"))
}}
LIMIT {limit}
"""
        try:
            resp = await self._client.get(
                SPARQL_ENDPOINT,
                params={"query": query, "format": "application/sparql-results+json"},
                headers={"Accept": "application/sparql-results+json"},
                timeout=180.0,
            )
            resp.raise_for_status()
            data = resp.json()
        except (httpx.HTTPError, ValueError) as e:
            log.warning("eurlex_sparql_failed", error=str(e))
            return []
        types = set(act_types)
        out: list[str] = []
        for b in data.get("results", {}).get("bindings", []):
            celex = b.get("celex", {}).get("value")
            # CELEX = sector(1) + year(4) + type-letter + number; filter on the type letter (index 5).
            if celex and len(celex) > 5 and celex[5] in types:
                out.append(celex)
        log.info("eurlex_discovered", count=len(out), in_force_only=in_force_only)
        return out

    async def discover_proposals(self, since: "datetime.date", limit: int = 3000) -> list[dict]:
        """Commission legislative proposals published on or after `since` that look in scope.

        Returns [{"celex", "date", "title"}], newest first: proposals for a regulation, directive or
        decision whose English title matches PROPOSAL_TITLE_RE or that carry one of EUROVOC_CONCEPTS.
        Best-effort like discover_celex: an endpoint failure returns [] and logs.
        """
        assert self._client is not None
        ours = ",".join(f"<http://eurovoc.europa.eu/{c}>" for c in EUROVOC_CONCEPTS)
        query = f"""
PREFIX cdm: <http://publications.europa.eu/ontology/cdm#>
SELECT ?celex ?date (SAMPLE(?t) AS ?title) (SUM(IF(?c IN ({ours}), 1, 0)) AS ?tagged) WHERE {{
  ?w cdm:resource_legal_id_celex ?celex .
  FILTER(STRSTARTS(STR(?celex), "5") && CONTAINS(STR(?celex), "PC") && !CONTAINS(STR(?celex), "("))
  ?w cdm:work_date_document ?date .
  FILTER(?date >= "{since.isoformat()}"^^<http://www.w3.org/2001/XMLSchema#date>)
  OPTIONAL {{
    ?e cdm:expression_belongs_to_work ?w ;
       cdm:expression_uses_language <http://publications.europa.eu/resource/authority/language/ENG> ;
       cdm:expression_title ?t .
  }}
  OPTIONAL {{ ?w cdm:work_is_about_concept_eurovoc ?c . }}
}}
GROUP BY ?celex ?date
ORDER BY DESC(?date)
LIMIT {limit}
"""
        try:
            resp = await self._client.get(
                SPARQL_ENDPOINT,
                params={"query": query},
                headers={"Accept": "application/sparql-results+json"},
                timeout=180.0,
            )
            resp.raise_for_status()
            rows = resp.json().get("results", {}).get("bindings", [])
        except (httpx.HTTPError, ValueError) as e:
            log.warning("eurlex_proposal_sparql_failed", error=str(e))
            return []
        out: list[dict] = []
        for b in rows:
            celex = b.get("celex", {}).get("value", "")
            title = _WS_RE.sub(" ", b.get("title", {}).get("value", "")).strip()
            tagged = int(b.get("tagged", {}).get("value", "0") or 0) > 0
            if not re.fullmatch(r"5\d{4}PC\d+", celex) or not _PROPOSAL_KIND_RE.match(title):
                continue
            if tagged or PROPOSAL_TITLE_RE.search(title):
                out.append({"celex": celex, "date": b["date"]["value"][:10], "title": title[:500]})
        log.info("eurlex_proposals_discovered", total=len(rows), candidates=len(out), since=str(since))
        return out


async def sync_eurlex(
    *,
    in_force_only: bool = True,
    classify: bool = True,
    only_new: bool = False,
    include_seed: bool = True,
    max_acts: int | None = None,
) -> dict:
    """End-to-end EU-central ingest: discover (SPARQL) -> fetch -> upsert bills + bill_texts ->
    classify (region-aware pipeline). The single entry point shared by the bulk backfill script and
    the weekly scheduler cycle.

    - in_force_only: restrict discovery to currently-valid acts (the compliance-focused default).
    - only_new: skip CELEX already present in the DB — the cheap weekly-refresh mode.
    - include_seed: always union the curated SEED_ACTS so the core instruments are guaranteed.
    - max_acts: cap the number processed this run (bounds a backfill / a runaway).
    Classification runs in chunks of settings.max_haiku_calls_per_run so a large backfill isn't
    truncated by the per-run LLM cap. EU acts bypass the US-tuned keyword filter (curated source);
    the Haiku confidence floor still decides ce_relevant. Returns a summary dict.
    """
    from sqlalchemy import func, select

    from app.classification.pipeline import ClassificationPipeline
    from app.config import settings
    from app.database import AsyncSessionLocal
    from app.ingestion.law_dates import derive_status_date
    from app.models import Bill, BillText

    async with EurLexClient() as client:
        discovered = await client.discover_celex(in_force_only=in_force_only)
        items: dict[str, str] = {c: "" for c in discovered}
        if include_seed:
            for a in SEED_ACTS:
                items.setdefault(a["celex"], a["name"])

        if only_new:
            async with AsyncSessionLocal() as db:
                existing = set(
                    (
                        await db.execute(
                            select(Bill.celex_id).where(Bill.celex_id.is_not(None))
                        )
                    )
                    .scalars()
                    .all()
                )
            items = {c: n for c, n in items.items() if c not in existing}

        if max_acts is not None:
            items = dict(list(items.items())[:max_acts])

        log.info("eurlex_sync_start", to_process=len(items), only_new=only_new)

        ingested: list[int] = []
        fetched = skipped = 0
        # Commit every CHECKPOINT acts so a long backfill is checkpointed (survives a proxy/network
        # blip) and observable, rather than one giant all-or-nothing transaction holding ~hundreds of
        # large texts. Re-running is safe — upserts are keyed on celex_id.
        CHECKPOINT = 25
        total = len(items)
        async with AsyncSessionLocal() as db:
            for idx, (celex, name) in enumerate(items.items(), 1):
                act = await client.fetch_act(celex, fallback_name=name)
                if act is None:
                    skipped += 1
                    continue
                fetched += 1
                bill = (
                    await db.execute(select(Bill).where(Bill.celex_id == act.celex))
                ).scalar_one_or_none()
                if bill is None:
                    bill = Bill(celex_id=act.celex, region="EU", state="EU")
                    db.add(bill)
                bill.region = "EU"
                bill.state = "EU"
                bill.bill_number = act.bill_number
                bill.title = act.title
                bill.short_title = bill.short_title or eu_short_title(act.celex, act.title)
                bill.description = act.summary
                bill.status = act.status
                bill.source_url = act.source_url
                # Year-only enactment date (Jan 1) from the CELEX id, so EU acts land dated on the year
                # charts. `or` keeps an already-set date if a re-run somehow can't re-derive it.
                bill.status_date = derive_status_date(act.celex, act.title) or bill.status_date
                await db.flush()

                bt = (
                    await db.execute(select(BillText).where(BillText.bill_id == bill.id))
                ).scalar_one_or_none()
                if bt is None:
                    bt = BillText(bill_id=bill.id)
                    db.add(bt)
                bt.text = act.full_text
                bt.char_len = len(act.full_text)
                ingested.append(bill.id)
                if idx % CHECKPOINT == 0:
                    await db.commit()
                    log.info("eurlex_fetch_progress", done=idx, total=total, fetched=fetched, skipped=skipped)
            await db.commit()

    summary = {"discovered": len(discovered), "fetched": fetched, "skipped": skipped,
               "ingested": len(ingested), "classified": 0, "relevant": 0}

    if classify and ingested:
        chunk = max(1, settings.max_haiku_calls_per_run)
        for i in range(0, len(ingested), chunk):
            chunk_ids = ingested[i : i + chunk]
            async with AsyncSessionLocal() as db:
                bills = list(
                    (await db.execute(select(Bill).where(Bill.id.in_(chunk_ids)))).scalars().all()
                )
                # Curated source: bypass the US keyword gate, let Haiku judge relevance.
                res = await ClassificationPipeline().run(db, bills, skip_keyword_filter=True)
                summary["classified"] += res.classified_haiku
        async with AsyncSessionLocal() as db:
            summary["relevant"] = (
                await db.execute(
                    select(func.count())
                    .select_from(Bill)
                    .where(Bill.region == "EU", Bill.ce_relevant.is_(True))
                )
            ).scalar_one()

    log.info("eurlex_sync_done", **summary)
    return summary


async def sync_eurlex_proposals(
    *,
    since_days: int = 120,
    celex: list[str] | None = None,
    classify: bool = True,
    only_new: bool = True,
    max_acts: int | None = None,
    dry_run: bool = False,
) -> dict:
    """Ingest pending EU law: Commission legislative proposals (COM documents).

    Each proposal becomes a region='EU', state='EU' bill with status "introduced", keyed on its CELEX
    (52026PC0183), numbered as its COM citation and dated by publication. Then the region-aware
    pipeline classifies it like any other EU act (Haiku decides ce_relevant).

    - since_days: look back this far for new proposals (the weekly run uses the default).
    - celex: ingest just these proposal CELEX ids, skipping discovery (the same-day manual path).
    - only_new: skip proposals already stored. A stored proposal isn't refetched: the adopted act
      arrives later as its own sector-3 row. Linking the two is not done yet.
    - dry_run: discover and report the candidates; no fetch, no writes.
    """
    from sqlalchemy import select

    from app.classification.pipeline import ClassificationPipeline
    from app.config import settings
    from app.database import AsyncSessionLocal
    from app.models import Bill, BillText

    async with EurLexClient() as client:
        if celex:
            cands = [{"celex": c, "date": "", "title": ""} for c in celex]
        else:
            since = datetime.date.today() - datetime.timedelta(days=since_days)
            cands = await client.discover_proposals(since)

        if only_new and cands:
            async with AsyncSessionLocal() as db:
                have = set((await db.execute(
                    select(Bill.celex_id).where(Bill.celex_id.in_([c["celex"] for c in cands]))
                )).scalars().all())
            cands = [c for c in cands if c["celex"] not in have]
        if max_acts is not None:
            cands = cands[:max_acts]

        summary = {"candidates": len(cands), "fetched": 0, "skipped": 0, "classified": 0,
                   "relevant": 0, "items": [(c["celex"], c["date"], c["title"][:120]) for c in cands]}
        if dry_run or not cands:
            log.info("eurlex_proposals_done", dry_run=dry_run, **{k: v for k, v in summary.items() if k != "items"})
            return summary

        ingested: list[int] = []
        async with AsyncSessionLocal() as db:
            for c in cands:
                act = await client.fetch_act(c["celex"], fallback_name=c["title"])
                if act is None or len(act.full_text) < _MIN_BODY_CHARS:
                    # Title-only classification misjudges proposals (COM(2025) 986 read as out of
                    # scope). Not storing it means the next run tries again.
                    log.warning("eurlex_proposal_no_text", celex=c["celex"])
                    summary["skipped"] += 1
                    continue
                summary["fetched"] += 1
                bill = (await db.execute(select(Bill).where(Bill.celex_id == act.celex))).scalar_one_or_none()
                if bill is None:
                    bill = Bill(celex_id=act.celex, region="EU", state="EU")
                    db.add(bill)
                # The CELLAR title is the clean "Proposal for a REGULATION … on …"; the body parse can
                # land on the explanatory memorandum instead.
                title = c["title"] or act.title
                bill.region, bill.state = "EU", "EU"
                bill.bill_number = com_number(act.celex)
                bill.title = title
                bill.short_title = bill.short_title or eu_short_title(act.celex, title, act.full_text)
                bill.description = (title + "\n\n" + act.full_text[:1200]).strip()
                bill.status = "introduced"
                bill.source_url = act.source_url
                if c["date"]:
                    bill.status_date = datetime.date.fromisoformat(c["date"])
                elif m := re.search(r"Brussels,\s*(\d{1,2})\.(\d{1,2})\.(\d{4})", act.full_text[:600]):
                    # The --celex path has no SPARQL date; a COM document opens "Brussels, 30.11.2022".
                    bill.status_date = datetime.date(int(m.group(3)), int(m.group(2)), int(m.group(1)))
                await db.flush()
                bt = (await db.execute(select(BillText).where(BillText.bill_id == bill.id))).scalar_one_or_none()
                if bt is None:
                    bt = BillText(bill_id=bill.id)
                    db.add(bt)
                bt.text, bt.char_len = act.full_text, len(act.full_text)
                ingested.append(bill.id)
            await db.commit()

        if classify and ingested:
            chunk = max(1, settings.max_haiku_calls_per_run)
            for i in range(0, len(ingested), chunk):
                async with AsyncSessionLocal() as db:
                    bills = list((await db.execute(
                        select(Bill).where(Bill.id.in_(ingested[i : i + chunk]))
                    )).scalars().all())
                    res = await ClassificationPipeline().run(db, bills, skip_keyword_filter=True)
                    summary["classified"] += res.classified_haiku
            async with AsyncSessionLocal() as db:
                rows = (await db.execute(
                    select(Bill.bill_number, Bill.ce_relevant).where(Bill.id.in_(ingested))
                )).all()
            summary["relevant"] = sum(1 for _, rel in rows if rel)
            summary["results"] = [(n, bool(rel)) for n, rel in rows]

    log.info("eurlex_proposals_done", **{k: v for k, v in summary.items() if k not in ("items", "results")})
    return summary


_ADOPTED_CELEX_RE = re.compile(r"3\d{4}[RLD]\d{4}")


def _procedure_number(uri: str) -> str | None:
    """CELLAR procedure URI ".../procedure/2022_396" -> "2022/0396" (the form EUR-Lex prints)."""
    m = re.search(r"/procedure/(\d{4})_(\d+)$", uri)
    return f"{m.group(1)}/{int(m.group(2)):04d}" if m else None


# Procedure reference printed on a proposal's cover page, e.g. "COM(2026) 1164 final/2 2026/0104(COD)".
_COVER_PROC_RE = re.compile(r"\b((?:19|20)\d{2})/(\d{4})\s*\((?:COD|NLE|CNS|APP|SPE|BUD|DEC|INI|INL)\)")


def _cover_procedure(text: str | None) -> str | None:
    """The procedure number on the proposal's own cover page ("2026/0104"), or None. Only the opening of
    the text is searched: later pages cite other procedures."""
    m = _COVER_PROC_RE.search(text[:1500]) if text else None
    return f"{m.group(1)}/{m.group(2)}" if m else None


def _choose_link(
    pcelex: str,
    cellar_proc: str | None,
    cover_proc: str | None,
    dossier_act: str | None,
    adopts_act: str | None,
) -> tuple[str | None, str | None]:
    """Decide a proposal's procedure and the adopted act it became, guarding against CELLAR misfilings.

    - The proposal's cover page outranks CELLAR's dossier. CELLAR filed the 2026 landfill recast
      (COM(2026) 1164, cover "2026/0104(COD)") under procedure 2022/0104, the industrial-emissions file,
      which made it look adopted as Directive 2024/1785. When they disagree, the dossier's act is dropped.
    - An act can't predate its proposal: an adopted CELEX whose year is before the proposal's is refused.
    """
    proc = cellar_proc
    if cover_proc and cellar_proc and cover_proc != cellar_proc:
        log.warning("eurlex_link_procedure_mismatch", proposal=pcelex, cellar=cellar_proc, cover=cover_proc)
        proc, dossier_act = cover_proc, None
    elif cover_proc and not cellar_proc:
        proc = cover_proc
    act = next((a for a in (dossier_act, adopts_act) if a and _ADOPTED_CELEX_RE.fullmatch(a)), None)
    if act and int(act[1:5]) < int(pcelex[1:5]):
        log.warning("eurlex_link_act_predates_proposal", proposal=pcelex, act=act)
        act = None
    return proc, act


# A proposal's cover page: "COM(2026) 1162 final 2026/0399(COD) Circular Economy Act Proposal for a …".
# The label sits between the procedure reference and "Proposal for".
_COVER_LABEL_RE = re.compile(
    r"\((?:COD|NLE|CNS|APP|SPE|BUD|DEC)\)\s+(?P<label>[A-Z][^{}()]{2,90}?)\s+Proposal for an? ",
)
# A short name the act gives itself in parentheses: "… (Critical Raw Materials Act)".
_SELF_NAME_RE = re.compile(r"\((?P<name>[A-Z][A-Za-z0-9' -]{2,70}?\b(?:Act|Regulation|Directive|Package))\)")
_KIND_SUBJECT_RE = re.compile(
    r"^Proposal for an? (?:COUNCIL )?(?P<kind>REGULATION|DIRECTIVE|DECISION)\b"
    r"(?: OF THE EUROPEAN PARLIAMENT AND OF THE COUNCIL)?\s*(?P<subject>.*)$",
    re.I | re.S,
)
_LABEL_STOP = {"act", "the", "of", "and", "for", "eu", "european", "regulation", "directive", "package", "a"}


def _subject_phrase(title: str) -> str | None:
    """"Proposal for a REGULATION … on waste electrical and electronic equipment and repealing …" ->
    "Regulation on waste electrical and electronic equipment". Amendments keep what they amend:
    "Directive amending Directive 2006/21/EC … on the management of waste from extractive industries" ->
    "Directive amending the rules on the management of waste from extractive industries"."""
    m = _KIND_SUBJECT_RE.match(re.sub(r"\s+", " ", title or "").strip())
    if not m:
        return None
    kind, subject = m.group("kind").capitalize(), m.group("subject")
    subject = re.split(r"\s*\(Text with EEA relevance\)|\s+and repealing\b|,\s", subject)[0].strip()
    if subject.lower().startswith("amending"):
        subject = re.sub(r"\s+of the European Parliament and of the Council", "", subject)
        subject = re.split(r"\s+and (?:Directive|Regulation|Decision)\b", subject)[0]
        on = re.search(r"\bon (.+)$", subject)
        subject = f"amending the rules on {on.group(1)}" if on else subject
    return f"{kind} {subject}"[:140].strip() if subject else None


def eu_short_title(celex: str | None, title: str | None, text: str | None = None) -> str | None:
    """The name people use for an EU act or proposal, or None to show the official title alone.

    1. A curated name for a well-known act (EU_SHORT_TITLES).
    2. A short name the act gives itself in its title: "… (Net-Zero Industry Act)".
    3. For a proposal, the label on its cover page. A label can name a whole package: all four
       15 Dec 2026 proposals carry "Circular Economy Act". The proposal whose subject is the label
       ("… on the circular economy") gets the label alone; its siblings get "label: Regulation on …"
       so four rows don't share one name.
    """
    if celex and celex in EU_SHORT_TITLES:
        return EU_SHORT_TITLES[celex]
    m = _SELF_NAME_RE.search(title or "")
    if m:
        return m.group("name")
    if not (celex and "PC" in celex and text):
        return None
    m = _COVER_LABEL_RE.search(re.sub(r"\s+", " ", text[:2000]))  # covers break lines
    if not m:
        return None
    label = m.group("label").strip()
    subject = _subject_phrase(title or "")
    words = [w for w in re.findall(r"[a-z]+", label.lower()) if w not in _LABEL_STOP]
    if not subject or (words and all(w in subject.lower() for w in words)):
        return label
    return f"{label}: {subject}"


async def link_eu_proposals(*, classify: bool = True, batch: int = 40) -> dict:
    """Connect stored Commission proposals to the acts they became.

    A proposal and its adopted act share one CELLAR dossier (the interinstitutional procedure), or the act
    names the proposal through cdm:resource_legal_adopts_resource_legal (some acts aren't filed in the
    dossier: the 2023 Batteries Regulation isn't). For each
    proposal not yet linked: record the procedure number, and if the dossier holds an adopted regulation,
    directive or decision, make sure that act is stored (fetching and classifying it if not), point the
    proposal at it and hide the proposal (ce_relevant=false, with a `_linked` note), so lists and counts
    show the law once. Idempotent; a linked proposal is never revisited.
    """
    from sqlalchemy import select

    from app.classification.pipeline import ClassificationPipeline
    from app.database import AsyncSessionLocal
    from app.ingestion.law_dates import derive_status_date
    from app.models import Bill, BillText

    summary = {"proposals": 0, "procedures": 0, "linked": 0, "acts_added": 0, "pairs": []}
    async with AsyncSessionLocal() as db:
        props = list((await db.execute(
            select(Bill).where(Bill.celex_id.like("5%PC%"), Bill.adopted_as_bill_id.is_(None))
        )).scalars().all())
    summary["proposals"] = len(props)
    if not props:
        return summary

    # proposal celex -> (CELLAR procedure, act in the same dossier, act that names the proposal it adopts)
    found: dict[str, tuple[str | None, str | None, str | None]] = {}
    async with EurLexClient() as client:
        for i in range(0, len(props), batch):
            values = " ".join(
                f'"{p.celex_id}"^^<http://www.w3.org/2001/XMLSchema#string>' for p in props[i : i + batch]
            )
            query = f"""
PREFIX cdm: <http://publications.europa.eu/ontology/cdm#>
PREFIX owl: <http://www.w3.org/2002/07/owl#>
SELECT ?pcelex ?proc ?acelex ?acelex2 WHERE {{
  VALUES ?pcelex {{ {values} }}
  ?p cdm:resource_legal_id_celex ?pcelex .
  OPTIONAL {{
    ?p cdm:work_part_of_dossier ?d .
    OPTIONAL {{ ?d owl:sameAs ?proc . FILTER(CONTAINS(STR(?proc), "/resource/procedure/")) }}
    OPTIONAL {{ ?a cdm:work_part_of_dossier ?d ; cdm:resource_legal_id_celex ?acelex .
               FILTER(STRSTARTS(STR(?acelex), "3")) }}
  }}
  # Some adopted acts (e.g. the 2023 Batteries Regulation) aren't filed in the dossier but name the
  # proposal they adopt directly.
  OPTIONAL {{ ?a2 cdm:resource_legal_adopts_resource_legal ?p ; cdm:resource_legal_id_celex ?acelex2 .
             FILTER(STRSTARTS(STR(?acelex2), "3")) }}
}}"""
            try:
                resp = await client._client.get(
                    SPARQL_ENDPOINT, params={"query": query},
                    headers={"Accept": "application/sparql-results+json"}, timeout=180.0,
                )
                resp.raise_for_status()
                rows = resp.json().get("results", {}).get("bindings", [])
            except (httpx.HTTPError, ValueError) as e:
                log.warning("eurlex_link_sparql_failed", error=str(e))
                continue
            for b in rows:
                pc = b["pcelex"]["value"]
                proc = _procedure_number(b.get("proc", {}).get("value", ""))
                ok = lambda v: v if v and _ADOPTED_CELEX_RE.fullmatch(v) else None  # noqa: E731
                dossier_act = ok(b.get("acelex", {}).get("value"))
                adopts_act = ok(b.get("acelex2", {}).get("value"))
                prev = found.get(pc, (None, None, None))
                found[pc] = (proc or prev[0], dossier_act or prev[1], adopts_act or prev[2])

        to_classify: list[int] = []
        async with AsyncSessionLocal() as db:
            for p in props:
                p = await db.get(Bill, p.id)
                cellar_proc, dossier_act, adopts_act = found.get(p.celex_id, (None, None, None))
                cover = (await db.execute(
                    select(BillText.text).where(BillText.bill_id == p.id).limit(1)
                )).scalar_one_or_none()
                proc, ac = _choose_link(p.celex_id, cellar_proc, _cover_procedure(cover),
                                        dossier_act, adopts_act)
                if proc and p.eu_procedure != proc:
                    p.eu_procedure = proc
                    summary["procedures"] += 1
                if not ac:
                    continue
                act = (await db.execute(select(Bill).where(Bill.celex_id == ac))).scalar_one_or_none()
                if act is None:
                    fetched = await client.fetch_act(ac)
                    if fetched is None or len(fetched.full_text) < _MIN_BODY_CHARS:
                        log.warning("eurlex_link_act_no_text", proposal=p.celex_id, act=ac)
                        continue
                    act = Bill(celex_id=ac, region="EU", state="EU", bill_number=fetched.bill_number,
                               title=fetched.title, description=fetched.summary, status="enacted",
                               short_title=eu_short_title(ac, fetched.title),
                               source_url=fetched.source_url,
                               status_date=derive_status_date(ac, fetched.title))
                    db.add(act)
                    await db.flush()
                    db.add(BillText(bill_id=act.id, text=fetched.full_text, char_len=len(fetched.full_text)))
                    to_classify.append(act.id)
                    summary["acts_added"] += 1
                act.eu_procedure = act.eu_procedure or proc
                p.adopted_as_bill_id = act.id
                p.ce_relevant = False
                note = f"adopted as {ac} (procedure {proc or 'unknown'}); proposal hidden {datetime.date.today()}"
                p.compliance_details = {**(p.compliance_details or {}), "_linked": note}
                summary["linked"] += 1
                summary["pairs"].append((p.bill_number, ac))
            await db.commit()

        if classify and to_classify:
            async with AsyncSessionLocal() as db:
                acts = list((await db.execute(select(Bill).where(Bill.id.in_(to_classify)))).scalars().all())
                await ClassificationPipeline().run(db, acts, skip_keyword_filter=True)

    log.info("eurlex_links_done", **{k: v for k, v in summary.items() if k != "pairs"})
    return summary

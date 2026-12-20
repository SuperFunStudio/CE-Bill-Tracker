"""Pluggable foreign national-law ingestion — the multi-country generalization of the EU spike.

EUR-Lex (app/ingestion/eurlex.py) proved the curated-enacted-law pattern: discover a relevant slice
of a national/supranational corpus, fetch each act's full text, upsert a region-tagged bill + bill_text,
and let the region-aware Haiku classifier judge relevance at the confidence floor (bypassing the
US-tuned keyword gate). This module factors that pattern into a reusable base so each new jurisdiction
is just a subclass that knows how to (a) discover candidate law ids and (b) fetch one law's text.

  ForeignSourceClient   — abstract async client: httpx lifecycle + `discover()` + `fetch()`.
  ForeignLaw            — normalized act (the cross-country analog of EurLexAct).
  sync_foreign()        — generic discover -> fetch -> upsert(bills+bill_texts) -> classify pipeline,
                          keyed on the generic `foreign_id` column, parameterized by the client's region.

First adapter: JapanEgovClient over the e-Gov 法令API (laws.e-gov.go.jp) — free, no key, full-text XML.
UK (legislation.gov.uk API) and South Korea (law.go.kr Open API) are the next intended subclasses.

Each act becomes a region=<XX> bill keyed on foreign_id="<REGION>:<source>:<id>", with full text in
bill_texts. `state` = region for national law; a sub-national client (see ForeignSourceClient.
subnational — BC, Ontario, NSW, …) stamps a namespaced code ("CA-BC") so federations break into the
sub-national tier. Driver: scripts/ingest_foreign.py. Not wired into the US IngestionCoordinator loop.
"""
from __future__ import annotations

import asyncio
import datetime
import functools
import html
import io
import json
import re
import socket
import ssl
import zipfile
from abc import ABC, abstractmethod
from dataclasses import dataclass, field
from pathlib import Path
from urllib.parse import quote

import httpx
import structlog

from app.ingestion.scope_topics import discovery_terms as scope_terms, keep_regex as scope_keep
from app.ingestion.law_ids import primary_identifier
from app.ingestion.fold import fold_into

log = structlog.get_logger()

_BROWSER_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/124.0 Safari/537.36"
    )
}

_SCRIPT_STYLE_RE = re.compile(r"<(script|style)\b[^>]*>.*?</\1>", re.S | re.I)
_TAG_RE = re.compile(r"<[^>]+>")
# Collapse runs of horizontal whitespace, incl. the JP full-width space (　) and the non-breaking
# space (\xa0) that pervades European legal XML/HTML — otherwise tokens glue together oddly.
_WS_RE = re.compile(r"[ \t\xa0  　]+")
_BLANKLINES_RE = re.compile(r"\n{3,}")
# Some sources embed binary attachments (PDFs/diagrams/forms) as base64 inside the document — e.g.
# Japan's e-Gov XML inlines 添付ファイル as base64, bloating one ELV ordinance to 1.75M chars of binary
# and blowing past Postgres's tsvector size limit on bill_texts. Legal prose never has 300-char unbroken
# base64 runs, so drop them; the actual statutory text is preserved.
_B64_BLOB_RE = re.compile(r"[A-Za-z0-9+/]{300,}={0,2}")


def _strip_tags(raw: str) -> str:
    """Strip XML/HTML tags to plain text and collapse whitespace (incl. the JP full-width space)."""
    text = _TAG_RE.sub(" ", raw)
    text = html.unescape(text)  # decode &amp; &#211; &nbsp; etc. (tags already removed first)
    text = _B64_BLOB_RE.sub(" ", text)  # drop embedded base64 attachment blobs
    text = _WS_RE.sub(" ", text)
    text = "\n".join(line.strip() for line in text.splitlines())
    return _BLANKLINES_RE.sub("\n\n", text).strip()


def _pdf_to_text(data: bytes, max_pages: int = 120) -> str:
    """Extract plain text from a PDF byte string (pypdf). Caps pages so a giant consolidated law
    (LatAm gazette PDFs run 30–120pp) doesn't blow the time budget — the Haiku excerpt only reads the
    head anyway. Returns "" on any parse failure (the caller drops thin/empty bodies)."""
    try:
        from pypdf import PdfReader

        reader = PdfReader(io.BytesIO(data))
        parts = [(page.extract_text() or "") for page in reader.pages[:max_pages]]
    except Exception as e:  # pypdf raises a variety of types on malformed PDFs
        log.warning("pdf_parse_failed", error=str(e))
        return ""
    return _strip_tags("\n".join(parts))


# Postgres errors if a single string fed to to_tsvector exceeds 1048575 bytes. Large consolidated
# acts (e.g. Austria's Abfallwirtschaftsgesetz ~1.04M chars) can cross it once UTF-8 multibyte chars
# are counted, so cap stored full text below the limit (with margin) — the lost tail is statute detail
# the Haiku excerpt never reaches anyway; full-text search just won't index the very end of giant acts.
_TSVECTOR_BYTE_LIMIT = 1_000_000


def cap_for_tsvector(text: str) -> str:
    """Truncate text so its UTF-8 encoding stays under the Postgres tsvector byte limit."""
    if len(text.encode("utf-8")) <= _TSVECTOR_BYTE_LIMIT:
        return text
    # Trim by characters until under the byte budget (cheap: most text is near 1 byte/char).
    cut = _TSVECTOR_BYTE_LIMIT
    while len(text[:cut].encode("utf-8")) > _TSVECTOR_BYTE_LIMIT:
        cut = int(cut * 0.95)
    return text[:cut]


# A DOCX is a zip whose word/document.xml holds the body as OOXML. Paragraphs are <w:p>, text runs
# <w:t>, tabs <w:tab/>, line breaks <w:br/>. Naively stripping every tag glues paragraphs together,
# so map the structural elements to whitespace FIRST, then reuse _strip_tags. Used by sources that
# only expose body text as a Word download (China flk, and — later — AU Victoria/ACT).
_DOCX_PARA_RE = re.compile(r"</w:p>", re.I)
_DOCX_BREAK_RE = re.compile(r"<w:(?:br|tab)\b[^>]*/?>", re.I)


_OLE_MAGIC = b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1"
_CFB_END, _CFB_FREE = 0xFFFFFFFE, 0xFFFFFFFF


def _cfb_streams(data: bytes) -> dict[str, bytes]:
    """Read the streams of an OLE compound file (the container of a legacy .doc), stdlib only.

    Header -> FAT (from the DIFAT) -> directory chain -> each stream, from the regular FAT or, below the
    mini-stream cutoff, from the mini FAT inside the root entry's stream. Returns {name: bytes}."""
    import struct

    ssize = 1 << struct.unpack_from("<H", data, 0x1E)[0]
    msize = 1 << struct.unpack_from("<H", data, 0x20)[0]
    n_fat, dir_start = struct.unpack_from("<II", data, 0x2C)
    cutoff, mfat_start, n_mfat, difat_start, n_difat = struct.unpack_from("<IIIII", data, 0x38)

    def sector(n):
        off = (n + 1) * ssize
        return data[off:off + ssize]

    difat = list(struct.unpack_from("<109I", data, 0x4C))
    nxt = difat_start
    for _ in range(n_difat):
        if nxt in (_CFB_END, _CFB_FREE):
            break
        ints = struct.unpack(f"<{ssize // 4}I", sector(nxt))
        difat += ints[:-1]
        nxt = ints[-1]
    fat = []
    for s in difat[:n_fat]:
        fat += struct.unpack(f"<{ssize // 4}I", sector(s))

    def chain(start):
        out, n, seen = [], start, set()
        while n not in (_CFB_END, _CFB_FREE) and n < len(fat) and n not in seen:
            seen.add(n)
            out.append(sector(n))
            n = fat[n]
        return b"".join(out)

    dirs = chain(dir_start)
    entries = []
    for i in range(0, len(dirs) - 127, 128):
        e = dirs[i:i + 128]
        nlen = struct.unpack_from("<H", e, 64)[0]
        name = e[:max(nlen - 2, 0)].decode("utf-16le", "replace")
        etype = e[66]
        start, size = struct.unpack_from("<II", e, 116)
        entries.append((name, etype, start, size))
    if not entries:
        return {}
    root_stream = chain(entries[0][2])
    mfat = []
    if n_mfat and mfat_start not in (_CFB_END, _CFB_FREE):
        raw = chain(mfat_start)
        mfat = list(struct.unpack(f"<{len(raw) // 4}I", raw))

    def mini_chain(start):
        out, n, seen = [], start, set()
        while n not in (_CFB_END, _CFB_FREE) and n < len(mfat) and n not in seen:
            seen.add(n)
            out.append(root_stream[n * msize:(n + 1) * msize])
            n = mfat[n]
        return b"".join(out)

    streams = {}
    for name, etype, start, size in entries[1:]:
        if etype == 2:  # stream
            streams[name] = (mini_chain(start) if size < cutoff else chain(start))[:size]
    return streams


_DOC_FIELD_CODE_RE = re.compile(r"\x13[^\x13\x14\x15]*\x14")  # a field's instruction text, up to its separator
_DOC_CONTROL_RE = re.compile(r"[\x00-\x08\x0e-\x1f]")


def doc_to_text(data: bytes) -> str:
    """Extract the main text of a legacy Word 97-2003 .doc (OLE compound file), stdlib only.

    The text lives in the WordDocument stream as pieces listed in the piece table (the Clx, located by
    fcClx/lcbClx in the FIB, stored in the 0Table or 1Table stream). A piece is either 8-bit cp1252
    ("compressed", bit 30 of its fc) or UTF-16LE: Chinese text is always the latter. flk serves older
    local regulations this way (2026-12-16: 6 of 55 China discovery hits were .doc)."""
    import struct

    try:
        streams = _cfb_streams(data)
        wd = streams["WordDocument"]
        flags = struct.unpack_from("<H", wd, 0x0A)[0]
        table = streams["1Table" if flags & 0x0200 else "0Table"]
        fc_clx, lcb_clx = struct.unpack_from("<II", wd, 0x01A2)
        clx = table[fc_clx:fc_clx + lcb_clx]
        i = 0
        while i < len(clx) and clx[i] == 0x01:  # skip Prc (property) blocks
            i += 3 + struct.unpack_from("<h", clx, i + 1)[0]
        if i >= len(clx) or clx[i] != 0x02:
            raise ValueError("no piece table")
        lcb = struct.unpack_from("<I", clx, i + 1)[0]
        plc = clx[i + 5:i + 5 + lcb]
        n = (lcb - 4) // 12
        cps = struct.unpack_from(f"<{n + 1}I", plc, 0)
        parts = []
        for k in range(n):
            fc = struct.unpack_from("<I", plc, 4 * (n + 1) + 8 * k + 2)[0]
            length = cps[k + 1] - cps[k]
            if fc & 0x40000000:
                off = (fc & 0x3FFFFFFF) // 2
                parts.append(wd[off:off + length].decode("cp1252", "replace"))
            else:
                parts.append(wd[fc:fc + 2 * length].decode("utf-16le", "replace"))
    except (KeyError, ValueError, IndexError, struct.error) as e:
        log.warning("doc_parse_failed", error=str(e))
        return ""
    text = "".join(parts)
    text = _DOC_FIELD_CODE_RE.sub("", text).replace("\x15", "").replace("\x13", "").replace("\x14", "")
    text = text.replace("\r", "\n").replace("\x07", "\t").replace("\x0b", "\n").replace("\x0c", "\n")
    return re.sub(r"\n{3,}", "\n\n", _DOC_CONTROL_RE.sub("", text)).strip()


def word_to_text(data: bytes) -> str:
    """DOCX or legacy .doc, by the file's magic bytes."""
    return doc_to_text(data) if data[:8] == _OLE_MAGIC else docx_to_text(data)


def docx_to_text(data: bytes) -> str:
    """Extract plain text from DOCX bytes (word/document.xml only; ignores headers/footnotes)."""
    try:
        with zipfile.ZipFile(io.BytesIO(data)) as zf:
            xml = zf.read("word/document.xml").decode("utf-8", "replace")
    except (zipfile.BadZipFile, KeyError, OSError) as e:
        log.warning("docx_parse_failed", error=str(e))
        return ""
    xml = _DOCX_BREAK_RE.sub(" ", xml)
    xml = _DOCX_PARA_RE.sub("\n", xml)
    return _strip_tags(xml)


@dataclass
class ForeignLaw:
    """A normalized enacted national law — the cross-country analog of EurLexAct."""

    source_id: str          # the source's native law id (e.g. e-Gov LawId "424AC0000000057")
    region: str             # ISO-ish region code: "JP", "GB", "KR", …
    title: str              # native-language official title
    full_text: str          # cleaned plain text of the law body (stored in bill_texts)
    source_url: str         # human-facing page on the official source
    english_label: str = "" # optional curated English name (seed list) — strong classifier signal
    status: str = "enacted" # national law in force
    source: str = "foreign" # source-system tag, e.g. "egov"; namespaces the foreign_id
    # Explicit enactment date, ONLY when the adapter obtains a real one from the source (most don't).
    # Left None, `resolved_status_date` derives a year-only date from the id/title so every law — incl.
    # future regions — still lands dated. Set this to override with a precise date. See law_dates.
    status_date: datetime.date | None = None
    # Date of the latest legislative step, for bill-tracking adapters (tracks_status). Enacted-law
    # adapters leave it None. Feeds the alert stale-action gate and the "recent activity" roundups.
    last_action_date: datetime.date | None = None
    # Sub-national code for THIS law ("UK-SCT", "IN-MH"), for an adapter whose laws span tiers (UK
    # devolved law, FAOLEX seeds for a state). Wins over the client's `subnational`. ISO 3166-2 form
    # with our country prefix; see app/geo/jurisdictions.py SUBNATIONAL.
    subnational: str | None = None

    @property
    def foreign_id(self) -> str:
        # Namespaced so ids never collide across regions/sources sharing one unique column.
        return f"{self.region}:{self.source}:{self.source_id}"

    @property
    def bill_number(self) -> str:
        # bills.bill_number is VARCHAR(50); a URL-shaped id (a CN_GOV seed on ndrc.gov.cn) is longer, so
        # fall back to its last path segment. The full id stays in foreign_id (VARCHAR(120)).
        if len(self.source_id) <= 50:
            return self.source_id
        return self.source_id.rstrip("/").rsplit("/", 1)[-1][:50]

    @property
    def summary(self) -> str:
        """Description fed to the classifier. Lead with the English label (if curated) + native title —
        that carries the most signal — then a slice of the body."""
        head = " — ".join(p for p in (self.english_label, self.title) if p)
        return (head + "\n\n" + self.full_text[:1500]).strip()

    @property
    def resolved_status_date(self) -> datetime.date | None:
        """Enactment date for the bill: the adapter's explicit date if it set one, else a year-only
        date derived from the id/title (same logic as the one-time backfill, so dates stay consistent).
        Derives from the English label first, then native title — the DB `title` sync_foreign stores."""
        from app.ingestion.law_dates import derive_status_date
        return self.status_date or derive_status_date(
            self.source_id, self.english_label or self.title)


class ForeignSourceClient(ABC):
    """Async base for a national-law source. Subclass + implement `discover()` and `fetch()`.

    Use as an async context manager (shares one httpx client across discover/fetch calls).
    """

    region: str = ""        # subclass sets, e.g. "JP"
    source: str = "foreign" # subclass sets, e.g. "egov"
    # Sub-national jurisdiction this client's laws belong to, as a NAMESPACED code ("CA-BC", "AU-NSW").
    # None (the default) = the client serves NATIONAL law, so the bill's `state` is just the region. A
    # federation's province/state client sets this, and every law it yields lands in that sub-national
    # tier (see the state= assignment in sync_foreign). Never a bare code — "WA" collides Western
    # Australia vs Washington; the namespaced form is collision-safe even in state-only aggregations.
    subnational: str | None = None
    # True for adapters that track bills IN PROGRESS (not enacted law). sync_foreign then re-fetches
    # every in-scope row of this source whose outcome isn't final, even when discovery no longer
    # returns it (keyword discovery only sees the newest N), so a bill's status keeps moving.
    tracks_status: bool = False

    def foreign_id_for(self, source_id: str) -> str:
        """The foreign_id a law with this source_id will be stored under (ForeignLaw.foreign_id).
        Override when the adapter's laws span several regions (law.region != self.region)."""
        return f"{self.region}:{self.source}:{source_id}"

    def __init__(self, timeout: float = 45.0):
        self._timeout = timeout
        self._client: httpx.AsyncClient | None = None

    async def __aenter__(self):
        self._client = httpx.AsyncClient(
            timeout=self._timeout, follow_redirects=True, headers=_BROWSER_HEADERS
        )
        return self

    async def __aexit__(self, *exc) -> None:
        if self._client:
            await self._client.aclose()

    @property
    def http(self) -> httpx.AsyncClient:
        assert self._client is not None, "use the client as an async context manager"
        return self._client

    @abstractmethod
    async def discover(self) -> list[tuple[str, str]]:
        """Return candidate (source_id, english_label) pairs for the EPR/circular-economy slice.

        Best-effort + over-inclusive by design (the Haiku confidence floor judges true relevance,
        exactly like the EUR-Lex SPARQL discovery). english_label is "" for keyword-discovered laws and
        a curated name for seed laws. A source hiccup must not raise — return what you have (or []).
        """

    @abstractmethod
    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        """Fetch one law's title + full text. Return None if the body can't be retrieved."""


# --------------------------------------------------------------------------------------------------
# Japan — e-Gov 法令API (https://laws.e-gov.go.jp/api/). Free, no key, full-text XML.
#   catalog:  GET /api/1/lawlists/1            -> every current law (LawId / LawName / LawNo)
#   law text: GET /api/1/lawdata/{LawId}       -> <LawFullText> with <LawTitle> + article text
# --------------------------------------------------------------------------------------------------

JP_API_BASE = "https://laws.e-gov.go.jp/api/1"
# Human-facing page for a law (LawId resolves directly on the e-Gov site).
JP_PAGE = "https://laws.e-gov.go.jp/law/{law_id}"

# Discovery keywords over the catalog's LawName — the JP analog of the US epr_keywords / EU EuroVoc
# pre-filter. Targets the resource-circulation / EPR cluster; broad terms (廃棄物=waste, 資源=resource)
# are intentionally included and the classifier sorts the noise (water/fishery/space "resources" etc.).
JP_DISCOVERY_KEYWORDS = list(scope_terms("JP"))  # generated from app/ingestion/scope_topics.py

# Curated canonical EPR / circular-economy acts — matched by exact LawName against the catalog so we
# carry an English label (strong classifier + UI signal) and guarantee inclusion regardless of keyword
# drift. The classifier still assigns instrument_type / material_categories itself.
JP_SEED_LAWS: list[dict] = [
    {"name": "使用済小型電子機器等の再資源化の促進に関する法律",
     "en": "Small Home Appliance Recycling Act", "material": "electronics"},
    {"name": "特定家庭用機器再商品化法",
     "en": "Home Appliance Recycling Act", "material": "electronics"},
    {"name": "資源の有効な利用の促進に関する法律",
     "en": "Act on Promotion of Effective Utilization of Resources", "material": "multi"},
    {"name": "容器包装に係る分別収集及び再商品化の促進等に関する法律",
     "en": "Containers and Packaging Recycling Act", "material": "packaging"},
    {"name": "プラスチックに係る資源循環の促進等に関する法律",
     "en": "Plastic Resource Circulation Act", "material": "plastics"},
    {"name": "使用済自動車の再資源化等に関する法律",
     "en": "End-of-Life Vehicle Recycling Act", "material": "vehicles"},
    {"name": "食品循環資源の再生利用等の促進に関する法律",
     "en": "Food Recycling Act", "material": "organics"},
    {"name": "建設工事に係る資材の再資源化等に関する法律",
     "en": "Construction Material Recycling Act", "material": "construction"},
    {"name": "太陽電池廃棄物の再資源化等の推進に関する法律",
     "en": "Solar Panel Waste Recycling Act", "material": "solar_panels"},
    {"name": "資源循環の促進のための再資源化事業等の高度化に関する法律",
     "en": "Act on the Advancement of Recycling Businesses, etc. for the Promotion of Resource Circulation", "material": "multi"},
    {"name": "廃棄物の処理及び清掃に関する法律",
     "en": "Waste Management and Public Cleansing Act", "material": "waste"},
]

# e-Gov LawId = era(1) + year(2) + type(2) + number. The type code at [3:5] is "AC" for a primary Act
# (法律), "CO" for a Cabinet Order (政令), "M5"/"M6"… for a Ministerial Ordinance (省令). We track only
# primary Acts — the JP analog of EUR-Lex ACT_TYPES="RLD" (top-level instruments, not the hundreds of
# implementing ordinances, which are a future obligations-layer detail, not statute-level tracking).
def _jp_is_act(law_id: str) -> bool:
    return len(law_id) >= 5 and law_id[3:5] == "AC"


def _jp_is_ordinance(law_id: str) -> bool:
    """Ministerial Ordinance (省令, type 'M…') or Cabinet Order (政令, 'CO') — the implementing
    obligations layer below the Acts (the JP analog of France's codified articles / EU implementing acts)."""
    return len(law_id) >= 5 and (law_id[3] == "M" or law_id[3:5] == "CO")


# Japanese era -> Gregorian base year (era year N = base + N - 1). e-Gov <Law> tags name the era; the
# LawId's leading digit is the era CODE (1=Meiji … 5=Reiwa), used as a fallback when the tag is absent.
_JP_ERA_BASE = {"Meiji": 1868, "Taisho": 1912, "Showa": 1926, "Heisei": 1989, "Reiwa": 2019}
_JP_ERA_DIGIT = {"1": 1868, "2": 1912, "3": 1926, "4": 1989, "5": 2019}
_JP_LAW_TAG_RE = re.compile(r"<Law\b[^>]*>")


def jp_promulgation_date(raw_xml: str, law_id: str = "") -> "datetime.date | None":
    """Real promulgation date from the e-Gov <Law> root tag — <Law Era="Heisei" Year="24"
    PromulgateMonth="8" PromulgateDay="1"> -> 2012-08-01. Degrades to the era code + year encoded in the
    LawId (year-only, Jan 1) when the tag/day is missing. Gregorian year = era base + era year - 1."""
    base = jyear = mon = day = None
    m = _JP_LAW_TAG_RE.search(raw_xml or "")
    if m:
        tag = m.group(0)
        if e := re.search(r'Era="([^"]+)"', tag):
            base = _JP_ERA_BASE.get(e.group(1))
        if y := re.search(r'Year="(\d+)"', tag):
            jyear = int(y.group(1))
        if mo := re.search(r'PromulgateMonth="(\d+)"', tag):
            mon = int(mo.group(1))
        if da := re.search(r'PromulgateDay="(\d+)"', tag):
            day = int(da.group(1))
    if (base is None or jyear is None) and len(law_id) >= 3:  # fallback: era code + year in the LawId
        base = base or _JP_ERA_DIGIT.get(law_id[0])
        if jyear is None and law_id[1:3].isdigit():
            jyear = int(law_id[1:3])
    if not (base and jyear):
        return None
    g = base + jyear - 1
    for mm, dd in ((mon, day), (mon, 1), (1, 1)):  # degrade day -> month -> year on any invalid part
        try:
            return datetime.date(g, mm or 1, dd or 1)
        except ValueError:
            continue
    return None


# --- Shared status_date parsers for the per-source date capture in the adapters below. Each adapter
# extracts the raw date token from the document its fetch() ALREADY holds, then converts here. Most EU
# sources publish ISO YYYY-MM-DD; a few differ (LV/EE DD.MM.YYYY, BC "Month D, YYYY", FR epoch-ms). ---
_ISO_DATE_RE = re.compile(r"(\d{4})-(\d{2})-(\d{2})")
_DMY_DATE_RE = re.compile(r"(\d{2})\.(\d{2})\.(\d{4})")
_EN_MONTHS = {m: i for i, m in enumerate(
    ("january", "february", "march", "april", "may", "june", "july", "august",
     "september", "october", "november", "december"), 1)}
_EN_LONGDATE_RE = re.compile(r"([A-Za-z]+)\s+(\d{1,2}),\s+(\d{4})")


def _iso_to_date(s: str | None) -> "datetime.date | None":
    """First 'YYYY-MM-DD' in the string (handles ISO datetimes like '2019-03-12T22:00:00Z' too)."""
    m = _ISO_DATE_RE.search(s or "")
    if not m:
        return None
    try:
        return datetime.date(int(m[1]), int(m[2]), int(m[3]))
    except ValueError:
        return None


def _dmy_to_date(s: str | None) -> "datetime.date | None":
    """First 'DD.MM.YYYY' in the string (LV/EE gazette convention)."""
    m = _DMY_DATE_RE.search(s or "")
    if not m:
        return None
    try:
        return datetime.date(int(m[3]), int(m[2]), int(m[1]))
    except ValueError:
        return None


def _en_longdate_to_date(s: str | None) -> "datetime.date | None":
    """English 'Month D, YYYY' (BC Laws <deposited>)."""
    m = _EN_LONGDATE_RE.search(s or "")
    if not m or m[1].lower() not in _EN_MONTHS:
        return None
    try:
        return datetime.date(int(m[3]), _EN_MONTHS[m[1].lower()], int(m[2]))
    except ValueError:
        return None


def _epoch_ms_to_date(ms) -> "datetime.date | None":
    """Epoch-milliseconds (UTC) -> date (Légifrance dateDebut)."""
    if not isinstance(ms, (int, float)):
        return None
    try:
        return datetime.datetime.fromtimestamp(ms / 1000, tz=datetime.timezone.utc).date()
    except (ValueError, OverflowError, OSError):
        return None


# Drop obvious off-topic matches that share an EPR keyword: nuclear spent-fuel / reprocessing (使用済燃料,
# 原子力, 再処理, 廃炉) ride in on 使用済 ("used"); water/marine/space/mineral/genetic "resources" ride in
# on 資源. The seed list pins the statutes we always want regardless.
_JP_NAME_EXCLUDE = re.compile(
    r"(水産資源|海洋|宇宙資源|鉱物資源|遺伝資源|放射性|原子力|使用済燃料|再処理|廃炉)"
)
# Extra exclude for the ordinance layer: drop the purely procedural ordinances (inspection-officer ID
# card forms, report/registration form layouts) that match EPR keywords but carry no producer
# obligation — keep the product-specific 判断の基準 / 自主回収・再資源化 ordinances.
_JP_ORD_EXCLUDE = re.compile(r"(様式|身分を示す証明書|立入検査|証明書)")
_JP_LAWLIST_ITEM = re.compile(
    r"<LawId>([^<]+)</LawId>\s*<LawName>([^<]+)</LawName>", re.S
)
_JP_TITLE_RE = re.compile(r"<LawTitle\b[^>]*>([^<]+)</LawTitle>")


class JapanEgovClient(ForeignSourceClient):
    """e-Gov 法令API adapter. Enacted Japanese law, full-text XML, no API key required."""

    region = "JP"
    source = "egov"

    async def _catalog(self) -> list[tuple[str, str]]:
        """Return (LawId, LawName) for every current law (lawlists category 1)."""
        resp = await self.http.get(f"{JP_API_BASE}/lawlists/1")
        resp.raise_for_status()
        return _JP_LAWLIST_ITEM.findall(resp.text)

    async def discover(self) -> list[tuple[str, str]]:
        try:
            catalog = await self._catalog()
        except (httpx.HTTPError, ValueError) as e:
            log.warning("jp_catalog_failed", error=str(e))
            return []

        # Resolve seed names -> ids from the catalog (carry English labels), then add keyword hits.
        by_name = {name: law_id for law_id, name in catalog}
        out: dict[str, str] = {}  # law_id -> english_label ("" for keyword-only)
        for seed in JP_SEED_LAWS:
            law_id = by_name.get(seed["name"])
            if law_id:
                out[law_id] = seed["en"]
            else:
                log.warning("jp_seed_not_in_catalog", name=seed["name"])

        for law_id, name in catalog:
            if law_id in out:
                continue
            if not _jp_is_act(law_id):  # primary Acts (法律) only — skip ordinances/cabinet orders
                continue
            if _JP_NAME_EXCLUDE.search(name):
                continue
            if any(kw in name for kw in JP_DISCOVERY_KEYWORDS):
                out.setdefault(law_id, "")

        log.info("jp_discovered", total=len(out), seeded=sum(1 for v in out.values() if v))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            resp = await self.http.get(f"{JP_API_BASE}/lawdata/{source_id}")
            resp.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("jp_fetch_failed", law_id=source_id, error=str(e))
            return None

        raw = resp.text
        # The API wraps the result; Code != 0 means the law id wasn't served.
        if "<Code>0</Code>" not in raw:
            log.warning("jp_fetch_nonzero", law_id=source_id)
            return None

        title_m = _JP_TITLE_RE.search(raw)
        title = title_m.group(1).strip() if title_m else (english_label or source_id)
        # Body text: strip XML from the <LawBody> region (fall back to whole payload).
        body_start = raw.find("<LawBody")
        body = raw[body_start:] if body_start != -1 else raw
        full_text = _strip_tags(body)
        if len(full_text) < 100:
            log.warning("jp_thin_text", law_id=source_id, chars=len(full_text))
            return None

        return ForeignLaw(
            source_id=source_id,
            region=self.region,
            source=self.source,
            title=title,
            full_text=full_text,
            source_url=JP_PAGE.format(law_id=source_id),
            english_label=english_label,
            status_date=jp_promulgation_date(raw, source_id),  # real promulgation date from <Law> tag
        )


class JapanEgovOrdinanceClient(JapanEgovClient):
    """The Japanese implementing-obligations layer: ministerial ordinances (省令) + cabinet orders (政令)
    that carry the product-specific take-back / recycling criteria (mobile batteries, PCs, TVs, washers,
    …). Region="JP", source="egov" (composes with the Acts; foreign_id keyed on the unique LawId).
    Inherits _catalog()/fetch(); only discovery differs (ordinance types + the procedural-noise filter)."""

    async def discover(self) -> list[tuple[str, str]]:
        try:
            catalog = await self._catalog()
        except (httpx.HTTPError, ValueError) as e:
            log.warning("jp_catalog_failed", error=str(e))
            return []
        out: dict[str, str] = {}
        for law_id, name in catalog:
            if not _jp_is_ordinance(law_id):
                continue
            if _JP_NAME_EXCLUDE.search(name) or _JP_ORD_EXCLUDE.search(name):
                continue
            if any(kw in name for kw in JP_DISCOVERY_KEYWORDS):
                out.setdefault(law_id, "")
        log.info("jp_ord_discovered", total=len(out))
        return list(out.items())


# --------------------------------------------------------------------------------------------------
# France — Légifrance API via PISTE (https://api.piste.gouv.fr/dila/legifrance/lf-engine-app).
# Unlike Japan's open API, Légifrance requires OAuth2 client-credentials (free PISTE registration);
# the public HTML is a 403-walled JS SPA, so the API is the only viable path. We track France's
# national circular-economy statutes that go BEYOND the EU directives (the AGEC law's repairability /
# durability index, anti-planned-obsolescence, French REP filières) — region="FR", distinct from the
# EU acts (region="EU"). Seed-first like EUR-Lex; /search-based discovery is the next enhancement.
# --------------------------------------------------------------------------------------------------

LF_OAUTH_URL = "https://oauth.piste.gouv.fr/api/oauth/token"
LF_API_BASE = "https://api.piste.gouv.fr/dila/legifrance/lf-engine-app"
# Human-facing page for a JORF text (loi/décret published in the Journal Officiel).
LF_PAGE = "https://www.legifrance.gouv.fr/jorf/id/{cid}"

# Curated French national circular-economy texts, keyed by JORFTEXT cid (the consult/jorf input). These
# are the statutes/décrets layered ON TOP of EU law — AGEC is the flagship (repairability index →
# durability index, REP scheme expansion, anti-obsolescence). The seed guarantees the marquee texts;
# discover() (the /search path below) finds the rest of the REP-filière décrets dynamically. All cids
# below were verified live via the Légifrance /search API. Bad/expired cids simply skip on fetch.
FR_SEED_LAWS: list[dict] = [
    {"cid": "JORFTEXT000041553759",
     "en": "Law No. 2020-105 on the fight against waste and the circular economy (AGEC)"},
    {"cid": "JORFTEXT000042837821",
     "en": "Décret 2020-1757 — indice de réparabilité (repairability index)"},
    {"cid": "JORFTEXT000042575740",
     "en": "Décret 2020-1455 — réforme de la responsabilité élargie du producteur (REP reform)"},
    {"cid": "JORFTEXT000047483124",
     "en": "Loi 2023-305 — fusion des filières REP (REP scheme consolidation)"},
    {"cid": "JORFTEXT000050749111",
     "en": "Décret 2024-1166 — institution d'une filière REP"},
    {"cid": "JORFTEXT000037547946",
     "en": "Law No. 2018-938 of 30 October 2018 for balanced commercial relations in the agricultural and food sector and healthy, sustainable and accessible food for all (EGalim)"},
]

# Circular-economy / EPR search phrases for /search discovery — the FR analog of EUR-Lex's EuroVoc
# concepts. typeRecherche TOUS_LES_MOTS_DANS_UN_CHAMP (all words present in the field = AND) keeps
# precision high (~15 hits/phrase vs ~450 for any-word); champ TITLE narrows to texts whose TITLE is
# about the topic (vs full-text mentions). Over-discovers; Haiku judges relevance at the confidence
# floor (curated-source path). (phrase, typeChamp).
FR_ALL_FIELD_TERMS = ['indice de réparabilité', 'indice de durabilité', 'pièces détachées']  # full-text phrases; title terms come from scope_topics
FR_DISCOVERY_TERMS: list[tuple[str, str]]  = [(t, "TITLE") for t in scope_terms("FR")] + [(t, "ALL") for t in FR_ALL_FIELD_TERMS]
LF_LODA_FOND = "LODA_DATE"          # Lois/Ordonnances/Décrets/Arrêtés corpus
LF_SEARCH_NATURES = ["LOI", "DECRET"]   # statute + implementing-decree level (skip the many arrêtés)
LF_SEARCH_PAGESIZE = 50

# Article/section text in the consult/jorf response lives under these keys (HTML content). We collect
# them recursively rather than hard-coding the nesting, so the parser survives schema drift.
_LF_TEXT_KEYS = ("content", "texte", "texteHtml")


def _lf_collect_text(node, out: list[str]) -> None:
    """Recursively gather article/section text from a Légifrance consult response (any nesting)."""
    if isinstance(node, dict):
        num = node.get("num")
        for key in _LF_TEXT_KEYS:
            val = node.get(key)
            if isinstance(val, str) and val.strip():
                out.append((f"Article {num}\n" if num else "") + _strip_tags(val))
        for v in node.values():
            if isinstance(v, (dict, list)):
                _lf_collect_text(v, out)
    elif isinstance(node, list):
        for item in node:
            _lf_collect_text(item, out)


class LegifranceClient(ForeignSourceClient):
    """Légifrance/PISTE adapter. France national law, OAuth2 client-credentials (free PISTE account)."""

    region = "FR"
    source = "legifrance"

    def __init__(self, timeout: float = 45.0):
        super().__init__(timeout)
        self._token: str | None = None

    async def _piste_post(self, url: str, **kw) -> httpx.Response:
        """POST to PISTE, backing off on 429. PISTE's free tier throttles bursts (the wraps_dips dive hit
        429 twice on code articles); honour Retry-After, else wait 2/4/8 s, then return the last response
        so the caller's raise_for_status reports it."""
        for wait in (2.0, 4.0, 8.0, None):
            r = await self.http.post(url, **kw)
            if r.status_code != 429 or wait is None:
                return r
            ra = r.headers.get("Retry-After", "")
            delay = float(ra) if ra.replace(".", "", 1).isdigit() else wait
            log.info("legifrance_429_backoff", url=url, delay=min(delay, 30.0))
            await asyncio.sleep(min(delay, 30.0))
        return r

    async def _ensure_token(self) -> str | None:
        """Fetch (and cache) a PISTE bearer token. Returns None if credentials aren't configured."""
        from app.config import settings

        if self._token:
            return self._token
        cid, secret = settings.legifrance_client_id, settings.legifrance_client_secret
        if not (cid and secret):
            log.warning("legifrance_no_credentials")  # FR ingest disabled until creds are set
            return None
        try:
            resp = await self.http.post(
                LF_OAUTH_URL,
                data={
                    "grant_type": "client_credentials",
                    "client_id": cid,
                    "client_secret": secret,
                    "scope": "openid",
                },
            )
            resp.raise_for_status()
            self._token = resp.json().get("access_token")
        except (httpx.HTTPError, ValueError) as e:
            log.warning("legifrance_token_failed", error=str(e))
            return None
        return self._token

    async def _search(self, phrase: str, champ: str) -> list[str]:
        """Run one /search query, return the JORFTEXT cids of LOI/DECRET hits (consult/jorf-compatible)."""
        from datetime import datetime, timezone

        token = await self._ensure_token()
        if not token:
            return []
        now_ms = int(datetime.now(timezone.utc).timestamp() * 1000)
        body = {
            "fond": LF_LODA_FOND,
            "recherche": {
                "champs": [{
                    "typeChamp": champ,
                    "criteres": [{"typeRecherche": "TOUS_LES_MOTS_DANS_UN_CHAMP", "valeur": phrase,
                                  "operateur": "ET"}],
                    "operateur": "ET",
                }],
                "filtres": [
                    {"facette": "NATURE", "valeurs": LF_SEARCH_NATURES},
                    {"facette": "DATE_VERSION", "singleDate": now_ms},
                ],
                "pageNumber": 1,
                "pageSize": LF_SEARCH_PAGESIZE,
                "operateur": "ET",
                "sort": "PERTINENCE",
                "typePagination": "DEFAUT",
            },
        }
        try:
            resp = await self._piste_post(
                f"{LF_API_BASE}/search", json=body,
                headers={"Authorization": f"Bearer {token}", "Accept": "application/json"},
            )
            resp.raise_for_status()
            data = resp.json()
        except (httpx.HTTPError, ValueError) as e:
            log.warning("legifrance_search_failed", phrase=phrase, error=str(e))
            return []
        cids: list[str] = []
        for res in data.get("results") or []:
            for t in res.get("titles") or []:
                cid = t.get("cid")
                if cid and cid.startswith("JORFTEXT"):
                    cids.append(cid)
        return cids

    async def discover(self) -> list[tuple[str, str]]:
        """Seed (curated, English-labelled) UNION /search discovery across the CE phrase set.
        Mirrors EUR-Lex (SEED_ACTS ∪ SPARQL). Returns (cid, english_label) — label is "" for
        search-discovered texts; Haiku judges their relevance at the confidence floor."""
        out: dict[str, str] = {s["cid"]: s["en"] for s in FR_SEED_LAWS}
        for phrase, champ in FR_DISCOVERY_TERMS:
            for cid in await self._search(phrase, champ):
                out.setdefault(cid, "")
        log.info("fr_discovered", total=len(out), seeded=sum(1 for v in out.values() if v))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        token = await self._ensure_token()
        if not token:
            return None
        try:
            resp = await self._piste_post(
                f"{LF_API_BASE}/consult/jorf",
                json={"textCid": source_id},
                headers={"Authorization": f"Bearer {token}", "Accept": "application/json"},
            )
            resp.raise_for_status()
            data = resp.json()
        except (httpx.HTTPError, ValueError) as e:
            log.warning("legifrance_fetch_failed", cid=source_id, error=str(e))
            return None

        title = (data.get("title") or "").strip() or english_label or source_id
        parts: list[str] = []
        _lf_collect_text(data, parts)
        full_text = "\n\n".join(parts).strip()
        if len(full_text) < 100:
            log.warning("legifrance_thin_text", cid=source_id, chars=len(full_text))
            return None

        return ForeignLaw(
            source_id=source_id,
            region=self.region,
            source=self.source,
            title=title,
            full_text=full_text,
            source_url=LF_PAGE.format(cid=source_id),
            english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# United Kingdom — legislation.gov.uk API (open, no key, crawling explicitly permitted; 3000 req/5min).
# RESTful URI scheme: append /data.feed (Atom search results) or /data.xml (CLML full text) to any
# legislation URI. We track UK-ORIGIN law only (ukpga = Public General Acts, uksi = Statutory
# Instruments) and deliberately exclude `eur` (retained/assimilated EU law) — that's already covered by
# EUR-Lex. Region="UK" (matches REGION_LABELS). Seed ∪ title-search discovery, mirroring FR.
# --------------------------------------------------------------------------------------------------

UK_BASE = "https://www.legislation.gov.uk"
# UK-origin primary law + statutory instruments, INCLUDING the devolved nations (Scotland's Deposit
# Return Scheme & Circular Economy (Scotland) Act, Welsh packaging/waste law, NI). Excludes `eur`
# (retained EU law — covered by EUR-Lex). asp/asc/anaw/nia = devolved Acts; ssi/wsi/nisr = devolved SIs.
UK_ALLOWED_TYPES = ("ukpga", "uksi", "asp", "ssi", "asc", "anaw", "wsi", "nia", "nisr")
UK_TYPE_FILTER = "+".join(UK_ALLOWED_TYPES)
UK_MAX_PAGES = 3  # Atom feed returns 20/page; walk a few pages so high-volume terms aren't truncated.

# Seed: marquee UK circular-economy instruments by {type}/{year}/{number} path (verified live).
UK_SEED_LAWS: list[dict] = [
    {"path": "ukpga/2021/30", "en": "Environment Act 2021"},
    {"path": "uksi/2024/1332", "en": "Producer Responsibility Obligations (Packaging and Packaging Waste) Regulations 2024"},
    {"path": "uksi/2013/3113", "en": "Waste Electrical and Electronic Equipment Regulations 2013"},
    {"path": "uksi/2009/890", "en": "Waste Batteries and Accumulators Regulations 2009"},
    {"path": "uksi/2003/2635", "en": "End-of-Life Vehicles Regulations 2003"},
]

# Title-search phrases (precise, title-scoped) — the UK analog of FR_DISCOVERY_TERMS / EuroVoc.
UK_DISCOVERY_TERMS = list(scope_terms("UK"))  # generated from app/ingestion/scope_topics.py

_UK_ENTRY_RE = re.compile(r"<entry>(.*?)</entry>", re.S)
_UK_ID_RE = re.compile(r"<id>https?://www\.legislation\.gov\.uk/id/([a-z]+/\d+/\d+)</id>")
_UK_TITLE_RE = re.compile(r"<title>(.*?)</title>", re.S)
_UK_DCTITLE_RE = re.compile(r"<dc:title>(.*?)</dc:title>", re.S)
_UK_EXTENT_RE = re.compile(r'RestrictExtent="([^"]*)"')

# legislation.gov.uk types made by a devolved legislature or minister apply in that nation only.
UK_NATION_BY_TYPE = {"asp": "UK-SCT", "ssi": "UK-SCT",
                     "asc": "UK-WLS", "anaw": "UK-WLS", "mwa": "UK-WLS", "wsi": "UK-WLS",
                     "nia": "UK-NIR", "nisr": "UK-NIR", "nisi": "UK-NIR", "apni": "UK-NIR"}
_UK_TITLE_NATION = (("(England)", "UK-ENG"), ("(Wales)", "UK-WLS"), ("(Scotland)", "UK-SCT"),
                    ("(Northern Ireland)", "UK-NIR"))
_UK_EXTENT_NATION = {"E": "UK-ENG", "W": "UK-WLS", "S": "UK-SCT", "N.I.": "UK-NIR"}


def uk_nation(path: str, title: str = "", extent: str | None = None) -> str | None:
    """The UK nation an instrument applies to, or None for UK-wide (or Great Britain, or England and
    Wales) law. A devolved type decides it; a UK instrument counts as one nation's when its title says
    so ("... (England) Regulations 2023") or its extent is that nation alone. The title test comes
    first because extent is where a law forms part of the law, not where it applies: the England
    single-use plastics ban (uksi/2023/982) extends to England and Wales but applies in England only."""
    nation = UK_NATION_BY_TYPE.get((path or "").split("/")[0])
    if nation:
        return nation
    for marker, code in _UK_TITLE_NATION:
        if marker in (title or ""):
            return code
    return _UK_EXTENT_NATION.get((extent or "").strip())


class UKLegislationClient(ForeignSourceClient):
    """legislation.gov.uk adapter. UK enacted law/SIs, open API, CLML full-text XML, no key."""

    region = "UK"
    source = "leggov"

    async def _search_titles(self, phrase: str) -> list[tuple[str, str]]:
        """Title-search one phrase over UK_ALLOWED_TYPES (paginated); return (path, title) for
        non-revoked hits."""
        from urllib.parse import quote

        out: list[tuple[str, str]] = []
        for page in range(1, UK_MAX_PAGES + 1):
            url = f"{UK_BASE}/{UK_TYPE_FILTER}/data.feed?title={quote(phrase)}&page={page}"
            try:
                resp = await self.http.get(url)
                resp.raise_for_status()
            except httpx.HTTPError as e:
                log.warning("uk_search_failed", phrase=phrase, page=page, error=str(e))
                break
            entries = _UK_ENTRY_RE.findall(resp.text)
            if not entries:
                break  # no more results
            for entry in entries:
                m = _UK_ID_RE.search(entry)
                if not m:
                    continue
                path = m.group(1)
                if path.split("/")[0] not in UK_ALLOWED_TYPES:
                    continue
                tm = _UK_TITLE_RE.search(entry)
                title = _strip_tags(tm.group(1)) if tm else ""
                if "(revoked)" in title.lower():  # skip repealed instruments
                    continue
                out.append((path, title))
            if len(entries) < 20:
                break  # last page (feed page size is 20)
        return out

    async def discover(self) -> list[tuple[str, str]]:
        """Seed (English-labelled) ∪ title-search discovery. Returns (path, english_label); label is
        "" for search-discovered laws (Haiku judges relevance at the confidence floor)."""
        out: dict[str, str] = {s["path"]: s["en"] for s in UK_SEED_LAWS}
        for phrase in UK_DISCOVERY_TERMS:
            for path, _title in await self._search_titles(phrase):
                out.setdefault(path, "")
        log.info("uk_discovered", total=len(out), seeded=sum(1 for v in out.values() if v))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            resp = await self.http.get(f"{UK_BASE}/{source_id}/data.xml")
            resp.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("uk_fetch_failed", path=source_id, error=str(e))
            return None

        raw = resp.text
        tm = _UK_DCTITLE_RE.search(raw)
        title = _strip_tags(tm.group(1)) if tm else (english_label or source_id)
        # Strip from the <Body> onward (skip the heavy CLML metadata header); fall back to whole doc.
        body_start = raw.find("<Body")
        full_text = _strip_tags(raw[body_start:] if body_start != -1 else raw)
        if len(full_text) < 100:
            log.warning("uk_thin_text", path=source_id, chars=len(full_text))
            return None

        em = _UK_EXTENT_RE.search(raw[:8000])
        return ForeignLaw(
            source_id=source_id,
            region=self.region,
            source=self.source,
            title=title,
            full_text=full_text,
            source_url=f"{UK_BASE}/{source_id}",
            english_label=english_label,
            subnational=uk_nation(source_id, title, em.group(1) if em else None),
        )


# --------------------------------------------------------------------------------------------------
# France — codified layer. The REP filières' substance lives in the Code de l'environnement (articles
# L541-10 et seq.), NOT just the standalone décrets the LegifranceClient above captures. This is the
# legislative core a French producer's obligations rest on. Same PISTE API/auth; different consult path
# (/search over the CODE_DATE fond → /consult/getArticle per article). Region="FR" (composes with the
# décrets), source="legifrance-code" (separate foreign_id namespace).
# --------------------------------------------------------------------------------------------------

CENV_NAME = "Code de l'environnement"
# Search phrases (within the Code de l'environnement) that surface the REP / circular-economy cluster.
FR_CODE_TERMS = ["responsabilité élargie producteur", "éco-organisme", "économie circulaire"]
# Article-number prefixes to keep — L541-10* is the REP filière core ("et seq."). Broaden later to the
# rest of the L541 chapter (objectives, prevention, consumer info/labeling) if desired.
FR_CODE_PREFIXES = ("L541-10",)
# Individual articles outside the REP core, kept whatever the search returns: article number ->
# (French subject for the title, English label). Resolved by number at discovery, because the LEGIARTI
# id changes with every amended version.
FR_CODE_SEED_ARTICLES = {
    "L541-15-7": ("contenants pour emporter les restes et vente à emporter",
                  "France Code de l'environnement — restaurants must provide reusable or recyclable "
                  "containers for leftovers on request (doggy bag); takeaway may use the customer's own "
                  "container"),
    "L541-21-1": ("tri à la source des biodéchets",
                  "France Code de l'environnement — mandatory source separation of bio-waste (food waste) "
                  "for all producers, businesses included, since 31 Dec 2023"),
}
FR_CODE_PAGESIZE = 50
FR_CODE_MAX_PAGES = 6


def _walk_extracts(node, out: dict[str, str]) -> None:
    """Recursively collect {article_number: LEGIARTI} from a CODE /search result (nested sections)."""
    if isinstance(node, dict):
        for a in (node.get("extracts") or node.get("articles") or []):
            num = a.get("title") or a.get("num")
            aid = a.get("id") or a.get("cid")
            if num and aid:
                out[num] = aid
        for s in (node.get("sections") or []):
            _walk_extracts(s, out)
    elif isinstance(node, list):
        for x in node:
            _walk_extracts(x, out)


class LegifranceCodeClient(LegifranceClient):
    """Légifrance code-article adapter (Code de l'environnement REP articles). Inherits PISTE OAuth."""

    region = "FR"
    source = "legifrance-code"

    async def _search_code(self, term: str, page: int) -> dict:
        from datetime import datetime, timezone

        token = await self._ensure_token()
        if not token:
            return {}
        now_ms = int(datetime.now(timezone.utc).timestamp() * 1000)
        body = {
            "fond": "CODE_DATE",
            "recherche": {
                "champs": [{"typeChamp": "ALL", "criteres": [
                    {"typeRecherche": "TOUS_LES_MOTS_DANS_UN_CHAMP", "valeur": term, "operateur": "ET"}],
                    "operateur": "ET"}],
                "filtres": [{"facette": "NOM_CODE", "valeurs": [CENV_NAME]},
                            {"facette": "DATE_VERSION", "singleDate": now_ms}],
                "pageNumber": page, "pageSize": FR_CODE_PAGESIZE, "operateur": "ET",
                "sort": "PERTINENCE", "typePagination": "DEFAUT",
            },
        }
        try:
            r = await self._piste_post(
                f"{LF_API_BASE}/search", json=body,
                headers={"Authorization": f"Bearer {token}", "Accept": "application/json"},
            )
            r.raise_for_status()
            return r.json()
        except (httpx.HTTPError, ValueError) as e:
            log.warning("fr_code_search_failed", term=term, page=page, error=str(e))
            return {}

    async def _resolve_article(self, num: str) -> str | None:
        """LEGIARTI id of the in-force version of a Code de l'environnement article, by its number."""
        from datetime import datetime, timezone

        token = await self._ensure_token()
        if not token:
            return None
        body = {
            "fond": "CODE_DATE",
            "recherche": {
                "champs": [{"typeChamp": "NUM_ARTICLE", "criteres": [
                    {"typeRecherche": "EXACTE", "valeur": num, "operateur": "ET"}], "operateur": "ET"}],
                "filtres": [{"facette": "NOM_CODE", "valeurs": [CENV_NAME]},
                            {"facette": "DATE_VERSION",
                             "singleDate": int(datetime.now(timezone.utc).timestamp() * 1000)}],
                "pageNumber": 1, "pageSize": 5, "operateur": "ET",
                "sort": "PERTINENCE", "typePagination": "ARTICLE",
            },
        }
        try:
            r = await self._piste_post(
                f"{LF_API_BASE}/search", json=body,
                headers={"Authorization": f"Bearer {token}", "Accept": "application/json"},
            )
            r.raise_for_status()
            found: dict[str, str] = {}
            _walk_extracts((r.json() or {}).get("results") or [], found)
        except (httpx.HTTPError, ValueError) as e:
            log.warning("fr_code_resolve_failed", num=num, error=str(e))
            return None
        return found.get(num)

    async def discover(self) -> list[tuple[str, str]]:
        self._artid: dict[str, str] = {}  # source_id -> LEGIARTI (for fetch)
        nums: dict[str, str] = {}          # article number -> LEGIARTI
        for num in FR_CODE_SEED_ARTICLES:
            if aid := await self._resolve_article(num):
                nums[num] = aid
        for term in FR_CODE_TERMS:
            for page in range(1, FR_CODE_MAX_PAGES + 1):
                data = await self._search_code(term, page)
                if not (data.get("results") or []):
                    break
                before = len(nums)
                for res in data["results"]:
                    _walk_extracts(res, nums)
                if len(nums) == before and page > 1:
                    break  # no new articles on this page — extracts exhausted
        out: dict[str, str] = {}
        for num, aid in nums.items():
            if num in FR_CODE_SEED_ARTICLES or any(num.startswith(p) for p in FR_CODE_PREFIXES):
                sid = f"cenv/{num}"
                self._artid[sid] = aid
                out[sid] = FR_CODE_SEED_ARTICLES.get(num, ("", ""))[1]
        log.info("fr_code_discovered", kept=len(out), scanned=len(nums))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        aid = getattr(self, "_artid", {}).get(source_id)
        if not aid:
            log.warning("fr_code_no_artid", source_id=source_id)
            return None
        token = await self._ensure_token()
        if not token:
            return None
        try:
            r = await self._piste_post(
                f"{LF_API_BASE}/consult/getArticle", json={"id": aid},
                headers={"Authorization": f"Bearer {token}", "Accept": "application/json"},
            )
            r.raise_for_status()
            article = (r.json() or {}).get("article") or {}
        except (httpx.HTTPError, ValueError) as e:
            log.warning("fr_code_fetch_failed", source_id=source_id, error=str(e))
            return None
        if article.get("etat") not in (None, "VIGUEUR"):  # in-force articles only
            return None
        text = _strip_tags(article.get("texteHtml") or article.get("texte") or "")
        if len(text) < 50:
            log.warning("fr_code_thin", source_id=source_id, chars=len(text))
            return None
        num = article.get("num") or source_id
        subject, seed_label = FR_CODE_SEED_ARTICLES.get(
            num, ("responsabilité élargie du producteur",
                  # Consistent English EPR framing so Haiku has signal even on short codified articles.
                  "France Code de l'environnement — Extended Producer Responsibility (REP) provision"))
        return ForeignLaw(
            source_id=source_id,
            region=self.region,
            source=self.source,
            title=f"Code de l'environnement, article {num} ({subject})",
            full_text=text,
            source_url=f"https://www.legifrance.gouv.fr/codes/article_lc/{aid}",
            english_label=seed_label,
            status_date=_epoch_ms_to_date(article.get("dateDebut")),  # current-version start (epoch ms)
        )


# --------------------------------------------------------------------------------------------------
# Germany — gesetze-im-internet.de (Bundesamt für Justiz / juris). Free, no key. A single TOC sitemap
# lists every federal law; each law's full text is a per-law XML inside a .zip (gii-norm DTD). Same
# curated-enacted-law pattern as JP/UK — the wrinkle is the ZIP-per-law fetch.
#   catalog:  GET /gii-toc.xml          -> <item><title>..</title><link>../{slug}/xml.zip</link></item>
#   law text: GET /{slug}/xml.zip       -> one <dokumente> XML (norms = the §§ articles)
# --------------------------------------------------------------------------------------------------

DE_BASE = "https://www.gesetze-im-internet.de"
DE_TOC = f"{DE_BASE}/gii-toc.xml"
DE_PAGE = DE_BASE + "/{slug}/"

# Marquee German EPR / circular-economy statutes, pinned by slug with an English label (guaranteed
# inclusion + strong classifier/UI signal), exactly like the JP/UK seed lists.
DE_SEED_LAWS: list[dict] = [
    {"slug": "verpackg", "en": "Packaging Act (VerpackG)"},
    {"slug": "elektrog_2015", "en": "Electrical and Electronic Equipment Act (ElektroG)"},
    {"slug": "battg", "en": "Batteries Act (BattG)"},
    {"slug": "battdg", "en": "Batteries Implementation Act (BattDG)"},
    {"slug": "krwg", "en": "Circular Economy Act (KrWG)"},
    {"slug": "altautov", "en": "End-of-Life Vehicles Ordinance (AltfahrzeugV)"},
    {"slug": "ewkfondsg", "en": "Single-Use Plastics Fund Act (EWKFondsG)"},
    {"slug": "ewkverbotsv", "en": "Single-Use Plastics Ban Ordinance (EWKVerbotsV)"},
    {"slug": "ewkkennzv", "en": "Single-Use Plastics Marking Ordinance (EWKKennzV)"},
    {"slug": "elektrostoffv", "en": "Hazardous Substances in EEE Ordinance (ElektroStoffV)"},
    {"slug": "altholzv", "en": "Waste Wood Ordinance (AltholzV)"},
    {"slug": "bioabfv", "en": "Bio-Waste Ordinance (BioAbfV)"},
    {"slug": "gewabfv_2017",
     "en": "Commercial Waste Ordinance (GewAbfV) — separate collection of commercial bio-waste, incl. "
           "food waste from restaurants, with documentation"},
]

# TOC title sweep (German analog of UK_DISCOVERY_TERMS): precise EPR/circular-economy compound terms.
# "elektro" alone is unusable — the federal corpus is full of "elektronische Akte(nführung)"
# e-government law — so match the full compounds and exclude that cluster + other keyword riders
# (radioactive-waste "Verpackung", BEV fast-charging "Batterie", tomato-seed "Verpackung").
DE_DISCOVERY_TERMS = list(scope_terms("DE"))  # generated from app/ingestion/scope_topics.py
DE_NAME_EXCLUDE = re.compile(
    r"(elektronische[nr]? Akt|elektromagnet|Elektrizit|Besoldung|radioaktiv|Kernkraft|"
    r"Schnelllad|Saatgut|Tomaten)", re.I
)
_DE_ITEM_RE = re.compile(r"<item>\s*<title>(.*?)</title>\s*<link>(.*?)</link>\s*</item>", re.S)
_DE_KURZUE_RE = re.compile(r"<kurzue>(.*?)</kurzue>", re.S)
_DE_LANGUE_RE = re.compile(r"<langue>(.*?)</langue>", re.S)
_DE_JURABK_RE = re.compile(r"<jurabk>(.*?)</jurabk>", re.S)
_DE_TEXTDATEN_RE = re.compile(r"<textdaten>(.*?)</textdaten>", re.S)
# Ausfertigungsdatum (date of execution/enactment) — element TEXT in the gii-norm metadaten block.
_DE_AUSF_RE = re.compile(r"<ausfertigung-datum[^>]*>(\d{4}-\d{2}-\d{2})</ausfertigung-datum>")


class GermanyGiiClient(ForeignSourceClient):
    """gesetze-im-internet.de adapter. German federal enacted law, full-text XML (zipped), no key."""

    region = "DE"
    source = "gii"

    async def _toc(self) -> list[tuple[str, str]]:
        """Return (slug, title) for every federal law in the TOC sitemap."""
        resp = await self.http.get(DE_TOC)
        resp.raise_for_status()
        # The TOC is mislabeled UTF-8 but is actually ISO-8859-1 — decode as latin-1 so the German
        # keyword sweep sees real umlauts. (The per-law XML inside the zips IS valid UTF-8.)
        text = resp.content.decode("latin-1")
        out: list[tuple[str, str]] = []
        for title, link in _DE_ITEM_RE.findall(text):
            slug = link.rstrip("/").split("/")[-2]  # .../{slug}/xml.zip
            out.append((slug, title.strip()))
        return out

    async def discover(self) -> list[tuple[str, str]]:
        try:
            toc = await self._toc()
        except (httpx.HTTPError, ValueError) as e:
            log.warning("de_toc_failed", error=str(e))
            return []
        out: dict[str, str] = {s["slug"]: s["en"] for s in DE_SEED_LAWS}
        for slug, title in toc:
            if slug in out:
                continue
            if DE_NAME_EXCLUDE.search(title):
                continue
            low = title.lower()
            if any(term in low for term in DE_DISCOVERY_TERMS):
                out.setdefault(slug, "")
        log.info("de_discovered", total=len(out), seeded=sum(1 for v in out.values() if v))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        import io
        import zipfile

        try:
            resp = await self.http.get(f"{DE_BASE}/{source_id}/xml.zip")
            resp.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("de_fetch_failed", slug=source_id, error=str(e))
            return None
        try:
            zf = zipfile.ZipFile(io.BytesIO(resp.content))
            xml_name = next((n for n in zf.namelist() if n.endswith(".xml")), None)
            if xml_name is None:
                log.warning("de_no_xml_in_zip", slug=source_id)
                return None
            raw = zf.read(xml_name).decode("utf-8", "replace")
        except (zipfile.BadZipFile, ValueError, KeyError) as e:
            log.warning("de_unzip_failed", slug=source_id, error=str(e))
            return None

        tm = _DE_KURZUE_RE.search(raw) or _DE_LANGUE_RE.search(raw) or _DE_JURABK_RE.search(raw)
        title = _strip_tags(tm.group(1)) if tm else (english_label or source_id)
        # Body: the long title (<langue>) leads, then every <textdaten> block (the §§ article text +
        # preamble). Fall back to the whole doc if the structure is unexpected.
        lm = _DE_LANGUE_RE.search(raw)
        parts = [lm.group(1)] if lm else []
        parts.extend(_DE_TEXTDATEN_RE.findall(raw))
        full_text = _strip_tags("\n\n".join(parts)) if parts else _strip_tags(raw)
        if len(full_text) < 100:
            log.warning("de_thin_text", slug=source_id, chars=len(full_text))
            return None

        dm = _DE_AUSF_RE.search(raw)
        return ForeignLaw(
            source_id=source_id,
            region=self.region,
            source=self.source,
            title=title,
            full_text=full_text,
            source_url=DE_PAGE.format(slug=source_id),
            english_label=english_label,
            status_date=_iso_to_date(dm.group(1)) if dm else None,  # Ausfertigungsdatum (enactment)
        )


# --------------------------------------------------------------------------------------------------
# Netherlands — wetten.overheid.nl / KOOP. Open, no key. SRU catalog (BWB collection) + a per-law
# manifest that points at the latest consolidated "toestand" XML. Archetype A.
#   discover: GET {SRU}?x-connection=BWB&query=overheidbwb.titel=<term>  -> BWBR ids + titles
#   law text: GET {REPO}/{BWBR}/manifest.xml (_latestItem) -> GET that toestand XML
# --------------------------------------------------------------------------------------------------

NL_SRU = "https://zoekservice.overheid.nl/sru/Search"
NL_REPO = "https://repository.officiele-overheidspublicaties.nl/bwb"
NL_PAGE = "https://wetten.overheid.nl/{bwb}"
NL_MAXREC = 30  # per discovery term

NL_SEED_LAWS: list[dict] = [
    {"bwb": "BWBR0035711", "en": "Packaging Management Decree 2014 (Besluit beheer verpakkingen 2014)"},
    # Found by the wraps_dips dive (2026-12-15): SRU discovery missed it, so it's seeded directly.
    {"bwb": "BWBR0046477", "en": "Single-Use Plastic Products Regulation (Regeling kunststofproducten "
                                 "voor eenmalig gebruik) — cups and food containers"},
]
# Dutch title-search terms (the NL analog of UK_DISCOVERY_TERMS). EPR lives in AMvBs/regelingen under
# the Wet milieubeheer; these compound terms keep the slice tight (Haiku judges the rest).
NL_DISCOVERY_TERMS = list(scope_terms("NL"))  # generated from app/ingestion/scope_topics.py
_NL_REC_RE = re.compile(
    r"<dcterms:identifier>(BWBR\d+)</dcterms:identifier>\s*<dcterms:title>(.*?)</dcterms:title>", re.S
)
_NL_LATEST_RE = re.compile(r'_latestItem="([^"]+)"')
# Work-level (first) <metadata><datum_inwerkingtreding> = the law's original entry-into-force date.
_NL_IWT_RE = re.compile(r"<metadata>\s*<datum_inwerkingtreding>(\d{4}-\d{2}-\d{2})</datum_inwerkingtreding>")
# The citeertitel element holds the short title but inlines a <meta-data> block after it.
_NL_CITEER_RE = re.compile(r"<citeertitel[^>]*>(.*?)(?:<meta-data>|</citeertitel>)", re.S)


class NetherlandsBwbClient(ForeignSourceClient):
    """wetten.overheid.nl adapter. Dutch consolidated law (BWB), SRU discovery + toestand XML, no key."""

    region = "NL"
    source = "bwb"

    async def discover(self) -> list[tuple[str, str]]:
        from urllib.parse import quote

        out: dict[str, str] = {s["bwb"]: s["en"] for s in NL_SEED_LAWS}
        for term in NL_DISCOVERY_TERMS:
            url = (f"{NL_SRU}?version=1.2&operation=searchRetrieve&x-connection=BWB"
                   f"&maximumRecords={NL_MAXREC}&query=overheidbwb.titel={quote(term)}")
            try:
                resp = await self.http.get(url)
                resp.raise_for_status()
            except httpx.HTTPError as e:
                log.warning("nl_search_failed", term=term, error=str(e))
                continue
            for bwb, _title in _NL_REC_RE.findall(resp.text):
                out.setdefault(bwb, "")
        log.info("nl_discovered", total=len(out), seeded=sum(1 for v in out.values() if v))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        base = f"{NL_REPO}/{source_id}"
        try:
            m = await self.http.get(f"{base}/manifest.xml")
            m.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("nl_manifest_failed", bwb=source_id, error=str(e))
            return None
        # Work-level <metadata> holds the ORIGINAL entry-into-force (first match), closest to enactment;
        # per-<expression> copies are the later consolidated-version dates.
        im = _NL_IWT_RE.search(m.text)
        lm = _NL_LATEST_RE.search(m.text)
        if not lm:
            log.warning("nl_no_latest", bwb=source_id)
            return None
        try:
            x = await self.http.get(f"{base}/{lm.group(1)}")
            x.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("nl_text_failed", bwb=source_id, error=str(e))
            return None
        cm = _NL_CITEER_RE.search(x.text)
        title = _strip_tags(cm.group(1)) if cm else (english_label or source_id)
        full_text = _strip_tags(x.text)
        if len(full_text) < 100:
            log.warning("nl_thin_text", bwb=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source, title=title,
            full_text=full_text, source_url=NL_PAGE.format(bwb=source_id), english_label=english_label,
            status_date=_iso_to_date(im.group(1)) if im else None,  # original datum_inwerkingtreding
        )


# --------------------------------------------------------------------------------------------------
# Spain — BOE "Legislación Consolidada" open-data API. Open, no key. Per-norm REST (structured XML).
# Curated seed of the marquee EPR Royal Decrees (no clean full-text search endpoint). Archetype A.
#   law text: GET {API}/{BOE-A-id}/texto  (full consolidated XML);  /metadatos -> <titulo>
# --------------------------------------------------------------------------------------------------

ES_API = "https://www.boe.es/datosabiertos/api/legislacion-consolidada/id/{id}"
ES_PAGE = "https://www.boe.es/buscar/act.php?id={id}"
ES_SEED_LAWS: list[dict] = [
    {"id": "BOE-A-2022-5809", "en": "Law 7/2022 on waste and contaminated soil for a circular economy"},
    {"id": "BOE-A-2022-22690", "en": "Royal Decree 1055/2022 on packaging and packaging waste"},
    {"id": "BOE-A-2015-1762", "en": "Royal Decree 110/2015 on waste electrical and electronic equipment"},
    {"id": "BOE-A-2008-2387", "en": "Royal Decree 106/2008 on batteries and accumulators"},
    {"id": "BOE-A-2021-5868", "en": "Royal Decree 265/2021 on end-of-life vehicles"},
    {"id": "BOE-A-2025-17186", "en": "Royal Decree 712/2025 on end-of-life tyres"},
    {"id": "BOE-A-2006-9832", "en": "Royal Decree 679/2006 on the management of used industrial oils"},
    {"id": "BOE-A-2024-21709", "en": "Royal Decree 1093/2024 on single-use tobacco-filter product waste"},
]
_ES_TITULO_RE = re.compile(r"<titulo>(.*?)</titulo>", re.S)


class SpainBoeClient(ForeignSourceClient):
    """BOE Legislación Consolidada adapter. Spanish national EPR law, structured XML, no key."""

    region = "ES"
    source = "boe"

    async def discover(self) -> list[tuple[str, str]]:
        # No clean full-text search endpoint — curated marquee EPR set (framework + packaging/WEEE/
        # batteries Royal Decrees). Broaden by adding BOE-A ids as new stream decrees land.
        log.info("es_discovered", total=len(ES_SEED_LAWS), seeded=len(ES_SEED_LAWS))
        return [(s["id"], s["en"]) for s in ES_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        hdr = {"Accept": "application/xml"}
        title = english_label or source_id
        try:
            meta = await self.http.get(f"{ES_API.format(id=source_id)}/metadatos", headers=hdr)
            if meta.status_code == 200:
                tm = _ES_TITULO_RE.search(meta.text)
                if tm:
                    title = _strip_tags(tm.group(1))
            txt = await self.http.get(f"{ES_API.format(id=source_id)}/texto", headers=hdr)
            txt.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("es_fetch_failed", id=source_id, error=str(e))
            return None
        full_text = _strip_tags(txt.text)
        if len(full_text) < 100:
            log.warning("es_thin_text", id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source, title=title,
            full_text=full_text, source_url=ES_PAGE.format(id=source_id), english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# Chile — Ley Chile (Biblioteca del Congreso Nacional). Open, no key. Per-norm structured XML by
# idNorma. Ley 20.920 (Ley REP) is the LatAm flagship; it enumerates all six priority products.
#   law text: GET {API}?opt=7&idNorma=<id>  (Norma XML; <TituloNorma>, derogado attr)
# --------------------------------------------------------------------------------------------------

CL_API = "https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma={id}"
CL_PAGE = "https://www.bcn.cl/leychile/navegar?idNorma={id}"
CL_SEED_LAWS: list[dict] = [
    {"id": "1090894", "en": "Law No. 20.920 Establishing a Framework for Waste Management, Extended Producer Responsibility and Promotion of Recycling (Ley REP)"},
    {"id": "1154847", "en": "Decree 8/2019 establishing collection and recovery targets and other associated obligations for tires"},
    {"id": "1157019", "en": "Decree 12/2020 establishing collection and recovery targets and other associated obligations for packaging"},
    {"id": "1223902", "en": "Decree 22/2025 establishing collection and recovery targets and other associated obligations for batteries and electrical and electronic equipment"},
    {"id": "1208163", "en": "Decree 47/2023 establishing collection and recovery targets and other associated obligations for lubricant oils"},
    {"id": "1109335", "en": "Decree 7/2017 approving the Recycling Fund Regulation (Reglamento del Fondo para el Reciclaje)"},
    # Single-use plastics law (wraps_dips, 2026-12-15). Art. 3 was replaced by Ley 21.847 (D.O. 2026-11-09);
    # as of 2026-12-15 LeyChile's consolidated 21.368 did not yet carry that amendment, and 21.847's own
    # idNorma isn't known (the dive's lookup 401'd; LeyChile's search is now a JS app). Add it when found.
    {"id": "1163603", "en": "Law No. 21.368 regulating the supply of single-use plastics and plastic bottles "
                            "(dine-in ban on single-use tableware, takeaway rules)"},
]
_CL_TITULO_RE = re.compile(r"<TituloNorma>(.*?)</TituloNorma>", re.S)
_CL_DEROGADO_RE = re.compile(r'derogado="([^"]+)"')
_CL_FECHAPUB_RE = re.compile(r'fechaPublicacion="(\d{4}-\d{2}-\d{2})"')  # Diario Oficial publication


class ChileLeychileClient(ForeignSourceClient):
    """Ley Chile (BCN) adapter. Chilean national law, structured XML by idNorma, no key."""

    region = "CL"
    source = "leychile"

    async def discover(self) -> list[tuple[str, str]]:
        # Curated seed (the comprehensive Ley REP framework). Expand with the stream-specific REP
        # supreme decrees' idNormas as they're confirmed.
        log.info("cl_discovered", total=len(CL_SEED_LAWS), seeded=len(CL_SEED_LAWS))
        return [(s["id"], s["en"]) for s in CL_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        # LeyChile sheds load with an intermittent 401 (a law that fails one request loads on another, the
        # same minute; 2026-12-16), so back off and retry instead of dropping the law.
        for attempt in range(5):
            try:
                r = await self.http.get(CL_API.format(id=source_id))
                if r.status_code in (401, 429, 503) and attempt < 4:
                    log.warning("cl_throttled", id=source_id, status=r.status_code, attempt=attempt + 1)
                    await asyncio.sleep(8.0 * (attempt + 1))
                    continue
                r.raise_for_status()
                break
            except httpx.HTTPError as e:
                log.warning("cl_fetch_failed", id=source_id, error=str(e))
                return None
        dm = _CL_DEROGADO_RE.search(r.text)
        if dm and dm.group(1) != "no derogado":  # skip repealed norms
            log.warning("cl_derogado", id=source_id)
            return None
        tm = _CL_TITULO_RE.search(r.text)
        title = _strip_tags(tm.group(1)) if tm else (english_label or source_id)
        full_text = _strip_tags(r.text)
        if len(full_text) < 100:
            log.warning("cl_thin_text", id=source_id, chars=len(full_text))
            return None
        pm = _CL_FECHAPUB_RE.search(r.text)
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source, title=title,
            full_text=full_text, source_url=CL_PAGE.format(id=source_id), english_label=english_label,
            status_date=_iso_to_date(pm.group(1)) if pm else None,  # fechaPublicacion
        )


# --------------------------------------------------------------------------------------------------
# Sweden — Riksdagen open data (SFS). Open, no key. Documented REST: a dokumentlista catalog + a
# per-document text endpoint. Archetype A.
#   discover: GET {LIST}?sok=<term>&doktyp=sfs&utformat=json  -> sfs ids + titles
#   law text: GET {DOC}/{id}.html  (-> <title> + body)
# --------------------------------------------------------------------------------------------------

SE_LIST = "https://data.riksdagen.se/dokumentlista/"
SE_DOC = "https://data.riksdagen.se/dokument/{id}.html"
SE_PAGE = "https://data.riksdagen.se/dokument/{id}"
# Title source. The .html endpoint returns a document FRAGMENT with no <title> tag, so _SE_TITLE_RE
# never matched and every non-seeded law fell back to its own id — 30 rows shipped titled
# "sfs-2021-1000". This metadata endpoint carries the official name in `titel`
# ("Förordning (2021:1000) om producentansvar för våtservetter"). See scripts/repair_law_titles.py,
# which backfilled the rows that landed before this was fixed.
SE_META = "https://data.riksdagen.se/dokumentstatus/{id}.json"
SE_MAXREC = 40

SE_SEED_LAWS: list[dict] = [
    {"id": "sfs-2022-1274", "en": "Ordinance (2022:1274) on producer responsibility for packaging"},
    {"id": "sfs-2022-1276", "en": "Ordinance (2022:1276) on producer responsibility for electrical equipment"},
    {"id": "sfs-2023-133", "en": "Ordinance (2023:133) on producer responsibility for tyres"},
    {"id": "sfs-2023-132", "en": "Ordinance (2023:132) on producer responsibility for cars"},
]
SE_DISCOVERY_TERMS = list(scope_terms("SE"))  # generated from app/ingestion/scope_topics.py  # producer responsibility (precise Swedish compound)
_SE_TITLE_RE = re.compile(r"<title>(.*?)</title>", re.S)


class SwedenRiksdagenClient(ForeignSourceClient):
    """Riksdagen open-data adapter. Swedish SFS ordinances, REST catalog + per-doc HTML, no key."""

    region = "SE"
    source = "sfs"

    async def discover(self) -> list[tuple[str, str]]:
        from urllib.parse import quote

        out: dict[str, str] = {s["id"]: s["en"] for s in SE_SEED_LAWS}
        for term in SE_DISCOVERY_TERMS:
            url = f"{SE_LIST}?sok={quote(term)}&doktyp=sfs&utformat=json&sz={SE_MAXREC}"
            try:
                resp = await self.http.get(url)
                resp.raise_for_status()
                docs = (resp.json().get("dokumentlista") or {}).get("dokument") or []
            except (httpx.HTTPError, ValueError) as e:
                log.warning("se_search_failed", term=term, error=str(e))
                continue
            for d in docs:
                did = d.get("id")
                if did:
                    out.setdefault(did, "")
        log.info("se_discovered", total=len(out), seeded=sum(1 for v in out.values() if v))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            r = await self.http.get(SE_DOC.format(id=source_id))
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("se_fetch_failed", id=source_id, error=str(e))
            return None
        full_text = _strip_tags(r.text)
        if len(full_text) < 100:
            log.warning("se_thin_text", id=source_id, chars=len(full_text))
            return None
        # Official name from the metadata endpoint; the <title> scrape is kept only as a fallback for
        # the day riksdagen changes shape again, and the id remains the last resort.
        title = await self._fetch_title(source_id)
        if not title:
            tm = _SE_TITLE_RE.search(r.text)
            title = _strip_tags(tm.group(1)) if tm else (english_label or source_id)
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source, title=title,
            full_text=full_text, source_url=SE_PAGE.format(id=source_id), english_label=english_label,
        )

    async def _fetch_title(self, source_id: str) -> str:
        """The law's official Swedish name, or "" if the metadata endpoint can't supply one."""
        try:
            r = await self.http.get(SE_META.format(id=source_id))
            r.raise_for_status()
            titel = ((r.json().get("dokumentstatus") or {}).get("dokument") or {}).get("titel")
        except (httpx.HTTPError, ValueError, AttributeError) as e:
            log.warning("se_title_fetch_failed", id=source_id, error=str(e))
            return ""
        return (titel or "").strip()


# --------------------------------------------------------------------------------------------------
# Ireland — electronic Irish Statute Book (eISB). Open, no key, English. No catalog API: address acts
# by their ELI URI with a format suffix. EPR lives in Statutory Instruments (transposing EU dirs).
#   law text: GET {BASE}/{eli-path}/print  (full HTML; <title> = official name)
# --------------------------------------------------------------------------------------------------

IE_BASE = "https://www.irishstatutebook.ie"
IE_PAGE = IE_BASE + "/{path}"
IE_SEED_LAWS: list[dict] = [
    {"path": "eli/2024/si/33/made/en", "en": "Separate Collection (Deposit Return Scheme) Regulations 2024"},
    {"path": "eli/2014/si/149/made/en", "en": "EU (Waste Electrical and Electronic Equipment) Regulations 2014"},
    {"path": "eli/2014/si/283/made/en", "en": "EU (Batteries and Accumulators) Regulations 2014"},
    {"path": "eli/2014/si/282/made/en", "en": "EU (Packaging) Regulations 2014"},
    {"path": "eli/2014/si/281/made/en", "en": "EU (End-of-Life Vehicles) Regulations 2014"},
    {"path": "eli/2007/si/798/made/en", "en": "Waste Management (Packaging) Regulations 2007"},
]
_IE_TITLE_RE = re.compile(r"<title>(.*?)</title>", re.S)


class IrelandEisbClient(ForeignSourceClient):
    """electronic Irish Statute Book adapter. Irish enacted law/SIs, full-text HTML via ELI URIs, no key."""

    region = "IE"
    source = "eisb"

    async def discover(self) -> list[tuple[str, str]]:
        # Seed-only (no catalog API): the marquee EPR Statutory Instruments by ELI path. fetch() drops
        # any that 404. Discover more SI numbers via gov.ie/EPA EPR pages, then add here.
        log.info("ie_discovered", total=len(IE_SEED_LAWS), seeded=len(IE_SEED_LAWS))
        return [(s["path"], s["en"]) for s in IE_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            r = await self.http.get(f"{IE_BASE}/{source_id}/print")
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("ie_fetch_failed", path=source_id, error=str(e))
            return None
        tm = _IE_TITLE_RE.search(r.text)
        title = _strip_tags(tm.group(1)) if tm else (english_label or source_id)
        full_text = _strip_tags(r.text)
        if len(full_text) < 100:
            log.warning("ie_thin_text", path=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source, title=title,
            full_text=full_text, source_url=IE_PAGE.format(path=source_id), english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# Austria — RIS (Rechtsinformationssystem). Open, no key. The OGD REST API indexes consolidated
# federal law at the §-fragment level (each § is a "BrKons" doc), so we don't crawl fragments — we
# seed each EPR law's Gesetzesnummer (looked up once via the API) and fetch the whole consolidated act
# in one GET via GeltendeFassung.wxe. Archetype A.
#   law text: GET GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=<gn>  (whole consolidated HTML)
# --------------------------------------------------------------------------------------------------

AT_FASSUNG = "https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer={gn}"
AT_PAGE = AT_FASSUNG  # the GeltendeFassung page is also the human-facing view
# Landesrecht seeds carry `abfrage` (RIS's per-Land query: LrW = Vienna, LrOO = Upper Austria, ...),
# their state code `sub`, and a `date`: the earliest Inkrafttretensdatum from the RIS Landesrecht API,
# the same rule _kons_date applies to Bundesrecht (which its lookup alone covers).
AT_SEED_LAWS: list[dict] = [
    {"gn": "20000141", "abfrage": "LrW", "sub": "AT-9", "date": "1994-07-01",  # LGBl. 13/1994
     "en": "Vienna Waste Management Act (Wiener Abfallwirtschaftsgesetz) — § 10d reusable-only drinks "
           "and tableware at events (LGBl. 23/2020)"},
    {"gn": "20000574", "abfrage": "LrOO", "sub": "AT-4", "date": "2009-08-01",  # LGBl. 71/2009
     "en": "Upper Austria Waste Management Act 2009 (Oö. AWG 2009) — § 4a waste prevention at events, "
           "reusable drinks containers (LGBl. 86/2021)"},
    {"gn": "20002086", "en": "Waste Management Act 2002 (AWG 2002)"},
    {"gn": "20008902", "en": "Packaging Ordinance 2014 (Verpackungsverordnung 2014)"},
    {"gn": "20004052", "en": "Waste Electrical and Electronic Equipment Ordinance (Elektroaltgeräteverordnung)"},
    {"gn": "20005815", "en": "Batteries Ordinance (Batterienverordnung)"},
    {"gn": "20002302", "en": "End-of-Life Vehicles Ordinance (Altfahrzeugeverordnung)"},
]
# The GeltendeFassung HTML is RIS-chrome-wrapped; the consolidated law body lives in the content div.
_AT_BODY_RE = re.compile(r'<div[^>]*id="[Cc]ontent[^"]*"[^>]*>(.*)', re.S)


class AustriaRisClient(ForeignSourceClient):
    """RIS adapter. Austrian consolidated federal EPR law, whole-act HTML via GeltendeFassung, no key."""

    region = "AT"
    source = "ris"

    async def discover(self) -> list[tuple[str, str]]:
        # Seed-only: each EPR law's Gesetzesnummer (from the RIS OGD API). Broaden by looking up more
        # Gesetzesnummern (Altölverordnung, Deponieverordnung, …) and adding them here.
        log.info("at_discovered", total=len(AT_SEED_LAWS), seeded=len(AT_SEED_LAWS))
        return [(s["gn"], s["en"]) for s in AT_SEED_LAWS]

    async def _kons_date(self, gn: str) -> "datetime.date | None":
        """Enactment date from the RIS OGD API (the GeltendeFassung HTML carries no clean date). The
        BrKons metadata lists an Inkrafttretensdatum per §/version; the earliest is the Stammnorm's
        (original enactment). Falls back to the StammnormBgblnummer year ('159/2008' -> 2008)."""
        try:
            r = await self.http.get(
                "https://data.bka.gv.at/ris/api/v2.6/Bundesrecht",
                params={"Applikation": "BrKons", "Gesetzesnummer": gn})
            r.raise_for_status()
            body = r.text
        except httpx.HTTPError as e:
            log.warning("at_kons_failed", gn=gn, error=str(e))
            return None
        dates = re.findall(r'"Inkrafttretensdatum"\s*:\s*"(\d{4}-\d{2}-\d{2})"', body)
        if dates:
            return _iso_to_date(min(dates))
        ym = re.search(r'"StammnormBgblnummer"\s*:\s*"[^"]*?/(\d{4})"', body)  # year-only fallback
        return datetime.date(int(ym.group(1)), 1, 1) if ym else None

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        seed = next((s for s in AT_SEED_LAWS if s["gn"] == source_id), {})
        url = (AT_FASSUNG.replace("Abfrage=Bundesnormen", f"Abfrage={seed['abfrage']}")
               if seed.get("abfrage") else AT_FASSUNG).format(gn=source_id)
        try:
            r = await self.http.get(url)
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("at_fetch_failed", gn=source_id, error=str(e))
            return None
        # Strip the RIS page chrome to the content region when identifiable; else strip the whole page.
        bm = _AT_BODY_RE.search(r.text)
        full_text = _strip_tags(bm.group(1) if bm else r.text)
        if len(full_text) < 100:
            log.warning("at_thin_text", gn=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or f"RIS Bundesrecht {source_id}",
            full_text=full_text, source_url=url, english_label=english_label,
            status_date=(_iso_to_date(seed["date"]) if seed.get("date") else await self._kons_date(source_id)),
            subnational=seed.get("sub"),
        )


# --------------------------------------------------------------------------------------------------
# Brazil — Planalto (Casa Civil) ccivil_03 consolidated federal law. Open, no key. No live SRU
# (LexML's SRU moved/retired), so seed the marquee EPR instruments by their ccivil_03 path and fetch
# the consolidated HTML. NOTE: Planalto serves ISO-8859-1 (mislabeled), so decode latin-1. Archetype A.
#   law text: GET planalto.gov.br/ccivil_03/{path}  (consolidated HTML, latin-1)
# --------------------------------------------------------------------------------------------------

BR_BASE = "https://www.planalto.gov.br/ccivil_03"
BR_SEED_LAWS: list[dict] = [
    {"path": "_ato2007-2010/2010/lei/l12305.htm",
     "en": "Law 12.305/2010 — National Solid Waste Policy (PNRS)"},
    {"path": "_ato2019-2022/2022/decreto/D10936.htm",
     "en": "Decree 10.936/2022 regulating the National Solid Waste Policy"},
    {"path": "_ato2023-2026/2023/decreto/D11413.htm",
     "en": "Decree No. 11,413 of February 13, 2023 establishing reverse logistics recycling credit certificates"},
    {"path": "_ato2023-2026/2025/decreto/D12688.htm",
     "en": "Decree No. 12,688/2025 regulating Articles 32 and 33 of Law No. 12,305/2010 and establishing the reverse logistics system for plastic packaging"},
    {"path": "_ato2019-2022/2021/lei/L14260.htm",
     "en": "Law No. 14,260/2021 establishing incentives for the recycling industry"},
    # Planalto's firewall blocks non-browser clients (it answers 200 with an "Acesso Negado" page), so
    # this seed reads the Câmara's official copy instead; the path stays the foreign_id. start/end trim
    # the legin site chrome around the law text.
    {"path": "_ato2023-2026/2025/lei/L15224.htm", "date": "2025-09-30",
     "url": "https://www2.camara.leg.br/legin/fed/lei/2025/"
            "lei-15224-30-setembro-2025-798048-publicacaooriginal-176570-pl.html",
     "start": "Art. 1º", "end": "Este texto não substitui",
     "en": "Law 15.224/2025 — National Policy to Combat Food Loss and Waste (PNCPDA): voluntary food "
           "donation, donor liability shield, Selo Doador de Alimentos"},
]
_BR_SEED_BY_PATH = {s["path"]: s for s in BR_SEED_LAWS}
# Planalto's F5 firewall page ("Acesso Negado! Esta requisição foi bloqueada."), served with HTTP 200.
_BR_BLOCKED_RE = re.compile(r"Acesso Negado|requisi[çc][ãa]o foi bloqueada", re.I)


class BrazilPlanaltoClient(ForeignSourceClient):
    """Planalto ccivil_03 adapter. Brazilian consolidated federal EPR law, HTML (latin-1), no key."""

    region = "BR"
    source = "planalto"

    async def discover(self) -> list[tuple[str, str]]:
        # Seed-only (no live catalog API). Broaden by adding ccivil_03 paths for new EPR decrees.
        log.info("br_discovered", total=len(BR_SEED_LAWS), seeded=len(BR_SEED_LAWS))
        return [(s["path"], s["en"]) for s in BR_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        seed = _BR_SEED_BY_PATH.get(source_id, {})
        url = seed.get("url") or f"{BR_BASE}/{source_id}"
        try:
            r = await self.http.get(url)
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("br_fetch_failed", path=source_id, error=str(e))
            return None
        # Planalto is ISO-8859-1 but often mislabeled — latin-1 decode never raises and is correct here;
        # a mirror seed declares its own charset. Drop <script> blocks: Planalto's F5 bot-defense script
        # carries a per-request token, which otherwise lands in the stored text and reads as an amendment
        # on every refresh.
        html = r.text if seed.get("url") else r.content.decode("latin-1", "replace")
        full_text = _strip_tags(_SCRIPT_STYLE_RE.sub(" ", html))
        if _BR_BLOCKED_RE.search(full_text[:500]):
            # Never store the firewall page: it would overwrite the law's text on refresh.
            log.warning("br_blocked", path=source_id, url=url)
            return None
        if seed.get("start"):
            i = full_text.find(seed["start"])
            j = full_text.find(seed["end"], i) if seed.get("end") and i >= 0 else -1
            if i < 0:
                log.warning("br_markers_missing", path=source_id, url=url)
                return None
            full_text = full_text[i:j] if j > i else full_text[i:]
        if len(full_text) < 100:
            log.warning("br_thin_text", path=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=url, english_label=english_label, status_date=_iso_to_date(seed.get("date")),
        )


# --------------------------------------------------------------------------------------------------
# Brazil — Câmara dos Deputados, Dados Abertos REST API (dadosabertos.camara.leg.br/api/v2). Open, no
# key, JSON. LIVE discovery over proposições (bills) by keyword: Brazil's producer-responsibility lever
# is "responsabilidade compartilhada" / "logística reversa" via acordos setoriais, and those live in
# ordinary PLs, not just the enacted Planalto statutes. Co-exists with BrazilPlanaltoClient — this one
# carries source="camara" (foreign_id keyed on the proposição id). Proposições are bills in progress,
# so status follows statusProposicao.codSituacao (BR_CAMARA_SITUACAO) and tracked rows are re-fetched
# every run (tracks_status) until they reach a final outcome. Archetype A.
#   discover: GET /proposicoes?keywords=<term>&ordem=DESC&ordenarPor=id&itens=N  -> {dados:[{id,ementa}]}
#   bill text: GET /proposicoes/{id}  -> ementa + ementaDetalhada + keywords + statusProposicao
# --------------------------------------------------------------------------------------------------

BR_CAMARA_API = "https://dadosabertos.camara.leg.br/api/v2"
BR_CAMARA_PAGE = "https://www.camara.leg.br/propostas-legislativas/{id}"
# Portuguese discovery terms over the proposições full-text index. Lead with the high-precision
# statutory phrases (responsabilidade compartilhada, logística reversa, acordo setorial); the broader
# ones (economia circular, resíduos sólidos) are intentionally included and the Haiku floor sorts noise.
BR_CAMARA_TERMS = list(scope_terms("BR_CAMARA"))  # generated from app/ingestion/scope_topics.py
BR_CAMARA_PER_TERM = 60   # newest N proposições per term (DESC by id), deduped across terms
BR_CAMARA_MAX = 200       # overall discovery cap — bounds the Haiku classify spend per run
# statusProposicao.codSituacao -> canonical bill status (the US vocabulary, app/ingestion/coordinator.py,
# so the UI's enacted / pending / ended buckets work unchanged). Codes from the source's own list,
# GET /referencias/proposicoes/codSituacao (pulled 2026-10-30). Anything unlisted is still moving and
# maps to "introduced". "failed" = no longer moving: archived bills can be unarchived at the start of
# a legislature, which is why tracked rows keep being re-fetched (tracks_status).
BR_CAMARA_SITUACAO = {
    1140: "enacted",                                    # Transformado em Norma Jurídica
    937: "vetoed",                                      # Vetado totalmente
    1150: "passed", 1160: "passed", 1070: "passed",    # awaiting sanction / sent to the executive
    1294: "passed", 939: "passed",                      # awaiting promulgation / veto vote
    926: "passed_chamber", 1293: "passed_chamber",      # with, or on its way to, the Senate
    1303: "passed_chamber",
    907: "in_committee", 915: "in_committee", 928: "in_committee", 1170: "in_committee",
    1295: "in_committee", 1296: "in_committee", 1297: "in_committee", 1300: "in_committee",
    1380: "in_committee",                               # rapporteur / committee-opinion stages
    923: "failed", 930: "failed", 931: "failed",        # Arquivada / sent or awaiting the archive
    914: "failed", 940: "failed",
    941: "failed", 950: "failed", 1120: "failed",       # Recusado / withdrawn / returned to author
    1222: "failed", 1292: "failed", 1230: "failed",     # prejudged / lapsed / folded into a new bill
}


def br_camara_status(cod_situacao) -> str:
    """Canonical status for a Câmara proposição's situation code."""
    try:
        return BR_CAMARA_SITUACAO.get(int(cod_situacao), "introduced")
    except (TypeError, ValueError):
        return "introduced"


class BrazilCamaraClient(ForeignSourceClient):
    """Câmara dos Deputados Dados Abertos adapter. Brazilian federal bills (proposições) discovered
    live by keyword, JSON, no key. region="BR", source="camara" — co-exists with the Planalto
    consolidated-law adapter (source="planalto")."""

    region = "BR"
    source = "camara"
    tracks_status = True

    async def discover(self) -> list[tuple[str, str]]:
        from urllib.parse import quote

        out: dict[str, str] = {}  # proposição id -> "" (english label filled from detail at fetch)
        for term in BR_CAMARA_TERMS:
            url = (f"{BR_CAMARA_API}/proposicoes?keywords={quote(term)}"
                   f"&ordem=DESC&ordenarPor=id&itens={BR_CAMARA_PER_TERM}")
            try:
                resp = await self.http.get(url, headers={"Accept": "application/json"})
                resp.raise_for_status()
                dados = resp.json().get("dados") or []
            except (httpx.HTTPError, ValueError) as e:
                log.warning("br_camara_search_failed", term=term, error=str(e))
                continue
            for d in dados:
                pid = d.get("id")
                if pid:
                    out.setdefault(str(pid), "")
        candidates = list(out.items())[:BR_CAMARA_MAX]
        log.info("br_camara_discovered", total=len(candidates), terms=len(BR_CAMARA_TERMS))
        return candidates

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            resp = await self.http.get(f"{BR_CAMARA_API}/proposicoes/{source_id}",
                                       headers={"Accept": "application/json"})
            resp.raise_for_status()
            d = resp.json().get("dados") or {}
        except (httpx.HTTPError, ValueError) as e:
            log.warning("br_camara_fetch_failed", id=source_id, error=str(e))
            return None
        ementa = (d.get("ementa") or "").strip()
        if not ementa:
            log.warning("br_camara_no_ementa", id=source_id)
            return None
        tipo, numero, ano = d.get("siglaTipo") or "", d.get("numero") or "", d.get("ano") or ""
        # The ementa says what the bill does; the designation ("PL 3668/2021") identified nothing and
        # rendered as the whole title. normalize_titles.py adds an English title on top.
        title = ementa
        st = d.get("statusProposicao") or {}
        situacao = (st.get("descricaoSituacao") or "").strip()
        # Body for the classifier: official summary + detail + curated index keywords (high signal).
        parts = [
            f"{d.get('descricaoTipo') or tipo} {numero}/{ano}",
            ementa,
            (d.get("ementaDetalhada") or "").strip(),
            f"Palavras-chave: {d['keywords']}" if d.get("keywords") else "",
            f"Situação: {situacao}" if situacao else "",
        ]
        full_text = "\n\n".join(p for p in parts if p)
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=title, full_text=full_text, source_url=BR_CAMARA_PAGE.format(id=source_id),
            english_label=english_label, status=br_camara_status(st.get("codSituacao")),
            status_date=_iso_to_date(d.get("dataApresentacao")),  # real introduction date
            last_action_date=_iso_to_date(st.get("dataHora")),
        )


# --------------------------------------------------------------------------------------------------
# Brazil — Senado Federal Dados Abertos (legis.senado.leg.br/dadosabertos). The Senate half of the
# federal pipeline: bills that START in the Senate (PL 2524/2022, the plastics framework, is one), which
# the Câmara feed never sees until they are sent across. Only Senate-originated bills are kept
# (objetivo "Iniciadora"): a Câmara bill under Senate review ("Revisora") is already a source="camara"
# row. Status follows siglaSituacaoAtual (BR_SENADO_SITUACAO); tracked rows are re-fetched every run
# (tracks_status). Built on /processo — the older /materia/pesquisa service is deprecated. Archetype A.
#   discover: GET /processo?termo=<term>&tramitouLegislaturaAtual=S  -> [{id, identificacao, objetivo}]
#   bill text: GET /processo/{id}  -> ementa + indexação + classificações + situação + norma gerada
# --------------------------------------------------------------------------------------------------

BR_SENADO_API = "https://legis.senado.leg.br/dadosabertos"
BR_SENADO_PAGE = "https://www25.senado.leg.br/web/atividade/materias/-/materia/{codigo}"
# `termo` matches the process's indexing keywords (indexação), not the full text, so it takes the
# plain nouns as well as the statutory phrases. Probed 2026-10-30: ~75 kept bills across these terms.
BR_SENADO_TERMS = list(scope_terms("BR_SENADO"))  # generated from app/ingestion/scope_topics.py
# Bill types only: the keyword index also returns requerimentos, amendments and veto messages. PLS is
# the pre-2019 Senate bill. MPVs are left to the Câmara feed, which carries them too.
BR_SENADO_SIGLAS = {"PL", "PLP", "PLS", "PEC"}
BR_SENADO_MAX = 200
# siglaSituacaoAtual -> canonical status, from GET /processo/tipos-situacao (pulled 2026-10-30). Floor
# stages count as in_committee (still inside the originating chamber), as in the US coordinator.
# Anything unlisted (awaiting dispatch, read in plenary, unarchived) maps to "introduced".
BR_SENADO_SITUACAO = {
    "TNJR": "enacted", "TNJRVETO": "enacted",           # Transformada em Norma Jurídica (± partial veto)
    "VTDA": "vetoed",
    "RMSAN": "passed", "RMPRO": "passed",               # sent to sanction / promulgation
    "RMPROPENDENTE": "passed", "RMGC": "passed",
    "RMCD": "passed_chamber", "AGCD": "passed_chamber",  # sent to / awaiting the Câmara
    "APRVD": "passed_chamber", "APRVD(DT)": "passed_chamber",
    "AGDREL": "in_committee", "RELATOR": "in_committee", "PRONTPAUT": "in_committee",
    "INPAUTA": "in_committee", "PEDVISTA": "in_committee", "AGAUDPUB": "in_committee",
    "AUDIÊNCIA": "in_committee", "AUDPUBREALIZ": "in_committee", "APRVPAR": "in_committee",
    "APRVSUB": "in_committee", "AGTSUP(DT)": "in_committee", "APRCD(DT)": "in_committee",
    "AGREMD": "in_committee", "EPREM": "in_committee", "AGIND": "in_committee",
    "AGINCO": "in_committee", "AGPAR": "in_committee", "AGLPAR": "in_committee",
    "MATDESP": "in_committee", "SBRTA": "in_committee",
    "PRONDEPLEN": "in_committee", "AGDDO": "in_committee", "INCLOD": "in_committee",
    "INCLOD(PAR": "in_committee",
    "ARQV": "failed", "ARQVD": "failed", "ARQV_CD": "failed",  # archived (incl. at the Câmara)
    "RJTDA": "failed", "RJTDA(DT)": "failed", "RTPA": "failed",
    "PRJDA": "failed", "PREJFINLEG": "failed", "TRMENC": "failed",
    "SEFICA": "failed", "PROC_DESCONSTITUIDO": "failed", "INADMITIDA": "failed",
}


def br_senado_status(sigla_situacao) -> str:
    """Canonical status for a Senado process's current-situation code."""
    return BR_SENADO_SITUACAO.get((sigla_situacao or "").strip(), "introduced")


class BrazilSenadoClient(ForeignSourceClient):
    """Senado Federal Dados Abertos adapter. Senate-originated federal bills discovered live by keyword,
    JSON, no key. region="BR", source="senado" — co-exists with the Câmara and Planalto adapters."""

    region = "BR"
    source = "senado"
    tracks_status = True

    async def discover(self) -> list[tuple[str, str]]:
        from urllib.parse import quote

        out: dict[str, str] = {}  # processo id -> ""
        for term in BR_SENADO_TERMS:
            url = f"{BR_SENADO_API}/processo?termo={quote(term)}&tramitouLegislaturaAtual=S"
            try:
                resp = await self.http.get(url, headers={"Accept": "application/json"})
                resp.raise_for_status()
                rows = resp.json() or []
            except (httpx.HTTPError, ValueError) as e:
                log.warning("br_senado_search_failed", term=term, error=str(e))
                continue
            for r in rows:
                sigla = (r.get("identificacao") or "").split(" ", 1)[0]
                if r.get("id") and r.get("objetivo") == "Iniciadora" and sigla in BR_SENADO_SIGLAS:
                    out.setdefault(str(r["id"]), "")
        candidates = list(out.items())[:BR_SENADO_MAX]
        log.info("br_senado_discovered", total=len(candidates), terms=len(BR_SENADO_TERMS))
        return candidates

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            resp = await self.http.get(f"{BR_SENADO_API}/processo/{source_id}",
                                       headers={"Accept": "application/json"})
            resp.raise_for_status()
            d = resp.json() or {}
        except (httpx.HTTPError, ValueError) as e:
            log.warning("br_senado_fetch_failed", id=source_id, error=str(e))
            return None
        ementa = ((d.get("conteudo") or {}).get("ementa") or "").strip()
        if not ementa:
            log.warning("br_senado_no_ementa", id=source_id)
            return None
        doc = d.get("documento") or {}
        situacao = (d.get("situacaoAtual") or "").strip()
        norma = d.get("normaGerada") or {}
        classes = "; ".join(c["descricaoHierarquia"] for c in d.get("classificacoes") or []
                            if c.get("descricaoHierarquia"))
        authors = ", ".join(a["autor"] for a in d.get("autoriaIniciativa") or [] if a.get("autor"))
        # Body for the classifier, mirroring the Câmara one: summary + the Senate's own index terms.
        parts = [
            f"{d.get('descricaoSigla') or d.get('sigla') or ''} {d.get('identificacao') or ''}".strip(),
            ementa,
            f"Indexação: {' '.join((doc.get('indexacao') or '').split())}" if doc.get("indexacao") else "",
            f"Classificação: {classes}" if classes else "",
            f"Autoria: {authors}" if authors else "",
            f"Situação: {situacao}" if situacao else "",
            f"Norma gerada: {norma.get('descricao') or norma.get('identificacao')}"
            if (norma.get("descricao") or norma.get("identificacao")) else "",
        ]
        full_text = "\n\n".join(p for p in parts if p)
        codigo = d.get("codigoMateria")
        deliberacao = d.get("deliberacao") or {}
        status = br_senado_status(d.get("siglaSituacaoAtual"))
        if not d.get("siglaSituacaoAtual") and d.get("tramitando") == "Não":
            # Closed processes (e.g. PLS archived at the end of a legislature) carry no current
            # situation; the outcome is in `deliberacao` and `normaGerada` instead.
            status = "enacted" if norma else "failed"
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            # The ementa, not the designation ("PL 5723/2023"), mirroring the Câmara adapter.
            title=ementa,
            full_text=full_text,
            source_url=(BR_SENADO_PAGE.format(codigo=codigo) if codigo
                        else f"{BR_SENADO_API}/processo/{source_id}"),
            english_label=english_label, status=status,
            status_date=_iso_to_date(doc.get("dataApresentacao") or d.get("dataInicioEfetivo")),
            last_action_date=_iso_to_date(d.get("dataSituacaoAtual") or deliberacao.get("data")),
        )


# --------------------------------------------------------------------------------------------------
# EU TRIS — Technical Regulation Information System (Directive (EU) 2015/1535). Member states (and the
# EEA states, Switzerland, Turkey) must notify draft technical rules to the Commission and wait out a
# standstill of at least three months before adopting them, so TRIS shows national packaging, waste
# and recycling DRAFTS months ahead of the gazette, in English, in one place. No API and no key: a
# Drupal search form that 403s a bare POST but answers one made with the session cookie from the
# search page and a Referer. Every match comes back on one page (no pagination). Each notification
# lands under the NOTIFYING country (law.region), not "EU", so the Polish deposit-return repeal draft
# is a Polish pending bill. Archetype A (live discovery).
#   discover: POST /en/search/results  year=<y> sel_product[]=<sector ids>  -> table of
#             <a href="/en/notification/{node}"> {year}/{num}/{CC}</a>
#   text:     GET /en/notification/{node}  -> title, received date, standstill end, notification message
# --------------------------------------------------------------------------------------------------

TRIS_BASE = "https://technical-regulation-information-system.ec.europa.eu"
TRIS_PAGE = TRIS_BASE + "/en/notification/{node}"
# Search-form product-sector option ids: S10E Packaging, S20E Waste, S50E Environmentally-friendly
# measures, S80E Recycling (pulled 2026-10-30). S00E Environment and S30E Pollution were sampled and
# left out: road traffic, fuel quality, lead paint — noise for this corpus.
TRIS_SECTORS = ("41", "42", "45", "48")
TRIS_YEARS_BACK = 5   # discovery window: this year and the five before (~25 notifications a year)
# TRIS country code -> our region. Iceland and Liechtenstein are not in the jurisdiction tree; XI is
# the UK in respect of Northern Ireland (post-2021 notifications).
TRIS_REGIONS = {c: c for c in (
    "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE "
    "NO CH TR UK").split()} | {"XI": "UK"}
_TRIS_ROW_RE = re.compile(r'href="/en/notification/(\d+)">\s*(\d{4}/\d{4}/[A-Z]{2})\s*</a>')
_TRIS_REF_RE = re.compile(r"(\d{4})/(\d{4})/([A-Z]{2})")
_TRIS_DMY_RE = re.compile(r"(\d{2})/(\d{2})/(\d{4})")


def _tris_region(ref: str) -> str | None:
    m = _TRIS_REF_RE.fullmatch(ref.strip())
    return TRIS_REGIONS.get(m[3]) if m else None


def _tris_date(label: str, text: str) -> "datetime.date | None":
    """The DD/MM/YYYY date that follows `label` on the flattened detail page."""
    i = text.find(label)
    m = _TRIS_DMY_RE.search(text, i) if i >= 0 else None
    if not m:
        return None
    try:
        return datetime.date(int(m[3]), int(m[2]), int(m[1]))
    except ValueError:
        return None


def _tris_message(text: str) -> str:
    """The numbered notification message (items 1-16), minus items 3A/3B: the contact block names
    officials and MPs with phone numbers and e-mails, which the corpus doesn't need."""
    start = text.find("1. MSG")
    if start < 0:
        return ""
    end = text.find("**********", start)
    msg = text[start:end if end > 0 else None]
    return re.sub(r"\n3A\..*?(?=\n4\.)", "", msg, flags=re.S).strip()


class EuTrisClient(ForeignSourceClient):
    """EU TRIS draft-notification adapter. Packaging / waste / recycling drafts from every notifying
    country, discovered live by sector and year. region="EU" names the source; each law carries the
    notifying country as its own region, and source_id is the TRIS reference ("2026/0550/PL")."""

    region = "EU"
    source = "tris"

    def __init__(self, timeout: float = 45.0):
        super().__init__(timeout)
        self._nodes: dict[str, str] = {}   # reference -> detail-page node id, filled by discovery
        self._session = False

    def foreign_id_for(self, source_id: str) -> str:
        return f"{_tris_region(source_id) or self.region}:{self.source}:{source_id}"

    async def _search(self, **fields) -> str:
        if not self._session:  # the form only answers a POST that carries the search page's cookie
            (await self.http.get(f"{TRIS_BASE}/en/search")).raise_for_status()
            self._session = True
        data = {k: list(v) if isinstance(v, (list, tuple)) else v for k, v in fields.items()}
        data |= {"search_type": "full", "op": "Search"}
        r = await self.http.post(f"{TRIS_BASE}/en/search/results", data=data,
                                 headers={"Referer": f"{TRIS_BASE}/en/search", "Origin": TRIS_BASE})
        r.raise_for_status()
        return r.text

    def _collect(self, page: str) -> list[str]:
        refs = []
        for node, ref in _TRIS_ROW_RE.findall(page):
            if _tris_region(ref):
                self._nodes[ref] = node
                refs.append(ref)
        return refs

    async def discover(self) -> list[tuple[str, str]]:
        this_year = datetime.date.today().year
        out: dict[str, str] = {}
        for year in range(this_year, this_year - TRIS_YEARS_BACK - 1, -1):
            try:
                page = await self._search(year=str(year), **{"sel_product[]": TRIS_SECTORS})
            except httpx.HTTPError as e:
                log.warning("tris_search_failed", year=year, error=str(e))
                continue
            for ref in self._collect(page):
                out.setdefault(ref, "")
        log.info("tris_discovered", total=len(out), years=TRIS_YEARS_BACK + 1)
        return list(out.items())

    async def _node_for(self, ref: str) -> str | None:
        """Detail-page node id for a reference outside this run's discovery (a re-ingest by id)."""
        if ref in self._nodes:
            return self._nodes[ref]
        m = _TRIS_REF_RE.fullmatch(ref)
        if not m:
            return None
        try:
            self._collect(await self._search(year=m[1], number=str(int(m[2])),
                                             **{"country[]": m[3]}))
        except httpx.HTTPError as e:
            log.warning("tris_lookup_failed", ref=ref, error=str(e))
        return self._nodes.get(ref)

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        region = _tris_region(source_id)
        node = await self._node_for(source_id) if region else None
        if not node:
            log.warning("tris_unresolved", ref=source_id)
            return None
        url = TRIS_PAGE.format(node=node)
        try:
            r = await self.http.get(url, headers={"Referer": f"{TRIS_BASE}/en/search/results"})
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("tris_fetch_failed", ref=source_id, error=str(e))
            return None
        page = r.text
        main = page[page.find("<main"):page.find("</main>")]
        text = html.unescape(_TAG_RE.sub("\n", _SCRIPT_STYLE_RE.sub("", main)))
        text = re.sub(r"[ \t]*\n\s*", "\n", text)
        message = _tris_message(text)
        if not message:
            log.warning("tris_no_message", ref=source_id)
            return None
        # Item 5, the line after item 4, is the draft's English title. Matched by position because
        # the machine translation sometimes mangles the number ("5th Parliamentary Draft Act …").
        title_m = re.search(r"^4\..*\n(?:5(?:\.|th)?\s*)?(\S.*)$", message, re.M)
        title = title_m[1].strip() if title_m else ""
        received = _tris_date("Date received", text)
        standstill = _tris_date("End of Standstill", text)
        head = [f"TRIS notification {source_id} — draft technical regulation notified under "
                "Directive (EU) 2015/1535 (not yet adopted)", title,
                f"End of standstill: {standstill.isoformat()}" if standstill else ""]
        return ForeignLaw(
            source_id=source_id, region=region, source=self.source,
            title=title or source_id, full_text="\n\n".join(p for p in [*head, message] if p),
            source_url=url, english_label=english_label, status="introduced",
            status_date=received, last_action_date=received,
        )


# --------------------------------------------------------------------------------------------------
# Uruguay — IMPO (Centro de Información Oficial). Open, no key. Append ?json=true to any norm URL for
# structured JSON: article-level text (articulos[] with textoArticulo) + real promulgation date. Served
# ISO-8859-1 (charset in header, but decode latin-1 to be safe). No full-text search endpoint, so seed
# the marquee packaging / integrated-waste / EPR instruments by base path (live discovery would come
# from the Parlamento open-data catalog, catalogodatos.gub.uy — a Phase-2 upgrade). Archetype A.
#   law text: GET impo.com.uy/bases/{tipo}/{num}-{año}?json=true  (JSON: nombreNorma, vistos, articulos[])
# --------------------------------------------------------------------------------------------------

UY_API = "https://www.impo.com.uy/bases/{path}?json=true"
UY_PAGE = "https://www.impo.com.uy/bases/{path}"
UY_SEED_LAWS: list[dict] = [
    {"path": "leyes/17849-2004",
     "en": "Law 17.849 (2004) — Packaging Recycling Law"},
    {"path": "decretos/260-2007",
     "en": "Decree 260/007 regulating Law 17.849 on packaging recycling"},
    {"path": "leyes/19829-2019",
     "en": "Law 19.829 on Integrated Waste Management"},
    {"path": "leyes/17283-2000",
     "en": "Law 17.283 (2000) — General Environmental Protection Law"},
]
_UY_DMY_RE = re.compile(r"\s*(\d{2})/(\d{2})/(\d{4})")


def _uy_date(s: str | None) -> "datetime.date | None":
    """IMPO dates are DD/MM/YYYY (slash-separated), e.g. fechaPromulgacion '18/09/2019'."""
    m = _UY_DMY_RE.match(s or "")
    if not m:
        return None
    try:
        return datetime.date(int(m[3]), int(m[2]), int(m[1]))
    except ValueError:
        return None


class UruguayImpoClient(ForeignSourceClient):
    """IMPO adapter. Uruguayan national law, article-level JSON (?json=true), ISO-8859-1, no key.
    Seed-only: IMPO has no full-text search, so it's driven per-norm by base path."""

    region = "UY"
    source = "impo"

    async def discover(self) -> list[tuple[str, str]]:
        log.info("uy_discovered", total=len(UY_SEED_LAWS), seeded=len(UY_SEED_LAWS))
        return [(s["path"], s["en"]) for s in UY_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            r = await self.http.get(UY_API.format(path=source_id))
            r.raise_for_status()
            data = json.loads(r.content.decode("latin-1"))  # IMPO serves ISO-8859-1
        except (httpx.HTTPError, ValueError) as e:
            log.warning("uy_fetch_failed", path=source_id, error=str(e))
            return None
        title = _strip_tags(data.get("nombreNorma") or "") or (english_label or source_id)
        body: list[str] = []
        for a in data.get("articulos") or []:
            at = _strip_tags(a.get("tituloArticulo") or "")
            ax = _strip_tags(a.get("textoArticulo") or "")
            joined = "\n".join(p for p in (at, ax) if p)
            if joined:
                body.append(joined)
        full_text = "\n\n".join(
            x for x in [title, _strip_tags(data.get("vistos") or ""), *body] if x
        )
        if len(full_text) < 100:
            log.warning("uy_thin_text", path=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source, title=title,
            full_text=full_text, source_url=UY_PAGE.format(path=source_id), english_label=english_label,
            status_date=_uy_date(data.get("fechaPromulgacion") or data.get("fechaPublicacion")),
        )


# --------------------------------------------------------------------------------------------------
# Colombia — seed adapter. The national open-data norm index (datos.gov.co Socrata fiev-nid6) is a
# clean JSON discovery feed but carries no id/URL to dereference to text, so it can't be auto-joined
# to a body. Instead seed the marquee circular-economy / EPR statutes and fetch consolidated full text
# from two reliable hosts: leyes from the Secretaría del Senado "basedoc" HTML (deterministic slug),
# and the MADS packaging-EPR resolutions (Resolución 1407/2018 & amendments) from the MinAmbiente
# normativa page (thin — carries the authoritative title/description; the body is a linked PDF).
#   ley text:  GET secretariasenado.gov.co/senado/basedoc/{slug}.html  (consolidated HTML)
#   res. text: GET minambiente.gov.co/documento-normativa/{slug}/       (title + description)
# --------------------------------------------------------------------------------------------------

CO_SENADO = "http://www.secretariasenado.gov.co/senado/basedoc/{slug}.html"
CO_MADS = "https://www.minambiente.gov.co/documento-normativa/{slug}/"
# source_id = "<host>:<slug>" — host selects the fetcher. "senado" = full consolidated ley text;
# "mads" = MADS resolution page (english_label carries the signal; body is a linked PDF).
CO_SEED_LAWS: list[dict] = [
    {"id": "senado:ley_2232_2022",
     "en": "Law 2232 of 2022 establishing measures for the gradual reduction of the production and consumption of certain single-use plastic products"},
    {"id": "senado:ley_1672_2013",
     "en": "Law 1672 of 2013 establishing guidelines for a public policy on integrated management of waste electrical and electronic equipment (RAEE)"},
    {"id": "senado:ley_1252_2008",
     "en": "Law 1252 of 2008 establishing prohibitive environmental rules on hazardous residues and waste and enacting other provisions"},
    {"id": "senado:ley_1259_2008",
     "en": "Law 1259 of 2008 establishing the environmental citation (comparendo ambiental) for violators of cleaning, sanitation, and debris collection rules"},
    {"id": "mads:resolucion-1407-de-2018",
     "en": "Resolution 1407 of 2018 (MADS) — packaging & container EPR (envases y empaques): "
           "producers must file a management plan with recovery targets"},
    {"id": "mads:resolucion-1342-de-2020",
     "en": "Resolution 1342 of 2020"},
]


class ColombiaNormativaClient(ForeignSourceClient):
    """Colombia adapter. Seed the marquee CE/EPR statutes; fetch consolidated text from the Secretaría
    del Senado basedoc (leyes) or the MinAmbiente normativa page (MADS resolutions). No key."""

    region = "CO"
    source = "normativa"

    async def discover(self) -> list[tuple[str, str]]:
        log.info("co_discovered", total=len(CO_SEED_LAWS), seeded=len(CO_SEED_LAWS))
        return [(s["id"], s["en"]) for s in CO_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        host, _, slug = source_id.partition(":")
        url = (CO_SENADO if host == "senado" else CO_MADS).format(slug=slug)
        try:
            r = await self.http.get(url)
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("co_fetch_failed", id=source_id, error=str(e))
            return None
        # secretariasenado serves ISO-8859-1 with no charset header (httpx guesses utf-8 and mangles the
        # accents), so decode it latin-1; MinAmbiente correctly declares UTF-8 (use r.text). MinAmbiente
        # is also a WordPress site heavy with inline JSON-LD/CSS/JS, so drop <script>/<style> first.
        raw = r.content.decode("latin-1") if host == "senado" else r.text
        full_text = _strip_tags(_SCRIPT_STYLE_RE.sub(" ", raw))
        # MADS resolution pages are thin (title + description; body is a linked PDF) — the curated
        # english_label carries the real signal, so accept a shorter body for that host only.
        floor = 100 if host == "senado" else 40
        if len(full_text) < floor:
            log.warning("co_thin_text", id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or slug, full_text=full_text, source_url=url,
            english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# Mexico — Cámara de Diputados, LeyesBiblio. Open, no key. Consolidated federal law as a PDF at a
# predictable per-law path (pdf/{ABBR}.pdf), kept current with reform dates. Mexico's producer-
# responsibility lever is "responsabilidad compartida" + planes de manejo under the LGPGIR, and since
# 2026-01-19 the Ley General de Economía Circular (producer "gestión circular" registration). There's no
# bill-tracking API (SIL is HTML-only), but the LeyesBiblio index lists every law in force with its first
# DOF date and PDF link, so discovery = seeds ∪ an index scan for waste / circular-economy titles — a new
# federal law in this space (as LGEC was) is picked up without editing the seed list.
#   discover: GET LeyesBiblio/index.htm  (one <tr> per law: ref/{abbr}.htm, title, "DOF dd/mm/yyyy", pdf link)
#   law text: GET diputados.gob.mx/LeyesBiblio/pdf/{ABBR}.pdf  (consolidated PDF, parsed with pypdf)
# --------------------------------------------------------------------------------------------------

MX_BASE = "https://www.diputados.gob.mx/LeyesBiblio/"
MX_PDF = MX_BASE + "pdf/{abbr}.pdf"
MX_PAGE = MX_BASE + "ref/{abbr_lower}.htm"
MX_SEED_LAWS: list[dict] = [
    {"abbr": "LGEC", "date": "2026-01-19",
     "en": "General Law of Circular Economy (LGEC) — producer/importer circular-management registration "
           "with SEMARNAT, sector circularity targets"},
    {"abbr": "LGPGIR", "date": "2003-10-08",
     "en": "General Law for the Prevention & Integral Management of Waste (LGPGIR) — shared "
           "responsibility & producer management plans (planes de manejo)"},
    # Regulations aren't in the laws index; they sit under regley/ with a dated filename (last reform).
    {"abbr": "REG_LGPGIR", "date": "2006-11-30", "pdf": "regley/Reg_LGPGIR_311014.pdf",
     "page": MX_BASE + "regla.htm",
     "en": "Regulation of the General Law for the Prevention and Integral Management of Waste (LGPGIR)"},
    {"abbr": "LGEEPA", "date": "1988-01-28",
     "en": "General Law of Ecological Balance & Environmental Protection (LGEEPA)"},
    {"abbr": "LGAAS", "date": "2024-04-17",
     "en": "General Law on Adequate and Sustainable Food (LGAAS) — food loss and waste; Art. 55 bars "
           "commercial establishments from discarding edible food (per a regulation not yet issued)"},
]
# LeyesBiblio PDFs carry no machine-readable enactment date the adapter can parse cheaply, so pin the
# DOF publication date of each seeded law (abbr -> ISO date) rather than leave it dateless on the charts.
MX_SEED_DATES = {s["abbr"]: s["date"] for s in MX_SEED_LAWS}
_MX_ROW_RE = re.compile(r"<tr\b.*?</tr>", re.S | re.I)
_MX_ROW_PDF_RE = re.compile(r'href="pdf/([A-Za-z0-9_]+)\.pdf"')
_MX_ROW_DOF_RE = re.compile(r"DOF\s+(\d{2})/(\d{2})/(\d{4})")
# Index titles worth a classifier call. Matched accent-free: the index mixes encodings, so "Economía"
# can arrive mangled — "econom" + "circular" survives either way.
_MX_TITLE_RE = re.compile(r"residuo|circular|equilibrio ecol", re.I)


class MexicoLeyesBiblioClient(ForeignSourceClient):
    """Cámara de Diputados LeyesBiblio adapter. Mexican consolidated federal law as PDF (pypdf), no
    key. Live: seeds ∪ a scan of the LeyesBiblio laws index for waste / circular-economy titles."""

    region = "MX"
    source = "leyesbiblio"

    def __init__(self, *a, **kw):
        super().__init__(*a, **kw)
        self._index_dates: dict[str, datetime.date] = {}

    async def discover(self) -> list[tuple[str, str]]:
        out = [(s["abbr"], s["en"]) for s in MX_SEED_LAWS]
        seen = {abbr for abbr, _ in out}
        try:
            r = await self.http.get(MX_BASE + "index.htm")
            r.raise_for_status()
            page = r.content.decode("latin-1")  # served ISO-8859-1
        except httpx.HTTPError as e:
            log.warning("mx_index_failed", error=str(e))
            page = ""
        for row in _MX_ROW_RE.findall(page):
            pdf = _MX_ROW_PDF_RE.search(row)
            if not pdf:
                continue
            title = _strip_tags(row.split("DOF", 1)[0])
            if not _MX_TITLE_RE.search(title):
                continue
            abbr = pdf.group(1)
            if dof := _MX_ROW_DOF_RE.search(row):
                d, m, y = (int(x) for x in dof.groups())
                try:
                    self._index_dates[abbr] = datetime.date(y, m, d)
                except ValueError:
                    pass
            if abbr not in seen:
                seen.add(abbr)
                out.append((abbr, ""))
        log.info("mx_discovered", total=len(out), seeded=len(MX_SEED_LAWS))
        return out

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        seed = next((s for s in MX_SEED_LAWS if s["abbr"] == source_id), {})
        url = MX_BASE + seed["pdf"] if seed.get("pdf") else MX_PDF.format(abbr=source_id)
        try:
            r = await self.http.get(url)
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("mx_fetch_failed", abbr=source_id, error=str(e))
            return None
        full_text = _pdf_to_text(r.content)
        if len(full_text) < 100:
            log.warning("mx_thin_text", abbr=source_id, chars=len(full_text))
            return None
        # An index-discovered law has no curated label; its PDF's first line is the official name.
        title = english_label or full_text.split("\n", 1)[0][:300] or source_id
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=title, full_text=full_text,
            source_url=seed.get("page") or MX_PAGE.format(abbr_lower=source_id.lower()),
            english_label=english_label,
            status_date=_iso_to_date(MX_SEED_DATES.get(source_id)) or self._index_dates.get(source_id),
        )


# --------------------------------------------------------------------------------------------------
# Peru — gob.pe (Plataforma Digital Única del Estado). Open, no key. No law-text API (El Peruano and
# SPIJ are SPA / login-walled), but each MINAM / Congreso norma page links a stable consolidated PDF on
# the gob.pe CDN. Peru's EPR ("responsabilidad extendida del productor") lives in the Integral Solid
# Waste Management Law (D.L. 1278). Seed the marquee norms by norma-page path; extract the CDN PDF + pypdf.
#   law text: GET gob.pe/{norma-page}  -> extract cdn.www.gob.pe/.../*.pdf  -> pypdf
# --------------------------------------------------------------------------------------------------

PE_BASE = "https://www.gob.pe/{path}"
PE_CDN_PDF_RE = re.compile(r"https://cdn\.www\.gob\.pe/uploads/document/file/\d+/[^\"'\s?<>]+\.pdf")
# Short stable id per norm (drives bill_number/foreign_id; bills.bill_number is VARCHAR(50), so the
# full gob.pe path can't be the id) + the norma-page path used for the fetch.
PE_SEED_LAWS: list[dict] = [
    {"id": "dl-1278", "path": "institucion/minam/normas-legales/3610-1278",
     "en": "Legislative Decree 1278 (2016) — Integral Solid Waste Management Law"},
    {"id": "ds-014-2017-minam", "path": "institucion/minam/normas-legales/3695-014-2017-minam",
     "en": "Supreme Decree 014-2017-MINAM — Regulation of Legislative Decree 1278"},
    {"id": "ds-009-2019-minam", "path": "institucion/minam/normas-legales/354138-009-2019-minam",
     "en": "Supreme Decree 009-2019-MINAM on waste electrical and electronic equipment (RAEE) management"},
    {"id": "ley-30884", "path": "institucion/congreso-de-la-republica/normas-legales/1122664-30884",
     "en": "Law 30884 regulating single-use plastics and disposable containers"},
    {"id": "ley-31896", "path": "institucion/minam/normas-legales/4728521-31896",
     "en": "Law 31896 amending the Integral Solid Waste Management Law (D.L. 1278)"},
]
PE_PATHS = {s["id"]: s["path"] for s in PE_SEED_LAWS}


class PeruGobPeClient(ForeignSourceClient):
    """gob.pe adapter. Peruvian consolidated norms via the CDN PDF linked from each norma page (pypdf),
    no key. Seed-only — Peru has no law-text API (El Peruano / SPIJ are SPA / login-walled)."""

    region = "PE"
    source = "gobpe"

    async def discover(self) -> list[tuple[str, str]]:
        log.info("pe_discovered", total=len(PE_SEED_LAWS), seeded=len(PE_SEED_LAWS))
        return [(s["id"], s["en"]) for s in PE_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        path = PE_PATHS.get(source_id, source_id)
        url = PE_BASE.format(path=path)
        try:
            page = await self.http.get(url)
            page.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("pe_page_failed", id=source_id, error=str(e))
            return None
        m = PE_CDN_PDF_RE.search(page.text)
        if not m:
            log.warning("pe_no_pdf", id=source_id)
            return None
        try:
            pdf = await self.http.get(m.group(0))
            pdf.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("pe_pdf_failed", id=source_id, error=str(e))
            return None
        full_text = _pdf_to_text(pdf.content)
        if len(full_text) < 100:
            log.warning("pe_thin_text", id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=url, english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# Switzerland — Fedlex. Open, no key, but the website is a JS SPA (plain GET returns the no-script
# shell). The machine path is the LINDAS SPARQL endpoint (JOLux ontology) → resolve an act's ELI to
# its latest in-force consolidated Akoma Ntoso XML file, then fetch that. CH is not in the EU, so its
# WEEE/packaging/deposit regime is its own (not EUR-Lex transposition). Archetype A.
#   discover: seed ELI cc-ids of the EPR ordinances (precise — the corpus is full of "elektr…" noise)
#   law text: SPARQL {cc} -> latest de/xml file URL -> GET that XML
# --------------------------------------------------------------------------------------------------

CH_SPARQL = "https://fedlex.data.admin.ch/sparqlendpoint"
CH_PAGE = "https://www.fedlex.admin.ch/eli/{cc}/de"
CH_SEED_LAWS: list[dict] = [
    {"cc": "cc/2021/633", "en": "Ordinance on the Return, Take-Back and Disposal of Electrical and Electronic Equipment (VREG)",
     "aka": ["SR 814.620"]},
    {"cc": "cc/2005/551", "en": "Ordinance on Movements of Waste (VeVA)"},
    {"cc": "cc/2015/891", "en": "Ordinance on the Avoidance and Disposal of Waste (VVEA)"},
    {"cc": "cc/2000/299", "en": "Ordinance on Beverage Containers (VGV)"},
    {"cc": "cc/2001/359", "en": "Ordinance on the Advance Disposal Fee (VEG)"},
]
# JOLux: a ConsolidationAbstract's in-force versions (Consolidation) realize/embody manifestations,
# each exemplified by a file URL; pick the latest-dated German XML.
_CH_FILE_QUERY = (
    "PREFIX jolux:<http://data.legilux.public.lu/resource/ontology/jolux#> "
    "SELECT ?file WHERE {{ "
    "?cons jolux:isMemberOf <https://fedlex.data.admin.ch/eli/{cc}> ; "
    "jolux:dateApplicability ?date ; jolux:isRealizedBy/jolux:isEmbodiedBy ?manif . "
    "?manif jolux:isExemplifiedBy ?file ; jolux:userFormat ?fmt . "
    'FILTER(CONTAINS(STR(?fmt),"xml") && CONTAINS(STR(?file),"/de/xml/")) '
    "}} ORDER BY DESC(?date) LIMIT 1"
)


class SwitzerlandFedlexClient(ForeignSourceClient):
    """Fedlex adapter. Swiss consolidated federal EPR law via LINDAS SPARQL → Akoma Ntoso XML, no key."""

    region = "CH"
    source = "fedlex"

    async def discover(self) -> list[tuple[str, str]]:
        # Seed-only: ELI cc-ids of the EPR ordinances (broad title search returns electricity-law noise).
        log.info("ch_discovered", total=len(CH_SEED_LAWS), seeded=len(CH_SEED_LAWS))
        return [(s["cc"], s["en"]) for s in CH_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            q = await self.http.get(
                CH_SPARQL, params={"query": _CH_FILE_QUERY.format(cc=source_id), "format": "json"}
            )
            q.raise_for_status()
            bindings = q.json().get("results", {}).get("bindings", [])
        except (httpx.HTTPError, ValueError) as e:
            log.warning("ch_sparql_failed", cc=source_id, error=str(e))
            return None
        if not bindings:
            log.warning("ch_no_xml", cc=source_id)
            return None
        file_url = bindings[0]["file"]["value"]
        try:
            x = await self.http.get(file_url)
            x.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("ch_file_failed", cc=source_id, error=str(e))
            return None
        full_text = _strip_tags(x.text)
        if len(full_text) < 100:
            log.warning("ch_thin_text", cc=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=CH_PAGE.format(cc=source_id), english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# Poland — Sejm ELI API (api.sejm.gov.pl/eli). Open, no key, OpenAPI 3.0.3. Catalog search + per-act
# metadata + text.html / text.pdf. Modern acts serve structured HTML; older consolidated texts
# (obwieszczenia jednolity tekst) are PDF-only — we ingest the HTML-available ones and skip PDF
# (no extraction layer). Archetype A.
#   discover: GET /acts/search?title=<term>  -> {publisher, year, pos, textHTML}
#   law text: GET /acts/{pub}/{year}/{pos}        (JSON metadata: title, textHTML)
#             GET /acts/{pub}/{year}/{pos}/text.html
# --------------------------------------------------------------------------------------------------

PL_API = "https://api.sejm.gov.pl/eli/acts"
PL_PAGE = "https://api.sejm.gov.pl/eli/acts/{id}/text.html"
PL_MAXREC = 25  # per term
# Polish title-search terms for the EPR / waste cluster.
PL_DISCOVERY_TERMS = list(scope_terms("PL"))  # generated from app/ingestion/scope_topics.py


class PolandEliClient(ForeignSourceClient):
    """Sejm ELI API adapter. Polish consolidated law, REST catalog + per-act HTML, no key.
    Skips PDF-only consolidated texts (no extraction layer)."""

    region = "PL"
    source = "eli"
    _JSON = {"Accept": "application/json"}

    async def discover(self) -> list[tuple[str, str]]:
        from urllib.parse import quote

        out: dict[str, str] = {}
        for term in PL_DISCOVERY_TERMS:
            url = f"{PL_API}/search?title={quote(term)}&limit={PL_MAXREC}"
            try:
                resp = await self.http.get(url, headers=self._JSON)
                resp.raise_for_status()
                items = resp.json().get("items", [])
            except (httpx.HTTPError, ValueError) as e:
                log.warning("pl_search_failed", term=term, error=str(e))
                continue
            for it in items:
                if not it.get("textHTML"):  # skip PDF-only consolidated texts
                    continue
                pub, year, pos = it.get("publisher"), it.get("year"), it.get("pos")
                if pub and year and pos:
                    out.setdefault(f"{pub}/{year}/{pos}", "")
        log.info("pl_discovered", total=len(out))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            meta = await self.http.get(f"{PL_API}/{source_id}", headers=self._JSON)
            meta.raise_for_status()
            md = meta.json()
        except (httpx.HTTPError, ValueError) as e:
            log.warning("pl_meta_failed", id=source_id, error=str(e))
            return None
        if not md.get("textHTML"):
            log.warning("pl_no_html", id=source_id)
            return None
        title = md.get("title") or english_label or source_id
        try:
            h = await self.http.get(f"{PL_API}/{source_id}/text.html")
            h.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("pl_text_failed", id=source_id, error=str(e))
            return None
        full_text = _strip_tags(h.text)
        if len(full_text) < 100:
            log.warning("pl_thin_text", id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source, title=title,
            full_text=full_text, source_url=PL_PAGE.format(id=source_id), english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# South Korea — law.go.kr DRF Open API. Requires a free "OC" id (registered email prefix at
# open.law.go.kr) AND the calling IP/domain registered there — so this stays dormant until
# settings.lawgokr_oc is set (mirrors the FR PISTE account-side setup). Korean full text (XML).
# Tag names and parsing verified against live responses 2026-10-25 (via the public OC=test demo id,
# which answers for read-only search/service calls): 6/6 seeds resolve, 24 candidates after excludes.
#   discover: GET lawSearch.do?OC=&target=law&type=XML&query=<term>  -> <law> entries (법령일련번호=MST)
#   law text: GET lawService.do?OC=&target=law&type=XML&MST=<mst>    -> full law XML
# Search is a TITLE search, and its results include each act's 시행령 (enforcement decree) and
# 시행규칙 (enforcement rule) — for KR EPR the decree matters most: it lists the obligated products and
# the annual recycling-obligation rates. Text fields arrive CDATA-wrapped; the law body is spread over
# 조문내용/항내용/호내용/목내용 (article/paragraph/item/sub-item), with 부칙 (addenda) after.
# --------------------------------------------------------------------------------------------------

KR_SEARCH = "https://www.law.go.kr/DRF/lawSearch.do"
KR_SERVICE = "https://www.law.go.kr/DRF/lawService.do"
KR_PAGE = "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq={mst}"
KR_MAXREC = 100  # DRF's max page size; one page per term is plenty for title matches
KR_DISCOVERY_TERMS = list(scope_terms("KR"))  # generated from app/ingestion/scope_topics.py
# Curated anchors: (search query, official title, English label). Matched on the normalized title
# (spaces and the several middle-dot variants law.go.kr mixes — · ㆍ ・ — removed), so the English
# label lands on the right MST whatever the source's punctuation.
# Each label carries the ORIGINAL enactment year. fetch() dates every law to the day from the
# lsHistory 제정 row; the label year is the fallback when that lookup fails.
KR_SEED_LAWS = [
    ("자원의 절약과 재활용촉진에 관한 법률", "자원의 절약과 재활용촉진에 관한 법률",
     "Act on the Promotion of Saving and Recycling of Resources 1992"),
    ("자원의 절약과 재활용촉진에 관한 법률", "자원의 절약과 재활용촉진에 관한 법률 시행령",
     "Enforcement Decree of the Resource Recycling Act 1993 (EPR products, recycling obligation rates)"),
    ("자동차의 자원순환", "전기·전자제품 및 자동차의 자원순환에 관한 법률",
     "Act on Resource Circulation of Electrical and Electronic Equipment and Vehicles 2007"),
    ("순환경제사회", "순환경제사회 전환 촉진법",
     "Circular Economy Act (Act on Promotion of Transition to a Circular Economy Society)"),
    ("폐기물관리법", "폐기물관리법", "Wastes Control Act 1986"),
    ("건설폐기물", "건설폐기물의 재활용촉진에 관한 법률", "Construction Waste Recycling Promotion Act 2003"),
]
# Titles that match a CE term but aren't the CE slice: water/sewage, livestock manure, nuclear waste.
_KR_NAME_EXCLUDE = re.compile(r"하수도|가축분뇨|방사성|원자력|수도법|해양폐기물")
_KR_LAW_RE = re.compile(r"<law\b[^>]*>(.*?)</law>", re.S)
_KR_MST_RE = re.compile(r"<법령일련번호>\s*(\d+)\s*</법령일련번호>")
_KR_NAME_RE = re.compile(r"<법령명_?한글>(.*?)</법령명_?한글>", re.S)
_KR_STATUS_RE = re.compile(r"<현행연혁코드>(.*?)</현행연혁코드>", re.S)
_KR_DATE_RE = re.compile(r"<공포일자>\s*(\d{8})\s*</공포일자>")
_KR_KIND_RE = re.compile(r"<제개정구분>(.*?)</제개정구분>", re.S)
_KR_BODY_RE = re.compile(r"<(조문내용|항내용|호내용|목내용|부칙내용)>(.*?)</\1>", re.S)
_KR_CDATA_RE = re.compile(r"<!\[CDATA\[(.*?)\]\]>", re.S)
_KR_DOTS_RE = re.compile(r"[\s·ㆍ・‧]")
_KR_FAIL = "검증에 실패"  # "verification failed" — bad/unregistered OC


def _kr_text(raw: str) -> str:
    # Unwrap CDATA BEFORE tag-stripping: _TAG_RE would otherwise eat "<![CDATA[ … >" as one tag. The
    # inline amendment notes (<개정 2020. 5. 26.>) then strip as tags, which is the noise we'd drop anyway.
    return _strip_tags(_KR_CDATA_RE.sub(r"\1", raw))


def _kr_norm(title: str) -> str:
    return _KR_DOTS_RE.sub("", title)


def kr_parse_search(xml: str) -> list[dict]:
    """lawSearch.do XML → [{mst, title, date}] for current (현행) laws; historical versions dropped."""
    out = []
    for block in _KR_LAW_RE.findall(xml):
        m = _KR_MST_RE.search(block)
        if not m:
            continue
        st = _KR_STATUS_RE.search(block)
        if st and _kr_text(st.group(1)) not in ("", "현행"):
            continue
        nm = _KR_NAME_RE.search(block)
        dm = _KR_DATE_RE.search(block)
        out.append({"mst": m.group(1), "title": _kr_text(nm.group(1)) if nm else "",
                    "date": dm.group(1) if dm else ""})
    return out


_KR_ROW_RE = re.compile(r"<tr[^>]*>(.*?)</tr>", re.S)
_KR_CELL_RE = re.compile(r"<td[^>]*>(.*?)</td>", re.S)
_KR_DOTDATE_RE = re.compile(r"(\d{4})\.(\d{1,2})\.(\d{1,2})")


def kr_parse_history(html: str) -> list[tuple[str, str, "datetime.date | None"]]:
    """lsHistory HTML table → [(title, 제개정구분, 공포일자)]. Columns: 순번, 법령명, 소관부처, 제개정구분,
    법령종류, 공포번호, 공포일자 (YYYY.M.D), 시행일, 현행/연혁. The header row has no <td> cells."""
    out = []
    for row in _KR_ROW_RE.findall(html):
        cells = [_strip_tags(c) for c in _KR_CELL_RE.findall(row)]
        if len(cells) < 7:
            continue
        m = _KR_DOTDATE_RE.search(cells[6])
        date = None
        if m:
            try:
                date = datetime.date(int(m[1]), int(m[2]), int(m[3]))
            except ValueError:
                pass
        out.append((cells[1], cells[3], date))
    return out


def kr_parse_law(xml: str) -> tuple[str, str, "datetime.date | None"]:
    """lawService.do XML → (title, body text, enactment date). Body = the article/paragraph/item text
    in document order; falls back to the whole stripped document if those tags are absent. The date is
    returned only when this version IS the original enactment (제개정구분 = 제정) — an amended version's
    공포일자 is the amendment's date, which would re-date a 1992 act to last year."""
    tm = _KR_NAME_RE.search(xml)
    title = _kr_text(tm.group(1)) if tm else ""
    parts = [_kr_text(body) for _, body in _KR_BODY_RE.findall(xml)]
    text = "\n".join(p for p in parts if p) or _kr_text(xml)
    km, dm = _KR_KIND_RE.search(xml), _KR_DATE_RE.search(xml)
    date = None
    if dm and km and _kr_text(km.group(1)) == "제정":
        s = dm.group(1)
        date = _iso_to_date(f"{s[:4]}-{s[4:6]}-{s[6:]}")
    return title, text, date


class KoreaLawGoKrClient(ForeignSourceClient):
    """law.go.kr DRF adapter. Korean national EPR law, XML. Dormant until lawgokr_oc is configured."""

    region = "KR"
    source = "lawgokr"

    @staticmethod
    def _oc() -> str:
        from app.config import settings
        return settings.lawgokr_oc

    async def discover(self) -> list[tuple[str, str]]:
        oc = self._oc()
        if not oc:
            log.warning("kr_no_oc", hint="set lawgokr_oc in .env (register at open.law.go.kr)")
            return []
        # One search per distinct query; seeds and keyword terms share the cache.
        hits: dict[str, list[dict]] = {}
        for term in dict.fromkeys([q for q, _, _ in KR_SEED_LAWS] + KR_DISCOVERY_TERMS):
            params = {"OC": oc, "target": "law", "type": "XML", "query": term, "display": KR_MAXREC}
            try:
                resp = await self.http.get(KR_SEARCH, params=params)
                resp.raise_for_status()
            except httpx.HTTPError as e:
                log.warning("kr_search_failed", term=term, error=str(e))
                continue
            if _KR_FAIL in resp.text:
                log.warning("kr_oc_invalid", hint="OC or calling IP/domain not registered at open.law.go.kr")
                return []
            hits[term] = kr_parse_search(resp.text)

        out: dict[str, str] = {}
        for query, title, en in KR_SEED_LAWS:
            match = next((h for h in hits.get(query, []) if _kr_norm(h["title"]) == _kr_norm(title)), None)
            if match:
                out[match["mst"]] = en
            else:
                log.warning("kr_seed_unresolved", title=title)
        for term in KR_DISCOVERY_TERMS:
            for h in hits.get(term, []):
                if not _KR_NAME_EXCLUDE.search(h["title"]):
                    out.setdefault(h["mst"], "")
        log.info("kr_discovered", total=len(out), seeds=sum(1 for v in out.values() if v))
        return list(out.items())

    async def enactment_date(self, title: str, max_pages: int = 10) -> "datetime.date | None":
        """The original enactment (제정) date from the lsHistory version table. The DRF document is the
        current version, so its own 공포일자 is usually the latest amendment's. A title search also
        returns the act's decree and rule histories, so match the exact normalized title. A law created
        by a renaming rewrite (전부개정 — e.g. the 2022 Circular Economy Act, which replaced the Framework
        Act on Resource Circulation) has no 제정 row under its current name; it gets the earliest dated
        version under that name, i.e. when the law took its current form."""
        want = _kr_norm(title)
        earliest = None
        for page in range(1, max_pages + 1):
            params = {"OC": self._oc(), "target": "lsHistory", "type": "HTML", "query": title,
                      "display": KR_MAXREC, "page": page}
            r = None
            for attempt in range(2):  # the DRF server drops the odd connection mid-run
                try:
                    r = await self.http.get(KR_SEARCH, params=params)
                    r.raise_for_status()
                    break
                except httpx.HTTPError as e:
                    r = None
                    log.warning("kr_history_failed", title=title, attempt=attempt + 1, error=str(e))
            if r is None:
                return earliest
            rows = kr_parse_history(r.text)
            for name, kind, date in rows:
                if _kr_norm(name) != want or date is None:
                    continue
                if kind == "제정":
                    return date
                earliest = min(earliest, date) if earliest else date
            if len(rows) < KR_MAXREC:
                break
        if earliest is None:
            log.warning("kr_enactment_not_found", title=title)
        return earliest

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        oc = self._oc()
        if not oc:
            return None
        params = {"OC": oc, "target": "law", "type": "XML", "MST": source_id}
        try:
            r = await self.http.get(KR_SERVICE, params=params)
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("kr_fetch_failed", mst=source_id, error=str(e))
            return None
        if _KR_FAIL in r.text:
            return None
        title, full_text, promulgated = kr_parse_law(r.text)
        if promulgated is None and title:
            promulgated = await self.enactment_date(title)
        if len(full_text) < 100:
            log.warning("kr_thin_text", mst=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=title or english_label or source_id, full_text=full_text,
            source_url=KR_PAGE.format(mst=source_id), english_label=english_label,
            status_date=promulgated,
        )


# --------------------------------------------------------------------------------------------------
# Laws.Africa (Indigo Content API) — pan-African Akoma Ntoso. ONE API/format covers many African
# jurisdictions (FRBR-URI document model). Archetype B: every content endpoint is token-gated (free
# token at platform.laws.africa; sandbox = 100 calls/day, 1 country). Per-country subclasses set the
# region + FRBR place code + seed URIs. Stays dormant until settings.lawsafrica_token is set.
# **LICENSING**: commons content is CC-BY-NC-SA (non-commercial) — clear commercial licensing with
# Laws.Africa before ingesting full text into the paid product (metadata + link-out is the safe mode).
# UNVERIFIED end-to-end (no token during build); confirm response shape on first authenticated run.
#   law text: GET api.laws.africa/v2/{frbr_uri}/eng.xml  (Bearer token) ; /eng.json for the title
# --------------------------------------------------------------------------------------------------

LAWSAFRICA_API = "https://api.laws.africa/v2"
AFRICA_EPR_TERMS = ("waste", "packaging", "extended producer", "plastic", "e-waste",
                    "recycling", "circular economy", "deposit")


class LawsAfricaClient(ForeignSourceClient):
    """Indigo Content API base. Subclass per country: set region, place (FRBR code), reader, SEEDS."""

    source = "lawsafrica"
    place: str = ""          # FRBR place code, e.g. "za"
    reader: str = "https://lawlibrary.org.za"
    SEEDS: list[dict] = []

    @staticmethod
    def _token() -> str:
        from app.config import settings
        return settings.lawsafrica_token

    def _hdr(self) -> dict:
        return {**_BROWSER_HEADERS, "Authorization": f"Bearer {self._token()}"}

    async def discover(self) -> list[tuple[str, str]]:
        if not self._token():
            log.warning("lawsafrica_no_token",
                        hint="set lawsafrica_token (platform.laws.africa); clear CC-BY-NC-SA commercial licensing")
            return []
        out: dict[str, str] = {s["uri"]: s["en"] for s in self.SEEDS}
        # Best-effort: enumerate the country's works and keyword-filter titles for the EPR cluster.
        try:
            r = await self.http.get(f"{LAWSAFRICA_API}/akn/{self.place}/.json", headers=self._hdr())
            if r.status_code == 200:
                for w in r.json().get("results", []):
                    uri = (w.get("frbr_uri") or "").lstrip("/")
                    title = (w.get("title") or "").lower()
                    if uri and any(t in title for t in AFRICA_EPR_TERMS):
                        out.setdefault(uri, "")
        except (httpx.HTTPError, ValueError) as e:
            log.warning("lawsafrica_list_failed", place=self.place, error=str(e))
        log.info("lawsafrica_discovered", place=self.place, total=len(out))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        if not self._token():
            return None
        hdr = self._hdr()
        title = english_label or source_id
        try:
            j = await self.http.get(f"{LAWSAFRICA_API}/{source_id}/eng.json", headers=hdr)
            if j.status_code == 200:
                title = j.json().get("title") or title
            x = await self.http.get(f"{LAWSAFRICA_API}/{source_id}/eng.xml", headers=hdr)
            x.raise_for_status()
        except (httpx.HTTPError, ValueError) as e:
            log.warning("lawsafrica_fetch_failed", uri=source_id, error=str(e))
            return None
        full_text = _strip_tags(x.text)
        if len(full_text) < 100:
            log.warning("lawsafrica_thin_text", uri=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source, title=title,
            full_text=full_text, source_url=f"{self.reader}/{source_id}", english_label=english_label,
        )


class LawsAfricaZAClient(LawsAfricaClient):
    region = "ZA"
    place = "za"
    reader = "https://lawlibrary.org.za"
    SEEDS = [
        {"uri": "akn/za/act/2008/59", "en": "National Environmental Management: Waste Act 59 of 2008"},
        {"uri": "akn/za/act/gn/2020/1184", "en": "Extended Producer Responsibility Regulations, 2020"},
    ]


class LawsAfricaKEClient(LawsAfricaClient):
    region = "KE"
    place = "ke"
    reader = "https://new.kenyalaw.org"
    SEEDS = [
        {"uri": "akn/ke/act/2022/31", "en": "Sustainable Waste Management Act, No. 31 of 2022"},
    ]


# --------------------------------------------------------------------------------------------------
# Indigo / Akoma Ntoso law portals — a shared base for the open, no-token African law sites that all run
# Laws.Africa's Indigo software: Kenya Law (new.kenyalaw.org) and the AfricanLII "peachjam" network
# (*.lii.org). Each work is server-rendered as themed HTML at {base_url}/{uri}/eng with the statute body
# in a <la-akoma-ntoso> web component; site chrome (nav/footer) sits outside it. This is a DISTINCT, free
# path from the keyed api.laws.africa (whose commercial plan only entitles za-cpt on our account; every
# national jurisdiction there 403s) — we pay for that pan-African API only once there are paying
# customers. Archetype A. Caveats seen across the network: (a) some sites Cloudflare-challenge document
# pages (the interstitial carries "Just a moment"), (b) many works are catalog STUBS with no AKN text —
# both yield None here and are skipped by sync_foreign, exactly like a fetch miss.
# --------------------------------------------------------------------------------------------------

# The statute body is the light-DOM content of Indigo's <la-akoma-ntoso> element; strip it with _strip_tags.
_AKN_BODY_RE = re.compile(r"<la-akoma-ntoso\b[^>]*>(.*?)</la-akoma-ntoso>", re.S | re.I)
_AKN_PAGE_TITLE_RE = re.compile(r"<title>(.*?)</title>", re.S | re.I)
# Trailing site-name on the page <title>: "Short Title - Kenya Law" / "... - MalawiLII" / "... - Laws.Africa".
_AKN_TITLE_SUFFIX_RE = re.compile(r"\s*[-–—]\s*(?:[\w. ]*LII|Kenya Law|Laws?\.Africa)\s*$", re.I)
_CF_CHALLENGE_MARKER = "Just a moment"  # Cloudflare bot interstitial — the page carries no statute text


class IndigoAknClient(ForeignSourceClient):
    """Base for open Indigo/Akoma-Ntoso portals (Kenya Law + the AfricanLII network). Subclass sets
    region, source, base_url. Shared fetch: GET {base_url}/{uri}/eng, extract the <la-akoma-ntoso> body."""

    base_url: str = ""

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        uri = source_id.lstrip("/")
        url = f"{self.base_url}/{uri}/eng"
        try:
            resp = await self.http.get(url)
            resp.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("indigo_fetch_failed", region=self.region, uri=uri, error=str(e))
            return None
        if _CF_CHALLENGE_MARKER in resp.text:  # Cloudflare challenge -> no content available to HTTP
            log.warning("indigo_cf_blocked", region=self.region, uri=uri)
            return None
        body = _AKN_BODY_RE.search(resp.text)
        full_text = _strip_tags(body.group(1)) if body else ""
        if len(full_text) < 200:  # catalog stub / missing container -> no usable text
            log.warning("indigo_thin_text", region=self.region, uri=uri, chars=len(full_text))
            return None
        full_text = cap_for_tsvector(full_text)
        # Prefer the page's own <title> (minus the site suffix) for the official name; fall back to the
        # curated English label, then the raw URI.
        title = english_label or uri
        mt = _AKN_PAGE_TITLE_RE.search(resp.text)
        if mt:
            official = _AKN_TITLE_SUFFIX_RE.sub("", _strip_tags(mt.group(1))).strip()
            if official:
                title = official
        return ForeignLaw(
            source_id=uri,
            region=self.region,
            source=self.source,
            title=title,
            full_text=full_text,
            source_url=url,
            english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# Kenya — new.kenyalaw.org, the National Council for Law Reporting's own public Indigo instance. region
# ="KE", source="kenyalaw" (namespaces the foreign_id apart from the dormant LawsAfrica KE seeds, so the
# two never collide if the paid pan-African API is enabled). Seed-only: the public /legislation/ index is
# a curated partial that OMITS recently gazetted EPR statutes (the 2022 Waste Act isn't in it), so —
# as with India/FAOLEX — curated seeds, not index enumeration, are the reliable discovery path.
# --------------------------------------------------------------------------------------------------

KENYALAW_BASE = "https://new.kenyalaw.org"

# Canonical Kenyan circular-economy / EPR cluster (verified to resolve on new.kenyalaw.org). Over-
# inclusive is fine — the region-aware Haiku classifier judges ce_relevant at the confidence floor.
KE_SEED_LAWS: list[dict] = [
    {"uri": "akn/ke/act/2022/31",
     "en": "Sustainable Waste Management Act, No. 31 of 2022"},
    {"uri": "akn/ke/act/1999/8",
     "en": "Environmental Management and Co-ordination Act (EMCA), No. 8 of 1999 (framework)"},
    {"uri": "akn/ke/act/ln/2006/121",
     "en": "EMCA (Waste Management) Regulations, 2006 (Legal Notice 121)"},
]


class KenyaLawClient(IndigoAknClient):
    """new.kenyalaw.org (Kenya Law) adapter — open Indigo instance, no key. Seed-only."""

    region = "KE"
    source = "kenyalaw"
    base_url = KENYALAW_BASE

    async def discover(self) -> list[tuple[str, str]]:
        out = [(s["uri"], s["en"]) for s in KE_SEED_LAWS]
        log.info("ke_discovered", total=len(out), seeded=len(out))
        return out


# --------------------------------------------------------------------------------------------------
# AfricanLII network — the "peachjam" LII sites (ghalii.org, zambialii.org, malawilii.org, …) run the
# same Indigo/AKN stack as Kenya Law, open + no token. Discovery adds a best-effort peachjam full-text
# search over the EPR cluster on top of curated seeds: GET {base}/search/api/documents/?search=<q>&
# nature=Act returns JSON with a `results_html` fragment; we pull the /akn/<cc>/act/… work URIs out of it.
# Search is over-inclusive and occasionally flaky (Cloudflare), so seeds guarantee the flagship laws and
# fetch() drops any stub/CF page. Only sites verified to serve AKN text (not CF-walled) are registered.
# --------------------------------------------------------------------------------------------------

AFRICANLII_QUERIES = tuple(scope_terms("AFRICANLII"))  # generated from app/ingestion/scope_topics.py
# Keep the EPR / circular-economy / environmental-framework cluster; drop obvious non-CE search noise.
_AFRICANLII_KEEP_RE_BASE = re.compile(
    r"\benvironment(al)?\b|\bwaste\b|\bplastic\b|pollution|sanitat|e-?waste|hazardous|recycl|litter|packaging",
    re.I)
_AFRICANLII_KEEP_RE = re.compile(_AFRICANLII_KEEP_RE_BASE.pattern + "|" + scope_keep("AFRICANLII").pattern, re.I)
_AFRICANLII_DROP_RE = re.compile(
    r"universit|labour|customs|excise|invest|associat|water supply|printing|\bfund\b|tribunal|minerals"
    r"|education|secondary|nursing|small and medium", re.I)


def _africanlii_work_uri(href: str, place: str) -> str | None:
    """Reduce a peachjam result href (which may carry an expression date, #fragment, or /source suffix)
    to the bare work URI, e.g. '/akn/zm/act/1990/12/eng@1994-...#sec_3' -> 'akn/zm/act/1990/12'."""
    href = href.split("#")[0].split("/source")[0].split("/eng")[0]
    m = re.match(rf"/akn/{place}/act/(?:[a-z]+/)?\d+/[^/@]+", href)
    return m.group(0).lstrip("/") if m else None


class AfricanLIIClient(IndigoAknClient):
    """AfricanLII peachjam base. Subclass sets region, place (AKN country code), base_url, SEEDS."""

    source = "africanlii"
    place: str = ""             # AKN country code, e.g. "zm"
    SEEDS: list[dict] = []

    async def discover(self) -> list[tuple[str, str]]:
        out: dict[str, str] = {s["uri"]: s["en"] for s in self.SEEDS}
        for q in AFRICANLII_QUERIES:
            try:
                r = await self.http.get(
                    f"{self.base_url}/search/api/documents/", params={"search": q, "nature": "Act"})
                fragment = r.json().get("results_html", "")
            except (httpx.HTTPError, ValueError) as e:
                log.warning("africanlii_search_failed", region=self.region, q=q, error=str(e))
                continue
            for href, inner in re.findall(
                    rf'href="(/akn/{self.place}/act/[^"]+?)"[^>]*>(.*?)</a>', fragment, re.S):
                # Each result block has ONE fragment-less anchor carrying the work TITLE, plus section
                # deep-links (…#sec_N) whose text is a section heading. Filter on titles only — matching
                # section text pulls in huge unrelated codes (a "waste" section in the Penal/Mines Act).
                if "#" in href:
                    continue
                uri = _africanlii_work_uri(href, self.place)
                title = _strip_tags(inner)
                if (uri and title and len(title) > 10
                        and _AFRICANLII_KEEP_RE.search(title) and not _AFRICANLII_DROP_RE.search(title)):
                    out.setdefault(uri, "")
        log.info("africanlii_discovered", region=self.region, total=len(out), seeded=len(self.SEEDS))
        return list(out.items())


class ZambiaLiiClient(AfricanLIIClient):
    region = "ZM"
    place = "zm"
    base_url = "https://zambialii.org"
    SEEDS = [
        {"uri": "akn/zm/act/1990/12",
         "en": "Environmental Protection and Pollution Control Act, 1990 (Zambia)"},
    ]


class MalawiLiiClient(AfricanLIIClient):
    region = "MW"
    place = "mw"
    base_url = "https://malawilii.org"
    SEEDS = [
        {"uri": "akn/mw/act/1996/23", "en": "Environment Management Act (Malawi)"},
    ]


class RwandaLiiClient(AfricanLIIClient):
    region = "RW"
    place = "rw"
    base_url = "https://rwandalii.org"
    SEEDS = [
        {"uri": "akn/rw/act/law/2018/48", "en": "Law N°48/2018 on Environment (Rwanda framework)"},
        {"uri": "akn/rw/act/law/2019/17",
         "en": "Law N°17/2019 relating to the Prohibition of Manufacturing, Importation, Use and Sale of Plastic Carry Bags and Single-use Plastic Items"},
    ]


class SierraLeoneLiiClient(AfricanLIIClient):
    region = "SL"
    place = "sl"
    base_url = "https://sierralii.org"
    SEEDS = [
        {"uri": "akn/sl/act/2022/15", "en": "Environmental Protection Agency Act, 2022 (Sierra Leone)"},
    ]


# --------------------------------------------------------------------------------------------------
# Denmark — retsinformation.dk. Open, no key. No search API (SPA filters client-side), so seed ELI
# ids and fetch the server-rendered LexDania XML. Archetype A.
#   law text: GET /eli/lta/{year}/{number}/xml   (LexDania XML; <DocumentTitle> in <Meta>)
# --------------------------------------------------------------------------------------------------

DK_BASE = "https://www.retsinformation.dk/eli"
DK_SEED_LAWS: list[dict] = [
    {"id": "lta/2025/1146", "en": "Packaging Ordinance (Emballagebekendtgørelsen)"},
    {"id": "lta/2025/882", "en": "Extended Producer Responsibility for certain single-use plastic products"},
    {"id": "lta/2014/130", "en": "Waste Electrical and Electronic Equipment (WEEE) Ordinance"},
    {"id": "lta/2015/1453", "en": "Batteries and Accumulators Ordinance"},
    {"id": "lta/2019/1337", "en": "End-of-Life Vehicles Ordinance"},
    {"id": "lta/2019/1218", "en": "Environmental Protection Act (Miljøbeskyttelsesloven)"},
]
_DK_TITLE_RE = re.compile(r"<DocumentTitle[^>]*>(.*?)</DocumentTitle>", re.S)


class DenmarkRetsinfoClient(ForeignSourceClient):
    """retsinformation.dk adapter. Danish consolidated law, LexDania XML, no key (curated seeds)."""

    region = "DK"
    source = "retsinfo"

    async def discover(self) -> list[tuple[str, str]]:
        log.info("dk_discovered", total=len(DK_SEED_LAWS))
        return [(s["id"], s["en"]) for s in DK_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            r = await self.http.get(f"{DK_BASE}/{source_id}/xml")
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("dk_fetch_failed", id=source_id, error=str(e))
            return None
        tm = _DK_TITLE_RE.search(r.text)
        title = _strip_tags(tm.group(1)) if tm else (english_label or source_id)
        full_text = _strip_tags(r.text)
        if len(full_text) < 100:
            log.warning("dk_thin_text", id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source, title=title,
            full_text=full_text, source_url=f"{DK_BASE}/{source_id}", english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# Finland — opendata.finlex.fi (new 2024 Finlex). Open, no key. Akoma Ntoso 3.0 (same family as CH).
# Fetch-by-id (no clean enumeration), so seed statute ids. Request /fin@ for clean Finnish text.
#   law text: GET /finlex/avoindata/v1/akn/fi/act/statute/{year}/{number}/fin@  (AKN; <docTitle>)
# --------------------------------------------------------------------------------------------------

FI_BASE = "https://opendata.finlex.fi/finlex/avoindata/v1/akn/fi/act/statute"
FI_SEED_LAWS: list[dict] = [
    {"id": "2011/646", "en": "Waste Act (Jätelaki)"},
    {"id": "2021/714", "en": "Act amending the Waste Act"},
    {"id": "2014/519", "en": "Government Decree on Waste Electrical and Electronic Equipment"},
    {"id": "2014/520", "en": "Government Decree on Batteries and Accumulators"},
    {"id": "2021/1029", "en": "Government Decree on Packaging and Packaging Waste"},
    {"id": "2015/123", "en": "Government Decree on End-of-Life Vehicles"},
    {"id": "2021/771", "en": "Government Decree on Certain Plastic Products"},
]
_FI_TITLE_RE = re.compile(r"<docTitle[^>]*>(.*?)</docTitle>", re.S)


class FinlandFinlexClient(ForeignSourceClient):
    """opendata.finlex.fi adapter. Finnish statutes, Akoma Ntoso XML, no key (curated seeds)."""

    region = "FI"
    source = "finlex"

    async def discover(self) -> list[tuple[str, str]]:
        log.info("fi_discovered", total=len(FI_SEED_LAWS))
        return [(s["id"], s["en"]) for s in FI_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            r = await self.http.get(f"{FI_BASE}/{source_id}/fin@")
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("fi_fetch_failed", id=source_id, error=str(e))
            return None
        tm = _FI_TITLE_RE.search(r.text)
        title = _strip_tags(tm.group(1)) if tm else (english_label or source_id)
        full_text = _strip_tags(r.text)
        if len(full_text) < 100:
            log.warning("fi_thin_text", id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source, title=title,
            full_text=full_text, source_url=f"{FI_BASE}/{source_id}/fin@", english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# Luxembourg — legilux / data.legilux.public.lu. Open, no key. SAME JOLux + Akoma Ntoso stack as CH
# Fedlex. The ELI is an RDF id (content-neg 404s); fetch the explicit /fr/xml manifestation. Seed the
# ELI expression paths (SPARQL title search also works). Archetype A. French only.
#   law text: GET http://data.legilux.public.lu/{eli}/xml   (Akoma Ntoso 3.0)
# --------------------------------------------------------------------------------------------------

LU_BASE = "http://data.legilux.public.lu"  # http:// on the data host (https manifestation 404s)
LU_SEED_LAWS: list[dict] = [
    {"eli": "eli/etat/leg/loi/2017/03/21/a330/jo/fr", "en": "Law on packaging and packaging waste"},
    {"eli": "eli/etat/leg/loi/2022/06/09/a266/jo/fr", "en": "Law on waste electrical and electronic equipment (WEEE)"},
    {"eli": "eli/etat/leg/loi/2022/06/09/a269/jo/fr", "en": "Law on single-use plastic products"},
    # The 2012 waste law repealed and replaced the law of 17 June 1994 (seeded here until 2026-12-15).
    {"eli": "eli/etat/leg/loi/2012/03/21/n1/jo/fr", "en": "Law of 21 March 2012 on waste management"},
    {"eli": "eli/etat/leg/rgd/2018/07/02/a562/jo/fr", "en": "Grand-ducal regulation on end-of-life vehicles"},
]
_LU_TITLE_RE = re.compile(r"<docTitle[^>]*>(.*?)</docTitle>", re.S)


class LuxembourgLegiluxClient(ForeignSourceClient):
    """legilux adapter. Luxembourg consolidated law, Akoma Ntoso XML (JOLux), no key (curated seeds)."""

    region = "LU"
    source = "legilux"

    async def discover(self) -> list[tuple[str, str]]:
        log.info("lu_discovered", total=len(LU_SEED_LAWS))
        return [(s["eli"], s["en"]) for s in LU_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            r = await self.http.get(f"{LU_BASE}/{source_id}/xml")
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("lu_fetch_failed", eli=source_id, error=str(e))
            return None
        tm = _LU_TITLE_RE.search(r.text)
        title = _strip_tags(tm.group(1)) if tm else (english_label or source_id)
        full_text = _strip_tags(r.text)
        if len(full_text) < 100:
            log.warning("lu_thin_text", eli=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source, title=title,
            full_text=full_text, source_url=f"https://legilux.public.lu/{source_id}", english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# Estonia — Riigi Teataja public-api. Open, no key (the Angular site calls this REST API). Seed
# numeric akt ids; fetch the consolidated HTML (or /xml). Archetype A. English exists for headline
# acts under separate EN ids (we ingest Estonian; classifier is region-aware).
#   law text: GET /public-api/api/v1/akt/{id}/blob-html
# --------------------------------------------------------------------------------------------------

EE_BASE = "https://www.riigiteataja.ee/public-api/api/v1"
EE_PAGE = "https://www.riigiteataja.ee/akt/{id}"
EE_SEED_LAWS: list[dict] = [
    {"id": "749804", "en": "Waste Act (Jäätmeseadus)"},
    {"id": "113032019103", "en": "Packaging Act (Pakendiseadus)"},
    {"id": "918053", "en": "Packaging Excise Duty Act (Pakendiaktsiisi seadus)"},
]


class EstoniaRiigiClient(ForeignSourceClient):
    """Riigi Teataja adapter. Estonian consolidated law via the public REST API, no key (seeds)."""

    region = "EE"
    source = "riigiteataja"

    async def discover(self) -> list[tuple[str, str]]:
        log.info("ee_discovered", total=len(EE_SEED_LAWS))
        return [(s["id"], s["en"]) for s in EE_SEED_LAWS]

    async def _pub_date(self, akt_id: str) -> "datetime.date | None":
        """Publication date from the akt metadata JSON (the blob-html the body uses has no date).
        avaldamiseKuupaev is null on historical-version ids -> fall back to kehtivuseAlgus (in-force)."""
        try:
            r = await self.http.get(f"{EE_BASE}/akt/{akt_id}")
            r.raise_for_status()
            p = (r.json() or {}).get("aktiParameetrid") or {}
        except (httpx.HTTPError, ValueError) as e:
            log.warning("ee_meta_failed", id=akt_id, error=str(e))
            return None
        return _iso_to_date(p.get("avaldamiseKuupaev") or p.get("kehtivuseAlgus"))

    async def _current_id(self, akt_id: str) -> str:
        """The id of the version in force today. Every consolidated version has its own akt id, so a seed
        pins whichever version was current when it was added (749804 is the Waste Act of 2004-05);
        ?leiaKehtiv=true answers with the in-force version's id. The row keeps the seed id, so a refresh
        updates its text instead of adding a row per version. Falls back to the seed id."""
        try:
            r = await self.http.get(f"{EE_BASE}/akt/{akt_id}", params={"leiaKehtiv": "true"})
            r.raise_for_status()
            cur = (r.json() or {}).get("kehtivId")
        except (httpx.HTTPError, ValueError) as e:
            log.warning("ee_current_failed", id=akt_id, error=str(e))
            return akt_id
        return str(cur) if cur else akt_id

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        akt_id = await self._current_id(source_id)
        try:
            r = await self.http.get(f"{EE_BASE}/akt/{akt_id}/blob-html")
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("ee_fetch_failed", id=akt_id, error=str(e))
            return None
        full_text = _strip_tags(r.text)
        if len(full_text) < 100:
            log.warning("ee_thin_text", id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=EE_PAGE.format(id=akt_id), english_label=english_label,
            status_date=await self._pub_date(akt_id),
        )


# --------------------------------------------------------------------------------------------------
# Latvia — likumi.lv. Open (robots allows /ta/id/, Crawl-delay 1). The JSON API is metadata-only, so
# scrape the server-rendered HTML full text (clean, UTF-8, no OCR). Seed ids; cut to the content div.
# Archetype C (no search API) but seed-fetchable like the A adapters.
#   law text: GET https://likumi.lv/ta/id/{id}   (HTML; body in div.doc / div.text)
# --------------------------------------------------------------------------------------------------

LV_BASE = "https://likumi.lv/ta/id"
LV_SEED_LAWS: list[dict] = [
    {"id": "221378", "en": "Waste Management Law"},
    {"id": "57207", "en": "Packaging Law"},
    {"id": "124707", "en": "Natural Resources Tax Law"},
    {"id": "267716", "en": "Waste Electrical and Electronic Equipment regulation"},
]


class LatviaLikumiClient(ForeignSourceClient):
    """likumi.lv adapter. Latvian consolidated law, server-rendered HTML, no key (curated seeds)."""

    region = "LV"
    source = "likumi"

    async def discover(self) -> list[tuple[str, str]]:
        log.info("lv_discovered", total=len(LV_SEED_LAWS))
        return [(s["id"], s["en"]) for s in LV_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            r = await self.http.get(f"{LV_BASE}/{source_id}")
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("lv_fetch_failed", id=source_id, error=str(e))
            return None
        # Cut leading site nav: start at the law-body container.
        raw = r.text
        i = raw.find('class="doc"')
        if i == -1:
            i = raw.find('class="text"')
        full_text = _strip_tags(raw[i:] if i != -1 else raw)
        if len(full_text) < 100:
            log.warning("lv_thin_text", id=source_id, chars=len(full_text))
            return None
        # "Publicēts: … Latvijas Vēstnesis, <nr>, DD.MM.YYYY." — official publication date.
        pm = re.search(r"Public\w*ts.*?(\d{2}\.\d{2}\.\d{4})", raw, re.S)
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=f"{LV_BASE}/{source_id}", english_label=english_label,
            status_date=_dmy_to_date(pm.group(1)) if pm else None,
        )


# --------------------------------------------------------------------------------------------------
# Slovakia — Slov-Lex. Open, no key. The site is a React SPA, but its <noscript> static full-text
# mirror serves consolidated HTML in a dated directory tree. Seed act ids; pick the newest version
# file ≤ today. Archetype A.
#   index:    GET static.slov-lex.sk/static/SK/ZZ/{year}/{num}/   (lists {YYYYMMDD}.html versions)
#   law text: GET static.slov-lex.sk/static/SK/ZZ/{year}/{num}/{YYYYMMDD}.html
# --------------------------------------------------------------------------------------------------

SK_BASE = "https://static.slov-lex.sk/static/SK/ZZ"
SK_PAGE = "https://www.slov-lex.sk/pravne-predpisy/SK/ZZ/{id}/"
SK_SEED_LAWS: list[dict] = [
    {"id": "2015/79", "en": "Waste Act"},
    {"id": "2015/373", "en": "Decree on Extended Producer Responsibility"},
    {"id": "2015/366", "en": "Decree on record-keeping and reporting obligations"},
    {"id": "2019/302", "en": "Deposit-return scheme for single-use beverage packaging"},
]
_SK_DATE_RE = re.compile(r"(\d{8})\.html")


class SlovakiaSlovLexClient(ForeignSourceClient):
    """Slov-Lex adapter. Slovak consolidated law via the static HTML mirror, no key (curated seeds)."""

    region = "SK"
    source = "slovlex"

    async def discover(self) -> list[tuple[str, str]]:
        log.info("sk_discovered", total=len(SK_SEED_LAWS))
        return [(s["id"], s["en"]) for s in SK_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        import datetime

        base = f"{SK_BASE}/{source_id}"
        try:
            idx = await self.http.get(f"{base}/")
            idx.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("sk_index_failed", id=source_id, error=str(e))
            return None
        today = datetime.date.today().strftime("%Y%m%d")
        dates = sorted(d for d in set(_SK_DATE_RE.findall(idx.text)) if d <= today)
        if not dates:
            log.warning("sk_no_version", id=source_id)
            return None
        try:
            doc = await self.http.get(f"{base}/{dates[-1]}.html")
            doc.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("sk_doc_failed", id=source_id, error=str(e))
            return None
        full_text = _strip_tags(doc.text)
        if len(full_text) < 100:
            log.warning("sk_thin_text", id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=SK_PAGE.format(id=source_id), english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# Lithuania — e-seimas.lrs.lt (Seimas legal acts register / TAR). Open, no key. The `/rs/legalact/`
# machine path returns the full document directly (the `/portal/` path is a JSF SPA; e-tar.lt 403s).
# Seed act ids (TAIS.* or 32-hex GUID). Archetype A. Browser UA required.
#   law text: GET /rs/legalact/TAD/{id}/   (HTML)
# --------------------------------------------------------------------------------------------------

LT_BASE = "https://e-seimas.lrs.lt/rs/legalact/TAD"
LT_PAGE = "https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/{id}"
LT_SEED_LAWS: list[dict] = [
    {"id": "TAIS.59267", "en": "Law on Waste Management"},
    {"id": "TAIS.161216", "en": "Law on Management of Packaging and Packaging Waste"},
    {"id": "TAIS.80721", "en": "Law on Pollution Tax"},
    {"id": "TAIS.325345", "en": "Producer-responsibility waste rules (WEEE / batteries / ELV)"},
]


class LithuaniaESeimasClient(ForeignSourceClient):
    """e-seimas.lrs.lt adapter. Lithuanian law via the /rs/ machine path, no key (curated seeds)."""

    region = "LT"
    source = "eseimas"

    async def discover(self) -> list[tuple[str, str]]:
        log.info("lt_discovered", total=len(LT_SEED_LAWS))
        return [(s["id"], s["en"]) for s in LT_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            r = await self.http.get(f"{LT_BASE}/{source_id}/")
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("lt_fetch_failed", id=source_id, error=str(e))
            return None
        full_text = _strip_tags(r.text)
        if len(full_text) < 100:
            log.warning("lt_thin_text", id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=LT_PAGE.format(id=source_id), english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# Slovenia — PISRS / Uradni list. Open, no key. PISRS has a JSON filter API, but full text lives on
# the official journal uradni-list.si addressed by the `sop` id. Seed sop ids. Archetype A.
#   law text: GET uradni-list.si/glasilo-uradni-list-rs/vsebina/{sop}   (HTML)
# --------------------------------------------------------------------------------------------------

SI_BASE = "https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina"
SI_SEED_LAWS: list[dict] = [
    {"id": "2021-01-1053", "en": "Decree on packaging and packaging waste"},
    {"id": "2015-01-1513", "en": "Decree on waste"},
    {"id": "2010-01-0111", "en": "Decree on batteries and accumulators"},
    {"id": "2024-01-2498", "en": "Decree implementing the EU Batteries Regulation"},
    {"id": "2021-01-2724", "en": "Decree banning certain single-use plastic products"},
]


class SloveniaUradniClient(ForeignSourceClient):
    """Uradni list adapter. Slovenian consolidated law by sop id, no key (curated seeds)."""

    region = "SI"
    source = "uradnilist"

    async def discover(self) -> list[tuple[str, str]]:
        log.info("si_discovered", total=len(SI_SEED_LAWS))
        return [(s["id"], s["en"]) for s in SI_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            r = await self.http.get(f"{SI_BASE}/{source_id}")
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("si_fetch_failed", id=source_id, error=str(e))
            return None
        full_text = _strip_tags(r.text)
        if len(full_text) < 100:
            log.warning("si_thin_text", id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=f"{SI_BASE}/{source_id}", english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# Czechia — e-Sbírka open data (Virtuoso SPARQL). Open, no key. The act's latest consolidated text is
# assembled from text-fragments. Quirks: send a NON-browser UA (Mozilla → HTTP 500) and the vocab
# IRI carries literal Czech accents. Archetype A.
#   law text: POST opendata.eselpoint.gov.cz/sparql (fragments of má-poslední-znění) -> concat ?txt
# --------------------------------------------------------------------------------------------------

CZ_SPARQL = "https://opendata.eselpoint.gov.cz/sparql"
CZ_PAGE = "https://www.e-sbirka.cz/sb/{year}/{num}"
CZ_SEED_LAWS: list[dict] = [
    {"id": "2001/477", "en": "Packaging Act (zákon o obalech)"},
    {"id": "2020/541", "en": "Waste Act (zákon o odpadech)"},
    {"id": "2020/542", "en": "End-of-Life Products Act"},
]
# Latest-consolidated full text: walk version -> má-fragment-znění -> fragment -> text (an indexed join;
# matching fragment URLs by string prefix scanned every fragment in the store and timed out / 403'd).
# Order by pořadí-fragmentu (document order) — ordering by URL anchor sorted par_10 before par_2.
# Known publisher gap (2026-10-23): for 2020/541 and 2020/542 every version lists its fragments but the
# fragment resources carry no triples, so they return nothing and keep the text already stored.
_CZ_QUERY = (
    "PREFIX s: <https://slovník.gov.cz/datový/sbírka/pojem/> "
    "SELECT ?txt WHERE {{ "
    "<https://opendata.eselpoint.gov.cz/esel-esb/eli/cz/sb/{year}/{num}> s:má-poslední-znění ?v . "
    "?v s:má-fragment-znění ?frag . ?frag s:pořadí-fragmentu-znění-právního-aktu ?ord ; "
    "s:obsahuje-fragment ?obs . ?obs s:text-fragmentu ?txt . }} ORDER BY ?ord"
)


class CzechiaESbirkaClient(ForeignSourceClient):
    """e-Sbírka adapter. Czech consolidated law assembled via SPARQL text-fragments, no key (seeds)."""

    region = "CZ"
    source = "esbirka"
    _HDR = {"User-Agent": "curl/8.0", "Accept": "application/sparql-results+json"}

    async def discover(self) -> list[tuple[str, str]]:
        log.info("cz_discovered", total=len(CZ_SEED_LAWS))
        return [(s["id"], s["en"]) for s in CZ_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        year, num = source_id.split("/")
        try:
            r = await self.http.post(
                CZ_SPARQL, data={"query": _CZ_QUERY.format(year=year, num=num)}, headers=self._HDR
            )
            r.raise_for_status()
            bindings = r.json()["results"]["bindings"]
        except (httpx.HTTPError, ValueError) as e:
            log.warning("cz_fetch_failed", id=source_id, error=str(e))
            return None
        if not bindings:
            log.warning("cz_no_fragments", id=source_id)
            return None
        full_text = _strip_tags("\n".join(b["txt"]["value"] for b in bindings))
        if len(full_text) < 100:
            log.warning("cz_thin_text", id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=CZ_PAGE.format(year=year, num=num), english_label=english_label,
        )


# ==================================================================================================
# China (PRC) — 国家法律法规数据库 flk.npc.gov.cn (National Laws & Regulations Database, official).
# Grade A-: no auth, no captcha on the read path, no US geo-block, no UA requirement (verified live
# 2026-07-03). The site is a Vue SPA rebuilt ~2025 — all pre-2025 scraping prior art is dead; the
# endpoints below were reverse-engineered from the current JS bundle + confirmed end-to-end:
#   discover: POST /law-search/search/list  {searchContent, searchRange:1, searchType:1, pageNum, pageSize}
#             -> {total, rows:[{bbbs, title(<em>-highlighted), sxx(status), gbrq, sxrq, flxz, ...}]}
#             (omit orderByParam entirely — an empty string 500s on the server's Jackson coercion)
#   detail:   GET  /law-search/search/flfgDetails?bbbs=<id>  -> {data:{bbbs, ossFile, lsyg:[{title,...}]}}
#             (lsyg[0].title = clean current title + amendment lineage; the body text is NOT here)
#   docx url: GET  /law-search/download/pc?format=docx&bbbs=<id>&fileId=  -> {data:{url:<presigned OBS>}}
#             (use data.url — the public https://flkoss.obs-bj2.cucloud.cn/... link; data.urlIn is an
#              internal 172.16.x address. Presigned ~1h expiry: fetch immediately.)
# Body text is available ONLY as the Word download -> docx_to_text(). PRC Copyright Law art.5(1)
# excludes laws/regulations from copyright, so commercial reuse is clear; Chinese full text is fine
# (region-aware classifier, JP precedent). Risk: the site was rebuilt once already, killing all prior
# scrapers — keep <=1 rps and treat any non-JSON response as a backoff/alarm signal.
# ==================================================================================================

CN_FLK_BASE = "https://flk.npc.gov.cn/law-search"
CN_FLK_PAGE = "https://flk.npc.gov.cn/detail2.html?{bbbs}"  # human SPA deep-link (best-effort)

# Curated marquee CE/EPR statutes, keyed by bbbs (verified present 2026-07-03). Guarantees inclusion
# + carries an English label regardless of search drift; the classifier still assigns instrument/material.
CN_SEED_LAWS: list[dict] = [
    # Provincial law, current edition (amended 2026-09-30; first adopted 2019-12-31). `sub` = state code.
    {"bbbs": "ff8081819ff54a6401a13fd9d1617356", "sub": "CN-HI",
     "en": "Hainan Special Economic Zone Regulation Prohibiting Single-Use Non-Degradable Plastic Products"},
    {"bbbs": "ff808081729c65d801729d455fad04be",
     "en": "Law of the People's Republic of China on the Prevention and Control of Environmental Pollution by Solid Waste"},
    {"bbbs": "ff8080816f135f46016f1d06082912c2",
     "en": "Circular Economy Promotion Law of the People's Republic of China"},
    {"bbbs": "2c909fdd678bf17901678bf737800631",
     "en": "Cleaner Production Promotion Law"},
    {"bbbs": "ff8080816f3e9784016f424f1b4a04d9",
     "en": "Regulations on the Recycling & Disposal of Waste Electrical & Electronic Products"},
    # Hainan's provincial plastics ban, current edition as amended 2026-09-30 (flk sxx=3). The wraps_dips
    # dive's FAOLEX copy (chn142868) was the 2008 predecessor. Each amendment gets a NEW bbbs on flk;
    # re-search the title after an amendment and swap the id.
    {"bbbs": "ff8081819ff54a6401a13fd9d1617356",
     "en": "Hainan Special Economic Zone Regulations Prohibiting Disposable Non-degradable Plastic Products "
           "(as amended 2026)"},
]

# Chinese CE/EPR search phrases — the CN analog of the EUR-Lex EuroVoc / FR discovery terms. Precise
# search (searchType:1) keeps the hit list tight; the Haiku confidence floor judges true relevance.
CN_DISCOVERY_TERMS = list(scope_terms("CN"))  # generated from app/ingestion/scope_topics.py

# flk `sxx` status codes (inferred from data): 3=in force, 2=superseded by amendment, 4=adopted
# not-yet-effective, 1=repealed/expired. Ingest 3 + 4 (current + upcoming); skip 1/2 in discovery.
_CN_STATUS = {3: "enacted", 4: "adopted", 2: "superseded", 1: "repealed"}


def cn_date(raw: str | None) -> "datetime.date | None":
    """Parse a flk date string (公布日期 gbrq / 施行日期 sxrq), format 'YYYY-MM-DD', into a date."""
    return _iso_to_date(raw)


class ChinaFlkClient(ForeignSourceClient):
    """flk.npc.gov.cn adapter. PRC national laws + State Council/provincial regs; body via DOCX."""

    region = "CN"
    source = "flk"

    def __init__(self, timeout: float = 60.0):
        super().__init__(timeout)
        # bbbs -> {"title", "status"} captured in discover() so fetch() avoids a re-search.
        self._meta: dict[str, dict] = {}

    async def discover(self) -> list[tuple[str, str]]:
        out: dict[str, str] = {seed["bbbs"]: seed["en"] for seed in CN_SEED_LAWS}
        for term in CN_DISCOVERY_TERMS:
            body = {"searchContent": term, "searchRange": 1, "searchType": 1,
                    "pageNum": 1, "pageSize": 20}
            try:
                resp = await self.http.post(f"{CN_FLK_BASE}/search/list", json=body)
                resp.raise_for_status()
                data = resp.json()
            except (httpx.HTTPError, ValueError) as e:
                log.warning("cn_search_failed", term=term, error=str(e))
                continue
            for row in data.get("rows", []):
                bbbs = row.get("bbbs")
                if not bbbs or row.get("sxx") in (1, 2):  # skip repealed / superseded editions
                    continue
                self._meta[bbbs] = {
                    "title": _strip_tags(row.get("title", "")),  # drop the <em> highlight tags
                    "status": _CN_STATUS.get(row.get("sxx"), "enacted"),
                    "gbrq": row.get("gbrq"),  # 公布日期 (promulgation date) — the real status_date
                }
                out.setdefault(bbbs, "")
        log.info("cn_discovered", total=len(out), seeded=sum(1 for v in out.values() if v))
        return list(out.items())

    async def _details(self, bbbs: str) -> dict:
        """flfgDetails -> the `data` object (clean title via lsyg[0], ossFile paths, lineage)."""
        try:
            r = await self.http.get(f"{CN_FLK_BASE}/search/flfgDetails", params={"bbbs": bbbs})
            r.raise_for_status()
            return r.json().get("data") or {}
        except (httpx.HTTPError, ValueError) as e:
            log.warning("cn_details_failed", bbbs=bbbs, error=str(e))
            return {}

    async def _docx_url(self, bbbs: str) -> str | None:
        """download/pc -> the public presigned OBS url (data.url, NOT the internal data.urlIn)."""
        try:
            r = await self.http.get(f"{CN_FLK_BASE}/download/pc",
                                    params={"format": "docx", "bbbs": bbbs, "fileId": ""})
            r.raise_for_status()
            return (r.json().get("data") or {}).get("url")
        except (httpx.HTTPError, ValueError) as e:
            log.warning("cn_docx_url_failed", bbbs=bbbs, error=str(e))
            return None

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        meta = self._meta.get(source_id, {})
        title = meta.get("title", "")
        status = meta.get("status", "enacted")
        gbrq = meta.get("gbrq")
        if not title or not gbrq:  # a seed not seen in a search — resolve title/date from flfgDetails
            det = await self._details(source_id)
            lsyg = det.get("lsyg") or []
            if not title and lsyg:
                title = _strip_tags(lsyg[0].get("title", ""))
            if not gbrq:  # top-level gbrq, else the earliest lineage entry's
                gbrq = det.get("gbrq") or (lsyg[0].get("gbrq") if lsyg else None)
        url = await self._docx_url(source_id)
        if not url:
            return None
        try:
            r = await self.http.get(url)  # presigned OBS link, fetch immediately (~1h expiry)
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("cn_docx_fetch_failed", bbbs=source_id, error=str(e))
            return None
        full_text = word_to_text(r.content)  # flk serves older local regulations as legacy .doc
        if len(full_text) < 100:
            log.warning("cn_thin_text", bbbs=source_id, chars=len(full_text))
            return None
        if not title:  # flfgDetails can come back without lsyg; a regulation's first line is its title
            first = next((ln.strip() for ln in full_text.splitlines() if ln.strip()), "")
            title = first[:120] if first and not first.startswith("（") else ""
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=title or english_label or source_id, full_text=full_text,
            source_url=CN_FLK_PAGE.format(bbbs=source_id), english_label=english_label, status=status,
            status_date=cn_date(gbrq),  # real 公布日期 (promulgation date) from flk
            subnational=next((s.get("sub") for s in CN_SEED_LAWS if s["bbbs"] == source_id), None),
        )


# --------------------------------------------------------------------------------------------------
# China State Council policy library — www.gov.cn. Server-rendered UTF-8 HTML (body in
# <div id="UCAP-CONTENT">) + a JSON title-search at sousuo.www.gov.cn. Covers the State Council /
# ministry INSTRUMENTS that flk omits (国发/国办发 opinions & plans — e.g. the 2016 EPR implementation
# plan). Verified live 2026-07-03. region="CN", source="govcn".
# --------------------------------------------------------------------------------------------------

CN_GOV_SEARCH = "https://sousuo.www.gov.cn/search-gov/data"
CN_GOV_SEED: list[dict] = [
    {"url": "https://www.gov.cn/zhengce/content/2017-01/03/content_5156043.htm",
     "en": "Extended Producer Responsibility (EPR) Implementation Plan (国办发〔2016〕99号)"},
]
CN_GOV_TERMS = list(scope_terms("CN_GOV"))  # generated from app/ingestion/scope_topics.py
_CN_GOV_URL_RE = re.compile(r'"url"\s*:\s*"(https?:[^"]*?gov\.cn/[^"]*?content_\d+\.htm)"')
_CN_GOV_TITLE_RE = re.compile(r"<title>(.*?)</title>", re.S | re.I)
# Trim the trailing site chrome that follows the article body on gov.cn content pages.
_CN_GOV_FOOTER_RE = re.compile(r"责任编辑|扫一扫在手机|【我要纠错】|相关稿件|分享到")


class ChinaGovCnClient(ForeignSourceClient):
    """www.gov.cn State Council policy-library adapter (opinions / plans / implementation measures)."""

    region = "CN"
    source = "govcn"

    @staticmethod
    def _path(url: str) -> str:
        return url.split("gov.cn/", 1)[-1]

    async def discover(self) -> list[tuple[str, str]]:
        out: dict[str, str] = {self._path(s["url"]): s["en"] for s in CN_GOV_SEED}
        for term in CN_GOV_TERMS:
            params = {"t": "zhengcelibrary_gw", "q": term, "searchfield": "title",
                      "type": "gwyzcwjk", "p": 1, "n": 10}
            try:
                r = await self.http.get(CN_GOV_SEARCH, params=params,
                                        headers={"Referer": "https://sousuo.www.gov.cn/"})
                r.raise_for_status()
                payload = r.text
            except httpx.HTTPError as e:
                log.warning("cn_gov_search_failed", term=term, error=str(e))
                continue
            for m in _CN_GOV_URL_RE.finditer(payload):
                out.setdefault(self._path(m.group(1).replace("\\/", "/")), "")
        log.info("cn_gov_discovered", total=len(out))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        url = source_id if source_id.startswith("http") else f"https://www.gov.cn/{source_id}"
        try:
            r = await self.http.get(url)
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("cn_gov_fetch_failed", url=url, error=str(e))
            return None
        raw = r.text
        tm = _CN_GOV_TITLE_RE.search(raw)
        title = _strip_tags(tm.group(1)).split("_")[0].strip() if tm else (english_label or source_id)
        idx = raw.find('id="UCAP-CONTENT"')
        body = raw[idx:] if idx != -1 else raw
        body = _CN_GOV_FOOTER_RE.split(body)[0]
        full_text = _strip_tags(body)
        if len(full_text) < 100:
            log.warning("cn_gov_thin_text", url=url, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=title, full_text=full_text, source_url=url, english_label=english_label,
        )


# ==================================================================================================
# Canada — federal + provinces (EPR is largely provincial; see docs/FEDERATED_EXPANSION_PLAN.md).
# All region="CA"; the province is carried in `source` (the UK-devolved precedent), so foreign_id
# stays unique as CA:<source>:<id> while the row's region/state is "CA".
# --------------------------------------------------------------------------------------------------
# Federal: Justice Laws (laws-lois.justice.gc.ca). Grade A — per-doc structured XML + a full catalog.
#   discover: GET /eng/XML/Legis.xml  -> repeating <UniqueId>/<LinkToXML>/<Title> blocks (EN + FR
#             interleaved; keep the /eng/ block). fetch: GET /eng/XML/<id>.xml -> <Statute> | <Regulation>
#             root (regulation XML carries a UTF-8 BOM). Licence: Reproduction of Federal Law Order
#             SI/97-5 — commercial reuse permitted.
# ==================================================================================================

# laws-lois.justice.gc.ca now answers scripts with a security-check page (403, Dec 2026), so the
# catalog and XML come from Justice Canada's own open-data mirror on GitHub, same XML and ids.
CA_JUSTICE_MIRROR = "https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main"
CA_JUSTICE_LOOKUP = CA_JUSTICE_MIRROR + "/lookup/lookup.xml"
CA_JUSTICE_PAGE = "https://laws-lois.justice.gc.ca/eng/{kind}/{id}/"
CA_FED_SEED: list[dict] = [
    {"id": "C-15.31", "en": "Canadian Environmental Protection Act, 1999 (CEPA)"},
    {"id": "SOR-2022-138", "en": "Single-use Plastics Prohibition Regulations"},
    {"id": "SOR-2021-25", "en": "Cross-border Movement of Hazardous Waste and Hazardous Recyclable Material Regulations"},
]
# EPR / circular-economy title keywords for scanning the federal catalog (English titles).
_CA_FED_KEYWORDS_BASE = re.compile(
    r"(recycl|\bwaste\b|plastic|packaging|hazardous|stewardship|environmental protection|"
    r"deposit|single-use|end-of-life|circular economy)", re.I
)
CA_FED_KEYWORDS = re.compile(_CA_FED_KEYWORDS_BASE.pattern + "|" + scope_keep("CA").pattern, re.I)
# "deposit" (for deposit-return) also hits banking law; drop those and other title noise.
CA_FED_DROP = re.compile(
    r"(deposit insurance|depositor|depository|\bdeposits\b|deposit-type|deposit refunds|legal deposit|"
    r"receipt and deposit|by-law|remission order|order transferring|tobacco|vaping|alcohol containers)", re.I
)


def _ca_fed_id(number: str) -> str:
    return number.strip().replace("/", "-").replace(" ", "_")


def _ca_fed_is_reg(source_id: str) -> bool:
    return source_id.startswith(("SOR-", "SI-", "C.R.C."))


class CanadaJusticeClient(ForeignSourceClient):
    """Justice Laws federal adapter. Enacted Canadian federal Acts + Regulations, structured XML."""

    region = "CA"
    source = "justice"

    def __init__(self, timeout: float = 60.0):
        super().__init__(timeout)

    async def discover(self) -> list[tuple[str, str]]:
        out: dict[str, str] = {seed["id"]: seed["en"] for seed in CA_FED_SEED}
        try:
            r = await self.http.get(CA_JUSTICE_LOOKUP)
            r.raise_for_status()
            catalog = r.text
        except httpx.HTTPError as e:
            log.warning("ca_fed_catalog_failed", error=str(e))
            return list(out.items())
        # English entries only. Acts are keyed by ChapterNumber (C-15.31); regulations by their
        # AlphaNumber with "/" and spaces made file-safe (SOR/2022-138 -> SOR-2022-138,
        # C.R.C., c. 870 -> C.R.C.,_c._870), which is also the mirror's file name.
        for m in re.finditer(r"<(Statute|Regulation)\b[^>]*>(.*?)</\1>", catalog, re.S):
            body = m.group(2)
            if "<Language>en</Language>" not in body:
                continue
            num_m = re.search(r"<(?:ChapterNumber|AlphaNumber)>([^<]+)<", body)
            title_m = re.search(r"<ShortTitle>([^<]+)</ShortTitle>", body)
            if not num_m or not title_m:
                continue
            uid = _ca_fed_id(num_m.group(1))
            title = html.unescape(title_m.group(1))
            if uid not in out and CA_FED_KEYWORDS.search(title) and not CA_FED_DROP.search(title):
                out[uid] = ""
        log.info("ca_fed_discovered", total=len(out), seeded=sum(1 for v in out.values() if v))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        kind = "regulations" if _ca_fed_is_reg(source_id) else "acts"
        try:
            r = await self.http.get(f"{CA_JUSTICE_MIRROR}/eng/{kind}/{source_id}.xml")
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("ca_fed_fetch_failed", id=source_id, error=str(e))
            return None
        raw = r.text.lstrip("﻿")  # regulation XML carries a UTF-8 BOM
        is_reg = "<Regulation" in raw[:400]
        title_m = re.search(r"<(LongTitle|ShortTitle)\b[^>]*>(.*?)</\1>", raw, re.S)
        title = _strip_tags(title_m.group(2)) if title_m else (english_label or source_id)
        full_text = _strip_tags(raw)
        if len(full_text) < 100:
            log.warning("ca_fed_thin_text", id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source, title=title,
            full_text=full_text, english_label=english_label,
            source_url=CA_JUSTICE_PAGE.format(kind="regulations" if is_reg else "acts", id=source_id),
        )


# --------------------------------------------------------------------------------------------------
# British Columbia: BC Laws CiviX. Grade A — append /xml to a document id for structured XML.
#   fetch:    GET /civix/document/id/complete/statreg/<id>/xml   (single-file reg/act part)
#   discover: GET /civix/search/complete/fullsearch?q=<term>&s=0&e=N -> <doc><CIVIX_DOCUMENT_ID>/<..TITLE>
#             (default search is OR + very broad, so keep only hits whose TITLE looks EPR-relevant).
# Multi-part acts expose <id>_00 as an HTML TOC with parts at <id>_01.._NN; we seed the single-file
# regs (BC's core EPR levers) — multi-part act assembly is a later enhancement. Licence: BC Crown
# (Queen's Printer) licence — commercial use permitted.
# --------------------------------------------------------------------------------------------------

CA_BC_BASE = "https://www.bclaws.gov.bc.ca/civix"
CA_BC_DOC = CA_BC_BASE + "/document/id/complete/statreg/{id}"
CA_BC_SEED: list[dict] = [
    {"id": "449_2004", "en": "Recycling Regulation (B.C. Reg. 449/2004)"},
    {"id": "254_2023", "en": "Single-Use and Plastic Waste Prevention Regulation (B.C. Reg. 254/2023)"},
]
CA_BC_TERMS = list(scope_terms("CA_BC"))  # generated from app/ingestion/scope_topics.py
_BC_DOC_ID_RE = re.compile(r"<CIVIX_DOCUMENT_ID>([^<]+)</CIVIX_DOCUMENT_ID>")
_BC_DOC_TITLE_RE = re.compile(r"<CIVIX_DOCUMENT_TITLE>([^<]+)</CIVIX_DOCUMENT_TITLE>")
_BC_RELEVANT_BASE = re.compile(
    r"(recycl|stewardship|producer responsibilit|deposit|packaging|beverage container|circular)", re.I
)
_BC_RELEVANT = re.compile(_BC_RELEVANT_BASE.pattern + "|" + scope_keep("CA_BC").pattern, re.I)
_BC_TITLE_RE = re.compile(r"<bcl:title\b[^>]*>(.*?)</bcl:title>", re.S | re.I)


# BC Laws: the deposit/filing date in the statreg XML (namespace prefix varies: <deposited> or
# <reg:deposited>), value like "October 7, 2004" — the regulation's effective enactment.
_BC_DEPOSITED_RE = re.compile(r"<(?:reg:)?deposited>([^<]+)</(?:reg:)?deposited>", re.I)


def _bc_id_year_date(source_id: str) -> "datetime.date | None":
    """Year-only fallback from the BC id '<regnum>_<year>[_pit]' (111_97 -> 1997, 449_2004 -> 2004)."""
    core = source_id[:-4] if source_id.endswith("_pit") else source_id
    parts = core.split("_")
    if len(parts) >= 2 and parts[1].isdigit():
        yr = int(parts[1])
        yr = yr if len(parts[1]) == 4 else 1900 + yr  # a 2-digit BC year is always 19xx
        if 1900 <= yr <= datetime.date.today().year + 1:
            return datetime.date(yr, 1, 1)
    return None


def _on_code_year_date(code: str) -> "datetime.date | None":
    """Year (Jan 1) from an Ontario e-Laws code — the first 2 digits are the year: regulation '210449'
    -> 2021, statute '16r12' -> 2016. Pivot at 50 so a 9x code reads 19xx (Ontario numbered regs ~1990+)."""
    if len(code) >= 2 and code[:2].isdigit():
        yy = int(code[:2])
        return datetime.date(1900 + yy if yy > 50 else 2000 + yy, 1, 1)
    return None


class CanadaBcLawsClient(ForeignSourceClient):
    """BC Laws CiviX adapter. British Columbia statutes/regulations, structured XML."""

    region = "CA"
    source = "bclaws"
    subnational = "CA-BC"

    def __init__(self, timeout: float = 45.0):
        super().__init__(timeout)
        self._titles: dict[str, str] = {}

    async def discover(self) -> list[tuple[str, str]]:
        out: dict[str, str] = {seed["id"]: seed["en"] for seed in CA_BC_SEED}
        for term in CA_BC_TERMS:
            params = {"q": term, "s": 0, "e": 25, "nFrag": 1, "lFrag": 80}
            try:
                r = await self.http.get(f"{CA_BC_BASE}/search/complete/fullsearch", params=params)
                r.raise_for_status()
                payload = r.text
            except httpx.HTTPError as e:
                log.warning("ca_bc_search_failed", term=term, error=str(e))
                continue
            for block in re.split(r"<doc\b", payload)[1:]:
                idm = _BC_DOC_ID_RE.search(block)
                tm = _BC_DOC_TITLE_RE.search(block)
                if not idm or not tm:
                    continue
                title = tm.group(1).strip()
                if not _BC_RELEVANT.search(title):  # tighten the broad OR search to EPR-ish titles
                    continue
                doc_id = idm.group(1).strip()
                self._titles[doc_id] = title
                out.setdefault(doc_id, "")
        log.info("ca_bc_discovered", total=len(out))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        if source_id.endswith("_00"):  # multi-part act root returns an HTML TOC, not statute XML
            log.info("ca_bc_skip_toc", id=source_id)
            return None
        try:
            r = await self.http.get(f"{CA_BC_DOC.format(id=source_id)}/xml")
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("ca_bc_fetch_failed", id=source_id, error=str(e))
            return None
        raw = r.text
        tm = _BC_TITLE_RE.search(raw)
        title = (_strip_tags(tm.group(1)) if tm
                 else self._titles.get(source_id) or english_label or source_id)
        full_text = _strip_tags(raw)
        if len(full_text) < 100:
            log.warning("ca_bc_thin_text", id=source_id, chars=len(full_text))
            return None
        dm = _BC_DEPOSITED_RE.search(raw)  # full deposit date; fall back to the year in the id
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source, title=title,
            full_text=full_text, source_url=CA_BC_DOC.format(id=source_id), english_label=english_label,
            status_date=(_en_longdate_to_date(dm.group(1)) if dm else None) or _bc_id_year_date(source_id),
        )


# --------------------------------------------------------------------------------------------------
# Ontario: e-Laws. The public pages (ontario.ca/laws/…) are a React SPA — DO NOT crawl them. The SPA
# is backed by an open, no-auth JSON API (reverse-engineered + verified live 2026-07-03):
#   fetch:    GET /laws/api/v2/legislation/en/doc-search/<type>/<code>
#             -> {volume, content:<consolidated HTML string, Word-derived markup>}
# We seed the enacted Ontario EPR statutes/regs (ids confirmed against the API; regulation code =
# yy + zero-padded reg number). Autocomplete-based discovery (/laws/api/v2/laws/autocomplete) is a
# later enhancement. source_id = "<type>/<code>". Licence: King's Printer for Ontario permits
# reproduction of statutes/regulations without permission. Risk: undocumented API — pin a health check.
# --------------------------------------------------------------------------------------------------

CA_ON_BASE = "https://www.ontario.ca/laws"
CA_ON_API = CA_ON_BASE + "/api/v2/legislation/en/doc-search/{type}/{code}"
CA_ON_PAGE = CA_ON_BASE + "/{type}/{code}"
CA_ON_SEED: list[dict] = [
    {"type": "statute", "code": "16r12", "en": "Resource Recovery and Circular Economy Act, 2016"},
    {"type": "regulation", "code": "210391", "en": "O. Reg. 391/21 — Blue Box"},
    {"type": "regulation", "code": "200522", "en": "O. Reg. 522/20: Electrical and Electronic Equipment"},
    {"type": "regulation", "code": "200542", "en": "O. Reg. 542/20 on extension of temporary suspension period"},
    {"type": "regulation", "code": "210449", "en": "O. Reg. 449/21 — Hazardous and Special Products"},
]


class CanadaOntarioClient(ForeignSourceClient):
    """Ontario e-Laws adapter over the SPA's backing JSON API (undocumented, no auth)."""

    region = "CA"
    source = "elaws"
    subnational = "CA-ON"

    async def discover(self) -> list[tuple[str, str]]:
        out = {f"{s['type']}/{s['code']}": s["en"] for s in CA_ON_SEED}
        log.info("ca_on_discovered", total=len(out))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            doc_type, code = source_id.split("/", 1)
        except ValueError:
            return None
        try:
            r = await self.http.get(CA_ON_API.format(type=doc_type, code=code))
            r.raise_for_status()
            data = r.json()
        except (httpx.HTTPError, ValueError) as e:
            log.warning("ca_on_fetch_failed", id=source_id, error=str(e))
            return None
        full_text = _strip_tags(data.get("content") or "")
        if len(full_text) < 100:
            log.warning("ca_on_thin_text", id=source_id, chars=len(full_text))
            return None
        title = english_label or _strip_tags(data.get("volume", "")) or source_id
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source, title=title,
            full_text=full_text, english_label=english_label,
            source_url=CA_ON_PAGE.format(type=doc_type, code=code),
            # API returns only consolidation dates; the code's leading 2 digits are the enactment year.
            status_date=_on_code_year_date(code),
        )


# --------------------------------------------------------------------------------------------------
# Manitoba — official site (web2.gov.mb.ca/laws), clean server HTML; the English view is the page path
# with ".php?lang=en". WRAP Act (C.C.S.M. c. W40) is the enabling EPR statute; the packaging/e-waste/
# tire stewardship regimes are regs under it. source_id = the site path sans ".php" ("statutes/ccsm/
# w040", "regs/current/195-2008"). Licence: OpenMB — permissive.
# --------------------------------------------------------------------------------------------------

CA_MB_BASE = "https://web2.gov.mb.ca/laws"
CA_MB_SEED: list[dict] = [
    {"id": "statutes/ccsm/w040", "en": "The Waste Reduction and Prevention Act (WRAP), C.C.S.M. c. W40 (Manitoba)"},
    {"id": "regs/current/195-2008", "en": "Packaging and Printed Paper Stewardship Regulation, M.R. 195/2008"},
]


class CanadaManitobaClient(ForeignSourceClient):
    """Manitoba Laws adapter — server HTML, English rendition via ?lang=en."""

    region = "CA"
    source = "mblaws"
    subnational = "CA-MB"

    async def discover(self) -> list[tuple[str, str]]:
        out = {s["id"]: s["en"] for s in CA_MB_SEED}
        log.info("ca_mb_discovered", total=len(out))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        url = f"{CA_MB_BASE}/{source_id}.php?lang=en"
        try:
            r = await self.http.get(url)
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("ca_mb_fetch_failed", id=source_id, error=str(e))
            return None
        full_text = _strip_tags(_SCRIPT_STYLE_RE.sub(" ", r.text))
        if len(full_text) < 100:
            log.warning("ca_mb_thin_text", id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=url, english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# Québec — LégisQuébec. EN document URLs 307-redirect to the /fr/ path with ?langCont=en (English text
# in a French URL); the base client follows redirects. The REP regime (Reg. respecting the recovery and
# reclamation of products) under the Environment Quality Act is the province's EPR core. source_id =
# "<coll>/<id>" (cs=statute, cr=reg). Licence unclear (no reproduction order) — build for analysis;
# flag before any redistribution.
# --------------------------------------------------------------------------------------------------

CA_QC_BASE = "https://www.legisquebec.gouv.qc.ca/en/document"
CA_QC_SEED: list[dict] = [
    {"id": "cs/Q-2", "en": "Environment Quality Act (Québec)"},
    # s. 227.0.4 bans trading in goods with planned obsolescence; Bill 29 (2023) also added repair duties.
    {"id": "cs/P-40.1", "en": "Consumer Protection Act (Québec)"},
    {"id": "cr/Q-2, r. 40.1", "en": "Regulation respecting the recovery and reclamation of products by enterprises"},
    {"id": "cr/Q-2, r. 46.01", "en": "Regulation respecting a system of selective collection of certain "
                                     "residual materials (Québec packaging EPR, modernized curbside system)"},
]


class CanadaQuebecClient(ForeignSourceClient):
    """LégisQuébec adapter — EN doc URLs redirect to /fr/…?langCont=en (English body, French URL)."""

    region = "CA"
    source = "legisquebec"
    subnational = "CA-QC"

    async def discover(self) -> list[tuple[str, str]]:
        out = {s["id"]: s["en"] for s in CA_QC_SEED}
        log.info("ca_qc_discovered", total=len(out))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        url = f"{CA_QC_BASE}/{quote(source_id, safe='/,')}"
        try:
            r = await self.http.get(url)
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("ca_qc_fetch_failed", id=source_id, error=str(e))
            return None
        full_text = _strip_tags(_SCRIPT_STYLE_RE.sub(" ", r.text))
        if len(full_text) < 100:
            log.warning("ca_qc_thin_text", id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=str(r.url), english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# Alberta — King's Printer. Consolidated PDFs are FREE (the paywall is print-only): /documents/<Acts|
# Regs>/<stem>.pdf. The Extended Producer Responsibility Regulation (AR 194/2022) is the province's EPR
# instrument. source_id = "<Acts|Regs>/<stem>". Licence: King's Printer — commercial reproduction OK.
# --------------------------------------------------------------------------------------------------

CA_AB_BASE = "https://kings-printer.alberta.ca/documents"
CA_AB_SEED: list[dict] = [
    {"id": "Regs/2022_194", "en": "Extended Producer Responsibility Regulation, AR 194/2022"},
    {"id": "Regs/2004_093", "en": "Designated Material Recycling and Management Regulation, AR 93/2004"},
    {"id": "Acts/E12", "en": "Environmental Protection and Enhancement Act (Alberta)"},
]


class CanadaAlbertaClient(ForeignSourceClient):
    """Alberta King's Printer adapter — free consolidated PDFs -> _pdf_to_text."""

    region = "CA"
    source = "kingsprinter"
    subnational = "CA-AB"

    async def discover(self) -> list[tuple[str, str]]:
        out = {s["id"]: s["en"] for s in CA_AB_SEED}
        log.info("ca_ab_discovered", total=len(out))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        url = f"{CA_AB_BASE}/{source_id}.pdf"
        try:
            r = await self.http.get(url)
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("ca_ab_fetch_failed", id=source_id, error=str(e))
            return None
        full_text = _pdf_to_text(r.content)
        if len(full_text) < 100:
            log.warning("ca_ab_thin_text", id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=url, english_label=english_label,
        )


# ==================================================================================================
# Australia — federal + states (EPR/container-deposit is largely state-level). region="AU"; the
# jurisdiction is carried in `source`. See docs/FEDERATED_EXPANSION_PLAN.md.
# --------------------------------------------------------------------------------------------------
# Federal: Register of Legislation. Grade A — OData v4 API (no auth); text via the website text view.
#   discover: GET /v1/titles?$filter=contains(name,'<term>')&$select=id,name,collection,status,isInForce
#   fetch:    GET https://www.legislation.gov.au/<id>/latest/text  (server HTML; the OData text stream
#             is broken). Licence: CC BY 4.0.
# --------------------------------------------------------------------------------------------------

AU_FED_API = "https://api.prod.legislation.gov.au/v1/titles"
AU_FED_TEXT = "https://www.legislation.gov.au/{id}/latest/text"
AU_FED_TERMS = list(scope_terms("AU"))  # generated from app/ingestion/scope_topics.py
# The OData API normally answers in ~2s but has stretches where requests hang past any sane timeout
# (2026-10-18: all four searches timed out at 45s, then answered in 2s minutes later). Retry with a
# pause so a slow spell costs a term a minute, not the week.
AU_FED_TIMEOUT = 90.0
AU_FED_RETRY_DELAYS = (10.0, 30.0)
AU_FED_MAX_PAGES = 20


def _describe_error(e: Exception) -> str:
    """httpx timeouts stringify to "" — keep the exception type so the log says what happened."""
    return f"{type(e).__name__}: {e}" if str(e) else type(e).__name__


async def _get_retrying(http: httpx.AsyncClient, url: str, *, params: dict | None = None,
                        timeout: float = AU_FED_TIMEOUT,
                        delays: tuple[float, ...] = AU_FED_RETRY_DELAYS) -> httpx.Response:
    """GET that retries transport errors (timeouts, resets) and 5xx; 4xx raise at once."""
    for attempt in range(len(delays) + 1):
        try:
            r = await http.get(url, params=params, timeout=timeout)
            if r.status_code < 500:
                r.raise_for_status()
                return r
            r.raise_for_status()
        except httpx.HTTPStatusError as e:
            if e.response.status_code < 500 or attempt == len(delays):
                raise
            err = e
        except httpx.TransportError as e:
            if attempt == len(delays):
                raise
            err = e
        log.info("au_fed_retry", url=url, attempt=attempt + 1, error=_describe_error(err))
        await asyncio.sleep(delays[attempt])
    raise AssertionError("unreachable")


class AustraliaFederalClient(ForeignSourceClient):
    """Federal Register of Legislation adapter (OData discovery + website text-view fetch)."""

    region = "AU"
    source = "legislation"

    async def discover(self) -> list[tuple[str, str]]:
        out: dict[str, str] = {}
        failed_terms = 0
        for term in AU_FED_TERMS:
            url: str | None = AU_FED_API
            params: dict | None = {"$filter": f"contains(name,'{term}')",
                                   "$select": "id,name,collection,status,isInForce"}
            pages = 0
            while url and pages < AU_FED_MAX_PAGES:
                try:
                    r = await _get_retrying(self.http, url, params=params)
                    data = r.json()
                except (httpx.HTTPError, ValueError) as e:
                    failed_terms += 1
                    log.warning("au_fed_search_failed", term=term, page=pages + 1,
                                error=_describe_error(e))
                    break
                pages += 1
                for row in data.get("value", []):
                    if row.get("collection") not in ("Act", "LegislativeInstrument"):
                        continue  # skip Gazette notices / other collections
                    if row.get("isInForce") is False:
                        continue
                    rid = row.get("id")
                    if rid:
                        out.setdefault(rid, row.get("name", ""))
                # OData server-side paging: the next link already carries the query.
                url, params = data.get("@odata.nextLink"), None
        log.info("au_fed_discovered", total=len(out), failed_terms=failed_terms)
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            r = await _get_retrying(self.http, AU_FED_TEXT.format(id=source_id))
        except httpx.HTTPError as e:
            log.warning("au_fed_fetch_failed", id=source_id, error=_describe_error(e))
            return None
        full_text = _strip_tags(r.text)
        if len(full_text) < 100:
            log.warning("au_fed_thin_text", id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=AU_FED_TEXT.format(id=source_id), english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# NSW / QLD / TAS share one platform + URL grammar ("EnAct"):
#   https://www.<host>/view/whole/<fmt>/inforce/current/act-YYYY-NNN
# QLD + TAS serve official consolidated XML (fmt="xml"); NSW is HTML-only (fmt="html") and REQUIRES a
# browser UA (403 without — the base client already sends one). Seeded with each state's CDS/EPR acts;
# A-Z browse discovery is a later enhancement. Licence: CC BY 4.0 in all three.
# --------------------------------------------------------------------------------------------------

# A fuller, realistic browser Accept set + gzip/deflate (NOT br — brotli 520s) for the EnAct hosts;
# harmless for QLD/TAS which serve XML fine without it.
_ENACT_HEADERS = {
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Accept-Encoding": "gzip, deflate",
}


async def impersonate_get(url: str, timeout: float = 45.0) -> str | None:
    """Fetch a URL through a browser-impersonating TLS stack (curl_cffi) to clear Cloudflare bot
    management that fingerprints the TLS ClientHello — headers/HTTP2/host tricks don't help because the
    block is at the handshake (system curl passes, plain httpx gets a hard 403). Used by NSW; the same
    escape hatch fits any future Cloudflare-fronted portal (e.g. SA's flaky WAF). Returns text or None."""
    r = await _impersonate_response(url, timeout)
    return r.text if r is not None else None


async def impersonate_get_bytes(url: str, timeout: float = 60.0) -> bytes | None:
    """impersonate_get for binary bodies (PDFs behind the same Cloudflare TLS check — Indonesia's BPK)."""
    r = await _impersonate_response(url, timeout)
    return r.content if r is not None else None


async def _impersonate_response(url: str, timeout: float):
    try:
        from curl_cffi.requests import AsyncSession
    except ImportError:
        log.warning("curl_cffi_missing", hint="pip install curl_cffi to fetch Cloudflare-fronted hosts")
        return None
    # Cloudflare 52x (520/522/524…) are transient origin/edge errors, not blocks — retry a couple times.
    for attempt in range(3):
        try:
            async with AsyncSession() as s:
                r = await s.get(url, impersonate="chrome", timeout=timeout)
        except Exception as e:  # curl_cffi raises its own (non-httpx) error hierarchy
            log.warning("impersonate_get_failed", url=url, error=str(e), attempt=attempt)
            continue
        if r.status_code == 200:
            return r
        if not (520 <= r.status_code <= 529):
            log.warning("impersonate_get_status", url=url, status=r.status_code)
            return None
        log.info("impersonate_get_retry", url=url, status=r.status_code, attempt=attempt)
    return None


class AustraliaEnActClient(ForeignSourceClient):
    """Shared base for the NSW/QLD/TAS 'view/whole' platform. Subclass sets host, source, fmt, seeds."""

    region = "AU"
    host: str = ""            # e.g. "legislation.qld.gov.au"
    fmt: str = "xml"          # "xml" (QLD/TAS) or "html" (NSW)
    seeds: list[dict] = []    # [{"id": "act-2011-031", "en": "…"}]
    impersonate: bool = False  # True for Cloudflare-fronted hosts (NSW) — fetch via curl_cffi

    def _doc_url(self, source_id: str) -> str:
        return f"https://www.{self.host}/view/whole/{self.fmt}/inforce/current/{source_id}"

    async def discover(self) -> list[tuple[str, str]]:
        out = {s["id"]: s["en"] for s in self.seeds}
        log.info("au_enact_discovered", source=self.source, total=len(out))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        url = self._doc_url(source_id)
        if self.impersonate:
            raw = await impersonate_get(url, self._timeout)
            if raw is None:
                log.warning("au_enact_fetch_failed", source=self.source, id=source_id, error="impersonate")
                return None
        else:
            try:
                r = await self.http.get(url, headers=_ENACT_HEADERS)
                r.raise_for_status()
                raw = r.text
            except httpx.HTTPError as e:
                log.warning("au_enact_fetch_failed", source=self.source, id=source_id, error=str(e))
                return None
        full_text = _strip_tags(raw)
        if len(full_text) < 100:
            log.warning("au_enact_thin_text", source=self.source, id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=self._doc_url(source_id), english_label=english_label,
        )


class AustraliaNswClient(AustraliaEnActClient):
    source = "nsw"
    subnational = "AU-NSW"
    host = "legislation.nsw.gov.au"
    fmt = "html"  # NSW XML export is a JS form; whole/html is the fetchable full text
    impersonate = True  # Cloudflare TLS-fingerprint challenge — fetch via curl_cffi
    seeds = [
        {"id": "act-2001-058", "en": "Waste Avoidance and Resource Recovery Act 2001"},
        {"id": "act-2021-031", "en": "Plastic Reduction and Circular Economy Act 2021 (NSW)"},
    ]


class AustraliaQldClient(AustraliaEnActClient):
    source = "qld"
    subnational = "AU-QLD"
    host = "legislation.qld.gov.au"
    fmt = "xml"
    seeds = [
        {"id": "act-2011-031",
         "en": "Waste Reduction and Recycling Act 2011"},
    ]


class AustraliaTasClient(AustraliaEnActClient):
    source = "tas"
    subnational = "AU-TAS"
    host = "legislation.tas.gov.au"
    fmt = "xml"
    seeds = [
        {"id": "act-2022-005", "en": "Container Refund Scheme Act 2022"},
    ]


# --------------------------------------------------------------------------------------------------
# ACT — legislation.act.gov.au. The HTML view is a JS chunk loader; the DOCX download is the fetchable
# full text: /DownloadFile/<a|sl>/<year-num>/current/DOCX/<year-num>.DOCX. The Waste Management and
# Resource Recovery Act 2016 carries the ACT container-deposit scheme. source_id = "<type>/<year-num>".
# Licence: CC BY (Territory legislation) — reproduction OK.
# --------------------------------------------------------------------------------------------------

AU_ACT_DOCX = "https://www.legislation.act.gov.au/DownloadFile/{type}/{num}/current/DOCX/{num}.DOCX"
AU_ACT_SEED: list[dict] = [
    {"id": "a/2016-51", "en": "Waste Management and Resource Recovery Act 2016 (ACT — container deposit)"},
]


class AustraliaActClient(ForeignSourceClient):
    """ACT Legislation Register adapter (DOCX download -> docx_to_text; the HTML view is a JS loader)."""

    region = "AU"
    source = "act"
    subnational = "AU-ACT"

    async def discover(self) -> list[tuple[str, str]]:
        out = {s["id"]: s["en"] for s in AU_ACT_SEED}
        log.info("au_act_discovered", total=len(out))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            doc_type, num = source_id.split("/", 1)
        except ValueError:
            return None
        url = AU_ACT_DOCX.format(type=doc_type, num=num)
        try:
            r = await self.http.get(url)
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("au_act_fetch_failed", id=source_id, error=str(e))
            return None
        full_text = docx_to_text(r.content)
        if len(full_text) < 100:
            log.warning("au_act_thin_text", id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=url, english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# WA — legislation.wa.gov.au. Lotus-Notes portal; the "RedirectURL?OpenAgent&query=<mrdoc>.htm" agent
# 302-redirects to the current consolidated HTML in the filestore (the base client follows redirects).
# The Waste Avoidance and Resource Recovery Act 2007 is the state EPR/waste framework. source_id = the
# "mrdoc_<n>" id (bumps on consolidation — re-scrape from the act homepage is a later enhancement).
# Licence: CC BY 4.0.
# --------------------------------------------------------------------------------------------------

AU_WA_REDIRECT = ("https://www.legislation.wa.gov.au/legislation/statutes.nsf/"
                  "RedirectURL?OpenAgent&query={id}.htm")
AU_WA_SEED: list[dict] = [
    {"id": "mrdoc_48005", "en": "Waste Avoidance and Resource Recovery Act 2007 (WA)"},
]


class AustraliaWaClient(ForeignSourceClient):
    """Western Australia legislation adapter (Lotus-Notes RedirectURL -> consolidated HTML)."""

    region = "AU"
    source = "wa"
    subnational = "AU-WA"

    async def discover(self) -> list[tuple[str, str]]:
        out = {s["id"]: s["en"] for s in AU_WA_SEED}
        log.info("au_wa_discovered", total=len(out))
        return list(out.items())

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        url = AU_WA_REDIRECT.format(id=source_id)
        try:
            r = await self.http.get(url)
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("au_wa_fetch_failed", id=source_id, error=str(e))
            return None
        full_text = _strip_tags(_SCRIPT_STYLE_RE.sub(" ", r.text))
        if len(full_text) < 100:
            log.warning("au_wa_thin_text", id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=str(r.url), english_label=english_label,
        )


# --------------------------------------------------------------------------------------------------
# India — FAOLEX (faolex.fao.org). India's EPR obligations are gazette Rules under the Environment
# (Protection) Act 1986: Plastic Waste, E-Waste, Battery Waste, Solid Waste. The official portals
# (cpcb.gov.in, moef.gov.in, indiacode.nic.in) are geo/UA/cert-gated from non-IN egress, but the FAO's
# FAOLEX mirror hosts each rule's full-text PDF at a deterministic, crawlable URL that IS reachable:
#   PDF:  https://faolex.fao.org/docs/pdf/ind{ID}.pdf   (ID = the LEX-FAOC number)
#   page: https://www.fao.org/faolex/results/details/en/c/LEX-FAOC{ID}/
# English-native statute (no multilingual extraction needed) — the classifier already fires on "Extended
# Producer Responsibility" here, so no Haiku-prompt change (unlike the LatAm shared-responsibility set).
# Seed-only: the FAOLEX search UI (www.fao.org) is bot-walled, so we pin the marquee EPR rules by
# VERIFIED LEX-FAOC id rather than live-discover. Region="IN" — India's ISO-3166 alpha-2; distinct from
# US-state Indiana, whose bills are region="US", state="IN" (jurisdiction_code US-IN vs India's IN).
#
# Gazette-PDF wrinkle: notifications from ~2022 on are printed bilingually (Hindi first, English after)
# in a custom Devanagari font that pypdf renders as "?" mojibake. The interleaved ENGLISH sections
# extract cleanly (verified: e-waste 2022 CHAPTER III body = 0% "?"), so _india_english() drops the
# mojibake lines — leaving clean English for both FTS and the Haiku excerpt.
# --------------------------------------------------------------------------------------------------

FAOLEX_DOC = "https://faolex.fao.org/docs/pdf/{prefix}{id}.pdf"
FAOLEX_PAGE = "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC{id}/"


def faolex_record_id(source_id: str) -> str:
    """FAOLEX's own record number, zero-padded to six digits as its site expects: LEX-FAOC73966 is
    "Document not found", LEX-FAOC073966 resolves. Non-numeric ids pass through unchanged."""
    return source_id.zfill(6) if source_id.isdigit() else source_id


def faolex_page(source_id: str) -> str:
    """The human-facing FAOLEX record page for a seed id."""
    return FAOLEX_PAGE.format(id=faolex_record_id(source_id))


@functools.lru_cache(maxsize=1)
def _faolex_dates() -> dict[str, dict]:
    path = EXTRA_SEEDS_DIR / "faolex_dates.json"
    if not path.exists():
        return {}
    try:
        rows = json.loads(path.read_text(encoding="utf-8"))
    except ValueError as e:
        log.warning("faolex_dates_unreadable", error=str(e))
        return {}
    return {str(k).lstrip("0"): v for k, v in rows.items() if isinstance(v, dict)}


def faolex_record_date(source_id: str) -> "datetime.date | None":
    """The "Date of text" FAOLEX shows on the law's record page, from data/foreign_seeds/faolex_dates.json.

    FAOLEX's record page is client-rendered behind a bot check and its data API needs a key, so these
    dates are read in a browser at seeding time and stored here (scripts/faolex_seed_dates.py lists the
    seeds still missing one and merges a browser pass in). A date FAOLEX marks "estimated" comes back as
    Jan 1 of its year, the year-only convention Bill.date_precision reads.
    """
    rec = _faolex_dates().get(source_id.lstrip("0")) if source_id.isdigit() else None
    if not rec:
        return None
    d = _iso_to_date(rec.get("date"))
    if d and rec.get("estimated"):
        return datetime.date(d.year, 1, 1)
    return d

# Text-layer sanity for FAOLEX PDFs. Some older PDFs extract as glyph ids ("52/10/12/60/...") or as a
# legacy national font decoded into Latin lookalikes ("TOU nepf Karn8toewc" for Greek). Both pass the
# length check, so without this they would be classified on garbage (paid, and usually ruled out of
# scope for the wrong reason). Skip and log them instead.
_EXPECTED_SCRIPT = {
    "GR": "greek", "CY": "greek",
    "BG": "cyrillic", "MK": "cyrillic", "UA": "cyrillic", "RU": "cyrillic", "BY": "cyrillic", "KZ": "cyrillic",
    "TH": "thai",
}
_SCRIPT_RANGES = {"greek": ((0x0370, 0x03FF), (0x1F00, 0x1FFF)), "cyrillic": ((0x0400, 0x052F),),
                  "thai": ((0x0E00, 0x0E7F),)}
_EN_STOP = {"the", "of", "and", "to", "in", "shall", "or", "for", "be", "by", "with", "on"}


def _garbled_reason(text: str, region: str) -> str | None:
    """Why an extracted text looks unreadable, or None if it looks like real prose."""
    sample = text[:60000]
    if not sample:
        return None
    letters = [ch for ch in sample if ch.isalpha()]
    if len(letters) / len(sample) < 0.4:
        return "mostly_non_letters"
    script = _EXPECTED_SCRIPT.get(region)
    if script:
        ranges = _SCRIPT_RANGES[script]
        native = sum(1 for ch in letters if any(lo <= ord(ch) <= hi for lo, hi in ranges))
        words = re.findall(r"[a-z]+", sample.lower())
        english = sum(1 for w in words if w in _EN_STOP) / max(1, len(words))
        if native / len(letters) < 0.2 and english < 0.04:
            return f"no_{script}_and_not_english"
    return None

# Marquee EPR / circular-economy rules, pinned by verified FAOLEX LEX-FAOC id (PDF existence + document
# identity confirmed against faolex.fao.org). `date` = the gazette notification date where known (else a
# year-only date is derived from the label). Covers the three core producer-responsibility streams
# (packaging, e-waste, batteries) + the solid-waste framework. Extend by adding a verified row.
IN_SEED_LAWS: list[dict] = [
    # State law, from the state pollution control board's English copy (FAOLEX has none).
    {"id": "mh-plastic-2018", "sub": "IN-MH", "date": "2018-03-23", "material": "plastics",
     "url": "https://www.mpcb.gov.in/sites/default/files/plastic-waste/rules/plasticwasteenglish119102020.pdf",
     "en": "Maharashtra Plastic and Thermocol Products (Manufacture, Usage, Sale, Transport, Handling and "
           "Storage) Notification, 2018, as amended"},
    {"id": "183721", "en": "Plastic Waste Management Rules, 2016",
     "material": "plastics", "date": "2016-03-18"},
    {"id": "227249", "en": "Plastic Waste Management (Amendment) Rules, 2024",
     "material": "plastics", "date": "2024-03-14"},
    {"id": "183711", "en": "E-Waste (Management) Rules, 2016",
     "material": "electronics", "date": "2016-03-23"},
    {"id": "227250", "en": "E-Waste (Management) Rules, 2022",
     "material": "electronics", "date": "2022-11-02"},
    {"id": "227293", "en": "Battery Waste Management Rules, 2022",
     "material": "batteries", "date": "2022-08-24"},
    {"id": "183723", "en": "Solid Waste Management Rules, 2016",
     "material": "waste", "date": "2016-04-08"},
    # Not in FAOLEX yet: the gazette copy (S.O. 388(E), 27 Jan 2026; in force 1 Apr 2026) as published
    # with MoEFCC's PIB release. Bilingual like the FAOLEX PDFs, so the English line filter applies.
    {"id": "swm-2026", "date": "2026-01-27",
     "url": "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jan/doc2026129773501.pdf",
     "page": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2219676",
     "en": "India Solid Waste Management Rules, 2026 (S.O. 388(E)) — four-stream segregation; bulk waste "
           "generators (20,000 m², 40,000 L water or 100 kg waste a day) process wet waste on site or "
           "buy EBWGR certificates",
     "material": "waste"},
    # The three PWM amendments a packaging brand owner needs most. Not in FAOLEX, so each comes from the
    # official gazette copy: eGazette (egazette.gov.in/WriteReadData/{year}/{gazette no}.pdf) or MoEFCC's
    # PIB release. Identity checked against the notification's own G.S.R. number, date and short title.
    {"id": "gsr-571e-2021", "date": "2021-08-12",
     "url": "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2021/aug/doc202181311.pdf",
     "en": "India Plastic Waste Management (Amendment) Rules, 2021 (G.S.R. 571(E)) — single-use plastic "
           "ban list from 1 July 2022 (plates, cups, glasses, cutlery, straws, stirrers, trays, sweet-box "
           "wrap, EPS decoration), carry bags 75 then 120 microns",
     "material": "plastics"},
    {"id": "gsr-133e-2022", "date": "2022-02-16",
     "url": "https://egazette.gov.in/WriteReadData/2022/233568.pdf",
     "en": "India Plastic Waste Management (Amendment) Rules, 2022 (G.S.R. 133(E)) — Guidelines on "
           "Extended Producer Responsibility for plastic packaging (Schedule II): categories I-IV, "
           "recycling and recycled-content targets, EPR certificates, CPCB centralized portal",
     "material": "plastics"},
    {"id": "gsr-237e-2026", "date": "2026-03-31",
     "url": "https://egazette.gov.in/WriteReadData/2026/271465.pdf",
     "en": "India Plastic Waste Management (Amendment) Rules, 2026 (G.S.R. 237(E)) — recycled-content "
           "waivers where FSSAI or other rules bar recycled plastic, carry-forward of the 2025-26 "
           "food-contact shortfall, reuse provisions, registered environment auditor verification",
     "material": "plastics"},
    # State law, filed under India the way provincial laws are filed under their country (British
    # Columbia under CA, Jiangsu under CN); the state is named in the title. The order itself is only on
    # the Tamil Nadu Pollution Control Board's site (tnpcb.gov.in/publicGOs.php), which refuses traffic
    # from outside India. The text is the Supreme Court judgment of 20 Oct 2023 that upheld its ban on
    # plastic-coated paper cups: it sets out the order's items, exemptions and the 2020 amendment.
    {"id": "tn-go-84-2018", "date": "2018-06-25",
     "url": "https://api.sci.gov.in/supremecourt/2019/25774/25774_2019_8_1501_47917_Judgement_20-Oct-2023.pdf",
     "en": "Tamil Nadu G.O.(Ms) No. 84 (Environment and Forests, 25 Jun 2018; in force 1 Jan 2019) — "
           "state ban on 14 use-and-throw plastics regardless of thickness, including plastic-coated paper "
           "cups and plates, thermocol plates and cups, plastic tumblers, cling film, carry bags and "
           "straws (text: Supreme Court judgment of 20 Oct 2023 upholding the coated-cup ban)",
     "material": "plastics"},
]
# TODO(IN): the Environment (Protection) Act 1986 parent is still not seeded (ind227252/227253 are only
# its 2023/24 notifications). Not EPR-specific so low priority; add via the seed `url` override or an
# in-IN FAOLEX id lookup if a framework-level anchor is wanted. (The three core producer-responsibility
# streams — plastic, e-waste, battery — are now all covered.)

_IN_LETTERS_RE = re.compile(r"[A-Za-z]")


def _india_english(text: str) -> str:
    """Keep the English lines of a bilingual Indian gazette PDF, dropping the Hindi lines that pypdf
    renders as '?'/mojibake (custom Devanagari font, no ToUnicode). A line survives only if it carries a
    real run of Latin letters AND those letters are a meaningful share of its non-space characters;
    pure '?'/symbol runs are dropped. Cheap post-filter over _pdf_to_text's output."""
    keep: list[str] = []
    for line in text.splitlines():
        s = line.strip()
        if not s:
            continue
        letters = len(_IN_LETTERS_RE.findall(s))
        nonspace = len(s.replace(" ", ""))
        if letters >= 4 and letters / max(nonspace, 1) >= 0.35:
            keep.append(s)
    return _BLANKLINES_RE.sub("\n\n", "\n".join(keep)).strip()


_AIA_CONTEXTS: dict[str, ssl.SSLContext] = {}


def _peer_cert_der(host: str, port: int = 443) -> bytes:
    """The server's leaf certificate, read without verifying it (only to learn its issuer URL)."""
    probe = ssl.create_default_context()
    probe.check_hostname = False
    probe.verify_mode = ssl.CERT_NONE
    with socket.create_connection((host, port), timeout=20) as sock:
        with probe.wrap_socket(sock, server_hostname=host) as tls:
            return tls.getpeercert(binary_form=True)


async def _aia_ssl_context(http: httpx.AsyncClient, host: str) -> ssl.SSLContext | None:
    """Repair a server that sends its leaf certificate without the intermediate (India's eGazette does).

    Browsers fill the gap from the leaf's AIA "CA Issuers" URL; this does the same: download that issuer
    and return a context trusting certifi's roots plus it. Verification and hostname checks stay on,
    because the intermediate only lets OpenSSL build the chain up to a root certifi already trusts. Done
    per fetch rather than shipping a pinned intermediate, which would break when the CA rotates
    issuers on the next renewal. Returns None when the issuer can't be found.
    """
    if host in _AIA_CONTEXTS:
        return _AIA_CONTEXTS[host]
    try:
        import certifi
        from cryptography import x509
        from cryptography.hazmat.primitives.serialization import Encoding
        from cryptography.x509.oid import AuthorityInformationAccessOID, ExtensionOID

        def issuer_url(cert):
            try:
                aia = cert.extensions.get_extension_for_oid(ExtensionOID.AUTHORITY_INFORMATION_ACCESS).value
            except x509.ExtensionNotFound:
                return None
            return next((d.access_location.value for d in aia
                         if d.access_method == AuthorityInformationAccessOID.CA_ISSUERS), None)

        # Follow the issuer links up to a few hops: a new intermediate can itself hang off a new root
        # that is only cross-signed by one certifi trusts (Let's Encrypt YR1 -> Root YR -> ISRG Root X1).
        cert = x509.load_der_x509_certificate(await asyncio.to_thread(_peer_cert_der, host))
        chain = []
        for _ in range(3):
            url = issuer_url(cert)
            if not url or cert.issuer == cert.subject:
                break
            resp = await http.get(url)
            resp.raise_for_status()
            body = resp.content
            cert = (x509.load_pem_x509_certificate(body) if body.lstrip().startswith(b"-----BEGIN")
                    else x509.load_der_x509_certificate(body))
            if cert.issuer == cert.subject:
                break  # a root: never trust one fetched over the network, only certifi's
            chain.append(cert)
        if not chain:
            return None
        ctx = ssl.create_default_context(cafile=certifi.where())
        # The fetched intermediates are chain-building aids, not anchors: with partial-chain off (Python
        # 3.13 turns it on by default) OpenSSL still has to reach a self-signed root from certifi, so a
        # tampered AIA download can't make an untrusted chain verify.
        ctx.verify_flags &= ~ssl.VERIFY_X509_PARTIAL_CHAIN
        ctx.load_verify_locations(cadata="".join(c.public_bytes(Encoding.PEM).decode() for c in chain))
    except Exception as e:  # noqa: BLE001 — any failure just means "no repair"; the caller re-raises
        log.warning("aia_repair_failed", host=host, error=str(e))
        return None
    log.info("aia_repaired_chain", host=host, issuers=[c.subject.rfc4514_string() for c in chain])
    _AIA_CONTEXTS[host] = ctx
    return ctx


class FaolexSeedClient(ForeignSourceClient):
    """Shared FAOLEX adapter: curated seeds pinned by verified LEX-FAOC id, full text from the
    deterministic PDF mirror faolex.fao.org/docs/pdf/{prefix}{ID}.pdf (reachable even where the national
    portal is geo/UA-gated or encrypts its listings). No API key, no auth (FAOLEX permits crawling).
    Seed-only: the FAOLEX search UI (www.fao.org) is bot-walled, so there's no live discovery.

    Subclass sets region, prefix (FAOLEX's 3-letter country code), seeds, and optionally text_filter.
    Seed rows: {"id", "en", "date"?, "url"?, "page"?, "sub"?} — `sub` is the state/province code of a
    sub-national law (ISO 3166-2 with our country prefix, "PK-SD"; app/geo/jurisdictions.py); `url` pulls the PDF from a government/legal
    mirror instead of FAOLEX (for texts FAOLEX hasn't catalogued); `page` overrides the human-facing link.
    A `url` seed may instead be an HTML page ("html": True) that embeds the law in site chrome; "start"
    and "end" then name the text markers the law runs between (end exclusive), and a page missing either
    marker is skipped rather than stored as navigation text.
    """

    source = "faolex"
    prefix = ""
    seeds: list[dict] = []
    min_chars = 200

    @staticmethod
    def text_filter(text: str) -> str:
        return text

    async def _get_repairing_chain(self, url: str) -> httpx.Response:
        """GET, retrying once with an AIA-completed chain if the server omits its intermediate, and
        backing off on 429/503 (FAOLEX throttling under parallel ingests) instead of dropping the law."""
        for attempt in range(4):
            last = attempt == 3
            try:
                resp = await self._get_once(url)
            except (httpx.RemoteProtocolError, httpx.ReadError, httpx.TimeoutException) as e:
                # FAOLEX also sheds load by dropping the connection without a response.
                if last:
                    raise
                status, wait = type(e).__name__, 5.0 * 2 ** attempt
            else:
                if resp.status_code not in (429, 503) or last:
                    return resp
                status = resp.status_code
                try:
                    wait = min(60.0, float(resp.headers.get("retry-after", "")))
                except ValueError:
                    wait = 5.0 * 2 ** attempt
            log.warning("faolex_throttled", region=self.region, url=url, status=status, wait=wait)
            await asyncio.sleep(wait)
        raise RuntimeError("unreachable")

    async def _get_once(self, url: str) -> httpx.Response:
        try:
            return await self.http.get(url)
        except httpx.ConnectError as e:
            if "CERTIFICATE_VERIFY_FAILED" not in str(e):
                raise
            ctx = await _aia_ssl_context(self.http, httpx.URL(url).host)
            if ctx is None:
                raise
            async with httpx.AsyncClient(verify=ctx, timeout=self._timeout, follow_redirects=True,
                                         headers=_BROWSER_HEADERS) as client:
                return await client.get(url)

    async def discover(self) -> list[tuple[str, str]]:
        out = [(s["id"], s["en"]) for s in self.seeds]
        log.info("faolex_discovered", region=self.region, total=len(out))
        return out

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        # In-code seeds, then the data-file seeds (data/foreign_seeds/<CC>.json or <CC>_FAOLEX.json), so a
        # data-file seed can also carry "url"/"page"/"date"/"html" for a law FAOLEX hasn't catalogued.
        seed = next((s for s in self.seeds if s["id"] == source_id), None) or next(
            (s for key in (self.region, f"{self.region}_FAOLEX") for s in extra_seeds(key) if s["id"] == source_id), {})
        url = seed.get("url") or FAOLEX_DOC.format(prefix=self.prefix, id=source_id)
        try:
            resp = await self._get_repairing_chain(url)
            resp.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("faolex_fetch_failed", region=self.region, id=source_id, url=url, error=str(e))
            return None
        if seed.get("html"):
            text = _strip_tags(resp.text)
            start, end = text.find(seed["start"]), text.find(seed["end"])
            if start < 0 or end <= start:
                log.warning("faolex_html_markers_missing", region=self.region, id=source_id, url=url)
                return None
            raw = text[start:end]
        # A 404 is served as an HTML stub; guard against storing it as "text" if it ever returns 200.
        elif "application/pdf" not in resp.headers.get("content-type", "").lower():
            log.warning("faolex_not_pdf", region=self.region, id=source_id,
                        ctype=resp.headers.get("content-type", ""))
            return None
        else:
            raw = _pdf_to_text(resp.content)

        # Postgres text columns reject NUL; some gazette PDFs (Croatia's Narodne novine) embed them.
        full_text = self.text_filter(raw).replace("\x00", "")
        if len(full_text) < self.min_chars:
            log.warning("faolex_thin_text", region=self.region, id=source_id, chars=len(full_text))
            return None
        garbled = _garbled_reason(full_text, self.region)
        if garbled:
            log.warning("faolex_garbled_text", region=self.region, id=source_id, reason=garbled,
                        chars=len(full_text))
            return None

        # Prefer the human-facing FAOLEX record page; a mirror-only seed points source_url at its `url`.
        source_url = seed.get("page") or (url if seed.get("url") else faolex_page(source_id))
        # The seed's own date (a gazette date, set by hand) wins; else the record's "Date of text" from
        # faolex_dates.json; else ForeignLaw derives a year from the label. Say so when none of the three
        # has one, so an undated law shows up at ingest instead of months later on a year chart.
        status_date = _iso_to_date(seed.get("date")) or faolex_record_date(source_id)
        if status_date is None:
            from app.ingestion.law_dates import derive_status_date
            if derive_status_date(source_id, english_label) is None:
                log.warning("faolex_undated", region=self.region, id=source_id, page=faolex_page(source_id),
                            hint="add its Date of text to data/foreign_seeds/faolex_dates.json "
                                 "(scripts/faolex_seed_dates.py)")
        return ForeignLaw(
            source_id=source_id,
            region=self.region,
            source=self.source,
            title=english_label or f"{self.region} FAOLEX {source_id}",
            full_text=full_text,
            source_url=source_url,
            english_label=english_label,
            status_date=status_date,
            subnational=seed.get("sub"),  # a state or provincial law among national seeds ("PK-SD")
        )


class IndiaFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for India's gazette EPR Rules; English text via a Hindi-mojibake line filter."""

    region = "IN"
    prefix = "ind"
    seeds = IN_SEED_LAWS
    text_filter = staticmethod(_india_english)


# --------------------------------------------------------------------------------------------------
# Ecuador — FAOLEX mirror of the Registro Oficial. The ministry host (ambiente.gob.ec) times out from
# outside Ecuador and the Registro Oficial has no per-norm API, but FAOLEX holds the RO supplements as
# text-layer PDFs. Ecuador's REP ("responsabilidad extendida del productor") is a guiding principle of
# the 2021 Inclusive Circular Economy Law (LOECI) and is operationalised in the Environmental Code (COA)
# regulation plus per-stream ministerial agreements (batteries, glass). LOECI + its 2023 regulation
# aren't in FAOLEX yet, so they come from the UTPL legal office's consolidated copy (marked "Vigente").
# --------------------------------------------------------------------------------------------------

_UTPL = "https://procuraduria.utpl.edu.ec/NormativaExterna/"
EC_SEED_LAWS: list[dict] = [
    {"id": "loeci-2021", "date": "2021-07-06",
     "url": _UTPL + "LEY%20ORG%C3%81NICA%20DE%20ECONOM%C3%8DA%20CIRCULAR%20INCLUSIVA.pdf",
     "en": "Organic Law of Inclusive Circular Economy (LOECI, RO 488 Supl. 2021) — extended producer "
           "responsibility principle, ecodesign, inclusion of informal recyclers"},
    {"id": "de-844-2023", "date": "2023-08-22",
     "url": _UTPL + "REGLAMENTO%20GENERAL%20A%20LA%20LEY%20ORG%C3%81NICA%20DE%20ECONOM%C3%8DA%20CIRCULAR"
                    "%20INCLUSIVA.pdf",
     "en": "General Regulation of the Inclusive Circular Economy Law (Executive Decree 844, 2023)"},
    {"id": "167116", "date": "2017-04-12",
     "en": "Organic Environmental Code (COA)"},
    {"id": "196276", "date": "2019-06-12",
     "en": "Regulation of the Organic Environmental Code (Decree 752, 2019) — REP obligations for "
           "producers and importers (consolidated to 2024)"},
    {"id": "200078", "date": "2020-12-21",
     "en": "Organic Law for the Rationalisation, Reuse and Reduction of Single-Use Plastics"},
    {"id": "139960", "date": "2013-04-29",
     "en": "Ministerial Agreement 022 (2013) on integral management of used batteries"},
    {"id": "155601", "date": "2015-08-25",
     "en": "Ministerial Agreement 079 (2015) on the glass value chain"},
]
# TODO(EC): tyre (AM 131/098) and WEEE (AM 190, 2022 RAEE instructivo) REP agreements — FAOLEX ids not
# yet verified; add as rows once found (same pattern).


class EcuadorFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Ecuador's circular-economy / REP framework (Spanish, single-language PDFs)."""

    region = "EC"
    prefix = "ecu"
    seeds = EC_SEED_LAWS


# --------------------------------------------------------------------------------------------------
# Malaysia — FAOLEX mirror. The official Laws of Malaysia portal (lom.agc.gov.my) signs every document
# link server-side and returns its listings as encrypted JSON, so it can't be addressed or crawled;
# FAOLEX carries the English Acts and P.U.(A) regulations as text-layer PDFs. Malaysia has no binding EPR
# statute yet — packaging EPR is voluntary from 2026, mandatory planned for 2030 — so this is the waste
# framework an EPR law will hang off. English-native, so no classifier prompt change.
# --------------------------------------------------------------------------------------------------

MY_SEED_LAWS: list[dict] = [
    {"id": "74261", "date": "2007-08-30",
     "en": "Solid Waste and Public Cleansing Management Act 2007 (Act 672) — controlled solid waste, "
           "take-back and deposit powers (commenced state-by-state)"},
    {"id": "54629", "date": "2005-08-15",
     "en": "Environmental Quality (Scheduled Wastes) Regulations 2005, P.U.(A) 294/2005"},
    {"id": "13278", "date": "1974-03-14",
     "en": "Environmental Quality Act 1974 (Act 127), as amended to 2001"},
]
# TODO(MY): add the packaging EPR instrument once it is gazetted (watch KPKT / the National Circular
# Economy Council); the Environmental Quality (Amendment) Act 2024 (A1712) is penalties-only.


class MalaysiaFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Malaysia's federal waste framework (English Acts / P.U.(A) regulations)."""

    region = "MY"
    prefix = "mal"
    seeds = MY_SEED_LAWS


# --------------------------------------------------------------------------------------------------
# Zambia / Malawi — FAOLEX mirror. ZambiaLII / MalawiLII document pages now serve a Cloudflare
# interactive JS challenge to every client (2026-10-23), so the AfricanLII adapters (kept as ZM_LII /
# MW_LII) can't fetch. Their old seeds were also the REPEALED framework acts (Zambia EPPCA 1990 → EMA
# 2011; Malawi EMA 1996 → EMA 2017). FAOLEX carries the current acts and Zambia's EPR regulations.
# --------------------------------------------------------------------------------------------------

ZM_SEED_LAWS: list[dict] = [
    {"id": "228997", "date": "2018-08-03",
     "en": "Environmental Management (Extended Producer Responsibility) Regulations, 2018 (SI 65) — "
           "packaging, bottles, cans, waste oils, tyres, e-waste"},
    {"id": "117523", "en": "Environmental Management Act, 2011 (No. 12 of 2011, Zambia)"},
    {"id": "219945", "date": "2023-08-17",
     "en": "Environmental Management (Amendment) Act, 2023 (Zambia) — solid waste harmonisation"},
]
MW_SEED_LAWS: list[dict] = [
    {"id": "169354", "date": "2017-05-05", "en": "Environment Management Act, 2017 (No. 19 of 2017, Malawi)"},
]
# TODO(MW): Environment Management (Plastics) Regulations 2015 — no FAOLEX id found (mlw240096 is a
# nutrition plan, not the regs); UNEP LEAP hosts a PDF, usable via a seed `url` once the link is pinned.


class ZambiaFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Zambia's environmental-management framework + EPR Regulations 2018."""

    region = "ZM"
    prefix = "zam"
    seeds = ZM_SEED_LAWS


class MalawiFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Malawi's Environment Management Act 2017."""

    region = "MW"
    prefix = "mlw"
    seeds = MW_SEED_LAWS


# --------------------------------------------------------------------------------------------------
# Philippines / Vietnam — FAOLEX mirror (2026-10-26). Both have binding packaging EPR, and both were
# in a client deliverable as desk research only. FAOLEX ids found via UNEP LEAP record pages; every
# PDF fetched in full with a text layer.
#
# PH: the Extended Producer Responsibility Act of 2022 (RA 11898) amends RA 9003 and sets plastic-
# packaging recovery targets for large enterprises (20% for 2023 rising to 80% from 2028); DAO 2023-02
# is its IRR. English text.
#
# VN: the Law on Environmental Protection 2020 (Arts. 54-55 = EPR) and Decree 110/2026, which since
# 25 May 2026 sets the per-product mandatory recycling rates and the contribution to the Vietnam
# Environment Protection Fund (replacing Decree 08/2022's EPR chapter, as amended by Decree 05/2025;
# both stay for history and Decree 08's single-use plastics roadmap). FAOLEX holds Decree 08 in
# Vietnamese only (the rest are English translations), hence the "vi" extraction anchors.
#
# NOT in FAOLEX (known gaps; each needs a government-PDF `url` seed): VN Decision 1316/QD-TTg (2021,
# plastic-waste scheme), 491/QD-TTg (2018, solid-waste strategy), 687/QD-TTg (2022, circular-economy
# scheme) and 222/QD-TTg (2025, circular-economy action plan) — the only 222 mirror found
# (binhdinh.gov.vn) serves an expired TLS certificate. VN Circular 02/2022/TT-BTNMT (EPR reporting
# forms) is also absent.
# --------------------------------------------------------------------------------------------------

PH_SEED_LAWS: list[dict] = [
    {"id": "228024", "date": "2022-07-23",
     "en": "Extended Producer Responsibility Act of 2022 (Republic Act No. 11898) — plastic packaging "
           "recovery targets for large enterprises, amending RA 9003"},
    {"id": "233819",
     "en": "DENR Administrative Order No. 2023-02 — Implementing Rules and Regulations of the Extended "
           "Producer Responsibility Act (RA 11898)"},
    # FAOLEX's record id is zero-padded (LEX-FAOC045260) though the PDF name isn't (phi45260.pdf).
    {"id": "45260", "date": "2001-01-26",
     "page": "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC045260/",
     "en": "Ecological Solid Waste Management Act of 2000 (Republic Act No. 9003) — incl. the ban on "
           "non-environmentally acceptable packaging"},
    {"id": "68080", "date": "2001-12-20",
     "en": "DENR Administrative Order No. 2001-34 — Implementing Rules and Regulations of RA 9003"},
]
VN_SEED_LAWS: list[dict] = [
    {"id": "212027", "date": "2020-11-17",
     "en": "Law on Environmental Protection 2020 (Law No. 72/2020/QH14) — extended producer "
           "responsibility (Arts. 54-55)"},
    # Decree 110/2026 is the current EPR instrument: it took the recycling / waste-treatment duties out of
    # Decree 08 (FAOLEX's Decree 08 text is the 2026 consolidation that cites it). Not in FAOLEX yet; the
    # Ministry of Industry and Trade's ASEM Connect portal carries the official reference translation,
    # incl. Appendix I's mandatory recycling rates, inside site chrome.
    {"id": "nd-110-2026", "date": "2026-04-01", "html": True,
     "url": "https://asemconnectvietnam.gov.vn/law.aspx?ID1=2&MaVB_id=3132&ZID1=10",
     "start": "THE GOVERNMENT OF VIETNAM", "end": "(This translation is for reference only)",
     "en": "Decree No. 110/2026/ND-CP on product and packaging recycling responsibility and waste treatment "
           "responsibility of producers and importers (EPR; mandatory recycling rates, Vietnam Environment "
           "Protection Fund contribution)"},
    {"id": "212268", "date": "2022-01-10",
     "en": "Decree No. 08/2022/ND-CP detailing the Law on Environmental Protection (consolidated 2026; its "
           "EPR recycling provisions now sit in Decree 110/2026) — incl. single-use plastics roadmap"},
    {"id": "237225", "date": "2025-01-06",
     "en": "Decree No. 05/2025/ND-CP amending Decree 08/2022/ND-CP — EPR obligations and exemptions, "
           "superseded for EPR by Decree 110/2026"},
    {"id": "228964", "date": "2019-12-04",
     "en": "Decision No. 1746/QD-TTg — National Action Plan for Management of Marine Plastic Litter by 2030"},
]


# Thailand — FAOLEX ("tha" prefix). Thailand has no national EPR law in force (2026-10): the PCD's
# Sustainable Packaging Materials Management Bill (EPR + PROs) was still a draft after its Feb 2025
# consultation, and the WEEE bill has been in draft since 2021. What IS binding is the 1992 framework
# (environmental quality, public health/municipal waste, cleanliness, factory) plus the Ministry of
# Industry's 2023 industrial-waste notification and the national-parks single-use plastics ban. LEX-FAOC
# ids found via UNEP LEAP (leap.unep.org/en/countries/th/national-legislation) and ECOLEX. The 1992
# environmental-quality act's FAOLEX PDF (tha19415.pdf) is a scan with no text layer; FAOLEX also hosts
# the Council of State's English translation as tha19415E.pdf, used via `url`. Public Health Act, the
# 2018 amendment and the parks ban are Thai-script; the rest are official English translations.
#
# NOT in FAOLEX, and the national sources (ratchakitcha.soc.go.th 403, dft.go.th 503, pcd.go.th timeout)
# are unreachable from non-TH egress: the Commerce Ministry notice of 16 Dec 2024 (B.E. 2567) banning
# plastic-scrap imports (HS 39.15) from 1 Jan 2025, and the draft packaging EPR bill. The 1997 (No. 6)
# and 2005 industrial-waste notifications are left out as superseded by the 2023 one.
TH_SEED_LAWS: list[dict] = [
    {"id": "19415", "date": "1992-03-29", "url": "https://faolex.fao.org/docs/pdf/tha19415E.pdf",
     "page": "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC019415/",
     "en": "Enhancement and Conservation of National Environmental Quality Act, B.E. 2535 (1992) — "
           "framework environmental law, pollution control and the Environmental Fund"},
    {"id": "229216", "date": "2018-04-16",
     "en": "Enhancement and Conservation of National Environmental Quality Act (No. 2), B.E. 2561 (2018)"},
    {"id": "209339",
     "en": "Public Health Act, B.E. 2535 (1992) — municipal solid waste collection, disposal and fees "
           "by local authorities"},
    {"id": "209432", "date": "1992-02-19",
     "en": "Act on the Maintenance of the Cleanliness and Orderliness of the Country, B.E. 2535 (1992) — "
           "littering and waste disposal in public places"},
    {"id": "209657", "date": "1992-04-02",
     "en": "Factory Act, B.E. 2535 (1992) — legal basis for industrial waste management"},
    {"id": "211111", "date": "2019-04-30", "en": "Factory Act (No. 2), B.E. 2562 (2019)"},
    {"id": "211128", "date": "2019-04-30", "en": "Factory Act (No. 3), B.E. 2562 (2019)"},
    {"id": "228705", "date": "2023-05-31",
     "en": "Notification of the Ministry of Industry on Management of Waste or Unused Materials, "
           "B.E. 2566 (2023) — industrial waste generators, transporters and recyclers"},
    {"id": "211135", "date": "2022-04-05",
     "en": "Notification of the Department of National Parks, Wildlife and Plant Conservation prohibiting "
           "single-use plastics in national parks (2022)"},
]


class ThailandFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Thailand's waste framework acts, industrial-waste rule and parks plastics ban."""

    region = "TH"
    prefix = "tha"
    seeds = TH_SEED_LAWS


# --------------------------------------------------------------------------------------------------
# FAOLEX seed adapters found via the 2026-12-16 Chrome id-lookup pass (UNEP LEAP record pages carry
# the LEX-FAOC id; the FAOLEX PDF mirror itself is script-reachable). National portals: NZ and SG-style
# WAFs (legislation.govt.nz), Balkan gazettes without a stable text route.
# --------------------------------------------------------------------------------------------------
NZ_SEED_LAWS: list[dict] = [
    {"id": "208678", "en": "Waste Minimisation (Plastic and Related Products) Regulations 2022 (SL 2022/69)"},
    {"id": "210217", "en": "Waste Minimisation (Information Requirements) Regulations 2021"},
]

WS_SEED_LAWS: list[dict] = [
    {"id": "110362", "en": "Waste Management Act 2010"},
    {"id": "84075", "en": "Plastic Bag Prohibition on Importation Regulations 2006"},
]

MK_SEED_LAWS: list[dict] = [
    {"id": "203622", "en": "Law on packaging management and packaging waste (North Macedonia)"},
]

BA_SEED_LAWS: list[dict] = [
    {"id": "204263", "en": "Regulation on the management of packaging and packaging waste"},
    {"id": "204264", "en": "Regulation amending and supplementing the Regulation on the management of packaging and packaging waste"},
    {"id": "204265", "en": "Regulation amending and supplementing the Regulation on the management of packaging and packaging waste (second amendment)"},
    {"id": "222475", "en": "Waste management strategy for the period 2017-2026"},
]

AL_SEED_LAWS: list[dict] = [
    {"id": "204067", "en": "National Integrated Waste Management Plan 2020-2035"},
]


class NewZealandFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for New Zealand's waste-minimisation regulations (legislation.govt.nz is WAF-walled)."""

    region = "NZ"
    prefix = "nze"
    seeds = NZ_SEED_LAWS


class SamoaFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Samoa's Waste Management Act and plastic bag import ban."""

    region = "WS"
    prefix = "sam"
    seeds = WS_SEED_LAWS


class NorthMacedoniaFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for North Macedonia's packaging and packaging waste law."""

    region = "MK"
    prefix = "mac"
    seeds = MK_SEED_LAWS


class BosniaFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Bosnia and Herzegovina's packaging-waste regulation and waste strategy."""

    region = "BA"
    prefix = "bih"
    seeds = BA_SEED_LAWS


class AlbaniaFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Albania's national waste plan. Region "AL" is ISO Albania; US Alabama is
    region="US", state="AL" (same precedent as India vs Indiana)."""

    region = "AL"
    prefix = "alb"
    seeds = AL_SEED_LAWS


# --------------------------------------------------------------------------------------------------
# State and provincial law for countries whose national clients don't reach it (Wave 1 of
# docs/SUBNATIONAL_CITY_EXPANSION_PLAN.md). Same FAOLEX seed machinery: a FAOLEX id, or a `url` seed for
# the issuing government's own copy, each with its state code in `sub`. Every url below returned a text
# PDF when added (2026-12-16).
# --------------------------------------------------------------------------------------------------

PK_SEED_LAWS: list[dict] = [
    {"id": "168042", "sub": "PK-IS", "date": "2013-01-23",
     "en": "Prohibition of Non-Degradable Plastic Products (Manufacture, Sale and Usage) Regulations, 2013 "
           "(S.R.O. 51(I)/2013, Islamabad Capital Territory)"},
    {"id": "sro-935-2023", "sub": "PK-IS", "date": "2023-07-22",
     "url": "https://environment.gov.pk/SiteImage/Misc/files/Regulations/Single%20use%20Plastics%20Prohibition%202023.pdf",
     "en": "Single-Use Plastics (Prohibition) Regulations, 2023"},
    {"id": "sindh-plastic-rules-2014", "sub": "PK-SD", "date": "2014-12-16",
     "url": "https://www.sindhlaws.gov.pk/setup/publications_SindhCode/PUB-15-000259.pdf",
     "en": "Sindh Prohibition of Non-degradable Plastic Products (Manufacturing, Sale and Usage) Rules, 2014"},
]
# TODO(PK): Punjab Single-Use Plastic Products Regulations 2023 (epd.punjab.gov.pk PDF is a scan, no
# text layer) and the ICT polythene bag regulations 2019 (no official copy found).


class PakistanFaolexClient(FaolexSeedClient):
    """Pakistan: federal (Pak-EPA, Islamabad Capital Territory) and provincial plastics law."""

    region = "PK"
    prefix = "pak"
    seeds = PK_SEED_LAWS


ID_STATE_SEED_LAWS: list[dict] = [
    {"id": "pergub-dki-142-2019", "sub": "ID-JK", "date": "2019-12-27",
     "url": "https://jdih.jakarta.go.id/link/download-fulltext/3851",
     "en": "Jakarta Governor Regulation 142/2019 on the duty to use environmentally friendly shopping bags "
           "in shopping centres, supermarkets and traditional markets"},
]
# TODO(ID): Bali Governor Regulation 97/2018 (jdih.baliprov.go.id; regency copies unreachable from here).


class IndonesiaStatesClient(FaolexSeedClient):
    """Indonesia: provincial governor regulations (Pergub), from the province's own legal portal (JDIH).
    Kept apart from IndonesiaBpkClient, which reads national law from BPK."""

    region = "ID"
    source = "jdih"
    seeds = ID_STATE_SEED_LAWS


BR_STATE_SEED_LAWS: list[dict] = [
    {"id": "179221", "sub": "BR-RJ", "date": "2009-07-15",
     "en": "Rio de Janeiro State Law 5.502/2009 on replacing and collecting plastic bags in shops "
           "(as amended by Law 8.006/2018)"},
]
# TODO(BR): Distrito Federal Lei 6.322/2019 as amended by Lei 6.864/2021 (SINJ-DF; no official copy found).


class BrazilStatesFaolexClient(FaolexSeedClient):
    """Brazil: state and Federal District law via FAOLEX (Planalto holds federal law only)."""

    region = "BR"
    prefix = "bra"
    seeds = BR_STATE_SEED_LAWS


class PhilippinesFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for the Philippines' EPR Act 2022 + Ecological Solid Waste Management Act and IRRs."""

    region = "PH"
    prefix = "phi"
    seeds = PH_SEED_LAWS


class VietnamFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Vietnam's Law on Environmental Protection 2020 and its EPR decrees."""

    region = "VN"
    prefix = "vie"
    seeds = VN_SEED_LAWS


# --------------------------------------------------------------------------------------------------
# The nine EU member states that had no adapter (2026-10-24): RO, PT, HU, GR, HR, MT, BG, CY, BE. All via
# the FAOLEX PDF mirror. FAOLEX ids were found through UNEP LEAP (leap.unep.org mirrors FAOLEX; each
# record page names its LEX-FAOC id and PDF) and ECOLEX, then curated by hand: the current framework
# waste / EPR / packaging / single-use-plastics instruments, plus national circular-economy strategies and
# waste plans. Repealed predecessors (e.g. RO Law 211/2011, HU Decree 94/2002) are left out on purpose.
# Native-language text (Greek, Bulgarian Cyrillic, Hungarian, ...); the classifier is multilingual.
#
# NOT in FAOLEX, so not seeded (known gaps; each needs a government-PDF `url` seed): HU Gov. Decree
# 80/2023 (EPR concession), HR packaging & deposit ordinance NN 137/2023, RO HG 1074/2021 (deposit
# return) and OUG 5/2015 (WEEE), BE interregional packaging cooperation agreement (2008) and the Brussels
# waste ordinance / Brudalex. PT's deposit return (DL 24/2024) is an amendment to DL 152-D/2017, whose
# FAOLEX PDF is the consolidated text, so it is covered.
# --------------------------------------------------------------------------------------------------

RO_SEED_LAWS: list[dict] = [
    {"id": "242692", "date": "2021-08-19",
     "en": "Government Emergency Ordinance No. 92/2021 on the waste regime"},
    {"id": "225397", "date": "2015-10-28", "en": "Law No. 249/2015 on the management of packaging and packaging waste"},
    {"id": "225412", "date": "2016-06-28", "en": "Emergency Ordinance No. 38/2016 amending Law No. 249/2015 on packaging"},
    {"id": "234976", "date": "2016-11-17", "en": "Law No. 217/2016 on reducing food waste"},
    {"id": "236194", "date": "2022-09-21", "en": "Government Decision No. 1172/2022 approving the National Strategy on the Circular Economy"},
]
PT_SEED_LAWS: list[dict] = [
    {"id": "215351", "date": "2017-12-11",
     "en": "Decree-Law No. 152-D/2017 (UNILEX) — unified regime for specific waste streams under extended "
           "producer responsibility (packaging, oils, tyres, WEEE, batteries, vehicles); consolidated, incl. "
           "the deposit-return amendments"},
    {"id": "215352", "date": "2020-12-10",
     "en": "Decree-Law No. 102-D/2020 approving the general waste management regime and the landfill regime"},
]
HU_SEED_LAWS: list[dict] = [
    {"id": "121650", "en": "Act CLXXXV of 2012 on waste"},
    {"id": "216161", "date": "2021-06-22",
     "en": "Government Decree 349/2021 (VI. 22.) on reducing the impact of certain plastic products on the environment"},
    {"id": "211499", "en": "National Waste Management Plan 2021-2027"},
]
GR_SEED_LAWS: list[dict] = [
    {"id": "211896", "date": "2021-07-22",
     "en": "Law No. 4819/2021 on an integrated framework for waste management"},
    {"id": "212040", "date": "2020-10-22",
     "en": "Law No. 4736/2020 on the transposition of Directive (EU) 2019/904 on the reduction of the impact of certain plastic products on the environment and other provisions"},
    {"id": "211055", "date": "2018-12-01", "en": "National Circular Economy Strategy"},
    {"id": "211790", "date": "2021-11-01", "en": "New Circular Economy Action Plan of Greece (2021)"},
    {"id": "235243", "date": "2011-02-02",
     "en": "Joint Ministerial Decision No. 145116/2011 — measures, conditions and procedure for wastewater reuse"},
]
HR_SEED_LAWS: list[dict] = [
    {"id": "210888", "date": "2021-07-15", "en": "Waste Management Act", "aka": ["NN 84/2021"]},
    {"id": "219530", "date": "2023-05-10", "en": "Regulation on the cancellation of waste status"},
    {"id": "219548", "date": "2023-06-28", "en": "Waste Management Plan of the Republic of Croatia 2023-2028"},
    # Not seeded: the 2021-2030 programme for circular management of space and buildings (FAOLEX 213055)
    # is a font-encoded PDF that extracts as glyph codes, not text.
    {"id": "202572", "date": "2015-04-28", "en": "Regulation establishing ecodesign requirements for energy-related products"},
]
MT_SEED_LAWS: list[dict] = [
    {"id": "67457", "en": "Waste Management (Packaging and Packaging Waste) Regulations, 2006 (L.N. 277 of 2006)"},
    {"id": "202125", "date": "2021-04-09",
     "en": "Waste Management (Packaging and Packaging Waste) (Amendment) Regulations, 2021 (L.N. 152 of 2021)"},
    {"id": "201231", "date": "2020-07-31", "en": "Beverage Containers Recycling Regulations, 2020"},
    {"id": "200463", "date": "2020-12-30", "en": "Restrictions on Placing on the Market of Single-Use Plastic Products Regulations, 2020"},
    {"id": "75226", "en": "Batteries and Accumulators Regulations, 2007 (L.N. 311 of 2007)"},
    {"id": "202094", "date": "2021-04-09",
     "en": "Waste Management (Waste Batteries and Accumulators) (Amendment) Regulations, 2021"},
    {"id": "202148", "date": "2021-04-09",
     "en": "Waste Management (Electrical and Electronic Equipment) (Amendment) Regulations, 2021 (L.N. 148 of 2021)"},
    {"id": "202151", "date": "2021-04-09",
     "en": "Waste Management (End of Life Vehicles) (Amendment) Regulations (L.N. 150 of 2021)"},
    {"id": "189521", "en": "Waste Management (Ship Recycling) Regulations, 2019"},
]
BG_SEED_LAWS: list[dict] = [
    {"id": "154431", "date": "2012-07-13", "en": "Waste Management Act"},
    {"id": "207012", "date": "2021-10-26",
     "en": "Decree No. 354/2021 adopting the Ordinance on reducing the impact of certain plastic products"},
    {"id": "222393", "date": "2021-06-17", "en": "National Waste Management Plan 2021-2028"},
    {"id": "231424", "date": "2022-10-26", "en": "Strategy for the transition to a circular economy of Bulgaria 2022-2027"},
    {"id": "200726", "date": "2021-01-27",
     "en": "Regulation No. 3/2021 on the disposal of animal by-products and derived products"},
]
CY_SEED_LAWS: list[dict] = [
    {"id": "110725", "date": "2011-12-23", "en": "Waste Law, 2011 (Law No. 185(I)/2011)"},
    {"id": "214376", "date": "2022-04-08",
     "en": "The Waste (Amendment) Law No. 48(I)/2022"},
    {"id": "218033", "date": "2017-11-17",
     "en": "Regulations No. 375/2017 on Packaging and Packaging Waste (reducing consumption of thin plastic bags)"},
    {"id": "218024", "date": "2017-12-15",
     "en": "Regulations No. 430/2017 on Waste (management of non-packaging paper waste)"},
    {"id": "214377", "date": "2022-07-22",
     "en": "The Waste (Management of Municipal Waste by Local Authorities) Regulations No. 292/2022"},
    {"id": "216864", "date": "2023-03-24",
     "en": "Regulations No. 80/2023 on Waste (management of waste pharmaceutical products of household origin)"},
]
# Belgium: waste is a regional competence, so the law sits with Flanders / Wallonia (/ Brussels, a gap).
BE_VLG_SEED_LAWS: list[dict] = [
    {"id": "110494", "date": "2011-12-23",
     "en": "Flemish Materials Decree of 23 December 2011 on the sustainable management of material cycles and waste"},
    {"id": "136959", "date": "2012-02-17",
     "en": "Order of the Flemish Government establishing the Flemish regulation on the sustainable management of material cycles and waste (VLAREMA)"},
    {"id": "212625", "en": "Action plan on circular food loss and residual biomass flows 2021-2025"},
]
BE_WAL_SEED_LAWS: list[dict] = [
    {"id": "222442", "date": "2023-03-09",
     "en": "Walloon Decree on waste, the circularity of materials and public cleanliness (2023)"},
    {"id": "211181", "en": "Circular Wallonia — strategy for deploying the circular economy"},
]


class RomaniaFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Romania's waste regime, packaging law and circular-economy strategy."""

    region = "RO"
    prefix = "rom"
    seeds = RO_SEED_LAWS


class PortugalFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Portugal's EPR (UNILEX) and general waste regimes."""

    region = "PT"
    prefix = "por"
    seeds = PT_SEED_LAWS


class HungaryFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Hungary's Waste Act, single-use plastics decree and waste plan."""

    region = "HU"
    prefix = "hun"
    seeds = HU_SEED_LAWS


class GreeceFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Greece's waste framework, single-use plastics law and circular-economy plans."""

    region = "GR"
    prefix = "gre"
    seeds = GR_SEED_LAWS


class CroatiaFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Croatia's Waste Management Act, end-of-waste rules and circular programmes."""

    region = "HR"
    prefix = "cro"
    seeds = HR_SEED_LAWS


class MaltaFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Malta's packaging, deposit-return, single-use plastics and EPR-stream regulations."""

    region = "MT"
    prefix = "mlt"
    seeds = MT_SEED_LAWS


class BulgariaFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Bulgaria's Waste Management Law, plastics ordinance and circular-economy strategy."""

    region = "BG"
    prefix = "bul"
    seeds = BG_SEED_LAWS


class CyprusFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Cyprus's Waste Law and its producer-responsibility regulations."""

    region = "CY"
    prefix = "cyp"
    seeds = CY_SEED_LAWS


class BelgiumFlandersFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Flanders (Materials Decree + VLAREMA)."""

    region = "BE"
    subnational = "BE-VLG"
    prefix = "bel"
    seeds = BE_VLG_SEED_LAWS


class BelgiumWalloniaFaolexClient(FaolexSeedClient):
    """FAOLEX adapter for Wallonia (2023 waste and circularity decree, Circular Wallonia)."""

    region = "BE"
    subnational = "BE-WAL"
    prefix = "bel"
    seeds = BE_WAL_SEED_LAWS


# --------------------------------------------------------------------------------------------------
# Indonesia — BPK JDIH (peraturan.bpk.go.id), the Audit Board's database of every national and regional
# regulation, with a text-layer PDF per instrument. Open, no key, but Cloudflare-fronted with a TLS
# fingerprint check (plain httpx gets 403), so every request goes through impersonate_get (curl_cffi),
# paced, with one retry — the WAF also 403s bursts. Live discovery: the site search is FULL-TEXT (a
# "sampah" query returns the tax law that mentions waste fees), so keep only national instrument types
# whose subject ("tentang …") is about waste / packaging / circularity. Regional Perda/Perwali/Pergub
# (city plastic-bag rules) are deliberately excluded here — they belong to the municipal layer.
#   discover: GET /Search?keywords={term}[&jenis={type}]  -> /Details/{id} cards (type + subject)
#   law text: GET /Details/{id} (title, Tanggal Penetapan, Status, /Download/{fileId}) -> GET the PDF
# --------------------------------------------------------------------------------------------------

ID_BASE = "https://peraturan.bpk.go.id"
# jenis = instrument-type facet: 8 Undang-Undang, 10 Peraturan Pemerintah, 11 Peraturan Presiden.
# Ministerial regulations have no usable facet, so they come from unfiltered searches + the type filter.
ID_SEARCHES: list[str] = [
    *(f"keywords={t}&jenis={j}" for t in ("sampah", "plastik", "kemasan", "daur%20ulang")
      for j in (8, 10, 11)),
    "keywords=pengurangan%20sampah%20oleh%20produsen",
    "keywords=ekonomi%20sirkular",
    "keywords=sampah%20plastik%20produsen",
    "keywords=limbah%20elektronik",
]
# Topics beyond the original set, generated from app/ingestion/scope_topics.py.
ID_SEARCHES += [f"keywords={quote(t)}" for t in scope_terms("ID")
                if not any(f"keywords={quote(t)}" in x for x in ID_SEARCHES)]
ID_SEED_LAWS: list[dict] = [
    {"id": "39067", "en": "Law 18/2008 on Waste Management"},
    {"id": "5295", "en": "Government Regulation No. 81 of 2012 on Management of Household Waste and Household-Like Waste"},
    {"id": "138876", "en": "Government Regulation 27/2020 on Specific Waste Management"},
    {"id": "73225", "en": "Presidential Regulation No. 97 of 2017 on National Policy and Strategy for the Management of Household Waste and Household-Like Waste"},
    {"id": "94716", "en": "Presidential Regulation 83/2018 on Marine Debris Handling"},
    {"id": "312182", "en": "Minister of Environment Regulation P.75/2019 — Producer Waste Reduction "
                           "Roadmap (EPR: 30% reduction by 2029)"},
]
_ID_CARD_RE = re.compile(r'<div class="col-lg-8 fw-semibold fs-5">(.*?)(?=<div class="col-lg-8 fw-semibold fs-5">|$)', re.S)
_ID_CARD_DET_RE = re.compile(r'/Details/(\d+)/[^"]*">\s*([^<]+?)\s*</a>')
_ID_CARD_SUBJ_RE = re.compile(r'fs-2 fw-bold[^>]*>\s*<a[^>]*>\s*([^<]+?)\s*</a>')
_ID_NATIONAL_RE = re.compile(r"^(Undang-undang|Peraturan Pemerintah|Peraturan Presiden|Peraturan Menteri)", re.I)
_ID_SUBJECT_RE = re.compile(
    # Not bare "produsen": it matches "Produsen Data" (statistics-producer) rules.
    r"sampah|plastik|kemasan|daur ulang|guna ulang|sirkular|limbah elektronik|tanggung jawab produsen",
    re.I)
_ID_FIELD_RE = r"{label}\s*</[^>]+>\s*(?:<[^>]+>\s*)*([^<]+?)\s*<"
_ID_DOWNLOAD_RE = re.compile(r'href="/Download/(\d+)/')
_ID_REPEALED_RE = re.compile(r"Status:\s*(Dicabut|Tidak Berlaku)", re.I)
_ID_MONTHS = {m: i for i, m in enumerate(
    ("januari", "februari", "maret", "april", "mei", "juni", "juli", "agustus",
     "september", "oktober", "november", "desember"), 1)}


def _id_date(s: str | None) -> "datetime.date | None":
    """Indonesian long date '18 Oktober 2019' (BPK Tanggal Penetapan)."""
    m = re.search(r"(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})", s or "")
    if not m or m[2].lower() not in _ID_MONTHS:
        return None
    try:
        return datetime.date(int(m[3]), _ID_MONTHS[m[2].lower()], int(m[1]))
    except ValueError:
        return None


class IndonesiaBpkClient(ForeignSourceClient):
    """BPK JDIH adapter. Indonesian national waste / packaging / EPR instruments as PDF (pypdf), no key;
    Cloudflare TLS check cleared via curl_cffi. Live: seeds ∪ subject-filtered BPK search."""

    region = "ID"
    source = "bpk"
    pace_seconds = 2.0

    async def _get(self, url: str, binary: bool = False):
        """Paced impersonated GET with one retry — BPK's WAF 403s request bursts, not the client."""
        import asyncio

        for attempt in range(2):
            await asyncio.sleep(self.pace_seconds * (1 + 3 * attempt))
            body = await (impersonate_get_bytes(url) if binary else impersonate_get(url, self._timeout))
            if body:
                return body
        return None

    async def discover(self) -> list[tuple[str, str]]:
        out = [(s["id"], s["en"]) for s in ID_SEED_LAWS]
        seen = {sid for sid, _ in out}
        for query in ID_SEARCHES:
            page = await self._get(f"{ID_BASE}/Search?{query}")
            if not page:
                log.warning("id_search_failed", query=query)
                continue
            for card in _ID_CARD_RE.findall(page):
                det = _ID_CARD_DET_RE.search(card)
                subj = _ID_CARD_SUBJ_RE.search(card)
                if not det or not subj or det[1] in seen:
                    continue
                if _ID_NATIONAL_RE.search(det[2]) and _ID_SUBJECT_RE.search(subj[1]):
                    seen.add(det[1])
                    out.append((det[1], ""))
        log.info("id_discovered", total=len(out), seeded=len(ID_SEED_LAWS))
        return out

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        page_url = f"{ID_BASE}/Details/{source_id}"
        page = await self._get(page_url)
        if not page:
            log.warning("id_details_failed", id=source_id)
            return None
        if _ID_REPEALED_RE.search(page):
            log.info("id_skip_repealed", id=source_id)
            return None
        dl = _ID_DOWNLOAD_RE.search(page)
        if not dl:
            log.warning("id_no_download", id=source_id)
            return None
        pdf = await self._get(f"{ID_BASE}/Download/{dl[1]}", binary=True)
        full_text = _pdf_to_text(pdf) if pdf else ""
        if len(full_text) < 200:
            log.warning("id_thin_text", id=source_id, chars=len(full_text))
            return None
        title_m = re.search(_ID_FIELD_RE.format(label="Judul"), page)
        date_m = re.search(_ID_FIELD_RE.format(label="Tanggal Penetapan"), page)
        title = html.unescape(title_m[1]) if title_m else source_id
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=title, full_text=full_text, source_url=page_url, english_label=english_label,
            status_date=_id_date(date_m[1] if date_m else None),
        )


# --------------------------------------------------------------------------------------------------
# Italy — Normattiva (normattiva.it). The consolidated (multivigente) full text of every national act
# resolves over plain HTTP from the ELI/URN permalink — no cookies, no token, no session:
#   law text: GET https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:{coordinate}
# where {coordinate} = "{act-type}:{YYYY-MM-DD};{number}" (e.g. decreto.legislativo:2020-09-03;116).
# The OpenData API (dati.normattiva.it, CC-BY-4.0 since 2026-01-01) only ships bulk ZIP collections,
# so the per-act permalink is the right rung. The URN's date segment IS the enactment date (parsed for
# status_date). Archetype A. Seed the marquee EPR decrees; the region-aware Haiku floor judges relevance.
# --------------------------------------------------------------------------------------------------

IT_PERMALINK = "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:{coord}"
# HTML comments (<!-- … -->) survive the generic tag strip when they contain '>'; drop them for clean text.
_HTML_COMMENT_RE = re.compile(r"<!--.*?-->", re.S)
IT_SEED_LAWS: list[dict] = [
    {"coord": "decreto.legislativo:2006-04-03;152",
     "en": "Environmental Code (Testo Unico Ambientale)", "material": "waste"},
    {"coord": "decreto.legislativo:2020-09-03;116",
     "en": "Legislative Decree No. 116 of 3 September 2020 transposing the Waste and Packaging Directives", "material": "packaging"},
    {"coord": "decreto.legislativo:2014-03-14;49",
     "en": "Legislative Decree No. 49 of 14 March 2014 on waste electrical and electronic equipment (RAEE)", "material": "electronics"},
    {"coord": "decreto.legislativo:2008-11-20;188",
     "en": "Legislative Decree No. 188 of 20 November 2008 on batteries and accumulators", "material": "batteries"},
    {"coord": "decreto.legislativo:2003-06-24;209",
     "en": "Legislative Decree No. 209 of 24 June 2003 on end-of-life vehicles", "material": "vehicles"},
    {"coord": "decreto.legislativo:2021-11-08;196",
     "en": "Legislative Decree No. 196 of 8 November 2021 on single-use plastic products", "material": "plastics"},
    # Converted with amendments by L. 5 ottobre 2026, n. 173; the permalink serves the converted text.
    {"coord": "decreto.legge:2026-08-07;143",
     "en": "Decree-law on mandatory compostability of certain packaging (PPWR Art. 9(2)(b); "
           "HoReCa dine-in and condiment packaging)", "material": "packaging"},
]


class ItalyNormattivaClient(ForeignSourceClient):
    """Normattiva adapter. Italian consolidated law via the URN permalink (HTML), no key (curated seeds)."""

    region = "IT"
    source = "normattiva"

    async def discover(self) -> list[tuple[str, str]]:
        log.info("it_discovered", total=len(IT_SEED_LAWS))
        return [(s["coord"], s["en"]) for s in IT_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        url = IT_PERMALINK.format(coord=source_id)
        try:
            r = await self.http.get(url)
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("it_fetch_failed", coord=source_id, error=str(e))
            return None
        body = _HTML_COMMENT_RE.sub(" ", _SCRIPT_STYLE_RE.sub(" ", r.text))
        full_text = _strip_tags(body)
        if len(full_text) < 100:
            log.warning("it_thin_text", coord=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=url, english_label=english_label,
            status_date=_iso_to_date(source_id),  # the URN carries the enactment date (…:YYYY-MM-DD;num)
        )


# --------------------------------------------------------------------------------------------------
# Norway — Lovdata (lovdata.no). The FREE public site serves every consolidated law (NL) and regulation
# (SF) as clean server-rendered HTML at a deterministic document path (Lovdata Pro is the paywalled tier;
# the base texts here are open). No key, no session:
#   law text: GET https://lovdata.no/dokument/{coll}/{type}/{YYYY-MM-DD}-{num}
# where {coll}/{type} = SF/forskrift (regulation) or NL/lov (statute). The path's date IS the enactment
# date (parsed for status_date). Archetype A. Norway's EPR sits in the avfallsforskriften chapters
# (WEEE, batteries, packaging ch.6/7, SUP ch.7A, fishing-gear ch.7B) under the pollution-control statute.
# --------------------------------------------------------------------------------------------------

NO_BASE = "https://lovdata.no/dokument"
NO_SEED_LAWS: list[dict] = [
    {"path": "NL/lov/1981-03-13-6",
     "en": "Pollution Control Act (Forurensningsloven)", "material": "waste"},
    {"path": "SF/forskrift/2004-06-01-930",
     "en": "Regulations relating to the recycling and treatment of waste (Avfallsforskriften)",
     "material": "multi"},
    {"path": "NL/lov/1976-06-11-79",
     "en": "Product Control Act (Produktkontrolloven)", "material": "multi"},
]


class NorwayLovdataClient(ForeignSourceClient):
    """Lovdata adapter. Norwegian consolidated law/regulation via the public document path (HTML), no key."""

    region = "NO"
    source = "lovdata"

    async def discover(self) -> list[tuple[str, str]]:
        log.info("no_discovered", total=len(NO_SEED_LAWS))
        return [(s["path"], s["en"]) for s in NO_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        url = f"{NO_BASE}/{source_id}"
        try:
            r = await self.http.get(url)
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("no_fetch_failed", path=source_id, error=str(e))
            return None
        full_text = _strip_tags(_SCRIPT_STYLE_RE.sub(" ", r.text))
        if len(full_text) < 100:
            log.warning("no_thin_text", path=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=url, english_label=english_label,
            status_date=_iso_to_date(source_id),  # the path carries the enactment date (…/YYYY-MM-DD-num)
        )


# --------------------------------------------------------------------------------------------------
# Türkiye — Mevzuat Bilgi Sistemi (mevzuat.gov.tr). No catalog API, but the official site renders every
# consolidated act to a PDF at a deterministic endpoint (no key, no session):
#   law text: GET https://www.mevzuat.gov.tr/File/GeneratePdf?mevzuatNo={no}&mevzuatTur={tur}&mevzuatTertip={t}
# `tur` is the act-type token — "Kanun" for a statute, "KurumVeKurulusYonetmeligi" for a ministry
# regulation (yönetmelik) — so it's stored per-seed. Turkish PDFs are single-language (pypdf extracts
# ç/ş/ğ/ı cleanly — no bilingual-mojibake filter needed, unlike India). Archetype C→D (PDF). Seed the
# core EPR regs; year in the English label gives the derived status_date (mevzuatNo carries no date).
# --------------------------------------------------------------------------------------------------

TR_PDF = "https://www.mevzuat.gov.tr/File/GeneratePdf?mevzuatNo={no}&mevzuatTur={tur}&mevzuatTertip={t}"
TR_PAGE = "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo={no}&MevzuatTur={code}&MevzuatTertip={t}"
# GeneratePdf `tur` token -> the numeric MevzuatTur code the human-facing HTML page uses.
_TR_PAGE_CODE = {"Kanun": "1", "KurumVeKurulusYonetmeligi": "7"}
TR_SEED_LAWS: list[dict] = [
    {"no": "2872", "tur": "Kanun", "t": "5",
     "en": "Environmental Law No. 2872 (Çevre Kanunu)", "material": "waste"},
    {"no": "20644", "tur": "KurumVeKurulusYonetmeligi", "t": "5",
     "en": "Waste Management Regulation (Atık Yönetimi Yönetmeliği, 2015)", "material": "waste"},
    {"no": "38745", "tur": "KurumVeKurulusYonetmeligi", "t": "5",
     "en": "Packaging Waste Control Regulation (Ambalaj Atıklarının Kontrolü Yönetmeliği)", "material": "packaging"},
    {"no": "40055", "tur": "KurumVeKurulusYonetmeligi", "t": "5",
     "en": "Waste Electrical & Electronic Equipment Regulation (AEEE)", "material": "electronics"},
    {"no": "7118", "tur": "KurumVeKurulusYonetmeligi", "t": "5",
     "en": "Waste Battery and Accumulator Control Regulation", "material": "batteries"},
]


class TurkiyeMevzuatClient(ForeignSourceClient):
    """mevzuat.gov.tr adapter. Turkish consolidated law via the GeneratePdf endpoint (PDF), no key (seeds)."""

    region = "TR"
    source = "mevzuat"

    async def discover(self) -> list[tuple[str, str]]:
        log.info("tr_discovered", total=len(TR_SEED_LAWS))
        return [(s["no"], s["en"]) for s in TR_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        seed = next((s for s in TR_SEED_LAWS if s["no"] == source_id), None)
        if not seed:
            log.warning("tr_unknown_seed", no=source_id)
            return None
        url = TR_PDF.format(no=source_id, tur=seed["tur"], t=seed["t"])
        try:
            r = await self.http.get(url)
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("tr_fetch_failed", no=source_id, error=str(e))
            return None
        if "application/pdf" not in r.headers.get("content-type", "").lower():
            log.warning("tr_not_pdf", no=source_id, ctype=r.headers.get("content-type", ""))
            return None
        full_text = _pdf_to_text(r.content)
        if len(full_text) < 200:
            log.warning("tr_thin_text", no=source_id, chars=len(full_text))
            return None
        page = TR_PAGE.format(no=source_id, code=_TR_PAGE_CODE.get(seed["tur"], "7"), t=seed["t"])
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text,
            source_url=page, english_label=english_label,  # year in the label -> derived status_date
        )


# --------------------------------------------------------------------------------------------------
# Taiwan — 全國法規資料庫 (law.moj.gov.tw) open data. No key. The whole corpus is published as zipped
# JSON bulk files, one for statutes (法律) and one for regulations (命令):
#   GET https://law.moj.gov.tw/api/Ch/Law/JSON    -> ChLaw.json   (~6 MB zip, ~1.4k statutes)
#   GET https://law.moj.gov.tw/api/Ch/Order/JSON  -> ChOrder.json (~26 MB zip, ~10k regulations; slow)
# Each record carries LawName, EngLawName (official English name — a free curated label), LawCategory,
# LawURL (pcode), LawHistories (amendment history; entry 1 = original enactment, as an ROC-calendar
# date in Chinese numerals) and LawArticles. Taiwan's EPR (the "4-in-1" recycling fund: 應回收廢棄物
# 責任業者 pay fees per regulated item) sits in the Waste Disposal Act + its regulations, all filed under
# the environment ministry's 資源循環目 category — a far cleaner filter than keywords. Discovery is
# that category plus every ministry's industrial-waste reuse rules (再利用管理辦法 — by-products, in
# scope). discover() downloads + filters once; fetch() reads from that cache.
# --------------------------------------------------------------------------------------------------

TW_BULK = "https://law.moj.gov.tw/api/Ch/{kind}/JSON"
TW_BULK_ATTEMPTS = 4
TW_CATEGORY = "資源循環目"
TW_EXTRA_TITLE_RE = re.compile(r"再利用管理辦法|過度包裝")
# Administrative/penal/out-of-scope rules inside the category: permit and review fee schedules, penalty
# guidelines, agency organisation, fund accounting, incineration (energy recovery is kept out of scope),
# radioactive waste, staff certification.
TW_EXCLUDE_RE = re.compile(r"收費標準|罰鍰|按日連續處罰|所得利益|組織|編制表|處務規程|委員會|收支保管|"
                           r"焚化|放射性|專業技術人員|扣留作業")
# Curated labels where the official English name hides the EPR content. The classifier reads the label
# + the first ~1.5k chars, and the Waste Disposal Act opens on definitions — its recycling-fee articles
# (Arts. 15–16, the legal basis of the 4-in-1 fund) come much later, so it was judged out of scope.
TW_LABEL_HINTS = {
    "O0050001": "Waste Disposal Act 1974 (EPR: recycling fees on regulated recyclable items, "
                "Taiwan's 4-in-1 Resource Recycling Fund)",
}
_TW_PCODE_RE = re.compile(r"pcode=(\w+)")
_ZH_DIGITS = {c: i for i, c in enumerate("零一二三四五六七八九")} | {"〇": 0}
_ZH_NUM = "〇零一二三四五六七八九十百"
_TW_ROC_DATE_RE = re.compile(rf"中華民國\s*([{_ZH_NUM}\d]+)\s*年\s*([{_ZH_NUM}\d]+)\s*月\s*([{_ZH_NUM}\d]+)\s*日")


def _zh_int(s: str) -> int:
    """Chinese (or Arabic) numeral → int, up to the hundreds: 六十三 = 63, 一百十四 = 114, 一百零二 = 102."""
    if s.isdigit():
        return int(s)
    total, num = 0, 0
    for ch in s:
        if ch in _ZH_DIGITS:
            num = _ZH_DIGITS[ch]
        elif ch == "十":
            total += (num or 1) * 10
            num = 0
        elif ch == "百":
            total += (num or 1) * 100
            num = 0
    return total + num


def tw_enactment_date(histories: str) -> "datetime.date | None":
    """First ROC date in LawHistories (entry 1 = 制定/訂定 = enactment). ROC year + 1911 = Gregorian."""
    m = _TW_ROC_DATE_RE.search(histories or "")
    if not m:
        return None
    try:
        return datetime.date(_zh_int(m[1]) + 1911, _zh_int(m[2]), _zh_int(m[3]))
    except ValueError:
        return None


def tw_in_scope(rec: dict) -> bool:
    """Discovery filter over one bulk record: in force, in the resource-circulation category (or a reuse
    rule from another ministry), and not an administrative/penal rule."""
    name = rec.get("LawName") or ""
    if rec.get("LawAbandonNote") or TW_EXCLUDE_RE.search(name):
        return False
    return TW_CATEGORY in (rec.get("LawCategory") or "") or bool(TW_EXTRA_TITLE_RE.search(name))


def tw_law_text(rec: dict) -> str:
    """Foreword + chapter headings + numbered articles, in order."""
    parts = [rec.get("LawForeword") or ""]
    for a in rec.get("LawArticles") or []:
        content = (a.get("ArticleContent") or "").strip()
        no = (a.get("ArticleNo") or "").strip()
        parts.append(f"{no} {content}" if a.get("ArticleType") == "A" and no else content)
    return "\n".join(p.replace("\r\n", "\n").strip() for p in parts if p and p.strip())


class TaiwanLawMojClient(ForeignSourceClient):
    """law.moj.gov.tw open-data adapter. Taiwan's EPR statutes + regulations from the bulk JSON (no key)."""

    region = "TW"
    source = "lawmoj"

    def __init__(self, timeout: float = 45.0):
        super().__init__(timeout)
        self._records: dict[str, dict] | None = None

    async def _load(self) -> dict[str, dict]:
        if self._records is not None:
            return self._records
        records: dict[str, dict] = {}
        for kind in ("Law", "Order"):
            data = None
            # The server drops connections mid-body at random and ignores Range requests (always a full
            # 200), so a dropped download can't resume — retry the whole file, with backoff.
            for attempt in range(1, TW_BULK_ATTEMPTS + 1):
                try:
                    # The Order file is ~26 MB and trickles out; give it minutes, not seconds.
                    r = await self.http.get(TW_BULK.format(kind=kind), timeout=900.0)
                    r.raise_for_status()
                    with zipfile.ZipFile(io.BytesIO(r.content)) as zf:
                        name = next(n for n in zf.namelist() if n.endswith(".json"))
                        data = json.loads(zf.read(name).decode("utf-8-sig"))
                    break
                except (httpx.HTTPError, zipfile.BadZipFile, StopIteration, ValueError) as e:
                    log.warning("tw_bulk_failed", kind=kind, attempt=attempt, error=str(e))
                    if attempt < TW_BULK_ATTEMPTS:
                        await asyncio.sleep(15 * attempt)
            if data is None:
                continue
            for rec in data.get("Laws", []):
                m = _TW_PCODE_RE.search(rec.get("LawURL") or "")
                if m and tw_in_scope(rec):
                    records[m.group(1)] = rec
        self._records = records
        return records

    async def discover(self) -> list[tuple[str, str]]:
        records = await self._load()
        log.info("tw_discovered", total=len(records))
        return [(pcode, TW_LABEL_HINTS.get(pcode) or rec.get("EngLawName") or "")
                for pcode, rec in records.items()]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        rec = (await self._load()).get(source_id)
        if not rec:
            log.warning("tw_unknown_pcode", pcode=source_id)
            return None
        full_text = tw_law_text(rec)
        if len(full_text) < 100:
            log.warning("tw_thin_text", pcode=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=rec.get("LawName") or source_id, full_text=full_text,
            source_url=rec.get("LawURL") or f"https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode={source_id}",
            english_label=english_label or rec.get("EngLawName") or "",
            status_date=tw_enactment_date(rec.get("LawHistories") or ""),
        )


# --------------------------------------------------------------------------------------------------
# Russia — ips.pravo.gov.ru, the consolidated-law database (ИПС «Законодательство России»). No key. The
# main portal pravo.gov.ru times out from outside Russia; this host and publication.pravo.gov.ru answer.
# The site is a JS app over a JSON API (found in its main.js bundle):
#   search: POST /api/ips/legislation/search.json {"query"|"text": <q>, "limit": 10|20|50|100|200, "page"}
#           -> docs[] {nd, adoption ("Постановление Правительства … от DD.MM.YYYY № N"), name, description, state}
#   text:   GET  /api/ips/legislation/document?nd=<nd>&target_format=html  -> current consolidated version
# Both search fields match FULL TEXT (strategies, budgets and treaties come back), so candidates are
# filtered on the official title. Russia's EPR lives in 89-FZ Arts. 24.2–24.5 plus the 2023–25 reform
# decrees: goods/packaging lists (№ 2414), eco-fee rates (№ 2406) and collection (№ 1990), recycler
# registry (№ 2400), producer/importer reporting (№ 741/742). Federal acts only, in force only; amending
# acts are skipped because the consolidated originals already carry their changes.
# --------------------------------------------------------------------------------------------------

RU_API = "http://ips.pravo.gov.ru/api/ips/legislation"
# Human-facing link: the document endpoint itself renders the consolidated text as a complete HTML page,
# and unlike the pravo.gov.ru viewer it answers from outside Russia.
RU_PAGE = RU_API + "/document?nd={nd}&target_format=html"
RU_PAGE_SIZE = 50
RU_TITLE_QUERIES = list(scope_terms("RU"))  # generated from app/ingestion/scope_topics.py
RU_TEXT_QUERIES = ["расширенная ответственность производителей", "экологический сбор норматив утилизации",
                   "утилизация отходов от использования товаров", "производителями товаров, импортерами товаров",
                   "нормативы утилизации", "вторичные материальные ресурсы"]
_RU_TYPES = re.compile(r"^(Федеральный закон|Постановление Правительства|Распоряжение Правительства)")
_RU_TITLE_RE = re.compile(r"отход|утилизац|упаковк|экологическ\w* сбор|вторичн\w* \w*ресурс|"
                          r"производител\w* товаров|импортер\w* товаров|переработк", re.I)
# Amending/repealing acts, plus title matches that aren't the CE slice: strategies, budgets, treaties,
# agency appointments, product-marking (track-and-trace) rules, pilot "experiments" (mostly marking
# pilots), radioactive/nuclear waste, MSW tariff-setting, medicines lists.
_RU_SKIP_RE = re.compile(r"О внесении изменени|О признании утратившим|О приостановлении|Стратеги|бюджет|"
                         r"Соглашени|Концепци|генеральн\w* директор|резервного фонда|ратификации|маркировк|"
                         r"эксперимент|радиоактив|ядерн|тариф|лекарствен|Президенту|судна|оборонн", re.I)
_RU_DATE_RE = re.compile(r"от (\d{2})\.(\d{2})\.(\d{4})")
# The HTML is a Word export; its document-properties block survives tag-stripping as this line.
_RU_WORD_HEADER_RE = re.compile(r"Print(?: false)+ MicrosoftInternetExplorer4\s*")
# 89-FZ opens on a long list of amending laws, so its first ~1.5k chars say nothing about EPR.
RU_LABEL_HINTS = {
    "1000000000102053807": "Federal Law 89-FZ on Production and Consumption Waste 1998 (EPR: producers' "
                           "and importers' recycling norms and eco-fee, Arts. 24.2–24.5)",
}


def ru_title(doc: dict) -> str:
    """Official title: `name`, which government decrees leave empty (they carry it in `description`)."""
    for key in ("name", "description"):
        v = (doc.get(key) or "").strip()
        if v and v != "None":
            return v
    return ""


def ru_in_scope(doc: dict) -> bool:
    title = ru_title(doc)
    return (bool(_RU_TYPES.match(doc.get("adoption") or "")) and (doc.get("state") or "").startswith("Действует")
            and bool(_RU_TITLE_RE.search(title)) and not _RU_SKIP_RE.search(title))


def ru_adoption_date(adoption: str) -> "datetime.date | None":
    m = _RU_DATE_RE.search(adoption or "")
    if not m:
        return None
    try:
        return datetime.date(int(m[3]), int(m[2]), int(m[1]))
    except ValueError:
        return None


class RussiaIpsClient(ForeignSourceClient):
    """ips.pravo.gov.ru adapter. Russian federal EPR law + government decrees, consolidated HTML (no key)."""

    region = "RU"
    source = "ips"

    def __init__(self, timeout: float = 120.0):
        super().__init__(timeout)
        self._docs: dict[str, dict] = {}

    async def discover(self) -> list[tuple[str, str]]:
        for field_name, queries in (("query", RU_TITLE_QUERIES), ("text", RU_TEXT_QUERIES)):
            for q in queries:
                for page in (1, 2):
                    try:
                        r = await self.http.post(f"{RU_API}/search.json",
                                                 json={field_name: q, "limit": RU_PAGE_SIZE, "page": page})
                        r.raise_for_status()
                        docs = r.json().get("docs") or []
                    except (httpx.HTTPError, ValueError) as e:
                        log.warning("ru_search_failed", q=q, error=str(e))
                        break
                    for d in docs:
                        if d.get("nd") and ru_in_scope(d):
                            self._docs.setdefault(d["nd"], d)
                    if len(docs) < RU_PAGE_SIZE:
                        break
        log.info("ru_discovered", total=len(self._docs))
        return [(nd, RU_LABEL_HINTS.get(nd, "")) for nd in self._docs]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        try:
            r = await self.http.get(f"{RU_API}/document", params={"nd": source_id, "target_format": "html"})
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("ru_fetch_failed", nd=source_id, error=str(e))
            return None
        full_text = _RU_WORD_HEADER_RE.sub("", _strip_tags(_SCRIPT_STYLE_RE.sub(" ", r.text)))
        if len(full_text) < 200:
            log.warning("ru_thin_text", nd=source_id, chars=len(full_text))
            return None
        doc = self._docs.get(source_id, {})
        adoption = doc.get("adoption") or ""
        title = " ".join(p for p in (adoption, ru_title(doc)) if p) or source_id
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source, title=title,
            full_text=full_text, source_url=RU_PAGE.format(nd=source_id),
            english_label=english_label, status_date=ru_adoption_date(adoption),
        )


# --------------------------------------------------------------------------------------------------
# Ukraine — Verkhovna Rada "Legislation of Ukraine" (zakon.rada.gov.ua). Open, no key. The card page
# (/laws/show/{id}) carries only chrome; the print view (/laws/show/{id}/print) serves the full
# consolidated text inside <div id="article">. The <title> carries "від DD.MM.YYYY № N" (status_date).
# Seed-only: the site's search results are JS-rendered. Ukrainian text; the classifier is multilingual.
#
# Known gaps (ids not yet verified, not seeded): the WEEE law, the batteries & accumulators law and the
# packaging & packaging-waste law (EU-approximation EPR framework under 2320-IX), and the successor to the
# lapsed National Waste Management Plan (CMU order 117-r of 2019, no longer in force). Find each id in a browser
# (zakon.rada.gov.ua search) and add a seed row.
# --------------------------------------------------------------------------------------------------

UA_BASE = "https://zakon.rada.gov.ua/laws/show/{id}"
UA_SEED_LAWS: list[dict] = [
    {"id": "2320-20", "en": "Law No. 2320-IX of 20 June 2022 on Waste Management — framework waste law, "
                            "waste hierarchy and extended producer responsibility"},
    {"id": "1489-20", "en": "Law No. 1489-IX of 1 June 2021 on limiting the circulation of plastic bags"},
    {"id": "820-2017-р", "en": "Cabinet of Ministers Order No. 820-r of 8 November 2017 approving the "
                                "National Waste Management Strategy to 2030"},
]
_UA_DATE_RE = re.compile(r"від (\d{2})\.(\d{2})\.(\d{4})")
_UA_TITLE_RE = re.compile(r"<title>([^<]*)</title>", re.S)


def ua_status_date(title: str) -> datetime.date | None:
    m = _UA_DATE_RE.search(title or "")
    if not m:
        return None
    try:
        return datetime.date(int(m.group(3)), int(m.group(2)), int(m.group(1)))
    except ValueError:
        return None


class UkraineRadaClient(ForeignSourceClient):
    """Verkhovna Rada adapter: Ukrainian consolidated law via the /print view (HTML), curated seeds."""

    region = "UA"
    source = "rada"

    async def discover(self) -> list[tuple[str, str]]:
        log.info("ua_discovered", total=len(UA_SEED_LAWS))
        return [(s["id"], s["en"]) for s in UA_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        page = UA_BASE.format(id=source_id)
        try:
            r = await self.http.get(page + "/print")
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("ua_fetch_failed", id=source_id, error=str(e))
            return None
        html_text = r.text
        start = html_text.find('id="article"')
        if start < 0:
            log.warning("ua_no_article", id=source_id)
            return None
        end = html_text.find('id="stats"', start)
        body = html_text[start: end if end > 0 else None]
        full_text = _strip_tags(_HTML_COMMENT_RE.sub(" ", _SCRIPT_STYLE_RE.sub(" ", "<div " + body)))
        if len(full_text) < 200:
            log.warning("ua_thin_text", id=source_id, chars=len(full_text))
            return None
        m = _UA_TITLE_RE.search(html_text)
        title = _strip_tags(m.group(1)).replace(" (Текст для друку)", "").strip() if m else source_id
        date_from_title = ua_status_date(title)
        if "..." in title:  # the <title> truncates long names; the English label is the readable one
            title = english_label or title
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source, title=title,
            full_text=full_text, source_url=page, english_label=english_label,
            status_date=date_from_title,
        )


# --------------------------------------------------------------------------------------------------
# Singapore — Singapore Statutes Online (sso.agc.gov.sg, Attorney-General's Chambers). Open, no key.
# The HTML view lazy-loads the body in fragments; the PDF view (?ViewType=Pdf) is ONE request for the
# current informal consolidation, so that's the rung. SSO sits behind a WAF that answers bursts with an
# empty 202 after the first 1-2 requests, even at 30 s spacing (a token challenge, not a plain rate
# limit; it clears in ~10 min). A 202 is skipped, so run `--only-new` repeatedly to fill the seeds in.
# SG is NOT in foreign_seed_refresh_regions for that reason.
# Status date: SL PDFs say "Made on <d Month yyyy>"; the Act falls back to its first commencement date.
# Seed-only. All of Singapore's EPR sits under the Resource Sustainability Act 2019 (e-waste EPR,
# mandatory packaging reporting, carrier bag charge, beverage container return scheme, food waste);
# exemption orders and the composition-of-offences rules are deliberately not seeded.
# --------------------------------------------------------------------------------------------------

SG_BASE = "https://sso.agc.gov.sg/{path}"
SG_DELAY_S = 4.0
SG_SEED_LAWS: list[dict] = [
    {"path": "Act/RSA2019", "en": "Resource Sustainability Act 2019 — e-waste EPR, mandatory packaging "
                                  "reporting, carrier bag charge, beverage container return, food waste"},
    {"path": "SL/RSA2019-RG1", "en": "Resource Sustainability (Prescribed Regulated Products) Regulations 2019"},
    {"path": "SL/RSA2019-RG3", "en": "Resource Sustainability (Packaging Reporting) Regulations 2020"},
    {"path": "SL/RSA2019-RG4", "en": "Resource Sustainability (Producer Responsibility Schemes) Regulations 2021"},
    {"path": "SL/RSA2019-RG5", "en": "Resource Sustainability (In-store Collection of E-waste) Regulations 2021"},
    {"path": "SL/RSA2019-RG6", "en": "Resource Sustainability (E-waste Recyclers) Regulations 2021"},
    {"path": "SL/RSA2019-S291-2023", "en": "Resource Sustainability (Disposable Carrier Bag Charge) Regulations 2023"},
    # Sharing (in scope 2026-12-20): licensing of shared bicycles, PMDs and other shared mobility devices.
    {"path": "Act/SMECLA2020", "en": "Shared Mobility Enterprises (Control and Licensing) Act 2020"},
    {"path": "SL/RSA2019-S194-2024",
     "en": "Resource Sustainability (Food Waste Segregation, Treatment and Reporting) Regulations 2024"},
    {"path": "SL/RSA2019-S123-2026",
     "en": "Resource Sustainability (Beverage Container Return Scheme) Regulations 2026"},
]
_SG_MADE_RE = re.compile(r"Made (?:on|this) (\d{1,2})(?:st|nd|rd|th)? (?:day of )?([A-Z][a-z]+),? (\d{4})")
_SG_COMMENCE_RE = re.compile(r"\[(\d{1,2}) ([A-Z][a-z]+) (\d{4})")
_MONTHS = {m: i for i, m in enumerate(
    ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October",
     "November", "December"], start=1)}


def sg_status_date(text: str) -> datetime.date | None:
    for rx in (_SG_MADE_RE, _SG_COMMENCE_RE):
        m = rx.search(text or "")
        if m and m.group(2) in _MONTHS:
            try:
                return datetime.date(int(m.group(3)), _MONTHS[m.group(2)], int(m.group(1)))
            except ValueError:
                pass
    return None


class SingaporeSsoClient(ForeignSourceClient):
    """Singapore Statutes Online adapter: current consolidation via the PDF view, curated seeds."""

    region = "SG"
    source = "sso"

    async def discover(self) -> list[tuple[str, str]]:
        log.info("sg_discovered", total=len(SG_SEED_LAWS))
        return [(s["path"], s["en"]) for s in SG_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        page = SG_BASE.format(path=source_id)
        await asyncio.sleep(SG_DELAY_S)  # SSO's WAF answers bursts with an empty 202
        try:
            r = await self.http.get(page, params={"ViewType": "Pdf"})
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("sg_fetch_failed", path=source_id, error=str(e))
            return None
        if r.status_code == 202 or not r.content.startswith(b"%PDF"):
            log.warning("sg_waf_challenge", path=source_id, status=r.status_code)
            return None
        full_text = _pdf_to_text(r.content)
        if len(full_text) < 200:
            log.warning("sg_thin_text", path=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=english_label or source_id, full_text=full_text, source_url=page,
            english_label=english_label, status_date=sg_status_date(full_text),
        )


# --------------------------------------------------------------------------------------------------
# Serbia — paragraf.rs free consolidated texts (Latin script). The official portal
# (pravno-informacioni-sistem.rs) is a JS app; paragraf.rs is a commercial publisher's FREE tier, server-
# rendered, one page per law at /propisi/{slug}.html (slugs are not uniform: some use hyphens). The text
# runs from the "ZAKON O ..." heading. No status_date: the page gives gazette numbers ("br. 36/2009"), not
# days. Seed-only. Serbia's EPR money sits in the public-goods fees law (product + packaging fees).
# --------------------------------------------------------------------------------------------------

RS_BASE = "https://www.paragraf.rs/propisi/{slug}.html"
RS_SEED_LAWS: list[dict] = [
    {"slug": "zakon_o_ambalazi_i_ambalaznom_otpadu",
     "en": "Law on Packaging and Packaging Waste (Official Gazette 36/2009, as amended) — producer and "
           "importer take-back targets, packaging-waste operators"},
    {"slug": "zakon_o_upravljanju_otpadom",
     "en": "Law on Waste Management (Official Gazette 109/2025)"},
    {"slug": "zakon-o-naknadama-za-koriscenje-javnih-dobara",
     "en": "Law on Fees for the Use of Public Goods — environmental fees on products that become special "
           "waste and on packaging"},
    {"slug": "zakon_o_zastiti_zivotne_sredine", "en": "Law on Environmental Protection"},
]


class SerbiaParagrafClient(ForeignSourceClient):
    """paragraf.rs adapter: Serbian consolidated law (free tier HTML), curated seeds."""

    region = "RS"
    source = "paragraf"

    async def discover(self) -> list[tuple[str, str]]:
        log.info("rs_discovered", total=len(RS_SEED_LAWS))
        return [(s["slug"], s["en"]) for s in RS_SEED_LAWS]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        url = RS_BASE.format(slug=source_id)
        try:
            r = await self.http.get(url)
            r.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("rs_fetch_failed", slug=source_id, error=str(e))
            return None
        text = _strip_tags(_HTML_COMMENT_RE.sub(" ", _SCRIPT_STYLE_RE.sub(" ", r.text)))
        head = re.search(r"ZAKON\s+O\s", text)  # _strip_tags keeps the heading's line break
        if not head:
            log.warning("rs_no_heading", slug=source_id)
            return None
        full_text = text[head.start():]
        if len(full_text) < 200:
            log.warning("rs_thin_text", slug=source_id, chars=len(full_text))
            return None
        m = re.search(r"<title>([^<]*)</title>", r.text)
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=(m.group(1).strip() if m else english_label) or source_id, full_text=full_text,
            source_url=url, english_label=english_label,
        )


# Registry of available foreign adapters, by region code. New countries: add the subclass + register.
# Note: a registry key is just a lookup handle (e.g. "FR_CODE"); the client's own `.region` drives the
# row's region (LegifranceCodeClient writes region="FR"), so JORF + codified FR data co-exist.
FOREIGN_CLIENTS: dict[str, type[ForeignSourceClient]] = {
    "JP": JapanEgovClient,
    "JP_ORD": JapanEgovOrdinanceClient,
    "FR": LegifranceClient,
    "FR_CODE": LegifranceCodeClient,
    "UK": UKLegislationClient,
    "DE": GermanyGiiClient,
    "NL": NetherlandsBwbClient,
    "ES": SpainBoeClient,
    "CL": ChileLeychileClient,
    "UY": UruguayImpoClient,
    "CO": ColombiaNormativaClient,
    "PE": PeruGobPeClient,
    "MX": MexicoLeyesBiblioClient,
    "SE": SwedenRiksdagenClient,
    "IE": IrelandEisbClient,
    "AT": AustriaRisClient,
    "BR": BrazilPlanaltoClient,
    "BR_CAMARA": BrazilCamaraClient,   # region="BR", source="camara" — live proposições
    "BR_SENADO": BrazilSenadoClient,   # region="BR", source="senado" — Senate-originated bills
    "EU_TRIS": EuTrisClient,           # source="tris" — drafts, stored under the notifying country
    "CH": SwitzerlandFedlexClient,
    "PL": PolandEliClient,
    "KR": KoreaLawGoKrClient,
    "ZA": LawsAfricaZAClient,
    # Kenya: the OPEN new.kenyalaw.org path is the default (no token, works today). The keyed
    # Laws.Africa seeds stay registered under KE_LAWSAFRICA — dormant until the paid pan-African API
    # entitlement is bought (our current plan 403s national KE), then usable without disturbing KE.
    "KE": KenyaLawClient,
    "KE_LAWSAFRICA": LawsAfricaKEClient,
    # AfricanLII peachjam network (open, no token) — only sites verified to serve AKN text are here.
    # Ghana/Tanzania/Uganda/Zimbabwe/Lesotho are Cloudflare-walled on document pages (like AU_NSW) and
    # Eswatini was unreachable, so they're deliberately NOT registered until reachable (or via the paid API).
    # ZambiaLII/MalawiLII went the same way 2026-10-23: ZM/MW now read FAOLEX; the LII adapters stay
    # registered (dormant) under ZM_LII/MW_LII for when the challenge lifts or the paid API is bought.
    "ZM": ZambiaFaolexClient,
    "MW": MalawiFaolexClient,
    "ZM_LII": ZambiaLiiClient,
    "MW_LII": MalawiLiiClient,
    "RW": RwandaLiiClient,
    "SL": SierraLeoneLiiClient,
    "DK": DenmarkRetsinfoClient,
    "FI": FinlandFinlexClient,
    "LU": LuxembourgLegiluxClient,
    "EE": EstoniaRiigiClient,
    "LV": LatviaLikumiClient,
    "SK": SlovakiaSlovLexClient,
    "LT": LithuaniaESeimasClient,
    "SI": SloveniaUradniClient,
    "CZ": CzechiaESbirkaClient,
    # China (region="CN"): national DB + State Council policy library.
    "CN": ChinaFlkClient,
    "CN_GOV": ChinaGovCnClient,
    # Canada (region="CA"): federal + provinces (province carried in `source` -> namespaced `state`).
    "CA": CanadaJusticeClient,
    "CA_BC": CanadaBcLawsClient,
    "CA_ON": CanadaOntarioClient,
    "CA_MB": CanadaManitobaClient,
    "CA_QC": CanadaQuebecClient,
    "CA_AB": CanadaAlbertaClient,
    # Australia (region="AU"): federal + states (state carried in `source` -> namespaced `state`).
    "AU": AustraliaFederalClient,
    "AU_NSW": AustraliaNswClient,
    "AU_QLD": AustraliaQldClient,
    "AU_TAS": AustraliaTasClient,
    "AU_ACT": AustraliaActClient,
    "AU_WA": AustraliaWaClient,
    # India (region="IN"): gazette EPR Rules via the FAOLEX PDF mirror.
    "IN": IndiaFaolexClient,
    # Italy (region="IT"): consolidated EPR decrees via the Normattiva URN permalink (HTML).
    "IT": ItalyNormattivaClient,
    # Norway (region="NO"): pollution-control statute + avfallsforskriften EPR chapters via Lovdata (HTML).
    "NO": NorwayLovdataClient,
    # Türkiye (region="TR"): core EPR regs via the mevzuat.gov.tr GeneratePdf endpoint (PDF).
    "TR": TurkiyeMevzuatClient,
    "TW": TaiwanLawMojClient,
    "RU": RussiaIpsClient,
    "UA": UkraineRadaClient,
    "SG": SingaporeSsoClient,
    "RS": SerbiaParagrafClient,
    # Ecuador / Malaysia: FAOLEX PDF mirror (national portals gated / encrypted). Indonesia: BPK JDIH.
    "EC": EcuadorFaolexClient,
    "MY": MalaysiaFaolexClient,
    "ID": IndonesiaBpkClient,
    "PH": PhilippinesFaolexClient,
    "VN": VietnamFaolexClient,
    "TH": ThailandFaolexClient,
    "NZ": NewZealandFaolexClient,
    "WS": SamoaFaolexClient,
    "MK": NorthMacedoniaFaolexClient,
    "BA": BosniaFaolexClient,
    "AL": AlbaniaFaolexClient,
    "PK": PakistanFaolexClient,
    "ID_STATES": IndonesiaStatesClient,
    "BR_STATES": BrazilStatesFaolexClient,
    # The nine EU member states added 2026-10-24 (FAOLEX mirror; Belgium by region).
    "RO": RomaniaFaolexClient,
    "PT": PortugalFaolexClient,
    "HU": HungaryFaolexClient,
    "GR": GreeceFaolexClient,
    "HR": CroatiaFaolexClient,
    "MT": MaltaFaolexClient,
    "BG": BulgariaFaolexClient,
    "CY": CyprusFaolexClient,
    "BE_VLG": BelgiumFlandersFaolexClient,
    "BE_WAL": BelgiumWalloniaFaolexClient,
}

# State, province and emirate clients (sub-national plan, Wave 2) live in their own module, which
# imports from this one and adds its clients to FOREIGN_CLIENTS itself. A plain module import (no
# names taken from it) keeps this working whichever of the two modules is imported first.
import app.ingestion.foreign_subnational  # noqa: E402,F401

EXTRA_SEEDS_DIR = Path(__file__).resolve().parents[2] / "data" / "foreign_seeds"


def extra_seeds(key: str) -> list[dict]:
    """Seeds for registry key `key` from data/foreign_seeds/<key>.json: [{"id", "en", "from"?}, ...].
    Written by scripts/deep_dive_seed_candidates.py --write after each id test-fetched through the adapter."""
    f = EXTRA_SEEDS_DIR / f"{key}.json"
    if not f.exists():
        return []
    try:
        rows = json.loads(f.read_text(encoding="utf-8"))
    except ValueError as e:
        log.warning("extra_seeds_unreadable", key=key, error=str(e))
        return []
    return [r for r in rows if isinstance(r, dict) and r.get("id")]


# FAOLEX companions for countries whose own adapter reads a national portal by id. The LEAP topic pass
# (scope_topics.LEAP_TOPIC_RE over UNEP LEAP, which indexes FAOLEX) finds laws those portals' seed
# lists miss; their FAOLEX PDF copies are seeded in data/foreign_seeds/<CC>_FAOLEX.json by FAOLEX
# record number, so each lands as <CC>:faolex:<n> beside the portal rows. Value: FAOLEX file prefix.
FAOLEX_COMPANION_PREFIX: dict[str, str] = {
    "AT": "aut", "BE": "bel", "CH": "swi", "CL": "chi", "CO": "col", "CZ": "cze", "DK": "den",
    "EE": "est", "ES": "spa", "FI": "fin", "IE": "ire", "IT": "ita", "KE": "ken", "LT": "lit",
    "LU": "lux", "LV": "lat", "MX": "mex", "NO": "nor", "PE": "per", "RS": "srb", "SG": "sin",
    "SI": "slv", "SK": "slo", "TR": "tur", "UA": "ukr", "UY": "uru", "ZA": "saf",
}


def _faolex_companion(region: str, prefix: str) -> type[FaolexSeedClient]:
    return type(f"{region}FaolexCompanionClient", (FaolexSeedClient,),
                {"region": region, "prefix": prefix, "seeds": [], "__doc__": "FAOLEX companion (LEAP pass)."})


for _cc, _prefix in FAOLEX_COMPANION_PREFIX.items():
    FOREIGN_CLIENTS.setdefault(f"{_cc}_FAOLEX", _faolex_companion(_cc, _prefix))


# Standalone FAOLEX clients for countries with no adapter of their own (adapter backlog, "FAOLEX seed
# clients", 2026-12-18). Seeds live in data/foreign_seeds/<CC>.json by FAOLEX record number, each
# test-fetched through the client before it was written. Value: FAOLEX file prefix.
FAOLEX_STANDALONE_PREFIX: dict[str, str] = {
    "MZ": "moz", "GH": "gha", "ME": "mne", "MD": "mol", "ET": "eth", "MA": "mor", "CR": "cos", "NG": "nig",
    "ZW": "zim", "CM": "cmr", "UG": "uga", "DO": "dom", "SN": "sen", "BZ": "BLZ", "FJ": "fij", "MN": "mon",
    "TN": "tun", "PA": "pan", "DZ": "alg", "SC": "sey", "TZ": "tan", "CI": "ivc", "BB": "bar", "PY": "par",
    # Israel: none of its cited laws is on FAOLEX; every seed carries a gov.il or Knesset PDF url.
    "IL": "isr",
    # Backlog "build new clients" countries: FAOLEX where it holds the law, else url seeds.
    "BD": "bgd", "JO": "jor", "BO": "bol", "IS": "ice", "KZ": "kaz", "BH": "bah", "SA": "sau", "LK": "srl",
    "BS": "bha", "VU": "van", "JM": "jam",
}

for _cc, _prefix in FAOLEX_STANDALONE_PREFIX.items():
    FOREIGN_CLIENTS.setdefault(_cc, type(f"{_cc}FaolexClient", (FaolexSeedClient,), {
        "region": _cc, "prefix": _prefix, "seeds": [], "__doc__": "FAOLEX seed client (adapter backlog)."}))


def faolex_seeds() -> list[tuple[str, dict]]:
    """(registry key, seed) for every seed a FAOLEX record client ingests: its in-code seeds plus
    data/foreign_seeds/<key>.json, the two lists sync_foreign merges. Portal, city and state clients that
    subclass FaolexSeedClient only for its fetch helpers (source != "faolex") are left out."""
    out = []
    for key, cls in FOREIGN_CLIENTS.items():
        if not (isinstance(cls, type) and issubclass(cls, FaolexSeedClient)) or cls.source != "faolex" \
                or cls.fetch is not FaolexSeedClient.fetch:
            continue
        seen: set[str] = set()
        for seed in [*cls.seeds, *extra_seeds(key)]:
            if seed["id"] not in seen:
                seen.add(seed["id"])
                out.append((key, seed))
    return out


def faolex_seed_date(seed: dict) -> "datetime.date | None":
    """The date a FAOLEX seed would land with: its own date, the record's Date of text, or a year
    derived from the id/label. None means the law would be stored undated."""
    from app.ingestion.law_dates import derive_status_date
    return (_iso_to_date(seed.get("date")) or faolex_record_date(seed["id"])
            or derive_status_date(seed["id"], seed.get("en")))


# Outcomes a tracked bill can't move on from, so the tracks_status refresh stops re-fetching it.
# "failed" is NOT final: an archived Brazilian bill can be unarchived when a new legislature opens.
FINAL_STATUSES = ("enacted", "vetoed", "repealed")
# Before codSituacao mapping the Câmara adapter stored every pending bill as "active". Moving one of
# those to a still-pending status is a relabel, not legislative movement, so it emits no alert.
_LEGACY_PENDING = "active"
_PENDING_STATUSES = {"introduced", "in_committee"}


_TITLE_STOP = {"on", "of", "the", "and", "for", "in", "a", "an", "to", "regarding", "concerning",
               "relating", "related", "no", "nr", "with", "its", "their", "by"}


def _title_key(title: str) -> tuple[frozenset, frozenset]:
    """(word tokens, number tokens) of a law title for near-duplicate matching. Drops a trailing
    "(Country)" tag and function words; keeps instrument words (law/regulation/decree) and every number,
    so a law and its implementing regulation, or two plans for different years, stay distinct."""
    t = re.sub(r"\s*\([^)\d]*\)\s*\.?\s*$", "", (title or "").lower())  # a "(Country)" tag, never "(Act 672)"
    toks = re.findall(r"[^\W\d_]+|\d+", t)
    words = frozenset(w for w in toks if not w.isdigit() and w not in _TITLE_STOP and len(w) > 1)
    nums = frozenset(w.lstrip("0") or "0" for w in toks if w.isdigit())
    return words, nums


def _same_law_title(a: tuple[frozenset, frozenset], b: tuple[frozenset, frozenset]) -> bool:
    """Two titles name the same law: identical numbers and >= 85% word overlap (Jaccard)."""
    (wa, na), (wb, nb) = a, b
    if na != nb or not wa or not wb:
        return False
    return len(wa & wb) / len(wa | wb) >= 0.85


async def sync_foreign(
    region: str,
    *,
    classify: bool = True,
    only_new: bool = False,
    max_laws: int | None = None,
    changed_only: bool = False,
) -> dict:
    """End-to-end ingest for one foreign region: discover -> fetch -> upsert(bills+bill_texts) ->
    classify. The generic analog of sync_eurlex, keyed on the `foreign_id` column.

    - only_new: skip foreign_ids already in the DB (cheap refresh mode).
    - max_laws: cap laws processed this run (bounds a backfill / runaway).
    - changed_only: re-fetch everything but classify only laws that are new or whose stored text
      changed (an amended consolidated text), and never a human-reviewed row — the re-check mode for
      seed-list adapters, which can't discover new laws but do see their listed laws amended.
    - a bill-tracking adapter (client.tracks_status) also re-fetches its in-scope rows that haven't
      reached a FINAL_STATUSES outcome, in every mode, and records a status_change BillChange when
      one moves. Those rows are re-classified only if their text changed.
    Foreign acts bypass the US keyword gate (curated source); the Haiku confidence floor decides
    ce_relevant. Commits every CHECKPOINT laws so a long run is checkpointed and re-runnable.
    """
    from sqlalchemy import func, select

    from app.classification.pipeline import ClassificationPipeline
    from app.config import settings
    from app.database import AsyncSessionLocal
    from app.geo.jurisdictions import canonical_code, jurisdiction_code
    from app.models import Bill, BillChange, BillText, Jurisdiction

    client_cls = FOREIGN_CLIENTS.get(region)
    if client_cls is None:
        raise ValueError(f"no foreign adapter registered for region {region!r}")

    async with client_cls() as client:
        candidates = await client.discover()
        # Seeds verified from deep-dive citations (scripts/deep_dive_seed_candidates.py) live in a data file
        # per registry key, so a dive can add laws without editing this module.
        seen = {sid for sid, _ in candidates}
        candidates += [(s["id"], s.get("en", "")) for s in extra_seeds(region) if s["id"] not in seen]
        # Before the only_new filter: zero here means discovery itself came back empty (source down
        # or changed shape), which a quiet week with nothing new can't be told apart from otherwise.
        found = len(candidates)
        if only_new:
            async with AsyncSessionLocal() as db:
                existing = set(
                    (
                        await db.execute(
                            select(Bill.foreign_id).where(Bill.foreign_id.is_not(None))
                        )
                    ).scalars().all()
                )
            candidates = [(sid, lbl) for sid, lbl in candidates
                          if client.foreign_id_for(sid) not in existing]
            # The same law can arrive under a second id (a FAOLEX companion seed for a law the national
            # adapter, or an earlier FAOLEX record, already holds). Skip a labelled seed whose title
            # matches a stored same-country title, rather than ingest and classify a duplicate. Only
            # against stored rows: identical titles inside one FAOLEX list are usually distinct
            # instruments (Bosnian entity laws, South African commodity levies), so they are all kept.
            if candidates:
                async with AsyncSessionLocal() as db:
                    stored = [
                        _title_key(t) for t in (
                            await db.execute(select(Bill.title).where(Bill.region == client.region,
                                                                      Bill.title.is_not(None)))
                        ).scalars().all()
                    ]
                kept = []
                for sid, lbl in candidates:
                    key = _title_key(lbl) if lbl else None
                    if key and any(_same_law_title(key, k) for k in stored):
                        log.info("foreign_title_duplicate_skipped", region=region, id=sid, title=lbl[:120])
                        continue
                    kept.append((sid, lbl))
                candidates = kept
        if max_laws is not None:
            candidates = candidates[:max_laws]
        # Bill-tracking sources: re-fetch every in-scope row whose outcome isn't final, whether or not
        # discovery returned it, so status keeps up. Outside the max_laws cap: a re-fetch only costs a
        # GET, and only rows whose text changed are re-classified (see to_classify below).
        refresh: set[str] = set()
        if client.tracks_status:
            prefix = f"{client.region}:{client.source}:"
            seen = {sid for sid, _ in candidates}
            async with AsyncSessionLocal() as db:
                tracked = (
                    await db.execute(
                        select(Bill.foreign_id).where(
                            Bill.foreign_id.like(prefix + "%"),
                            Bill.ce_relevant.is_(True),
                            Bill.status.not_in(FINAL_STATUSES),
                        )
                    )
                ).scalars().all()
            refresh = {fid[len(prefix):] for fid in tracked} - seen
            candidates += [(sid, "") for sid in sorted(refresh)]

        log.info("foreign_sync_start", region=region, to_process=len(candidates), only_new=only_new,
                 refresh=len(refresh))

        ingested: list[int] = []
        changed: list[int] = []  # new, or text differs from what was stored
        refreshed_ids: set[int] = set()
        status_changes = 0
        fetched = skipped = 0
        CHECKPOINT = 25
        total = len(candidates)
        jur_ids: dict[str, int | None] = {}  # jurisdiction code -> node id, looked up once per code
        to_fold: list[tuple[int, int]] = []  # (deep-dive row, new adapter row) holding the same law
        async with AsyncSessionLocal() as db:
            # Laws a deep dive added by hand ("dd:<REGION>:<law number>") before any adapter carried them,
            # keyed by law number. When an adapter ingests the same law, the dive row is folded into the
            # new adapter row after classification (app/ingestion/fold.py), the same convention as
            # scripts/fold_duplicate_rows.py. Ambiguous numbers (two dd rows) are left alone.
            dd_rows: dict[str, int | None] = {}
            for bid, fid in (await db.execute(
                    select(Bill.id, Bill.foreign_id).where(Bill.region == client.region,
                                                           Bill.foreign_id.like("dd:%")))).all():
                pid = primary_identifier(fid.split(":", 2)[-1])
                if pid:
                    dd_rows[pid] = None if pid in dd_rows else bid
            for idx, (source_id, english_label) in enumerate(candidates, 1):
                law = await client.fetch(source_id, english_label)
                if law is None:
                    skipped += 1
                    continue
                fetched += 1
                bill = (
                    await db.execute(select(Bill).where(Bill.foreign_id == law.foreign_id))
                ).scalar_one_or_none()
                # National law → state == region; a sub-national client (BC, NSW, …) or law (UK
                # devolved) stamps its code ("CA-BC", "UK-SCT") so it lands in the sub-national tier.
                # A row already re-homed below the country (scripts/rehome_subnational_rows.py) keeps
                # its code when the source can't tell: a refresh must not move it back to the country.
                state_code = canonical_code(law.subnational or client.subnational) or law.region
                if (bill is not None and state_code == law.region
                        and (bill.state or "").upper().startswith(law.region + "-")):
                    state_code = canonical_code(bill.state)
                dd_match = None
                if bill is None and dd_rows:
                    pid = primary_identifier(law.english_label or law.title or law.bill_number or "")
                    dd_match = dd_rows.pop(pid, None) if pid else None
                is_new = bill is None
                old_status = None if is_new else bill.status
                if is_new:
                    bill = Bill(foreign_id=law.foreign_id, region=law.region, state=state_code)
                    db.add(bill)
                bill.region = law.region
                bill.state = state_code
                # Attach to the tree on write, so a new row is placed (and tiered) without waiting for
                # backfill_jurisdictions.py. A code with no node stays NULL; the backfill lists it.
                jcode = jurisdiction_code(law.region, state_code)
                if jcode not in jur_ids:
                    jur_ids[jcode] = (await db.execute(
                        select(Jurisdiction.id).where(Jurisdiction.code == jcode))).scalar_one_or_none()
                if jur_ids[jcode] is not None:
                    bill.jurisdiction_id = jur_ids[jcode]
                bill.bill_number = law.bill_number
                # A row whose native title was moved to title_native and replaced by an English title
                # (scripts/normalize_titles.py) keeps that English title while the source still
                # returns the same native one; otherwise every refresh reverted it.
                fetched_title = law.english_label or law.title
                if not (bill.title_native and bill.title_native == law.title and bill.title
                        and bill.title != law.title and not law.english_label):
                    bill.title = fetched_title
                bill.description = law.summary
                bill.status = law.status
                bill.source_url = law.source_url
                # Year-only enactment date (Jan 1) derived from the id/title, unless the adapter set a
                # precise one — so foreign law is no longer dateless on the year charts. `or` guards an
                # already-set date from being cleared when a re-run can't re-derive (JP/CN residual).
                bill.status_date = law.resolved_status_date or bill.status_date
                bill.last_action_date = law.last_action_date or bill.last_action_date
                await db.flush()
                if dd_match is not None:
                    to_fold.append((dd_match, bill.id))
                if source_id in refresh:
                    refreshed_ids.add(bill.id)
                # Same gate as the OpenStates upsert: an already-tracked, in-scope bill whose status
                # moved. run_alert_dispatch decides whether it's fresh enough to email (stale-action
                # gate on last_action_date), so a catch-up correction is recorded but not sent.
                if (
                    client.tracks_status and not is_new and bill.ce_relevant
                    and old_status != law.status
                    and not (old_status == _LEGACY_PENDING and law.status in _PENDING_STATUSES)
                ):
                    db.add(BillChange(bill_id=bill.id, change_type="status_change",
                                      old_value={"status": old_status},
                                      new_value={"status": law.status}))
                    status_changes += 1
                    log.info("foreign_status_change", region=region, foreign_id=law.foreign_id,
                             old=old_status, new=law.status)

                bt = (
                    await db.execute(select(BillText).where(BillText.bill_id == bill.id))
                ).scalar_one_or_none()
                if bt is None:
                    bt = BillText(bill_id=bill.id)
                    db.add(bt)
                new_text = cap_for_tsvector(law.full_text)
                if bt.text != new_text:
                    if bt.text is not None:
                        log.info("foreign_text_changed", region=region, foreign_id=law.foreign_id,
                                 old_chars=len(bt.text), new_chars=len(new_text))
                    if not ((changed_only or bill.id in refreshed_ids) and bill.reviewed):
                        changed.append(bill.id)
                bt.text = new_text
                bt.char_len = len(bt.text)
                ingested.append(bill.id)
                if idx % CHECKPOINT == 0:
                    await db.commit()
                    log.info("foreign_fetch_progress", region=region, done=idx, total=total,
                             fetched=fetched, skipped=skipped)
            await db.commit()

    summary = {"region": region, "found": found, "discovered": len(candidates), "fetched": fetched,
               "skipped": skipped, "ingested": len(ingested), "changed": len(changed),
               "refreshed": len(refreshed_ids), "status_changes": status_changes,
               "classified": 0, "relevant": 0}

    # A status-refreshed row is re-classified only when its text changed; a human-reviewed one never.
    changed_set = set(changed)
    to_classify = changed if changed_only else [
        i for i in ingested if i not in refreshed_ids or i in changed_set]
    summary["to_classify"] = len(to_classify)
    if classify and to_classify:
        chunk = max(1, settings.max_haiku_calls_per_run)
        for i in range(0, len(to_classify), chunk):
            chunk_ids = to_classify[i : i + chunk]
            async with AsyncSessionLocal() as db:
                bills = list(
                    (await db.execute(select(Bill).where(Bill.id.in_(chunk_ids)))).scalars().all()
                )
                res = await ClassificationPipeline().run(db, bills, skip_keyword_filter=True)
                summary["classified"] += res.classified_haiku
    # Fold each matched deep-dive row into its new adapter row, after classification so an in-scope dive
    # call can carry over a fresh out-of-scope classifier one.
    summary["folded"] = 0
    if to_fold:
        async with AsyncSessionLocal() as db:
            for dd_id, keep_id in to_fold:
                res = await fold_into(db, dd_id, keep_id)
                log.info("foreign_folded_deep_dive_row", region=region, **res)
            await db.commit()
        summary["folded"] = len(to_fold)
    if classify and to_classify:
        async with AsyncSessionLocal() as db:
            # "relevant": in scope among the rows THIS run classified. "relevant_total": every in-scope
            # row the region now holds (it used to be reported as "relevant", which read as this run's
            # yield: "35 relevant of 30 fetched"). Tally on the client's DATA region (client_cls.region),
            # not the registry key — they differ for code-layer adapters (key "FR_CODE" writes "FR").
            summary["relevant"] = (
                await db.execute(
                    select(func.count()).select_from(Bill)
                    .where(Bill.id.in_(to_classify), Bill.ce_relevant.is_(True))
                )
            ).scalar_one()
            summary["relevant_total"] = (
                await db.execute(
                    select(func.count()).select_from(Bill)
                    .where(Bill.region == client_cls.region, Bill.ce_relevant.is_(True))
                )
            ).scalar_one()

    log.info("foreign_sync_done", **summary)
    return summary

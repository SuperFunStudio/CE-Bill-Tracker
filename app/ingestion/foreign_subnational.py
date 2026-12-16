"""State, province and emirate law from official portals (Wave 2 of the sub-national plan).

Each client is a seed list: the dives name the laws, and every seed points at the issuing
government's own copy. One fetch path serves every portal shape met so far:

  * "pdf"     - a PDF (most gazettes and consolidations).
  * "doc"     - a Word 97-2003 file (Mexico's federal compilation of state law serves these), read
                with word97_to_text, standard library only.
  * "html"    - an HTML page; "start" (and optionally "end") mark where the law's text runs, so site
                chrome stays out. "encoding" overrides a page that doesn't declare its charset.
  * "lexwork" - a Swiss LexWork collection (gesetzessammlung.bs.ch and others): its JSON API holds
                the whole consolidated text, version by version.
  * "gba"     - normas.gba.gob.ar (Buenos Aires Province): the norm page links its consolidated text
                ("Texto actualizado"), whose document id changes with each update, so it is followed
                at fetch time instead of pinned.

Seed rows: {"id", "en", "sub", "url", "kind", "date"?, "start"?, "end"?, "encoding"?, "page"?}.
`sub` is the ISO 3166-2 code with our country prefix (app/geo/jurisdictions.py SUBNATIONAL).

Adds its clients to foreign.FOREIGN_CLIENTS itself (foreign.py imports this module after its registry). Left out, for
the browser hand-off: dlp.dubai.gov.ae (refuses connections from here), Chaco Ley 3700 (no official
copy found), Hanoi Resolution 22/2025 (both city hosts refuse or 404) and the consolidated Brudalex
(ejustice CAPTCHA). The Canton of Bern and State of Mexico texts come from second official hosts.
See docs/SUBNATIONAL_CITY_EXPANSION_PLAN.md, Wave 2.
"""
from __future__ import annotations

import html as _html
import json
import re

import httpx
import structlog

from app.ingestion.foreign import (
    FOREIGN_CLIENTS,
    FaolexSeedClient,
    ForeignLaw,
    _SCRIPT_STYLE_RE,
    _iso_to_date,
    _pdf_to_text,
    _strip_tags,
)

log = structlog.get_logger()

_GBA_TEXT_LINK = {
    kind: re.compile(rf'href="(/documentos/[^"]+)"[^>]*title="Ver texto {kind}"', re.I)
    for kind in ("actualizado", "original")
}


def _find(text: str, marker: str, pos: int = 0) -> int:
    """Index of `marker` in `text` from `pos`, any run of whitespace matching any other (pages break
    lines inside titles), or -1."""
    m = re.compile(r"\s+".join(map(re.escape, marker.split()))).search(text, max(pos, 0))
    return m.start() if m else -1


def _cfb_streams(data: bytes, wanted: set[str]) -> dict[str, bytes]:
    """The named streams of an OLE compound file (the container of legacy .doc), read from the regular
    FAT. Streams under the mini-stream cutoff (4 KiB) are skipped: a Word body and its table stream are
    larger in any law worth storing."""
    import struct

    if data[:8] != b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1":
        return {}
    ssz = 1 << struct.unpack_from("<H", data, 0x1E)[0]
    n_fat, dir_start = struct.unpack_from("<I", data, 0x2C)[0], struct.unpack_from("<I", data, 0x30)[0]
    cutoff = struct.unpack_from("<I", data, 0x38)[0]
    difat_start, n_difat = struct.unpack_from("<I", data, 0x44)[0], struct.unpack_from("<I", data, 0x48)[0]

    def sector(i: int) -> bytes:
        return data[(i + 1) * ssz:(i + 2) * ssz]

    fat_secs = list(struct.unpack_from("<109I", data, 0x4C))
    nxt = difat_start
    for _ in range(n_difat):
        blk = sector(nxt)
        fat_secs += struct.unpack_from(f"<{ssz // 4 - 1}I", blk)
        nxt = struct.unpack_from("<I", blk, ssz - 4)[0]
    fat: list[int] = []
    for s in fat_secs[:n_fat]:
        fat += struct.unpack_from(f"<{ssz // 4}I", sector(s))

    def chain(start: int, size: int | None = None) -> bytes:
        out, s, seen = bytearray(), start, set()
        while s < 0xFFFFFFFA and s not in seen and s < len(fat):
            seen.add(s)
            out += sector(s)
            s = fat[s]
        return bytes(out if size is None else out[:size])

    found: dict[str, bytes] = {}
    dirs = chain(dir_start)
    for off in range(0, len(dirs) - 127, 128):
        name_len = struct.unpack_from("<H", dirs, off + 0x40)[0]
        name = dirs[off:off + max(name_len - 2, 0)].decode("utf-16le", "ignore")
        if name in wanted and dirs[off + 0x42] == 2:
            start, size = struct.unpack_from("<I", dirs, off + 0x74)[0], struct.unpack_from("<I", dirs, off + 0x78)[0]
            if size >= cutoff:
                found[name] = chain(start, size)
    return found


def word97_to_text(data: bytes) -> str:
    """Plain text of a Word 97-2003 .doc, read through its piece table (the CLX in the table stream).
    Field instructions (HYPERLINK "...") are dropped and their displayed results kept."""
    import struct

    st = _cfb_streams(data, {"WordDocument", "0Table", "1Table"})
    wd = st.get("WordDocument")
    if not wd or len(wd) < 0x1AA:
        return ""
    table = st.get("1Table" if struct.unpack_from("<H", wd, 0x0A)[0] & 0x0200 else "0Table")
    if not table:
        return ""
    fc_clx, lcb_clx = struct.unpack_from("<II", wd, 0x1A2)
    clx, i = table[fc_clx:fc_clx + lcb_clx], 0
    while i < len(clx) and clx[i] == 0x01:            # skip Prc (property modifiers)
        i += 3 + struct.unpack_from("<H", clx, i + 1)[0]
    if i >= len(clx) or clx[i] != 0x02:
        return ""
    lcb = struct.unpack_from("<I", clx, i + 1)[0]
    plc = clx[i + 5:i + 5 + lcb]
    n = (lcb - 4) // 12
    cps = struct.unpack_from(f"<{n + 1}I", plc, 0)
    parts: list[str] = []
    for k in range(n):
        fc = struct.unpack_from("<I", plc, 4 * (n + 1) + 8 * k + 2)[0]
        count = cps[k + 1] - cps[k]
        if fc & 0x40000000:                            # compressed: 8-bit cp1252
            start = (fc & 0x3FFFFFFF) // 2
            parts.append(wd[start:start + count].decode("cp1252", "replace"))
        else:
            parts.append(wd[fc:fc + 2 * count].decode("utf-16le", "replace"))
    text = "".join(parts)
    text = re.sub(r"\x13[^\x13\x14\x15]*\x14", "", text)   # field instruction, keep its result
    text = re.sub(r"\x13[^\x13\x14\x15]*\x15", "", text)   # field with no result
    text = text.replace("\r", "\n").replace("\x07", "\t")
    return re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", "", text)


def lexwork_text(doc: dict) -> tuple[str, str, str | None]:
    """(title, plain text, decision date) from a LexWork texts_of_law/<nr>/show_as_json body."""
    tol = doc.get("text_of_law") or {}
    content = ((tol.get("selected_version") or {}).get("json_content") or {}).get("document") or {}
    parts: list[str] = []

    def walk(node):
        if isinstance(node, dict):
            for key in ("html_content", "html_content_post"):
                val = node.get(key)
                if isinstance(val, dict):
                    val = next(iter(val.values()), "")
                if val:
                    parts.append(val)
            for child in node.get("children") or []:
                walk(child)

    walk(content.get("content") or {})
    text = _strip_tags("\n".join(parts))
    return tol.get("title") or "", text, tol.get("date_of_decision")


class StateSeedClient(FaolexSeedClient):
    """Seed client for a sub-national government portal. Inherits discover() and the intermediate-
    certificate repair (_get_repairing_chain) from the FAOLEX client; fetch() reads every seed kind."""

    source = "gov"
    min_chars = 200

    def _seed(self, source_id: str) -> dict:
        return next((s for s in self.seeds if s["id"] == source_id), {})

    async def _get(self, url: str, encoding: str | None = None) -> httpx.Response | None:
        try:
            resp = await self._get_repairing_chain(url)
            resp.raise_for_status()
        except httpx.HTTPError as e:
            log.warning("state_fetch_failed", region=self.region, url=url, error=str(e))
            return None
        if encoding:
            resp.encoding = encoding
        return resp

    def _pdf_or_none(self, resp: httpx.Response, source_id: str) -> str | None:
        if b"%PDF" not in resp.content[:1024]:
            log.warning("state_not_pdf", region=self.region, id=source_id,
                        ctype=resp.headers.get("content-type", ""))
            return None
        return _pdf_to_text(resp.content)

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        seed = self._seed(source_id)
        if not seed:
            return None
        url, kind = seed["url"], seed.get("kind", "pdf")
        title, date = english_label, seed.get("date")
        resp = await self._get(url, seed.get("encoding"))
        if resp is None:
            return None

        if kind == "pdf":
            raw = self._pdf_or_none(resp, source_id)
        elif kind == "doc":
            raw = word97_to_text(resp.content)
        elif kind == "html":
            text = _html.unescape(_strip_tags(_SCRIPT_STYLE_RE.sub(" ", resp.text)))
            start = _find(text, seed["start"]) if seed.get("start") else 0
            end = _find(text, seed["end"], start + 1) if seed.get("end") else len(text)
            if start < 0 or end <= start:
                log.warning("state_html_markers_missing", region=self.region, id=source_id, url=url)
                return None
            raw = text[start:end]
        elif kind == "lexwork":
            try:
                ltitle, raw, decided = lexwork_text(resp.json())
            except (ValueError, json.JSONDecodeError):
                log.warning("state_lexwork_bad_json", region=self.region, id=source_id)
                return None
            date = date or decided
            title = title or ltitle
        elif kind == "gba":
            # The consolidated text first; the original is often a scan with no text layer.
            m = _GBA_TEXT_LINK["actualizado"].search(resp.text) or _GBA_TEXT_LINK["original"].search(resp.text)
            if not m:
                log.warning("state_gba_no_text_link", region=self.region, id=source_id)
                return None
            doc = await self._get(str(httpx.URL(url).join(m.group(1))))
            if doc is None:
                return None
            raw = (self._pdf_or_none(doc, source_id) if m.group(1).lower().endswith(".pdf")
                   else _strip_tags(_SCRIPT_STYLE_RE.sub(" ", doc.text)))
        else:
            log.warning("state_unknown_kind", region=self.region, id=source_id, kind=kind)
            return None

        full_text = _html.unescape(raw or "").replace("\x00", "").strip()
        if len(full_text) < self.min_chars:
            log.warning("state_thin_text", region=self.region, id=source_id, chars=len(full_text))
            return None
        return ForeignLaw(
            source_id=source_id, region=self.region, source=self.source,
            title=title or source_id, full_text=full_text,
            source_url=seed.get("page") or url, english_label=english_label,
            status_date=_iso_to_date(date), subnational=seed.get("sub"),
        )


# --------------------------------------------------------------------------------------------------
# South Australia - legislation.sa.gov.au. Each law has a stable "current" PDF path. The 2020 Act and
# 2021 Regulations are the single-use plastics bans; the Environment Protection Regulations 2023 hold
# the container deposit scheme; the two EPPs set the landfill bans and the used-packaging duty.
# --------------------------------------------------------------------------------------------------

_SA = "https://www.legislation.sa.gov.au/_legislation-documents/lz/c"
AU_SA_SEED: list[dict] = [
    {"id": "a/2020.27", "sub": "AU-SA", "kind": "pdf", "date": "2020-09-17",
     "url": f"{_SA}/a/single-use-and-other-plastic-products-waste-avoidance-act-2020/current/2020.27.auth.pdf",
     "en": "Single-use and Other Plastic Products (Waste Avoidance) Act 2020 (SA)"},
    {"id": "r/2021.19", "sub": "AU-SA", "kind": "pdf",
     "url": f"{_SA}/r/single-use-and-other-plastic-products-waste-avoidance-regulations-2021/current/2021.19.auth.pdf",
     "en": "Single-use and Other Plastic Products (Waste Avoidance) Regulations 2021 (SA)"},
    {"id": "r/2023.109", "sub": "AU-SA", "kind": "pdf", "date": "2023-11-09",
     "url": f"{_SA}/r/environment-protection-regulations-2023/current/2023.109.auth.pdf",
     "en": "Environment Protection Regulations 2023 (SA), incl. the container deposit scheme"},
    {"id": "pol/w2r-2010", "sub": "AU-SA", "kind": "pdf",
     "url": f"{_SA}/pol/environment-protection-waste-to-resources-policy-2010/current/2010.-.un.pdf",
     "en": "Environment Protection (Waste to Resources) Policy 2010 (SA)"},
    {"id": "pol/upm-2012", "sub": "AU-SA", "kind": "pdf",
     "url": f"{_SA}/pol/environment-protection-used-packaging-materials-policy-2012/current/2012.-.un.pdf",
     "en": "Environment Protection (Used Packaging Materials) Policy 2012 (SA)"},
]


class AustraliaSaClient(StateSeedClient):
    region = "AU"
    source = "sa"
    subnational = "AU-SA"
    seeds = AU_SA_SEED


# --------------------------------------------------------------------------------------------------
# Saskatchewan - publications.saskatchewan.ca (the Queen's Printer). Regulations come as Gazette Part
# II PDFs through a product/format download API; the host omits its intermediate certificate, which
# _get_repairing_chain completes. Both are stewardship (EPR) programmes under the EMPA 2010.
# --------------------------------------------------------------------------------------------------

_SK = "https://publications.saskatchewan.ca/api/v1/products/{p}/formats/{f}/download"
CA_SK_SEED: list[dict] = [
    {"id": "E-10.22 Reg 9", "sub": "CA-SK", "kind": "pdf", "date": "2023-04-06",
     "url": _SK.format(p=120606, f=139460),
     "en": "The Household Packaging and Paper Stewardship Program Regulations, 2023 (Saskatchewan)"},
    {"id": "E-10.22 Reg 10", "sub": "CA-SK", "kind": "pdf", "date": "2025-09-04",
     "url": _SK.format(p=127046, f=149688),
     "en": "The Electronic Equipment Stewardship Program Regulations (Saskatchewan)"},
]


class CanadaSaskatchewanClient(StateSeedClient):
    region = "CA"
    source = "sk"
    subnational = "CA-SK"
    seeds = CA_SK_SEED


# --------------------------------------------------------------------------------------------------
# New Brunswick - laws.gnb.ca. Server-rendered HTML per regulation. The Designated Materials
# Regulation (2024-37) carries the packaging and paper EPR, electronics and the other streams.
# --------------------------------------------------------------------------------------------------

CA_NB_SEED: list[dict] = [
    {"id": "cr/2024-37", "sub": "CA-NB", "kind": "html", "date": "2024-07-04",
     "start": "NEW BRUNSWICK REGULATION 2024-37", "end": "Copy Select this element",
     "url": "https://laws.gnb.ca/en/document/cr/2024-37",
     "en": "Designated Materials Regulation, N.B. Reg. 2024-37 (Clean Environment Act)"},
]


class CanadaNewBrunswickClient(StateSeedClient):
    region = "CA"
    source = "nb"
    subnational = "CA-NB"
    seeds = CA_NB_SEED


# --------------------------------------------------------------------------------------------------
# Mexican states. Each state publishes on its own site: the Mexico City consolidation comes from PAOT
# (the city's environmental attorney office), Colima's decree from its Congress, Chiapas's from the
# state environment secretariat (the Periódico Oficial issue that carries Decreto 204 and 205).
# --------------------------------------------------------------------------------------------------

MX_STATES_SEED: list[dict] = [
    {"id": "cmx-lrs", "sub": "MX-CMX", "kind": "pdf", "date": "2003-04-22",
     "url": ("https://paot.org.mx/centro/leyes/df/pdf/2026/"
             "LEY%20DE%20RESIDUOS%20SOLIDOS%20DE%20LA%20CIUDAD%20DE%20MEXICO%2024_12_2025.pdf"),
     "en": "Ley de Residuos Sólidos de la Ciudad de México (consolidated to 24 Dec 2025)"},
    {"id": "col-decreto-114-2019", "sub": "MX-COL", "kind": "pdf", "date": "2019-09-14",
     "url": "https://congresocol.gob.mx/web/Sistema/uploads/Decretos/DECRETO%20114_59.pdf",
     "en": "Colima Decreto 114 (2019) reforming the Ley de Residuos Sólidos: single-use plastics ban"},
    {"id": "chp-decreto-204-2019", "sub": "MX-CHP", "kind": "pdf", "date": "2019-06-19",
     "url": ("https://www.semahn.chiapas.gob.mx/portal/descargas/residuos_solidos/"
             "reformaleyambientaldecreto204.pdf"),
     "en": "Chiapas Decreto 204 (2019), Ley de Residuos Sólidos: single-use plastics and bag ban"},
    # legislacion.edomex.gob.mx refuses connections from here; the Interior Ministry's Orden Jurídico
    # Nacional compilation holds the consolidated code (last reform 31 Oct 2025) as a Word file.
    {"id": "mex-codigo-biodiversidad", "sub": "MX-MEX", "kind": "doc", "date": "2006-05-03",
     "url": ("http://compilacion.ordenjuridico.gob.mx/obtenerdoc.php?path=/Documentos/ESTADO/"
             "ESTADO%20DE%20MEXICO/o535137.doc&nombreclave=o535137.doc"),
     "page": "http://compilacion.ordenjuridico.gob.mx/fichaOrdenamiento2.php?idArchivo=35137&ambito=estatal",
     "en": "Código para la Biodiversidad del Estado de México, incl. art. 4.45 single-use plastics ban"},
]


class MexicoStatesClient(StateSeedClient):
    region = "MX"
    source = "estatal"
    seeds = MX_STATES_SEED


# --------------------------------------------------------------------------------------------------
# Argentine provinces. No national AR client yet: the dives cite provincial law far more than national.
# Buenos Aires Province via normas.gba.gob.ar (consolidated text followed from the norm page); the
# Autonomous City of Buenos Aires (ISO AR-C, a province-level unit) via its Digesto Jurídico.
# --------------------------------------------------------------------------------------------------

AR_PROVINCES_SEED: list[dict] = [
    {"id": "b-ley-13868", "sub": "AR-B", "kind": "gba", "date": "2008-10-14",
     "url": "https://normas.gba.gob.ar/ar-b/ley/2008/13868/2999",
     "en": "Buenos Aires Province Ley 13.868: ban on polyethylene shopping bags"},
    {"id": "b-ley-14321", "sub": "AR-B", "kind": "gba", "date": "2011-12-15",
     "url": "https://normas.gba.gob.ar/ar-b/ley/2011/14321/11491",
     "en": "Buenos Aires Province Ley 14.321: sustainable management of WEEE (RAEE)"},
    {"id": "c-ley-3147", "sub": "AR-C", "kind": "pdf", "date": "2009-10-07",
     "url": ("https://digesto.buenosaires.gob.ar/documento/download/"
             "Ley%20Ciudad-3147__848005b608245f83df6a59348f8e566cec2b21e1.pdf"),
     "page": "https://boletinoficial.buenosaires.gob.ar/normativaba/norma/133480",
     "en": "Buenos Aires City Ley 3.147: biodegradable bags and phase-out of non-biodegradable bags"},
]


class ArgentinaProvincesClient(StateSeedClient):
    region = "AR"
    source = "provincial"
    seeds = AR_PROVINCES_SEED


# --------------------------------------------------------------------------------------------------
# Swiss cantons. Basel-Stadt runs LexWork (JSON API, consolidated); Geneva publishes static HTML on
# silgeneve.ch in Latin-1 with no declared charset.
# --------------------------------------------------------------------------------------------------

CH_CANTONS_SEED: list[dict] = [
    {"id": "bs-780.100", "sub": "CH-BS", "kind": "lexwork",
     "url": "https://www.gesetzessammlung.bs.ch/api/de/texts_of_law/780.100/show_as_json",
     "page": "https://www.gesetzessammlung.bs.ch/app/de/texts_of_law/780.100",
     "en": "Basel-Stadt Environmental Protection Act (USG BS, SG 780.100), incl. § 20a reusable tableware"},
    {"id": "ge-l-1-20", "sub": "CH-GE", "kind": "html", "encoding": "latin-1", "date": "1999-05-20",
     "start": "Loi sur la gestion des déchets (LGD) L 1 20",
     "url": "https://silgeneve.ch/legis/data/rsg_l1_20.htm",
     "en": "Geneva Waste Management Act (LGD, rsGE L 1 20), incl. art. 11A free plastic bag ban"},
    # belex.sites.be.ch refuses connections from here; the canton's LexWork host serves the
    # consolidated PDF (Stand 1 Mar 2023: Art. 17a is in, the 2026 threshold change is not).
    {"id": "be-935.111", "sub": "CH-BE", "kind": "pdf", "date": "1994-04-13",
     "url": "https://be.lexwork.naz.ch/de/dta/935.111.pdf",
     "page": "https://www.belex.sites.be.ch/app/de/texts_of_law/935.111",
     "en": "Canton of Bern Hospitality Ordinance (GGV, BSG 935.111), incl. Art. 17a reusable tableware and deposit"},
]


class SwissCantonsClient(StateSeedClient):
    region = "CH"
    source = "kantonal"
    seeds = CH_CANTONS_SEED


# --------------------------------------------------------------------------------------------------
# United Arab Emirates. National: Ministerial Resolution 380/2022 via FAOLEX. Emirates: Abu Dhabi's
# WEEE circular from the Environment Agency (EAD). Dubai's Legislation Portal refuses connections
# from here, so Executive Council Resolution 124/2023 waits for the browser hand-off.
# --------------------------------------------------------------------------------------------------

AE_SEED_LAWS: list[dict] = [
    {"id": "221657", "date": "2022-11-21",
     "en": "Ministerial Resolution No. 380 of 2022 on single-use products (UAE)"},
]


class UaeFaolexClient(FaolexSeedClient):
    region = "AE"
    prefix = "uae"
    seeds = AE_SEED_LAWS


AE_EMIRATES_SEED: list[dict] = [
    {"id": "az-circular-4-2022", "sub": "AE-AZ", "kind": "pdf", "date": "2022-03-22",
     "url": ("https://www.ead.gov.ae/-/media/Project/EAD/EAD/Documents/Waste-managements/3-Circulars/"
             "Recycling-of-Waste-Electronics-and-Electrical-Equipment-WEEE-in-the-Emirate-of-Abu-Dhabi.pdf"),
     "en": "Abu Dhabi Circular No. 4 of 2022 on recycling of waste electrical and electronic equipment"},
]


class UaeEmiratesClient(StateSeedClient):
    region = "AE"
    source = "emirate"
    seeds = AE_EMIRATES_SEED


# Registry keys, added to foreign.FOREIGN_CLIENTS at the end of this module.
WAVE2_CLIENTS = {
    "AU_SA": AustraliaSaClient,
    "CA_SK": CanadaSaskatchewanClient,
    "CA_NB": CanadaNewBrunswickClient,
    "MX_STATES": MexicoStatesClient,
    "AR_PROVINCES": ArgentinaProvincesClient,
    "CH_CANTONS": SwissCantonsClient,
    "AE": UaeFaolexClient,
    "AE_EMIRATES": UaeEmiratesClient,
}

FOREIGN_CLIENTS.update(WAVE2_CLIENTS)

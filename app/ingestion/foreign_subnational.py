"""State, province and emirate law from official portals (Wave 2 of the sub-national plan).

Each client is a seed list: the dives name the laws, and every seed points at the issuing
government's own copy. One fetch path serves every portal shape met so far:

  * "pdf"     - a PDF (most gazettes and consolidations).
  * "doc"     - a Word file, legacy .doc or .docx (Mexico's federal compilation of state law serves
                .doc), read with foreign.word_to_text.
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
from pathlib import Path

import httpx
import structlog

from app.ingestion.foreign import (
    FOREIGN_CLIENTS,
    ChinaFlkClient,
    FaolexSeedClient,
    ForeignLaw,
    _SCRIPT_STYLE_RE,
    _iso_to_date,
    _pdf_to_text,
    _strip_tags,
    word_to_text,
)

log = structlog.get_logger()

# Texts that only a browser could fetch (sites that block scripts) or that were transcribed from an
# official scan: stored as plain text, cited by their official URL. See seed kind "file".
TEXTS_DIR = Path(__file__).resolve().parents[2] / "data" / "subnational" / "texts"

_GBA_TEXT_LINK = {
    kind: re.compile(rf'href="(/documentos/[^"]+)"[^>]*title="Ver texto {kind}"', re.I)
    for kind in ("actualizado", "original")
}


def _find(text: str, marker: str, pos: int = 0) -> int:
    """Index of `marker` in `text` from `pos`, any run of whitespace matching any other (pages break
    lines inside titles), or -1."""
    m = re.compile(r"\s+".join(map(re.escape, marker.split()))).search(text, max(pos, 0))
    return m.start() if m else -1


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
        # In-code seeds, then this client's data-file seeds (data/foreign_seeds/<KEY>.json, KEY being its
        # registry key, e.g. MX_STATES), which carry the same fields: sub, kind, url, page, date.
        from app.ingestion.foreign import FOREIGN_CLIENTS, extra_seeds
        found = next((s for s in self.seeds if s["id"] == source_id), None)
        if found is None:
            keys = [k for k, cls in FOREIGN_CLIENTS.items() if cls is type(self)]
            found = next((s for k in keys for s in extra_seeds(k) if s["id"] == source_id), {})
        return found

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
        resp = None
        if kind != "file":
            resp = await self._get(url, seed.get("encoding"))
            if resp is None:
                return None

        if kind == "file":
            path = TEXTS_DIR / seed["file"]
            if not path.exists():
                log.warning("state_file_missing", region=self.region, id=source_id, file=seed["file"])
                return None
            raw = path.read_text(encoding="utf-8")
        elif kind == "pdf":
            raw = self._pdf_or_none(resp, source_id)
        elif kind == "doc":
            raw = word_to_text(resp.content)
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
# Provinces and territories with no portal adapter of their own (Nova Scotia, Prince Edward Island,
# Newfoundland and Labrador, Northwest Territories; Yukon to come): one seed client, each seed carrying its
# `sub`. Official consolidations where the province publishes one; the NWT regulation comes from FAOLEX.
# Yukon's Designated Materials Regulation (O.I.C. 2003/184) is not seeded: laws.yukon.ca answers 403
# to scripts and FAOLEX's copy (yu134406) extracts as font-garbled text.
# NL's Queen's Printer pages are windows-1252 with no charset header.
# --------------------------------------------------------------------------------------------------

CA_PROVINCES_SEED: list[dict] = [
    {"id": "sns-2019-c25", "sub": "CA-NS", "kind": "pdf",
     "url": "https://nslegislature.ca/sites/default/files/legc/statutes/plastic%20bags%20reduction.pdf",
     "en": "Plastic Bags Reduction Act, S.N.S. 2019, c. 25 (Nova Scotia)"},
    {"id": "ns-oic-2023-209", "sub": "CA-NS", "kind": "html",
     "start": "These regulations may be cited", "end": "Legislative History",
     "url": "https://novascotia.ca/just/regulations/regs/envpppextproducer.htm",
     "en": "Extended Producer Responsibility for Packaging, Paper Products and Packaging-Like Products "
           "Regulations, O.I.C. 2023-209 (Nova Scotia)"},
    {"id": "rspei-c-p-9.2", "sub": "CA-PE", "kind": "pdf",
     "url": "https://www.princeedwardisland.ca/sites/default/files/legislation/p-09-2-plastic_bag_reduction_act.pdf",
     "en": "Plastic Bag Reduction Act, R.S.P.E.I. 1988, c. P-9.2 (Prince Edward Island)"},
    {"id": "nlr-1-20", "sub": "CA-NL", "kind": "html", "encoding": "windows-1252", "date": "2020-01-16",
     "start": "NEWFOUNDLAND AND LABRADOR REGULATION 1/20",
     "url": "https://www.assembly.nl.ca/Legislation/sr/regulations/rc200001.htm",
     "en": "Plastic Retail Bag Regulations, NLR 1/20 (Newfoundland and Labrador)"},
    {"id": "nwt-r-071-2015", "sub": "CA-NT", "kind": "pdf",
     "url": "https://faolex.fao.org/docs/pdf/nwt154481.pdf",
     "en": "Electronics Recycling Regulations, R-071-2015 (Northwest Territories)"},
]


class CanadaProvincesClient(StateSeedClient):
    region = "CA"
    source = "province"
    seeds = CA_PROVINCES_SEED


# Victoria (Australia) - legislation.vic.gov.au authorised-version PDFs, seeded from the data file
# data/foreign_seeds/AU_VIC.json (each seed: id, en, sub "AU-VIC", kind, url).
class AustraliaVicClient(StateSeedClient):
    region = "AU"
    source = "vic"
    subnational = "AU-VIC"
    seeds: list[dict] = []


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
    {"id": "bs-780.100", "sub": "CH-BS", "kind": "lexwork", "aka": ["Umweltschutzgesetz Basel-Stadt"],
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
    "CA_PROVINCES": CanadaProvincesClient,
    "AU_VIC": AustraliaVicClient,
    "MX_STATES": MexicoStatesClient,
    "AR_PROVINCES": ArgentinaProvincesClient,
    "CH_CANTONS": SwissCantonsClient,
    "AE": UaeFaolexClient,
    "AE_EMIRATES": UaeEmiratesClient,
}


# ==================================================================================================
# Wave 3: city by-laws, one client per country, same fetch path. Seeds carry the city code in "sub"
# ("CA-ON-TORONTO"); the tree makes it a city node under its state.
# ==================================================================================================

CA_CITIES_SEED: list[dict] = [
    {"id": "toronto-ch702", "sub": "CA-ON-TORONTO", "kind": "pdf",
     "url": "https://www.toronto.ca/legdocs/municode/toronto-code-702.pdf",
     "en": "Toronto Municipal Code Chapter 702, Single-Use and Takeaway Items (By-law 68-2024, as amended by 490-2024)"},
    {"id": "victoria-bylaw-23-013", "sub": "CA-BC-VICTORIA", "kind": "pdf", "date": "2024-09-05",
     "url": "https://www.victoria.ca/media/3578",
     "en": "Victoria (BC) Single-Use Items Reduction Bylaw No. 23-013"},
]

DE_CITIES_SEED: list[dict] = [
    {"id": "tuebingen-verpackungssteuer", "sub": "DE-BW-TUEBINGEN", "kind": "pdf", "date": "2020-01-30",
     "url": "https://www.tuebingen.de/verwaltung/formular/591.pdf",
     "en": "Tübingen packaging tax bylaw (Verpackungssteuersatzung) of 30 Jan 2020 as of 27 Jul 2020; "
           "§ 4(2) and § 8 void since the city's notice of 7 Sep 2023"},
    {"id": "konstanz-verpackungssteuer", "sub": "DE-BW-KONSTANZ", "kind": "pdf", "date": "2024-05-16",
     "url": ("https://konstanz.de/site/Konstanz/get/params_E1623710963_Dattachment/618852/"
             "Satzung%20%C3%BCber%20die%20Erhebung%20der%20Verpackungssteuer.pdf"),
     "en": "Konstanz packaging tax bylaw (Verpackungssteuersatzung), adopted 16 May 2024, in force 1 Jan 2025"},
    {"id": "freiburg-verpackungssteuer", "sub": "DE-BW-FREIBURG", "kind": "pdf", "date": "2025-05-06",
     "url": "https://www.freiburg.de/servicebw/Verpackungssteuersatzung.pdf",
     "en": "Freiburg im Breisgau packaging tax bylaw (Verpackungssteuersatzung) of 6 May 2025"},
    {"id": "potsdam-verpackungssteuer", "sub": "DE-BB-POTSDAM", "kind": "pdf", "date": "2026-04-22",
     "url": ("https://www.potsdam.de/system/files/document/"
             "Lesefassung%20Verpackungssteuersatzung%20-%20%C3%84nderung%201%20%28K000186890%29_0.PDF"),
     "en": "Potsdam packaging tax bylaw (Verpackungssteuersatzung) of 22 Apr 2026, consolidated with the 1st amendment"},
    # Berlin is a city-state (ISO DE-BE), so its rules sit in the state tier.
    {"id": "berlin-av-mehrweg", "sub": "DE-BE", "kind": "pdf", "date": "2025-12-18",
     "url": ("https://www.berlin.de/sen/uvk/_assets/umwelt/kreislaufwirtschaft/service/privathaushalte/"
             "mehrwegangebot/260508_av-mehrweg_amtsblatt.pdf"),
     "en": "Berlin implementing rule (Ausführungsvorschrift) to § 23 KrW-/AbfG Bln on reusable options for "
           "food and drink in the administration (Amtsblatt Nr. 19, 8 May 2026)"},
]

MX_CITIES_SEED: list[dict] = [
    {"id": "zapopan-gaceta-xxvii-6-2020", "sub": "MX-JAL-ZAPOPAN", "kind": "pdf", "date": "2020-01-23",
     "url": ("https://servicios.zapopan.gob.mx:8000/wwwportal/publicfiles/2020-02/"
             "Gaceta%20Vol.%20XXVII%20No.%206.pdf"),
     "en": "Zapopan: reform of the Reglamento de Protección al Medio Ambiente y Equilibrio Ecológico on "
           "single-use plastics and carry bags (Gaceta Municipal Vol. XXVII No. 6, 2020)"},
]

BR_CITIES_SEED: list[dict] = [
    {"id": "sp-lei-15374-2011", "sub": "BR-SP-SAOPAULO", "kind": "html", "date": "2011-05-18",
     "start": "Dispõe sobre", "end": "Este texto não substitui o original",
     "url": "https://legislacao.prefeitura.sp.gov.br/leis/lei-15374-de-18-de-maio-de-2011",
     "en": "São Paulo (city) Lei 15.374/2011: plastic bags at commercial establishments"},
    {"id": "sp-lei-17261-2020", "sub": "BR-SP-SAOPAULO", "kind": "html", "date": "2020-01-13",
     "start": "Dispõe sobre", "end": "Este texto não substitui o original",
     "url": "https://legislacao.prefeitura.sp.gov.br/leis/lei-17261-de-13-de-janeiro-de-2020",
     "en": "São Paulo (city) Lei 17.261/2020: single-use plastic cups, plates and cutlery ban"},
    # Sharing (in scope 2026-12-20). The city portal page (comp/?pId=19086) renders by script; CET-SP
    # hosts the printed text.
    {"id": "sp-decreto-57889-2017", "sub": "BR-SP-SAOPAULO", "kind": "pdf", "date": "2017-09-21",
     "url": "https://www.cetsp.com.br/media/760981/decreto-n-57-889-de-21-de-setembro-de-2017.pdf",
     "en": "São Paulo (city) Decreto 57.889/2017: shared bicycles on public roads (credentialed operators)"},
]


class CanadaCitiesClient(StateSeedClient):
    region = "CA"
    source = "city"
    seeds = CA_CITIES_SEED


class GermanyCitiesClient(StateSeedClient):
    region = "DE"
    source = "city"
    seeds = DE_CITIES_SEED


class MexicoCitiesClient(StateSeedClient):
    region = "MX"
    source = "city"
    seeds = MX_CITIES_SEED


class BrazilCitiesClient(StateSeedClient):
    region = "BR"
    source = "city"
    seeds = BR_CITIES_SEED


# Cities found by the circular-economy search (tmp/subnational/CITY_REVIEW.md), each text confirmed.
# A city that ISO 3166-2 lists as a first-level subdivision (Lima PE-LMA, Tokyo JP-13, Oslo NO-03,
# Ljubljana SI-061, Beijing CN-BJ, Shanghai CN-SH) is coded as that subdivision, so it sits in the
# state tier, like Vienna (AT-9) and Berlin (DE-BE). Strategies and plans become "policy" rows.

CO_CITIES_SEED: list[dict] = [
    {"id": "medellin-decreto-1720138728-2024", "sub": "CO-ANT-MEDELLIN", "kind": "pdf", "date": "2024-12-20",
     "url": "https://medellin.gov.co/es/wp-content/uploads/2024/12/decreto-0966-de-2024-version-final-firmado.pdf",
     "en": "Medellín Decreto 1720138728 de 2024 adopting the Circular Economy Public Policy (under Acuerdo 043 de 2021)"},
]

EC_CITIES_SEED: list[dict] = [
    {"id": "guayaquil-gaceta-91-2018", "sub": "EC-G-GUAYAQUIL", "kind": "pdf", "date": "2018-09-25",
     "url": ("https://www.guayaquil.gob.ec/wp-content/uploads/Documentos/Gacetas/Periodo%202014-2019/"
             "Gaceta%2091.pdf"),
     "en": "Guayaquil ordinance regulating the use of single-use plastic products (Gaceta Oficial No. 91, 2018)"},
]

PE_CITIES_SEED: list[dict] = [
    {"id": "lima-ordenanza-2362-2021", "sub": "PE-LMA", "kind": "html", "date": "2021-06-17",
     "start": "ORDENANZA N", "end": "Buscador El Peruano",
     "url": ("https://busquedas.elperuano.pe/normaslegales/ordenanza-que-promueve-la-disminucion-progresiva-"
             "del-plastic-ordenanza-no-2362-2021-1964775-2/"),
     "en": "Lima Ordenanza 2362-2021 on the progressive reduction of single-use plastic and disposable containers"},
    {"id": "lima-ordenanza-2367-2021", "sub": "PE-LMA", "kind": "html", "date": "2021-07-16",
     "start": "ORDENANZA N", "end": "Buscador El Peruano",
     "url": "https://busquedas.elperuano.pe/dispositivo/NL/1975306-1",
     "en": "Lima Ordenanza 2367-2021 incorporating circular economy principles into local management"},
]

JP_CITIES_SEED: list[dict] = [
    {"id": "kyoto-haikibutsu-jorei-kaisei", "sub": "JP-26-KYOTO", "kind": "pdf",
     "url": "https://www.city.kyoto.lg.jp/kankyo/cmsfiles/contents/0000180/180454/joubun.pdf",
     "en": "Kyoto City ordinance amending the Ordinance on Waste Reduction and Proper Treatment (amended articles)"},
    {"id": "tokyo-plastic-reduction-programme", "sub": "JP-13", "kind": "pdf", "date": "2019-12-01",
     "url": ("https://www.kankyo.metro.tokyo.lg.jp/documents/d/kankyo/"
             "zeroemission_tokyo-strategy-files-plastic_strategy"),
     "en": "Tokyo Metropolitan Government Plastic Reduction Programme"},
]

ES_CITIES_SEED: list[dict] = [
    {"id": "madrid-ordenanza-12-2022", "sub": "ES-MD-MADRID", "kind": "pdf", "date": "2022-12-20",
     "url": "https://www.bocm.es/boletin/CM_Orden_BOCM/2022/12/31/BOCM-20221231-3.PDF",
     "en": "Madrid Ordenanza 12/2022 on public space cleaning, waste management and the circular economy"},
]

FR_CITIES_SEED: list[dict] = [
    {"id": "paris-plpdma-2024-2030", "sub": "FR-IDF-PARIS", "kind": "pdf", "date": "2024-12-01",
     "url": "https://cdn.paris.fr/paris/2024/12/19/plpdma-paris-2024-2030-vvYy.pdf",
     "en": "Paris Local Household Waste Prevention Programme (PLPDMA) 2024-2030"},
]

AU_CITIES_SEED: list[dict] = [
    {"id": "sydney-waste-strategy-2017", "sub": "AU-NSW-SYDNEY", "kind": "pdf", "date": "2017-10-16",
     "url": ("https://meetings.cityofsydney.nsw.gov.au/Data/Environment%20Committee/201710161401/Agenda/"
             "171016_EC_ITEM02.pdf"),
     "en": "City of Sydney Waste Strategy and Action Plan 2017-2030 (Environment Committee adoption report)"},
]

NO_CITIES_SEED: list[dict] = [
    {"id": "oslo-temaplan-sirkulaer-okonomi", "sub": "NO-03", "kind": "pdf",
     "url": ("https://einnsyn-fillager-api.api.oslo.kommune.no/fil?virksomhet=976819837&filnavn="
             "30dba9abc9ea427bbc768cc7ac312717_bed93c8c029be62e0f73e90a668ddaa2.pdf"),
     "en": "Oslo Thematic Plan for the Circular Economy (Temaplan for sirkulær økonomi)"},
]

SI_CITIES_SEED: list[dict] = [
    {"id": "ljubljana-strategija-krozno-gospodarstvo", "sub": "SI-061", "kind": "pdf",
     "url": "https://www.ljubljana.si/assets/Uploads/Strategija-kroznega-gospodarstva.pdf",
     "en": "Ljubljana Circular Economy Strategy (Strategija krožnega gospodarstva)"},
]


def _city_client(name: str, region: str, seeds: list[dict]) -> type[StateSeedClient]:
    return type(name, (StateSeedClient,), {"region": region, "source": "city", "seeds": seeds})


ColombiaCitiesClient = _city_client("ColombiaCitiesClient", "CO", CO_CITIES_SEED)
EcuadorCitiesClient = _city_client("EcuadorCitiesClient", "EC", EC_CITIES_SEED)
PeruCitiesClient = _city_client("PeruCitiesClient", "PE", PE_CITIES_SEED)
JapanCitiesClient = _city_client("JapanCitiesClient", "JP", JP_CITIES_SEED)
SpainCitiesClient = _city_client("SpainCitiesClient", "ES", ES_CITIES_SEED)
FranceCitiesClient = _city_client("FranceCitiesClient", "FR", FR_CITIES_SEED)
AustraliaCitiesClient = _city_client("AustraliaCitiesClient", "AU", AU_CITIES_SEED)
NorwayCitiesClient = _city_client("NorwayCitiesClient", "NO", NO_CITIES_SEED)
SloveniaCitiesClient = _city_client("SloveniaCitiesClient", "SI", SI_CITIES_SEED)


# Beijing and Shanghai: their household-waste regulations are in the national database (flk), which
# the China client reads; this client fetches just these two and tags them with their municipality.
CN_CITIES_SEED: list[dict] = [
    {"bbbs": "2c90e5bb692e81550169b27b26176aeb", "sub": "CN-SH",
     "en": "Shanghai Municipal Household Waste Management Regulations (2019)"},
    {"bbbs": "ff80808177e75f88017857d1e40c7657", "sub": "CN-BJ",
     "en": "Beijing Municipal Household Waste Management Regulations (as amended 2020)"},
    {"bbbs": "ff80818188321ae10188461ba4112c5f", "sub": "CN-GD-SHENZHEN",
     "en": "Shenzhen Special Economic Zone Regulations on City Appearance and Environmental Sanitation (2023 revision)"},
]


class ChinaCitiesClient(ChinaFlkClient):
    async def discover(self) -> list[tuple[str, str]]:
        return [(s["bbbs"], s["en"]) for s in CN_CITIES_SEED]

    async def fetch(self, source_id: str, english_label: str = "") -> ForeignLaw | None:
        law = await super().fetch(source_id, english_label)
        if law is not None:
            law.subnational = next((s["sub"] for s in CN_CITIES_SEED if s["bbbs"] == source_id), None)
        return law


WAVE3_CITY_CLIENTS = {
    "CA_CITIES": CanadaCitiesClient,
    "DE_CITIES": GermanyCitiesClient,
    "MX_CITIES": MexicoCitiesClient,
    "BR_CITIES": BrazilCitiesClient,
    "CO_CITIES": ColombiaCitiesClient,
    "EC_CITIES": EcuadorCitiesClient,
    "PE_CITIES": PeruCitiesClient,
    "JP_CITIES": JapanCitiesClient,
    "ES_CITIES": SpainCitiesClient,
    "FR_CITIES": FranceCitiesClient,
    "AU_CITIES": AustraliaCitiesClient,
    "NO_CITIES": NorwayCitiesClient,
    "SI_CITIES": SloveniaCitiesClient,
    "CN_CITIES": ChinaCitiesClient,
}

# ==================================================================================================
# Browser hand-off (2026-12-16): texts the deep dives cite that scripts could not reach. Pages found in
# Claude in Chrome; where a script can fetch the official page it is a normal seed, otherwise the text
# a browser downloaded (or a transcription of the official scan) is stored under data/subnational/texts
# and cited by its official URL (kind "file").
# ==================================================================================================

_SINJ = "https://www.sinj.df.gov.br/sinj/Norma"
HANDOFF_STATE_SEEDS: dict[str, list[dict]] = {
    "VN": [
        {"id": "hanoi-nq-22-2025", "sub": "VN-HN", "kind": "file", "file": "hanoi-nq-22-2025.txt",
         "date": "2025-07-10",
         "url": ("https://vbpl.vn/van-ban/chi-tiet/nghi-quyet-so-22-2025-nq-hdnd-quy-dinh-bien-phap-giam-"
                 "phat-thai-nhua-tren-dia-ban-thanh-pho-ha-noi-thuc-hien-diem-d-khoan-2-dieu-28-luat-thu-do--179923"),
         "en": "Hanoi People's Council Resolution 22/2025/NQ-HĐND on measures to reduce plastic emissions"},
    ],
    "ID": [
        {"id": "bali-pergub-97-2018", "sub": "ID-BA", "kind": "file", "file": "bali-pergub-97-2018.txt",
         "url": "https://jdih.baliprov.go.id/dokumen-hukum/10221d1e-ba32-4bc1-8ad9-04a45b2948ee",
         "en": "Bali Governor Regulation (Pergub) 97/2018 on limiting single-use plastic waste"},
    ],
    "AU": [
        {"id": "nsw-poeo-waste-reg-2014", "sub": "AU-NSW", "kind": "file", "file": "nsw-poeo-waste-reg-2014.txt",
         "url": "https://legislation.nsw.gov.au/view/html/inforce/current/sl-2014-0666",
         "en": "Protection of the Environment Operations (Waste) Regulation 2014 (NSW), current version"},
        # Act 2026 No 52. The as-made Act page is not published yet; the text is the bill as passed by
        # both Houses, from the same site.
        {"id": "nsw-act-2026-052", "sub": "AU-NSW", "kind": "file", "file": "nsw-act-2026-052.txt",
         "url": "https://legislation.nsw.gov.au/view/pdf/bill/91d0fc68-8bc0-4833-8d33-9f1feaf98aa2",
         "en": ("Environmental Legislation Amendment (Plastic Reduction and Container Recycling) Act 2026 "
                "No 52 (NSW)")},
    ],
    "BR": [
        {"id": "df-lei-6322-2019", "sub": "BR-DF", "kind": "html", "date": "2019-07-10",
         "start": "LEI Nº 6", "end": "Este texto não substitui",
         "url": f"{_SINJ}/271fddce0c8541afbb212a432b10949b/Lei_6322_10_07_2019.html",
         "en": "Federal District Lei 6.322/2019 banning plastic bags (compiled text, as amended)"},
        {"id": "df-lei-6864-2021", "sub": "BR-DF", "kind": "html", "date": "2021-06-21",
         "start": "LEI Nº 6", "end": "Este texto não substitui",
         "url": f"{_SINJ}/a4313b0b9d6047c29dcc521ed26e233c/Lei_6864_21_06_2021.html",
         "en": "Federal District Lei 6.864/2021 amending Lei 6.322/2019 on plastic bags"},
    ],
    "PK": [
        {"id": "punjab-sup-regulations-2023", "sub": "PK-PB", "kind": "file",
         "file": "punjab-sup-regulations-2023.txt", "date": "2023-06-06",
         "url": "https://epd.punjab.gov.pk/system/files/Plastic%20Regulations-2023.pdf",
         "en": "Punjab Environmental Protection (Production and Consumption of Single-Use Plastic Products) "
               "Regulations 2023 (transcribed from the official gazette scan)"},
    ],
}

CA_CITIES_SEED.extend([
    {"id": "guelph-sui-bylaw-2024-20938", "sub": "CA-ON-GUELPH", "kind": "file",
     "file": "guelph-sui-bylaw-2024-20938.txt",
     "url": "https://guelph.ca/wp-content/uploads/SUI_By-law_Number_28202429_-_20938_28office_consolidated29_2025.pdf",
     "en": "Guelph Single-Use Items By-law (2024)-20938, office consolidation (amended by (2025)-21033)"},
    {"id": "ottawa-bylaw-2024-453", "sub": "CA-ON-OTTAWA", "kind": "html",
     "start": "Amendments This is a consolidation", "end": "Contact us Online",
     "url": ("https://ottawa.ca/en/living-ottawa/laws-licences-and-permits/laws/laws-z/"
             "solid-waste-services-law-no-2024-453"),
     "en": "Ottawa Solid Waste Services By-law No. 2024-453 (consolidated)"},
    {"id": "edmonton-charter-bylaw-20117", "sub": "CA-AB-EDMONTON", "kind": "pdf", "date": "2022-10-04",
     "url": "https://webdocs.edmonton.ca/bylaws/20117-Singleuse-Item-Reduction-Bylaw-C-20231220.pdf",
     "en": "Edmonton Charter Bylaw 20117, Single-use Item Reduction Bylaw (consolidated 20 Dec 2023)"},
    {"id": "tofino-sui-bylaw-1277", "sub": "CA-BC-TOFINO", "kind": "pdf",
     "url": ("https://tofino.civicweb.net/filepro/document/94683/Single%20Use%20Item%20Regulation%20Bylaw%20No."
             "%201277%2C%202020%20(Consolidated%20Version).pdf"),
     "en": "Tofino Single-Use Item Regulation Bylaw No. 1277, 2020 (consolidated; water-bottle ban from 22 Apr 2026)"},
])
AU_CITIES_SEED.append(
    {"id": "hobart-single-use-plastics-bylaw", "sub": "AU-TAS-HOBART", "kind": "file",
     "file": "hobart-single-use-plastics-bylaw.txt", "date": "2020-04-08",
     "url": "https://www.hobartcity.com.au/Business/Food-businesses/Single-Use-Plastics-By-Law-Information",
     "en": "Hobart City Council Single-Use Plastics By-law No. 1 of 2020 (in force 1 Jul 2021)"})
AU_CITIES_SEED.append(
    {"id": "melbourne-wrrs-2030", "sub": "AU-VIC-MELBOURNE", "kind": "file", "file": "melbourne-wrrs-2030.txt",
     "url": "https://www.melbourne.vic.gov.au/waste-and-resource-recovery-strategy-2030",
     "en": "City of Melbourne Waste and Resource Recovery Strategy 2030"})
BR_CITIES_SEED.append(
    {"id": "bh-lei-9529-2008", "sub": "BR-MG-BELOHORIZ", "kind": "file", "file": "bh-lei-9529-2008.txt",
     "date": "2008-02-27",
     "url": "https://www.cmbh.mg.gov.br/atividade-legislativa/pesquisar-legislacao/lei/9529/2008",
     "en": "Belo Horizonte Lei 9.529/2008 replacing plastic bags with ecological bags (current text)"})
ES_CITIES_SEED.append(
    {"id": "barcelona-pla-residu-zero-2021-2027", "sub": "ES-CT-BARCELONA", "kind": "file",
     "file": "barcelona-pla-residu-zero-2021-2027.txt",
     "url": "https://bcnroc.ajuntament.barcelona.cat/items/b1699557-394a-4e2f-86d2-22919ee5660d",
     "en": "Barcelona Zero Waste Plan 2021-2027 (Pla Residu Zero): executive summary and measures"})
JP_CITIES_SEED.append(
    {"id": "kamikatsu-zero-waste-fund-jorei", "sub": "JP-36-KAMIKATSU", "kind": "html", "date": "2004-12-24",
     "start": "○上勝町", "end": "条項目次",
     "url": "https://www.kamikatsu.jp/reiki/reiki_honbun/o007RG00000360.html",
     "en": "Kamikatsu Zero Waste Promotion Fund Ordinance (Ordinance No. 17 of 2004, as amended)"})
AR_PROVINCES_SEED.append(
    {"id": "c-ley-1854", "sub": "AR-C", "kind": "html",
     "start": "sanciona con fuerza de Ley", "end": "Relaciones Tipo de relación",
     "url": "https://boletinoficial.buenosaires.gob.ar/normativaba/norma/81508",
     "en": "Buenos Aires City Ley 1.854: integrated urban solid waste management (Basura Cero)"})

HANDOFF_CITY_SEEDS: dict[str, list[dict]] = {
    "BE": [
        {"id": "gent-klimaatplan-2020-2025", "sub": "BE-VLG-GENT", "kind": "file",
         "file": "gent-klimaatplan-2020-2025.txt",
         "url": "https://stad.gent/sites/default/files/media/documents/Klimaatplan%20Gent%202020-2025.pdf",
         "en": "Ghent Climate Plan 2020-2025 (circular economy theme)"},
    ],
    # Prague is a city-region (ISO CZ-10), so it sits in the state tier like Vienna.
    "CZ": [
        {"id": "praha-akcni-plan-2023-2025", "sub": "CZ-10", "kind": "file", "file": "praha-akcni-plan-2023-2025.txt",
         "url": "https://praha.eu/documents/d/klima/akcni-plan-2023-2025-strategie-cirkularni-praha-2030",
         "en": "Prague Action Plan 2023-2025 for the Circular Prague 2030 strategy"},
        {"id": "praha-circular-prague-2030", "sub": "CZ-10", "kind": "file", "file": "praha-circular-prague-2030.txt",
         "url": "https://praha.eu/documents/d/climate/circular-prague-2030-eng",
         "en": "Prague Strategy for Transition to a Circular Economy (Circular Prague 2030)"},
    ],
    "DK": [
        {"id": "copenhagen-ressource-affaldsstrategi-2030", "sub": "DK-84-COPENHAGEN", "kind": "pdf",
         "url": ("https://www.kk.dk/sites/default/files/agenda/00e7589f-bdae-42f3-bc2d-b345b13103e8/"
                 "ae0f7b23-6ca2-4be3-9f40-1f625db355b3-bilag-2.pdf"),
         "page": ("https://www.kk.dk/dagsordener-og-referater/Borgerrepr%C3%A6sentationen/"
                  "m%C3%B8de-07112024/referat/punkt-11"),
         "en": "Copenhagen Resource and Waste Strategy 2030 (Ressource- og Affaldsstrategi 2030)"},
    ],
    # Auckland Council governs the whole Auckland region (ISO NZ-AUK); the Wellington plan is regional.
    # Auckland's server answers the client's Accept header with 406, so its two texts are stored.
    "NZ": [
        {"id": "auckland-wmmp-2018", "sub": "NZ-AUK", "kind": "file", "file": "auckland-wmmp-2018.txt",
         "url": ("https://www.aucklandcouncil.govt.nz/content/dam/ac/docs/plans-projects-policies-reports-bylaws/"
                 "misc/auckland-waste-management-minimisation-plan.pdf"),
         "en": "Auckland Waste Management and Minimisation Plan 2018 (amended 2022)"},
        {"id": "auckland-wmm-bylaw-2019", "sub": "NZ-AUK", "kind": "file", "file": "auckland-wmm-bylaw-2019.txt",
         "url": "https://www.aucklandcouncil.govt.nz/content/dam/ac/docs/bylaws/waste-management-minimisation-bylaw-2019.pdf",
         "en": "Auckland Council Waste Management and Minimisation Bylaw 2019 (as at 18 Dec 2023)"},
        {"id": "wellington-region-wmmp-2023-2029", "sub": "NZ-WGN", "kind": "pdf",
         "url": ("https://wellington.govt.nz/-/media/your-council/plans-policies-and-bylaws/plans-and-policies/"
                 "a-to-z/wastemgmt/files/waste-plan-2023-2029.pdf"),
         "page": ("https://wellington.govt.nz/your-council/plans-policies-and-bylaws/policies/"
                  "waste-management-and-minimisation-plan"),
         "en": "Wellington Region Waste Management and Minimisation Plan 2023-2029"},
        {"id": "wellington-swmm-bylaw-2020", "sub": "NZ-WGN-WELLINGTN", "kind": "pdf", "date": "2021-01-25",
         "url": "https://wellington.govt.nz/-/media/your-council/plans-policies-and-bylaws/bylaws/files/solid-waste-bylaw.pdf",
         "page": "https://wellington.govt.nz/your-council/plans-policies-and-bylaws/bylaws/solid-waste-bylaw-2020",
         "en": "Wellington City Council Solid Waste Management and Minimisation Bylaw 2020 (in force 25 Jan 2021)"},
    ],
    # Taipei is a special municipality (ISO TW-TPE).
    "TW": [
        {"id": "taipei-waste-fee-ordinance", "sub": "TW-TPE", "kind": "html", "start": "第 1 條", "end": "本月造訪人次",
         "url": "https://laws.gov.taipei/Law/LawSearch/LawArticleContent/FL020222",
         "en": "Taipei City Self-Governance Ordinance on Collection of General Waste Removal and Treatment Fees "
               "(pay-per-bag)"},
    ],
    "SE": [
        {"id": "stockholm-avfallsplan-2025-2030", "sub": "SE-AB-STOCKHOLM", "kind": "pdf",
         "url": "https://www.stockholmvattenochavfall.se/globalassets/pdfer/riktlinjer/avfallsplan.pdf",
         "page": "https://start.stockholm/om-stockholms-stad/sa-arbetar-staden/avfall-och-atervinning/",
         "en": "Waste Plan for Stockholm 2025-2030 (Avfallsplan för Stockholm)"},
    ],
    "UK": [
        {"id": "glasgow-ce-route-map-2025-2030", "sub": "UK-SCT-GLASGOW", "kind": "file",
         "file": "glasgow-ce-route-map-2025-2030.txt",
         "url": ("https://www.glasgow.gov.uk/media/19043/Circular-Economy-Route-Map-for-Glasgow-2025-2030-Full-version/"
                 "pdf/Circular_Economy_Route_Map_for_Glasgow_2025-2030_1s3bkyknqvg3g.pdf"),
         "en": "Circular Economy Route Map for Glasgow 2025-2030"},
        {"id": "london-plan-2021", "sub": "UK-ENG-LONDON", "kind": "pdf", "date": "2021-03-02",
         "url": "https://www.london.gov.uk/sites/default/files/the_london_plan_2021.pdf",
         "en": "The London Plan 2021 (Policy SI 7: reducing waste and supporting the circular economy)"},
    ],
    "ID": [
        {"id": "surabaya-perwali-16-2022", "sub": "ID-JI-SURABAYA", "kind": "pdf", "date": "2022-03-09",
         "url": "https://jdih.surabaya.go.id/uploads/peraturan/4103_perwali_16-2022.pdf",
         "page": "https://jdih.surabaya.go.id/peraturan/4103",
         "en": "Surabaya Mayor Regulation (Perwali) 16/2022 on reducing plastic bag use"},
    ],
    "FI": [
        {"id": "helsinki-circular-economy-action-plan-2026", "sub": "FI-18-HELSINKI", "kind": "pdf",
         "url": "https://www.hel.fi/static/helsinki/julkaisut/Actionplan_for_Circular_Economy.pdf",
         "en": "The City of Helsinki's Action Plan for the Circular Economy (Urban Environment Division 2026:28)"},
    ],
    # Vienna is a city-state (ISO AT-9). The full strategy is published by the Magistrat through the city library.
    "AT": [
        {"id": "wien-zirkulaeres-wien-2025", "sub": "AT-9", "kind": "pdf", "date": "2025-10-22",
         "url": "https://digital.wienbibliothek.at/download/pdf/5764126.pdf",
         "page": "https://www.wien.gv.at/spezial/kreislaufwirtschaft-strategie/",
         "en": "Circular Vienna Strategy (Zirkuläres Wien: Eine runde Sache), adopted by the City Council 22 Oct 2025"},
    ],
    "NL": [
        {"id": "utrecht-visie-circulair-2050", "sub": "NL-UT-UTRECHT", "kind": "pdf", "date": "2024-02-29",
         "url": "https://utrecht.bestuurlijkeinformatie.nl/Document/View/af032b5f-3447-4032-83ca-ee6988da8111",
         "en": "Utrecht Circular 2050 vision (Visie Utrecht Circulair 2050), adopted by the council 29 Feb 2024"},
        {"id": "utrecht-beleidsnota-circulair-2030", "sub": "NL-UT-UTRECHT", "kind": "pdf", "date": "2024-12-12",
         "url": "https://utrecht.bestuurlijkeinformatie.nl/Document/View/bbccfad4-f9fe-4caf-a7e0-0ce493640287",
         "en": "Utrecht Circular 2030 policy note (Beleidsnota Utrecht Circulair 2030), adopted 12 Dec 2024"},
        {"id": "amsterdam-circulair-2020-2025", "sub": "NL-NH-AMSTERDAM", "kind": "pdf", "date": "2020-04-08",
         "url": "https://openresearch.amsterdam/image/2020/4/20/publieksversie_amsterdamcirculair2020_2025_lowres.pdf",
         "page": "https://openresearch.amsterdam/nl/page/54968/amsterdam-circulair-2020-2025-strategie",
         "en": "Amsterdam Circular 2020-2025 Strategy (public version)"},
        {"id": "amsterdam-uitvoeringsagenda-ce-2023-2026", "sub": "NL-NH-AMSTERDAM", "kind": "pdf",
         "url": "https://openresearch.amsterdam/image/2025/4/28/agenda_circulair_2023_2026.pdf",
         "page": "https://openresearch.amsterdam/nl/page/122158/uitvoeringsagenda-circulaire-economie-2023-2026",
         "en": "Amsterdam Circular Economy Implementation Agenda 2023-2026 (Uitvoeringsagenda)"},
    ],
    "PH": [
        {"id": "quezon-sp-2868-2019", "sub": "PH-00-QUEZONCITY", "kind": "file", "file": "quezon-sp-2868-2019.txt",
         "url": "https://quezoncity.gov.ph/wp-content/uploads/2020/11/SP-2868-S-2019.pdf",
         "en": "Quezon City Ordinance SP-2868, S-2019: total ban on plastic bag distribution and the Green Fund "
               "(transcribed from the official scan)"},
        {"id": "quezon-sp-2876-2019", "sub": "PH-00-QUEZONCITY", "kind": "file", "file": "quezon-sp-2876-2019.txt",
         "url": "https://quezoncity.gov.ph/wp-content/uploads/2020/11/SP-2876-S-2019.pdf",
         "en": "Quezon City Ordinance SP-2876, S-2019: no single-use plastics or disposables for dine-in in "
               "hotels and restaurants (transcribed from the official scan)"},
    ],
}

# ==================================================================================================
# City rebalancing (2026-12-18): city strategies and inner-loop rules (reuse, repair, deconstruction)
# from regions the city comparison under-covered. Texts were fetched from the official pages and stored
# (kind "file"); see tmp/city_dive/sourcing for the research. Registered as "<REGION>_REBALANCE".
# ==================================================================================================

REBALANCE_SEEDS: dict[str, list[dict]] = {
    "AT": [
        # The city page (17 Jul 2026): "Der aktuelle Fördertopf des Wiener Reparaturbons ist ausgeschöpft."
        # Kept as a trialed programme; the row is set to status 'expired' after ingest.
        {"id": "wien-reparaturbon", "sub": "AT-9", "kind": "file", "file": "wien-reparaturbon-2026.txt",
         "url": "https://www.wien.gv.at/umwelt/reparaturbon-start-2026",
         "en": "Vienna repair voucher (Wiener Reparaturbon): 50% of repair costs up to EUR 100"},
    ],
    "DE": [
        {"id": "berlin-reparaturbonus", "sub": "DE-BE", "kind": "file", "file": "berlin-reparaturbonus-2024.txt",
         "date": "2024-09-13",
         "url": "https://www.berlin.de/sen/uvk/presse/pressemitteilungen/2024/pressemitteilung.1483940.php",
         "en": "Berlin ReparaturBONUS: up to EUR 200 per household electrical appliance repair"},
        {"id": "osnabrueck-verpackungssteuer", "sub": "DE-NI-OSNABRUECK", "kind": "file",
         "file": "osnabrueck-verpackungssteuersatzung-2026.txt", "date": "2026-06-30",
         "url": "https://nachhaltig.osnabrueck.de/de/fragen-antworten/verpackungssteuer/",
         "en": "Osnabrück packaging tax bylaw (Verpackungssteuersatzung), in force 1 Nov 2027"},
        {"id": "stuttgart-kreislaufwirtschaftsstrategie", "sub": "DE-BW-STUTTGART", "kind": "file",
         "file": "stuttgart-kreislaufwirtschaftsstrategie-2025.txt", "date": "2025-07-16",
         "url": ("https://www.stuttgart.de/en/pressemitteilungen/2025/juli/startschuss-fuer-kreislaufwirtschaftsstrategie"
                 "-der-stadt-stuttgart-enormes-potenzial-fuer-wirtschaft-und-klimaschutz"),
         "en": "Stuttgart circular economy strategy (Kreislaufwirtschaftsstrategie), 25 measures"},
    ],
    "NL": [
        {"id": "nieuwegein-circulaire-stad-2025-2028", "sub": "NL-UT-NIEUWEGEIN", "kind": "file",
         "file": "nieuwegein-circulaire-stad-2025-2028.txt", "date": "2025-04-15",
         "url": "https://lokaleregelgeving.overheid.nl/CVDR738415/1",
         "en": "Nieuwegein environmental programme Circular City 2025-2028 (Omgevingsprogramma Circulaire Stad)"},
    ],
    "CA": [
        {"id": "toronto-circular-road-map-2026-2035", "sub": "CA-ON-TORONTO", "kind": "file",
         "file": "toronto-circular-road-map-2026-2035.txt", "date": "2025-11-13",
         "url": "https://www.toronto.ca/legdocs/mmis/2025/ie/bgrd/backgroundfile-259458.pdf",
         "page": ("https://www.toronto.ca/services-payments/recycling-organics-garbage/waste-management/"
                  "working-toward-a-circular-economy/strategy-for-a-circular-toronto/"),
         "en": "Circular Toronto: Circular Economy Road Map 2026-2035"},
        {"id": "victoria-bylaw-22-062", "sub": "CA-BC-VICTORIA", "kind": "file",
         "file": "victoria-bc-bylaw-22-062.txt", "date": "2022-06-23",
         "url": "https://www.victoria.ca/media/4141",
         "en": "Victoria (BC) Demolition Waste and Deconstruction Bylaw No. 22-062"},
        # bylaws.vancouver.ca answers scripts with 403; the consolidated PDF was saved through Chrome.
        {"id": "vancouver-green-demolition-bylaw-11023", "sub": "CA-BC-VANCOUVER", "kind": "file",
         "file": "vancouver-green-demolition-bylaw-11023.txt", "date": "2014-07-22",
         "url": "https://bylaws.vancouver.ca/11023c.pdf",
         "en": "Vancouver Green Demolition By-law No. 11023 (consolidated)"},
    ],
    "AU": [
        {"id": "sydney-circular-materials-strategy-2026-2035", "sub": "AU-NSW-SYDNEY", "kind": "file",
         "file": "sydney-circular-materials-strategy-2026-2035.txt",
         "url": ("https://meetings.cityofsydney.nsw.gov.au/documents/s103069/Attachment%20A%20-%20Waste%20Reduction"
                 "%20and%20Circular%20Materials%20Strategy%202026-2035.pdf"),
         "page": "https://www.cityofsydney.nsw.gov.au/strategies-action-plans/waste-reduction-circular-materials-strategy",
         "en": "City of Sydney Waste Reduction and Circular Materials Strategy 2026-2035"},
    ],
    "AR": [
        {"id": "veinticinco-de-mayo-ord-3552-2024", "sub": "AR-B-25DEMAYO", "kind": "file",
         "file": "veinticinco-de-mayo-ord-3552-2024.txt", "date": "2024-05-13",
         "url": "https://sibom.slyt.gba.gob.ar/bulletins/10751/contents/2062659",
         "en": "Veinticinco de Mayo (Buenos Aires) Ordinance 3552/2024: reusable or returnable cups at events and venues"},
    ],
    "CO": [
        {"id": "bogota-acuerdo-808-2021", "sub": "CO-DC", "kind": "file", "file": "bogota-acuerdo-808-2021.txt",
         "date": "2021-02-26", "url": "https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=107948",
         "en": "Bogotá Acuerdo 808 of 2021: progressive ban on single-use plastics in district entities"},
    ],
    "UY": [
        # A consultation draft (Nov 2025); set to status 'introduced' after ingest.
        {"id": "montevideo-plan-limpieza-residuos-2026-2027", "sub": "UY-MO", "kind": "file",
         "file": "montevideo-plan-limpieza-residuos-2026-2027.txt",
         "url": "https://montevideo.gub.uy/sites/default/files/2025-11/PDLGRM_Versi%C3%B3nFinal.pdf",
         "en": "Montevideo Departmental Cleaning and Waste Management Plan 2026-2027 (consultation draft)"},
    ],
    "ZA": [
        {"id": "cape-town-iwm-bylaw-2009", "sub": "ZA-WC-CAPETOWN", "kind": "file", "file": "cape-town-iwm-bylaw-2009.txt",
         "date": "2009-03-30",
         "url": ("https://openbylaws.org.za/akn/za-cpt/act/by-law/2009/integrated-waste-management/eng@2016-06-30"),
         "en": "City of Cape Town Integrated Waste Management By-law, 2009 (as amended 2016)"},
        {"id": "ethekwini-waste-removal-bylaw-2016", "sub": "ZA-KZN-ETHEKWINI", "kind": "file",
         "file": "ethekwini-waste-removal-bylaw-2016.txt", "date": "2016-08-25",
         "url": "https://openbylaws.org.za/akn/za-eth/act/by-law/2016/waste-removal",
         "en": "eThekwini Municipality Waste Removal By-law, 2016"},
    ],
    "KR": [
        # The ordinance text is on law.go.kr (needs the OC key); this is the city's own notice of the 2024 amendment.
        {"id": "seoul-disposables-at-events-2024", "sub": "KR-11", "kind": "file",
         "file": "seoul-disposables-at-events-2024.txt", "date": "2024-03-15",
         "url": "https://news.seoul.go.kr/env/archives/558230",
         "en": "Seoul Waste Management Ordinance amendment (2024): disposables banned at city events of 1,000+ people"},
    ],
    "CN": [
        {"id": "shanghai-zero-waste-city-plan-2023", "sub": "CN-SH", "kind": "file",
         "file": "shanghai-zero-waste-city-plan-2023.txt", "date": "2023-02-02",
         "url": "https://www.shanghai.gov.cn/202305bgtwj/20230321/64c132b9cf27401e94c417c195d000da.html",
         "en": "Shanghai Zero-Waste City Construction Work Plan (HFBF [2023] No. 2)"},
    ],
}

# China's national zero-waste city framework: the documents every city plan above implements. National
# law, so its own client (CN_ZEROWASTE) rather than a hand-off client, which must sit on a state or city.
CN_ZERO_WASTE_NATIONAL_SEEDS: list[dict] = [
        {"id": "cn-zero-waste-city-pilot-plan-2018", "kind": "file", "file": "cn-zero-waste-city-pilot-plan-2018.txt",
         "date": "2018-12-29", "url": "https://www.gov.cn/gongbao/content/2019/content_5363069.htm",
         "en": "State Council General Office: Work Plan for Zero-Waste City Pilot Construction (GBF [2018] No. 128)"},
        {"id": "cn-zero-waste-city-14fyp-plan-2021", "kind": "file", "file": "cn-zero-waste-city-14fyp-plan-2021.txt",
         "date": "2021-12-10", "url": "https://www.eco.gov.cn/news_info/51481.html",
         "en": "14th Five-Year Plan Zero-Waste City Construction Work Plan (MEE and 17 departments, 2021)"},
]

HANDOFF_CLIENTS: dict[str, type[StateSeedClient]] = {}
for _region, _seeds in REBALANCE_SEEDS.items():
    HANDOFF_CLIENTS[f"{_region}_REBALANCE"] = type(f"{_region.title()}RebalanceClient", (StateSeedClient,),
                                                   {"region": _region, "source": "gov", "seeds": _seeds})
for _region, _seeds in HANDOFF_STATE_SEEDS.items():
    HANDOFF_CLIENTS[f"{_region}_HANDOFF"] = type(f"{_region.title()}HandoffClient", (StateSeedClient,),
                                                 {"region": _region, "source": "gov", "seeds": _seeds})
for _region, _seeds in HANDOFF_CITY_SEEDS.items():
    HANDOFF_CLIENTS[f"{_region}_CITIES"] = _city_client(f"{_region.title()}CitiesClient", _region, _seeds)

FOREIGN_CLIENTS.update(WAVE2_CLIENTS)
FOREIGN_CLIENTS.update(HANDOFF_CLIENTS)
FOREIGN_CLIENTS.update(WAVE3_CITY_CLIENTS)
FOREIGN_CLIENTS["CN_ZEROWASTE"] = type("ChinaZeroWasteClient", (StateSeedClient,),
                                       {"region": "CN", "source": "gov", "seeds": CN_ZERO_WASTE_NATIONAL_SEEDS})

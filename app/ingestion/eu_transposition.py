"""Link national laws to the EU acts they transpose (bill_transposition, migration 062).

Source: EUR-Lex's national implementing measures (NIMs), the measures each member state notified to the
Commission for a directive (sometimes a regulation), read from the public CELLAR SPARQL endpoint. A NIM
carries its country, native title, national number (`resource_legal_id_local`, "7/2022", "SI 611 of
2022", "2020-920"), a member-state reference (a BOE-A id, a NOR), a publication date, and sometimes an
ELI or a link to the national gazette.

A NIM is matched to a prod row of the same country by one of these, strongest first:
  url      its ELI or national link is the row's source_url (normalised);
  id       an identifier unique in that country: a BOE-A id (ES), "n° 2020-105" (FR, one series for every
           kind of act), an S.I. number (IE), an SFS number (SE), a Dz.U. position (PL), a Sb. number (CZ),
           a legislation.gov.uk path (UK, pre-2021 NIMs), a German act's abbreviation ("(EWKKennzV)");
  number   a "<number>/<year>" both sides share, accepted only when the NIM's date lies within 180 days
           of the row's date, and then only the single closest row, since numbers repeat across kinds of
           act in most countries (Spain's Ley 7/2022 and Real Decreto 7/2022).
Rows are linked only to EU acts prod holds. Nothing is guessed from titles alone.
"""
from __future__ import annotations

import datetime
import re
import unicodedata

import httpx

SPARQL_ENDPOINT = "http://publications.europa.eu/webapi/rdf/sparql"
_COUNTRY = "http://publications.europa.eu/resource/authority/country/"
ISO3 = {"AUT": "AT", "BEL": "BE", "BGR": "BG", "HRV": "HR", "CYP": "CY", "CZE": "CZ", "DNK": "DK", "EST": "EE",
        "FIN": "FI", "FRA": "FR", "DEU": "DE", "GRC": "GR", "HUN": "HU", "IRL": "IE", "ITA": "IT", "LVA": "LV",
        "LTU": "LT", "LUX": "LU", "MLT": "MT", "NLD": "NL", "POL": "PL", "PRT": "PT", "ROU": "RO", "SVK": "SK",
        "SVN": "SI", "ESP": "ES", "SWE": "SE", "GBR": "UK"}
MAX_DAYS = 180

_Q = """
PREFIX cdm: <http://publications.europa.eu/ontology/cdm#>
SELECT ?celex ?nim ?c ?title ?date ?local ?ms ?eli ?link WHERE {
  VALUES ?celex { %s }
  ?work cdm:resource_legal_id_celex ?celex .
  ?nim cdm:measure_national_implementing_implements_resource_legal ?work ;
       cdm:measure_national_implementing_implemented_by_country ?c .
  OPTIONAL { ?nim cdm:work_title ?title }
  OPTIONAL { ?nim cdm:work_date_document ?date }
  OPTIONAL { ?nim cdm:resource_legal_id_local ?local }
  OPTIONAL { ?nim cdm:measure_national_implementing_reference_member-state ?ms }
  OPTIONAL { ?nim cdm:eli ?eli }
  OPTIONAL { ?nim cdm:measure_national_implementing_national_website_link ?link }
}"""


async def fetch_nims(celexes: list[str], *, batch: int = 15, timeout: float = 180.0) -> list[dict]:
    """Every NIM of these EU acts: [{celex, uri, region, title, date, local, ms, eli, link}]."""
    out: dict[tuple, dict] = {}
    async with httpx.AsyncClient(timeout=timeout) as http:
        for i in range(0, len(celexes), batch):
            values = " ".join(f'"{c}"^^<http://www.w3.org/2001/XMLSchema#string>' for c in celexes[i:i + batch])
            r = await http.get(SPARQL_ENDPOINT, params={"query": _Q % values,
                                                        "format": "application/sparql-results+json"},
                               headers={"Accept": "application/sparql-results+json"})
            r.raise_for_status()
            for b in r.json()["results"]["bindings"]:
                v = {k: x["value"] for k, x in b.items()}
                region = ISO3.get(v["c"].removeprefix(_COUNTRY))
                if not region:
                    continue
                key = (v["celex"], v["nim"])
                row = out.setdefault(key, {"celex": v["celex"], "uri": v["nim"], "region": region,
                                           "title": "", "date": None, "local": set(), "ms": set(),
                                           "urls": set()})
                row["title"] = row["title"] or v.get("title", "")
                if v.get("date") and not row["date"]:
                    row["date"] = _date(v["date"])
                for k, dst in (("local", "local"), ("ms", "ms"), ("eli", "urls"), ("link", "urls")):
                    if v.get(k):
                        row[dst].add(v[k])
    return list(out.values())


def _date(s: str | None) -> datetime.date | None:
    try:
        return datetime.date.fromisoformat((s or "")[:10])
    except ValueError:
        return None


def norm_url(u: str | None) -> str:
    u = (u or "").strip().lower()
    u = re.sub(r"^https?://(www\.)?", "", u)
    return re.sub(r"[/#?]+$", "", u)


def _ascii(s: str) -> str:
    return unicodedata.normalize("NFKD", s or "").encode("ascii", "ignore").decode()


_BOE = re.compile(r"BOE-A-(\d{4})-(\d+)")
_FR_NUM = re.compile(r"n[°º]\s*(\d{4})-(\d{1,5})\b|\bNo\.?\s*(\d{4})-(\d{1,5})\b|^(\d{4})-(\d{1,5})$")
_IE_SI = re.compile(r"\b(?:S\.?I\.?|si)\s*(?:No\.?\s*)?(\d+)\s+of\s+(\d{4})", re.I)
_IE_ELI = re.compile(r"eli/(\d{4})/si/(\d+)")
_SE_SFS = re.compile(r"(?:SFS\s*|sfs-)?((?:19|20)\d{2})[:\-](\d{1,4})\b")
_PL_DU = re.compile(r"DU/(\d{4})/(\d+)|Dz\.\s*U\.?\s*(?:z\s*)?(\d{4})\s*(?:r\.)?\s*,?\s*poz\.?\s*(\d+)", re.I)
_CZ_SB = re.compile(r"(\d{1,4})/(\d{4})\s*Sb|esbirka:(\d{4})/(\d+)", re.I)
# Not a date: "af 01/09/2026" is the 1st of September, not act number 9 of 2026.
_SLASH = re.compile(r"(?<![\d/.])(?<!\d/)\b(\d{1,5})\s*/\s*((?:19|20)\d{2})\b")
_DATE_LIKE = re.compile(r"\b\d{1,2}[/.]\d{1,2}[/.](?:19|20)\d{2}\b")
_ABBR = re.compile(r"\(([A-ZÄÖÜ][A-Za-zÄÖÜäöüß\-]{2,14})\)")


def _uk_key(text: str) -> tuple | None:
    m = re.search(r"\b(uksi|ukpga|ssi|wsi|nisr|asp|nia)/(\d{4})/(\d+)", text or "")
    if m:
        return (m.group(1), m.group(2), str(int(m.group(3))))
    m = re.search(r"\bS\.?I\.?\s*(\d{4})\s*(?:/|No\.?)\s*(\d+)", text or "")
    return ("uksi", m.group(1), str(int(m.group(2)))) if m else None


def id_keys(region: str, texts: list[str]) -> set[tuple]:
    """Identifiers unique within one country, from any of a row's (or a NIM's) identifying strings."""
    keys: set[tuple] = set()
    for t in filter(None, texts):
        if region == "ES":
            keys |= {("boe", a, b) for a, b in _BOE.findall(t)}
        elif region == "FR":
            for m in _FR_NUM.finditer(t):
                y, n = next((m.group(i), m.group(i + 1)) for i in (1, 3, 5) if m.group(i))
                keys.add(("fr", y, str(int(n))))
        elif region == "IE":
            keys |= {("si", y, str(int(n))) for n, y in _IE_SI.findall(t)}
            keys |= {("si", y, str(int(n))) for y, n in _IE_ELI.findall(t)}
        elif region == "SE":
            keys |= {("sfs", y, str(int(n))) for y, n in _SE_SFS.findall(t)}
        elif region == "PL":
            for m in _PL_DU.finditer(t):
                y, n = (m.group(1), m.group(2)) if m.group(1) else (m.group(3), m.group(4))
                keys.add(("du", y, str(int(n))))
        elif region == "CZ":
            for m in _CZ_SB.finditer(t):
                n, y = (m.group(1), m.group(2)) if m.group(1) else (m.group(4), m.group(3))
                keys.add(("sb", y, str(int(n))))
        elif region == "UK":
            k = _uk_key(t)
            if k:
                keys.add(("uk",) + k)
        elif region == "DE":
            keys |= {("abbr", a.lower()) for a in _ABBR.findall(t)}
    return keys


def number_keys(texts: list[str]) -> set[tuple]:
    """'<number>/<year>' pairs: shared across kinds of act, so only used with a date check."""
    return {("n", y, str(int(n))) for t in filter(None, texts)
            for n, y in _SLASH.findall(_DATE_LIKE.sub(" ", _ascii(t)))}


def match(nims: list[dict], rows: list[dict]) -> list[dict]:
    """Pairs [{bill_id, celex, nim_uri, how}] for NIMs matched to national rows (see module doc).
    rows: {id, region, title, title_native, bill_number, foreign_id, source_url, status_date}."""
    by_url, by_id, by_num = {}, {}, {}
    for r in rows:
        texts = [r.get("title"), r.get("title_native"), r.get("bill_number"), r.get("foreign_id"), r.get("source_url")]
        if r.get("source_url"):
            by_url.setdefault((r["region"], norm_url(r["source_url"])), set()).add(r["id"])
        for k in id_keys(r["region"], texts):
            by_id.setdefault((r["region"], k), set()).add(r["id"])
        for k in number_keys(texts):
            by_num.setdefault((r["region"], k), set()).add(r["id"])
    dates = {r["id"]: r.get("status_date") for r in rows}
    out = []
    for n in nims:
        texts = [n["title"], *n["local"], *n["ms"], *n["urls"]]
        hits: dict[int, str] = {}
        for u in n["urls"]:
            for bid in by_url.get((n["region"], norm_url(u)), ()):
                hits.setdefault(bid, "url")
        for k in id_keys(n["region"], texts):
            ids = by_id.get((n["region"], k), set())
            if len(ids) == 1:  # an identifier shared by two rows is a duplicate problem, not a match
                hits.setdefault(next(iter(ids)), "id")
        if not hits and n["date"]:
            # Several rows can share a number (Ley 7/2022, Real Decreto 7/2022): take the one dated
            # closest to the NIM, and only when it is the single closest.
            near = []
            for k in number_keys([n["title"], *n["local"]]):
                for bid in by_num.get((n["region"], k), ()):
                    d = dates.get(bid)
                    if d and abs((n["date"] - d).days) <= MAX_DAYS:
                        near.append((abs((n["date"] - d).days), bid))
            near = sorted(set(near))
            if near and (len(near) == 1 or near[0][0] < near[1][0]):
                hits[near[0][1]] = "number"
        for bid, how in hits.items():
            out.append({"bill_id": bid, "celex": n["celex"], "nim_uri": n["uri"], "how": how,
                        "nim_title": n["title"]})
    return out

"""Every country in the backend registry needs a name and a map id on the site.

A country missing from FOREIGN_COUNTRY_NAMES rendered as its bare code in the law table ("MN", "IL"),
which reads as Minnesota/Illinois, and got no profile page. One missing from CODE_TO_ISO never lit up
on the map. Adapter rounds add countries to app/geo/jurisdictions.py; this keeps the site in step.
"""
import re
from pathlib import Path

from app.geo.jurisdictions import COUNTRIES

REPO = Path(__file__).resolve().parent.parent
JURISDICTIONS_TS = REPO / "dashboard-next/src/lib/jurisdictions.ts"
INSET_MAP_TSX = REPO / "dashboard-next/src/components/map/RegionInsetMap.tsx"


def _ts_map(path: Path, const: str) -> set[str]:
    src = path.read_text(encoding="utf-8")
    m = re.search(rf"{const}\s*:\s*Record<string, string>\s*=\s*\{{(.*?)\n\}};", src, re.S)
    assert m, f"{const} not found in {path.name}"
    return set(re.findall(r"\b([A-Z]{2}):\s*['\"]", m.group(1)))


def _backend_countries() -> set[str]:
    # The US is its own region (states + federal), drawn and named separately.
    return {code for code, (_, kind, _) in COUNTRIES.items() if kind == "country" and code != "US"}


def test_every_backend_country_has_a_site_name():
    named = _ts_map(JURISDICTIONS_TS, "EU_MEMBERS") | _ts_map(JURISDICTIONS_TS, "FOREIGN_COUNTRY_NAMES")
    missing = sorted(_backend_countries() - named)
    assert not missing, f"add to FOREIGN_COUNTRY_NAMES in jurisdictions.ts: {missing}"


def test_every_backend_country_has_a_map_id():
    mapped = _ts_map(INSET_MAP_TSX, "CODE_TO_ISO")
    missing = sorted(_backend_countries() - mapped)
    assert not missing, f"add an ISO 3166 numeric id to CODE_TO_ISO in RegionInsetMap.tsx: {missing}"

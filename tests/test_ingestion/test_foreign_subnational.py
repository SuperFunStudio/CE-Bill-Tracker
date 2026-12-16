"""Wave 2 state/province clients: seed hygiene and the portal-specific text extraction."""
import pytest

from app.geo.jurisdictions import COUNTRIES, SUBNATIONAL, jurisdiction_code, tier_of
from app.ingestion import foreign
from app.ingestion.foreign_subnational import (
    _GBA_TEXT_LINK, WAVE2_CLIENTS, StateSeedClient, _find, lexwork_text,
)


# Official hosts that serve no HTTPS at all (checked 2026-12-16). Every other seed must use HTTPS.
HTTP_ONLY_HOSTS = ("http://compilacion.ordenjuridico.gob.mx/",)


def test_wave2_clients_are_registered():
    for key, cls in WAVE2_CLIENTS.items():
        assert foreign.FOREIGN_CLIENTS[key] is cls


@pytest.mark.parametrize("key", [k for k, c in WAVE2_CLIENTS.items() if issubclass(c, StateSeedClient)])
def test_state_seeds_land_on_a_state_node(key):
    cls = WAVE2_CLIENTS[key]
    assert cls.region in COUNTRIES
    ids = [s["id"] for s in cls.seeds]
    assert len(ids) == len(set(ids)), key
    for seed in cls.seeds:
        sub = seed.get("sub") or cls.subnational
        assert sub in SUBNATIONAL and sub.startswith(cls.region + "-"), (key, seed["id"])
        assert tier_of(cls.region, sub) == "state"
        assert jurisdiction_code(cls.region, sub) == sub
        assert seed["url"].startswith(("https://", *HTTP_ONLY_HOSTS)) and seed["en"]
        if seed.get("kind") == "html":
            assert seed.get("start"), (key, seed["id"])


def test_argentina_and_arkansas_stay_apart():
    assert jurisdiction_code("AR", "AR") == "AR" and jurisdiction_code("US", "AR") == "US-AR"
    assert jurisdiction_code("AR", "AR-B") == "AR-B"
    assert "AR" not in COUNTRIES["AR"][2]  # no bare-code alias for Argentina


def test_find_matches_across_line_breaks():
    text = "rsGE L 1 20: Loi (LGD)\n\nLoi sur la gestion des déchets\n(LGD)\n\nL 1 20\n\ndu 20 mai"
    i = _find(text, "Loi sur la gestion des déchets (LGD) L 1 20")
    assert i == text.index("Loi sur la gestion des déchets\n")
    assert _find(text, "absent marker") == -1


def test_gba_prefers_the_consolidated_text():
    page = ('<a class="d" href="/documentos/A.pdf" target="_blank" title="Ver texto original">x</a>'
            '<a class="d" href="/documentos/B.html" target="_blank" title="Ver texto actualizado">y</a>')
    m = _GBA_TEXT_LINK["actualizado"].search(page) or _GBA_TEXT_LINK["original"].search(page)
    assert m.group(1) == "/documentos/B.html"


def test_lexwork_text_walks_the_document_tree():
    doc = {"text_of_law": {"title": "Umweltschutzgesetz", "date_of_decision": "1991-03-13",
        "selected_version": {"json_content": {"document": {"content": {
            "html_content": {"de": ""},
            "children": [{"html_content": {"de": "<div>§ 20a Sauberkeit</div>"},
                          "children": [{"html_content": {"de": "<p>Mehrweggeschirr ist Pflicht.</p>"}}]}],
        }}}}}}
    title, text, decided = lexwork_text(doc)
    assert title == "Umweltschutzgesetz" and decided == "1991-03-13"
    assert "§ 20a Sauberkeit" in text and "Mehrweggeschirr ist Pflicht." in text


def test_import_order_does_not_matter():
    import importlib
    import subprocess
    import sys
    for first in ("app.ingestion.foreign_subnational", "app.ingestion.foreign"):
        code = (f"import importlib; importlib.import_module('{first}'); "
                "from app.ingestion import foreign as F; assert 'AU_SA' in F.FOREIGN_CLIENTS")
        assert subprocess.run([sys.executable, "-c", code]).returncode == 0, first
    assert importlib.import_module("app.ingestion.foreign_subnational").WAVE2_CLIENTS


def test_city_seeds_land_on_a_city_or_city_state_node():
    # A city is a city node, unless ISO 3166-2 lists it as a first-level subdivision (Berlin DE-BE,
    # Lima PE-LMA, Tokyo JP-13): then it is that state node.
    from app.geo.jurisdictions import MUNICIPALITIES
    from app.ingestion.foreign_subnational import (
        CN_CITIES_SEED, WAVE3_CITY_CLIENTS, ChinaCitiesClient, StateSeedClient)
    for key, cls in WAVE3_CITY_CLIENTS.items():
        assert foreign.FOREIGN_CLIENTS[key] is cls
        if not issubclass(cls, StateSeedClient):
            continue
        for seed in cls.seeds:
            sub = seed["sub"]
            assert sub in MUNICIPALITIES or sub in SUBNATIONAL, (key, seed["id"])
            assert tier_of(cls.region, sub) == ("city" if sub in MUNICIPALITIES else "state")
            assert jurisdiction_code(cls.region, sub) == sub
            assert seed["url"].startswith(("https://", *HTTP_ONLY_HOSTS)), (key, seed["id"])
    assert issubclass(ChinaCitiesClient, foreign.ChinaFlkClient)
    assert all(s["sub"] in SUBNATIONAL for s in CN_CITIES_SEED)

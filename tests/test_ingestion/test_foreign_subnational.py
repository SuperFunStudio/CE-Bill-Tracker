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
    assert all(s["sub"] in SUBNATIONAL or s["sub"] in MUNICIPALITIES for s in CN_CITIES_SEED)


def test_handoff_seeds_land_on_their_node_and_files_exist():
    # Browser hand-off: every seed is registered, sits on a state or city node, and a "file" seed's
    # stored text is in data/subnational/texts (cited by its official https URL).
    from app.geo.jurisdictions import MUNICIPALITIES
    from app.ingestion.foreign_subnational import HANDOFF_CLIENTS, TEXTS_DIR
    assert HANDOFF_CLIENTS
    for key, cls in HANDOFF_CLIENTS.items():
        assert foreign.FOREIGN_CLIENTS[key] is cls
        for seed in cls.seeds:
            sub = seed["sub"]
            assert sub in MUNICIPALITIES or sub in SUBNATIONAL, (key, seed["id"])
            assert jurisdiction_code(cls.region, sub) == sub
            assert seed["url"].startswith("https://"), (key, seed["id"])
            if seed.get("kind") == "file":
                assert (TEXTS_DIR / seed["file"]).stat().st_size > 1000, seed["file"]


@pytest.mark.asyncio
async def test_file_seed_reads_the_stored_text_without_fetching():
    from app.ingestion.foreign_subnational import HANDOFF_CLIENTS
    cls = HANDOFF_CLIENTS["VN_HANDOFF"]
    async with cls() as client:
        law = await client.fetch("hanoi-nq-22-2025", "Hanoi resolution")
    assert law is not None and law.subnational == "VN-HN"
    assert "22/2025/NQ-HĐND" in law.full_text
    assert law.source_url.startswith("https://vbpl.vn/")


def test_new_states_do_not_capture_other_countries_names():
    # Pakistan's Punjab must not take India's "Punjab"; Brazil's Federal District not Mexico's old DF.
    assert "Punjab" not in SUBNATIONAL["PK-PB"][1]
    assert "Distrito Federal" not in SUBNATIONAL["BR-DF"][1]

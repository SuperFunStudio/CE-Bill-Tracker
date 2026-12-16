"""Pure-function guards for the jurisdiction tree seed (app/geo/jurisdictions.py) and bloc expansion.

Regression coverage for 2026-10-16: nine EU members (BE BG HR CY GR HU MT PT RO) had no node, so
expand_place_ids silently dropped them from every "European Union" question. No DB needed — the tree
is built from the seed data the backfill writes.
"""
from collections import namedtuple

from app.api.research_facets import _BLOC_MEMBERS, expand_place_ids
from app.geo.jurisdictions import US_MUNICIPALITIES, jurisdiction_code, seed_nodes

Node = namedtuple("Node", "id name path aliases code level")


def _tree() -> list[Node]:
    return [Node(i, n["name"], n["path"], [a.lower() for a in n["aliases"]], n["code"], n["level"])
            for i, n in enumerate(seed_nodes())]


def test_every_eu_member_has_a_node():
    codes = {n.code for n in _tree()}
    assert _BLOC_MEMBERS["EU"] - codes == set()


def test_eu_expands_to_all_27_members():
    nodes = _tree()
    eu = next(n for n in nodes if n.code == "EU")
    ids, expanded = expand_place_ids(nodes, {eu.path})
    by_id = {n.id: n for n in nodes}
    assert expanded == ["European Union"]
    assert _BLOC_MEMBERS["EU"] <= {by_id[i].code for i in ids}


def test_members_stay_country_nodes_not_children_of_the_bloc():
    # research.py reads the 2nd path segment as "the country"; nesting members under EU would collapse
    # all 27 into "eu" in every country rollup.
    fr = next(n for n in _tree() if n.code == "FR")
    assert fr.path == "world.fr" and fr.level == "country"


def test_new_members_resolve_by_name_only():
    # Bare codes collide: MT is Montana's alias, HR a House Resolution prefix, "be" a word.
    for n in _tree():
        if n.code in {"BE", "BG", "HR", "CY", "GR", "HU", "MT", "PT", "RO"}:
            assert all(len(a) >= 4 for a in n.aliases), (n.code, n.aliases)


def test_city_nodes_hang_under_their_state():
    nodes = {n.code: n for n in _tree()}
    for sub in US_MUNICIPALITIES:
        code = jurisdiction_code("US", sub)  # "OR-PORTLAND" -> "US-OR-PORTLAND"
        city, state = nodes[code], nodes[f"US-{sub.split('-', 1)[0]}"]
        assert city.level == "municipality"
        assert city.path.startswith(state.path + ".")


# ── State, province and city nodes outside the US (docs/SUBNATIONAL_CITY_EXPANSION_PLAN.md) ──────────

from app.geo.jurisdictions import (  # noqa: E402
    LEGACY_CODES, MUNICIPALITIES, SUBNATIONAL, US_STATES, canonical_code, tier_of, tier_of_level,
)


def _code_to_row(code: str) -> tuple[str, str]:
    """The (region, state) a bill on this node carries."""
    if code == "US" or code.startswith("US-"):
        return "US", ("US" if code == "US" else code[3:])
    return code.split("-", 1)[0], code


def test_subnational_and_city_nodes_hang_under_their_parent():
    nodes = {n.code: n for n in _tree()}
    for code in SUBNATIONAL:
        parent = nodes[code.split("-", 1)[0]]
        assert nodes[code].level == "state" and nodes[code].path.startswith(parent.path + ".")
    for code in MUNICIPALITIES:
        parent = nodes[code.rsplit("-", 1)[0]]
        assert parent.level == "state", code
        assert nodes[code].level == "municipality" and nodes[code].path.startswith(parent.path + ".")


def test_every_node_maps_back_to_itself_and_its_tier():
    # jurisdiction_code(region, state) of a row on a node is that node; tier_of agrees with its level.
    for n in _tree():
        if n.level == "world":
            continue
        region, state = _code_to_row(n.code)
        assert jurisdiction_code(region, state) == n.code, n.code
        assert tier_of(region, state) == tier_of_level(n.level), n.code


def test_codes_fit_the_state_column():
    for code in list(SUBNATIONAL) + list(MUNICIPALITIES):
        assert len(code) <= 16 and code == code.upper() and " " not in code, code


def test_legacy_codes_map_to_real_nodes():
    codes = {n.code for n in _tree()}
    for old, new in LEGACY_CODES.items():
        assert canonical_code(old) == new and new in codes, old
    assert jurisdiction_code("UK", "UK-ENGLAND") == "UK-ENG"
    assert jurisdiction_code("BR", "BR-SP-SAO_PAULO") == "BR-SP-SAOPAULO"


def test_country_codes_that_match_us_states_stay_apart():
    # Albania (AL), Argentina (AR), Canada (CA), Colombia (CO), India (IN): same letters as a US state.
    for cc in ("AL", "AR", "CA", "CO", "IN"):
        assert cc in US_STATES
        assert jurisdiction_code(cc, cc) == cc and tier_of(cc, cc) == "national"
        assert jurisdiction_code("US", cc) == f"US-{cc}" and tier_of("US", cc) == "state"


def test_subnational_aliases_are_full_names():
    # Short codes (BC, ON, SA, WA) are words or US states; never resolve a place by one.
    for code, (_name, aliases) in {**SUBNATIONAL, **MUNICIPALITIES}.items():
        assert all(len(a) >= 4 for a in aliases), code


def test_state_and_city_aliases_point_at_one_place():
    # A new state or city name must not also name another node. The UK nations share their names with
    # the UK node on purpose (a parent/child pair, so "Scotland" still reaches UK-wide law).
    by_alias: dict[str, set[str]] = {}
    for n in _tree():
        for a in n.aliases:
            by_alias.setdefault(a, set()).add(n.code)
    new = set(SUBNATIONAL) | set(MUNICIPALITIES)
    for alias, codes in by_alias.items():
        if len(codes) > 1 and codes & new:
            assert codes <= {"UK", "UK-ENG", "UK-SCT", "UK-WLS", "UK-NIR"}, (alias, codes)


def test_tier_of_shapes():
    assert tier_of("EU", "EU") == "bloc"
    assert tier_of("US", "US") == "national" and tier_of("FR", "FR") == "national"
    assert tier_of("US", "OR-PORTLAND") == "city" and tier_of("US", "NM-SANTAFE") == "city"
    assert tier_of("CA", "CA-BC") == "state" and tier_of("CA", "CA-BC-VANCOUVER") == "city"

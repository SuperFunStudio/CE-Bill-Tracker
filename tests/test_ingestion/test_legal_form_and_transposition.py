"""legal_form (app/ingestion/legal_form.py) and EU transposition matching (app/ingestion/eu_transposition.py)."""
import datetime

from app.ingestion import foreign as F
from app.ingestion.eu_transposition import id_keys, match, number_keys
from app.ingestion.legal_form import legal_form_of


def lf(title, region="XX", state=None, **kw):
    return legal_form_of(region=region, state=state or region, title=title, **kw)


def test_first_document_word_decides():
    assert lf("Decree 30/2024 MMA: regulation of Law 21.368") == "regulation"
    assert lf("Law 12.305/2010 — National Solid Waste Policy (PNRS)") == "statute"
    assert lf("Post-Consumer Residual Stewardship Program Regulation") == "regulation"
    assert lf("Enforcement Decree of the Act on the Promotion of Recycling") == "regulation"


def test_policy_only_without_a_law_word():
    assert lf("National Waste Management Plan 2021-2027") == "policy"
    assert lf("Opinions on Further Strengthening the Control of Plastic Pollution") == "policy"
    assert lf("Measures in order to reduce plastic") is None   # prose "order" doesn't count


def test_south_australian_environment_protection_policies_are_regulations():
    assert lf("Environment Protection (Waste to Resources) Policy 2010 (SA)", "AU", "AU-SA") == "regulation"
    assert lf("Environment Protection (Used Packaging Materials) Policy 2012 (SA)", "AU", "AU-SA") == "regulation"
    assert lf("National Environment Protection Policy Plan") == "policy"   # no instrument shape


def test_swedish_titles_and_hyphenated_plan():
    assert lf("Plan- och bygglag (2010:900)", "SE") == "statute"
    assert lf("Plan- och byggförordning (2011:338)", "SE") == "regulation"
    assert lf("Avfallsförordning (2020:614)", "SE") == "regulation"
    assert lf("National Waste Plan") == "policy"


def test_city_strategies_are_policy_and_other_city_acts_ordinances():
    assert lf("Paris Local Household Waste Prevention Programme (PLPDMA) 2024-2030", "FR", "FR-IDF-PARIS") == "policy"
    assert lf("City of Sydney Waste Strategy and Action Plan 2017-2030", "AU", "AU-NSW-SYDNEY") == "policy"
    assert lf("Medellín Decreto 1720138728 de 2024 adopting the Circular Economy Public Policy",
              "CO", "CO-ANT-MEDELLIN") == "ordinance"
    assert lf("Toronto Municipal Code Chapter 702, Single-Use and Takeaway Items", "CA", "CA-ON-TORONTO") == "ordinance"


def test_circular_economy_is_not_a_circular():
    assert lf("Circular Economy Act 2023 (ACT)", "AU", "AU-ACT") == "statute"
    assert lf("Ljubljana Circular Economy Strategy", "SI", "SI-061") == "policy"
    assert lf("Abu Dhabi Circular No. 4 of 2022 on recycling of WEEE", "AE", "AE-AZ") == "regulation"
    assert lf("Lima Ordenanza 2362-2021 on single-use plastic", "PE", "PE-LMA") == "regulation"
    assert lf("Berlin Ausführungsvorschrift to § 23 KrW-/AbfG Bln", "DE", "DE-BE") == "regulation"


def test_title_ending_in_an_instrument_names_it():
    assert lf("The Circular Economy (Scotland) Act 2024 (Commencement No. 3) Regulations 2026", "UK", "UK-SCT") == "regulation"
    assert lf("The Environment Act 2021 (Commencement No. 8) Order 2024", "UK", "UK") == "regulation"
    assert lf("Circular Economy (Scotland) Act 2024", "UK", "UK-SCT") == "statute"


def test_court_order_is_not_japans_criteria_for_judgment():
    assert lf("Ministerial Ordinance Establishing Criteria for Judgment by Manufacturers") == "regulation"
    assert lf("Kerala High Court order on single-use plastics") == "court_order"
    assert lf("Tamil Nadu G.O.(Ms) No. 84 (upheld by the Supreme Court)") == "regulation"


def test_sources_cities_eu_us_and_chinese_titles():
    assert lf("Ban on plastic microbeads in cosmetics", region="BR", foreign_id="BR:camara:123") == "statute"
    assert lf("City of Vancouver foam ban", region="CA", state="CA-BC-VANCOUVER") == "ordinance"
    assert lf("Directive (EU) 2019/904", region="EU", celex_id="32019L0904") == "directive"
    assert lf("Proposal for a REGULATION on packaging", region="EU", celex_id="52022PC0677") == "regulation"
    assert lf("AN ACT relating to packaging", region="US", state="CA", openstates_id="ocd-bill/x") == "statute"
    assert lf("江苏省循环经济促进条例") == "regulation"
    assert lf("中华人民共和国固体废物污染环境防治法") == "statute"
    assert lf("DRAFT LAW AMENDING LAW NO VIII-787 ON WASTE MANAGEMENT") == "statute"


def test_identifier_keys_per_country():
    assert ("boe", "2022", "5809") in id_keys("ES", ["BOE-A-2022-5809"])
    assert ("fr", "2020", "105") in id_keys("FR", ["LOI n° 2020-105 du 10 février 2020"])
    assert id_keys("IE", ["S.I. No. 326 of 2021"]) == id_keys("IE", ["eli/2021/si/326/made/en"])
    assert ("sfs", "2023", "132") in id_keys("SE", ["sfs-2023-132"]) and ("sfs", "2023", "132") in id_keys("SE", ["SFS 2023:132"])
    assert ("du", "2020", "1645") in id_keys("PL", ["DU/2020/1645"])
    assert ("sb", "2001", "477") in id_keys("CZ", ["CZ:esbirka:2001/477"]) and ("sb", "2001", "477") in id_keys("CZ", ["Zákon č. 477/2001 Sb."])
    assert ("abbr", "ewkkennzv") in id_keys("DE", ["Single-Use Plastics Marking Ordinance (EWKKennzV)"])


def test_number_keys_skip_dates():
    assert number_keys(["Lov nr. 723 af 01/09/2026"]) == set()
    assert number_keys(["Real Decreto 293/2018, de 18 de mayo"]) == {("n", "2018", "293")}


def test_number_match_needs_close_dates():
    rows = [{"id": 1, "region": "ES", "title": "Royal Decree 7/2022", "status_date": datetime.date(2022, 1, 10)},
            {"id": 2, "region": "ES", "title": "Law 7/2022", "status_date": datetime.date(2022, 4, 8)}]
    nim = {"celex": "32019L0904", "uri": "u", "region": "ES", "title": "Ley 7/2022, de 8 de abril",
           "date": datetime.date(2022, 4, 9), "local": {"7/2022"}, "ms": set(), "urls": set()}
    assert [p["bill_id"] for p in match([nim], rows)] == [2]


def test_state_seeds_carry_their_code():
    assert {s["sub"] for s in F.PK_SEED_LAWS} == {"PK-IS", "PK-SD"}
    assert all(s.get("sub") for s in F.ID_STATE_SEED_LAWS + F.BR_STATE_SEED_LAWS)
    assert {s["sub"] for s in F.AT_SEED_LAWS if s.get("abfrage")} == {"AT-9", "AT-4"}
    for key in ("PK", "ID_STATES", "BR_STATES"):
        assert key in F.FOREIGN_CLIENTS


def test_city_visions_agendas_and_route_maps_are_policy():
    from app.ingestion.legal_form import legal_form_of
    for title in ("Utrecht Circular 2050 vision (Visie Utrecht Circulair 2050)",
                  "Utrecht Circular 2030 policy note (Beleidsnota Utrecht Circulair 2030)",
                  "Amsterdam Circular Economy Implementation Agenda 2023-2026 (Uitvoeringsagenda)",
                  "Circular Economy Route Map for Glasgow 2025-2030"):
        assert legal_form_of(region="NL", state="NL-UT-UTRECHT", title=title) == "policy", title
    assert legal_form_of(region="AT", state="AT-9", title="Circular Vienna Strategy (Zirkuläres Wien)") == "policy"
    assert legal_form_of(region="CA", state="CA-AB-EDMONTON", title="Edmonton Charter Bylaw 20117") == "ordinance"
    assert legal_form_of(region="AE", state="AE-AZ", title="Abu Dhabi Circular 4/2022 on single-use bags") == "regulation"
    assert legal_form_of(region="NL", state="NL-NH-AMSTERDAM", title="Amsterdam Circular 2020-2025 Strategy") == "policy"

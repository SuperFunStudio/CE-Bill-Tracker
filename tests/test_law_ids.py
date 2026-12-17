"""Law-number identifiers used to match the same law across a deep dive, an adapter and the backlog."""
from app.ingestion.law_ids import law_identifiers, own_identifiers, primary_identifier


def test_dotted_and_slashed_numbers():
    assert primary_identifier("Ley 21.847") == primary_identifier("Ley 21.847 (2026) amending Ley 21.368: ...")
    assert primary_identifier("DS 30/2024 MMA") == primary_identifier("Decreto 30/2024 MMA: regulation of Ley 21.368")
    assert primary_identifier("Regulation (EU) 2019/904") == "2019/904"


def test_amended_law_is_not_the_primary():
    assert primary_identifier("Ley 21.847 (2026) amending Ley 21.368") == "21/847"
    assert own_identifiers("Law No XIV-2951 of 18 July 2024 amending Packaging Law IX-517") == {"XIV/2951"}


def test_dates_and_years_are_not_numbers():
    assert law_identifiers("Government Resolution No. 1041 of 01.08.2024") == ["1041"]
    assert law_identifiers("Waste Act 2004") == []
    assert law_identifiers("DS 009-2019-MINAM (2019-11-08)") == ["9/2019"]


def test_date_named_acts_match_across_languages():
    assert primary_identifier("Loi modifiée du 21 mars 2012 relative aux déchets") == "D2012-03-21"
    assert primary_identifier("Law of 21 March 2012 on waste") == "D2012-03-21"
    assert primary_identifier("Gesetz vom 5. Juli 2017") == "D2017-07-05"


def test_german_statute_abbreviations():
    assert primary_identifier("VerpackDG § 61") == primary_identifier("Packaging Law Implementation Act (VerpackDG)")
    assert primary_identifier("EAG-BehandV § 3") == "A:eag-behandv"

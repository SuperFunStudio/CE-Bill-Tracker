"""Deadline display titles, who-it-binds tags and same-law/same-date de-duplication (read time).

Copy revision Dec 2026, section 6: "{Place}: {action}" with the law's common name, a Producers /
Government tag, and no "<code> takes effect" entry beside a specific entry for the same law and day.
"""
from datetime import date

from app.deadline_titles import (
    deadline_action,
    deadline_binds,
    deadline_title,
    dedupe_same_instrument,
    is_generic_description,
    place_name,
    short_law_name,
)
from app.schemas import DeadlineSummary

WALES_TITLE = "The Environmental Protection (Single-use Plastic Products) (Wales) Regulations 2025"


def test_place_names():
    assert place_name("US", "CA") == "California"
    assert place_name("US", "US") == "United States"
    assert place_name("EU", "EU") == "EU"
    assert place_name("EU", "FR") == "France"
    assert place_name("FR", "FR") == "France"
    assert place_name("UK", "UK", WALES_TITLE) == "Wales"
    assert place_name("UK", "UK", "Packaging Waste Regulations 2024") == "UK"


def test_title_is_place_then_action():
    t = deadline_title(region="UK", state="UK",
                       description="ban on supplying single-use plastic wet wipes takes effect",
                       deadline_type="compliance", bill_number="wsi/2025/716", bill_title=WALES_TITLE)
    assert t == "Wales: ban on supplying single-use plastic wet wipes takes effect"


def test_generic_code_description_uses_the_common_name():
    assert is_generic_description("wsi/2025/716 takes effect", "wsi/2025/716")
    assert is_generic_description("SB 54 compliance date", "SB-54")
    assert is_generic_description("", "SB-54")
    assert not is_generic_description("producers register with the PRO", "SB-54")
    action = deadline_action("wsi/2025/716 takes effect", "effective", "wsi/2025/716", WALES_TITLE)
    assert "wsi/2025/716" not in action
    assert action == f"{WALES_TITLE} takes effect"


def test_all_caps_title_is_sentence_cased_and_long_titles_cut():
    assert short_law_name("AN ACT CONCERNING THE STATE'S BOTTLE BILL.", "HB 1") == (
        "An act concerning the state's bottle bill"
    )
    long = "Regulation (EU) 2025/40 of the European Parliament and of the Council of 19 December 2024 on packaging"
    assert short_law_name(long, None) == "Regulation (EU) 2025/40"
    assert short_law_name(None, "SB-54") == "SB-54"


def test_no_doubled_place():
    t = deadline_title(region="EU", state="EU", description="EU: Commission review of the WEEE Directive due",
                       deadline_type="other", bill_number="2012/19/EU", bill_title="WEEE Directive")
    assert t == "EU: Commission review of the WEEE Directive due"


def test_binds():
    assert deadline_binds(description="Commission review of the WEEE Directive due") == "Government"
    assert deadline_binds(description="Department adopts regulations for the program") == "Government"
    assert deadline_binds(description="report to the Legislature on program performance") == "Government"
    assert deadline_binds(description="producers register with the PRO") == "Producers"
    assert deadline_binds(description="ban on supplying single-use plastic wet wipes takes effect") == "Producers"
    assert deadline_binds(description="anything", declared="government") == "Government"
    assert deadline_binds(description="", deadline_type="registration") == "Producers"
    assert deadline_binds(description="", deadline_type="other") is None


def _d(id_, bill_id, desc, when=date(2026, 10, 30), dtype="compliance"):
    return DeadlineSummary(id=id_, region="UK", state="UK", deadline_type=dtype, deadline_date=when,
                           description=desc, who_affected=None, bill_id=bill_id,
                           bill_number="wsi/2025/716", bill_title=WALES_TITLE)


def test_generic_entry_gives_way_to_a_specific_one_for_the_same_law_and_day():
    specific = _d(1, 7, "ban on supplying single-use plastic wet wipes takes effect")
    generic = _d(-1, 7, "wsi/2025/716 takes effect", dtype="effective")
    other_day = _d(-1, 7, "wsi/2025/716 takes effect", when=date(2027, 1, 1), dtype="effective")
    other_law = _d(-1, 8, "wsi/2025/716 takes effect", dtype="effective")
    rows = [specific, generic, other_day, other_law]
    flags = {id(r): is_generic_description(r.description, r.bill_number) for r in rows}
    out = dedupe_same_instrument(rows, generic=flags)
    assert specific in out and other_day in out and other_law in out
    assert generic not in out


def test_two_generics_collapse_and_exact_repeats_drop():
    g1 = _d(5, 7, "wsi/2025/716 takes effect", dtype="effective")
    g2 = _d(-1, 7, "wsi/2025/716 compliance date")
    s1 = _d(6, 9, "producers report tonnage")
    s2 = _d(-1, 9, "Producers report tonnage.")
    no_bill = _d(7, None, "wsi/2025/716 takes effect")
    rows = [g1, g2, s1, s2, no_bill]
    flags = {id(r): is_generic_description(r.description, r.bill_number) for r in rows}
    out = dedupe_same_instrument(rows, generic=flags)
    assert out == [g1, s1, no_bill]

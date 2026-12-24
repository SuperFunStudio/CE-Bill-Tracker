"""US "may be cited as" names (app/ingestion/short_titles.py). Cases are the ones the 2026-12-23
read-only prod test turned up."""
from app.ingestion.short_titles import cited_short_title, short_title_for


def test_summary_title_gets_the_cited_name():
    text = 'Section 1. This act shall be known and may be cited as the "Architectural Paint Stewardship Act."'
    assert cited_short_title(text, "Requires paint producers to implement or participate in paint stewardship program.") == (
        "Architectural Paint Stewardship Act")


def test_pdf_line_numbers_are_removed():
    text = "This Act may be cited as the ‘‘Warrior Right to Re-4 pair Act’’."
    assert cited_short_title(text, "To provide servicemembers repair rights") == "Warrior Right to Repair Act"


def test_name_already_in_title_is_skipped():
    text = "This Act may be cited as the Zero Food Waste Act."
    assert cited_short_title(text, "Zero Food Waste Act") is None


def test_parent_act_of_a_commencement_order_is_skipped():
    text = ("These Regulations may be cited as the Circular Economy (Scotland) Act 2024 "
            "(Commencement No. 3) Regulations 2026.")
    assert cited_short_title(text, "The Circular Economy (Scotland) Act 2024 (Commencement No. 3) Regulations 2026") is None


def test_repeal_bill_is_not_named_after_what_it_repeals():
    text = "This act may be cited as the Electronic Waste Collection, Recycling, and Reuse Act."
    assert cited_short_title(text, "TO REPEAL THE ELECTRONIC WASTE COLLECTION, RECYCLING, AND REUSE ACT.") is None


def test_cross_reference_to_another_act_is_refused():
    text = "... as defined in the act that may be cited as the Creating a Respectful and Open World for Natural Hair (CROWN) Act ..."
    assert cited_short_title(text, "Enact the Digital Fair Repair Act") is None


def test_no_cite_no_name():
    assert cited_short_title("An act relating to solid waste.", "Solid waste") is None
    assert cited_short_title(None) is None


def test_region_dispatch():
    text = "This Act may be cited as the Medical Device Right to Repair Act."
    assert short_title_for("US", None, "RELATING TO MEDICAL DEVICES.", text) == "Medical Device Right to Repair Act"
    assert short_title_for("FR", None, "Loi n° 2020-105", text) is None
    assert short_title_for("EU", "32025R0040", "x", None) == "Packaging and Packaging Waste Regulation (PPWR)"

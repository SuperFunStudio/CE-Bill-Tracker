"""Publishers whose terms forbid republishing their law text (app/utils/source_terms.py)."""
import pytest

from app.utils.source_terms import withheld_by


@pytest.mark.parametrize("foreign_id,source_url,expected", [
    ("ZM:africanlii:akn/zm/act/2004/12", None, "AfricanLII"),
    ("ZA:lawsafrica:akn/za/act/2008/59", None, "Laws.Africa"),
    ("KE:kenyalaw:akn/ke/act/1999/8", None, "Kenya Law"),
    ("CA-MB:mblaws:ccsm/w040", None, "Manitoba King's Printer"),
    ("UY:impo:leyes/19829-2019", None, "IMPO"),
    (None, "https://library.municode.com/ca/sf/codes/x", "Municode"),
    (None, "https://www.legisquebec.gouv.qc.ca/en/document/cs/Q-2", "LégisQuébec"),
    (None, "https://lawlibrary.org.za/akn/za/act/2008/59", "Laws.Africa"),
])
def test_restricted_publishers_are_withheld(foreign_id, source_url, expected):
    assert withheld_by(foreign_id, source_url) == expected


@pytest.mark.parametrize("foreign_id,source_url", [
    ("DE:gii:krwg", "https://www.gesetze-im-internet.de/krwg/"),
    (None, "https://www.legislation.gov.au/C2004A00001/latest/text"),
    (None, "https://notmunicode.com/x"),            # a lookalike host is not the publisher
    ("US-CA:openstates:x", None),
    (None, None),
])
def test_other_sources_are_served(foreign_id, source_url):
    assert withheld_by(foreign_id, source_url) is None

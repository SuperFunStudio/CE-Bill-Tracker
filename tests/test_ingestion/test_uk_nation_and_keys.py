"""UK devolved-law placement (foreign.uk_nation) and the UK instrument key the deep-dive applier uses to
spot a law already in prod under another spelling (apply_deep_dive_fixes.uk_law_key)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "scripts"))

from apply_deep_dive_fixes import uk_law_key  # noqa: E402
from app.ingestion.foreign import uk_nation  # noqa: E402


def test_devolved_types_decide_the_nation():
    assert uk_nation("ssi/2021/410") == "UK-SCT"
    assert uk_nation("asp/2024/13") == "UK-SCT"
    assert uk_nation("wsi/2010/2880") == "UK-WLS"
    assert uk_nation("asc/2023/2") == "UK-WLS"
    assert uk_nation("nisr/2022/33") == "UK-NIR"


def test_uk_instrument_by_title_then_extent():
    # Title wins: the England plates/polystyrene ban extends to E+W but applies in England only.
    assert uk_nation("uksi/2023/982", "The Environmental Protection (Plastic Plates etc.) (England) "
                     "Regulations 2023", "E+W") == "UK-ENG"
    assert uk_nation("uksi/2024/1332", "The Packaging Regulations 2024", "E+W+S+N.I.") is None
    assert uk_nation("uksi/2000/1", "Some Order", "E") == "UK-ENG"
    assert uk_nation("uksi/2000/1", "The Waste (England and Wales) Regulations", "E+W") is None


def test_uk_law_key_reads_every_spelling():
    key = ("uksi", "2023", "982")
    for s in ("SI 2023/982", "SI 2023 No. 982", "uksi/2023/982", "UK:leggov:uksi/2023/982",
              "https://www.legislation.gov.uk/uksi/2023/982/made"):
        assert uk_law_key(s) == key, s
    assert uk_law_key("2023 asc 2") == uk_law_key("asc/2023/2") == ("asc", "2023", "2")
    assert uk_law_key("S.R. 2013 No. 4") == ("nisr", "2013", "4")
    assert uk_law_key("Ley 21.100") is None

"""FAOLEX garbled-text guard: skip PDFs whose text layer extracts as glyph ids or font mojibake."""
from app.ingestion.foreign import _garbled_reason


def test_glyph_ids_are_garbled():
    text = "52/10/12/60/7/56/3 /0/1/2/3/4/5/i255/7/8/9/10/1/11/12/5/i255/5/i255/5/13/2/13/9 " * 40
    assert _garbled_reason(text, "RS") == "mostly_non_letters"


def test_greek_font_mojibake_is_garbled():
    text = "06<p10 (3} TOU 6p8pou 3 TOU nepf Karn8toewc; OTfl BouÀf TWV AvTmpooWnwv TWV Kavov1oµciJv " * 30
    assert _garbled_reason(text, "CY") == "no_greek_and_not_english"


def test_real_greek_passes():
    text = "Άρθρο 20 Κυρώσεις σε βάρος των υπόχρεων φορέων του άρθρου 53 του νόμου για τα απόβλητα. " * 30
    assert _garbled_reason(text, "GR") is None


def test_english_translation_of_greek_law_passes():
    text = "The producer shall register with the competent authority and shall report the quantities of packaging. " * 30
    assert _garbled_reason(text, "CY") is None


def test_thai_with_english_passes():
    text = "ได้รับการรับรองในการประชุมรัฐมนตรีอาเซียน Special ASEAN Ministerial Meeting on Marine Debris " * 30
    assert _garbled_reason(text, "TH") is None


def test_latin_country_not_script_checked():
    text = "Il produttore è tenuto a garantire la raccolta e il riciclaggio degli imballaggi. " * 30
    assert _garbled_reason(text, "IT") is None


def test_title_dedup_matches_reworded_same_law():
    from app.ingestion.foreign import _same_law_title, _title_key
    assert _same_law_title(_title_key("Law on packaging management and packaging waste (North Macedonia)"),
                           _title_key("Law on packaging and packaging waste management."))


def test_title_dedup_keeps_distinct_laws():
    from app.ingestion.foreign import _same_law_title, _title_key as k
    assert not _same_law_title(k("Waste Action Plan 2020-2025"), k("Waste Action Plan 2026-2028"))
    assert not _same_law_title(k("Law on waste management"), k("Law amending the Law on waste management"))
    assert not _same_law_title(k("Law on batteries"), k("Regulation on batteries"))
    assert not _same_law_title(k("Solid Waste and Public Cleansing Management Corporation Act, 2007 (Act No. 673)"),
                               k("Solid Waste and Public Cleansing Management Act 2007 (Act 672)"))


def test_classifier_text_mismatch_flag():
    from app.classification.pipeline import _TEXT_MISMATCH_RE as r
    assert r.search("the excerpt concerns defense-sector registration fees, not the experimental "
                    "'Mangiaplastica' program referenced in the title.")
    assert not r.search("Requires producers to register and report packaging placed on the market.")

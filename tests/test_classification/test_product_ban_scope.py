"""Sale / single-use bans are in scope (founder decision 2026-12-16)."""
from app.classification.haiku_classifier import SYSTEM_PROMPT_TEMPLATE, TRACKED_INSTRUMENTS, USER_TEMPLATE
from app.classification.federal_classifier import _VALID_INSTRUMENTS
from app.classification.keywords import KeywordFilter


def test_bans_count_in_scope_on_the_tag_alone():
    assert {"product_ban", "disposal_ban"} <= TRACKED_INSTRUMENTS


def test_product_ban_is_in_both_classifier_vocabularies():
    assert '"product_ban"' in USER_TEMPLATE
    assert "product_ban" in _VALID_INSTRUMENTS


def test_prompt_draws_the_litter_and_sanitation_line():
    assert "MARKET-ACCESS RESTRICTIONS" in SYSTEM_PROMPT_TEMPLATE
    assert "anti-littering" in SYSTEM_PROMPT_TEMPLATE
    assert "sanitation" in SYSTEM_PROMPT_TEMPLATE


def test_rescue_net_catches_bag_and_single_use_titles_in_several_languages():
    kf = KeywordFilter()
    for title in ("Edmonton Charter Bylaw 20117, Single-use Item Reduction Bylaw",
                  "Lei 9.529: substituição de saco plástico de lixo e de sacola plástica",
                  "Peraturan Wali Kota tentang pengurangan penggunaan kantong plastik",
                  "Interdiction des sacs en plastique à usage unique",
                  "Ordinance banning carry-out bags at retail stores"):
        assert kf.strong_signal(title), title


def test_a_charge_alone_is_an_incentive_not_a_ban():
    from app.classification.haiku_classifier import drop_ban_tag_for_charge_only as f
    assert f(["incentives", "product_ban"], "Chicago Checkout Bag Tax", "Mandatory charge on checkout bags") == ["incentives"]
    assert f(["incentives", "product_ban"], "The Single Use Carrier Bags Charge (Wales) Regulations 2010", "") == ["incentives"]
    # a ban plus a charge keeps both
    assert f(["product_ban", "incentives"], "Reduction of Checkout Bags", "Bans thin plastic bags and imposes a charge") == ["product_ban", "incentives"]
    # no incentives tag: untouched
    assert f(["product_ban"], "Plastic bag fee", "") == ["product_ban"]

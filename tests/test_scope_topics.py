"""Every foreign adapter follows the one scope-topic approach (app/ingestion/scope_topics.py)."""
import app.ingestion.foreign as F
from app.ingestion import scope_topics as S


def test_every_adapter_has_a_discovery_mode():
    for key in F.FOREIGN_CLIENTS:
        assert S.mode(key) in ("topic_search", "category", "seed"), key


def test_topic_search_adapters_account_for_every_topic():
    for key in list(S.DISCOVERY) + list(S.SHARED):
        assert not S.gaps(key), f"{key} leaves topics with no terms and no reason: {S.gaps(key)}"


def test_na_entries_carry_a_reason():
    for key, topics in S.DISCOVERY.items():
        for topic, v in topics.items():
            assert topic in S.TOPICS, f"{key}: unknown topic {topic}"
            if isinstance(v, S.NA):
                assert len(v.reason) > 15, f"{key}/{topic}: reason too short"


def test_adapter_term_constants_come_from_the_map():
    pairs = {"JP_DISCOVERY_KEYWORDS": "JP", "DE_DISCOVERY_TERMS": "DE", "NL_DISCOVERY_TERMS": "NL",
             "PL_DISCOVERY_TERMS": "PL", "SE_DISCOVERY_TERMS": "SE", "UK_DISCOVERY_TERMS": "UK",
             "KR_DISCOVERY_TERMS": "KR", "CN_DISCOVERY_TERMS": "CN", "AU_FED_TERMS": "AU",
             "CA_BC_TERMS": "CA_BC", "BR_CAMARA_TERMS": "BR_CAMARA", "RU_TITLE_QUERIES": "RU"}
    for const, key in pairs.items():
        assert list(getattr(F, const)) == S.discovery_terms(key), const


def test_topic_search_keys_are_real_adapters():
    keys = set(F.FOREIGN_CLIENTS)
    for key in S.SHARED:
        assert key in keys, key
    for key in S.DISCOVERY:
        assert key in keys or key in S.SHARED.values(), key


def test_leap_filter_covers_beyond_packaging():
    for title in ("Waste Electrical and Electronic Equipment Regulations", "Batteries Act",
                  "Regulation on food waste", "Tyre stewardship", "Textile recovery decree"):
        assert S.LEAP_TOPIC_RE.search(title), title

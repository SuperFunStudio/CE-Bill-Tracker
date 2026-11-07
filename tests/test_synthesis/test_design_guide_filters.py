"""Design guide: review-preserving persist, grounded scope tags, packaging filter, admin patch rules."""
import importlib.util
import json
from datetime import datetime, timezone
from pathlib import Path
from types import SimpleNamespace

import pytest
from fastapi import HTTPException

from app.api.admin_design import apply_patch, apply_review, validate_patch
from app.synthesis.design_filter import build_guide, jurisdiction_code
from app.synthesis.design_scope import derive_scope, normalize_tags, validate_tags
from app.synthesis.design_store import plan_persist, signal_key


def _sig(bill_id=1, lever="design_for_recycling", ob="required", excerpt="Packaging must be recyclable",
         action="Make it recyclable"):
    return SimpleNamespace(bill_id=bill_id, lever=lever, obligation_type=ob, design_action=action,
                           source_excerpt=excerpt, threshold_value=None, threshold_unit=None, confidence=0.9)


# ── signal_key / plan_persist ─────────────────────────────────────────────────────────────────

def test_signal_key_matches_migration_053():
    path = Path(__file__).parents[2] / "alembic" / "versions" / "053_design_signal_review_and_scope.py"
    spec = importlib.util.spec_from_file_location("m053", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    args = (12, "recycled_content", "required", "  At least 30%\n post-consumer   content ")
    assert mod._key(*args) == signal_key(*args)


def test_signal_key_ignores_whitespace_and_case():
    assert signal_key(1, "l", "o", "Must  be\nRecyclable") == signal_key(1, "l", "o", "must be recyclable")


def test_rerun_keeps_existing_row_and_supersedes_vanished():
    keep = _sig(excerpt="Packaging must be recyclable")
    gone_key = signal_key(1, "labeling_marking", "required", "Label it")
    existing = [
        {"id": 10, "bill_id": 1, "signal_key": signal_key(1, keep.lever, keep.obligation_type, keep.source_excerpt),
         "superseded_at": None},
        {"id": 11, "bill_id": 1, "signal_key": gone_key, "superseded_at": None},
    ]
    new = _sig(excerpt="Use 30% recycled content", lever="recycled_content")
    plan = plan_persist(existing, [keep, new], [1], "m")
    assert [rid for rid, _ in plan.updates] == [10]  # same row updated, review fields untouched
    assert plan.supersede_ids == [11]                # never deleted
    assert len(plan.inserts) == 1 and plan.inserts[0]["lever"] == "recycled_content"


def test_unprocessed_bills_are_left_alone():
    existing = [{"id": 5, "bill_id": 2, "signal_key": "x", "superseded_at": None}]
    assert plan_persist(existing, [], [1], "m").supersede_ids == []


def test_duplicate_keys_collapse():
    s = _sig()
    k = signal_key(1, s.lever, s.obligation_type, s.source_excerpt)
    existing = [{"id": 1, "bill_id": 1, "signal_key": k, "superseded_at": None},
                {"id": 2, "bill_id": 1, "signal_key": k, "superseded_at": None}]
    plan = plan_persist(existing, [s, _sig()], [1], "m")
    assert [rid for rid, _ in plan.updates] == [1]
    assert plan.supersede_ids == [2]
    assert plan.duplicates_dropped == 1


def test_superseded_row_revives_when_signal_returns():
    s = _sig()
    k = signal_key(1, s.lever, s.obligation_type, s.source_excerpt)
    existing = [{"id": 3, "bill_id": 1, "signal_key": k, "superseded_at": datetime.now(timezone.utc)}]
    plan = plan_persist(existing, [s], [1], "m")
    assert [rid for rid, _ in plan.updates] == [3] and not plan.inserts


# ── scope tagging ───────────────────────────────────────────────────────────────────────────

SIGS = [{"id": 1, "source_excerpt": "Single-use plastic cups and lids shall contain 20% recycled plastic"},
        {"id": 2, "source_excerpt": "All covered material must be recyclable"}]


def test_tags_need_verbatim_evidence():
    raw = {"tags": [
        {"id": 1, "domain": "packaging",
         "materials": [{"tag": "plastic", "evidence": "recycled plastic"}],
         "forms": [{"tag": "cup", "evidence": "cups and lids"}, {"tag": "bottle", "evidence": "bottles"}]},
        {"id": 2, "domain": "packaging", "materials": [], "forms": []},
    ]}
    out = {t.signal_id: t for t in validate_tags(raw, SIGS, "Packaging Act")}
    assert out[1].materials == ["plastic"] and out[1].forms == ["cup"] and out[1].dropped == 1
    assert out[1].scope == "form"
    assert out[2].scope == "general"


def test_title_counts_as_evidence_and_unknown_tags_drop():
    raw = {"tags": [{"id": 2, "domain": "packaging",
                     "materials": [{"tag": "glass", "evidence": "glass"}, {"tag": "unobtanium", "evidence": "bags"}],
                     "forms": [{"tag": "bag", "evidence": "carryout bags"}]}]}
    [t] = validate_tags(raw, SIGS, "Carryout Bags and Glass Act")
    assert t.materials == ["glass"] and t.forms == ["bag"] and t.dropped == 1


def test_product_signals_get_no_packaging_tags():
    raw = {"tags": [{"id": 1, "domain": "product", "materials": [{"tag": "plastic", "evidence": "plastic"}]}]}
    [t] = validate_tags(raw, SIGS, None)
    assert t.domain == "product" and t.materials == [] and t.scope == "general"


def test_bad_domain_and_unknown_ids_skipped():
    raw = {"tags": [{"id": 1, "domain": "maybe"}, {"id": 99, "domain": "packaging"}]}
    assert validate_tags(raw, SIGS, None) == []


def test_broad_material_lists_are_general():
    assert normalize_tags(["paper", "glass", "metal", "plastic"], []) == ([], [])
    assert normalize_tags(["paper", "glass"], []) == (["paper", "glass"], [])
    assert derive_scope(["plastic"], []) == "material"


# ── filter ──────────────────────────────────────────────────────────────────────────────────

def _row(i, lever="design_for_recycling", mats=(), forms=(), scope=None, j="FR", status="enacted",
         review="unreviewed"):
    mats, forms = list(mats), list(forms)
    return {"id": i, "bill_id": i, "lever": lever, "obligation_type": "required", "design_action": f"a{i}",
            "corrected_action": None, "source_excerpt": "x", "threshold_value": None, "threshold_unit": None,
            "confidence": 0.8, "materials": mats, "forms": forms, "scope": scope or derive_scope(mats, forms),
            "review_status": review, "bill_number": f"B{i}", "bill_title": "t", "law_status": status,
            "jurisdiction": j}


ROWS = [
    _row(1),                                         # general
    _row(2, mats=["plastic"]),                       # plastic only
    _row(3, mats=["glass"]),                         # glass only
    _row(4, mats=["plastic"], forms=["bag"]),        # plastic bags
    _row(5, mats=["paper"], forms=["cup"], j="US-CA"),
    _row(6, status="introduced"),                    # not law
]


def _ids(g):
    return {"general": {s["id"] for lv in g["levers"] for s in lv["general"]},
            "specific": {s["id"] for lv in g["levers"] for s in lv["specific"]}}


def test_no_filter_shows_everything_enacted_split():
    ids = _ids(build_guide(ROWS))
    assert ids == {"general": {1}, "specific": {2, 3, 4, 5}}


def test_material_filter_keeps_general_and_matching():
    ids = _ids(build_guide(ROWS, materials=["plastic"]))
    assert ids == {"general": {1}, "specific": {2, 4}}  # plastic bags still shown when no form filter


def test_form_filter_excludes_other_forms():
    ids = _ids(build_guide(ROWS, materials=["plastic"], forms=["bottle"]))
    assert ids == {"general": {1}, "specific": {2}}  # bag rule is not about bottles


def test_market_filter_and_status():
    g = build_guide(ROWS, markets=["us-ca"])
    assert _ids(g) == {"general": set(), "specific": {5}}
    assert 6 in _ids(build_guide(ROWS, law_status="all"))["general"]


def test_reviewed_only_and_corrected_wording():
    rows = [_row(1, review="corrected"), _row(2, mats=["plastic"])]
    rows[0]["corrected_action"] = "Fixed wording"
    g = build_guide(rows, reviewed_only=True)
    [lv] = g["levers"]
    assert [s["action"] for s in lv["general"]] == ["Fixed wording"] and lv["specific"] == []
    assert g["coverage"]["reviewed"] == 1


def test_facets_ignore_filters():
    g = build_guide(ROWS, materials=["glass"])
    counts = {f["key"]: f["count"] for f in g["facets"]["materials"]}
    assert counts["plastic"] == 2 and counts["glass"] == 1


def test_jurisdiction_code():
    assert jurisdiction_code("US", "CA") == "US-CA"
    assert jurisdiction_code("CA", "CA") == "CA"  # Canada
    assert jurisdiction_code("EU", "EU") == "EU"


# ── admin review rules ──────────────────────────────────────────────────────────────────────

def _model(**kw):
    base = dict(review_status="unreviewed", reviewed=False, reviewed_by=None, reviewed_at=None,
                corrected_action=None, review_note=None, domain="packaging", materials=["plastic"],
                forms=[], scope="material", scope_tagged_at=None, scope_model="haiku")
    base.update(kw)
    return SimpleNamespace(**base)


def test_correction_requires_wording():
    with pytest.raises(HTTPException):
        validate_patch({"review_status": "corrected"})
    with pytest.raises(HTTPException):
        validate_patch({"forms": ["spaceship"]})
    validate_patch({"review_status": "corrected", "corrected_action": "ok"})


def test_patch_retags_and_records_reviewer():
    s = _model()
    apply_patch(s, {"forms": ["bottle"], "review_status": "approved"}, "me@x")
    assert s.scope == "form" and s.scope_model == "human"
    assert s.review_status == "approved" and s.reviewed is True and s.reviewed_by == "me@x"


def test_product_domain_clears_tags_and_reset_clears_reviewer():
    s = _model(review_status="corrected", corrected_action="w", reviewed=True, reviewed_by="me@x")
    apply_patch(s, {"domain": "product"}, "me@x")
    assert s.materials == [] and s.scope == "general"
    apply_review(s, "unreviewed", "me@x")
    assert s.reviewed is False and s.reviewed_by is None and s.corrected_action is None


def test_lever_refile_and_corrected_threshold_hidden():
    with pytest.raises(HTTPException):
        validate_patch({"lever": "not_a_lever"})
    s = _model(lever="recycled_content")
    apply_patch(s, {"lever": "design_for_recycling", "review_status": "corrected",
                    "corrected_action": "Meet a 65% plastic recycling rate by 2032."}, "me@x")
    assert s.lever == "design_for_recycling" and s.corrected_action.startswith("Meet")
    r = _row(1, lever="design_for_recycling", review="corrected")
    r.update(corrected_action="Meet a 65% plastic recycling rate by 2032.", threshold_value=65.0,
             threshold_unit="percent_pcr")
    [lv] = build_guide([r])["levers"]
    sig = lv["general"][0]
    assert sig["action"].startswith("Meet") and sig["threshold_value"] is None


def test_persist_never_touches_lever_or_review():
    s = _sig(lever="recycled_content")
    k = signal_key(1, s.lever, s.obligation_type, s.source_excerpt)
    plan = plan_persist([{"id": 7, "bill_id": 1, "signal_key": k, "superseded_at": None}], [s], [1], "m")
    [(rid, fields)] = plan.updates
    assert rid == 7 and not {"lever", "review_status", "corrected_action", "materials", "forms"} & fields.keys()


# ── Cost panel (app/synthesis/design_costs.py) ─────────────────────────────────────────────

from app.synthesis.design_costs import build_costs, law_costs  # noqa: E402


def test_law_costs_none_when_nothing_present():
    assert law_costs({"penalties": {"status": "absent"}, "fee_amounts": {"rates": [], "status": "absent"}}) is None
    assert law_costs(None) is None
    assert law_costs("not json") is None


def test_law_costs_penalty_without_amount_drops_currency():
    c = law_costs({"penalties": {"status": "present", "max_amount": None, "currency": "EUR", "source_excerpt": "x"}})
    assert c["penalty"] == {"max_amount": None, "currency": None, "per": None, "excerpt": "x"}


def test_law_costs_fees_split_stated_and_unstated():
    c = law_costs({"fee_amounts": {"status": "present", "rates": [
        {"basis": "per_unit", "amount": 0.15, "currency": "EUR", "material": "bottles"},
        {"basis": "per_unit", "amount": None, "currency": "EUR", "material": "set by Minister"},
    ]}})
    assert c["fees"]["rates"] == [{"amount": 0.15, "currency": "EUR", "basis": "per_unit", "material": "bottles"}]
    assert c["fees"]["amount_set_elsewhere"] is False
    only_unstated = law_costs({"fee_amounts": {"status": "present", "rates": [{"amount": None}]}})
    assert only_unstated["fees"]["amount_set_elsewhere"] is True


def test_law_costs_ignores_bad_amounts():
    c = law_costs({"penalties": {"status": "present", "max_amount": True},
                   "fee_amounts": {"status": "present", "rates": [{"amount": "12"}, {"amount": -3}, "junk"]}})
    assert c["penalty"]["max_amount"] is None
    assert c["fees"]["rates"] == [] and c["fees"]["amount_set_elsewhere"] is True


def test_build_costs_groups_and_orders_markets():
    pen = {"penalties": {"status": "present", "max_amount": 1000, "currency": "EUR", "per": "violation"}}
    eco = {"eco_modulation": {"status": "present", "criteria": ["recyclability", " "]}}
    laws = [
        {"bill_id": 1, "jurisdiction": "FR", "compliance_details": pen},
        {"bill_id": 2, "jurisdiction": "FR", "compliance_details": eco},
        {"bill_id": 3, "jurisdiction": "US-CA", "compliance_details": json.dumps(pen)},
        {"bill_id": 4, "jurisdiction": "DE", "compliance_details": {}},
    ]
    out = build_costs(laws)
    assert out["summary"] == {"laws": 4, "with_penalty": 2, "with_penalty_amount": 2, "with_fees": 0,
                              "with_eco_modulation": 1, "facts": 3, "reviewed": 0}
    assert [m["jurisdiction"] for m in out["markets"]] == ["FR", "US-CA"]
    assert [l["bill_id"] for l in out["markets"][0]["laws"]] == [1, 2]
    assert out["markets"][0]["laws"][1]["eco_modulation"]["criteria"] == ["recyclability"]
    # Selected markets lead.
    assert [m["jurisdiction"] for m in build_costs(laws, ["us-ca"])["markets"]] == ["US-CA", "FR"]


# ── Cost reviews (law_cost_review, migration 054) ──────────────────────────────────────────

from app.api.admin_costs import filter_items, queue_items  # noqa: E402
from app.synthesis.design_costs import fact_hash, normalize_correction, review_state, reviewed_fact  # noqa: E402

PEN_CD = {"penalties": {"status": "present", "max_amount": 50000, "currency": "USD", "per": "day", "source_excerpt": "q"}}


def test_review_state_approval_lapses_when_extraction_changes():
    ex = law_costs(PEN_CD)["penalty"]
    approved = {"review_status": "approved", "extracted_hash": fact_hash(ex)}
    assert review_state(ex, approved) == "approved"
    changed = {**ex, "max_amount": 10000.0}
    assert review_state(changed, approved) == "stale"
    assert reviewed_fact(changed, approved)["reviewed"] is False
    # Corrections and rejections stand regardless of re-extraction.
    assert review_state(changed, {"review_status": "corrected", "extracted_hash": "x", "corrected": {}}) == "corrected"
    assert review_state(None, None) == "unreviewed"


def test_reviewed_fact_correction_keeps_excerpt_and_rejection_hides():
    ex = law_costs(PEN_CD)["penalty"]
    cor = {"review_status": "corrected", "corrected": {"max_amount": 10000.0, "currency": "USD", "per": "day"}}
    out = reviewed_fact(ex, cor)
    assert out["max_amount"] == 10000.0 and out["excerpt"] == "q" and out["reviewed"] is True
    assert reviewed_fact(ex, {"review_status": "rejected"}) is None
    # A reviewer can add a fact the extractor missed.
    added = reviewed_fact(None, {"review_status": "corrected", "corrected": {"criteria": ["recyclability"]}})
    assert added["criteria"] == ["recyclability"] and added["excerpt"] is None


def test_build_costs_applies_reviews():
    laws = [{"bill_id": 1, "jurisdiction": "US-CA", "compliance_details": PEN_CD}]
    ex = law_costs(PEN_CD)["penalty"]
    out = build_costs(laws, reviews={(1, "penalty"): {"review_status": "approved", "extracted_hash": fact_hash(ex)}})
    assert out["summary"]["facts"] == 1 and out["summary"]["reviewed"] == 1
    assert out["markets"][0]["laws"][0]["penalty"]["reviewed"] is True
    gone = build_costs(laws, reviews={(1, "penalty"): {"review_status": "rejected"}})
    assert gone["markets"] == [] and gone["summary"]["with_penalty"] == 0


def test_normalize_correction_validates():
    assert normalize_correction("penalty", {"max_amount": 10000, "currency": "usd", "per": "day"}) == \
        {"max_amount": 10000.0, "currency": "USD", "per": "day"}
    assert normalize_correction("penalty", {"max_amount": None, "currency": "USD"})["currency"] is None
    assert normalize_correction("fees", {"rates": []})["amount_set_elsewhere"] is True
    for field, bad in [("penalty", {"max_amount": -1}), ("penalty", {"per": "week"}), ("penalty", {"max_amount": 1, "currency": "dollars"}),
                       ("fees", {"rates": [{"amount": None}]}), ("fees", {"rates": [{"amount": 1, "basis": "per_kg"}]}),
                       ("eco_modulation", {"criteria": [" "]}), ("other", {})]:
        with pytest.raises(ValueError):
            normalize_correction(field, bad)


def test_queue_items_and_filters():
    laws = [
        {"bill_id": 1, "bill_number": "SB-54", "jurisdiction": "US-CA", "compliance_details": PEN_CD},
        {"bill_id": 2, "bill_number": "X", "jurisdiction": "FR",
         "compliance_details": {"eco_modulation": {"status": "present", "criteria": ["a"]}}},
        {"bill_id": 3, "bill_number": "Y", "jurisdiction": "DE", "compliance_details": {}},
    ]
    ex = law_costs(PEN_CD)["penalty"]
    items = queue_items(laws, {(1, "penalty"): {"review_status": "approved", "extracted_hash": fact_hash(ex)}})
    assert [i["bill_id"] for i in items] == [1, 2]
    assert [i["bill_id"] for i in filter_items(items, state="unreviewed", field=None, jurisdiction=None, q=None)] == [2]
    assert [i["bill_id"] for i in filter_items(items, state="approved", field=None, jurisdiction=None, q=None)] == [1]
    assert [i["bill_id"] for i in filter_items(items, state=None, field="eco_modulation", jurisdiction=None, q=None)] == [2]
    assert [i["bill_id"] for i in filter_items(items, state=None, field=None, jurisdiction="us-ca", q="sb")] == [1]

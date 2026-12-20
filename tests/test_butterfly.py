"""Butterfly step placement: the 2026-10-23 methodology decisions, pinned."""
from app.classification.butterfly import butterfly_steps, remanufacturing_evidence


def _bill(**kw):
    base = {"title": "", "ai_summary": "", "instrument_types": [], "material_categories": [],
            "adjacency": None, "compliance_details": None}
    return {**base, **kw}


def test_instruments_place_directly():
    steps = butterfly_steps(_bill(instrument_types=["epr", "right_to_repair"]))
    assert steps == {"collect": "instrument", "maintain": "instrument"}


def test_recycling_target_goes_to_recycle_not_content():
    details = {"collection_targets": {"status": "present", "source_excerpt": "65% of packaging waste shall be recycled",
                                      "targets": [{"material": "all packaging", "percent": 65}]}}
    steps = butterfly_steps(_bill(compliance_details=details))
    assert steps.get("recycle") == "extraction"
    assert "content" not in steps


def test_pure_collection_rate_is_not_recycling():
    details = {"collection_targets": {"status": "present", "source_excerpt": "a collection rate of 45% by weight",
                                      "targets": [{"material": "portable batteries", "percent": 45, "basis": "weight"}]}}
    assert "recycle" not in butterfly_steps(_bill(compliance_details=details))


def test_content_minimum_goes_to_content():
    details = {"recycled_content": {"status": "present", "minimums": [{"material": "PET bottles", "percent": 25}]}}
    assert butterfly_steps(_bill(compliance_details=details)).get("content") == "extraction"


def test_secondary_material_targets_split_by_what_they_govern():
    recovery = {"remanufacturing": {"status": "present", "source_excerpt": "Wiederverwendung und Verwertung",
                                    "secondary_material_targets": [{"material": "ELV components reuse and recovery", "percent": 85}]}}
    content = {"remanufacturing": {"status": "present", "source_excerpt": "",
                                   "secondary_material_targets": [{"material": "EPA-designated items (recovered materials content)"}]}}
    assert butterfly_steps(_bill(compliance_details=recovery)).get("recycle") == "extraction"
    assert butterfly_steps(_bill(compliance_details=content)).get("content") == "extraction"


def test_remanufacturing_needs_a_quote_that_names_it():
    named = {"remanufacturing": {"status": "present", "source_excerpt": "pièces issues de l'économie circulaire"}}
    targets_only = {"remanufacturing": {"status": "present", "source_excerpt": "Art. 32 Abs. 2 Buchstabe g",
                                        "secondary_material_targets": []}}
    assert remanufacturing_evidence(named)
    assert remanufacturing_evidence(targets_only) is None


def test_plain_reuse_wording_is_not_refurbishing():
    # Waste-hierarchy definitions in ELV / WEEE law say "re-use" or "preparing for re-use" in every language.
    for quote in ("'re-use' means any operation by which components are used again",
                  "preparing for re-use of waste electrical equipment",
                  "Vorbereitung zur Wiederverwendung", "reutilización de envases", "再使用"):
        assert remanufacturing_evidence({"remanufacturing": {"status": "present", "source_excerpt": quote}}) is None
    for quote in ("remanufactured parts", "produits reconditionnés", "再製造部品"):
        assert remanufacturing_evidence({"remanufacturing": {"status": "present", "source_excerpt": quote}})


def test_passport_counts_only_when_required():
    required = {"digital_product_passport": {"status": "present", "dpp_required": True}}
    manifest = {"digital_product_passport": {"status": "present", "dpp_required": False,
                                             "source_excerpt": "electronic waste transfer note"}}
    assert butterfly_steps(_bill(compliance_details=required))["design"] == "extraction"
    assert "design" not in butterfly_steps(_bill(compliance_details=manifest))


def test_compostable_items_are_not_composting_law():
    assert "compost" not in butterfly_steps(_bill(title="Checkout bag ban; compostable bags allowed"))
    assert butterfly_steps(_bill(title="Mandatory commercial composting"))["compost"] == "keyword"


def test_farm_equipment_repair_is_not_farming():
    steps = butterfly_steps(_bill(title="Right to Repair Farm Equipment", instrument_types=["right_to_repair"]))
    assert "farm" not in steps and steps["maintain"] == "instrument"
    assert "farm" not in butterfly_steps(_bill(title="Solar farm decommissioning"))
    assert butterfly_steps(_bill(material_categories=["agriculture"]))["farm"] == "material"


def test_product_design_lands_on_manufacturer():
    eco = {"eco_modulation": {"status": "present", "criteria": ["recyclability"]}}
    assert butterfly_steps(_bill(compliance_details=eco))["design"] == "extraction"
    dpp = {"digital_product_passport": {"status": "present", "dpp_required": True}}
    assert butterfly_steps(_bill(compliance_details=dpp))["design"] == "extraction"
    assert butterfly_steps(_bill(title="Décret 2020-1757 — indice de réparabilité"))["design"] == "keyword"
    assert "design" not in butterfly_steps(_bill(compliance_details={"eco_modulation": {"status": "absent"}}))


def test_by_products_land_on_cascades():
    assert butterfly_steps(_bill(adjacency="by_products"))["cascade"] == "by_products"
    assert butterfly_steps(_bill(title="Tax credit for food donation"))["cascade"] == "keyword"


def test_sharing_instrument_lands_on_share():
    assert butterfly_steps(_bill(instrument_types=["sharing"])) == {"share": "instrument"}


def test_share_keyword_names_the_scheme_not_any_sharing_platform():
    car = _bill(title="Peer-to-Peer Car Sharing Program Act")
    paas = _bill(ai_summary="Encourages product-as-a-service models and tool libraries.")
    assert butterfly_steps(car).get("share") == "keyword"
    assert butterfly_steps(paas).get("share") == "keyword"
    # Chinese EPR plans name the national credit-information sharing platform; that is not sharing law.
    credit = _bill(ai_summary="Violators are listed on the national credit information sharing platform.")
    data = _bill(title="An Act concerning revenue sharing and data sharing agreements")
    assert "share" not in butterfly_steps(credit)
    assert "share" not in butterfly_steps(data)
    # A modal-share target ("bicycle share of trips") is not bike-sharing.
    modal = _bill(ai_summary="Sets a national target of a 9% bicycle share of trips by 2024.")
    assert "share" not in butterfly_steps(modal)

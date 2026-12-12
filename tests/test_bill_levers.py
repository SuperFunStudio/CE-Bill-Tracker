"""app/synthesis/bill_levers.py: a law's structured extraction -> the Design Guide levers it asks for."""
from app.synthesis.bill_levers import LEVERS, levers_for


def test_empty_and_absent():
    assert levers_for(None) == []
    assert levers_for({"labeling": {"status": "absent"}}) == []


def test_sections_map_to_levers():
    d = {
        "labeling": {"status": "present"},
        "repairability": {"status": "present"},
        "reuse_refill": {"status": "present"},
        "recycled_content": {"status": "present"},
    }
    assert levers_for(d) == ["recycled_content", "reuse_refill", "labeling_marking", "repairability_durability"]


def test_bans_split_substances_from_materials():
    d = {"bans_restrictions": {"status": "present", "items": [
        {"target": "PFAS in apparel", "type": "material_restriction"},
        {"target": "single-use plastic bags", "type": "sales_ban"},
    ]}}
    assert levers_for(d) == ["toxics_elimination", "material_restriction"]


def test_eco_modulation_criteria():
    d = {"eco_modulation": {"status": "present", "criteria": ["durability", "use of post-consumer recycled content"]}}
    assert levers_for(d) == ["recycled_content", "repairability_durability"]
    # Present but no legible criteria: still a fee on end-of-life design.
    assert levers_for({"eco_modulation": {"status": "present", "criteria": []}}) == ["design_for_recycling"]


def test_keys_match_the_guide():
    import json
    import pathlib
    import re
    ts = (pathlib.Path(__file__).resolve().parents[1] / "dashboard-next/src/data/designGuideTeaser.ts").read_text(encoding="utf-8")
    keys = set(re.findall(r'"lever": "([a-z_]+)"', ts))
    assert set(LEVERS) == keys, json.dumps(sorted(keys))

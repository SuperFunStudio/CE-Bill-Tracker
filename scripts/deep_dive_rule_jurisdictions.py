"""Give each deep-dive rule below the national level its jurisdiction code (Wave 0, step 5 of
docs/SUBNATIONAL_CITY_EXPANSION_PLAN.md), so the adapter backlog can rank state and city work directly
instead of reading `reach: "city"`, which the dives use for anything narrower than the country.

    venv/Scripts/python scripts/deep_dive_rule_jurisdictions.py            # write the sidecar, print the review list

Writes data/deep_dives/rule_jurisdictions.json: one entry per rule, keyed "<dive>|<jurisdiction key>|<rule
name>", with the code (ISO 3166-2 with our country prefix for a state or province, "<state>-<CITY>" for a
city) or null where the rule is national after all. The published research.json files are not edited.

Codes come from PLACES, matched against the rule's name and reach note, longest name first. A city-reach rule
naming no place, or two places at the same level, is listed for review and left without a code; add a line to
OVERRIDES to settle it. Rerun after each dive.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SAVED = ROOT / "data" / "deep_dives"
OUT = SAVED / "rule_jurisdictions.json"

# (place as written in the dives, code). City-states and capital territories are state-level codes
# (MX-CMX, AR-C, BE-BRU, AT-9, ID-JK, PK-IS, VN-HN, BR-DF, US-DC, CH-BS), per the plan.
PLACES = [
    ("Dubai", "AE-DU"), ("Abu Dhabi", "AE-AZ"),
    ("Ciudad Autónoma de Buenos Aires", "AR-C"), ("CABA", "AR-C"),
    ("Buenos Aires Province", "AR-B"), ("Buenos Aires province", "AR-B"), ("Provincia de Buenos Aires", "AR-B"),
    ("Chaco", "AR-H"),
    ("Vienna", "AT-9"), ("Upper Austria", "AT-4"),
    ("Darwin", "AU-NT-DARWIN"), ("Hobart", "AU-TAS-HOBART"),
    ("City of Brussels", "BE-BRU-BRUXELLES"), ("Brussels-Capital Region", "BE-BRU"), ("Brussels Region", "BE-BRU"),
    ("Flanders", "BE-VLG"), ("Flemish Region", "BE-VLG"), ("Wallonia", "BE-WAL"), ("Walloon Region", "BE-WAL"),
    ("La Paz department", "BO-L"),
    ("São Paulo city", "BR-SP-SAOPAULO"), ("São Paulo municipality", "BR-SP-SAOPAULO"),
    ("Distrito Federal", "BR-DF"), ("Federal District", "BR-DF"), ("Rio de Janeiro state", "BR-RJ"),
    ("Edmonton", "CA-AB-EDMONTON"), ("Calgary", "CA-AB-CALGARY"), ("Toronto", "CA-ON-TORONTO"),
    ("Montréal", "CA-QC-MONTREAL"), ("Regina", "CA-SK-REGINA"), ("Vancouver", "CA-BC-VANCOUVER"),
    ("canton of Geneva", "CH-GE"), ("City of Geneva", "CH-GE-GENEVE"), ("Ville de Genève", "CH-GE-GENEVE"),
    ("Basel-Stadt", "CH-BS"), ("City of Basel", "CH-BS"),
    ("City of Bern", "CH-BE-BERN"), ("Canton of Bern", "CH-BE"), ("canton of Bern", "CH-BE"),
    ("Hainan", "CN-HI"),
    ("Potsdam", "DE-BB-POTSDAM"),
    ("Red Sea Governorate", "EG-BA"),
    ("Jakarta", "ID-JK"), ("Bali", "ID-BA"),
    ("Maharashtra", "IN-MH"), ("Tamil Nadu", "IN-TN"), ("Kerala", "IN-KL"),
    ("Yangon", "MM-06-YANGON"),
    ("Estado de México", "MX-MEX"), ("Zapopan", "MX-JAL-ZAPOPAN"), ("Tijuana", "MX-BCN-TIJUANA"),
    ("Ciudad de México", "MX-CMX"), ("Mexico City", "MX-CMX"), ("Colima", "MX-COL"), ("Chiapas", "MX-CHP"),
    ("Penang", "MY-07"), ("Perak", "MY-08"), ("Selangor", "MY-10"),
    ("Lagos", "NG-LA"),
    ("Quezon City", "PH-00-QUEZONCITY"),
    ("Islamabad", "PK-IS"), ("Sindh", "PK-SD"), ("Punjab", "PK-PB"),
    ("Hanoi", "VN-HN"),
    ("Washington DC", "US-DC"),
    # US cities and counties: the codes US_MUNICIPALITIES uses, where it has one.
    ("San Francisco", "US-CA-SF"), ("Los Angeles", "US-CA-LA"), ("Denver", "US-CO-DENVER"),
    ("Honolulu", "US-HI-HONOLULU"), ("Chicago", "US-IL-CHICAGO"), ("Boston", "US-MA-BOSTON"),
    ("Montgomery County", "US-MD-MONTGOMERY"), ("Baltimore", "US-MD-BALTIMORE"), ("Annapolis", "US-MD-ANNAPOLIS"),
    ("Santa Fe", "US-NM-SANTAFE"), ("Philadelphia", "US-PA-PHILADELPHIA"), ("NYC", "US-NY-NYC"),
    ("New York City", "US-NY-NYC"), ("Portland", "US-OR-PORTLAND"), ("Seattle", "US-WA-SEATTLE"),
]

# Rules the table can't settle: "<dive>|<key>|<name>" -> code, or None for national law.
OVERRIDES: dict[str, str | None] = {
    # National law run in one place for now: Korea's cup deposit operates only in Jeju and Sejong.
    "cups|KR|Disposable cup deposit (일회용컵 보증금제, 자원순환보증금)": None,
    # State law applied county by county.
    "electronics|US-WV|Covered electronic device landfill ban": None,
}

_PATTERNS = sorted(((re.compile(r"(?<!\w)" + re.escape(p) + r"(?!\w)"), c) for p, c in PLACES),
                   key=lambda pc: -len(pc[0].pattern))


def code_for(name: str, note: str) -> tuple[str | None, str]:
    """(code, why) from the rule's name first, then its reach note."""
    for text in (name or "", note or ""):
        hits = []
        for pat, code in _PATTERNS:
            if pat.search(text) and code not in hits:
                hits.append(code)
        # A city and its own state ("Zapopan, Jalisco"): keep the narrower one.
        hits = [h for h in hits if not any(o != h and o.startswith(h + "-") for o in hits)]
        if len(hits) == 1:
            return hits[0], "matched"
        if len(hits) > 1:
            return None, f"names {', '.join(hits)}"
    return None, "names no place in the table"


def main():
    out, review = {}, []
    for f in sorted(SAVED.glob("*/research.json")):
        dive = f.parent.name
        for j in json.loads(f.read_text(encoding="utf-8")):
            for ru in j.get("rules") or []:
                key = f"{dive}|{j['key']}|{ru.get('name')}"
                if key in OVERRIDES:
                    out[key] = OVERRIDES[key]
                    continue
                code, why = code_for(ru.get("name"), ru.get("reach_note"))
                if ru.get("reach") != "city":
                    # A state rule the dive didn't mark narrower than the country ("Estado de México",
                    # "Flanders"): kept when a place matches, and only when it is below the dive's key.
                    if code and code != j["key"] and code.startswith(j["key"].split("-")[0] + "-"):
                        out[key] = code
                    continue
                out[key] = code
                if code is None:
                    review.append(f"{key}  ({why}; note: {(ru.get('reach_note') or '')[:80]})")
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1, sort_keys=True) + "\n", encoding="utf-8")
    coded = sum(1 for v in out.values() if v)
    print(f"{OUT}: {len(out)} rules below the national level, {coded} coded, {len(review)} for review")
    for r in review:
        print("  ?", r)


if __name__ == "__main__":
    main()

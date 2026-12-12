"""Which design levers a law asks for, read from its structured extraction (compliance_details).

The Design Guide's nine levers were drawn from a sample of mostly packaging law, so a dashboard for
electronics, textiles, batteries or furniture found few of its own laws behind them (founder,
2026-12-12). Every extracted law (v4+) carries category-agnostic sections: eco-modulation criteria,
recycled content, bans and restrictions, labeling, repairability, reuse/refill and remanufacturing. This
maps each present section to the levers it asks for, so any product category gets levers from its own
laws. The lever keys are the guide's (dashboard-next/src/data/designGuideTeaser.ts).
"""
import re

LEVERS = (
    "design_for_recycling", "recycled_content", "source_reduction", "reuse_refill", "toxics_elimination",
    "material_restriction", "labeling_marking", "compostability", "repairability_durability",
)

# Substances, as opposed to materials or formats: a ban on these is the toxics lever.
_TOXIC = re.compile(
    r"pfas|perfluoro|polyfluoro|chemical|toxic|hazardous|lead\b|mercury|cadmium|chromium|flame retardant|"
    r"bisphenol|\bbpa\b|phthalate|formaldehyde|substance|asbestos|arsenic|microbead|pesticide|\bvoc", re.I)

# Eco-modulation criteria (free text, any language the extraction kept) -> the lever each rewards.
_CRITERIA = (
    (re.compile(r"recycled|post-?consumer|secondary material|recyclat", re.I), "recycled_content"),
    (re.compile(r"recyclab|recycling|sortab|separab|mono-?material", re.I), "design_for_recycling"),
    (re.compile(r"reus|refill|ponowne", re.I), "reuse_refill"),
    (re.compile(r"durab|repair|longevity|lifespan|spare part|trwałość|naprawy|upgrad", re.I), "repairability_durability"),
    (re.compile(r"hazardous|toxic|pfas|substance|chemical|obecno", re.I), "toxics_elimination"),
    (re.compile(r"compost|biodegrad", re.I), "compostability"),
    (re.compile(r"reduc|lightweight|weight|product-to-package|ratio|excess", re.I), "source_reduction"),
)


def _present(section) -> bool:
    return isinstance(section, dict) and section.get("status") == "present"


def levers_for(details: dict | None) -> list[str]:
    """The levers one law's structured extraction asks for, in the guide's order."""
    if not isinstance(details, dict):
        return []
    out: set[str] = set()
    eco = details.get("eco_modulation")
    if _present(eco):
        hit = {lever for c in (eco.get("criteria") or []) for rx, lever in _CRITERIA if isinstance(c, str) and rx.search(c)}
        # Eco-modulation with no legible criteria still prices design for end of life.
        out |= hit or {"design_for_recycling"}
    if _present(details.get("recycled_content")):
        out.add("recycled_content")
    if _present(details.get("labeling")):
        out.add("labeling_marking")
    if _present(details.get("repairability")) or _present(details.get("remanufacturing")):
        out.add("repairability_durability")
    if _present(details.get("reuse_refill")):
        out.add("reuse_refill")
    bans = details.get("bans_restrictions")
    if _present(bans):
        items = [i for i in (bans.get("items") or []) if isinstance(i, dict)]
        if not items:
            out.add("material_restriction")
        for i in items:
            out.add("toxics_elimination" if _TOXIC.search(str(i.get("target") or "")) else "material_restriction")
    return [lever for lever in LEVERS if lever in out]

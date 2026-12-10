"""California SB 54 (2027) published producer fee schedule — grounded anchor data.

Source: Circular Action Alliance (CAA), "2027 California Producer Fees Schedule"
(originally published 1 Oct 2026; file CA-2027FeeSchedule_1126-1.pdf), pp. 2-5, read
2026-12-09. CAA states the 2027 rates "remain preliminary pending regulatory approval of
the California program plan and should be considered non-binding until that process is
complete."
https://circularactionalliance.org/wp-content/uploads/2026/11/CA-2027FeeSchedule_1126-1.pdf

This is the most economically significant EPR fee schedule in the US — California is
the largest market and publishes per-material rates in enough detail to ground a real
producer cost, so we treat CA SB 54 as the flagship anchor and express other states
relative to it.

WHAT WE ENCODE
--------------
The schedule is per Covered Material Category (CMC) in $/lb: a base fee for every CMC,
plus a Reuse Investment fee (3¢/lb), a PPMF weight fee (26¢/lb) and a PPMF component fee
($0.001 per plastic component) that apply ONLY to plastic components. We collapse the
~90 CMCs into the five coarse material categories the company model uses, and convert
¢/lb → $/tonne:

    $/tonne = (¢/lb) / 100 * 2204.62        # 1 tonne = 2204.62 lb

For plastics the rate INCLUDES the reuse and PPMF weight fees, because a producer pays the
total — that is the honest "what's at stake" number. The per-component PPMF fee cannot be
expressed per tonne and is left out (see docs/EXPOSURE_CALCULATOR_SPEC.md §4).

ECO-MODULATION (the design lever)
---------------------------------
Within each category the base fee spans a range driven by recyclability — e.g. aluminum
cans at 1¢/lb vs. foil sheets at 17¢/lb; HDPE natural bottles at 10¢/lb vs. other/mixed
rigid plastics at 26¢/lb. `best_format` / `worst_format` below are the cheapest and most
expensive published CMC in each category (ignoring the "small, 2 in or less" lines).

Earlier revisions encoded the June 2026 program plan's Table 5 draft ranges (e.g. plastic
29-98¢/lb with a 21¢ adder); those were superseded by this schedule. HIGH_SCENARIO_MULTIPLIER
is kept from that plan's own published high/low range as the upper bound while the rates
stay preliminary.
"""
from __future__ import annotations

from app.scoring.materials import canonical_material_category

LB_PER_TONNE = 2204.62


def _cents_lb_to_per_tonne(cents_per_lb: float) -> float:
    """Convert a published ¢/lb rate to $/tonne."""
    return round(cents_per_lb / 100.0 * LB_PER_TONNE)


# Fees on every plastic component, ¢/lb (schedule columns "Reuse Investment Fees" and
# "PPMF Weight Fees").
_PLASTIC_REUSE_ADDER = 3.0
_PLASTIC_PPMF_ADDER = 26.0
_PLASTIC_ADDER_CENTS = _PLASTIC_REUSE_ADDER + _PLASTIC_PPMF_ADDER  # 29¢/lb


# Per coarse category: representative base ¢/lb + the cheapest
# ("best") and most-expensive ("worst") published format in that category, used to
# show the eco-modulation design lever. Plastic categories carry the PPMF + reuse adder.
# Format example rates are base ¢/lb from the 2027 schedule (CMC codes in the names).
CA_SB54_2027_SCHEDULE: dict[str, dict] = {
    "plastic_packaging": {
        "representative_base_cents_lb": 13.0,   # 25_P2P / 25_P7P PET or HDPE pigmented bottles
        "plastic_adder_cents_lb": _PLASTIC_ADDER_CENTS,
        "best_format": {"name": "HDPE (#2) bottles, jugs and jars, clear/natural (25_P6P)", "base_cents_lb": 10.0},
        "worst_format": {"name": "Other/mixed plastics, rigid items (25_P35P)", "base_cents_lb": 26.0},
        "note": "Plastics also pay 3¢/lb reuse investment, 26¢/lb PPMF weight fee and $0.001 per plastic component. PP rigid cups and lids are 12¢/lb base, PS foam 14¢/lb.",
    },
    "plastic_film": {
        "representative_base_cents_lb": 25.0,   # 25_P46P multi-material laminate pouches; 25_P15P LDPE clear film
        "plastic_adder_cents_lb": _PLASTIC_ADDER_CENTS,
        "best_format": {"name": "LDPE (#4) other flexible and film items (25_P16P)", "base_cents_lb": 24.0},
        "worst_format": {"name": "PVC (#3) or PS (#6) flexible and film items (25_P12P, 25_P29P)", "base_cents_lb": 30.0},
        "note": "Film base fees sit in a narrow 24-30¢/lb band; with the plastic fees, film pays roughly 53-59¢/lb.",
    },
    "paper_packaging": {
        "representative_base_cents_lb": 3.0,    # 25_PF9N cardboard without plastic
        "plastic_adder_cents_lb": 0.0,
        "best_format": {"name": "Paperboard, kraft paper or molded fiber without plastic (25_PF10N, 25_PF1N, 25_PF14N)", "base_cents_lb": 2.0},
        "worst_format": {"name": "Waxed cardboard with a plastic component (25_PF8P)", "base_cents_lb": 19.0},
        "note": "Clean fiber is among the cheapest materials. Plastic-coated paperboard and cartons are 7¢/lb, and their plastic component also pays the plastic fees.",
    },
    "glass_packaging": {
        "representative_base_cents_lb": 2.0,    # 25_G1N bottles and jars
        "plastic_adder_cents_lb": 0.0,
        "best_format": {"name": "Glass bottles and jars (25_G1N)", "base_cents_lb": 2.0},
        "worst_format": {"name": "Glass, other forms (25_G2N)", "base_cents_lb": 14.0},
        "note": "Glass bottles and jars are among the lowest-fee covered materials.",
    },
    "aluminum_packaging": {
        "representative_base_cents_lb": 2.0,    # 25_M6N tin/steel/bimetal non-aerosol container
        "plastic_adder_cents_lb": 0.0,
        "best_format": {"name": "Aluminum non-aerosol container (25_M1N)", "base_cents_lb": 1.0},
        "worst_format": {"name": "Aluminum foil sheets (25_M2N)", "base_cents_lb": 17.0},
        "note": "Aluminum cans are the cheapest covered material at 1¢/lb; foil and other forms cost far more.",
    },
}

# High-scenario multiplier from the June 2026 program plan, Table 5 (published high ≈ 2.5x low
# for plastics). Kept as the upper bound while the 2027 rates remain preliminary.
HIGH_SCENARIO_MULTIPLIER = 2.5

SCHEDULE_CITATION = (
    "Circular Action Alliance — 2027 California Producer Fees Schedule (published 1 Oct 2026), "
    "pp. 2-5. Preliminary and non-binding until CalRecycle approves the program plan."
)
SCHEDULE_SOURCE_URL = "https://circularactionalliance.org/wp-content/uploads/2026/11/CA-2027FeeSchedule_1126-1.pdf"


def category_rate_per_tonne(category: str) -> dict | None:
    """Grounded CA SB 54 $/tonne figures for one coarse material category.

    Returns a dict with representative / best / worst $/tonne (total fee incl. plastic
    adders) and the high-scenario upper bound, or None if the category is not covered.
    The category is normalized via the shared canonical vocabulary first, so both bill
    ("glass") and company ("glass_packaging") tokens resolve.
    """
    category = canonical_material_category(category)
    spec = CA_SB54_2027_SCHEDULE.get(category)
    if spec is None:
        return None

    adder = spec["plastic_adder_cents_lb"]
    rep = _cents_lb_to_per_tonne(spec["representative_base_cents_lb"] + adder)
    best = _cents_lb_to_per_tonne(spec["best_format"]["base_cents_lb"] + adder)
    worst = _cents_lb_to_per_tonne(spec["worst_format"]["base_cents_lb"] + adder)
    return {
        "category": category,
        "representative_per_tonne": rep,
        "representative_high_per_tonne": round(rep * HIGH_SCENARIO_MULTIPLIER),
        "best_per_tonne": best,
        "best_format": spec["best_format"]["name"],
        "worst_per_tonne": worst,
        "worst_format": spec["worst_format"]["name"],
        "includes_plastic_adders": adder > 0,
        "note": spec["note"],
        "citation": SCHEDULE_CITATION,
        "source_url": SCHEDULE_SOURCE_URL,
    }

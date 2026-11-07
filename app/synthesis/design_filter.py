"""Filter design signals for the Pro Design Guide: by packaging material, packaging format and
market, split per principle into general and specific.

A signal applies to a selection when both of these hold:
  * it isn't limited to other materials: no material tags, no material filter, or an overlap
  * it isn't limited to other formats: no form tags, no form filter, or an overlap

`general` signals (no material or form tags) apply to everything the law covers, so they always
pass the material and form filters. `specific` signals passed because their tags match (or because
nothing was filtered). The market filter is a plain jurisdiction match.

Pure functions over plain dicts; app/api/design.py fetches the rows.
"""
from __future__ import annotations

from collections import Counter

from app.synthesis.design_levers import LEVERS, PRINCIPLE_STATEMENTS
from app.synthesis.design_scope import PACKAGING_FORMS, PACKAGING_MATERIALS

ENACTED = ("enacted", "signed")

_OBLIGATION_RANK = {"banned": 0, "required": 1, "penalized": 2, "rewarded": 3, "exempted": 4, "named": 5}
_REVIEW_RANK = {"approved": 0, "corrected": 0, "unreviewed": 1}


def jurisdiction_code(region: str | None, state: str | None) -> str:
    """US rows are per state (US-CA); everything else is the region code (FR, EU, JP)."""
    if region == "US" and state and state != "US":
        return f"US-{state}"
    return region or state or "?"


def _applies(sig: dict, mats: set[str], forms: set[str]) -> bool:
    sm, sf = set(sig.get("materials") or []), set(sig.get("forms") or [])
    m_ok = not sm or not mats or bool(sm & mats)
    f_ok = not sf or not forms or bool(sf & forms)
    return m_ok and f_ok


def _sort_key(s: dict):
    return (
        _REVIEW_RANK.get(s.get("review_status") or "unreviewed", 1),
        0 if s.get("law_status") in ENACTED else 1,
        _OBLIGATION_RANK.get(s.get("obligation_type") or "", 9),
        -(s.get("confidence") or 0),
        s.get("jurisdiction") or "",
    )


def signal_payload(r: dict) -> dict:
    corrected = bool(r.get("corrected_action"))
    return {
        "id": r["id"],
        "bill_id": r["bill_id"],
        "bill_number": r.get("bill_number"),
        "bill_title": r.get("bill_title"),
        "jurisdiction": r["jurisdiction"],
        "law_status": r.get("law_status"),
        "obligation_type": r.get("obligation_type"),
        "action": r.get("corrected_action") or r.get("design_action"),
        "excerpt": r.get("source_excerpt"),
        # A correction states its own figures; the extracted threshold may be the thing that was wrong
        # (SB-54's 65% recycling RATE stored as "65 percent_pcr").
        "threshold_value": None if corrected else r.get("threshold_value"),
        "threshold_unit": None if corrected else r.get("threshold_unit"),
        "materials": r.get("materials") or [],
        "forms": r.get("forms") or [],
        "scope": r.get("scope") or "general",
        "review_status": r.get("review_status") or "unreviewed",
        "confidence": r.get("confidence"),
    }


def build_guide(rows: list[dict], *, materials: list[str] | None = None, forms: list[str] | None = None,
                markets: list[str] | None = None, law_status: str = "enacted",
                reviewed_only: bool = False) -> dict:
    """rows: live packaging signals joined to their law, each with `jurisdiction` already set."""
    mats = {m for m in (materials or []) if m in PACKAGING_MATERIALS}
    fms = {f for f in (forms or []) if f in PACKAGING_FORMS}
    mkts = {m.upper() for m in (markets or []) if m}

    def base_ok(r: dict) -> bool:
        if law_status == "enacted" and r.get("law_status") not in ENACTED:
            return False
        if reviewed_only and r.get("review_status") not in ("approved", "corrected"):
            return False
        return True

    base = [r for r in rows if base_ok(r)]

    # Facets ignore the material / form / market filters so the options never vanish.
    fac_m, fac_f, fac_j = Counter(), Counter(), Counter()
    for r in base:
        fac_m.update(set(r.get("materials") or []))
        fac_f.update(set(r.get("forms") or []))
        fac_j[r["jurisdiction"]] += 1

    picked = [r for r in base
              if (not mkts or r["jurisdiction"] in mkts) and _applies(r, mats, fms)]

    levers = []
    for lever in LEVERS:
        sigs = sorted((r for r in picked if r["lever"] == lever), key=_sort_key)
        if not sigs:
            continue
        general = [signal_payload(s) for s in sigs if (s.get("scope") or "general") == "general"]
        specific = [signal_payload(s) for s in sigs if (s.get("scope") or "general") != "general"]
        levers.append({
            "lever": lever,
            "statement": PRINCIPLE_STATEMENTS.get(lever, lever),
            "laws": len({s["bill_id"] for s in sigs}),
            "jurisdictions": sorted({s["jurisdiction"] for s in sigs}),
            "general": general,
            "specific": specific,
        })

    return {
        "filters": {"materials": sorted(mats), "forms": sorted(fms), "markets": sorted(mkts),
                    "law_status": law_status, "reviewed_only": reviewed_only},
        "coverage": {
            "signals": len(picked),
            "laws": len({r["bill_id"] for r in picked}),
            "jurisdictions": len({r["jurisdiction"] for r in picked}),
            "reviewed": sum(1 for r in picked if r.get("review_status") in ("approved", "corrected")),
        },
        "facets": {
            "materials": [{"key": k, "label": v, "count": fac_m.get(k, 0)}
                          for k, v in PACKAGING_MATERIALS.items()],
            "forms": [{"key": k, "label": v, "count": fac_f.get(k, 0)}
                      for k, v in PACKAGING_FORMS.items()],
            "jurisdictions": [{"code": k, "count": n} for k, n in fac_j.most_common()],
        },
        "levers": levers,
    }

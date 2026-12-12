"""Cost exposure for the Pro Design Guide: what the laws behind a guide view charge or fine.

Reads three fields of bills.compliance_details, extracted from the law text by the compliance
extractor (each with a verbatim source_excerpt):

  * penalties       {status, max_amount, currency, per, source_excerpt}
  * fee_amounts     {status, rates: [{basis, amount, currency, material}], source_excerpt}
  * eco_modulation  {status, criteria: [str], source_excerpt}

These are law-level, not per design obligation: a penalty is the law's maximum for any violation,
which may not be a design violation. The guide labels them that way and as auto-extracted (nobody
has reviewed them yet, unlike the design signals).

Pure functions over plain dicts; app/api/design.py fetches the rows.
"""
from __future__ import annotations

import hashlib
import json
from collections import defaultdict

MAX_FEES_PER_LAW = 8
MAX_CRITERIA = 6


def _obj(v) -> dict:
    if isinstance(v, str):
        try:
            v = json.loads(v)
        except json.JSONDecodeError:
            return {}
    return v if isinstance(v, dict) else {}


def _num(v) -> float | None:
    if isinstance(v, bool):
        return None
    if isinstance(v, (int, float)):
        return float(v) if v > 0 else None
    return None


def _text(v) -> str | None:
    return v.strip() if isinstance(v, str) and v.strip() else None


def _present(field: dict) -> bool:
    return field.get("status") == "present"


def law_costs(details) -> dict | None:
    """The cost facts one law states, or None when it states none."""
    cd = _obj(details)

    pen = _obj(cd.get("penalties"))
    penalty = None
    if _present(pen):
        penalty = {
            "max_amount": _num(pen.get("max_amount")),
            "currency": _text(pen.get("currency")),
            "per": _text(pen.get("per")),
            "excerpt": _text(pen.get("source_excerpt")),
        }
        if penalty["max_amount"] is None:
            penalty["currency"] = None

    fa = _obj(cd.get("fee_amounts"))
    fees, fees_unstated = [], False
    if _present(fa):
        for r in fa.get("rates") or []:
            if not isinstance(r, dict):
                continue
            amt = _num(r.get("amount"))
            if amt is None:
                fees_unstated = True
                continue
            fees.append({
                "amount": amt,
                "currency": _text(r.get("currency")),
                "basis": _text(r.get("basis")),
                "material": _text(r.get("material")),
            })
        if not fa.get("rates"):
            fees_unstated = True
    fee_block = None
    if fees or fees_unstated:
        fee_block = {
            "rates": fees[:MAX_FEES_PER_LAW],
            "more": max(0, len(fees) - MAX_FEES_PER_LAW),
            # The law sets a fee but leaves the amount to a regulator or PRO.
            "amount_set_elsewhere": not fees,
            "excerpt": _text(fa.get("source_excerpt")),
        }

    em = _obj(cd.get("eco_modulation"))
    eco = None
    if _present(em):
        criteria = [c.strip() for c in (em.get("criteria") or []) if isinstance(c, str) and c.strip()]
        eco = {"criteria": criteria[:MAX_CRITERIA], "excerpt": _text(em.get("source_excerpt"))}

    if not (penalty or fee_block or eco):
        return None
    return {"penalty": penalty, "fees": fee_block, "eco_modulation": eco}


# ── Reviews (law_cost_review, migration 054) ──────────────────────────────────────────────────

FIELDS = ("penalty", "fees", "eco_modulation")
PENALTY_PER = ("violation", "day", "unit")
FEE_BASES = ("per_ton", "per_short_ton", "per_lb", "per_kg", "per_unit", "flat", "percent_revenue", "per_violation", "per_capita")


def fact_hash(fact: dict | None) -> str | None:
    """Identity of an extracted fact, so an approval lapses if re-extraction changes it."""
    if fact is None:
        return None
    return hashlib.md5(json.dumps(fact, sort_keys=True, ensure_ascii=False).encode()).hexdigest()


def normalize_correction(field: str, data: dict) -> dict:
    """A reviewer's figures in the panel's shape. Raises ValueError on bad input."""
    if field not in FIELDS:
        raise ValueError(f"field must be one of {list(FIELDS)}")
    if not isinstance(data, dict):
        raise ValueError("corrected must be an object")

    def currency(v):
        v = _text(v)
        if v and not (len(v) == 3 and v.isalpha()):
            raise ValueError(f"currency must be a 3-letter code, got {v!r}")
        return v.upper() if v else None

    if field == "penalty":
        amt = data.get("max_amount")
        if amt is not None and _num(amt) is None:
            raise ValueError("max_amount must be a positive number or null")
        per = _text(data.get("per"))
        if per and per not in PENALTY_PER:
            raise ValueError(f"per must be one of {list(PENALTY_PER)}")
        return {"max_amount": _num(amt), "currency": currency(data.get("currency")) if amt is not None else None,
                "per": per}
    if field == "fees":
        rates = []
        for r in data.get("rates") or []:
            if not isinstance(r, dict) or _num(r.get("amount")) is None:
                raise ValueError("each fee rate needs a positive amount")
            basis = _text(r.get("basis"))
            if basis and basis not in FEE_BASES:
                raise ValueError(f"basis must be one of {list(FEE_BASES)}")
            rates.append({"amount": _num(r["amount"]), "currency": currency(r.get("currency")),
                          "basis": basis, "material": _text(r.get("material"))})
        return {"rates": rates, "more": 0, "amount_set_elsewhere": not rates}
    criteria = [c.strip() for c in (data.get("criteria") or []) if isinstance(c, str) and c.strip()]
    if not criteria:
        raise ValueError("eco_modulation needs at least one criterion (reject it instead)")
    return {"criteria": criteria}


def review_state(extracted: dict | None, review: dict | None) -> str:
    """unreviewed | approved | corrected | rejected | stale (approved, then re-extraction changed it)."""
    if not review:
        return "unreviewed"
    status = review.get("review_status")
    if status == "approved" and review.get("extracted_hash") != fact_hash(extracted):
        return "stale"
    return status or "unreviewed"


def reviewed_fact(extracted: dict | None, review: dict | None) -> dict | None:
    """The fact the guide shows: the correction, the extracted fact, or None when rejected. Adds
    `reviewed`. A correction keeps the extracted source excerpt (the reviewer fixes the figures,
    the clause is still the evidence)."""
    state = review_state(extracted, review)
    if state == "rejected":
        return None
    if state == "corrected":
        excerpt = (extracted or {}).get("excerpt")
        return {**(review.get("corrected") or {}), "excerpt": excerpt, "reviewed": True}
    if extracted is None:
        return None
    return {**extracted, "reviewed": state == "approved"}


def build_costs(laws: list[dict], markets: list[str] | None = None,
                reviews: dict[tuple[int, str], dict] | None = None) -> dict:
    """laws: one dict per law in the guide view, with bill_id, bill_number, bill_title,
    jurisdiction and compliance_details. reviews: {(bill_id, field): law_cost_review row}.
    Grouped per market; selected markets first, then the markets with the most cost-bearing laws."""
    reviews = reviews or {}
    order = [m.upper() for m in (markets or [])]
    by_market: dict[str, list[dict]] = defaultdict(list)
    n_pen = n_pen_amt = n_fee = n_eco = n_facts = n_reviewed = 0
    for law in laws:
        extracted = law_costs(law.get("compliance_details")) or {f: None for f in FIELDS}
        c = {f: reviewed_fact(extracted[f], reviews.get((law["bill_id"], f))) for f in FIELDS}
        if not any(c.values()):
            continue
        facts = [v for v in c.values() if v]
        n_facts += len(facts)
        n_reviewed += sum(1 for v in facts if v.get("reviewed"))
        n_pen += bool(c["penalty"])
        n_pen_amt += bool(c["penalty"] and c["penalty"]["max_amount"])
        n_fee += bool(c["fees"])
        n_eco += bool(c["eco_modulation"])
        by_market[law["jurisdiction"]].append({
            "bill_id": law["bill_id"],
            "bill_number": law.get("bill_number"),
            "bill_title": law.get("bill_title"),
            "jurisdiction": law["jurisdiction"],
            **c,
        })

    def law_rank(x: dict):
        p = x["penalty"] or {}
        return (0 if p.get("max_amount") else 1 if p else 2, 0 if x["fees"] else 1, x.get("bill_number") or "")

    def market_rank(code: str):
        return (order.index(code) if code in order else len(order), -len(by_market[code]), code)

    return {
        "summary": {
            "laws": len(laws),
            "with_penalty": n_pen,
            "with_penalty_amount": n_pen_amt,
            "with_fees": n_fee,
            "with_eco_modulation": n_eco,
            "facts": n_facts,
            "reviewed": n_reviewed,
        },
        "markets": [
            {"jurisdiction": code, "laws": sorted(by_market[code], key=law_rank)}
            for code in sorted(by_market, key=market_rank)
        ],
    }

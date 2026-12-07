"""Generate the free Design Guide teaser (dashboard-next/src/data/designGuideTeaser.ts).

The teaser IS the design principles — the free page. Members get the live, filterable guide from
GET /design-guide/principles (the static HTML guide was retired 2026-11). This is
step 2 of the pipeline, run after synthesize_design_principles.py has written tmp/design_principles.json:

    cloud-sql-proxy --address 127.0.0.1 --port 5434 ce-bill-tracker:us-central1:signalscout-pg &
    venv/Scripts/python.exe scripts/synthesize_design_principles.py --dsn "...:5434/signalscout" --persist
    venv/Scripts/python.exe scripts/generate_design_teaser.py       --dsn "...:5434/signalscout"
    venv/Scripts/python.exe scripts/tag_design_signal_scope.py      --dsn "...:5434/signalscout" --apply

It reads tmp/design_principles.json, aggregates the per-(lever, obligation) principles into one
TeaserLever per lever (headline = the "required" statement; direction = the top evidence action;
bills = the deduped source bills with their ids; focus = the most common materials, from the DB), and
writes the TS data module the dashboard imports. --dsn is only needed for the `focus` material chips;
omit it to skip them.

--from-db (needs --dsn) skips tmp/design_principles.json and builds the principles from the LIVE
packaging signals instead — the same rows the members' guide serves (not superseded, not rejected,
domain 'packaging' or 'both', reviewed corrections applied). Use it: the JSON predates the packaging/
product tagging, so a teaser built from it listed tyre, battery and paint laws as packaging sources
(the Irish Tyres Regulations 2007 under Reuse & Refill, 2026-11-27).
"""
import argparse
import json
import re
import sys
from pathlib import Path

import psycopg2

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO))
from app.synthesis.design_guide import PACKAGING_LEVERS, PRODUCT_LEVERS  # noqa: E402

PRINCIPLES = REPO / "tmp" / "design_principles.json"
OUT = REPO / "dashboard-next" / "src" / "data" / "designGuideTeaser.ts"

# Display names for the levers (the taxonomy codes live in app/synthesis/design_guide.py).
LEVER_NAMES = {
    "design_for_recycling": "Design for Recycling",
    "recycled_content": "Recycled Content",
    "source_reduction": "Source Reduction",
    "reuse_refill": "Reuse & Refill",
    "toxics_elimination": "Toxics Elimination",
    "material_restriction": "Material Restrictions",
    "labeling_marking": "Labeling & Marking",
    "compostability": "Compostability",
    "repairability_durability": "Repairability & Durability",
}
LEVER_ORDER = [*PACKAGING_LEVERS, *PRODUCT_LEVERS]


US_STATES = set(
    "AL AK AZ AR CA CO CT DC DE FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV "
    "NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY".split()
)
# Threshold units that denote a currency amount — the concrete "this costs €X" figures for the fee
# overlay (eco-modulation). Percentages / microns / years are quantitative but not monetary.
_MONETARY = ("eur", "euro", "chf", "gbp", "pln", "zl", "usd", "kr", "deposit")
# Currencies that no longer exist: an amount in one is a pre-euro statute figure, not a rate anyone pays
# (Estonia's 40 EEK/kg showed on the Material Restrictions card in Nov 2026; EEK went in 2011).
_RETIRED_CURRENCIES = frozenset({"eek", "dem", "frf", "itl", "esp", "nlg", "bef", "ats", "pte", "fim", "grd",
                                 "iep", "luf", "sit", "skk", "lvl", "ltl", "cyp", "mtl", "hrk"})
# Packaging-material codes collapsed into a single "Packaging" focus chip (EPR treats glass/metal as
# packaging), so product categories (textiles, electronics, batteries…) aren't crowded out.
_PACKAGING_MATERIALS = frozenset({"plastic_packaging", "paper_packaging", "glass", "metals"})


def fmt_material(code: str) -> str:
    return code.replace("_", " ").strip().capitalize()


def _money_example(ev: dict) -> str | None:
    """A concise 'amount + unit' string when the signal carries a currency threshold, else None."""
    val, unit = ev.get("threshold_value"), (ev.get("threshold_unit") or "")
    u = unit.lower()
    if val in (None, "", "None") or "percent" in u or "%" in u:
        return None
    if not any(t in u for t in _MONETARY):
        return None
    if _RETIRED_CURRENCIES & set(re.split(r"[^a-z]+", u)):   # units look like "EEK_per_kg"
        return None
    return f"{val} {unit.replace('_per_', '/').replace('_', ' ')}".strip()


def _confidence(e: dict) -> float:
    try:
        return float(e.get("confidence"))
    except (TypeError, ValueError):
        return 0.0


def _principles_from_db(dsn: str | None) -> list[dict]:
    """Principles aggregated from the live packaging signals (see --from-db)."""
    if not dsn:
        raise SystemExit("--from-db needs --dsn (or TARGET_DSN)")
    from dataclasses import asdict
    from app.synthesis.design_levers import DesignSignal, aggregate_principles
    from app.synthesis.design_store import LIVE_SIGNAL_SQL

    with psycopg2.connect(dsn, sslmode="disable") as conn, conn.cursor() as cur:
        cur.execute(f"""
            SELECT s.bill_id, b.state, b.bill_number, s.lever, s.obligation_type,
                   coalesce(s.corrected_action, s.design_action), s.source_excerpt,
                   s.threshold_value, s.threshold_unit, coalesce(s.confidence, 0)
            FROM bill_design_signal s JOIN bills b ON b.id = s.bill_id
            WHERE {LIVE_SIGNAL_SQL} AND s.domain IN ('packaging', 'both') AND b.ce_relevant
                  AND b.status <> 'repealed'""")
        signals = [DesignSignal(*row) for row in cur.fetchall()]
    print(f"{len(signals)} live packaging signals")
    return [asdict(p) for p in aggregate_principles(signals)]


def _applies_to(dsn: str) -> dict[str, dict]:
    """Per lever: how many laws state it for ALL the packaging they cover, and the packaging materials and
    formats it is aimed at, from the reviewed scope tags on the same live signals the members' guide
    filters (tag_design_signal_scope.py). The lever's own bill materials can't do this: omnibus packaging
    laws tag every material, so every card listed the same seven streams (website review, Nov 2026).
    Labels come from app/synthesis/design_scope so the card reads like the members' filter chips."""
    from app.synthesis.design_scope import PACKAGING_FORMS, PACKAGING_MATERIALS
    from app.synthesis.design_store import LIVE_SIGNAL_SQL

    with psycopg2.connect(dsn, sslmode="disable") as conn, conn.cursor() as cur:
        cur.execute(f"""
            SELECT s.lever, s.bill_id, coalesce(s.scope, 'general'), s.materials, s.forms
            FROM bill_design_signal s JOIN bills b ON b.id = s.bill_id
            WHERE {LIVE_SIGNAL_SQL} AND s.domain IN ('packaging', 'both') AND b.ce_relevant
                  AND b.status <> 'repealed'""")
        rows = cur.fetchall()

    def _tags(v) -> list:
        if isinstance(v, str):
            try:
                v = json.loads(v)
            except json.JSONDecodeError:
                return []
        return v or []

    general: dict[str, set] = {}
    tagged: dict[str, dict[str, set]] = {}
    for lever, bill_id, scope, mats, forms in rows:
        if scope == "general":
            general.setdefault(lever, set()).add(bill_id)
            continue
        bucket = tagged.setdefault(lever, {})
        for m in _tags(mats):
            if m in PACKAGING_MATERIALS:
                bucket.setdefault(PACKAGING_MATERIALS[m], set()).add(bill_id)
        for f in _tags(forms):
            if f in PACKAGING_FORMS:
                bucket.setdefault(PACKAGING_FORMS[f], set()).add(bill_id)

    out = {}
    for lever in {*general, *tagged}:
        ranked = sorted(tagged.get(lever, {}).items(), key=lambda kv: (-len(kv[1]), kv[0]))
        out[lever] = {
            "generalLaws": len(general.get(lever, ())),
            "specific": [{"label": label, "laws": len(ids)} for label, ids in ranked[:6]],
        }
    return out


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--dsn", default=None,
                    help="Postgres DSN (via the Cloud SQL proxy) — used for the material 'focus' "
                         "chips, and for --from-db. Omit to skip the chips.")
    ap.add_argument("--from-db", action="store_true",
                    help="Build from live packaging-domain signals in the DB instead of the JSON.")
    args = ap.parse_args()
    import os
    args.dsn = args.dsn or os.environ.get("TARGET_DSN")

    principles = _principles_from_db(args.dsn) if args.from_db else json.loads(
        PRINCIPLES.read_text(encoding="utf-8"))

    by_lever: dict[str, list] = {}
    for p in principles:
        by_lever.setdefault(p["lever"], []).append(p)

    # Materials per bill_id (for the focus chips) — one query over every cited bill.
    mat_by_bill: dict[int, list] = {}
    bill_ids = {int(e["bill_id"]) for ps in by_lever.values() for p in ps
                for e in p["evidence"] if e.get("bill_id")}
    if args.dsn and bill_ids:
        with psycopg2.connect(args.dsn) as conn, conn.cursor() as cur:
            cur.execute("SELECT id, material_categories FROM bills WHERE id = ANY(%s)", (list(bill_ids),))
            for bid, mats in cur.fetchall():
                mat_by_bill[bid] = mats or []

    # "Applies to" from the signal scope tags. Needs the live signals, so only with --from-db; without it
    # the card falls back to the material chips below.
    applies_to = _applies_to(args.dsn) if args.from_db else {}

    levers_out = []
    all_bills, all_states = set(), set()

    for lever in LEVER_ORDER:
        ps = by_lever.get(lever)
        if not ps:
            continue
        # Primary principle drives the headline: prefer 'required', else the most-cited.
        primary = next((p for p in ps if p.get("obligation_type") == "required"), None) \
            or max(ps, key=lambda p: p["bill_count"])
        headline = re.sub(r"^[^:]+:\s*", "", primary["statement"]).strip()

        ev_sorted = sorted((e for p in ps for e in p["evidence"]), key=_confidence, reverse=True)

        seen, bills, states = set(), [], set()
        for e in ev_sorted:
            bid = e.get("bill_id")
            if not bid or bid in seen:
                continue
            seen.add(bid)
            bills.append({"state": e["state"], "billNumber": e.get("bill_number") or "", "billId": int(bid)})
            states.add(e["state"])
            all_bills.add(int(bid))
            all_states.add(e["state"])

        top = ev_sorted[0] if ev_sorted else None
        direction = (top.get("design_action") or headline).strip() if top else headline
        evidence = None
        if top:
            evidence = {"state": top["state"], "bill": top.get("bill_number") or "",
                        "quote": (top.get("source_excerpt") or "").strip()}

        # The front face now shows up to 3 concrete design examples (not one). Each carries its own
        # cited source bill so a reader can tap straight through to the statute behind that line.
        # Dedupe by bill AND by normalized action text so the three read as distinct imperatives
        # (highest-confidence first), not three near-identical restatements of the same clause.
        def _norm(s: str) -> str:
            return re.sub(r"\s+", " ", (s or "").strip().lower())

        design_examples, seen_bill, seen_act = [], set(), set()
        for e in ev_sorted:
            bid = e.get("bill_id")
            action = (e.get("design_action") or "").strip()
            na = _norm(action)
            if not action or bid in seen_bill or na in seen_act:
                continue
            seen_bill.add(bid)
            seen_act.add(na)
            design_examples.append({
                "action": action,
                "state": e["state"],
                "billNumber": e.get("bill_number") or "",
                "billId": int(bid) if bid else 0,
                "quote": (e.get("source_excerpt") or "").strip(),
            })
            if len(design_examples) >= 3:
                break

        # "Applies to" chips. The packaging materials (plastic/paper/glass/metal) collapse into one
        # "Packaging" chip so they don't crowd out the product categories — otherwise textiles,
        # electronics, batteries, vehicles all get buried under packaging variants. Then the top
        # non-packaging categories show individually.
        counts: dict[str, int] = {}
        has_packaging = False
        for b in bills:
            for m in mat_by_bill.get(b["billId"], []):
                if not m or m == "other":
                    continue
                if m in _PACKAGING_MATERIALS:
                    has_packaging = True
                else:
                    counts[m] = counts.get(m, 0) + 1
        focus = (["Packaging"] if has_packaging else []) + [
            fmt_material(m) for m, _ in sorted(counts.items(), key=lambda kv: kv[1], reverse=True)[:6]
        ]

        # Fee-impact overlay (eco-modulation): this lever modulates a producer's EPR fee up (malus,
        # from `penalized` signals) or down (bonus, from `rewarded`). Set-fee jurisdictions (mostly
        # EU/foreign, further along) show concrete amounts. `usPending` is kept in the data but no longer
        # rendered: CAA fees are in force in OR and CO, so the page states the US position once
        # (dashboard-next/src/data/designGuideFees.ts) and per-lever sizes live there too.
        mod_ev = [e for p in ps if p.get("obligation_type") in ("penalized", "rewarded") for e in p["evidence"]]
        set_juris = sorted({e["state"] for e in mod_ev} - US_STATES)
        us_in_lever = bool({e["state"] for p in ps for e in p["evidence"]} & US_STATES)
        examples, seen_amt = [], set()
        for e in mod_ev:
            amt = _money_example(e)
            key = (e["state"], amt)
            if amt and key not in seen_amt:
                seen_amt.add(key)
                examples.append({"jurisdiction": e["state"], "amount": amt})
        fee_impact = None
        if set_juris or any(p.get("obligation_type") in ("penalized", "rewarded") for p in ps):
            fee_impact = {
                "malus": any(p.get("obligation_type") == "penalized" for p in ps),
                "bonus": any(p.get("obligation_type") == "rewarded" for p in ps),
                "setJurisdictions": set_juris,
                "usPending": us_in_lever,
                "examples": examples[:3],
            }

        levers_out.append({
            "lever": lever,
            "name": LEVER_NAMES.get(lever, lever.replace("_", " ").title()),
            "headline": headline,
            "direction": direction,
            "focus": focus,
            "appliesTo": applies_to.get(lever),
            "billCount": len(bills),
            "states": sorted(states),
            "evidence": evidence,
            "examples": design_examples,
            "feeImpact": fee_impact,
            "bills": bills,
        })

    coverage = {"bills": len(all_bills), "states": len(all_states), "levers": len(levers_out)}

    header = (
        "// AUTO-GENERATED from tmp/design_principles.json by scripts/generate_design_teaser.py. Do not edit by hand.\n"
        "// The Free teaser: per-lever headline + direction + material/product focus (front face),\n"
        "// plus the grounded source bills behind the principle (back face -- each opens the bill modal).\n\n"
        "export interface TeaserBill {\n  state: string;\n  billNumber: string;\n  billId: number;\n}\n\n"
        "export interface TeaserExample {\n  action: string;\n  state: string;\n  billNumber: string;\n"
        "  billId: number;\n  quote: string;\n}\n\n"
        "export interface FeeImpact {\n  malus: boolean;\n  bonus: boolean;\n"
        "  setJurisdictions: string[];\n  usPending: boolean;\n"
        "  examples: { jurisdiction: string; amount: string }[];\n}\n\n"
        "export interface AppliesTo {\n  generalLaws: number;\n  specific: { label: string; laws: number }[];\n}\n\n"
        "export interface TeaserLever {\n  lever: string;\n  name: string;\n  headline: string;\n  direction: string;\n"
        "  focus: string[];\n  appliesTo?: AppliesTo | null;\n  billCount: number;\n  states: string[];\n"
        "  evidence: { state: string; bill: string; quote: string } | null;\n"
        "  examples: TeaserExample[];\n"
        "  feeImpact: FeeImpact | null;\n  bills: TeaserBill[];\n}\n\n"
        f"export const GUIDE_COVERAGE = {json.dumps(coverage)};\n\n"
        "export const TEASER_LEVERS: TeaserLever[] = "
    )
    OUT.write_text(header + json.dumps(levers_out, indent=2, ensure_ascii=False) + ";\n", encoding="utf-8")
    print(f"Wrote {OUT}")
    print("Coverage:", coverage)
    print("Levers:", ", ".join(f"{lv['name']}({lv['billCount']})" for lv in levers_out))


if __name__ == "__main__":
    main()

"""Step 3 of a product and material deep dive: rank the sweep's findings and check its coverage.

Reads the research files the coverage sweep wrote (tmp/deep_dive/research/*.json) and the prod
inventory from step 1. Writes:
  <out>/<dive>_ranked.json   every rule found, with its score (0-9) and the gap it implies, if any
  <out>/<dive>_ranked.md     coverage by continent, the jurisdictions still without a verdict, and the
                             ranked rule list with proposed ledger items

Score = urgency + money + reach, each 0-3 (see docs/deep-dive-process.md). A prod error always blocks;
a missing item blocks at score >= 7.

  python scripts/deep_dive_rank.py --dive transit
"""
import argparse
import datetime
import json
import sys
from collections import Counter, defaultdict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from deep_dive_universe import continent  # noqa: E402

BLOCK_AT = 8
ADDITIONS_BLOCK = False   # founder 2026-12-09: only jurisdictions prod already holds can block; additions go to the ingestion backlog
BINDING_KINDS = {"ban", "epr", "tax", "charge", "deposit", "reuse_target", "reuse_offer", "recycled_content",
                 "labeling", "take_back", "disposal_ban", "chemical_restriction"}


def urgency(rule, today):
    st = rule.get("status")
    if st in ("repealed",):
        return 0
    d = rule.get("next_date")
    try:
        dd = datetime.date.fromisoformat(d) if d else None
    except ValueError:
        dd = None
    if st == "pending" and not dd:
        return 0
    if dd and dd > today:
        days = (dd - today).days
        return 3 if days <= 365 else 2 if days <= 730 else 1
    return 2 if st in ("in_force", "scheduled") else 0


def money(rule):
    st = rule.get("status")
    if st == "pending":
        return 1
    if st == "repealed":
        return 0
    m = rule.get("money") or None
    if m and m.get("amount") is not None:
        return 3 if rule.get("source_kind") in ("law", "regulator", "pro") else 2
    return 2 if rule.get("kind") in BINDING_KINDS else 1


def reach(rule):
    return {"all": 3, "threshold": 2, "sector": 2, "city": 1}.get(rule.get("reach"), 2)


def run(dive, out: Path):
    today = datetime.date.today()
    inv = json.loads((out / f"{dive}_inventory.json").read_text(encoding="utf-8"))
    checklist = {r["key"]: r for r in inv["jurisdictions"]}
    recs = []
    for f in sorted((out / "research").glob("*.json")):
        try:
            data = json.loads(f.read_text(encoding="utf-8"))
        except json.JSONDecodeError as e:
            print(f"!! {f.name}: unreadable ({e})")
            continue
        for r in data:
            if r.get("dive") == dive:
                r["_group"] = f.stem
                recs.append(r)

    # A later research file replaces an earlier one for the same jurisdiction: files load in name order and a
    # re-sweep is written as zz_resweep_*.json, so it supersedes the first sweep's record (e.g. an "unknown").
    dupes = [k for k, n in Counter(r["key"] for r in recs).items() if n > 1]
    latest = {}
    for r in recs:
        latest[r["key"]] = r
    recs = list(latest.values())
    verdict = dict(latest)
    for k in verdict:
        checklist.setdefault(k, {"key": k, "name": k, "continent": continent(k), "tier": "none", "in_prod": False})

    by_cont = defaultdict(Counter)
    for k, c in checklist.items():
        v = verdict.get(k, {}).get("verdict", "NO VERDICT")
        by_cont[c["continent"]][v] += 1
    unchecked = sorted(k for k in checklist if k not in verdict)

    ranked, gaps = [], []
    for r in recs:
        pc = r.get("prod_check") or {}
        scored = []
        for rule in r.get("rules") or []:
            u, m, re_ = urgency(rule, today), money(rule), reach(rule)
            # score parts are prefixed so a rule's own fields (its "money" figure) never overwrite them
            scored.append({"key": r["key"], "continent": continent(r["key"]), "verdict": r.get("verdict"),
                           "confidence": r.get("confidence"), **rule,
                           "score": u + m + re_, "u_score": u, "m_score": m, "r_score": re_})
        ranked += scored
        # One gap per jurisdiction record: the sweep judges prod per record, not per rule. Its score is the
        # highest-scoring rule in the record; baseline = prod already holds this jurisdiction.
        if pc.get("result") in ("prod_wrong", "prod_missing"):
            top = max(scored, key=lambda x: x["score"]) if scored else None
            s = top["score"] if top else 0
            baseline = checklist.get(r["key"], {}).get("in_prod", False)
            kind = "error" if pc["result"] == "prod_wrong" else "missing"
            gaps.append({"key": r["key"], "continent": continent(r["key"]), "kind": kind, "score": s,
                         "baseline": baseline, "top_rule": top.get("name") if top else None,
                         "blocking": kind == "error" or (s >= BLOCK_AT and (baseline or ADDITIONS_BLOCK)),
                         "notes": pc.get("notes", []), "prod_ids": pc.get("prod_ids", []),
                         "confidence": r.get("confidence")})
    ranked.sort(key=lambda x: (-x["score"], x["key"]))
    gaps.sort(key=lambda g: (g["kind"] != "error", -g["score"], g["key"]))

    (out / f"{dive}_ranked.json").write_text(json.dumps({"dive": dive, "as_of": str(today), "unchecked": unchecked,
                                                          "gaps": gaps, "rules": ranked}, indent=1, ensure_ascii=False), encoding="utf-8")
    V = ["applies", "partial", "no_rule", "unknown", "NO VERDICT"]
    L = [f"# {inv['name']}: coverage and ranking ({today})", "",
         f"{len(checklist)} jurisdictions; {len(verdict)} with a verdict; {len(unchecked)} without.", "",
         "| Continent | " + " | ".join(V) + " |", "|---|" + "---|" * len(V)]
    for cont, cnt in sorted(by_cont.items()):
        L.append(f"| {cont} | " + " | ".join(str(cnt[v]) for v in V) + " |")
    if unchecked:
        L += ["", "**Still without a verdict:** " + ", ".join(unchecked)]
    if dupes:
        L += ["", "**Duplicate records (first kept):** " + ", ".join(sorted(dupes))]
    L += ["", "## Gaps (one per jurisdiction)", "",
          "| Kind | Score | Jurisdiction | Layer | Blocks | Top rule | Prod notes |", "|---|---|---|---|---|---|---|"]
    for g in gaps:
        L.append(f"| {g['kind']} | {g['score']} | {g['key']} | {'baseline' if g['baseline'] else 'addition'} | "
                 f"{'yes' if g['blocking'] else ''} | {(g['top_rule'] or '')[:60]} | {'; '.join(g['notes'])[:160]} |")
    L += ["", "## Rules", "", "| Score | U/M/R | Jurisdiction | Rule | Status | Next date | Money | Source |",
          "|---|---|---|---|---|---|---|---|"]
    for x in ranked:
        mny = x.get("money") if isinstance(x.get("money"), dict) else {}
        mtxt = f"{mny.get('amount')} {mny.get('currency') or ''}/{mny.get('basis') or ''}" if mny.get("amount") is not None else ""
        L.append(f"| {x['score']} | {x['u_score']}/{x['m_score']}/{x['r_score']} | {x['key']} | {(x.get('name') or '')[:70]} | "
                 f"{x.get('status','')} | {x.get('next_date') or ''} | {mtxt} | {x.get('source_kind') or ''} |")
    (out / f"{dive}_ranked.md").write_text("\n".join(L) + "\n", encoding="utf-8")
    print("\n".join(L[:6 + len(by_cont) + (2 if unchecked else 0)]))
    E = [g for g in gaps if g["kind"] == "error"]
    M = [g for g in gaps if g["kind"] == "missing"]
    print(f"\n{len(ranked)} rules. Gaps: {len(E)} errors (all block); {len(M)} missing, of which "
          f"{sum(g['blocking'] for g in M)} block under the current rule "
          f"(score >= {BLOCK_AT}{', baseline only' if not ADDITIONS_BLOCK else ''}).")
    for t in (7, 8, 9):
        print(f"  missing at score >= {t}: {sum(g['score'] >= t for g in M)} "
              f"({sum(g['score'] >= t and g['baseline'] for g in M)} baseline, {sum(g['score'] >= t and not g['baseline'] for g in M)} additions)")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--dive", required=True)
    ap.add_argument("--out", default="tmp/deep_dive")
    a = ap.parse_args()
    run(a.dive, Path(a.out))

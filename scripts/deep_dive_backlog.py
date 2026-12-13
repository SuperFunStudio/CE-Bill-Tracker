"""Turn deep-dive sweep findings into the next ingestion round's backlog.

Under the blocking rule (docs/deep-dive-process.md), a "missing" gap blocks a page only when it scores
>= 8 AND sits in a jurisdiction prod already holds. Everything else the sweeps found prod lacking lands
here instead, merged across every dive:
  - jurisdictions prod doesn't hold at all, where a sweep found rules that apply (new-region candidates);
  - lower-scoring gaps in jurisdictions prod does hold.
Each carries the rules found, their primary sources, and any official API or feed the agents saw: the
starting point for writing an adapter or a curated import.

  python scripts/deep_dive_backlog.py          # reads tmp/deep_dive/<dive>_ranked.json for every saved dive

Writes data/deep_dives/ingestion_backlog.json and docs/ingestion-backlog-from-deep-dives.md.
"""
import datetime
import json
from pathlib import Path

ROOT = Path(__file__).parent.parent
TMP, SAVED = ROOT / "tmp" / "deep_dive", ROOT / "data" / "deep_dives"


def main():
    dives = sorted(p.name for p in SAVED.iterdir() if p.is_dir())
    reg = json.loads((SAVED / "sources.json").read_text(encoding="utf-8")) if (SAVED / "sources.json").exists() else {}
    items = {}
    for d in dives:
        f = TMP / f"{d}_ranked.json"
        if not f.exists():
            continue
        J = json.loads(f.read_text(encoding="utf-8"))
        by_key = {}
        for x in J["rules"]:
            by_key.setdefault(x["key"], []).append(x)
        for g in J["gaps"]:
            if g["kind"] != "missing" or g["blocking"]:
                continue
            top = sorted(by_key.get(g["key"], []), key=lambda x: -x["score"])[:4]
            b = items.setdefault(g["key"], {"key": g["key"], "continent": g["continent"], "in_prod": g["baseline"],
                                            "max_score": 0, "dives": {}})
            b["dives"][d] = {"score": g["score"], "notes": g["notes"],
                             "rules": [{k: x.get(k) for k in ("name", "citation", "status", "what", "money", "next_date",
                                                              "source_url", "source_kind", "score")} for x in top]}
            b["max_score"] = max(b["max_score"], g["score"])
    for k, b in items.items():
        b["sources"] = reg.get(k)
    ordered = sorted(items.values(), key=lambda b: (b["in_prod"], -b["max_score"], b["key"]))
    today = str(datetime.date.today())
    (SAVED / "ingestion_backlog.json").write_text(json.dumps({"as_of": today, "items": ordered}, indent=1, ensure_ascii=False),
                                                   encoding="utf-8")

    new = [b for b in ordered if not b["in_prod"]]
    old = [b for b in ordered if b["in_prod"]]
    L = [f"# Ingestion backlog from deep dives ({today})", "",
         "Rules the product deep dives found that prod lacks, but that don't block a page. They seed the next "
         "ingestion round. Built by `scripts/deep_dive_backlog.py` from the saved sweeps; see "
         "docs/deep-dive-process.md. Each country's findings across dives, with how well each rule is evidenced, are in "
         "docs/deep-dive-country-profiles.md.", "",
         f"## New-region candidates: {len(new)} jurisdictions prod doesn't hold", "",
         "| Jurisdiction | Continent | Top score | Dives | Strongest rule found | Official feed |", "|---|---|---|---|---|---|"]
    for b in new:
        best = max((r for dv in b["dives"].values() for r in dv["rules"]), key=lambda r: r.get("score") or 0, default={})
        feeds = ", ".join((b.get("sources") or {}).get("feeds", [])[:2])
        L.append(f"| {b['key']} | {b['continent']} | {b['max_score']} | {', '.join(b['dives'])} | "
                 f"{(best.get('name') or '')[:70]} | {feeds} |")
    L += ["", f"## Gaps in regions prod already holds: {len(old)} jurisdictions (below the blocking score)", "",
          "| Jurisdiction | Top score | Dives | Strongest rule found |", "|---|---|---|---|"]
    for b in old:
        best = max((r for dv in b["dives"].values() for r in dv["rules"]), key=lambda r: r.get("score") or 0, default={})
        L.append(f"| {b['key']} | {b['max_score']} | {', '.join(b['dives'])} | {(best.get('name') or '')[:80]} |")
    (ROOT / "docs" / "ingestion-backlog-from-deep-dives.md").write_text("\n".join(L) + "\n", encoding="utf-8")
    print(f"{len(ordered)} jurisdictions: {len(new)} new-region candidates, {len(old)} below-threshold gaps in prod regions")


if __name__ == "__main__":
    main()

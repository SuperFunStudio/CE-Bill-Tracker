"""Keep product deep dives current as prod grows: which jurisdictions need re-checking, per dive.

A sweep's verdicts are saved in the repo, under data/deep_dives/<dive>/, together with a fingerprint of
what prod held for each jurisdiction at the time. When prod gains a region, a law naming the product, or
a new packaging law, the fingerprint no longer matches, and `check` lists that jurisdiction for
re-research. It also writes a research slice for just those jurisdictions, so the re-sweep uses the
same brief and the same output format as the first sweep.

  # after a sweep and ranking, save its verdicts as the dive's record
  python scripts/deep_dive_refresh.py save --dive transit

  # after ingesting new regions or laws: what changed for every saved dive?
  python scripts/deep_dive_refresh.py check --dsn postgresql://... --all

A jurisdiction is stale when:
  - it is on the checklist but has no saved verdict (e.g. a newly ingested country);
  - prod now names the product there in a law or charge it didn't before;
  - prod's count of general packaging laws there changed;
  - its verdict is "unknown" or low confidence (usually the search budget ran out; the next turn retries);
  - its verdict is older than MAX_AGE_DAYS.

`save` also adds every primary source the sweep cited to data/deep_dives/sources.json, keyed by
jurisdiction. Re-sweep slices carry those known sources, so agents can fetch them directly instead of
spending web searches to find them again.
"""
import argparse
import asyncio
import datetime
import json
import sys
from pathlib import Path
from urllib.parse import urlparse

sys.path.insert(0, str(Path(__file__).parent))
import deep_dive_inventory  # noqa: E402

ROOT = Path(__file__).parent.parent
SAVED = ROOT / "data" / "deep_dives"
TMP = ROOT / "tmp" / "deep_dive"
MAX_AGE_DAYS = 365


def fingerprint(inv_rec: dict) -> dict:
    return {
        "tier": inv_rec.get("tier", "none"),
        "specific_law_ids": sorted(l["id"] for l in inv_rec.get("specific_laws", [])),
        # charge ids change on every curated reload, so match on labels
        "specific_charge_labels": sorted({c["label"] for c in inv_rec.get("specific_charges", [])}),
        "general_law_count": inv_rec.get("general_law_count", 0),
    }


def save(dive: str):
    inv = json.loads((TMP / f"{dive}_inventory.json").read_text(encoding="utf-8"))
    inv_by_key = {r["key"]: r for r in inv["jurisdictions"]}
    d = SAVED / dive
    d.mkdir(parents=True, exist_ok=True)
    research_path, verdicts_path = d / "research.json", d / "verdicts.json"
    research = {r["key"]: r for r in (json.loads(research_path.read_text(encoding="utf-8")) if research_path.exists() else [])}
    verdicts = json.loads(verdicts_path.read_text(encoding="utf-8")) if verdicts_path.exists() else {}
    n = 0
    for f in sorted((TMP / "research").glob("*.json")):
        for r in json.loads(f.read_text(encoding="utf-8")):
            if r.get("dive") != dive:
                continue
            research[r["key"]] = r          # a newer sweep of a jurisdiction replaces the older one
            verdicts[r["key"]] = {"verdict": r.get("verdict"), "as_of": inv["as_of"], "confidence": r.get("confidence"),
                                  "prod": fingerprint(inv_by_key.get(r["key"], {}))}
            n += 1
    research_path.write_text(json.dumps(sorted(research.values(), key=lambda r: r["key"]), indent=1, ensure_ascii=False), encoding="utf-8")
    verdicts_path.write_text(json.dumps(dict(sorted(verdicts.items())), indent=1, ensure_ascii=False), encoding="utf-8")
    nsrc = update_source_registry(research.values())
    print(f"{dive}: saved {n} records; {len(verdicts)} jurisdictions on record in {d.relative_to(ROOT)}; "
          f"source registry now {nsrc} jurisdictions")


def update_source_registry(records) -> int:
    """Remember where each jurisdiction's primary sources live (gazette, ministry, PRO, official feed), across
    every dive. A later sweep starts from these and fetches pages directly, which spends no web searches."""
    path = SAVED / "sources.json"
    reg = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
    for r in records:
        for rule in r.get("rules") or []:
            url = rule.get("source_url")
            if not url or rule.get("source_kind") == "secondary":
                continue
            host = urlparse(url).netloc.lower()
            entry = reg.setdefault(r["key"], {"hosts": {}, "feeds": []})
            h = entry["hosts"].setdefault(host, {"kind": rule.get("source_kind"), "format": rule.get("source_format"),
                                                 "examples": []})
            if url not in h["examples"] and len(h["examples"]) < 5:
                h["examples"].append(url)
            feed = rule.get("official_feed")
            if feed and feed not in entry["feeds"]:
                entry["feeds"].append(feed)
    path.write_text(json.dumps(dict(sorted(reg.items())), indent=1, ensure_ascii=False), encoding="utf-8")
    return len(reg)


async def check(dsn: str, dives: list[str]):
    today = datetime.date.today()
    (TMP / "slices").mkdir(parents=True, exist_ok=True)
    for dive in dives:
        vpath = SAVED / dive / "verdicts.json"
        if not vpath.exists():
            print(f"{dive}: no saved sweep; run the full process first")
            continue
        verdicts = json.loads(vpath.read_text(encoding="utf-8"))
        await deep_dive_inventory.run(dsn, dive, TMP)
        inv = json.loads((TMP / f"{dive}_inventory.json").read_text(encoding="utf-8"))
        stale = []
        for r in inv["jurisdictions"]:
            v = verdicts.get(r["key"])
            fp = fingerprint(r)
            if not v:
                why = "no verdict on record" + (" (new in prod)" if r.get("in_prod") else "")
            elif fp["tier"] != v["prod"]["tier"] or set(fp["specific_law_ids"]) - set(v["prod"]["specific_law_ids"]):
                why = f"prod now names the product (tier {v['prod']['tier']} -> {fp['tier']})"
            elif set(fp["specific_charge_labels"]) - set(v["prod"]["specific_charge_labels"]):
                why = "new fee or tax rows naming the product"
            elif fp["general_law_count"] != v["prod"]["general_law_count"]:
                why = f"packaging laws {v['prod']['general_law_count']} -> {fp['general_law_count']}"
            elif v.get("verdict") == "unknown" or v.get("confidence") == "low":
                # usually the search budget ran out or the source was unreachable; the next turn retries
                why = f"verdict {v.get('verdict')} / confidence {v.get('confidence')}: not settled yet"
            elif (today - datetime.date.fromisoformat(v["as_of"])).days > MAX_AGE_DAYS:
                why = f"verdict from {v['as_of']} is over {MAX_AGE_DAYS} days old"
            else:
                continue
            stale.append((r, why))
        print(f"\n{dive}: {len(stale)} of {len(inv['jurisdictions'])} jurisdictions need re-checking")
        for r, why in stale:
            print(f"  {r['key']:<8} {r['continent']:<14} {why}")
        if stale:
            reg_path = SAVED / "sources.json"
            reg = json.loads(reg_path.read_text(encoding="utf-8")) if reg_path.exists() else {}
            sl = [{"key": r["key"], "name": r["name"], f"{dive}_prod": r, "why_recheck": why,
                   "known_sources": reg.get(r["key"])} for r, why in stale]
            p = TMP / "slices" / f"refresh_{dive}.json"
            p.write_text(json.dumps(sl, indent=1, ensure_ascii=False), encoding="utf-8")
            print(f"  slice for the re-sweep: {p.relative_to(ROOT)} (use docs/deep-dive-sweep-brief.md, this dive only)")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("save"); s.add_argument("--dive", required=True)
    c = sub.add_parser("check"); c.add_argument("--dsn", required=True)
    g = c.add_mutually_exclusive_group(required=True)
    g.add_argument("--dive"); g.add_argument("--all", action="store_true")
    a = ap.parse_args()
    if a.cmd == "save":
        save(a.dive)
    else:
        dives = sorted(p.name for p in SAVED.iterdir() if p.is_dir()) if a.all else [a.dive]
        asyncio.run(check(a.dsn, dives))

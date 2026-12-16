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

`stamp` records what verification found (docs/deep-dive-verify-brief.md) on the saved records:
each checked rule gets a `verification` entry (status, date, primary URL, locator), corrected fields keep
their sweep value under `sweep_values`, and scope and verdict checks are recorded the same way. A rule
that verification confirmed or corrected is "verified"; one that only cites a secondary source, or that
couldn't be reached, stays a "lead". `scripts/deep_dive_profiles.py` builds per-country profiles from this.

  python scripts/deep_dive_refresh.py stamp --dive electronics --groups "e_*"

`routes` records the compliance-route pass (docs/deep-dive-pro-brief.md): who a producer joins or pays,
from tmp/deep_dive/pros/p_*_routes.json, as each saved record's `route`. A route the sweep already
captured (base brief `route` field) is only replaced by a newer pass:
  python scripts/deep_dive_refresh.py routes --dive electronics
  python scripts/deep_dive_refresh.py routes --dive electronics --field eol   (end-of-life pass,
  docs/deep-dive-eol-brief.md, tmp/deep_dive/eol/)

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
            prev_v = verdicts.get(r["key"], {})
            r = carry_stamps(research.get(r["key"]), r)
            research[r["key"]] = r          # a newer sweep of a jurisdiction replaces the older one
            verdicts[r["key"]] = {"verdict": r.get("verdict"), "as_of": inv["as_of"], "confidence": r.get("confidence"),
                                  "in_prod": bool(inv_by_key.get(r["key"], {}).get("in_prod")),
                                  "prod": fingerprint(inv_by_key.get(r["key"], {}))}
            if r.get("verified_as_of"):
                verdicts[r["key"]]["verified"] = r["verified_as_of"]
            n += 1
    research_path.write_text(json.dumps(sorted(research.values(), key=lambda r: r["key"]), indent=1, ensure_ascii=False), encoding="utf-8")
    verdicts_path.write_text(json.dumps(dict(sorted(verdicts.items())), indent=1, ensure_ascii=False), encoding="utf-8")
    nsrc = update_source_registry(research.values())
    print(f"{dive}: saved {n} records; {len(verdicts)} jurisdictions on record in {d.relative_to(ROOT)}; "
          f"source registry now {nsrc} jurisdictions")


STAMP_KEYS = ("verified_as_of", "scope_verification", "verdict_verification", "gap_verifications", "manual_downloads",
              "route", "eol")


def carry_stamps(old: dict | None, new: dict) -> dict:
    """Keep verification when a sweep record is saved again. Rules match by name. If the new rule still holds a
    value verification corrected (the same sweep saved twice), the correction is put back."""
    if not old:
        return new
    for k in STAMP_KEYS:
        if k in old and k not in new:
            new[k] = old[k]
    for f, v in ((old.get("scope_verification") or {}).get("sweep_values") or {}).items():
        if (new.get("scope") or {}).get(f) == v:
            new["scope"][f] = old["scope"][f]
    vv = old.get("verdict_verification") or {}
    if vv.get("sweep_verdict") == new.get("verdict"):
        new["verdict"] = old.get("verdict")
    old_rules = {ru.get("name"): ru for ru in old.get("rules") or []}
    for ru in new.get("rules") or []:
        o = old_rules.get(ru.get("name"))
        if not o or "verification" not in o or "verification" in ru:
            continue
        ru["verification"] = o["verification"]
        sv = o.get("sweep_values") or {}
        if sv:
            ru["sweep_values"] = sv
            for f, v in sv.items():
                if ru.get(f) == v:
                    ru[f] = o.get(f)
    return new


def _load(f: Path) -> list:
    try:
        data = json.loads(f.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, UnicodeDecodeError) as e:
        print(f"  ! skipped {f.name}: {e}")
        return []
    return data if isinstance(data, list) else []


def stamp(dive: str, groups: str):
    """Write verification results onto the dive's saved research records and verdicts."""
    d = SAVED / dive
    research_path, verdicts_path = d / "research.json", d / "verdicts.json"
    research = {r["key"]: r for r in json.loads(research_path.read_text(encoding="utf-8"))}
    verdicts = json.loads(verdicts_path.read_text(encoding="utf-8"))
    vdir = TMP / "verify"
    counts = {}
    touched = set()

    def entry(c, group):
        return {k: v for k, v in {"status": c.get("status"), "as_of": c.get("_as_of"), "primary_url": c.get("primary_url"),
                                  "locator": c.get("locator"), "note": c.get("note"), "group": group}.items() if v}

    for f in sorted(vdir.glob(f"{groups}_checks.json"), key=lambda f: f.stat().st_mtime):   # oldest first: a retry wins
        group = f.stem.replace("_checks", "")
        as_of = str(datetime.date.fromtimestamp(f.stat().st_mtime))
        for c in _load(f):
            if c.get("dive", dive) != dive or c.get("key") not in research:
                continue
            c["_as_of"] = as_of
            r = research[c["key"]]
            kind, status, corr = c.get("check"), c.get("status"), c.get("corrections") or {}
            if status == "unverifiable":     # a failed retry never undoes a settled check
                if kind == "rule":
                    rl = r.get("rules") or []
                    i = c.get("rule_idx")
                    prev = (rl[i].get("verification") or {}).get("status") if isinstance(i, int) and 0 <= i < len(rl) else None
                else:
                    prev = (r.get(f"{kind}_verification") or {}).get("status")
                if prev in ("confirmed", "corrected", "wrong"):
                    continue
            counts[(kind, status)] = counts.get((kind, status), 0) + 1
            touched.add(c["key"])
            if kind == "rule":
                rules = r.get("rules") or []
                i = c.get("rule_idx")
                if not (isinstance(i, int) and 0 <= i < len(rules) and rules[i].get("name") == c.get("rule_name")):
                    i = next((j for j, ru in enumerate(rules) if ru.get("name") == c.get("rule_name")), i)
                if not (isinstance(i, int) and 0 <= i < len(rules)):
                    print(f"  ! {c['key']}: no rule matches {c.get('rule_name')!r}")
                    continue
                ru = rules[i]
                if status == "corrected":
                    sv = ru.setdefault("sweep_values", {})
                    for fld, v in corr.items():
                        sv.setdefault(fld, ru.get(fld))
                        ru[fld] = v
                if status in ("confirmed", "corrected") and c.get("primary_url") and ru.get("source_kind") == "secondary":
                    ru.setdefault("sweep_values", {}).setdefault("source_url", ru.get("source_url"))
                    ru.setdefault("sweep_values", {}).setdefault("source_kind", "secondary")
                    ru["source_url"], ru["source_kind"] = c["primary_url"], "law"
                ru["verification"] = entry(c, group)
            elif kind == "scope":
                sc = r.get("scope")
                if not isinstance(sc, dict):   # sweep schemas use "scope": "v1" as a version marker
                    if sc:
                        r["scope_version"] = sc
                    sc = {}
                r["scope"] = sc
                e = entry(c, group)
                if status == "corrected":
                    sv = e.setdefault("sweep_values", {})
                    for fld, v in corr.items():
                        sv[fld] = sc.get(fld)
                        sc[fld] = v
                prev = (r.get("scope_verification") or {}).get("sweep_values")
                if prev:                     # stamping twice keeps the original sweep values
                    e["sweep_values"] = {**e.get("sweep_values", {}), **prev}
                r["scope_verification"] = e
            elif kind == "verdict":
                e = entry(c, group)
                e["sweep_verdict"] = (r.get("verdict_verification") or {}).get("sweep_verdict", r.get("verdict"))
                if status == "corrected" and corr.get("verdict"):
                    r["verdict"] = corr["verdict"]
                r["verdict_verification"] = e
            r["verified_as_of"] = as_of

    for f in sorted(vdir.glob(f"{groups}_result.json"), key=lambda f: f.stat().st_mtime):   # oldest first: a retry wins
        group = f.stem.replace("_result", "")
        as_of = str(datetime.date.fromtimestamp(f.stat().st_mtime))
        for it in _load(f):
            if it.get("dive") != dive or it.get("key") not in research:
                continue
            r = research[it["key"]]
            gv = [g for g in r.get("gap_verifications") or [] if g.get("group") != group or g.get("kind") != it.get("kind")]
            gv.append({"kind": it.get("kind"), "verdict": it.get("verdict"), "summary": it.get("summary"),
                       "as_of": as_of, "group": group})
            r["gap_verifications"] = gv
            md = r.get("manual_downloads") or []
            for m in it.get("needs_manual_download") or []:
                if isinstance(m, str):       # some agents give a bare URL
                    m = {"url": m}
                if m.get("url") and m["url"] not in {x["url"] for x in md}:
                    md.append({"url": m["url"], "settles": m.get("settles"), "group": group})
            if md:
                r["manual_downloads"] = md
            counts[("gap", it.get("verdict"))] = counts.get(("gap", it.get("verdict")), 0) + 1
            touched.add(it["key"])
            r["verified_as_of"] = r.get("verified_as_of") or as_of

    for k in touched:
        r = research[k]
        if k in verdicts:
            verdicts[k]["verdict"] = r.get("verdict")
            verdicts[k]["verified"] = r["verified_as_of"]
    research_path.write_text(json.dumps(sorted(research.values(), key=lambda r: r["key"]), indent=1, ensure_ascii=False), encoding="utf-8")
    verdicts_path.write_text(json.dumps(dict(sorted(verdicts.items())), indent=1, ensure_ascii=False), encoding="utf-8")
    print(f"{dive}: stamped {len(touched)} jurisdictions from {groups}")
    for (kind, status), n in sorted(counts.items(), key=lambda x: (str(x[0][0]), str(x[0][1]))):
        print(f"  {kind:<8} {status or '?':<16} {n}")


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
        # Official lists of approved schemes (PRO registers) and pages a hand check read: a route pass and a
        # Claude-in-Chrome check find these, and the law clients don't cover them, so keep them for the next dive.
        regs = []
        rt = r.get("route") or {}
        if rt.get("official_list_url") and rt.get("confidence") != "low":
            regs.append({"url": rt["official_list_url"], "what": "official list of approved schemes"})
        for fld in ("route", "eol"):
            for chk in ("manual_check", "image_check"):
                c = (r.get(fld) or {}).get(chk) or {}
                if c.get("status") in ("confirmed", "corrected") and c.get("primary_url"):
                    regs.append({"url": c["primary_url"], "what": f"{fld} source read by hand: {c.get('locator') or ''}"[:160]})
        if regs:
            entry = reg.setdefault(r["key"], {"hosts": {}, "feeds": []})
            have = {x["url"] for x in entry.setdefault("registers", [])}
            for x in regs:
                if x["url"] not in have:
                    entry["registers"].append(x)
                    have.add(x["url"])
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
            elif (v.get("verdict") == "unknown" or v.get("confidence") == "low") and not v.get("verified"):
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


PASSES = {  # field: (folder under tmp/deep_dive, default file pattern: first pass then check pass)
    "route": ("pros", "[pc]_*_routes.json"),
    "eol": ("eol", "[ek]_*_eol.json"),
}


def routes(dive: str, pattern: str | None = None, field: str = "route"):
    """Merge a pass (compliance routes or end-of-life rules) into data/deep_dives/<dive>/research.json as
    `route` or `eol`. Files are read oldest first, so a check pass wins over the first pass.
    A dive's own folder (pros_<dive>, eol_<dive>) is used when it exists; electronics used the bare one."""
    folder, default = PASSES[field]
    if (TMP / f"{folder}_{dive}").is_dir():
        folder = f"{folder}_{dive}"
    path = SAVED / dive / "research.json"
    research = json.loads(path.read_text(encoding="utf-8"))
    by_key = {r["key"]: r for r in research}
    n, missing = 0, []
    for f in sorted((TMP / folder).glob(pattern or default), key=lambda f: f.stat().st_mtime):
        for e in _load(f):
            r = by_key.get(e.get("key"))
            if not r or not e.get(field):
                missing.append(e.get("key"))
                continue
            rec = dict(e[field])
            rec["confidence"] = e.get("confidence")
            rec["checked_on"] = e.get("checked_on")
            rec["pass"] = f.name
            r[field] = rec
            n += 1
    path.write_text(json.dumps(research, indent=1, ensure_ascii=False), encoding="utf-8")
    have = sum(1 for r in research if r.get(field))
    need = sum(1 for r in research if r.get("verdict") in ("applies", "partial"))
    print(f"{dive} ({folder}): {n} {field} records; {have} of {need} jurisdictions with rules now have one"
          + (f"; skipped {missing}" if missing else ""))


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("save"); s.add_argument("--dive", required=True)
    t = sub.add_parser("stamp"); t.add_argument("--dive", required=True)
    t.add_argument("--groups", default="*", help="verify files to read: <groups>_checks.json and <groups>_result.json")
    ro = sub.add_parser("routes"); ro.add_argument("--dive", required=True)
    ro.add_argument("--field", default="route", choices=sorted(PASSES), help="route (who producers join) or eol")
    ro.add_argument("--pattern", default=None, help="override the pass's file pattern")
    c = sub.add_parser("check"); c.add_argument("--dsn", required=True)
    g = c.add_mutually_exclusive_group(required=True)
    g.add_argument("--dive"); g.add_argument("--all", action="store_true")
    a = ap.parse_args()
    if a.cmd == "save":
        save(a.dive)
    elif a.cmd == "stamp":
        stamp(a.dive, a.groups)
    elif a.cmd == "routes":
        routes(a.dive, a.pattern, a.field)
    else:
        dives = sorted(p.name for p in SAVED.iterdir() if p.is_dir()) if a.all else [a.dive]
        asyncio.run(check(a.dsn, dives))

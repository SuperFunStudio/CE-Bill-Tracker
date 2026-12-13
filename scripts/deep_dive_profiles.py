"""Per-country profiles built up across product deep dives.

Every dive gives each jurisdiction on its checklist a verdict and a list of rules, including jurisdictions
prod doesn't hold yet. This merges the saved records from every dive (data/deep_dives/<dive>/research.json)
into one profile per jurisdiction, and grades each rule by evidence:
  - verified:      a verification agent confirmed (or corrected) it against the law, gazette, regulator or PRO
  - primary_cited: the sweep cites a primary source, not yet checked by a second agent
  - lead:          only a secondary source, or verification couldn't reach a primary copy
  - refuted:       verification found the rule doesn't exist or isn't in force as described (kept, not loaded)

When a country is ingested, its profile is the starting point: verified rules can be loaded as curated rows,
leads need a source first. See docs/deep-dive-process.md.

  python scripts/deep_dive_profiles.py

Writes data/deep_dives/profiles.json and docs/deep-dive-country-profiles.md (detail for jurisdictions prod
doesn't hold; prod regions are in the JSON only).
"""
import datetime
import json
from pathlib import Path

ROOT = Path(__file__).parent.parent
SAVED = ROOT / "data" / "deep_dives"
RULE_FIELDS = ("name", "citation", "status", "what", "payer", "money", "next_date", "date_meaning", "reach",
               "source_url", "source_kind")
ORDER = {"verified": 0, "primary_cited": 1, "lead": 2, "refuted": 3}


def evidence(rule: dict) -> str:
    st = (rule.get("verification") or {}).get("status")
    if st == "wrong":
        return "refuted"
    if st in ("confirmed", "corrected"):
        return "verified"
    if st == "unverifiable" or rule.get("source_kind") in ("secondary", None):
        return "lead"
    return "primary_cited"


def main():
    sources = json.loads((SAVED / "sources.json").read_text(encoding="utf-8")) if (SAVED / "sources.json").exists() else {}
    profiles = {}
    for dd in sorted(p for p in SAVED.iterdir() if p.is_dir() and (p / "research.json").exists()):
        dive = dd.name
        research = json.loads((dd / "research.json").read_text(encoding="utf-8"))
        verdicts = json.loads((dd / "verdicts.json").read_text(encoding="utf-8")) if (dd / "verdicts.json").exists() else {}
        for r in research:
            k = r["key"]
            v = verdicts.get(k, {})
            p = profiles.setdefault(k, {"key": k, "in_prod": False, "dives": {}, "counts": dict.fromkeys(ORDER, 0)})
            p["in_prod"] = p["in_prod"] or bool(v.get("in_prod"))
            rules = []
            for ru in r.get("rules") or []:
                e = evidence(ru)
                p["counts"][e] += 1
                x = {f: ru.get(f) for f in RULE_FIELDS if ru.get(f) not in (None, "", [])}
                x["evidence"] = e
                if ru.get("verification"):
                    x["verification"] = ru["verification"]
                rules.append(x)
            rules.sort(key=lambda x: ORDER[x["evidence"]])
            dv = {"verdict": r.get("verdict"), "confidence": r.get("confidence"), "as_of": v.get("as_of"),
                  "verified_as_of": r.get("verified_as_of"), "rules": rules}
            for f in ("route", "eol", "scope", "scope_verification", "verdict_verification", "gap_verifications", "manual_downloads",
                      "single_use_verdict", "reuse_verdict"):
                if r.get(f):
                    dv[f] = r[f]
            p["dives"][dive] = dv
    for k, p in profiles.items():
        p["sources"] = sources.get(k)
        p["dives_with_rules"] = sorted(d for d, dv in p["dives"].items() if dv["verdict"] in ("applies", "partial"))
    today = str(datetime.date.today())
    ordered = sorted(profiles.values(), key=lambda p: (p["in_prod"], -len(p["dives_with_rules"]), p["key"]))
    (SAVED / "profiles.json").write_text(json.dumps({"as_of": today, "jurisdictions": ordered}, indent=1, ensure_ascii=False),
                                         encoding="utf-8")

    new = [p for p in ordered if not p["in_prod"] and p["dives_with_rules"]]
    L = [f"# Country profiles from deep dives ({today})", "",
         "What the product deep dives found for each jurisdiction prod doesn't hold yet, merged across dives. Built by "
         "`scripts/deep_dive_profiles.py` from data/deep_dives/<dive>/research.json; the full record, prod regions "
         "included, is data/deep_dives/profiles.json.", "",
         "Evidence: **verified** = checked against the law, gazette, regulator or PRO by a verification agent; "
         "**cited** = the sweep cites a primary source, not yet re-checked; **lead** = secondary source only, or the "
         "primary copy couldn't be reached; **refuted** = verification found it wrong (kept for the record, not loaded).", "",
         f"## {len(new)} jurisdictions with rules found, not in prod", "",
         "| Jurisdiction | Dives with rules | Verified | Cited | Lead | Refuted |", "|---|---|---|---|---|---|"]
    for p in new:
        c = p["counts"]
        L.append(f"| [{p['key']}](#{p['key'].lower()}) | {', '.join(p['dives_with_rules'])} | {c['verified']} | "
                 f"{c['primary_cited']} | {c['lead']} | {c['refuted']} |")
    tag = {"verified": "verified", "primary_cited": "cited", "lead": "lead", "refuted": "refuted"}
    for p in new:
        L += ["", f"## {p['key']}", ""]
        for dive, dv in p["dives"].items():
            if dv["verdict"] not in ("applies", "partial"):
                L.append(f"- **{dive}**: {dv['verdict']}")
                continue
            ver = f", verified {dv['verified_as_of']}" if dv.get("verified_as_of") else ""
            L.append(f"- **{dive}**: {dv['verdict']} (swept {dv.get('as_of') or '?'}{ver})")
            sc = dv.get("scope") or {}
            if isinstance(sc, str):          # bags and cups keep a brief-version tag here, not a scope record
                pass
            elif sc.get("covered") or sc.get("excluded"):
                sv = (dv.get("scope_verification") or {}).get("status")
                L.append(f"  - scope ({sc.get('model')}{', ' + sv if sv else ''}): covers {', '.join(sc.get('covered') or []) or '-'}"
                         + (f"; excludes {', '.join(sc['excluded'])}" if sc.get("excluded") else ""))
            rt = dv.get("route") or {}
            if rt.get("system"):
                names = ", ".join(x.get("name") for x in rt.get("pros") or [] if x.get("name")) or "none named"
                more = f" ({rt['pro_count']} in all)" if (rt.get("pro_count") or 0) > len(rt.get("pros") or []) else ""
                lst = f"; [official list]({rt['official_list_url']})" if rt.get("official_list_url") else ""
                L.append(f"  - who producers join or pay: {rt['system']}: {names}{more}{lst}")
            for ru in dv["rules"]:
                money = ru.get("money") or {}
                m = f" {money.get('amount')} {money.get('currency')} {money.get('basis')}" if money.get("amount") is not None else ""
                L.append(f"  - [{tag[ru['evidence']]}] {ru.get('name')} ({ru.get('citation') or 'no citation'}), "
                         f"{ru.get('status')}{m}. [source]({ru.get('source_url')})")
            for md in dv.get("manual_downloads") or []:
                L.append(f"  - manual download needed: {md['url']} ({md.get('settles') or ''})")
    (ROOT / "docs" / "deep-dive-country-profiles.md").write_text("\n".join(L) + "\n", encoding="utf-8")
    tot = {e: sum(p["counts"][e] for p in ordered) for e in ORDER}
    print(f"{len(ordered)} jurisdictions ({len(new)} not in prod with rules); rules by evidence: {tot}")


if __name__ == "__main__":
    main()

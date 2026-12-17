"""Rank law-adapter work by what the deep dives needed: docs/deep-dive-adapter-backlog.md.

For every jurisdiction, across all saved dives (data/deep_dives/*/research.json):
  value = dives where rules apply or apply in part (a law we'd want to read again next dive)
  pain  = rows that ended unconfirmed: low-confidence records, unverifiable rule checks, manual downloads,
          low-confidence route / end-of-life records
and whether app/ingestion/foreign.py already has a client for it. The action is:
  build   - no client: a new adapter (or a FAOLEX seed client where FAOLEX mirrors the gazette)
  seeds   - a client exists but rows still ended unconfirmed: add the packaging/EPR laws to its seeds, or fix it
  fix     - a client that a pass reported as failing (KNOWN_FAILURES)
US states are left out: their laws come in through LegiScan/OpenStates, not foreign.py.

  venv/Scripts/python.exe scripts/deep_dive_adapter_backlog.py
"""
import collections, json, sys
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from app.ingestion import foreign as F  # noqa: E402

SAVED = ROOT / "data" / "deep_dives"
OUT = ROOT / "docs" / "deep-dive-adapter-backlog.md"

# Clients a pass tried and that failed (keep this current; the reason goes in the table).
KNOWN_FAILURES = {
    "AU-ACT": "AustraliaActClient: legislation.act.gov.au answers HTTP 999 to scripts (transit, 2026-12-14); "
              "also lacks a/2021-4 Plastic Reduction Act and its 2023 Circular Economy successor (wraps_dips, 2026-12-15)",
    "AU-NSW": "legislation.nsw.gov.au now answers 403 to every scripted request, curl_cffi included, even for the "
              "seeded WARR Act 2001 (2026-12-16); needs the browser hand-off for the POEO (Waste) Regulation 2014 "
              "Part 8 and the PRCE Act 2021",
    "SI": "uradni-list.si client fails on an expired TLS certificate; PISRS not wired (wraps_dips, 2026-12-15)",
    "CL": "LeyChile answers HTTP 401 intermittently: Ley 21.794 and Ley 21.100 failed again on 2026-12-16 (seeded, "
          "retried by the monthly refresh). Ley 21.847 is in via idNorma 1229890 (2026-12-16)",
    "TH": "FAOLEX has no copy of TIS 2948-2562 or the food-contact PFAS draft; ratchakitcha not wired (wraps_dips, 2026-12-15)",
    "IN": "FAOLEX lacks the FSSAI PFAS draft and Tamil Nadu G.O. 84; tnpcb.gov.in times out from outside India "
          "(2026-12-16), so G.O. 84 needs the browser hand-off",
    "CY": "Cyprus FAOLEX client: packaging law 32(I)/2002 (FAOLEX 52418) came back empty, and 8 of 11 LEAP-pass "
          "PDFs are legacy-font Greek the garbled-text guard skips (2026-12-16); cylaw.org behind Cloudflare",
    "RO": "legislatie.just.ro geo-blocks non-RO IPs; FAOLEX copies predate later amendments (transit, 2026-12-14). "
          "LEAP pass added 8 FAOLEX laws incl. packaging GD 349 and batteries GD 1057 (2026-12-16)",
    "ZM": "AfricanLII search is behind a Cloudflare check and Zambia's law pages are blocked (2026-12-16); "
          "needs a Laws.Africa API token",
    "KR": "KoreaLawGoKrClient runs on the public OC=test id; prod has no OC of its own",
}

registry = {}
for key, cls in F.FOREIGN_CLIENTS.items():
    region = getattr(cls, "region", key)
    registry.setdefault(region, []).append(f"{key} ({cls.__name__})")


def client_for(k):
    if k in registry:
        return registry[k]
    if "-" in k:   # AU-NSW -> AU_NSW style keys, then the parent country
        sub = [v for kk, cls in F.FOREIGN_CLIENTS.items() for v in [f"{kk} ({cls.__name__})"]
               if kk.replace("_", "-") == k]
        return sub or None
    return None


value = collections.Counter()
pain = collections.Counter()
dives = collections.defaultdict(set)
examples = collections.defaultdict(list)
for f in sorted(SAVED.glob("*/research.json")):
    dive = f.parent.name
    for r in json.loads(f.read_text(encoding="utf-8")):
        k = r["key"]
        if k.startswith("US"):
            continue
        if r.get("verdict") in ("applies", "partial"):
            value[k] += 1
            dives[k].add(dive)
        p = len(r.get("manual_downloads") or [])
        p += sum(1 for ru in r.get("rules") or [] if (ru.get("verification") or {}).get("status") == "unverifiable")
        p += sum(1 for fld in ("route", "eol") if (r.get(fld) or {}).get("confidence") == "low"
                 and (r.get(fld) or {}).get("system") != "none")
        p += 1 if r.get("confidence") == "low" else 0
        pain[k] += p
        for ru in r.get("rules") or []:
            if ru.get("source_kind") in ("law", "regulator") and ru.get("citation") and len(examples[k]) < 3:
                c = str(ru.get("citation"))[:70]
                if c not in examples[k]:
                    examples[k].append(c)

sources = json.loads((SAVED / "sources.json").read_text(encoding="utf-8"))


def portals(k):
    hosts = (sources.get(k) or {}).get("hosts") or {}
    law = [h for h, v in hosts.items() if v.get("kind") == "law" and "faolex" not in h]
    return ", ".join(law[:3]) or "—", any("faolex" in h for h in hosts)


rows = []
for k in set(value) | set(pain):
    if not value[k] and not pain[k]:
        continue
    cl = client_for(k)
    if k in KNOWN_FAILURES:
        action = "fix"
    elif not cl:
        action = "build"
    elif pain[k]:
        action = "seeds"
    else:
        continue          # a client exists and nothing ended unconfirmed
    score = value[k] * 2 + pain[k]
    rows.append((action, score, k))

names = {}
for f in ("transit_inventory.json", "cups_inventory.json", "electronics_inventory.json", "bags_inventory.json"):
    p = ROOT / "tmp" / "deep_dive" / f
    if p.exists():
        for j in json.loads(p.read_text(encoding="utf-8"))["jurisdictions"]:
            if j.get("name") and j["name"] != j["key"]:
                names.setdefault(j["key"], j["name"])

lines = ["# Law-adapter backlog, ranked by what the deep dives needed",
         "",
         "Generated by `scripts/deep_dive_adapter_backlog.py` from every dive's `research.json` and "
         "`data/deep_dives/sources.json`; rerun it after each dive. Score = 2 × dives with rules there + rows that ended "
         "unconfirmed. A client in `app/ingestion/foreign.py` lets every later dive (and ingestion) read the law text "
         "directly instead of searching and failing on a blocked portal; see `docs/deep-dive-law-apis.md`. "
         "US states are out of scope (LegiScan/OpenStates).",
         "",
         "- **fix**: a client exists but a pass reported it failing.",
         "- **seeds**: a client exists, yet rows still ended unconfirmed — usually the packaging or EPR law isn't among "
         "its seeds. Cheapest work: add the law ids.",
         "- **build**: no client. Where FAOLEX mirrors the country's gazette, a `FaolexSeedClient` subclass with the law "
         "ids is a few lines; otherwise a new adapter for the national portal.",
         "- Scheme registers (approved PRO lists) aren't laws and no adapter covers them; they're kept in "
         "`sources.json` under `registers`.",
         ""]
names.update({
    "AT": "Austria", "AU": "Australia (federal)", "BE": "Belgium", "BG": "Bulgaria", "CA": "Canada (federal)",
    "CH": "Switzerland", "CY": "Cyprus", "CZ": "Czechia", "DE": "Germany", "DK": "Denmark", "EE": "Estonia",
    "ES": "Spain", "EU": "European Union", "FI": "Finland", "FR": "France", "GR": "Greece", "HR": "Croatia",
    "HU": "Hungary", "IE": "Ireland", "IT": "Italy", "LT": "Lithuania", "LU": "Luxembourg", "LV": "Latvia",
    "MT": "Malta", "NL": "Netherlands", "NO": "Norway", "PL": "Poland", "PT": "Portugal", "RO": "Romania",
    "SE": "Sweden", "SI": "Slovenia", "SK": "Slovakia", "TR": "Türkiye", "UK": "United Kingdom", "RU": "Russia",
    "BY": "Belarus", "DZ": "Algeria", "LA": "Laos", "LB": "Lebanon", "MM": "Myanmar", "MN": "Mongolia",
    "NI": "Nicaragua", "UZ": "Uzbekistan", "VE": "Venezuela", "BB": "Barbados",
    "UK-ENGLAND": "England", "UK-NI": "Northern Ireland", "UK-SCOTLAND": "Scotland", "UK-WALES": "Wales",
})

# First wave: the cheapest work that clears the most unconfirmed rows
fix = sorted((r for r in rows if r[0] == "fix"), key=lambda r: -r[1])
seeds = sorted((r for r in rows if r[0] == "seeds"), key=lambda r: -r[1])[:8]
fao = sorted((r for r in rows if r[0] == "build" and portals(r[2])[1]), key=lambda r: -r[1])[:8]
hard = sorted((r for r in rows if r[0] == "build" and not portals(r[2])[1]), key=lambda r: -r[1])[:8]
nm = lambda rs: ", ".join(f"{names.get(k, k)} ({s})" for _, s, k in rs) or "—"
lines += ["## First wave", "",
          f"1. **Fix** ({len(fix)}): {nm(fix)}.",
          f"2. **Add seeds** to existing clients, top 8: {nm(seeds)}.",
          f"3. **FAOLEX seed clients** (FAOLEX already mirrors their laws; a subclass plus ids), top 8: {nm(fao)}.",
          f"4. **New national adapters** (no FAOLEX copy seen; probe the portal first), top 8: {nm(hard)}.",
          "",
          "Numbers in brackets are scores. Steps 1–3 are hours of work each; step 4 is a session per portal, like the "
          "earlier foreign-law adapters (memory: foreign-law-scraper).", ""]
for action, title in (("fix", "Fix existing clients"), ("seeds", "Add seeds to existing clients"),
                      ("build", "Build new clients")):
    rs = sorted((r for r in rows if r[0] == action), key=lambda r: (-r[1], r[2]))
    if not rs:
        continue
    lines += [f"## {title} ({len(rs)})", ""]
    if action == "fix":
        lines += ["| Jurisdiction | Score | Dives | Problem |", "|---|---|---|---|"]
        for _, s, k in rs:
            lines.append(f"| {names.get(k, k)} ({k}) | {s} | {', '.join(sorted(dives[k])) or '—'} | {KNOWN_FAILURES[k]} |")
    else:
        lines += ["| Jurisdiction | Score | Dives with rules | Unconfirmed rows | " +
                  ("Client | Laws to seed" if action == "seeds" else "Law portals seen | FAOLEX copy seen | Laws to start with") + " |",
                  "|---|---|---|---|---|---|"]
        for _, s, k in rs:
            ex = "; ".join(examples[k]) or "—"
            if action == "seeds":
                lines.append(f"| {names.get(k, k)} ({k}) | {s} | {', '.join(sorted(dives[k])) or '—'} | {pain[k]} | "
                             f"{'; '.join(client_for(k))} | {ex} |")
            else:
                po, fa = portals(k)
                lines.append(f"| {names.get(k, k)} ({k}) | {s} | {', '.join(sorted(dives[k])) or '—'} | {pain[k]} | "
                             f"{po} | {'yes' if fa else '—'} | {ex} |")
    lines.append("")
# State, province and city rules, from data/deep_dives/rule_jurisdictions.json (scripts/
# deep_dive_rule_jurisdictions.py). Ranked the same way as countries: rules the dives needed there, and in
# how many dives; "Node" says whether app/geo/jurisdictions.py can attach a law row to it yet.
from app.geo.jurisdictions import seed_nodes  # noqa: E402

side = SAVED / "rule_jurisdictions.json"
if side.exists():
    codes = {n["code"] for n in seed_nodes()}
    sub_rules, sub_dives = collections.Counter(), collections.defaultdict(set)
    for k, code in json.loads(side.read_text(encoding="utf-8")).items():
        if code and not code.startswith("US"):
            sub_rules[code] += 1
            sub_dives[code].add(k.split("|")[0])
    ranked = sorted(sub_rules, key=lambda c: (-(len(sub_dives[c]) * 2 + sub_rules[c]), c))
    lines += [f"## State, province and city rules outside the US ({len(ranked)} places)", "",
              "From each rule's jurisdiction code (`data/deep_dives/rule_jurisdictions.json`). Score = 2 × dives + rules. "
              "Build order and sources: `docs/SUBNATIONAL_CITY_EXPANSION_PLAN.md`.", "",
              "| Place | Tier | Score | Dives | Rules | Node in tree |", "|---|---|---|---|---|---|"]
    for c in ranked:
        tier = "city" if c.count("-") >= 2 else "state/province"
        lines.append(f"| {c} | {tier} | {len(sub_dives[c]) * 2 + sub_rules[c]} | {', '.join(sorted(sub_dives[c]))} | "
                     f"{sub_rules[c]} | {'yes' if c in codes else '—'} |")
    lines.append("")
OUT.write_text("\n".join(l.replace("|", "/") if False else l for l in lines) + "\n", encoding="utf-8")
print(OUT, {a: sum(1 for r in rows if r[0] == a) for a in ("fix", "seeds", "build")})

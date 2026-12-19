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

  venv/Scripts/python.exe scripts/deep_dive_adapter_backlog.py [--prod-dsn DSN]

With --prod-dsn (or PROD_DSN), a coverage check matches every law the dives cited for a jurisdiction
against production by law number (app/ingestion/law_ids.py), else by title: "covered" means an adapter row
holds it (refreshed by ingestion); "hand-added" means only a deep-dive row (dd:) does. Scores then count only
uncovered laws, and a jurisdiction whose cited laws are all covered drops out of "seeds" into its own list.
"""
import os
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
    "AU-ACT": "legislation.act.gov.au's firewall blocks scripts (HTTP 999) and, from this network, a real browser too "
              "(2026-12-16); FAOLEX/LEAP hold no copy of the Circular Economy Act 2023 (A2023-39), its Regulation "
              "(SL2023-27), the Plastic Reduction Act 2021 or DI2020-256. Needs an Australian network or the PCO",
    "AU-NSW": "legislation.nsw.gov.au now answers 403 to every scripted request, curl_cffi included, even for the "
              "seeded WARR Act 2001 (2026-12-16); POEO (Waste) Regulation 2014 is in via the browser hand-off; the "
              "PRCE Act 2021 and the 2025-26 acts are on the sub-national plan",
    "LT": "e-seimas.lrs.lt answers 403 to every scripted request, browser User-Agent included (2026-12-18), so "
          "the portal seeds (TAIS.161216 packaging law, TAIS.241701 WEEE order, TAIS.2493 Environmental "
          "Protection Law) can't load; Law IX-517 is in via LT_FAOLEX (41619)",
    "SI": "uradni-list.si now fails TLS with a self-signed certificate in its chain (2026-12-16); the cited packaging "
          "decree (2021) and WEEE regulation (2015) are in via FAOLEX, so only refreshes of that client are lost",
    "TH": "FAOLEX has no copy of TIS 2948-2562 or the food-contact PFAS draft; ratchakitcha not wired (wraps_dips, 2026-12-15). "
          "Most other cited items are drafts, cabinet resolutions or DNP park notices",
    "CY": "cylaw.org's Cloudflare blocks scripts and, from this network, a real browser too (2026-12-16); ΚΔΠ 73/2015 "
          "(WEEE) is not on FAOLEX/LEAP. 8 of 11 LEAP-pass FAOLEX PDFs are legacy-font Greek the garbled-text guard skips",
    "RO": "legislatie.just.ro is unreachable from this network, browser included (2026-12-16); OUG 196/2005 "
          "(Environment Fund) seeded from FAOLEX, OUG 5/2015 (WEEE) is not on FAOLEX/LEAP",
    "KR": "KoreaLawGoKrClient runs on the public OC=test id; prod has no OC of its own",
}

registry = {}
for key, cls in F.FOREIGN_CLIENTS.items():
    region = getattr(cls, "region", key)
    registry.setdefault(region, []).append(f"{key} ({cls.__name__})")


# A sub-national place whose law sits on its country's national portal: legislation.gov.uk carries
# England, Scotland, Wales and Northern Ireland legislation, so the UK client is theirs too.
NATIONAL_PORTAL_COVERS = {"UK"}


def client_for(k):
    if k in registry:
        return registry[k]
    if "-" in k and k.split("-")[0] in NATIONAL_PORTAL_COVERS and k.split("-")[0] in registry:
        return registry[k.split("-")[0]]
    if "-" in k:   # AU-NSW -> AU_NSW style keys, else a seed client whose seeds carry this place (CA_PROVINCES)
        sub = [v for kk, cls in F.FOREIGN_CLIENTS.items() for v in [f"{kk} ({cls.__name__})"]
               if kk.replace("_", "-") == k
               or any(s.get("sub") == k for s in [*(getattr(cls, "seeds", None) or []), *F.extra_seeds(kk)])]
        return sub or None
    return None


value = collections.Counter()
pain = collections.Counter()
dives = collections.defaultdict(set)
examples = collections.defaultdict(list)
cites = collections.defaultdict(dict)   # jurisdiction -> {citation: cited URL}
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
            if ru.get("source_kind") in ("law", "regulator") and ru.get("citation"):
                cites[k].setdefault(str(ru.get("citation")).strip(), ru.get("url") or ru.get("source_url") or "")
                if len(examples[k]) < 3:
                    c = str(ru.get("citation"))[:70]
                    if c not in examples[k]:
                        examples[k].append(c)

sources = json.loads((SAVED / "sources.json").read_text(encoding="utf-8"))


def portals(k):
    hosts = (sources.get(k) or {}).get("hosts") or {}
    law = [h for h, v in hosts.items() if v.get("kind") == "law" and "faolex" not in h]
    return ", ".join(law[:3]) or "—", any("faolex" in h for h in hosts)


# Coverage check against production (optional): which cited laws a stored row already holds.
PROD_DSN = os.environ.get("PROD_DSN")
if "--prod-dsn" in sys.argv:
    PROD_DSN = sys.argv[sys.argv.index("--prod-dsn") + 1]
coverage: dict[str, dict[str, str]] = {}   # jurisdiction -> {citation: "covered" | "hand-added" | "missing"}
if PROD_DSN:
    import asyncio
    import asyncpg
    from app.ingestion.foreign import _same_law_title, _title_key
    from app.ingestion.law_ids import law_identifiers, own_identifiers, primary_identifier, source_identifiers

    async def _load():
        c = await asyncpg.connect(PROD_DSN)
        try:
            return await c.fetch("select region, state, foreign_id, title, title_native, bill_number, source_url from bills "
                                 "where region <> 'US' and foreign_id is not null")
        finally:
            await c.close()

    import re
    import unicodedata

    def _norm(t):
        t = unicodedata.normalize("NFKD", t or "").encode("ascii", "ignore").decode().lower()
        return re.sub(r"[^a-z0-9]+", " ", t).strip()

    # Where a citation's article reference starts: "arts. 2-3", "s.15", "§ 5 lg 2", "Art. 26 Bis", "r 3B(1)",
    # "Annex 1", "Part 3", "Ch 3". Without the cut, primary_identifier reads "arts. 2-3" as law number 2/3.
    _ARTICLE = re.compile(r"(?:,|\s)\s*(?:arts?\b\.?|articles?\b|art[ií]culos?\b|§|ss?\.\s*\d|secs?\b\.?|sections?\b|"
                          r"lg\b|paras?\b\.?|regs?\b\.?\s*\d|r\s+\d|items?\b|annex\b|anexo\b|part\s+[\dIVX]|ch\.?\s*\d|"
                          r"chapter\b|cl\.|nums?\.|fr\.|čl\.|pants\b)", re.I)

    def _canon(t):
        """'Legal Notice No. 176 of 2024' -> 'Legal Notice 176/2024', the form law_ids reads."""
        return re.sub(r"\b(?:nos?\.?\s*)?(\d{1,5})\s+of\s+((?:19|20)\d{2})\b", r"\1/\2", t or "", flags=re.I)

    # Seeds may say which national number or URL the dives cite them under ("aka"): a FAOLEX row is
    # stored under its FAOLEX record number and an English title, the citation under "NN 84/21".
    aka = collections.defaultdict(list)   # seed id -> [identifier or URL]; FAOLEX numbers and ELIs are unique
    from app.ingestion import foreign_subnational as _FS
    _lists = [v for m in (F, _FS) for v in vars(m).values()
              if isinstance(v, list) and v and isinstance(v[0], dict)]
    _lists += [F.extra_seeds(_key) for _key in F.FOREIGN_CLIENTS]
    for _lst in _lists:
        for _s in _lst:
            if isinstance(_s, dict) and _s.get("aka"):
                aka[str(_s.get("id") or _s.get("cc")).lower()] += [a for a in _s["aka"] if a not in aka[str(_s.get("id") or _s.get("cc")).lower()]]

    def _parts(cite):
        """Each law a citation names ("A s.19; B" -> A, B), cut before its article reference."""
        out = []
        for seg in re.split(r";|\bwith\b|\bas amended by\b|\(as amended", _canon(cite)):
            m = _ARTICLE.search(seg)
            # "B.C. Reg. 254/2023", "RLRQ c Q-2, r 46.01": a "Reg."/"r" that carries the law's own number
            # isn't an article reference, so look past it unless cutting there still leaves a number.
            while (m and re.match(r"[,\s]*(?:regs?\b|r\s)", m.group(0), re.I)
                   and not primary_identifier(seg[:m.start()]) and primary_identifier(seg)):
                m = _ARTICLE.search(seg, m.end())
            seg = (seg[:m.start()] if m else seg).strip(" ,.()")
            if seg:
                out.append(seg)
        return out or [cite]

    def _url_key(u):
        """A URL compared loosely: no scheme, www, query or trailing slash; percent-escapes decoded."""
        from urllib.parse import unquote
        u = unquote((u or "").strip().lower()).split("?")[0].split("#")[0].rstrip("/")
        return re.sub(r"^https?://(www\.)?", "", u)

    stored = collections.defaultdict(list)   # region -> [(kind, ids, title_key, normalised title, source id)]
    for r in asyncio.run(_load()):
        kind = "hand-added" if r["foreign_id"].startswith("dd:") else "covered"
        sid = r["foreign_id"].split(":", 2)[-1]
        ids = (own_identifiers(_canon(r["title"]), r["bill_number"], sid)
               | source_identifiers(r["foreign_id"]))
        names, urls = [], {_url_key(r["source_url"])}
        for a in aka.get(sid.lower(), []):
            if a.startswith("http"):
                urls.add(_url_key(a))
            else:
                ids |= set(law_identifiers(_canon(a)))
                names.append(a)
        stored[r["region"]].append((kind, ids, _title_key(r["title"] or ""),
                                    _norm(" | ".join([r["title"] or "", r["title_native"] or "", *names])), sid.lower(), urls))

    def _cover(k, cite, url=""):
        # Per law the citation names: its own number, else the number in the cited URL's path
        # ("vsebina/2021-01-1053"), plus any FAOLEX record the URL points at; a stored row's own id written
        # into the citation or URL (BWBR0034782, lta/2026/852); else its name, when a stored title contains
        # it ("Pakendiseadus" in "Packaging Act (Pakendiseadus)") or the titles match.
        hay = (cite + " " + url).lower()
        url_keys = source_identifiers(url)
        if not any(primary_identifier(p) for p in _parts(cite)):
            tail = "/".join(url.split("?")[0].rsplit("/", 2)[-2:])
            url_keys |= set(law_identifiers(tail)[:1])
        best = "missing"
        ukey = _url_key(url)
        for kind, ids, tkey, ntitle, sid, src in stored.get(k.split("-")[0], []):
            hit = bool(url_keys & ids) or (len(sid) >= 6 and sid in hay) or bool(ukey and len(ukey) > 20 and ukey in src)
            for part in _parts(cite):
                if hit:
                    break
                pid = primary_identifier(part)
                if pid:
                    hit = pid in ids
                    continue
                # Drop "(PakS)"-style abbreviations and a cut-off "(RT I 2004, 9, 52" so the bare name is matched.
                name = _norm(re.sub(r"\([^)]*\)?", " ", part))
                hit = ((len(name) >= 10 and f" {name} " in f" {ntitle} ")
                       or _same_law_title(_title_key(part), tkey))
            if hit:
                if kind == "covered":
                    return "covered"
                best = "hand-added"
        return best

    for k, cs in cites.items():
        if k.startswith("US"):
            continue
        # One entry per law: citations of different articles of the same act share its number.
        seen, cov = set(), {}
        for c in sorted(cs, key=len):
            lk = primary_identifier(_parts(c)[0]) or c.lower()
            if lk not in seen:
                seen.add(lk)
                cov[c] = _cover(k, c, cs[c])
        coverage[k] = cov


def uncovered_share(k):
    cov = coverage.get(k)
    if not cov:
        return 1.0
    return sum(1 for v in cov.values() if v != "covered") / len(cov)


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
        action = "covered" if coverage.get(k) and uncovered_share(k) == 0 else "seeds"
    else:
        continue          # a client exists and nothing ended unconfirmed
    score = value[k] * 2 + pain[k]
    if action == "seeds" and coverage.get(k):
        score = round(score * uncovered_share(k))   # count only laws production doesn't hold yet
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
                cov = coverage.get(k)
                if cov:
                    todo = [c[:70] for c, v in cov.items() if v != "covered"]
                    ex = "; ".join(todo[:4]) + (f"; +{len(todo) - 4} more" if len(todo) > 4 else "")
                    ex = f"{len(cov) - len(todo)} of {len(cov)} covered. To seed: {ex or '—'}"
                lines.append(f"| {names.get(k, k)} ({k}) | {s} | {', '.join(sorted(dives[k])) or '—'} | {pain[k]} | "
                             f"{'; '.join(client_for(k))} | {ex} |")
            else:
                po, fa = portals(k)
                lines.append(f"| {names.get(k, k)} ({k}) | {s} | {', '.join(sorted(dives[k])) or '—'} | {pain[k]} | "
                             f"{po} | {'yes' if fa else '—'} | {ex} |")
    lines.append("")
covered_rows = sorted((r for r in rows if r[0] == "covered"), key=lambda r: (-r[1], r[2]))
if coverage:
    n_all = sum(len(v) for v in coverage.values())
    n_cov = sum(1 for v in coverage.values() for x in v.values() if x == "covered")
    n_hand = sum(1 for v in coverage.values() for x in v.values() if x == "hand-added")
    lines += ["## Coverage check against production", "",
              f"Of {n_all} distinct laws the dives cited outside the US (grouped by law number), an adapter row holds {n_cov}; {n_hand} more exist only "
              "as hand-added deep-dive rows (no refresh); the rest are missing. \"Seeds\" scores above count only "
              "laws an adapter doesn't hold yet.", ""]
    if covered_rows:
        lines += [f"Every cited law now held by an adapter row (recheck on the next dive): "
                  f"{', '.join(f'{names.get(k, k)} ({k})' for _, _, k in covered_rows)}.", ""]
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
print(OUT, {a: sum(1 for r in rows if r[0] == a) for a in ("fix", "seeds", "build", "covered")})

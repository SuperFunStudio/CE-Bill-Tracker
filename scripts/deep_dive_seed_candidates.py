"""Turn deep-dive law citations into adapter seeds: run it once a dive is approved for the live site.

Every dive's research.json cites the laws it relied on (rules[].source_url / name / citation). For
jurisdictions that already have an adapter in app/ingestion/foreign.py, this script works out the
adapter's id for each cited law from its URL, drops the ones the adapter or prod already has,
test-fetches the rest through the real adapter, and (with --write) appends the ones that fetched to
data/foreign_seeds/<KEY>.json. sync_foreign merges those files into discovery, so the next refresh
(or an ingest_foreign.py --only-new run) ingests them. No edit to foreign.py needed.

Citations it can't turn into an id (portal search pages, PDFs on ministry sites, gazette issues) go to
data/deep_dives/needs_id.json: the work list for a Claude-in-Chrome id lookup.

    venv/Scripts/python.exe scripts/deep_dive_seed_candidates.py                      # all dives, plan only
    venv/Scripts/python.exe scripts/deep_dive_seed_candidates.py --dive wraps_dips    # one dive
    venv/Scripts/python.exe scripts/deep_dive_seed_candidates.py --fetch              # + test-fetch each
    venv/Scripts/python.exe scripts/deep_dive_seed_candidates.py --fetch --write      # + save the ones that fetched
    ... --dsn postgresql://signalscout:PW@127.0.0.1:5436/signalscout                  # dedupe against prod

Without --dsn it dedupes against the app's DATABASE_URL (local DB). Then ingest:
    venv/Scripts/python.exe scripts/ingest_foreign.py --region <KEY> --only-new --dsn <prod DSN>
"""
import argparse
import asyncio
import json
import os
import re
import sys
from collections import defaultdict
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from app.ingestion import foreign as F  # noqa: E402

SAVED = ROOT / "data" / "deep_dives"
NEEDS_ID = SAVED / "needs_id.json"
FETCH_DELAY_S = 2.0


def _q(url, name):
    return (parse_qs(urlparse(url).query).get(name) or [None])[0]


def _m(pattern, url, group=1):
    m = re.search(pattern, url, re.I)
    return unquote(m.group(group)) if m else None


# host substring -> (registry key or None to use the jurisdiction's own, id extractor)
RESOLVERS = [
    ("boe.es", "ES", lambda u: _q(u, "id") or _m(r"(BOE-A-\d{4}-\d+)", u)),
    ("normattiva.it", "IT", lambda u: _m(r"urn:nir:stato:([^~&#!]+)", u)),  # drop !vig= version and ~art
    ("paragraf.rs", "RS", lambda u: _m(r"/propisi/([^/?#]+)\.html", u)),
    ("gesetze-im-internet.de", "DE", lambda u: _m(r"gesetze-im-internet\.de/([^/]+)/", u)),
    ("retsinformation.dk", "DK", lambda u: _m(r"/eli/(lt[a-z]/\d{4}/\d+)", u)),
    ("lovdata.no", "NO", lambda u: _m(r"/dokument/((?:SF/forskrift|NL/lov)/[\d-]+)", u)),
    ("ris.bka.gv.at", "AT", lambda u: _q(u, "Gesetzesnummer")),
    ("legilux.public.lu", "LU", lambda u: _m(r"(eli/etat/leg/[^?#]+?/jo/fr)", u)),
    ("finlex.fi", "FI", lambda u: _m(r"saadoskokoelma/(\d{4}/\d+)", u)),
    ("slov-lex.sk", "SK", lambda u: _m(r"/ZZ/(\d{4}/\d+)", u)),
    ("likumi.lv", "LV", lambda u: _m(r"/ta/id/(\d+)", u)),
    ("e-seimas.lrs.lt", "LT", lambda u: _m(r"/(TAIS\.\d+)", u)),
    ("legislation.gov.uk", "UK", lambda u: _m(r"legislation\.gov\.uk/((?:ukpga|uksi|ssi|wsi|nisr|asp|anaw)/\d{4}/\d+)", u)),
    ("irishstatutebook.ie", "IE", lambda u: _m(r"(eli/\d{4}/(?:si|act)/\d+/made/en)", u)),
    ("riksdagen.se", "SE", lambda u: _m(r"(sfs-\d{4}-\d+)", u)),
    ("impo.com.uy", "UY", lambda u: _m(r"/bases/((?:leyes|decretos)/[\w-]+)", u)),
    ("bcn.cl", "CL", lambda u: _q(u, "idNorma")),
    ("leychile.cl", "CL", lambda u: _q(u, "idNorma")),
    ("bclaws.gov.bc.ca", "CA_BC", lambda u: _m(r"statreg/([\w]+_\d{2,4})", u)),
    ("legisquebec.gouv.qc.ca", "CA_QC", lambda u: _m(r"/document/(c[sr]/[^?#]+)", u)),
    ("flk.npc.gov.cn", "CN", lambda u: _q(u, "bbbs") or _q(u, "id")),
    ("zakon.rada.gov.ua", "UA", lambda u: _m(r"/laws/show/([^/?#]+)", u)),
    ("sso.agc.gov.sg", "SG", lambda u: _m(r"sso\.agc\.gov\.sg/((?:Act|SL)/[^/?#]+)", u)),
    ("riigiteataja.ee", "EE", lambda u: _m(r"/akt/(\d+)", u)),
    ("wetten.overheid.nl", "NL", lambda u: _m(r"(BWBR\d+)", u)),
    ("planalto.gov.br", "BR", lambda u: _m(r"/ccivil_03/(.+?\.html?)", u)),
]
FAOLEX_PREFIX = {c.prefix: k for k, c in F.FOREIGN_CLIENTS.items()
                 if isinstance(c, type) and issubclass(c, F.FaolexSeedClient) and c.prefix}


def registry_key(jur):
    """Research key -> registry key ("CA-BC" -> "CA_BC"); None when no adapter serves it."""
    k = jur.replace("-", "_")
    return k if k in F.FOREIGN_CLIENTS else None


def resolve(jur, url):
    """(registry key, adapter id) for a cited URL, or None."""
    host = urlparse(url or "").netloc.lower()
    if "faolex.fao.org" in host:
        m = re.search(r"/docs/pdf/([a-z]{3})(\d+)[A-Za-z]*\.pdf", url, re.I)
        if m and m.group(1).lower() in FAOLEX_PREFIX:
            key = FAOLEX_PREFIX[m.group(1).lower()]
            # Belgium shares one prefix across two clients: keep the dive's own region client.
            if m.group(1).lower() == "bel":
                key = registry_key(jur) or key
            return key, m.group(2)
        return None
    for frag, key, extract in RESOLVERS:
        if frag in host:
            sid = extract(url)
            return (key, sid.strip()) if sid else None
    return None


def in_code_ids(key):
    """Every string value in the client's module-level seed lists (best effort, for dedupe)."""
    ids = set()
    for name, v in vars(F).items():
        if re.match(r"[A-Z_]+_SEED(_LAWS)?$", name) and isinstance(v, list):
            for s in v:
                if isinstance(s, dict):
                    ids.update(str(x) for x in s.values() if isinstance(x, str))
                elif isinstance(s, tuple):
                    ids.update(str(x) for x in s)
    return ids


def norm_url(u):
    u = (u or "").strip().lower()
    return re.sub(r"^https?://(www\.)?", "", u).rstrip("/")


async def existing_rows(dsn):
    """(foreign_ids, normalised source_url -> foreign_id) from the DB. The URL map catches laws a dive
    added itself (foreign_id dd:<region>:<number>), which an id comparison can't see: seeding one of
    those would put the same law in twice, as happened with B.C. Reg. 254/2023 and Ley 21.368."""
    import asyncpg
    try:
        conn = await asyncpg.connect(dsn, ssl=False)
    except Exception as e:  # no DB reachable: dedupe against code + seed files only
        print(f"! no DB dedupe ({type(e).__name__}: {e})")
        return set(), {}
    try:
        rows = await conn.fetch("select foreign_id, source_url from bills where foreign_id is not null")
    finally:
        await conn.close()
    return {r[0] for r in rows}, {norm_url(r[1]): r[0] for r in rows if r[1]}


async def test_fetch(key, sid, label):
    async with F.FOREIGN_CLIENTS[key]() as client:
        try:
            law = await client.fetch(sid, label)
        except Exception as e:  # a fetch error is a failed candidate, not a crash
            return {"ok": False, "error": f"{type(e).__name__}: {e}"[:200]}
    if not law:
        return {"ok": False, "error": "adapter returned nothing (thin text, 404, repealed or blocked)"}
    return {"ok": True, "title": (law.title or "")[:150], "chars": len(law.full_text),
            "status_date": str(law.status_date) if law.status_date else None}


async def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dive", help="one dive folder under data/deep_dives (default: all)")
    ap.add_argument("--fetch", action="store_true", help="test-fetch each candidate through its adapter")
    ap.add_argument("--write", action="store_true", help="append fetched candidates to data/foreign_seeds/")
    ap.add_argument("--dsn", help="dedupe against this DB (default: app DATABASE_URL)")
    args = ap.parse_args()
    if args.write and not args.fetch:
        sys.exit("--write needs --fetch: only seeds that fetched get saved")

    files = [SAVED / args.dive / "research.json"] if args.dive else sorted(SAVED.glob("*/research.json"))
    from app.config import settings
    dsn = args.dsn or settings.database_url.replace("postgresql+asyncpg://", "postgresql://")
    in_db, by_url = await existing_rows(dsn)

    candidates, needs_id, already, same_law = {}, [], 0, []
    for f in files:
        dive = f.parent.name
        for r in json.loads(f.read_text(encoding="utf-8")):
            jur = r["key"]
            if jur.startswith("US"):
                continue
            for ru in r.get("rules") or []:
                if ru.get("source_kind") not in ("law", "regulator"):
                    continue
                url = ru.get("source_url") or ""
                hit = resolve(jur, url)
                if not hit:
                    if registry_key(jur) and ru.get("source_kind") == "law":
                        needs_id.append({"jurisdiction": jur, "adapter": registry_key(jur), "dive": dive,
                                         "name": ru.get("name"), "citation": ru.get("citation"), "url": url})
                    continue
                key, sid = hit
                if key not in F.FOREIGN_CLIENTS:
                    continue
                client = F.FOREIGN_CLIENTS[key]()
                fid = client.foreign_id_for(sid)
                if (sid in in_code_ids(key) or fid in in_db
                        or any(s["id"] == sid for s in F.extra_seeds(key))):
                    already += 1
                    continue
                if norm_url(url) in by_url:  # same law, stored under another id (usually a dive's dd: row)
                    same_law.append((key, sid, by_url[norm_url(url)]))
                    continue
                c = candidates.setdefault((key, sid), {"key": key, "id": sid, "en": ru.get("name") or "",
                                                       "from": [], "url": url})
                if dive not in c["from"]:
                    c["from"].append(dive)

    # one entry per law in the needs-id list
    seen, uniq = set(), []
    for n in needs_id:
        k = (n["jurisdiction"], (n["citation"] or n["name"] or "")[:80])
        if k not in seen:
            seen.add(k)
            uniq.append(n)
    NEEDS_ID.write_text(json.dumps(uniq, indent=1, ensure_ascii=False), encoding="utf-8")

    print(f"Dives: {len(files)}; cited laws already seeded or in the DB: {already}; "
          f"new candidates: {len(candidates)}; need an id lookup: {len(uniq)} -> {NEEDS_ID.relative_to(ROOT)}")
    for key, sid, fid in sorted(set(same_law)):
        print(f"  = skip {key} {sid}: same law already in the DB as {fid} (merge it if it should refresh)")
    by_key = defaultdict(list)
    for c in candidates.values():
        by_key[c["key"]].append(c)

    saved = 0
    for key in sorted(by_key):
        print(f"\n== {key} ({F.FOREIGN_CLIENTS[key].__name__})")
        good = []
        for c in by_key[key]:
            if args.fetch:
                c["fetch"] = await test_fetch(key, c["id"], c["en"])
                await asyncio.sleep(FETCH_DELAY_S)
                mark = "ok " if c["fetch"]["ok"] else "ERR"
                detail = (f"{c['fetch']['chars']} chars, {c['fetch']['title'][:70]}" if c["fetch"]["ok"]
                          else c["fetch"]["error"][:110])
                print(f"  {mark} {c['id']:45} {detail}")
                if c["fetch"]["ok"]:
                    good.append(c)
            else:
                print(f"  ?   {c['id']:45} {c['en'][:70]}  [{', '.join(c['from'])}]")
        if args.write and good:
            F.EXTRA_SEEDS_DIR.mkdir(parents=True, exist_ok=True)
            path = F.EXTRA_SEEDS_DIR / f"{key}.json"
            rows = json.loads(path.read_text(encoding="utf-8")) if path.exists() else []
            have = {r["id"] for r in rows}
            for c in good:
                if c["id"] not in have:
                    rows.append({"id": c["id"], "en": c["en"], "from": c["from"]})
                    saved += 1
            path.write_text(json.dumps(rows, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    if args.write:
        print(f"\nSaved {saved} seeds to {F.EXTRA_SEEDS_DIR.relative_to(ROOT)}/. Ingest with "
              f"scripts/ingest_foreign.py --region <KEY> --only-new.")
        # A FAOLEX seed with no date of its own, no record date and no year in its label lands undated.
        baseline_file = F.EXTRA_SEEDS_DIR / "faolex_undated_baseline.json"
        baseline = set(json.loads(baseline_file.read_text(encoding="utf-8"))) if baseline_file.exists() else set()
        F._faolex_dates.cache_clear()
        undated = sorted({s["id"] for _, s in F.faolex_seeds()
                          if F.faolex_seed_date(s) is None and s["id"] not in baseline})
        if undated:
            print(f"\n{len(undated)} FAOLEX seeds have no date yet and would land undated: {undated[:10]}"
                  f"{' ...' if len(undated) > 10 else ''}\nRead their Date of text before ingesting: "
                  f"scripts/faolex_seed_dates.py todo --new-only (tests fail until they're dated).")


if __name__ == "__main__":
    asyncio.run(main())

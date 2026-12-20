"""How circular-economy rules spread: city vs national, fee design criteria, step order within a country.

Read-only analysis over enacted, in-scope, non-amending laws, placed on butterfly steps with
app.classification.butterfly (the same rules the site uses). Three passes:

  1. City vs higher level. For each step a city law sits on, was there an earlier same-step rule at
     state, national or EU level in the same country (or US state)? Plus the earliest year per step by
     level, and how many EU member states had a step before the EU bloc did.
  2. Eco-modulation criteria. Groups the free-text compliance_details.eco_modulation.criteria into
     families (recycled content, recyclability, reuse, repairability, durability, hazardous substances,
     biodegradability, material/quantity) and traces first adoption by jurisdiction and macro-region.
     Caution: a consolidated act carries its base-act year (TW 1974, SE 1998), so early origins are soft.
  3. Step order per country (all levels) and per US state: take-back first vs bans first, and the median
     lag from take-back to design, recycled content, refurbish, bans and repair.

Results of the 2026-12-20 run are summarized in memory note policy-diffusion-analysis. Undated rows are
skipped, so re-run after date backfills (scripts/fix_status_dates_2026_12_20.py).

    venv/Scripts/python.exe scripts/policy_diffusion_2026_12_20.py --dsn "postgresql://...:5462/signalscout" [--dump rows.json]
    venv/Scripts/python.exe scripts/policy_diffusion_2026_12_20.py --from-json rows.json
"""
import argparse
import asyncio
import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent))

from app.classification.butterfly import butterfly_steps  # noqa: E402

EUMS = set("AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE".split())
MACRO: dict[str, str] = {"EU": "EU bloc"}
for _codes, _name in [
    (EUMS, "EU-27"),
    ("UK CH NO IS AL BA ME MK RS TR UA MD RU".split(), "Other Europe"),
    ("US CA".split(), "N. America"),
    ("MX AR BO BR CL CO CR DO EC PA PE PY UY BZ BB BS JM".split(), "Latin Am."),
    ("CN JP KR TW SG MY ID PH TH VN IN LK PK MN".split(), "Asia"),
    ("AU NZ FJ VU WS".split(), "Oceania"),
    ("AE BH IL JO".split(), "Middle East"),
    ("CI CM DZ ET GH KE MA MW MZ NG RW SC SN TN TZ UG ZA ZM ZW".split(), "Africa"),
]:
    for _c in _codes:
        MACRO[_c] = _name

CRITERIA = {
    "recyclability": r"recyclab|recoverab|recykling\)|kierrätettäv|ease of recovery|waste management requirement",
    "recycled content": r"recycled content|recycled material|recycled \(secondary\)|secondary raw|recycled/secondary"
                        r"|recycled/recovered|demand for secondary|switching to .*recycled|再生材料",
    "reuse / refill": r"reus|refill|multi-use|ponowne|uudelleenkäyt|single-use vs|returnab|réemploi|réutilis",
    "repairability": r"repair|naprawy|korjattav|réparab",
    "durability": r"durab|trwał|kestäv|obsolescence|long-life|durée de vie|lifespan",
    "hazardous substances": r"hazard|substanc|niebezpiecz|vaarall|disruptive|toxic",
    "biodegradability": r"biodegrad|compost",
    "material / quantity": r"material type|type of packaging|composition|quantity|weight|amount of packaging"
                           r"|material of which|low environmental impact material|lightweight",
}
STEPS = ["collect", "design", "BAN", "maintain", "refurb", "reuse", "content", "recycle", "leak", "parts", "share",
         "compost"]

QUERY = """
SELECT b.id, b.region, b.state, j.level AS jlevel, b.status, b.status_date, b.effective_date, b.is_amending,
       b.title, b.ai_summary, b.instrument_types, b.material_categories, b.adjacency, b.compliance_details
FROM bills b LEFT JOIN jurisdictions j ON j.id = b.jurisdiction_id
WHERE b.ce_relevant
"""


async def fetch(dsn: str) -> list[dict]:
    import asyncpg
    conn = await asyncpg.connect(dsn.replace("postgresql+asyncpg://", "postgresql://"), ssl=False)
    try:
        out = []
        for r in await conn.fetch(QUERY):
            d = dict(r)
            for k in ("instrument_types", "material_categories", "compliance_details"):
                if isinstance(d[k], str):
                    d[k] = json.loads(d[k])
            for k in ("status_date", "effective_date"):
                d[k] = d[k].isoformat() if d[k] else None
            out.append(d)
        return out
    finally:
        await conn.close()


def _present(details: dict | None, key: str) -> bool:
    return ((details or {}).get(key) or {}).get("status") == "present"


def prepare(rows: list[dict]) -> list[dict]:
    """Enacted, non-amending, dated rows with steps, ban flag and level attached."""
    out = []
    for r in rows:
        if r["status"] != "enacted" or r["is_amending"]:
            continue
        when = r["status_date"] or r["effective_date"]
        if not when:
            continue
        steps = butterfly_steps(r)
        r["y"] = int(when[:4])
        r["steps"] = steps
        r["ban"] = "product_ban" in set(r["instrument_types"] or [])
        # Design that isn't only a sale ban: an eco-modulated fee, a passport, or an ecodesign keyword.
        r["design_core"] = ("design" in steps and steps["design"] != "instrument") or (
            r["ban"] and "design" in steps and any(_present(r["compliance_details"], k)
                                                  for k in ("eco_modulation", "digital_product_passport")))
        r["lvl"] = "bloc" if r["region"] == "EU" else r["jlevel"]
        out.append(r)
    return out


def _has(r: dict, step: str) -> bool:
    return r["ban"] if step == "BAN" else step in r["steps"]


def city_vs_higher(dated: list[dict]) -> None:
    print("\n=== 1. City rules vs higher levels ===")

    def state_key(r: dict) -> tuple:
        parts = r["state"].split("-")
        return ("state", r["region"], parts[0] if r["region"] == "US" else "-".join(parts[:2]))

    first: dict = defaultdict(lambda: 9999)
    for r in dated:
        if r["lvl"] == "municipality":
            continue
        key = {"bloc": ("bloc", "EU"), "country": ("country", r["region"])}.get(r["lvl"])
        if r["lvl"] == "state":
            key = state_key(r)
        if key is None:
            continue
        for s in list(r["steps"]) + (["BAN"] if r["ban"] else []):
            first[(key, s)] = min(first[(key, s)], r["y"])

    tally: dict = defaultdict(Counter)
    examples = []
    for r in dated:
        if r["lvl"] != "municipality":
            continue
        parents = [("country", r["region"])] + ([("bloc", "EU")] if r["region"] in EUMS else [])
        if len(r["state"].split("-")) >= 2:
            parents.append(state_key(r))
        for s in list(r["steps"]) + (["BAN"] if r["ban"] else []):
            if s == "service":
                continue
            earlier = [first[(k, s)] for k in parents if first[(k, s)] < 9999]
            e = min(earlier, default=None)
            verdict = ("city first (higher level never)" if e is None else
                       "city first" if r["y"] < e else "same year" if r["y"] == e else "higher level first")
            tally[s][verdict] += 1
            if verdict != "higher level first":
                examples.append((s, r["y"], r["state"], e, r["title"][:70]))
    total = Counter()
    for s, c in sorted(tally.items(), key=lambda x: -sum(x[1].values())):
        print(f"  {s:9} {dict(c)}")
        total.update(c)
    print("  TOTAL step placements:", dict(total))
    print("  city-first cases:")
    for s, y, st, e, t in sorted(examples):
        print(f"    {s:8} {y} {st:18} higher={e} {t}")

    print("\n  earliest year per step, by level:")
    for s in STEPS:
        def earliest(pred):
            ys = [(r["y"], r["state"]) for r in dated if pred(r) and _has(r, s)]
            return min(ys) if ys else None
        print(f"    {s:9} EU {earliest(lambda r: r['lvl'] == 'bloc')} | member state "
              f"{earliest(lambda r: r['region'] in EUMS and r['lvl'] == 'country')} | US state "
              f"{earliest(lambda r: r['region'] == 'US' and r['lvl'] == 'state')} | US federal "
              f"{earliest(lambda r: r['region'] == 'US' and r['lvl'] == 'country')} | city "
              f"{earliest(lambda r: r['lvl'] == 'municipality')}")

    print("\n  EU member states that had a step before the EU bloc:")
    for s in STEPS:
        eu = min((r["y"] for r in dated if r["lvl"] == "bloc" and _has(r, s)), default=None)
        if eu is None:
            print(f"    {s:9} no EU act")
            continue
        firsts = {}
        for r in dated:
            if r["region"] in EUMS and _has(r, s):
                firsts[r["region"]] = min(firsts.get(r["region"], 9999), r["y"])
        before = sorted((y, c) for c, y in firsts.items() if y < eu)
        print(f"    {s:9} EU first {eu}: {len(before)} of {len(firsts)} earlier -> {before[:8]}")


def eco_criteria(rows: list[dict]) -> None:
    print("\n=== 2. Eco-modulation fee criteria: where each started and how far it spread ===")
    eco = []
    for r in rows:
        if r["status"] != "enacted" or r["is_amending"] or not _present(r["compliance_details"], "eco_modulation"):
            continue
        crit = " | ".join(str(c) for c in r["compliance_details"]["eco_modulation"].get("criteria") or []).lower()
        when = r["status_date"] or r["effective_date"]
        eco.append(dict(y=int(when[:4]) if when else None, region=r["region"], state=r["state"], lvl=r["jlevel"],
                        title=r["title"][:70],
                        cats={k for k, rx in CRITERIA.items() if re.search(rx, crit, re.I)}))
    print(f"  laws with eco-modulation: {len(eco)}   uncategorized: {sum(1 for e in eco if not e['cats'])}")

    def unit(e: dict) -> str:
        return e["state"] if e["region"] in ("US", "CA", "AU", "CN") and e["lvl"] == "state" else e["region"]

    for k in CRITERIA:
        hits = sorted((e for e in eco if k in e["cats"] and e["y"]), key=lambda e: e["y"])
        if not hits:
            continue
        firsts: dict = {}
        for e in hits:
            firsts.setdefault(unit(e), (e["y"], MACRO.get(e["region"], "?")))
        macros: dict = {}
        for u, (y, m) in sorted(firsts.items(), key=lambda x: x[1][0]):
            macros.setdefault(m, (y, u))
        post = sum(1 for y, _ in firsts.values() if y >= 2020)
        print(f"  ## {k}: {len(hits)} laws, {len(firsts)} jurisdictions ({post} adopted 2020+), "
              f"{len(macros)} macro-regions; first {hits[0]['y']} {hits[0]['state']}")
        print("     arrival by macro-region:", sorted(macros.items(), key=lambda x: x[1][0]))
        print("     adopters:", " ".join(f"{y}:{u}" for u, (y, _) in sorted(firsts.items(), key=lambda x: x[1][0])))


def step_order(dated: list[dict]) -> None:
    print("\n=== 3. Step order within a country ===")

    def tags(r: dict) -> set[str]:
        st, t = r["steps"], set()
        for step, label in (("collect", "take-back"), ("maintain", "repair"), ("refurb", "refurbish"),
                            ("reuse", "deposit"), ("content", "recycled content")):
            if step in st:
                t.add(label)
        if r["design_core"]:
            t.add("design")
        if r["ban"]:
            t.add("ban")
        return t

    def analyse(unitf, label: str, include) -> None:
        first: dict = defaultdict(dict)
        for r in dated:
            if not include(r):
                continue
            u = unitf(r)
            for t in tags(r):
                if t not in first[u] or r["y"] < first[u][t]:
                    first[u][t] = r["y"]
        first = {u: f for u, f in first.items() if f}
        leaders, followers, ban_first, tb_first = Counter(), Counter(), [], 0
        lags: dict = defaultdict(list)
        for u, f in first.items():
            m = min(f.values())
            leaders[" + ".join(sorted(k for k, y in f.items() if y == m))] += 1
            tb, bn = f.get("take-back"), f.get("ban")
            if bn is not None and (tb is None or bn < tb):
                ban_first.append((u, bn, tb))
            if tb is not None and all(tb <= y for y in f.values()):
                tb_first += 1
                followers.update(k for k in f if k != "take-back")
            if tb is not None:
                for k, y in f.items():
                    if k != "take-back":
                        lags[k].append(y - tb)
        print(f"\n  ## {label}: {len(first)} units")
        print("    first step(s):", leaders.most_common(10))
        print(f"    take-back first or tied-first: {tb_first}/{len(first)}")
        print("    steps that later followed take-back:", followers.most_common())
        print(f"    ban before take-back (or no take-back): {len(ban_first)} ->",
              sorted(ban_first, key=lambda x: x[1]))
        for k, ls in sorted(lags.items()):
            ls.sort()
            print(f"    lag after take-back {k:17} n={len(ls):3} median={ls[len(ls) // 2]:+}")

    analyse(lambda r: r["region"], "countries (all levels)", lambda r: r["region"] != "EU")
    analyse(lambda r: r["state"], "US states (state law only)", lambda r: r["region"] == "US" and r["lvl"] == "state")


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    src = ap.add_mutually_exclusive_group(required=True)
    src.add_argument("--dsn", help="postgresql://user:pw@host:port/db (read-only queries)")
    src.add_argument("--from-json", type=Path, help="rows saved earlier with --dump")
    ap.add_argument("--dump", type=Path, help="save the fetched rows as JSON for offline re-runs")
    args = ap.parse_args()

    rows = (json.loads(args.from_json.read_text(encoding="utf-8")) if args.from_json
            else asyncio.run(fetch(args.dsn)))
    if args.dump:
        args.dump.write_text(json.dumps(rows), encoding="utf-8")
    dated = prepare([dict(r) for r in rows])
    enacted = sum(1 for r in rows if r["status"] == "enacted" and not r["is_amending"])
    print(f"in-scope rows: {len(rows)}   enacted distinct laws: {enacted}   dated: {len(dated)}")
    city_vs_higher(dated)
    eco_criteria(rows)
    step_order(dated)


if __name__ == "__main__":
    main()

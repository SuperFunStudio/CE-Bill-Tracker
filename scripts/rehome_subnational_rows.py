"""Move state, province and city law rows onto their own jurisdiction codes and nodes (Wave 0, step 4 of
docs/SUBNATIONAL_CITY_EXPANSION_PLAN.md). Dry run by default: prints every change and writes nothing.

    venv/Scripts/python scripts/rehome_subnational_rows.py --dsn postgresql://... [--apply] [--no-fetch]

What it changes, in order:
1. Renames legacy codes on bills.state to the ISO scheme (UK-ENGLAND -> UK-ENG, BR-SP-SAO_PAULO ->
   BR-SP-SAOPAULO; app/geo/jurisdictions.py LEGACY_CODES).
2. Re-tags UK rows stored as plain "UK" to their nation when the instrument applies in one nation only:
   by legislation.gov.uk type (ssi/asp -> UK-SCT, wsi/asc/anaw -> UK-WLS, nisr/nia -> UK-NIR), else by a
   "(England)"-style title, else by an extent of one nation (read from legislation.gov.uk unless
   --no-fetch). Same rule as the leggov adapter (foreign.uk_nation), so a refresh keeps the result.
3. Folds duplicate UK laws (one law under two id spellings) into one row: the adapter row if there is
   one, else the row with a compliance pathway, else the lowest id. The keeper takes any compliance
   detail it lacks; rows pointing at the duplicate (deadlines, charges, programs, watchlists, cases)
   are re-pointed; the duplicate is taken out of scope with a note, not deleted.
4. Renames legacy codes in producer_charge, fee_program and source_watch.jurisdiction.
5. Seeds the jurisdiction tree and attaches every bill to its node (scripts/backfill_jurisdictions.py).
   The dry run lists, per code, how many rows move to which node, and any code with no node.

--apply runs 1-4 in one transaction, after saving the before-state of every touched row to
tmp/rehome_subnational_backup_<stamp>.json, then step 5 (idempotent) in a second one.
"""
import argparse
import asyncio
import datetime
import json
import os
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / "scripts"))

import asyncpg  # noqa: E402
import httpx  # noqa: E402

from app.geo.jurisdictions import LEGACY_CODES, canonical_code, jurisdiction_code, seed_nodes  # noqa: E402
from app.ingestion.foreign import uk_nation  # noqa: E402
from apply_deep_dive_fixes import uk_law_key  # noqa: E402

TODAY = datetime.date.today().isoformat()
UK_BASE = "https://www.legislation.gov.uk"
_EXTENT_RE = re.compile(r'RestrictExtent="([^"]*)"')
# Tables whose bill reference is re-pointed from a folded duplicate to its keeper.
REPOINT = [("compliance_deadlines", "bill_id"), ("producer_charge", "bill_id"), ("fee_program", "bill_id"),
           ("user_watchlist", "bill_id"), ("litigation_cases", "related_law_id"), ("bill_outcome", "bill_id")]
CODE_TABLES = [("producer_charge", "jurisdiction"), ("fee_program", "jurisdiction"), ("source_watch", "jurisdiction")]


async def uk_extent(http, key):
    """RestrictExtent of a UK instrument ("E", "E+W", ...) from legislation.gov.uk, or None."""
    typ, year, num = key
    try:
        r = await http.get(f"{UK_BASE}/{typ}/{year}/{num}/data.xml")
        r.raise_for_status()
    except httpx.HTTPError:
        return None
    m = _EXTENT_RE.search(r.text[:8000])
    return m.group(1) if m else None


async def plan_changes(conn, fetch):
    plan = {"renames": [], "uk_nations": [], "folds": [], "code_renames": [], "unresolved_uk": []}
    legacy = list(LEGACY_CODES)

    for r in await conn.fetch("select id, region, state, title from bills where upper(state) = any($1) order by id", legacy):
        plan["renames"].append({"id": r["id"], "from": r["state"], "to": canonical_code(r["state"]), "title": r["title"]})

    uk = await conn.fetch("select id, foreign_id, state, bill_number, source_url, title, ce_relevant from bills "
                          "where region = 'UK' order by id")
    async with httpx.AsyncClient(timeout=30, follow_redirects=True,
                                 headers={"User-Agent": "AtlasCircular-rehome/1.0"}) as http:
        for r in uk:
            if (r["state"] or "").upper() != "UK":
                continue
            key = uk_law_key(r["foreign_id"], r["bill_number"], r["source_url"])
            if key is None:
                plan["unresolved_uk"].append(f"{r['id']} {r['foreign_id']} {(r['title'] or '')[:70]}")
                continue
            path = "/".join(key)
            nation = uk_nation(path, r["title"] or "")
            if nation is None and fetch and key[0] in ("uksi", "ukpga"):
                nation = uk_nation(path, r["title"] or "", await uk_extent(http, key))
            if nation:
                plan["uk_nations"].append({"id": r["id"], "from": r["state"], "to": nation, "law": path,
                                           "title": r["title"]})

    # Duplicates: in-scope UK rows sharing one instrument key.
    groups = defaultdict(list)
    for r in uk:
        key = uk_law_key(r["foreign_id"], r["bill_number"], r["source_url"])
        if key and r["ce_relevant"]:
            groups[key].append(r)
    pathway = {x["bill_id"] for x in await conn.fetch("select distinct bill_id from compliance_pathway")}
    for key, rows in groups.items():
        if len(rows) < 2:
            continue
        rows.sort(key=lambda r: (str(r["foreign_id"] or "").startswith("dd:"), r["id"] not in pathway, r["id"]))
        keep = rows[0]
        for dup in rows[1:]:
            plan["folds"].append({"keep": keep["id"], "keep_fid": keep["foreign_id"], "dup": dup["id"],
                                  "dup_fid": dup["foreign_id"], "law": "/".join(key), "title": keep["title"]})

    for table, col in CODE_TABLES:
        for r in await conn.fetch(f"select {col} code, count(*) n from {table} where upper({col}) = any($1) group by 1",
                                  legacy):
            plan["code_renames"].append({"table": table, "from": r["code"], "to": canonical_code(r["code"]), "n": r["n"]})
    return plan


async def tree_preview(conn, plan):
    """Per jurisdiction code after the changes: rows, and where they hang now. Computed, not written."""
    after = {c["id"]: c["to"] for c in plan["renames"]}
    after.update({c["id"]: c["to"] for c in plan["uk_nations"]})
    folded = {f["dup"] for f in plan["folds"]}
    nodes = {n["code"] for n in seed_nodes()}
    existing = {r["id"]: r["code"] for r in await conn.fetch("select id, code from jurisdictions")}
    moves, missing = Counter(), Counter()
    for r in await conn.fetch("select id, region, state, jurisdiction_id from bills"):
        if r["id"] in folded:
            continue
        code = jurisdiction_code(r["region"], after.get(r["id"], r["state"]))
        now = existing.get(r["jurisdiction_id"], "NULL")
        if code not in nodes:
            missing[code] += 1
        elif now != code:
            moves[(now, code)] += 1
    return moves, missing


def print_plan(plan, moves, missing):
    print(f"1. Legacy state codes renamed: {len(plan['renames'])} rows")
    for c in plan["renames"]:
        print(f"   {c['id']:>7}  {c['from']} -> {c['to']}  {(c['title'] or '')[:70]}")
    by_nation = Counter(c["to"] for c in plan["uk_nations"])
    print(f"\n2. UK rows re-tagged to a nation: {len(plan['uk_nations'])} ({dict(sorted(by_nation.items()))})")
    for c in plan["uk_nations"]:
        print(f"   {c['id']:>7}  UK -> {c['to']:<6} {c['law']:<16} {(c['title'] or '')[:62]}")
    if plan["unresolved_uk"]:
        print(f"   (no instrument id, left as UK: {len(plan['unresolved_uk'])})")
        for u in plan["unresolved_uk"]:
            print(f"     {u}")
    print(f"\n3. Duplicate UK laws folded: {len(plan['folds'])}")
    for f in plan["folds"]:
        print(f"   keep {f['keep']} ({f['keep_fid']}), fold {f['dup']} ({f['dup_fid']})  {f['law']}  {(f['title'] or '')[:50]}")
    print(f"\n4. Legacy codes renamed in charge/program/watch tables: {sum(c['n'] for c in plan['code_renames'])} rows")
    for c in plan["code_renames"]:
        print(f"   {c['table']}: {c['from']} -> {c['to']} ({c['n']})")
    print(f"\n5. Jurisdiction nodes, after: {sum(moves.values())} rows change node")
    for (old, new), n in sorted(moves.items(), key=lambda kv: (kv[0][1], kv[0][0])):
        print(f"   {n:>5}  {old} -> {new}")
    if missing:
        print("   Codes with NO node (stay unattached; add them to app/geo/jurisdictions.py):")
        for code, n in missing.most_common():
            print(f"   {n:>5}  {code}")
    else:
        print("   Every code has a node.")


async def apply(conn, plan, stamp):
    ids = sorted({c["id"] for c in plan["renames"]} | {c["id"] for c in plan["uk_nations"]}
                 | {f["keep"] for f in plan["folds"]} | {f["dup"] for f in plan["folds"]})
    before = [dict(r) for r in await conn.fetch(
        "select id, foreign_id, state, ce_relevant, confidence_score, compliance_details::text cd from bills "
        "where id = any($1)", ids)]
    repointed = {}
    for t, col in REPOINT:
        dups = [f["dup"] for f in plan["folds"]]
        repointed[t] = [dict(r) for r in await conn.fetch(f"select id, {col} from {t} where {col} = any($1)", dups)] if dups else []
    backup = ROOT / "tmp" / f"rehome_subnational_backup_{stamp}.json"
    backup.parent.mkdir(exist_ok=True)
    backup.write_text(json.dumps({"bills": before, "repointed": repointed, "plan": plan}, default=str, indent=1),
                      encoding="utf-8")
    print(f"Before-state saved: {backup}")

    async with conn.transaction():
        for c in plan["renames"] + plan["uk_nations"]:
            await conn.execute("update bills set state = $1, updated_at = now() where id = $2", c["to"], c["id"])
        for f in plan["folds"]:
            keep_cd = json.loads(await conn.fetchval("select coalesce(compliance_details, '{}'::jsonb)::text from bills where id=$1", f["keep"]))
            dup_cd = json.loads(await conn.fetchval("select coalesce(compliance_details, '{}'::jsonb)::text from bills where id=$1", f["dup"]))
            for k, v in dup_cd.items():
                if k != "_corrections" and k not in keep_cd:
                    keep_cd[k] = v
            keep_cd.setdefault("_corrections", []).append(
                {"on": TODAY, "note": f"merged duplicate row {f['dup']} ({f['dup_fid']}) into this one"})
            dup_cd.setdefault("_corrections", []).append(
                {"on": TODAY, "note": f"duplicate of {f['keep']} ({f['keep_fid']}); out of scope so the law counts once"})
            await conn.execute("update bills set compliance_details = $1::jsonb, updated_at = now() where id = $2",
                               json.dumps(keep_cd), f["keep"])
            await conn.execute("update bills set ce_relevant = false, confidence_score = 1.0, compliance_details = $1::jsonb, "
                               "updated_at = now() where id = $2", json.dumps(dup_cd), f["dup"])
            for t, col in REPOINT:
                await conn.execute(f"update {t} set {col} = $1 where {col} = $2", f["keep"], f["dup"])
        for c in plan["code_renames"]:
            await conn.execute(f"update {c['table']} set jurisdiction = $1 where jurisdiction = $2", c["to"], c["from"])
    print("Steps 1-4 committed.")


async def attach_tree(dsn):
    os.environ["DATABASE_URL"] = dsn
    import backfill_jurisdictions as bf  # reads DATABASE_URL at import
    from app.database import AsyncSessionLocal
    async with AsyncSessionLocal() as db:
        code_to_id = await bf.seed_tree(db)
        updated, unmapped = await bf.map_bills(db, code_to_id)
        await bf.refresh_counts(db)
        await db.commit()
    print(f"5. Tree seeded ({len(code_to_id)} nodes); {updated} bills mapped.")
    for u in unmapped:
        print(f"   UNMAPPED {u}")


async def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dsn", default=os.environ.get("REHOME_DSN"))
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--no-fetch", action="store_true", help="don't read UK extents from legislation.gov.uk")
    a = ap.parse_args()
    if not a.dsn:
        raise SystemExit("--dsn (or REHOME_DSN) is required")
    conn = await asyncpg.connect(a.dsn, ssl=False)
    try:
        if not a.apply:
            await conn.execute("SET default_transaction_read_only = on")
        plan = await plan_changes(conn, fetch=not a.no_fetch)
        moves, missing = await tree_preview(conn, plan)
        print_plan(plan, moves, missing)
        if not a.apply:
            print("\nDRY RUN: nothing written. Re-run with --apply.")
            return
        await apply(conn, plan, datetime.datetime.now().strftime("%Y%m%d_%H%M%S"))
    finally:
        await conn.close()
    await attach_tree(a.dsn)


if __name__ == "__main__":
    asyncio.run(main())

"""Step 4 prep of docs/deep-dive-process.md: build the verification agents' input files (read-only on prod).

For every blocking gap in tmp/deep_dive/<dive>_ranked.json, attach what prod holds for that jurisdiction:
its law records (with the extracted reuse/ban/deadline envelopes for the laws the sweep named), fee rows and
upcoming deadlines. Verification agents follow docs/deep-dive-verify-brief.md and read these files.

  python scripts/deep_dive_verify_prep.py --dsn ... --dive cups --groups "v_a:BE,FR,LU" "v_b:ES,PT"
  (keys not named in any group go to a group called v_rest)
"""
import argparse
import asyncio
import json
from pathlib import Path

import asyncpg

ROOT = Path(__file__).parent.parent
TMP = ROOT / "tmp" / "deep_dive"
ENVELOPES = ["reuse_refill", "bans_restrictions", "deadlines", "fee_amounts", "covered_products", "exemptions"]


def where_for(key):
    """SQL filter on bills (region, state) for a checklist key; the inverse of deep_dive_inventory.key_for."""
    if key.startswith("US-"):
        return "region='US' and split_part(state,'-',1)=$1", key[3:]
    if key == "US":
        return "region='US' and state=$1", "US"
    if "-" in key:
        return "state=$1", key
    return "region=$1", key


def charge_where(key):
    if key.startswith("US-"):
        return "jurisdiction like $1", key + "%"
    return "(jurisdiction=$1 or jurisdiction like $1 || '-%')", key


async def run(dsn, dive, groups):
    ranked = json.loads((TMP / f"{dive}_ranked.json").read_text(encoding="utf-8"))
    rules_by_key = {}
    for r in ranked["rules"]:
        rules_by_key.setdefault(r["key"], []).append({k: r.get(k) for k in (
            "side", "kind", "name", "citation", "status", "what", "money", "next_date", "date_meaning", "reach",
            "reach_note", "source_url", "source_kind", "score", "products", "materials", "definition_quote",
            "definition_gloss", "pfas_limit", "takeout") if k in r})
    gaps = [g for g in ranked["gaps"] if g["blocking"]]
    conn = await asyncpg.connect(dsn, ssl=False)
    items = []
    for g in gaps:
        w, arg = where_for(g["key"])
        bills = await conn.fetch(
            f"select id, region, state, bill_number, title, status, status_date, effective_date, instrument_type, source_url "
            f"from bills where ce_relevant and {w} order by status_date desc nulls last limit 80", arg)
        ids = set(int(i) for i in g["prod_ids"] if str(i).isdigit()) | {b["id"] for b in bills if b["id"] in g["prod_ids"]}
        details = {}
        for bid in ids:
            raw = await conn.fetchval("select compliance_details::text from bills where id=$1", bid)
            cd = json.loads(raw) if raw else {}
            details[bid] = {k: cd.get(k) for k in ENVELOPES + ["_corrections"] if cd.get(k) not in (None, [], {})}
        cw, carg = charge_where(g["key"])
        charges = await conn.fetch(
            f"select id, label, amount::text, currency, basis, effective_from, effective_to, status, origin, source_url "
            f"from producer_charge where {cw} and status <> 'illustrative' order by label", carg)
        dls = await conn.fetch(
            "select bill_id, deadline_type, deadline_date, description from compliance_deadlines where bill_id = any($1::int[]) "
            "order by deadline_date", list(ids) or [0])
        items.append({
            "dive": dive, "key": g["key"], "kind": g["kind"], "score": g["score"], "notes": g["notes"],
            "rules": rules_by_key.get(g["key"], []),
            "prod": {"bills": [{**dict(b), "status_date": str(b["status_date"] or ""), "effective_date": str(b["effective_date"] or "")}
                               for b in bills],
                     "details_for_named_bills": details,
                     "charges": [{**dict(c), "effective_from": str(c["effective_from"] or ""), "effective_to": str(c["effective_to"] or "")}
                                 for c in charges],
                     "deadlines": [{**dict(d), "deadline_date": str(d["deadline_date"])} for d in dls]}})
    await conn.close()

    out = TMP / "verify"
    out.mkdir(parents=True, exist_ok=True)
    named = {}
    for spec in groups:
        name, keys = spec.split(":", 1)
        for k in keys.split(","):
            named[k.strip()] = name
    by_group = {}
    for it in items:
        by_group.setdefault(named.get(it["key"], "v_rest"), []).append(it)
    for name, its in by_group.items():
        (out / f"{name}.json").write_text(json.dumps(its, indent=1, ensure_ascii=False, default=str), encoding="utf-8")
        print(f"{name}: {len(its)} items ({', '.join(i['key'] for i in its)})")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--dive", required=True)
    ap.add_argument("--groups", nargs="*", default=[])
    a = ap.parse_args()
    asyncio.run(run(a.dsn, a.dive, a.groups))

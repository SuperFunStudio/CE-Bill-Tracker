"""Fold a duplicate law row into the row that keeps it, the way rehome_subnational_rows.py folds UK
duplicates. Dry run by default.

    venv/Scripts/python scripts/fold_duplicate_rows.py --dsn postgresql://... \
        --pair 128202=AT:ris:20000141 --pair 128223=IN:faolex:mh-plastic-2018 [--apply]

Each --pair is <duplicate bill id>=<keeper foreign_id> (or =<keeper bill id>). The keeper takes any
compliance_details key it lacks and the duplicate's deep-dive notes; rows pointing at the duplicate
(deadlines, charges, programs, watchlists, cases, outcomes, transposition links) move to the keeper; the
duplicate is taken out of scope with a note, not deleted. Before-state goes to tmp/fold_backup_<stamp>.json.
Typical use: a deep dive added a law by hand ("dd:" row) that an adapter has since ingested.
"""
import argparse
import asyncio
import datetime
import json
import os
import sys
from pathlib import Path

import asyncpg

ROOT = Path(__file__).resolve().parents[1]
TODAY = datetime.date.today().isoformat()
sys.path.insert(0, str(ROOT))
from app.ingestion.fold import FOLDED_NOTE, REPOINT, repoint_where  # noqa: E402  (shared with sync_foreign's automatic folds)


async def resolve(conn, spec):
    dup, keep = spec.split("=", 1)
    keep_row = await conn.fetchrow(
        "select id, foreign_id, state, title from bills where " + ("id=$1" if keep.isdigit() else "foreign_id=$1"),
        int(keep) if keep.isdigit() else keep)
    dup_row = await conn.fetchrow("select id, foreign_id, state, title, ce_relevant from bills where id=$1", int(dup))
    return dup_row, keep_row


async def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dsn", default=os.environ.get("FOLD_DSN"))
    ap.add_argument("--pair", action="append", required=True)
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()
    if not a.dsn:
        raise SystemExit("--dsn (or FOLD_DSN) is required")
    conn = await asyncpg.connect(a.dsn, ssl=False)
    try:
        if not a.apply:
            await conn.execute("SET default_transaction_read_only = on")
        folds = []
        for spec in a.pair:
            dup, keep = await resolve(conn, spec)
            if not dup or not keep:
                print(f"  ! {spec}: {'duplicate' if not dup else 'keeper'} not found; skipped")
                continue
            if dup["id"] == keep["id"]:
                print(f"  ! {spec}: same row; skipped")
                continue
            refs = {t: await conn.fetchval(f"select count(*) from {t} where {repoint_where(t, c, '$1')}", dup["id"])
                    for t, c in REPOINT}
            stay = await conn.fetchval("select count(*) from producer_charge where bill_id=$1 and origin='law_extraction' "
                                       "and reviewed", dup["id"])
            if stay:
                print(f"  ! {dup['id']}: {stay} hand-reviewed law_extraction charge(s) stay on the duplicate (still served)")
            print(f"  fold {dup['id']} ({dup['foreign_id']}, {dup['state']}) into {keep['id']} ({keep['foreign_id']}, "
                  f"{keep['state']}); moves {', '.join(f'{n} {t}' for t, n in refs.items() if n) or 'nothing'}")
            print(f"       {(dup['title'] or '')[:80]}\n    -> {(keep['title'] or '')[:80]}")
            folds.append((dup, keep))
        if not a.apply:
            print("\nDRY RUN: nothing written. Re-run with --apply.")
            return
        ids = [d["id"] for d, _ in folds] + [k["id"] for _, k in folds]
        before = [dict(r) for r in await conn.fetch(
            "select id, ce_relevant, compliance_details::text cd from bills where id = any($1)", ids)]
        backup = ROOT / "tmp" / f"fold_backup_{datetime.datetime.now():%Y%m%d_%H%M%S}.json"
        backup.parent.mkdir(exist_ok=True)
        backup.write_text(json.dumps({"bills": before, "pairs": a.pair}, default=str, indent=1), encoding="utf-8")
        async with conn.transaction():
            for dup, keep in folds:
                kcd = json.loads(await conn.fetchval("select coalesce(compliance_details,'{}'::jsonb)::text from bills where id=$1", keep["id"]))
                dcd = json.loads(await conn.fetchval("select coalesce(compliance_details,'{}'::jsonb)::text from bills where id=$1", dup["id"]))
                for k, v in dcd.items():
                    if k not in ("_corrections", "_duplicate_of") and k not in kcd:
                        kcd[k] = v
                kcd.setdefault("_corrections", []).extend(dcd.get("_corrections") or [])
                kcd["_corrections"].append({"on": TODAY, "note": f"merged duplicate row {dup['id']} ({dup['foreign_id']}) into this one"})
                dcd.setdefault("_corrections", []).append(
                    {"on": TODAY, "note": f"{FOLDED_NOTE}{keep['id']} ({keep['foreign_id']}); out of scope so the law counts once"})
                dcd["_duplicate_of"] = keep["id"]
                await conn.execute("update bills set compliance_details=$1::jsonb, updated_at=now() where id=$2", json.dumps(kcd), keep["id"])
                await conn.execute("update bills set ce_relevant=false, confidence_score=1.0, compliance_details=$1::jsonb, "
                                   "updated_at=now() where id=$2", json.dumps(dcd), dup["id"])
                for t, c in REPOINT:
                    if t == "bill_transposition":  # the pair may already exist on the keeper
                        await conn.execute(f"delete from {t} where {c}=$1 and eu_bill_id in "
                                           f"(select eu_bill_id from {t} where {c}=$2)", dup["id"], keep["id"])
                    await conn.execute(f"update {t} set {c}=$1 where {repoint_where(t, c, '$2')}", keep["id"], dup["id"])
        print(f"APPLIED: {len(folds)} folded. Before-state: {backup}")
    finally:
        await conn.close()


if __name__ == "__main__":
    asyncio.run(main())

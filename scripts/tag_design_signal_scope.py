"""Tag design signals with domain (packaging / product / both), packaging materials and formats.

Dry run by default: calls Haiku, writes tmp/design_scope_tags.json, prints a summary, writes nothing
to the database (and needs no migration-053 columns, so it can run before the deploy).

    venv/Scripts/python scripts/tag_design_signal_scope.py --dsn "postgresql://signalscout:PW@127.0.0.1:5436/signalscout"
    venv/Scripts/python scripts/tag_design_signal_scope.py --dsn ... --apply                       # tag untagged signals
    venv/Scripts/python scripts/tag_design_signal_scope.py --dsn ... --apply --from-json tmp/design_scope_tags.json

--from-json applies a reviewed dry-run file without calling Haiku again. Signals a reviewer has
approved or corrected are never re-tagged (their tags are edited in the admin review tab).
See app/synthesis/design_scope.py.
"""
from __future__ import annotations

import argparse
import asyncio
import json
import sys
from collections import Counter
from pathlib import Path

import asyncpg

sys.path.insert(0, str(Path(__file__).parent.parent))
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

from app.synthesis.design_scope import SCOPE_MODEL, DesignScopeTagger  # noqa: E402

TMP = Path(__file__).parent.parent / "tmp"


def _dsn(d: str) -> str:
    return d.replace("postgresql+asyncpg://", "postgresql://")


async def _load(conn, apply: bool, retag: bool, limit: int | None) -> list[dict]:
    where = []
    if apply:  # the 053 columns exist once we're applying
        where.append("s.superseded_at IS NULL")
        where.append("s.review_status NOT IN ('approved', 'corrected')")
        if not retag:
            where.append("s.scope_tagged_at IS NULL")
    q = f"""
        SELECT s.id, s.bill_id, s.lever, s.obligation_type, s.design_action, s.source_excerpt,
               b.region, b.state, b.bill_number, b.title, b.material_categories
        FROM bill_design_signal s JOIN bills b ON b.id = s.bill_id
        {('WHERE ' + ' AND '.join(where)) if where else ''}
        ORDER BY s.bill_id, s.id
    """
    rows = [dict(r) for r in await conn.fetch(q)]
    if limit:
        keep = sorted({r["bill_id"] for r in rows})[:limit]
        rows = [r for r in rows if r["bill_id"] in set(keep)]
    return rows


async def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--apply", action="store_true", help="write tags (needs migration 053)")
    ap.add_argument("--retag", action="store_true", help="re-tag already-tagged unreviewed signals")
    ap.add_argument("--from-json", default=None, help="apply a saved dry-run file, no Haiku calls")
    ap.add_argument("--limit", type=int, default=None, help="only the first N laws (test run)")
    ap.add_argument("--concurrency", type=int, default=6)
    args = ap.parse_args()

    conn = await asyncpg.connect(_dsn(args.dsn))
    try:
        if args.from_json:
            tags = json.loads(Path(args.from_json).read_text(encoding="utf-8"))
        else:
            rows = await _load(conn, args.apply, args.retag, args.limit)
            by_bill: dict[int, list[dict]] = {}
            for r in rows:
                by_bill.setdefault(r["bill_id"], []).append(r)
            print(f"Tagging {len(rows)} signals across {len(by_bill)} laws ...")

            tagger = DesignScopeTagger()
            sem = asyncio.Semaphore(args.concurrency)
            tags: list[dict] = []
            done = 0

            async def one(sigs: list[dict]):
                nonlocal done
                r0 = sigs[0]
                mats = r0["material_categories"]
                if isinstance(mats, str):
                    mats = json.loads(mats)
                bill = {
                    "jurisdiction": r0["state"] if r0["region"] == "US" else r0["region"],
                    "bill_number": r0["bill_number"], "title": r0["title"],
                    "material_categories": mats or [],
                }
                async with sem:
                    try:
                        out = await tagger.tag_bill(bill, sigs)
                    except Exception as e:  # one bad law shouldn't sink the run
                        print(f"  ! {bill['jurisdiction']} {bill['bill_number']}: {type(e).__name__}: {e}")
                        return
                text = {s["id"]: s for s in sigs}
                for t in out:
                    s = text[t.signal_id]
                    tags.append({
                        "id": t.signal_id, "domain": t.domain, "materials": t.materials,
                        "forms": t.forms, "scope": t.scope, "dropped": t.dropped,
                        "jurisdiction": bill["jurisdiction"], "bill_number": bill["bill_number"],
                        "lever": s["lever"], "design_action": s["design_action"],
                    })
                done += 1
                if done % 50 == 0:
                    print(f"  {done}/{len(by_bill)} laws")

            await asyncio.gather(*[one(v) for v in by_bill.values()])
            TMP.mkdir(exist_ok=True)
            out_path = TMP / "design_scope_tags.json"
            out_path.write_text(json.dumps(tags, indent=2, ensure_ascii=False), encoding="utf-8")
            print(f"Wrote {out_path}")

        dom = Counter(t["domain"] for t in tags)
        scope = Counter(t["scope"] for t in tags if t["domain"] != "product")
        mats = Counter(m for t in tags for m in t["materials"])
        forms = Counter(f for t in tags for f in t["forms"])
        print(f"\n{len(tags)} signals tagged; domain {dict(dom)}")
        print(f"packaging scope {dict(scope)}; tags dropped for missing evidence: "
              f"{sum(t['dropped'] for t in tags)}")
        print("materials:", dict(mats.most_common()))
        print("forms:", dict(forms.most_common()))

        if args.apply:
            await conn.executemany(
                "UPDATE bill_design_signal SET domain=$2, materials=$3::jsonb, forms=$4::jsonb, "
                "scope=$5, scope_tagged_at=now(), scope_model=$6 "
                "WHERE id=$1 AND review_status NOT IN ('approved', 'corrected')",
                [(t["id"], t["domain"], json.dumps(t["materials"]), json.dumps(t["forms"]),
                  t["scope"], SCOPE_MODEL) for t in tags])
            print(f"\nAPPLIED tags to {len(tags)} signals.")
        else:
            print("\nDry run: nothing written. Re-run with --apply (or --apply --from-json) to save.")
    finally:
        await conn.close()


if __name__ == "__main__":
    asyncio.run(main())

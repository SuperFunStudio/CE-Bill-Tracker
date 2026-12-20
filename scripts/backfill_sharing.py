"""Backfill the `sharing` instrument on rows the corpus already holds (founder decision 2026-12-20).

Sharing — car / bike / scooter sharing, peer-to-peer car-sharing programs, product libraries,
product-as-a-service — was put in scope on 2026-12-20. Before that the classifier's scope prompt never
named it and no instrument existed, so the butterfly's Share step read 0. New ingests get the tag from
the classifier; this script fixes the rows already stored. It is DETERMINISTIC (a keyword net, no LLM),
so the run is diffable and reproducible. Two passes:

  1. PROMOTE: `ce_relevant = false` rows whose TITLE names a sharing scheme (e.g. the US state
     "Peer-to-Peer Car Sharing Program" acts). Set ce_relevant=true, instrument_type='sharing'
     (prepended into instrument_types), reviewed=true, needs_review=false.
  2. TAG: `ce_relevant = true` rows whose title, summary or extracted obligations name a sharing scheme
     (e.g. Portugal's car-/bike-sharing tax deductions, Amsterdam's product-as-a-service agenda).
     Append 'sharing' to instrument_types; the primary instrument_type is left alone.

Out of scope and never matched: ride-hailing / TNC rules, short-term home rentals, and micromobility
fire-safety bills (they regulate batteries, not shared use). The net is deliberately tighter than bare
"sharing", which would catch data-sharing, revenue-sharing and China's "credit information sharing
platform" (named in its EPR plans).

Every change is logged to `classification_changes` (old/new snapshot) under run_id
`sharing-backfill-<date>`, so the run is queryable and undoable. Idempotent: a second run finds nothing.
DEFAULTS TO DRY RUN.

Run:
    python scripts/backfill_sharing.py                      # dry run (local DB)
    python scripts/backfill_sharing.py --dsn "postgresql://...@127.0.0.1:5462/signalscout"
    python scripts/backfill_sharing.py --commit --dsn "..."
"""
from __future__ import annotations

import argparse
import asyncio
import json
import re
import sys
from datetime import date, datetime, timezone
from pathlib import Path

from sqlalchemy import text
from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine

sys.path.insert(0, str(Path(__file__).parent.parent))

from scripts.add_bill_from_legiscan import _normalize_dsn  # noqa: E402

SHARING = re.compile(
    r"\b(car|bike|bicycle|e-?bike|scooter|vehicle)[- ]?shar(e|ing)\b(?! of\b)|sharing economy|share economy"
    r"|\bcar club\b|product[- ]as[- ]a[- ]service|servit[iy][sz]ation|lending librar|tool librar"
    r"|librar(y|ies) of things|autopartage|carsharing",
    re.I,
)
# A sharing word next to these is about something else.
_NOT_SHARING = re.compile(r"ride[- ]?hail|transportation network compan|short[- ]term rental|fire safety", re.I)

# Held laws whose sharing rules don't show in the title, keyed by (region, bill_number) so the list works
# on any database. Each is promoted (if out of scope) or tagged, like a net match.
KNOWN: dict[tuple[str, str], str] = {
    # LOM 2019-1428: created Code des transports L1231-17 (permits for free-floating shared bikes,
    # scooters and cars) and the "usage partagé de véhicules" section L1231-14 to L1231-18.
    ("FR", "JORFTEXT000039666574"): "Loi d'orientation des mobilités: free-floating sharing permits",
    # Judged out as transport / licensing law at ingest on 2026-12-20, before the prompt said otherwise.
    ("SG", "Act/SMECLA2020"): "Shared Mobility Enterprises (Control and Licensing) Act 2020",
    ("UK", "uksi/2020/663"): "Electric Scooter Trials regulations: rental e-scooter schemes",
}

SQL_TERMS = ("(car|bike|bicycle|scooter|vehicle)[- ]?shar|sharing economy|share economy|car club"
             "|product[- ]as[- ]a[- ]service|servit[iy][sz]ation|lending librar|tool librar"
             "|librar(y|ies) of things|autopartage|carsharing")


def _list(v) -> list[str]:
    if isinstance(v, str):
        try:
            v = json.loads(v)
        except ValueError:
            return [v]
    return [x for x in (v or []) if isinstance(x, str) and x]


def _promote(row) -> bool:
    title = row["title"] or ""
    return bool(SHARING.search(title)) and not _NOT_SHARING.search(title)


def _tag(row) -> bool:
    blob = " ".join(str(row[k] or "") for k in ("title", "ai_summary", "compliance_details"))
    return bool(SHARING.search(blob)) and not _NOT_SHARING.search(row["title"] or "")


async def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dsn", help="Postgres DSN (default: DATABASE_URL / local)")
    ap.add_argument("--commit", action="store_true", help="write changes (default: dry run)")
    args = ap.parse_args()

    if args.dsn:
        dsn = _normalize_dsn(args.dsn)
    else:
        from app.config import settings
        dsn = settings.database_url
    engine = create_async_engine(dsn)
    Session = async_sessionmaker(engine, expire_on_commit=False)
    run_id = f"sharing-backfill-{date.today().isoformat()}"

    sql = text(
        "SELECT id, region, state, bill_number, title, status, ce_relevant, instrument_type, "
        "instrument_types, needs_review, ai_summary, compliance_details::text AS compliance_details "
        "FROM bills WHERE title ~* :p OR ai_summary ~* :p OR compliance_details::text ~* :p "
        "ORDER BY region, state, bill_number"
    )
    async with Session() as db:
        rows = list((await db.execute(sql, {"p": SQL_TERMS})).mappings().all())
        known_rows = []
        for (region, number) in KNOWN:
            known_rows += (await db.execute(text(sql.text.split(" FROM bills")[0] + " FROM bills "
                           "WHERE region = :r AND bill_number = :n"), {"r": region, "n": number})).mappings().all()

    def _known(r) -> bool:
        return (r["region"], r["bill_number"]) in KNOWN

    seen = {r["id"] for r in rows}
    rows += [r for r in known_rows if r["id"] not in seen]
    promote = [r for r in rows if not r["ce_relevant"] and (_promote(r) or _known(r))]
    tag = [r for r in rows if r["ce_relevant"] and (_tag(r) or _known(r))
           and "sharing" not in _list(r["instrument_types"])]

    for label, group in (("PROMOTE (out of scope -> in scope, primary 'sharing')", promote),
                         ("TAG (in scope, add 'sharing')", tag)):
        print(f"\n{label}: {len(group)}")
        for r in group:
            print(f"  {r['id']:>7} {(r['region'] or ''):3} {(r['state'] or ''):16} [{r['status'] or '-'}] "
                  f"{(r['title'] or '')[:80]}  {_list(r['instrument_types'])}")

    if not (promote or tag):
        print("\nNothing to change.")
        await engine.dispose()
        return
    if not args.commit:
        print(f"\n(dry run — re-run with --commit to write. run_id={run_id})")
        await engine.dispose()
        return

    now = datetime.now(timezone.utc)
    async with Session() as db:
        for r in promote + tag:
            types = _list(r["instrument_types"])
            is_promote = not r["ce_relevant"]
            new_types = (["sharing"] + [t for t in types if t != "sharing"]) if is_promote else types + ["sharing"]
            old = {"ce_relevant": r["ce_relevant"], "instrument_type": r["instrument_type"],
                   "instrument_types": types, "needs_review": r["needs_review"]}
            new = {"ce_relevant": True, "instrument_type": "sharing" if is_promote else r["instrument_type"],
                   "instrument_types": new_types, "needs_review": False if is_promote else r["needs_review"]}
            if is_promote:
                await db.execute(text(
                    "UPDATE bills SET ce_relevant = true, instrument_type = 'sharing', "
                    "instrument_types = CAST(:its AS jsonb), reviewed = true, needs_review = false, "
                    "updated_at = now() WHERE id = :id"), {"its": json.dumps(new_types), "id": r["id"]})
            else:
                await db.execute(text(
                    "UPDATE bills SET instrument_types = CAST(:its AS jsonb), updated_at = now() WHERE id = :id"),
                    {"its": json.dumps(new_types), "id": r["id"]})
            await db.execute(text(
                "INSERT INTO classification_changes (bill_id, run_id, old_value, new_value, created_at) "
                "VALUES (:bid, :rid, CAST(:old AS jsonb), CAST(:new AS jsonb), :ts)"),
                {"bid": r["id"], "rid": run_id, "old": json.dumps(old), "new": json.dumps(new), "ts": now})
        await db.commit()
    print(f"\nUPDATED {len(promote)} promoted + {len(tag)} tagged. Audit run_id={run_id}.")
    await engine.dispose()


if __name__ == "__main__":
    asyncio.run(main())

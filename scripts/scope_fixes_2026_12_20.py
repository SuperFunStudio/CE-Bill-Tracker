"""Scope fixes from the 2026-12-20 stage review (founder decisions of the same day).

The per-stage reviews of the butterfly (take-back, design, refurbish, repair, incentives) found in-scope
law the corpus holds but excludes or mis-tags. This script applies the fixes deterministically (no LLM),
so the run is diffable. Four groups:

  1. ECODESIGN — ecodesign / energy-related-products regulations judged out of scope whose stored text
     carries resource-efficiency duties (spare parts, repair information, dismantling). Rule: in scope when
     those terms appear at least ECODESIGN_MIN times; energy-only regulations stay out. Promoted with
     "right_to_repair" (the duties are spare-part and repair-information rules).
  2. NAMED — individual laws judged out that are in scope: Quebec's Consumer Protection Act (s. 227.0.4
     planned obsolescence) and Environment Quality Act (the EPR parent law), Vienna's reusable-tableware
     duty, two US bottle-bill acts, and the principal landfill / disposal tax laws (landfill taxes are in
     scope as a financial disincentive; commencement, administration and records orders stay out).
  3. TAG — rows in scope but missing a tag: the Konstanz and Potsdam packaging taxes get "incentives".
  4. ECO-MODULATION — rows in scope whose extraction found an eco-modulated fee get "incentives" (a fee
     varied by environmental performance is a financial lever; 2026-12-19 incentives review), but only when
     the extraction's excerpt names a fee or charge: the flag alone is loose.

Skipped on purpose: rows that duplicate a law already in scope as another row (Poland DU/2023/877
row 128205, Upper Austria AWG § 4a, Basel-Stadt USG § 20a).

Every change is logged to `classification_changes` under run_id `scope-fixes-2026-12-20`. Idempotent.
DEFAULTS TO DRY RUN.

    python scripts/scope_fixes_2026_12_20.py --dsn "postgresql://...@127.0.0.1:5462/signalscout"
    python scripts/scope_fixes_2026_12_20.py --commit --dsn "..."
"""
from __future__ import annotations

import argparse
import asyncio
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

from sqlalchemy import text
from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine

sys.path.insert(0, str(Path(__file__).parent.parent))

from scripts.add_bill_from_legiscan import _normalize_dsn  # noqa: E402

RUN_ID = "scope-fixes-2026-12-20"
ECODESIGN_TITLE = r"ecodesign|eco-design|energy-related products"
ECODESIGN_TERMS = re.compile(r"spare part|repair|dismantl", re.I)
ECODESIGN_MIN = 4
# The eco_modulation extraction is loose (empty excerpts, design principles with no fee). Tag only when the
# excerpt names a fee, charge or contribution, in any of the corpus languages.
FEE_WORDS = re.compile(
    r"\bfees?\b|\bdues\b|charge|levy|\btax|contribut|cotisation|tarif|modul|bonus|malus|\bprimes?\b|pénalit"
    r"|costur|\bdíj|opłat|avgift|maksu|poplat|\btaks|vergi|ücret|сбор|плат|beitrag|entgelt|gebühr|bijdrage"
    r"|contribución|contribuição|contributo|tassa|kosten|cost",
    re.I,
)

# (region, state, bill_number) -> instruments to add, primary first.
NAMED: dict[tuple[str, str, str], list[str]] = {
    ("CA", "CA-QC", "cs/P-40.1"): ["right_to_repair"],
    ("CA", "CA-QC", "cs/Q-2"): ["epr"],
    ("AT", "AT", "LGBl. für Wien Nr. 23/2020 (Wr. AWG § 10d)"): ["product_ban"],
    ("US", "HI", "SB-3138"): ["deposit_return"],
    ("US", "ME", "LD-227"): ["deposit_return"],
    # Landfill / disposal taxes: principal laws and the rate-setting instruments in force.
    ("UK", "UK", "uksi/1996/1527"): ["incentives"],
    ("UK", "UK-SCT", "asp/2014/2"): ["incentives"],
    ("UK", "UK-SCT", "ssi/2026/97"): ["incentives"],
    ("UK", "UK-WLS", "anaw/2017/3"): ["incentives"],
    ("UK", "UK-WLS", "wsi/2018/131"): ["incentives"],
    ("IE", "IE", "145932"): ["incentives"],
    ("NZ", "NZ", "87733"): ["incentives"],
}
TAG: dict[tuple[str, str, str], list[str]] = {
    ("DE", "DE-BW-KONSTANZ", "konstanz-verpackungssteuer"): ["incentives"],
    ("DE", "DE-BB-POTSDAM", "potsdam-verpackungssteuer"): ["incentives"],
}

COLS = ("b.id, b.region, b.state, b.bill_number, b.title, b.status, b.ce_relevant, b.instrument_type, "
        "b.instrument_types, b.needs_review")


def _list(v) -> list[str]:
    if isinstance(v, str):
        try:
            v = json.loads(v)
        except ValueError:
            return [v]
    return [x for x in (v or []) if isinstance(x, str) and x]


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

    plan: list[tuple[str, dict, list[str], bool]] = []  # (group, row, instruments to add, promote?)
    async with Session() as db:
        eco = (await db.execute(text(
            f"SELECT {COLS}, bt.text AS body FROM bills b LEFT JOIN bill_texts bt ON bt.bill_id = b.id "
            f"WHERE NOT b.ce_relevant AND b.title ~* :p ORDER BY b.region, b.bill_number"),
            {"p": ECODESIGN_TITLE})).mappings().all()
        for r in eco:
            hits = len(ECODESIGN_TERMS.findall(r["body"] or ""))
            if hits >= ECODESIGN_MIN:
                plan.append((f"ECODESIGN ({hits} hits)", dict(r), ["right_to_repair"], True))
        for group, table, promote in (("NAMED", NAMED, True), ("TAG", TAG, False)):
            for (region, state, number), adds in table.items():
                rows = (await db.execute(text(
                    f"SELECT {COLS} FROM bills b WHERE b.region = :r AND b.state = :s AND b.bill_number = :n"),
                    {"r": region, "s": state, "n": number})).mappings().all()
                if not rows:
                    print(f"  (not held: {region} {state} {number})")
                for r in rows:
                    plan.append((group, dict(r), adds, promote and not r["ce_relevant"]))
        ecomod = (await db.execute(text(
            f"SELECT {COLS}, b.compliance_details->'eco_modulation'->>'source_excerpt' AS excerpt "
            "FROM bills b WHERE b.ce_relevant "
            "AND b.compliance_details->'eco_modulation'->>'status' = 'present' "
            "AND NOT (b.instrument_types::text LIKE '%\"incentives\"%') ORDER BY b.region, b.state")
        )).mappings().all()
        plan += [("ECO-MODULATION", dict(r), ["incentives"], False) for r in ecomod
                 if FEE_WORDS.search(r["excerpt"] or "")]
        print(f"  eco_modulation rows without a fee word in the excerpt (left untagged): "
              f"{sum(1 for r in ecomod if not FEE_WORDS.search(r['excerpt'] or ''))}")

    todo = []
    for group, r, adds, promote in plan:
        types = _list(r["instrument_types"])
        missing = [a for a in adds if a not in types]
        if not missing and (r["ce_relevant"] or not promote):
            continue
        new_types = (missing + types) if promote else (types + missing)
        todo.append((group, r, new_types, promote))

    by_group: dict[str, int] = {}
    for group, r, new_types, promote in todo:
        key = group.split(" (")[0]
        by_group[key] = by_group.get(key, 0) + 1
        if key != "ECO-MODULATION":
            print(f"  {group:22} {r['id']:>7} {r['region']:3} {(r['state'] or ''):10} [{r['status']}] "
                  f"{(r['title'] or '')[:70]}  {_list(r['instrument_types'])} -> {new_types}"
                  + ("  PROMOTE" if promote else ""))
    eco_regions: dict[str, int] = {}
    for group, r, _t, _p in todo:
        if group == "ECO-MODULATION":
            eco_regions[r["region"]] = eco_regions.get(r["region"], 0) + 1
    print(f"\nECO-MODULATION tag adds by region: {dict(sorted(eco_regions.items(), key=lambda x: -x[1]))}")
    print(f"Totals: {by_group}")

    if not todo or not args.commit:
        print("\n(dry run — re-run with --commit to write)" if todo else "\nNothing to change.")
        await engine.dispose()
        return

    now = datetime.now(timezone.utc)
    async with Session() as db:
        for group, r, new_types, promote in todo:
            old = {"ce_relevant": r["ce_relevant"], "instrument_type": r["instrument_type"],
                   "instrument_types": _list(r["instrument_types"]), "needs_review": r["needs_review"]}
            if promote:
                primary = new_types[0]
                await db.execute(text(
                    "UPDATE bills SET ce_relevant = true, instrument_type = :p, instrument_types = CAST(:its AS jsonb), "
                    "reviewed = true, needs_review = false, updated_at = now() WHERE id = :id"),
                    {"p": primary, "its": json.dumps(new_types), "id": r["id"]})
                new = {**old, "ce_relevant": True, "instrument_type": primary, "instrument_types": new_types,
                       "needs_review": False, "group": group}
            else:
                await db.execute(text(
                    "UPDATE bills SET instrument_types = CAST(:its AS jsonb), updated_at = now() WHERE id = :id"),
                    {"its": json.dumps(new_types), "id": r["id"]})
                new = {**old, "instrument_types": new_types, "group": group}
            await db.execute(text(
                "INSERT INTO classification_changes (bill_id, run_id, old_value, new_value, created_at) "
                "VALUES (:bid, :rid, CAST(:old AS jsonb), CAST(:new AS jsonb), :ts)"),
                {"bid": r["id"], "rid": RUN_ID, "old": json.dumps(old), "new": json.dumps(new), "ts": now})
        await db.commit()
    print(f"\nUPDATED {len(todo)} rows. Audit run_id={RUN_ID}.")
    await engine.dispose()


if __name__ == "__main__":
    asyncio.run(main())

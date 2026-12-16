"""Restore hand-added deep-dive rows that the nightly classification cycle set out of scope.

What happened
-------------
scripts/apply_deep_dive_fixes.py inserted rows (foreign_id 'dd:…') with ce_relevant = true but no
confidence_score. The nightly cycle (app/scheduler/jobs.py run_classification_cycle) picks up every
row with a NULL score and runs it through the pipeline's Stage 1 keyword gate, which is tuned to US
state bill language. Titles such as "São Paulo city Law 17.261/2020 banning disposable plastic cups"
fail it, so the row gets confidence_score = 0 and ce_relevant = false without ever reaching the LLM.
In prod that hid 82 rows (2026-12-11 and 2026-12-14). Stage 1 drops are not written to
classification_changes, so the signature is: a 'dd:' row with confidence_score exactly 0.

Both code paths are fixed (the insert now sets confidence_score 1.0; the cycle skips 'dd:' rows and
no longer applies the US gate to non-US rows). This script repairs the data:

  hidden    'dd:' rows with confidence_score = 0 and ce_relevant = false
            -> ce_relevant = true, confidence_score = 1.0, plus a _corrections note
  unscored  'dd:' rows with confidence_score NULL (still queued for the cycle)
            -> confidence_score = 1.0 (ce_relevant unchanged)

A hidden row whose _corrections notes mention scope is held for review instead of restored (a later
deep-dive fix may have set it out of scope on purpose); pass --include-held after checking them.

DRY RUN by default. --apply writes, in one transaction, after saving the before-state to tmp/.

    DEEP_DIVE_DSN=postgresql://… python scripts/restore_deep_dive_rows.py            # dry run
    DEEP_DIVE_DSN=postgresql://… python scripts/restore_deep_dive_rows.py --apply
"""
from __future__ import annotations

import argparse
import asyncio
import datetime
import json
import os
import re
from pathlib import Path

import asyncpg

NOTE = ("restored by restore_deep_dive_rows.py: the nightly classification cycle had set this hand-added "
        "row out of scope via the US keyword gate (no LLM verdict)")
SCOPE_RE = re.compile(r"out of scope|ce_relevant|scope\s*->|not in scope", re.I)
BACKUP_DIR = Path(__file__).parent.parent / "tmp"


def _notes(details) -> list[str]:
    if isinstance(details, str):
        details = json.loads(details)
    return [str(c.get("note", "")) for c in ((details or {}).get("_corrections") or [])]


async def main(dsn: str, apply: bool, include_held: bool) -> None:
    conn = await asyncpg.connect(dsn, ssl=False)
    try:
        hidden = await conn.fetch(
            "select id, region, state, title, updated_at, compliance_details from bills "
            "where foreign_id like 'dd:%' and confidence_score = 0 and ce_relevant is false order by region, state, id")
        unscored = await conn.fetch(
            "select id, region, state, title, ce_relevant from bills "
            "where foreign_id like 'dd:%' and confidence_score is null order by region, state, id")

        restore, held = [], []
        for r in hidden:
            # The insert's own note says "added from …"; any later note that talks about scope is a decision.
            later = [n for n in _notes(r["compliance_details"])[1:] if SCOPE_RE.search(n)]
            (held if later and not include_held else restore).append((r, later))

        print(f"hidden 'dd:' rows: {len(hidden)}  -> restore {len(restore)}, held for review {len(held)}")
        for r, _ in restore:
            print(f"  + {r['id']:>7} {r['region']}/{r['state']:<16} {(r['title'] or '')[:80]}")
        for r, later in held:
            print(f"  ? {r['id']:>7} {r['region']}/{r['state']:<16} {(r['title'] or '')[:60]}  | {later[-1][:100]}")
        print(f"unscored 'dd:' rows: {len(unscored)}  -> confidence_score 1.0")
        for r in unscored:
            print(f"  ~ {r['id']:>7} {r['region']}/{r['state']:<16} ce={r['ce_relevant']} {(r['title'] or '')[:70]}")

        if not apply:
            print("\nDRY RUN: nothing written. Re-run with --apply.")
            return

        BACKUP_DIR.mkdir(exist_ok=True)
        stamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
        backup = BACKUP_DIR / f"restore_deep_dive_rows_backup_{stamp}.json"
        backup.write_text(json.dumps(
            {"hidden": [{"id": r["id"], "updated_at": str(r["updated_at"])} for r, _ in restore],
             "unscored": [r["id"] for r in unscored]}, indent=1), encoding="utf-8")

        note = json.dumps([{"on": str(datetime.date.today()), "note": NOTE}])
        async with conn.transaction():
            for r, _ in restore:
                await conn.execute(
                    "update bills set ce_relevant = true, confidence_score = 1.0, updated_at = now(), "
                    "compliance_details = jsonb_set(coalesce(compliance_details, '{}'::jsonb), '{_corrections}', "
                    "coalesce(compliance_details->'_corrections', '[]'::jsonb) || $1::jsonb) where id = $2",
                    note, r["id"])
            for r in unscored:
                await conn.execute("update bills set confidence_score = 1.0, updated_at = now() where id = $1", r["id"])
        print(f"\nAPPLIED: restored {len(restore)}, scored {len(unscored)}. Before-state ids in {backup}")
    finally:
        await conn.close()


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dsn", default=os.environ.get("DEEP_DIVE_DSN"),
                    help="or set DEEP_DIVE_DSN, which keeps the password out of argv")
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--include-held", action="store_true", help="also restore rows whose notes mention scope")
    a = ap.parse_args()
    if not a.dsn:
        ap.error("--dsn or DEEP_DIVE_DSN is required")
    asyncio.run(main(a.dsn, a.apply, a.include_held))

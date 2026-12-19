"""Rewrite bill source links for legislatures that moved to a new address with a fixed pattern.

Older rows still point at retired hosts (the nightly link audit marks them dead). The new sites
show the same bill at a predictable address, so a rewrite gives readers the real official page
instead of a fallback. Nothing in ingestion produces the old hosts any more, so this is a
one-off repair; re-running it is harmless (rewritten rows no longer match).

Each candidate address is checked with the shared link classifier first. A row is rewritten only
if the new page is alive (or redirects somewhere live), and its link-health columns are reset to
that verdict.

Usage:
  PYTHONPATH=. venv/Scripts/python scripts/fix_moved_legislature_links.py           # dry run
  PYTHONPATH=. venv/Scripts/python scripts/fix_moved_legislature_links.py --apply   # write
Reads DATABASE_URL from the environment (point it at prod through the Cloud SQL proxy).
"""
import argparse
import re
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

import httpx
from sqlalchemy import create_engine, text

sys.path.insert(0, str(Path(__file__).parent.parent))

from app.config import settings  # noqa: E402
from app.links.health import classify, normalize  # noqa: E402

# (name, SQL ILIKE prefilter, regex on the old URL, replacement)
RULES = [
    # Washington: apps.leg.wa.gov/billinfo/summary.aspx?bill=1145&year=2021
    #          -> app.leg.wa.gov/billsummary?BillNumber=1145&Year=2021
    ("WA billinfo", "%apps.leg.wa.gov/billinfo/summary.aspx%",
     re.compile(r"^https?://apps\.leg\.wa\.gov/billinfo/summary\.aspx\?bill=(\d+)&year=(\d{4})$", re.I),
     r"https://app.leg.wa.gov/billsummary?BillNumber=\1&Year=\2"),
    # Oregon: olis.leg.state.or.us/liz/... -> olis.oregonlegislature.gov/liz/... (same path)
    ("OR OLIS", "%olis.leg.state.or.us/%",
     re.compile(r"^https?://olis\.leg\.state\.or\.us/(.+)$", re.I),
     r"https://olis.oregonlegislature.gov/\1"),
]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--apply", action="store_true", help="write the rewrites (default: dry run)")
    args = ap.parse_args()

    engine = create_engine(settings.database_url)
    now = datetime.now(timezone.utc)
    done = skipped = 0
    with httpx.Client() as client, engine.begin() as c:
        for name, like, pattern, repl in RULES:
            rows = c.execute(text(
                "select id, state, bill_number, source_url from bills where source_url ilike :like "
                "order by id"), {"like": like}).all()
            print(f"\n{name}: {len(rows)} row(s)")
            for bid, state, bn, old in rows:
                new, n = pattern.subn(repl, old.strip())
                if not n:
                    print(f"  SKIP (no pattern match) {state} {bn}: {old}")
                    skipped += 1
                    continue
                res = classify(new, client)
                time.sleep(0.5)
                if res.bucket not in ("alive", "redirected"):
                    print(f"  SKIP (new page {res.bucket} {res.status}) {state} {bn}: {new}")
                    skipped += 1
                    continue
                final = res.final_url if (res.bucket == "redirected" and res.final_url
                                          and normalize(res.final_url) != normalize(new)) else None
                print(f"  {state} {bn}: {old}\n      -> {new}  [{res.bucket}]")
                if args.apply:
                    c.execute(text(
                        "update bills set source_url = :new, source_url_status = :status, "
                        "source_url_final = :final, source_url_checked_at = :ts where id = :id"
                    ), {"new": new, "status": res.bucket, "final": final, "ts": now, "id": bid})
                done += 1
    print(f"\n{'Rewrote' if args.apply else 'Would rewrite'} {done} row(s); skipped {skipped}.")


if __name__ == "__main__":
    main()

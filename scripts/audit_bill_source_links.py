"""Audit every bill's "View Source" link (bills.source_url) and persist the verdict.

The source link on a bill points at a state-legislature page that rots or flakes — it moves, 404s,
or throws an intermittent WAF/timeout. That's the random "connection error" a user hits clicking
"View Source". This script PINGS each distinct source_url once (it does not crawl), classifies it
with the shared link-health logic (app/links/health.py), and writes the verdict back onto each bill:

  source_url_status      alive | redirected | dead | suspect | blocked   (NULL = never checked)
  source_url_final       resolved URL when redirected (so the UI can link to where it moved)
  source_url_checked_at  when this row was last checked

The frontend then degrades gracefully: redirected -> link to the resolved URL; dead -> a backup
(LegiScan for US state bills, the Internet Archive copy elsewhere); blocked/suspect/alive/unchecked
-> link as normal (blocked is "could not verify", NOT broken — we never downgrade a link we haven't
proven dead).

Two-strike rule (app/links/health.py confirmed_status): a first "dead" result is stored as
"suspect"; only a second dead result on a later run, or one on a URL already marked dead,
stores "dead". Re-run with --status suspect on a later day (the nightly job does this anyway).

Sites are checked in parallel (--workers hosts at once) but each site gets one request at a time
with --delay seconds between them, so no single government server sees a burst. Laws shown on
the site (ce_relevant) are checked first.

Usage:
  venv/Scripts/python scripts/audit_bill_source_links.py                  # check all, write back
  venv/Scripts/python scripts/audit_bill_source_links.py --dry-run        # report only, no DB writes
  venv/Scripts/python scripts/audit_bill_source_links.py --only-unchecked # skip rows already checked
  venv/Scripts/python scripts/audit_bill_source_links.py --status dead,suspect --shown-only
  venv/Scripts/python scripts/audit_bill_source_links.py --playwright     # browser retry on blocked
  venv/Scripts/python scripts/audit_bill_source_links.py --prod-dsn "..." --limit 200
"""
import argparse
import sys
import threading
import time
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit

import httpx
from sqlalchemy import create_engine, text

sys.path.insert(0, str(Path(__file__).parent.parent))

from app.config import settings  # noqa: E402
from app.links.health import classify, confirmed_status, normalize, playwright_recheck  # noqa: E402


def collect_bills(engine, statuses: list[str] | None, shown_only: bool, limit: int | None):
    """source_url -> list of (bill_id, label, previous_status) sharing it, shown laws' URLs first.
    One ping settles every bill on that URL. `statuses` filters on the stored status; the word
    'unchecked' matches NULL."""
    where = ["source_url is not null", "source_url <> ''"]
    params: dict = {}
    if statuses:
        named = [s for s in statuses if s != "unchecked"]
        parts = []
        if "unchecked" in statuses:
            parts.append("source_url_status is null")
        if named:
            parts.append("source_url_status = any(:named)")
            params["named"] = named
        where.append("(" + " or ".join(parts) + ")")
    if shown_only:
        where.append("ce_relevant")
    sql = ("select id, state, bill_number, source_url, source_url_status, ce_relevant from bills "
           f"where {' and '.join(where)} order by ce_relevant desc, source_url_checked_at asc nulls first, id")

    by_url: dict[str, list] = {}
    shown: set[str] = set()
    with engine.connect() as c:
        for bid, state, bn, url, prev, ce in c.execute(text(sql), params):
            u = url.strip()
            if u not in by_url and limit and len(by_url) >= limit:
                continue
            label = f"{state} {bn}".strip() or f"bill {bid}"
            by_url.setdefault(u, []).append((bid, label, prev))
            if ce:
                shown.add(u)
    return by_url, shown


def persist(engine, results: dict, checked_at: datetime):
    """Write status/final/checked_at onto every bill sharing each audited URL. The stored status
    goes through the two-strike rule, so it can differ from the raw bucket (dead -> suspect)."""
    upd = text(
        "update bills set source_url_status = :status, source_url_final = :final, "
        "source_url_checked_at = :ts where id = any(:ids)"
    )
    with engine.begin() as c:
        for url, r in results.items():
            # Only store a distinct final_url for a real redirect; otherwise keep it NULL.
            final = r["final_url"] if (
                r["bucket"] == "redirected" and r["final_url"]
                and normalize(r["final_url"]) != normalize(url)
            ) else None
            c.execute(upd, {"status": r["stored"], "final": final, "ts": checked_at,
                            "ids": [bid for bid, _l, _p in r["bills"]]})


def host_of(url: str) -> str:
    try:
        return urlsplit(url).hostname or url
    except ValueError:
        return url


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--prod-dsn", default=None)
    ap.add_argument("--dry-run", action="store_true", help="report only; do not write to the DB")
    ap.add_argument("--only-unchecked", action="store_true",
                    help="only bills never checked (same as --status unchecked)")
    ap.add_argument("--status", default=None,
                    help="comma list of stored statuses to re-check, e.g. dead,suspect or unchecked")
    ap.add_argument("--shown-only", action="store_true",
                    help="only laws shown on the site (ce_relevant)")
    ap.add_argument("--playwright", action="store_true",
                    help="retry blocked URLs through a headless browser")
    ap.add_argument("--delay", type=float, default=1.0,
                    help="seconds between requests to the SAME site (politeness)")
    ap.add_argument("--workers", type=int, default=8, help="how many different sites to check at once")
    ap.add_argument("--limit", type=int, default=None, help="cap how many distinct URLs to check")
    args = ap.parse_args()

    # Foreign URLs (Cyrillic, CJK…) crash print() when stdout is a Windows file/pipe in cp1252.
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

    statuses = [s.strip() for s in args.status.split(",")] if args.status else None
    if args.only_unchecked:
        statuses = sorted(set(statuses or []) | {"unchecked"})

    engine = create_engine(args.prod_dsn or settings.database_url, pool_size=args.workers + 2)
    by_url, shown = collect_bills(engine, statuses, args.shown_only, args.limit)
    n_bills = sum(len(v) for v in by_url.values())
    print(f"Auditing {len(by_url)} distinct source link(s) across {n_bills} bill(s) "
          f"({len(shown)} link(s) on shown laws)"
          f"{' on PROD' if args.prod_dsn else ''}"
          f"{' [dry-run]' if args.dry_run else ''}...\n", flush=True)

    # One queue per site, shown-law URLs first within each. Sites with the most links start first
    # so the longest serial queue isn't left until the end.
    by_host: dict[str, list[str]] = defaultdict(list)
    for url in sorted(by_url, key=lambda u: (u not in shown, u)):
        by_host[host_of(url)].append(url)
    hosts = sorted(by_host, key=lambda h: -len(by_host[h]))

    # Persist in batches as we go (not one big write at the end): a long run against flaky sites
    # shouldn't lose everything to a crash near the finish, and it gives live progress.
    FLUSH_EVERY = 25
    checked_at = datetime.now(timezone.utc)
    results = {}  # url -> dict(bucket,stored,status,final_url,note,bills) — kept whole for the report
    lock = threading.Lock()
    done = [0]

    def run_host(host: str, client: httpx.Client) -> None:
        pending: dict = {}
        for j, url in enumerate(by_host[host]):
            if j:
                time.sleep(args.delay)
            res = classify(url, client)
            prev = {p for _b, _l, p in by_url[url]}
            rec = dict(bucket=res.bucket, stored=confirmed_status(res.bucket, prev), status=res.status,
                       final_url=res.final_url, note=res.note, bills=by_url[url])
            with lock:
                results[url] = rec
                done[0] += 1
                shown_mark = "*" if url in shown else " "
                print(f"  [{done[0]:>5}/{len(by_url)}]{shown_mark}{rec['stored']:<10} "
                      f"{res.status if res.status else '   '}  {url}", flush=True)
            pending[url] = rec
            if not args.dry_run and len(pending) >= FLUSH_EVERY:
                persist(engine, pending, checked_at)
                pending = {}
        if not args.dry_run and pending:
            persist(engine, pending, checked_at)

    with httpx.Client(limits=httpx.Limits(max_connections=args.workers * 2)) as client:
        with ThreadPoolExecutor(max_workers=args.workers) as pool:
            for fut in [pool.submit(run_host, h, client) for h in hosts]:
                fut.result()

    if args.playwright:
        blocked = [u for u, r in results.items() if r["bucket"] == "blocked"]
        updated: dict = {}
        for url, res in playwright_recheck(blocked).items():
            prev = {p for _b, _l, p in results[url]["bills"]}
            results[url].update(bucket=res.bucket, stored=confirmed_status(res.bucket, prev),
                                status=res.status, final_url=res.final_url, note=res.note)
            updated[url] = results[url]
        if not args.dry_run and updated:
            persist(engine, updated, checked_at)

    # --- Report, most-actionable stored statuses first. ---
    order = ["dead", "suspect", "redirected", "blocked", "alive"]
    by_status: dict[str, list] = {b: [] for b in order}
    for url, r in results.items():
        by_status[r["stored"]].append((url, r))

    print("\n" + "=" * 72)
    print("SUMMARY (stored status)")
    for b in order:
        n_urls = len(by_status[b])
        n_b = sum(len(r["bills"]) for _u, r in by_status[b])
        n_shown = sum(1 for u, _r in by_status[b] if u in shown)
        print(f"  {n_urls:>5} url  {n_b:>5} bills  {n_shown:>5} shown-law url  {b}")
    print("=" * 72)

    headline = {
        "dead": "DEAD (confirmed by a second failure) — UI shows a backup link",
        "suspect": "SUSPECT (failed once) — original link kept; re-check on a later run",
        "redirected": "REDIRECTED — page moved; UI will link to the resolved URL",
    }
    for b in ("dead", "suspect", "redirected"):
        items = sorted(by_status[b], key=lambda x: (x[0] not in shown, x[0]))
        if not items:
            continue
        print(f"\n### {headline[b]}  ({len(items)} url)")
        for url, r in items:
            print(f"\n  {'*' if url in shown else ' '}{url}")
            if r["final_url"] and normalize(r["final_url"]) != normalize(url):
                print(f"    -> {r['final_url']}")
            print(f"    [{r['status'] if r['status'] else '-'}] {r['note']}")
            print(f"       on: {', '.join(label for _id, label, _p in r['bills'][:8])}"
                  + (" …" if len(r["bills"]) > 8 else ""))
    print("\n(* = link on a law shown on the site)")

    if args.dry_run:
        print("\n[dry-run] no DB writes.")
    else:
        print(f"\nWrote health verdict to {n_bills} bill(s).")


if __name__ == "__main__":
    main()

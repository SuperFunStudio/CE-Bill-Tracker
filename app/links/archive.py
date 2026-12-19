"""Internet Archive (Wayback Machine) copies of bill source pages.

Why: a law's details are extracted from its official page, and government pages move or vanish.
A dated archive copy keeps the primary source checkable after that happens. The frontend's
dead-link fallback (dashboard-next resolveSourceLink) links to bills.source_url_archive_url.

The stored address is PINNED to one capture. web.archive.org/web/<url> opens the newest capture,
and for a page that has since died (e.g. a repealed German law) that's a capture of the 404 page.

How, each night:
  A. dead links without an archive address: look up the newest capture that returned HTTP 200
     (CDX API), whatever its age, and store it. That's the page as it was while it worked.
  B. working links (alive or redirected) without one:
     1. ask the availability API for a 200 snapshot from the last MAX_SNAPSHOT_AGE_DAYS; if
        there is one, store its pinned address and source_url_archived_at = now;
     2. otherwise ask Save Page Now to capture it, and record nothing. The next night's run finds
        the new snapshot in step 1 and records it then, so a save that silently failed is retried
        instead of being counted as archived.

Save Page Now without an account is slow and tightly rate-limited, so the batch is small and
paced (settings.link_archive_batch_size, link_archive_delay_s). With archive.org S3-style keys
(settings.wayback_access_key / wayback_secret_key) it uses the authenticated API, which allows
more. Never raises: a failure is logged and the URL is retried on a later night.
"""
from __future__ import annotations

import asyncio
from datetime import datetime, timedelta, timezone

import httpx
import structlog

log = structlog.get_logger()

AVAILABILITY_API = "https://archive.org/wayback/available"
CDX_API = "https://web.archive.org/cdx/search/cdx"
SAVE_API = "https://web.archive.org/save"
MAX_SNAPSHOT_AGE_DAYS = 365
USER_AGENT = "AtlasCircular-LinkArchiver/1.0"


def snapshot_url(timestamp: str, url: str) -> str:
    """A pinned Wayback address. Pinning matters: web.archive.org/web/<url> opens the NEWEST
    capture, which for a page that has since died is a capture of the error page."""
    return f"https://web.archive.org/web/{timestamp}/{url}"


async def last_good_snapshot(url: str, client: httpx.AsyncClient) -> str | None:
    """Pinned address of the newest capture that returned HTTP 200, any age. For links that are
    already dead: the archive may hold later captures of the error page, so filter on status."""
    try:
        r = await client.get(CDX_API, params={
            "url": url, "output": "json", "fl": "timestamp,original",
            "filter": "statuscode:200", "limit": "-1",
        }, headers={"User-Agent": USER_AGENT}, timeout=60.0)
        r.raise_for_status()
        rows = r.json() if r.text.strip() else []
    except (httpx.HTTPError, ValueError) as e:
        log.warning("wayback_cdx_failed", url=url, error=str(e)[:120])
        return None
    data = [row for row in rows if row and row[0] != "timestamp"]  # first row is the header
    if not data:
        return None
    ts, original = data[-1][0], data[-1][1]
    return snapshot_url(ts, original)


async def recent_snapshot(url: str, client: httpx.AsyncClient) -> str | None:
    """Pinned address of the newest snapshot if it's recent enough, else None."""
    try:
        r = await client.get(AVAILABILITY_API, params={"url": url},
                             headers={"User-Agent": USER_AGENT}, timeout=30.0)
        r.raise_for_status()
        closest = (r.json().get("archived_snapshots") or {}).get("closest") or {}
    except (httpx.HTTPError, ValueError) as e:
        log.warning("wayback_availability_failed", url=url, error=str(e)[:120])
        return None
    ts = closest.get("timestamp")
    if not closest.get("available") or not ts:
        return None
    try:
        taken = datetime.strptime(ts, "%Y%m%d%H%M%S").replace(tzinfo=timezone.utc)
    except ValueError:
        return None
    if datetime.now(timezone.utc) - taken > timedelta(days=MAX_SNAPSHOT_AGE_DAYS):
        return None
    if str(closest.get("status", "200")) != "200":
        return None
    return snapshot_url(ts, url)


async def request_save(url: str, client: httpx.AsyncClient,
                       access_key: str | None, secret_key: str | None) -> bool:
    """Ask Save Page Now to capture url. True if the request was accepted (not that it finished)."""
    headers = {"User-Agent": USER_AGENT}
    try:
        if access_key and secret_key:
            headers.update({"Authorization": f"LOW {access_key}:{secret_key}",
                            "Accept": "application/json"})
            r = await client.post(SAVE_API, data={"url": url, "skip_first_archive": "1"},
                                  headers=headers, timeout=60.0)
        else:
            r = await client.get(f"{SAVE_API}/{url}", headers=headers, timeout=120.0,
                                 follow_redirects=True)
    except httpx.HTTPError as e:
        log.warning("wayback_save_failed", url=url, error=str(e)[:120])
        return False
    if r.status_code == 429:
        log.warning("wayback_save_rate_limited", url=url)
        return False
    return r.status_code < 400


async def _store(db_session_factory, ids, archive_url: str) -> None:
    from sqlalchemy import text

    async with db_session_factory() as db:
        await db.execute(text(
            "update bills set source_url_archive_url = :u, source_url_archived_at = now() "
            "where id = any(:ids)"
        ), {"u": archive_url, "ids": list(ids)})
        await db.commit()


async def archive_batch(db_session_factory, *, limit: int, delay_s: float,
                        access_key: str | None = None, secret_key: str | None = None) -> dict:
    """Pin archive copies for up to `limit` distinct source links, shown laws (ce_relevant) first:
    dead links first (step A), then working ones (step B). Returns counts: dead_found /
    dead_none (step A), already (recent copy pinned), requested (save asked), failed."""
    from sqlalchemy import text

    counts = {"dead_found": 0, "dead_none": 0, "already": 0, "requested": 0, "failed": 0}
    async with db_session_factory() as db:
        dead = (await db.execute(text(
            "select source_url, array_agg(id) from bills "
            "where source_url is not null and source_url <> '' "
            "  and source_url_status = 'dead' and source_url_archive_url is null "
            "  and (source_url_archived_at is null or source_url_archived_at < now() - interval '30 days') "
            "group by 1 order by bool_or(ce_relevant) desc limit :limit"
        ), {"limit": limit})).all()
        working = (await db.execute(text(
            "select coalesce(nullif(source_url_final, ''), source_url) as target, array_agg(id) "
            "from bills "
            "where source_url is not null and source_url <> '' "
            "  and source_url_status in ('alive', 'redirected') "
            "  and source_url_archive_url is null "
            "group by 1 "
            "order by bool_or(ce_relevant) desc, min(created_at) desc "
            "limit :limit"
        ), {"limit": max(0, limit - len(dead))})).all()

    async with httpx.AsyncClient() as client:
        # A. Dead links: the last capture from while the page still worked.
        for k, (url, ids) in enumerate(dead):
            if k:
                await asyncio.sleep(1.0)  # CDX lookups only, no saves: a light delay is enough
            snap = await last_good_snapshot(url, client)
            if snap:
                await _store(db_session_factory, ids, snap)
                counts["dead_found"] += 1
            else:
                # Nothing to pin. Stamp archived_at alone so this URL is retried in 30 days, not nightly.
                async with db_session_factory() as db:
                    await db.execute(text(
                        "update bills set source_url_archived_at = now() where id = any(:ids)"
                    ), {"ids": list(ids)})
                    await db.commit()
                counts["dead_none"] += 1

        # B. Working links: pin a recent copy, or ask for one.
        for k, (target, ids) in enumerate(working):
            if k:
                await asyncio.sleep(delay_s)
            snap = await recent_snapshot(target, client)
            if snap:
                await _store(db_session_factory, ids, snap)
                counts["already"] += 1
                continue
            if await request_save(target, client, access_key, secret_key):
                counts["requested"] += 1
            else:
                counts["failed"] += 1
                if counts["failed"] >= 5 and counts["requested"] == 0:
                    log.warning("wayback_archive_stopping_early", reason="repeated save failures")
                    break
    return counts

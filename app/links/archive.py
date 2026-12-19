"""Internet Archive (Wayback Machine) copies of bill source pages.

Why: a law's details are extracted from its official page, and government pages move or vanish.
A dated archive copy keeps the primary source checkable after that happens. The frontend's
dead-link fallback for non-US laws (dashboard-next resolveSourceLink) links to the newest copy.

How: for each working source link (alive or redirected) without bills.source_url_archived_at,
  1. ask the availability API whether a snapshot from the last MAX_SNAPSHOT_AGE_DAYS exists;
     if so, record source_url_archived_at = now and stop;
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
SAVE_API = "https://web.archive.org/save"
MAX_SNAPSHOT_AGE_DAYS = 365
USER_AGENT = "AtlasCircular-LinkArchiver/1.0"


async def recent_snapshot(url: str, client: httpx.AsyncClient) -> str | None:
    """Timestamp (YYYYMMDDhhmmss) of the newest snapshot if it's recent enough, else None."""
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
    return ts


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


async def archive_batch(db_session_factory, *, limit: int, delay_s: float,
                        access_key: str | None = None, secret_key: str | None = None) -> dict:
    """Archive up to `limit` distinct working source links, shown laws (ce_relevant) first.
    Returns counts: already (recent copy found, recorded), requested (save asked), failed."""
    from sqlalchemy import text

    async with db_session_factory() as db:
        rows = (await db.execute(text(
            "select coalesce(nullif(source_url_final, ''), source_url) as target, "
            "       array_agg(id) as ids "
            "from bills "
            "where source_url is not null and source_url <> '' "
            "  and source_url_status in ('alive', 'redirected') "
            "  and source_url_archived_at is null "
            "group by 1 "
            "order by bool_or(ce_relevant) desc, min(created_at) desc "
            "limit :limit"
        ), {"limit": limit})).all()

    counts = {"already": 0, "requested": 0, "failed": 0}
    if not rows:
        return counts

    async with httpx.AsyncClient() as client:
        for k, (target, ids) in enumerate(rows):
            if k:
                await asyncio.sleep(delay_s)
            if await recent_snapshot(target, client):
                async with db_session_factory() as db:
                    await db.execute(text(
                        "update bills set source_url_archived_at = now() where id = any(:ids)"
                    ), {"ids": list(ids)})
                    await db.commit()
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

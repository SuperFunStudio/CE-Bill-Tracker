"""Daily source watch: regulator feeds and pages that decide fee programs (source_watch, migration 059).

- Feeds (RSS 2.0 or Atom): every new item whose title or summary contains one of the watch's keywords is
  recorded. An empty keyword list records every item.
- Pages: the visible text is fingerprinted; a change from the last run is recorded with an excerpt of the
  lines that changed, so the admin can tell a new fee table from a rotated banner.

The first run of a watch records its baseline quietly: existing feed items are stored as already reported
unless published in the last FIRST_RUN_DAYS, and a page's first fingerprint is not a change. Items are
reported once, in the Monday admin reminder (app/alerts/fee_recheck.py), which stamps reported_at.

Gated on settings.enable_source_watch. Plain HTTP GETs with a generic client name, one request per URL
per run even when several watches share it.
"""
from __future__ import annotations

import difflib
import hashlib
import html as htmllib
import json
import re
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime

import structlog
from sqlalchemy import text

from app.config import settings

log = structlog.get_logger()

USER_AGENT = "AtlasCircular-SourceWatch/1.0 (+https://www.atlascircular.com)"
FIRST_RUN_DAYS = 14
MAX_PAGE_TEXT = 200_000
_ATOM = "{http://www.w3.org/2005/Atom}"


# ── Pure helpers (tested in tests/test_source_watch.py) ──────────────────────────────────────────────

def _strip_html(s: str) -> str:
    s = re.sub(r"<[^>]+>", " ", s or "")
    return re.sub(r"\s+", " ", htmllib.unescape(s)).strip()


def _when(s: str | None) -> datetime | None:
    if not s:
        return None
    s = s.strip()
    try:
        d = parsedate_to_datetime(s)  # RSS: "Wed, 02 Dec 2026 16:20:25 -0600"
    except (TypeError, ValueError):
        try:
            d = datetime.fromisoformat(s.replace("Z", "+00:00"))  # Atom: "2026-12-03T16:08:29Z"
        except ValueError:
            return None
    return d if d.tzinfo else d.replace(tzinfo=timezone.utc)


def parse_feed(body: bytes) -> list[dict]:
    """Items of an RSS 2.0 or Atom feed: guid, title, link, summary, published_at."""
    root = ET.fromstring(body)
    items = []
    for it in root.iter("item"):  # RSS
        link = (it.findtext("link") or "").strip()
        items.append({
            "guid": (it.findtext("guid") or link or it.findtext("title") or "").strip()[:500],
            "title": _strip_html(it.findtext("title") or ""),
            "link": link or None,
            "summary": _strip_html(it.findtext("description") or "")[:2000],
            "published_at": _when(it.findtext("pubDate")),
        })
    for e in root.iter(f"{_ATOM}entry"):  # Atom
        link_el = e.find(f"{_ATOM}link[@rel='alternate']")
        if link_el is None:  # an Element with no children is falsy, so no `or` here
            link_el = e.find(f"{_ATOM}link")
        link = link_el.get("href") if link_el is not None else None
        items.append({
            "guid": (e.findtext(f"{_ATOM}id") or link or "").strip()[:500],
            "title": _strip_html(e.findtext(f"{_ATOM}title") or ""),
            "link": link,
            "summary": _strip_html(e.findtext(f"{_ATOM}summary") or e.findtext(f"{_ATOM}content") or "")[:2000],
            "published_at": _when(e.findtext(f"{_ATOM}updated") or e.findtext(f"{_ATOM}published")),
        })
    return [i for i in items if i["guid"] and i["title"]]


def _specific(keyword: str) -> bool:
    """A term specific enough to trust in a summary: a bill number, a hyphenated or multi-word name."""
    return any(c.isdigit() for c in keyword) or "-" in keyword or " " in keyword.strip() or len(keyword) >= 14


def matches(item: dict, keywords: list[str], title_only: bool = False) -> list[str]:
    """The keywords that match an item (case-insensitive; terms of five characters or fewer match whole
    words only). General words ("packaging", "textile") must be in the title; specific terms ("SB 54",
    "Circular Action Alliance") may also match the summary. Newsletters that mention packaging somewhere
    in a roundup would otherwise match every issue; `title_only` ignores summaries altogether. An empty
    keyword list matches everything."""
    if not keywords:
        return ["*"]
    title = (item.get("title") or "").lower()
    body = f"{title} {(item.get('summary') or '').lower()}"
    hits = []
    for k in keywords:
        kl = k.lower()
        pat = rf"\b{re.escape(kl)}\b" if len(kl) <= 5 else re.escape(kl)
        if re.search(pat, body if _specific(k) and not title_only else title):
            hits.append(k)
    return hits


def page_text(html: str) -> str:
    """A page's visible text, one block per line: scripts, styles and site chrome removed."""
    s = re.sub(r"(?is)<(script|style|noscript|svg|nav|header|footer)\b.*?</\1>", " ", html or "")
    s = re.sub(r"(?i)<br\s*/?>|</(p|div|li|tr|h[1-6]|section|article)>", "\n", s)
    s = re.sub(r"<[^>]+>", " ", s)
    s = htmllib.unescape(s)
    lines = [re.sub(r"[ \t\r\f\v]+", " ", ln).strip() for ln in s.split("\n")]
    return "\n".join(ln for ln in lines if ln)[:MAX_PAGE_TEXT]


def fingerprint(text_: str) -> str:
    return hashlib.sha256(text_.encode("utf-8")).hexdigest()


def change_excerpt(old: str, new: str, limit: int = 6) -> str:
    """Up to `limit` added or removed lines, marked + / −."""
    out = []
    for ln in difflib.unified_diff(old.splitlines(), new.splitlines(), lineterm="", n=0):
        if ln.startswith(("+++", "---", "@@")):
            continue
        if ln[:1] in "+-" and ln[1:].strip():
            out.append(("+ " if ln[0] == "+" else "− ") + ln[1:].strip()[:200])
        if len(out) >= limit:
            break
    return "\n".join(out)


# ── The job ──────────────────────────────────────────────────────────────────────────────────────────

async def _fetch(client, url: str) -> tuple[int | None, bytes | None, str | None]:
    try:
        r = await client.get(url)
        return r.status_code, (r.content if r.status_code == 200 else None), (None if r.status_code == 200 else f"HTTP {r.status_code}")
    except Exception as e:  # network errors are recorded on the watch, not raised
        return None, None, f"{type(e).__name__}: {e}"[:300]


async def run_source_watch() -> None:
    if not settings.enable_source_watch:
        log.info("source_watch_skipped", reason="disabled")
        return
    import httpx
    from app.database import AsyncSessionLocal

    now = datetime.now(timezone.utc)
    async with AsyncSessionLocal() as db:
        if not (await db.execute(text("select to_regclass('public.source_watch') is not null"))).scalar():
            log.info("source_watch_skipped", reason="table missing")
            return
        watches = [dict(r) for r in (await db.execute(text("select * from source_watch where active"))).mappings()]
        fetched: dict[str, tuple] = {}
        new_items = 0
        async with httpx.AsyncClient(timeout=45, follow_redirects=True, headers={
                "User-Agent": USER_AGENT,
                "Accept": "application/rss+xml, application/atom+xml, application/xml;q=0.9, text/html;q=0.8, */*;q=0.5"}) as client:
            for w in watches:
                if w["url"] not in fetched:
                    fetched[w["url"]] = await _fetch(client, w["url"])
                status, body, err = fetched[w["url"]]
                first = w["last_checked_at"] is None
                found: list[dict] = []
                page_hash = w["page_hash"]
                page_txt = w["page_text"]
                if body is not None:
                    try:
                        if w["kind"] == "feed":
                            for it in parse_feed(body):
                                hits = matches(it, w["keywords"] or [], bool(w.get("title_only")))
                                if not hits:
                                    continue
                                recent = it["published_at"] and it["published_at"] >= now - timedelta(days=FIRST_RUN_DAYS)
                                found.append({**it, "matched": hits, "excerpt": it["summary"][:600] or None,
                                              "quiet": first and not recent})
                        else:
                            txt = page_text(body.decode("utf-8", errors="replace"))
                            h = fingerprint(txt)
                            if page_hash and h != page_hash:
                                found.append({"guid": h, "title": f"Page changed: {w['label']}", "link": w["url"],
                                              "published_at": None, "matched": None,
                                              "excerpt": change_excerpt(page_txt or "", txt) or None, "quiet": False})
                            page_hash, page_txt = h, txt
                    except ET.ParseError as e:
                        err = f"Not a feed: {e}"[:300]
                for it in found:
                    res = await db.execute(text(
                        """insert into source_watch_item (watch_id, guid, title, link, published_at, matched, excerpt, reported_at)
                           values (:w, :g, :t, :l, :p, cast(:m as jsonb), :e, :r)
                           on conflict (watch_id, guid) do nothing"""),
                        {"w": w["id"], "g": it["guid"], "t": it["title"][:1000], "l": it["link"], "p": it["published_at"],
                         "m": None if it["matched"] is None else json.dumps(it["matched"]),
                         "e": it["excerpt"], "r": now if it["quiet"] else None})
                    new_items += (res.rowcount or 0) if not it["quiet"] else 0
                await db.execute(text(
                    """update source_watch set last_checked_at = :now, last_status = :s, last_error = :err,
                              page_hash = :h, page_text = :pt where id = :id"""),
                    {"now": now, "s": status, "err": err, "h": page_hash, "pt": page_txt, "id": w["id"]})
        await db.commit()
    log.info("source_watch_done", watches=len(watches), urls=len(fetched), new_items=new_items)


async def unreported_items(db) -> list[dict]:
    """Items not yet reported, with their watch, newest first."""
    res = await db.execute(text(
        """select i.id, i.title, i.link, i.published_at, i.excerpt, i.matched, i.found_at,
                  w.jurisdiction, w.category, w.label, w.kind
           from source_watch_item i join source_watch w on w.id = i.watch_id
           where i.reported_at is null
           order by w.jurisdiction, w.category, coalesce(i.published_at, i.found_at) desc"""))
    return [dict(r) for r in res.mappings()]


async def failing_watches(db) -> list[dict]:
    """Active watches whose last fetch failed, so the admin can fix or replace the URL."""
    res = await db.execute(text(
        "select key, label, url, last_error from source_watch where active and last_error is not null order by key"))
    return [dict(r) for r in res.mappings()]

"""Weekly fee-research reminder to the admins: which fee_program rows need re-checking, and why.

A program's status sentence ("PRO approved; per-item fees not set yet · Checked Dec 3, 2026") is only as
good as its last check. This job lists, once a week:

- rows whose next dated step has arrived since they were checked (the sentence is probably stale);
- rows checked more than a week ago whose next step falls within 60 days;
- rows past their own re-check window;
- every row with an open research item (fee_program.open_item);
- the dated steps coming up in the next 60 days, for planning;
- what the source watch found since the last reminder (app/alerts/source_watch.py): new regulator feed
  items matching a program's keywords, and changed fee pages, plus any watch whose URL stopped working.

Each line carries the source to re-read. To clear one: update the row in scripts/fee_programs_curated.py
(checked_on, summary, rates in producer_charges_curated.py; delete the OPEN_ITEMS entry when done), then
run scripts/load_producer_charges.py --commit against prod.

Gated on settings.enable_fee_recheck_reminders; sent to settings.admin_emails. Sends nothing when nothing
is due and no item is open.
"""
from __future__ import annotations

from datetime import date, timedelta
from html import escape

import structlog
from sqlalchemy import text

from app.config import settings
from app.synthesis.producer_charges import NEAR_DEADLINE_DAYS, program_due

log = structlog.get_logger()

_REASON = {
    "deadline_passed": "Its next step has arrived since the last check",
    "deadline_near": f"Next step within {NEAR_DEADLINE_DAYS} days; last check over a week old",
    "window": "Past its re-check window",
}
_ORDER = {"deadline_passed": 0, "deadline_near": 1, "window": 2}


def build_reminder(rows: list[dict], as_of: date | None = None, news: list[dict] | None = None,
                   failing: list[dict] | None = None) -> dict:
    """Sort fee_program rows into what the reminder lists. Pure; tested in tests/test_fee_recheck.py."""
    as_of = as_of or date.today()
    due, open_items, upcoming = [], [], []
    horizon = as_of + timedelta(days=NEAR_DEADLINE_DAYS)
    for r in rows:
        why = program_due(r, as_of)
        if why:
            due.append({**r, "why": why})
        if r.get("open_item"):
            open_items.append(r)
        nxt = r.get("next_date")
        if nxt and as_of <= nxt <= horizon:
            upcoming.append(r)
    due.sort(key=lambda r: (_ORDER[r["why"]], r.get("next_date") or date.max, r["jurisdiction"]))
    open_items.sort(key=lambda r: (r.get("next_date") or date.max, r["jurisdiction"], r["category"]))
    upcoming.sort(key=lambda r: r["next_date"])
    return {"due": due, "open_items": open_items, "upcoming": upcoming, "as_of": as_of,
            "news": news or [], "failing": failing or []}


def has_content(rem: dict) -> bool:
    return bool(rem["due"] or rem["open_items"] or rem["news"] or rem["failing"])


def _market(r: dict) -> str:
    return f"{r['jurisdiction']} · {r['category']}"


def _link(r: dict) -> str:
    url, label = r.get("source_url"), r.get("source_label") or "source"
    return f'<a href="{escape(url)}">{escape(label)}</a>' if url else escape(label)


def render_subject(rem: dict) -> str:
    n_due, n_open, n_news = len(rem["due"]), len(rem["open_items"]), len(rem.get("news") or [])
    parts = [f"{n_news} new from sources" if n_news else None,
             f"{n_due} to re-check" if n_due else None, f"{n_open} open" if n_open else None]
    return "Fee research: " + ", ".join(p for p in parts if p)


def render_html(rem: dict) -> str:
    def section(title: str, items: list[str]) -> str:
        if not items:
            return ""
        lis = "".join(f'<li style="margin:0 0 10px">{i}</li>' for i in items)
        return f'<h3 style="font:600 15px sans-serif;margin:20px 0 8px">{escape(title)}</h3><ul style="padding-left:18px">{lis}</ul>'

    due = [
        f"<b>{escape(_market(r))}</b>: {escape(_REASON[r['why']])}. Checked {r['checked_on']:%b %d, %Y}"
        + (f"; next step {r['next_date']:%b %d, %Y}" if r.get("next_date") else "")
        + f".<br><span style='color:#555'>{escape(r['summary'])}</span><br>{_link(r)}"
        for r in rem["due"]
    ]
    open_ = [
        f"<b>{escape(_market(r))}</b>: {escape(r['open_item'])}<br>{_link(r)}" for r in rem["open_items"]
    ]
    news = [
        f"<b>{escape(r['jurisdiction'])}{(' · ' + escape(r['category'])) if r.get('category') else ''}</b> · "
        f"{escape(r['label'])}: "
        + (f'<a href="{escape(r["link"])}">{escape(r["title"])}</a>' if r.get("link") else escape(r["title"]))
        + (f" ({r['published_at']:%b %d})" if r.get("published_at") else "")
        + (f" <span style='color:#555'>· matched {escape(', '.join(r['matched']))}</span>"
           if r.get("matched") and r["matched"] != ["*"] else "")
        + (f"<br><span style='color:#555;white-space:pre-line'>{escape(r['excerpt'][:600])}</span>" if r.get("excerpt") else "")
        for r in rem.get("news") or []
    ]
    failing = [
        f"<b>{escape(r['label'])}</b> ({escape(r['key'])}): {escape(r.get('last_error') or 'error')}<br>"
        f"<span style='color:#555'>{escape(r['url'])}</span>"
        for r in rem.get("failing") or []
    ]
    upcoming = [
        f"<b>{r['next_date']:%b %d, %Y}</b> · {escape(_market(r))}: {escape(r.get('next_step') or r['summary'])}"
        for r in rem["upcoming"]
    ]
    return (
        '<div style="font:14px/1.5 sans-serif;color:#111;max-width:680px">'
        f"<p>Fee research reminder for {rem['as_of']:%b %d, %Y}. Each status on the Producer Check shows when it "
        "was last checked; these need attention.</p>"
        + section("New from the sources we watch", news)
        + section("Re-check now", due)
        + section("Open research items", open_)
        + section(f"Dated steps in the next {NEAR_DEADLINE_DAYS} days", upcoming)
        + section("Watches that failed on their last check", failing)
        + '<p style="color:#555;font-size:13px">To clear an item: update the row in scripts/fee_programs_curated.py '
        "(checked_on, summary; rates in producer_charges_curated.py; remove its OPEN_ITEMS entry when done), then run "
        "scripts/load_producer_charges.py --commit against prod.</p></div>"
    )


async def run_fee_recheck_reminder() -> None:
    """Scheduled weekly. Reads fee_program and emails the admins when anything is due or open."""
    if not settings.enable_fee_recheck_reminders:
        log.info("fee_recheck_reminder_skipped", reason="disabled")
        return
    if not settings.email_configured or not settings.admin_emails:
        log.info("fee_recheck_reminder_skipped", reason="no mail transport or admin recipients")
        return
    from app.database import AsyncSessionLocal

    async with AsyncSessionLocal() as db:
        exists = (await db.execute(text("select to_regclass('public.fee_program') is not null"))).scalar()
        if not exists:
            log.info("fee_recheck_reminder_skipped", reason="fee_program table missing")
            return
        rows = [dict(r) for r in (await db.execute(text("select * from fee_program"))).mappings()]
        news, failing = [], []
        if (await db.execute(text("select to_regclass('public.source_watch') is not null"))).scalar():
            from app.alerts.source_watch import failing_watches, unreported_items
            news, failing = await unreported_items(db), await failing_watches(db)
    rem = build_reminder(rows, news=news, failing=failing)
    if not has_content(rem):
        log.info("fee_recheck_reminder_nothing_due", rows=len(rows))
        return
    from app.alerts.email_sender import EmailSender

    sender = EmailSender()
    subject, html = render_subject(rem), render_html(rem)
    sent = 0
    for to in settings.admin_emails:
        try:
            sent += bool(await sender.send_html(to, subject, html))
        except Exception as e:  # one bad address must not stop the rest
            log.warning("fee_recheck_reminder_send_failed", error=str(e))
    if sent and news:  # report each source item once
        async with AsyncSessionLocal() as db:
            await db.execute(text("update source_watch_item set reported_at = now() where id = any(:ids)"),
                             {"ids": [r["id"] for r in news]})
            await db.commit()
    log.info("fee_recheck_reminder_sent", due=len(rem["due"]), open=len(rem["open_items"]), news=len(news),
             sent=sent)

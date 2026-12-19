"""Keep bill titles in English and summaries in step with the text, at ingest time.

Two drifts the one-off repair scripts used to clean up after every adapter round:

  native titles   A law found by keyword search has no curated English label, so it arrived titled in
                  its own language ("Постановление Правительства ..."). The classifier now returns an
                  English rendering; apply_english_title moves the original to title_native and shows
                  the English one. scripts/normalize_titles.py remains the bulk repair and the place
                  for "clean"/"describe" fixes, which need more judgment than ingest should make.
  stale summary   A bill classified before its text was stored keeps MISSING_TEXT_NOTE ("Atlas doesn't
                  have the full text yet...") even after the text lands. refresh_stale_summaries
                  rewrites those summaries from the text. It runs daily after the bill-text refresh
                  and after a foreign sync. scripts/regenerate_summaries.py remains the bulk repair.
"""
from __future__ import annotations

import structlog
from sqlalchemy import text

from app.classification.summary_style import MISSING_TEXT_NOTE

log = structlog.get_logger()

# A translated title longer than this is a sentence or commentary, not a name: keep the original.
_MAX_TITLE_LEN = 400
# Stored text shorter than this is a stub (a landing page, a heading), not the measure.
MIN_TEXT_CHARS = 500


def apply_english_title(bill, english_title: str, title_language: str) -> bool:
    """Show the classifier's English title and keep the original in title_native. Returns True when
    the title changed.

    Only for non-US rows whose title is in another language, and never over a native title already
    stored: a row translated before (here or by normalize_titles.py) keeps its title."""
    new = (english_title or "").strip()
    lang = (title_language or "").strip().lower()[:16]
    old = (bill.title or "").strip()
    if (bill.region or "US").upper() == "US" or not new or not old:
        return False
    if not lang or lang == "en" or bill.title_native or new == old or len(new) > _MAX_TITLE_LEN:
        return False
    bill.title_native = old
    bill.title_native_lang = lang
    bill.title = new
    return True


_STALE_SELECT = text(
    "select b.id, b.region, b.state, b.bill_number, b.status, b.title, b.ai_summary, "
    "left(t.text, 4000) as text "
    "from bills b join bill_texts t on t.bill_id = b.id "
    "where b.ce_relevant and b.ai_summary like '%' || :note || '%' "
    "and coalesce(t.char_len, length(t.text), 0) >= :min_chars "
    "order by b.id limit :limit"
)
# Only overwrite the summary the sweep read, so a concurrent edit is never clobbered.
_STALE_UPDATE = text(
    "update bills set ai_summary = :new where id = :id and ai_summary is not distinct from :old"
)


async def refresh_stale_summaries(db, limit: int = 50, classifier=None) -> dict[str, int]:
    """Rewrite, from the stored text, the summaries that still say Atlas has no text. Bounded per run;
    the rest are picked up by the next run. Returns counts for the job log."""
    rows = (await db.execute(
        _STALE_SELECT, {"note": MISSING_TEXT_NOTE, "min_chars": MIN_TEXT_CHARS, "limit": limit}
    )).all()
    counts = {"candidates": len(rows), "rewritten": 0, "failed": 0}
    if not rows:
        return counts
    if classifier is None:
        from app.classification.haiku_classifier import HaikuClassifier
        classifier = HaikuClassifier()
    for r in rows:
        try:
            new = await classifier.summarize(
                state=r.state, bill_number=r.bill_number or "", title=r.title or "",
                text_excerpt=r.text or "", region=r.region or "US", status=r.status or "",
            )
        except Exception as e:  # noqa: BLE001 — one failed call must not stop the sweep
            log.warning("stale_summary_refresh_failed", bill_id=r.id, error=str(e))
            counts["failed"] += 1
            continue
        if not new or MISSING_TEXT_NOTE in new:
            counts["failed"] += 1
            continue
        res = await db.execute(_STALE_UPDATE, {"new": new, "id": r.id, "old": r.ai_summary})
        counts["rewritten"] += res.rowcount or 0
    await db.commit()
    log.info("stale_summary_refresh_complete", **counts)
    return counts

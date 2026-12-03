"""The weekly fee-research reminder (app/alerts/fee_recheck.py) and the open-items list it reads."""
import sys
from datetime import date
from pathlib import Path

from app.alerts.fee_recheck import build_reminder, render_html, render_subject

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import fee_programs_curated as fp  # noqa: E402


def _row(j, cat, checked, nxt=None, recheck=90, open_item=None):
    return {"jurisdiction": j, "category": cat, "stage": "pro_approved", "summary": f"{j} status.",
            "checked_on": checked, "next_date": nxt, "next_step": None, "recheck_days": recheck,
            "open_item": open_item, "source_url": "https://example.org/src", "source_label": "Source"}


def test_reminder_sorts_due_rows_and_lists_open_items():
    as_of = date(2026, 12, 14)
    rows = [
        _row("US-CA", "packaging", date(2026, 12, 3), nxt=date(2027, 1, 1)),        # near, 11 days old
        _row("FR", "packaging", date(2026, 11, 1), nxt=date(2026, 12, 10)),          # deadline passed
        _row("JP", "packaging", date(2026, 8, 1), recheck=90),                       # past window
        _row("DE", "packaging", date(2026, 12, 10), nxt=date(2027, 1, 15)),          # fresh, upcoming
        _row("KR", "packaging", date(2026, 12, 10), open_item="Find the 2026 rates"),
    ]
    rem = build_reminder(rows, as_of)
    assert [(r["jurisdiction"], r["why"]) for r in rem["due"]] == [
        ("FR", "deadline_passed"), ("US-CA", "deadline_near"), ("JP", "window")]
    assert [r["jurisdiction"] for r in rem["open_items"]] == ["KR"]
    assert [r["jurisdiction"] for r in rem["upcoming"]] == ["US-CA", "DE"]
    assert render_subject(rem) == "Fee research: 3 to re-check, 1 open"
    html = render_html(rem)
    assert "Find the 2026 rates" in html and "https://example.org/src" in html


def test_nothing_due_when_fresh():
    rem = build_reminder([_row("DE", "packaging", date(2026, 12, 10))], date(2026, 12, 14))
    assert not rem["due"] and not rem["open_items"]


def test_every_open_item_names_a_real_program():
    keys = {(r["jurisdiction"], r["category"]) for r in fp.PROGRAMS}
    missing = [k for k in fp.OPEN_ITEMS if k not in keys]
    assert not missing, f"OPEN_ITEMS without a program row: {missing}"
    assert sum(1 for r in fp.PROGRAMS if r.get("open_item")) == len(fp.OPEN_ITEMS)

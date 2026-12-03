"""Source watch (app/alerts/source_watch.py): feed parsing, keyword matching, page fingerprints, and the
watch list in scripts/source_watches_curated.py."""
import sys
from datetime import date, datetime, timezone
from pathlib import Path

from app.alerts.fee_recheck import build_reminder, has_content, render_html, render_subject
from app.alerts.source_watch import change_excerpt, fingerprint, matches, page_text, parse_feed

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import source_watches_curated as sw  # noqa: E402
from app.synthesis.producer_charges import CATEGORIES  # noqa: E402

RSS = b"""<?xml version="1.0"?><rss version="2.0"><channel><title>CalRecycle - Recent Updates</title>
<item><title>SB 54 Program Plan Approved</title><link>https://example.org/a</link><guid>g-1</guid>
<description>&lt;p&gt;CalRecycle approved the Circular Action Alliance plan.&lt;/p&gt;</description>
<pubDate>Wed, 02 Dec 2026 16:20:25 -0600</pubDate></item>
<item><title>Rain update</title><link>https://example.org/b</link><pubDate>Wed, 02 Dec 2026 12:01:32 -0600</pubDate></item>
</channel></rss>"""

ATOM = b"""<?xml version="1.0"?><feed xmlns="http://www.w3.org/2005/Atom"><title>Defra</title>
<entry><id>tag:gov.uk,1</id><title>Packaging EPR: fees for 2027 to 2028</title>
<link rel="alternate" href="https://www.gov.uk/x"/><updated>2026-12-03T16:08:29Z</updated>
<summary>PackUK has published fees.</summary></entry></feed>"""


def test_parse_rss_and_atom():
    rss = parse_feed(RSS)
    assert [i["guid"] for i in rss] == ["g-1", "https://example.org/b"]
    assert rss[0]["summary"] == "CalRecycle approved the Circular Action Alliance plan."
    assert rss[0]["published_at"] == datetime(2026, 12, 2, 22, 20, 25, tzinfo=timezone.utc)
    (atom,) = parse_feed(ATOM)
    assert atom["link"] == "https://www.gov.uk/x" and atom["published_at"].year == 2026


def test_keyword_matching_whole_words_for_short_terms():
    item = {"title": "SB 54 Program Plan Approved", "summary": "Representative remarks"}
    assert matches(item, ["SB 54", "REP"]) == ["SB 54"]  # "REP" must not match inside "Representative"
    assert matches({"title": "La REP emballages", "summary": ""}, ["REP"]) == ["REP"]
    assert matches(item, []) == ["*"]
    assert matches(item, ["textile"]) == []
    # A general word only in the summary (a newsletter roundup) doesn't match; a bill number does.
    roundup = {"title": "Dec. 12: SoCal sees a month's worth of rain", "summary": "Also: packaging and SB 54 news"}
    assert matches(roundup, ["packaging"]) == []
    assert matches(roundup, ["packaging", "SB 54"]) == ["SB 54"]


def test_page_text_drops_chrome_and_change_excerpt_shows_lines():
    html = "<html><head><script>x=1</script></head><body><nav>Menu</nav><p>Fee: $0.011/lb</p><p>Plastic</p></body></html>"
    t = page_text(html)
    assert "Menu" not in t and "x=1" not in t and "Fee: $0.011/lb" in t
    t2 = t.replace("$0.011", "$0.013")
    assert fingerprint(t) != fingerprint(t2)
    ex = change_excerpt(t, t2)
    assert "− Fee: $0.011/lb" in ex and "+ Fee: $0.013/lb" in ex


def test_reminder_reports_news_and_failing_watches():
    news = [{"id": 1, "jurisdiction": "US-CA", "category": "packaging", "label": "CalRecycle updates",
             "title": "SB 54 Program Plan Approved", "link": "https://example.org/a",
             "published_at": datetime(2026, 12, 2, tzinfo=timezone.utc), "excerpt": "Approved.", "kind": "feed"}]
    failing = [{"key": "KE:packaging:nema", "label": "NEMA EPR", "url": "https://nema.go.ke/x", "last_error": "HTTP 503"}]
    rem = build_reminder([], date(2026, 12, 7), news=news, failing=failing)
    assert has_content(rem)
    assert render_subject(rem) == "Fee research: 1 new from sources"
    html = render_html(rem)
    assert "SB 54 Program Plan Approved" in html and "HTTP 503" in html


def test_watch_list_is_well_formed():
    keys = [w["key"] for w in sw.WATCHES]
    assert len(keys) == len(set(keys))
    for w in sw.WATCHES:
        assert w["kind"] in ("feed", "page") and w["url"].startswith("http")
        assert w["category"] is None or w["category"] in CATEGORIES
        assert w["kind"] == "page" or w["keywords"], f"feed without keywords floods the reminder: {w['key']}"

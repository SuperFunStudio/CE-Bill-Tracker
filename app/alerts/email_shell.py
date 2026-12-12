"""The one shared Atlas Circular email shell — tokens + masthead/colophon wrapper.

Every outbound email should look like it came from the same publication as the site. This module
holds the look once:

  - tokens (colors, fonts) live here;
  - `render_shell()` produces the masthead + optional dateline + body + colophon;
  - `cta_button()` is the one button;
  - callers supply only the inner body HTML and a colophon line.

Design source: DESIGN.md §8.3 (EPR alert emails) and dashboard-next/src/app/tokens.css. Emails are
always light mode (the same colors as the site's light theme), 600px wide, white, inline-styled, with
a table skeleton so Outlook lays them out. Many mail apps ignore web fonts, so the stacks are the
guide's deliberate fallbacks: Georgia for headings, the system sans for body, Menlo/Consolas for codes.
"""
from __future__ import annotations

# ---- Type (DESIGN.md §8.3) ------------------------------------------------------------------------
_HEADING = "Georgia, 'Times New Roman', Times, serif"           # wordmark, headings
_SANS = "-apple-system, 'Segoe UI', Arial, sans-serif"          # body, labels, buttons
_MONO = "Menlo, Consolas, 'Courier New', monospace"             # bill IDs, eyebrows, diffs
# Section headings in the site's title style (founder, 2026-12-12): Roboto Serif ExtraLight, capitals,
# letter-spaced. Apple Mail and iOS Mail load the web font from <head>; Gmail and Outlook fall back to
# Georgia, and capitals stand in for the site's all-small-caps, which mail clients don't render.
_TITLE = "'Roboto Serif', Georgia, 'Times New Roman', Times, serif"
_TITLE_FONT_HREF = (
    "https://fonts.googleapis.com/css2?family=Roboto+Serif:opsz,wght@8..144,200;8..144,400&display=swap"
)
# Historical name: every sender used `_SERIF` for body copy when the body face was Georgia. Body copy
# is sans now, so the name points at the sans stack; headings use `_HEADING` explicitly.
_SERIF = _SANS

# ---- Color: the light-mode tokens (tokens.css), as concrete hex for mail clients --------------------
_INK = "#141A23"        # --atlas-ink
_INK_SOFT = "#535B66"   # --atlas-ink-muted
_MUTED = "#646C78"      # --atlas-ink-subtle (12px and up)
_PAPER = "#F6F7F9"      # --atlas-surface: bands and callouts
_WHITE = "#FFFFFF"      # --atlas-bg
_RULE = "#E1E4E9"       # --atlas-rule
_ACCENT = "#3D5AFE"     # --atlas-action: links and buttons only, never decoration
_ON_ACCENT = "#FFFFFF"  # --atlas-on-action
_ENACTED = "#1E6B4A"    # --atlas-status-enacted
_MOVING = "#9A5B00"     # --atlas-status-moving
_DEADLINE = "#A3304E"   # --atlas-status-deadline
_FAILED = "#646C78"     # --atlas-status-failed

WIDTH = 600

DASHBOARD_URL = "https://www.atlascircular.com"

# The logo: the site's nav wordmark (Roboto Serif Regular, crossbar-less A, action blue) as a PNG at 3x,
# because mail clients don't render SVG. Rendered from dashboard-next/public/brand/wordmark-line-regular.svg;
# served by the site, so it must be deployed before an email that uses it goes out.
WORDMARK_URL = f"{DASHBOARD_URL}/brand/email/wordmark@3x.png"
WORDMARK_WIDTH = 190
WORDMARK_HEIGHT = 23

TAGLINE = "Tracking the circular economy"

PRIVACY_URL = f"{DASHBOARD_URL}/privacy"
TERMS_URL = f"{DASHBOARD_URL}/terms"

# The line above the wordmark used to read "SUPERFUN STUDIO · PRESENTS" on every email, and it doubled
# as the inbox preview. It's an edition line now ("LITIGATION ALERT · 18 JUNE 2026") supplied per
# email, set as a mono eyebrow, and omitted when a caller has nothing worth putting there.


def eyebrow(text: str, color: str = _MUTED) -> str:
    """DESIGN.md §4.3 eyebrow: mono 12px uppercase, +0.08em."""
    return (
        f'<span style="font:500 12px/1.3 {_MONO};letter-spacing:0.08em;text-transform:uppercase;'
        f'color:{color};">{text}</span>'
    )


def status_tag(label: str, color: str) -> str:
    """DESIGN.md §6.3 status tag: a dot plus the uppercase label, both in the status color, no fill."""
    return (
        f'<span style="font:500 12px/1.3 {_MONO};letter-spacing:0.08em;text-transform:uppercase;'
        f'color:{color};">&#9679;&nbsp;{label}</span>'
    )


def status_color(status: str | None) -> str:
    """Four status colors (founder decision 2026-12-01): enacted, failed, everything else moving."""
    s = (status or "").lower()
    if s in {"enacted", "signed", "in_force"}:
        return _ENACTED
    if s in {"failed", "tabled", "vetoed", "repealed", "dead", "withdrawn", "expired", "dormant"}:
        return _FAILED
    return _MOVING


def _masthead(tagline: str | None, kicker: str | None) -> str:
    """The logo on white over a hairline rule, as in the site's nav. If images are off, the alt text
    stands in, set in the logo's face and blue."""
    kicker_html = (
        f'<div style="margin:0 0 12px;">{eyebrow(kicker)}</div>' if kicker else ""
    )
    tagline_html = (
        f'<p style="font:15px/1.4 {_SANS};color:{_INK_SOFT};margin:10px 0 0;">{tagline}</p>'
        if tagline
        else ""
    )
    return f"""
      <tr><td style="padding:28px 32px 18px;border-bottom:1px solid {_RULE};">{kicker_html}
        <h1 style="margin:0;font:400 24px/1 {_TITLE};color:{_ACCENT};">
          <a href="{DASHBOARD_URL}" style="color:{_ACCENT};text-decoration:none;"><img
            src="{WORDMARK_URL}" width="{WORDMARK_WIDTH}" height="{WORDMARK_HEIGHT}" alt="Atlas Circular"
            style="display:block;border:0;width:{WORDMARK_WIDTH}px;height:auto;max-width:100%;
            font:400 24px/1 {_TITLE};color:{_ACCENT};"></a></h1>{tagline_html}
      </td></tr>"""


def section_heading(text: str, margin: str = "28px 0 8px") -> str:
    """A section heading in the site's title style: light serif capitals underlined by a thin blue rule
    that runs just past the words and ends in a dot (DESIGN.md, founder 2026-12-10).

    Built as a two-row table, not CSS underline tricks, so the rule hugs the text in every client:
    the table shrinks to the heading, the first column carries the text with a short tail, and the
    rule row puts a 1px line across that column with a 5px dot in the second. Outlook on Windows
    draws the dot square; everything else draws it round."""
    return (
        f'<table role="presentation" cellpadding="0" cellspacing="0" border="0" '
        f'style="border-collapse:collapse;margin:{margin};">'
        f'<tr><td style="padding:0 8px 5px 0;"><h2 style="margin:0;font:200 19px/1.3 {_TITLE};'
        f'letter-spacing:0.05em;text-transform:uppercase;color:{_INK};">{text}</h2></td><td></td></tr>'
        f'<tr><td style="font-size:0;line-height:0;height:5px;vertical-align:top;">'
        f'<div style="height:2px;border-bottom:1px solid {_ACCENT};font-size:0;line-height:0;">&nbsp;</div></td>'
        f'<td style="font-size:0;line-height:0;width:5px;"><div style="width:5px;height:5px;'
        f'border-radius:50%;background:{_ACCENT};font-size:0;line-height:0;">&nbsp;</div></td></tr>'
        f"</table>"
    )


def _preheader(text: str) -> str:
    """Hidden preview text — the snippet a mail client shows beside the subject in the inbox list.

    Invisible in the opened message (zero height, transparent, off-screen) but read by Gmail/Outlook
    when building the list row. Without one, clients grab whatever text comes first. The trailing
    whitespace run stops the client from padding the snippet with the first words of the body.
    """
    return (
        f'<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;'
        f'font-size:1px;line-height:1px;color:{_WHITE};opacity:0;">{text}'
        f'{"&#847;&zwnj;&nbsp;" * 60}</div>'
    )


def _footer_actions(
    unsubscribe_url: str | None,
    subscribe_url: str | None,
) -> str:
    """The footer affordances: leave, or — if this was forwarded — join.

    Deliberately below the colophon and visually quiet. The unsubscribe is a real button rather than
    a buried link: making it hard to leave is what earns spam complaints, which cost far more
    deliverability than the unsubscribe itself.

    There is deliberately no "free month of Pro" referral note here any more (removed 2026-12-01).
    /pricing sells engagements and no longer advertises self-serve tiers.
    """
    parts = []
    if subscribe_url:
        parts.append(
            f'<p style="font:13px/1.5 {_SANS};color:{_INK_SOFT};margin:0 0 12px;">'
            f"Was this forwarded to you? "
            f'<a href="{subscribe_url}" style="color:{_ACCENT};text-decoration:underline;">'
            f"Get these alerts for the regions and topics you follow</a></p>"
        )
    if unsubscribe_url:
        parts.append(
            f'<a href="{unsubscribe_url}" style="display:inline-block;border:1px solid #848D9A;'
            f"border-radius:6px;padding:8px 16px;font:13px {_SANS};color:{_INK};"
            f'text-decoration:none;">Unsubscribe from these alerts</a>'
        )
    if not parts:
        return ""
    return f'\n      <tr><td style="padding:4px 32px 20px;text-align:center;">{"".join(parts)}</td></tr>'


def _business_address_lines() -> list[str]:
    """The configured postal address, split into display lines.

    Env-only (`BUSINESS_ADDRESS`) so the address isn't committed. Accepts newline- or `|`-separated
    lines; blank/absent yields `[]` and the address line is simply omitted rather than raising — a
    missing env var must not take down every outbound email.
    """
    from app.config import settings

    raw = (settings.business_address or "").replace("|", "\n")
    return [line.strip() for line in raw.splitlines() if line.strip()]


def _identity_block() -> str:
    """Sender identity: who sent this, from what postal address, under which policies.

    On **every** email, transactional included. CAN-SPAM §7704(a)(5) only compels the postal address
    on commercial mail, but the line SendGrid's compliance review draws is at the account, not the
    message — one bulk send lacking an identifiable sender risks the sending identity we've spent
    months warming. And the cost of carrying it on a password reset is four lines of small type.
    """
    address = _business_address_lines()
    address_html = (
        f'<div style="margin:0 0 4px;">{" · ".join(address)}</div>' if address else ""
    )
    return f"""
      <tr><td style="padding:0 32px 28px;text-align:center;font:12px/1.6 {_SANS};color:{_MUTED};">
        <div style="font:400 14px {_TITLE};color:{_INK_SOFT};margin:0 0 2px;">Atlas Circular</div>
{address_html}
        <div><a href="{PRIVACY_URL}" style="color:{_MUTED};text-decoration:underline;">Privacy Policy</a>
          &nbsp;·&nbsp;
          <a href="{TERMS_URL}" style="color:{_MUTED};text-decoration:underline;">Terms</a></div>
      </td></tr>"""


def identity_text() -> str:
    """The plain-text twin of `_identity_block`, for hand-written `text/plain` parts.

    Bodies derived from the HTML pick the identity up automatically via `html_to_text`; the two
    senders that hand-build their text part append this instead, so both MIME parts carry the same
    sender identity. A spam filter comparing the parts is one more reason not to let them diverge.
    """
    lines = ["Atlas Circular (https://www.atlascircular.com)"]
    lines.extend(_business_address_lines())
    lines.append(f"Privacy Policy: {PRIVACY_URL}")
    lines.append(f"Terms: {TERMS_URL}")
    return "\n\n--\n" + "\n".join(lines)


def render_shell(
    body_inner: str,
    *,
    colophon: str = "",
    tagline: str | None = TAGLINE,
    kicker: str | None = None,
    preheader: str | None = None,
    dateline: str | None = None,
    unsubscribe_url: str | None = None,
    subscribe_url: str | None = None,
    body_padding: str = "24px 32px 28px",
) -> str:
    """Wrap `body_inner` in the shared Atlas Circular masthead + colophon.

    - `colophon`: the footer line(s), fully formed by the caller (some carry an unsubscribe link, some
      don't) — rendered under a rule.
    - `kicker`: the edition line above the wordmark ("LITIGATION ALERT · 18 JUNE 2026"). Omitted when
      None — better no line than a line that says nothing.
    - `preheader`: inbox preview text. Pass one on anything a recipient chooses whether to open.
    - `tagline`: the line under the wordmark. Pass None when the kicker already says what this is.
    - `dateline`: optional dateline band between masthead and body (digests/welcomes use it).
    - `unsubscribe_url` / `subscribe_url`: footer actions — see _footer_actions.
    """
    dateline_html = ""
    if dateline:
        dateline_html = (
            f'\n      <tr><td style="padding:10px 32px;font:13px {_SANS};color:{_INK_SOFT};'
            f'background:{_PAPER};border-bottom:1px solid {_RULE};">{dateline}</td></tr>'
        )
    colophon_html = (
        f"""
      <tr><td style="padding:18px 32px;font:13px/1.5 {_SANS};color:{_MUTED};text-align:center;
          border-top:1px solid {_RULE};">
        {colophon}
      </td></tr>"""
        if colophon
        else f'\n      <tr><td style="border-top:1px solid {_RULE};font-size:0;line-height:0;">&nbsp;</td></tr>'
    )
    # Preheader must be the first thing inside <body> — clients read forward from the top.
    preheader_html = _preheader(preheader) if preheader else ""
    return f"""<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<link rel="stylesheet" href="{_TITLE_FONT_HREF}">
</head>
<body style="margin:0;padding:0;background:{_WHITE};">{preheader_html}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:{_WHITE};">
  <tr><td align="center" style="padding:0;">
    <table role="presentation" width="{WIDTH}" cellpadding="0" cellspacing="0" border="0"
        style="width:100%;max-width:{WIDTH}px;background:{_WHITE};color:{_INK};font:16px/1.55 {_SANS};">{_masthead(tagline, kicker)}{dateline_html}
      <tr><td style="padding:{body_padding};">
        {body_inner}
      </td></tr>
{colophon_html}{_footer_actions(unsubscribe_url, subscribe_url)}{_identity_block()}
    </table>
  </td></tr>
</table>
</body></html>
"""


def us_date(d) -> str:
    """DESIGN.md §4.4 running-text date: "Mar 1, 2027"."""
    return f"{d:%b} {d.day}, {d.year}"


def secondary_button(href: str, label: str) -> str:
    """DESIGN.md §6.1 secondary button, bulletproof: transparent with a 1px action border and action
    text. Used where several cards each need a button (one primary per view)."""
    return (
        f'<table role="presentation" cellpadding="0" cellspacing="0" border="0" '
        f'style="display:inline-table;border-collapse:separate;vertical-align:middle;">'
        f'<tr><td style="border:1px solid {_ACCENT};border-radius:6px;">'
        f'<a href="{href}" style="display:inline-block;padding:10px 16px;font:600 15px {_SANS};'
        f'color:{_ACCENT};text-decoration:none;border-radius:6px;">{label}</a>'
        f"</td></tr></table>"
    )


def cta_button(href: str, label: str) -> str:
    """The one email button (DESIGN.md §8.3): a bulletproof table-cell button in action blue with
    white text, so Outlook renders the fill and the whole cell is clickable."""
    return (
        f'<table role="presentation" cellpadding="0" cellspacing="0" border="0" '
        f'style="display:inline-table;border-collapse:separate;vertical-align:middle;margin:16px 0 0;">'
        f'<tr><td bgcolor="{_ACCENT}" style="background:{_ACCENT};border-radius:6px;">'
        f'<a href="{href}" style="display:inline-block;padding:12px 18px;font:600 15px {_SANS};'
        f'color:{_ON_ACCENT};text-decoration:none;border-radius:6px;">{label}</a>'
        f"</td></tr></table>"
    )

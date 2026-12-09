"""Outbound email: the templates every alert/lifecycle message is rendered from, and the transport
that puts them on the wire.

TWO transports, chosen by `settings.email_provider` — SendGrid today, Postmark wired and waiting.
Which one we're on is an operational fact (whose account is approved), so the code treats it as one:
callers build a provider-neutral message via `_build_message` and a `_Transport` renders it, sends
it, and reads the verdict. Both APIs are a single JSON POST, so neither needs an SDK.

The differences that actually matter, and where each lives:
  - Success looks different. SendGrid answers 202 with an empty body; Postmark answers 200 for
    ACCEPTED and rejected alike, with the verdict in the body's ErrorCode. See each `verdict()`.
  - Postmark keeps bulk and transactional traffic on separate message streams; SendGrid has no such
    concept. Carrying a one-click unsubscribe URL is what marks a send as bulk — see `_stream_for`,
    which only the Postmark renderer consults.
  - The From display name is one string on Postmark and a split {email, name} on SendGrid, so
    `_from_parts` is the shared truth and `_from_header` is the Postmark rendering of it."""

import html as html_lib
import re
from datetime import date
from typing import Any

import httpx
import structlog

from app.alerts.applinks import bill_url, subscribe_url
from app.alerts.email_shell import (
    _ACCENT,
    _DEADLINE,
    _ENACTED,
    _INK,
    _INK_SOFT,
    _MONO,
    _MUTED,
    _PAPER,
    _RULE,
    _SANS,
    _SERIF,
    cta_button,
    eyebrow,
    identity_text,
    render_shell,
    secondary_button,
    status_color,
    status_tag,
    us_date,
)
from app.config import settings
from app.models import Bill, BillChange

log = structlog.get_logger()


SENDGRID_ENDPOINT = "https://api.sendgrid.com/v3/mail/send"
POSTMARK_ENDPOINT = "https://api.postmarkapp.com/email"
# Postmark answers 200 with an ErrorCode of 0 on success; anything else is a failure described in
# the body. 406 is the one worth naming: the recipient is on the server's suppression list (hard
# bounce or spam complaint), so this is a deliberate refusal, not an outage — retrying won't help.
# Two other codes show up as whole-batch failures rather than per-address ones: 300 (unverified
# From-address) and 412 (account pending approval — every recipient must be on the From domain,
# observed 2026-08-12 during the Postmark cutover). Both mean nobody gets mail, which is what the
# dispatcher's outage hold is for.
_INACTIVE_RECIPIENT = 406


def _stream_for(list_unsubscribe_url: str | None) -> str:
    """Pick the Postmark message stream for one send.

    Postmark refuses to mix transactional and bulk traffic on a single stream, and the separation is
    what keeps a digest opt-out from suppressing a password-reset email. Carrying a one-click
    unsubscribe URL is exactly what makes a send bulk here — the digest, new-bill alerts, the
    watchlist recap and the consolidated bill alerts all pass one; verification, welcome, receipts
    and access-request mail don't.
    """
    return settings.postmark_broadcast_stream if list_unsubscribe_url else settings.postmark_message_stream


def _from_parts(from_email: str | None) -> tuple[str, str]:
    """Resolve one send's sending identity to (address, display name).

    Everything ships from one address; the two voices differ only by display name (the brand for the
    automated cycles, a person for the templates that ask for a reply). So the name is chosen by what
    the CALLER asked for, not by the address: `from_email=settings.email_hello_from` means the
    founder voice even though that resolves to the same mailbox as the default. Checking the address
    first would collapse the two the moment they point at the same place — which is the default.

    An address that is neither identity (a genuine one-off override) goes out bare rather than
    borrowing a name that doesn't describe it.
    """
    address = from_email or settings.email_from
    if from_email is None:
        name = settings.email_from_name
    elif from_email == settings.email_hello_from:
        name = settings.email_hello_from_name
    elif from_email == settings.email_from:
        name = settings.email_from_name
    else:
        name = ""
    return address, name


def _from_header(from_email: str | None) -> str:
    """The From identity as a single RFC 5322 header value — what Postmark takes. (SendGrid takes the
    address and the name as separate JSON fields, so it uses `_from_parts` directly.)

    Quoted-string always — a display name containing a comma or a period is otherwise a malformed
    header, and quoting unconditionally is one rule instead of a character class to get wrong.
    """
    address, name = _from_parts(from_email)
    if not name:
        return address
    escaped = name.replace("\\", "\\\\").replace('"', '\\"')
    return f'"{escaped}" <{address}>'


def _build_message(
    to_email: str,
    subject: str,
    html: str,
    text: str,
    from_email: str | None = None,
    list_unsubscribe_url: str | None = None,
) -> dict[str, Any]:
    """One outbound message, in no provider's shape.

    This is the seam the provider switch turns on: everything above it (templates, callers, the
    dispatcher) speaks only this dict, and each `_Transport.render` translates it at the last moment.
    `from_email` is kept raw rather than pre-resolved so the identity rules live in exactly one place
    (`_from_parts`), which the two renderers consume differently.
    """
    return {
        "to": to_email,
        "subject": subject,
        "html": html,
        # Always multipart: an HTML-only message scores worse with spam filters, so every send
        # carries a text alternative.
        "text": text,
        "from_email": from_email,
        "reply_to": settings.email_reply_to,
        # Carrying a one-click unsubscribe URL is what makes a send bulk. It drives the RFC 8058
        # headers on both providers, and the message stream on Postmark.
        "list_unsubscribe_url": list_unsubscribe_url,
    }


class _Transport:
    """One provider's wire format: how to address it, how to shape a message, how to read a verdict.

    `verdict` returns (accepted, fields-to-log) rather than logging itself, so the two providers'
    very different failure vocabularies end up in one log line with one event name.
    """

    name: str
    endpoint: str

    def headers(self) -> dict[str, str]:
        raise NotImplementedError

    def render(self, message: dict[str, Any]) -> dict[str, Any]:
        raise NotImplementedError

    def verdict(self, response: Any, body: dict[str, Any]) -> tuple[bool, dict[str, Any]]:
        raise NotImplementedError


class _SendGridTransport(_Transport):
    name = "sendgrid"
    endpoint = SENDGRID_ENDPOINT

    def headers(self) -> dict[str, str]:
        return {
            "Authorization": f"Bearer {settings.sendgrid_api_key}",
            "Content-Type": "application/json",
        }

    def render(self, message: dict[str, Any]) -> dict[str, Any]:
        address, name = _from_parts(message["from_email"])
        payload: dict[str, Any] = {
            "personalizations": [{"to": [{"email": message["to"]}]}],
            "from": {"email": address, **({"name": name} if name else {})},
            "subject": message["subject"],
            # Order is not cosmetic: SendGrid requires the parts in increasing preference, so
            # text/plain must precede text/html or the API rejects the request outright.
            "content": [
                {"type": "text/plain", "value": message["text"]},
                {"type": "text/html", "value": message["html"]},
            ],
            "tracking_settings": {
                # See email_click_tracking. enable_text too — otherwise the plain-text part keeps
                # the rewritten URLs even with the HTML rewrite off.
                "click_tracking": {
                    "enable": settings.email_click_tracking,
                    "enable_text": settings.email_click_tracking,
                },
                "open_tracking": {"enable": True},
            },
        }
        # A reader hitting Reply expects to reach a human whether or not the template invited it.
        # Skipped when unconfigured, so an unset deployment sends as before.
        if message["reply_to"]:
            payload["reply_to"] = {"email": message["reply_to"]}
        if message["list_unsubscribe_url"]:
            # Set as raw headers rather than through a SendGrid unsubscribe group, so the link
            # carries the same token as the in-body button and the two routes can't disagree.
            payload["headers"] = {
                "List-Unsubscribe": f"<{message['list_unsubscribe_url']}>",
                "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
            }
        return payload

    def verdict(self, response: Any, body: dict[str, Any]) -> tuple[bool, dict[str, Any]]:
        """SendGrid accepts with 202 and an EMPTY body — so unlike Postmark the status line is the
        whole verdict, and parsing the body is only for the error message. 2xx-but-not-202 doesn't
        happen on this endpoint; treating only 202 as success keeps the check honest about that."""
        if response.status_code == 202:
            return True, {}
        errors = body.get("errors") or []
        return False, {
            "error_code": response.status_code,
            "message": "; ".join(e.get("message", "") for e in errors) or response.text[:200],
            # 403 with "does not match a verified Sender Identity" is the SendGrid analogue of
            # Postmark's 300, and the reason to check domain authentication first on a 403.
            "suppressed": False,
        }


class _PostmarkTransport(_Transport):
    name = "postmark"
    endpoint = POSTMARK_ENDPOINT

    def headers(self) -> dict[str, str]:
        return {
            "X-Postmark-Server-Token": settings.postmark_api_key,
            "Accept": "application/json",
        }

    def render(self, message: dict[str, Any]) -> dict[str, Any]:
        payload: dict[str, Any] = {
            "From": _from_header(message["from_email"]),
            "To": message["to"],
            "Subject": message["subject"],
            "HtmlBody": message["html"],
            "TextBody": message["text"],
            "MessageStream": _stream_for(message["list_unsubscribe_url"]),
            "TrackOpens": True,
            # See email_click_tracking: off until a branded click host is verified to load cleanly.
            "TrackLinks": "HtmlAndText" if settings.email_click_tracking else "None",
        }
        if message["reply_to"]:
            payload["ReplyTo"] = message["reply_to"]
        if message["list_unsubscribe_url"]:
            # Postmark only injects its own List-Unsubscribe on a broadcast stream when the message
            # doesn't already have one, so setting it here keeps our endpoint in charge.
            payload["Headers"] = [
                {"Name": "List-Unsubscribe", "Value": f"<{message['list_unsubscribe_url']}>"},
                {"Name": "List-Unsubscribe-Post", "Value": "List-Unsubscribe=One-Click"},
            ]
        return payload

    def verdict(self, response: Any, body: dict[str, Any]) -> tuple[bool, dict[str, Any]]:
        """200 is NOT success here — Postmark answers 200 for rejected messages too, and the verdict
        is the body's ErrorCode. Reading only the status line reports every suppressed recipient and
        every unverified From-address as delivered."""
        error_code = body.get("ErrorCode", -1)
        if response.status_code == 200 and error_code == 0:
            return True, {}
        return False, {
            "error_code": error_code,
            "message": body.get("Message", response.text[:200]),
            "suppressed": error_code == _INACTIVE_RECIPIENT,
        }


_TRANSPORTS = {t.name: t() for t in (_SendGridTransport, _PostmarkTransport)}


def _transport() -> _Transport:
    """The active transport, resolved per send rather than at import — so a settings change (or a
    test monkeypatching the provider) takes effect without reloading the module."""
    return _TRANSPORTS[settings.email_provider]


def _build_payload(
    to_email: str,
    subject: str,
    html: str,
    text: str,
    from_email: str | None = None,
    list_unsubscribe_url: str | None = None,
) -> dict[str, Any]:
    """Build one message and render it for the active provider — the shape that goes on the wire."""
    return _transport().render(
        _build_message(
            to_email,
            subject,
            html,
            text,
            from_email=from_email,
            list_unsubscribe_url=list_unsubscribe_url,
        )
    )


async def _post(message: dict[str, Any], event: str) -> bool:
    """Render one neutral message for the active provider and send it. Returns whether it was
    accepted; never raises — a failed send must not take down the cycle that triggered it.

    Rendering happens here rather than at the call site so a caller can't hand one provider's payload
    to the other's endpoint, and so the failure log can name the recipient (which lives at a
    different key in each provider's shape).
    """
    transport = _transport()
    try:
        async with httpx.AsyncClient(timeout=20.0) as client:
            response = await client.post(
                transport.endpoint,
                json=transport.render(message),
                headers=transport.headers(),
            )
    except Exception as e:  # network/timeout — the send is lost, but the caller isn't
        log.error(f"{event}_exception", error=str(e), provider=transport.name, to=message["to"])
        return False

    try:
        body = response.json()
    except ValueError:
        body = {}
    if not isinstance(body, dict):  # SendGrid's 202 body is empty; a proxy may return a bare string
        body = {}
    accepted, failure = transport.verdict(response, body)
    if accepted:
        return True
    log.warning(
        f"{event}_failed",
        provider=transport.name,
        status=response.status_code,
        to=message["to"],
        bulk=bool(message["list_unsubscribe_url"]),
        **failure,
    )
    return False


def _linkify(text: str) -> str:
    """Turn bare URLs in channel-neutral alert prose into anchors.

    Bodies shared with Slack can't carry HTML (Slack would print the tags) and can't carry markdown
    (email would print the asterisks), so they carry bare URLs — which are inert inside an HTML
    email body. This is the email-side half of that trade-off.
    """
    return re.sub(
        r'(?<![">])(https?://[^\s<]+)',
        lambda m: f'<a href="{m.group(1)}" style="color:{_ACCENT};">{m.group(1)}</a>',
        text,
    )


def html_to_text(html: str) -> str:
    """Cheap HTML→plain-text for the multipart/alternative part. A mail with *only* an HTML body
    scores worse with spam filters; every send gets a text alternative, either one a caller supplied
    or this stripped-down fallback. Not a full renderer — drops markup, keeps link targets, collapses
    whitespace."""
    text = re.sub(r"(?is)<(script|style).*?</\1>", "", html)
    # Surface href targets so links survive as readable URLs in the text part.
    text = re.sub(r'(?i)<a\s[^>]*href="([^"]+)"[^>]*>(.*?)</a>', r"\2 (\1)", text)
    text = re.sub(r"(?i)<br\s*/?>", "\n", text)
    text = re.sub(r"(?i)</(p|div|tr|h1|h2|h3|li)>", "\n", text)
    text = re.sub(r"<[^>]+>", "", text)
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n\s*\n\s*\n+", "\n\n", text)
    return text.strip()


def _diff_html(diff: dict) -> str:
    """Render a trimmed text diff (app/alerts/text_diff.py payload) as a monospace redline block.
    Bill text is untrusted content in an HTML email — every line is escaped before styling."""
    line_html = ""
    for hunk in diff.get("hunks", []):
        for line in str(hunk).splitlines():
            esc = html_lib.escape(line)
            if line.startswith("@@"):
                color, weight = _MUTED, "normal"
            elif line.startswith("+"):
                color, weight = _ENACTED, "bold"
            elif line.startswith("-"):
                color, weight = _DEADLINE, "normal"
            else:
                color, weight = _INK_SOFT, "normal"
            line_html += (
                f'<div style="color:{color};font-weight:{weight};">{esc}</div>'
            )
        line_html += '<div style="height:8px;"></div>'
    if not line_html:
        return ""
    truncated_note = (
        f'<p style="font:italic 12px {_SERIF};color:{_MUTED};margin:6px 0 0;">'
        "Showing the first changes only — open the bill for the full text.</p>"
        if diff.get("truncated") else ""
    )
    return (
        f'<div style="font:12px/1.5 {_MONO};background:{_PAPER};'
        f"border:1px solid {_RULE};border-radius:4px;padding:10px 14px;margin:10px 0 0;"
        'overflow-x:auto;">'
        f"{line_html}</div>{truncated_note}"
    )


# One (bill, its changes) tuple in a consolidated alert. `litigation_context` is the pre-rendered
# per-bill litigation block (may be empty).
AlertItem = tuple[Bill, list[BillChange], str]

_ALERT_COLOPHON = "You're receiving this because you subscribed to Atlas Circular bill alerts."


def _bill_block(bill: Bill, changes: list[BillChange], litigation_context: str = "") -> str:
    """One bill as the DESIGN.md §6.5 alert card — no shell. Shared by the single and consolidated
    alert builders:

        [● MOVING]                          STATUS CHANGE · Dec 1, 2026
        ME LD 1909 · Bottles and cans                          (h3, sans 600)
        Plain-language summary                                  (body, ink-muted)
        What changed (+ a redline when the text moved)
        Affects: packaging · ME                                 (small, mono labels)
        [Read the bill →]  Source · retrieved Nov 30, 2026

    The button lands in the in-app bill panel (bill_url); "Source" opens the official document and
    carries the date we retrieved it (§6.4)."""
    bill_num = bill.bill_number or "Unknown"
    title = bill.title or "Untitled"
    status = (bill.status or "").replace("_", " ") or "updated"

    change_lines = ""
    diff_blocks = ""
    kinds: list[str] = []
    for c in changes:
        if c.change_type == "status_change":
            old = (c.old_value or {}).get("status", "unknown")
            new = (c.new_value or {}).get("status", "unknown")
            kinds.append("Status change")
            change_lines += (
                f"<li>Status changed: {str(old).replace('_', ' ')} → "
                f"<strong>{str(new).replace('_', ' ')}</strong></li>"
            )
        elif c.change_type == "text_update":
            # The text refresh stamps a trimmed diff onto the change row (app/alerts/text_diff.py);
            # when it's there, show WHAT changed — that's the difference between an alert someone
            # forwards to counsel and one they archive.
            kinds.append("Text amended")
            diff = (c.new_value or {}).get("diff")
            if isinstance(diff, dict) and diff.get("hunks"):
                change_lines += (
                    f"<li>Bill text amended "
                    f"(+{diff.get('added', 0)} / −{diff.get('removed', 0)} lines)</li>"
                )
                diff_blocks += _diff_html(diff)
            else:
                change_lines += "<li>Bill text updated</li>"
    kind = " · ".join(dict.fromkeys(kinds)) or "Update"

    categories = " · ".join(bill.material_categories or []) or "Not classified"
    confidence_pct = f"{int((bill.confidence_score or 0) * 100)}%"

    summary_html = (
        f'<p style="font:16px/1.55 {_SANS};color:{_INK_SOFT};margin:8px 0 0;">{bill.ai_summary}</p>'
        if bill.ai_summary else ""
    )
    changes_html = (
        f'<ul style="font:15px/1.6 {_SANS};color:{_INK};margin:12px 0 0;padding-left:20px;">{change_lines}</ul>'
        if change_lines else ""
    )
    litigation_html = (
        f'<div style="font:14px/1.55 {_SANS};color:{_INK};background:{_PAPER};border:1px solid {_RULE};'
        f'border-radius:6px;padding:12px 14px;margin:14px 0 0;white-space:pre-line;">'
        f'<div style="margin:0 0 4px;">{eyebrow("Litigation", _DEADLINE)}</div>'
        f"{_linkify(litigation_context)}</div>"
        if litigation_context else ""
    )
    retrieved = getattr(bill, "last_fetched_at", None) or getattr(bill, "source_url_checked_at", None)
    retrieved_html = (
        f'<span style="font:12px {_SANS};color:{_MUTED};vertical-align:middle;">'
        f" · retrieved {us_date(retrieved)}</span>"
        if retrieved else ""
    )
    source_link = (
        f'<a href="{bill.source_url}" style="font:500 12px {_MONO};color:{_ACCENT};text-decoration:underline;'
        f'margin-left:14px;vertical-align:middle;">Source</a>{retrieved_html}'
        if bill.source_url else ""
    )
    return f"""
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
        style="border:1px solid {_RULE};border-radius:8px;border-collapse:separate;background:#FFFFFF;">
      <tr><td style="padding:24px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="text-align:left;">{status_tag(status, status_color(bill.status))}</td>
          <td style="text-align:right;">{eyebrow(f"{kind} · {us_date(date.today())}")}</td>
        </tr></table>
        <h3 style="font:600 18px/1.3 {_SANS};color:{_INK};margin:12px 0 0;">{bill.state} {bill_num} · {title}</h3>
        {summary_html}
        {changes_html}
        {diff_blocks}
        <p style="font:14px/1.5 {_SANS};color:{_INK_SOFT};margin:14px 0 0;">
          Affects: <span style="font:13px {_MONO};color:{_INK};">{categories} · {bill.state}</span>
          <span style="color:{_MUTED};"> · classification confidence {confidence_pct}</span>
        </p>
        {litigation_html}
        <div style="margin:18px 0 0;">{secondary_button(bill_url(bill.id), "Read the bill →")}{source_link}</div>
      </td></tr>
    </table>"""


DEFAULT_TEXT_ALERT_CTA = "Read more at Atlas Circular →"


def build_text_alert_html(
    body_text: str,
    cta_url: str | None = None,
    cta_label: str = DEFAULT_TEXT_ALERT_CTA,
    kicker: str | None = None,
    preheader: str | None = None,
    unsubscribe_url: str | None = None,
    subscribe_url: str | None = None,
) -> str:
    """The HTML body for a non-bill alert (litigation events). Module-level so the sample/preview
    script and tests can render it without going near a transport.

    No tagline: the kicker already classifies the message, and "Tracking the circular economy" under
    a wordmark the reader has just read is a third label for the same thing.
    """
    cta = f'<div>{cta_button(cta_url, cta_label)}</div>' if cta_url else ""
    body = (
        f'<div style="font:15px {_SERIF};color:{_INK_SOFT};line-height:1.65;'
        f'white-space:pre-line;">{_linkify(body_text)}</div>{cta}'
    )
    return render_shell(
        body,
        tagline=None,
        kicker=kicker,
        preheader=preheader,
        colophon="You're receiving this because you subscribed to Atlas Circular litigation alerts.",
        unsubscribe_url=unsubscribe_url,
        subscribe_url=subscribe_url,
    )


def _build_email_html(bill: Bill, changes: list[BillChange], litigation_context: str = "") -> str:
    return render_shell(
        _bill_block(bill, changes, litigation_context=litigation_context),
        tagline="EPR Legislative Update",
        colophon=_ALERT_COLOPHON,
    )


def _alert_kicker(today: date | None = None) -> str:
    """Edition line for the bill alerts — same shape as the litigation one."""
    return f"Legislative update · {us_date(today or date.today())}"


def _alert_preheader(items: list[AlertItem]) -> str:
    """Inbox preview text: name the movement, not the publication.

    The subject says how many bills moved; this says WHICH one and what happened to it, because that
    is what decides whether the reader opens now or later.
    """
    bill = items[0][0]
    lead = f"{bill.state} {bill.bill_number or 'bill'}"
    status = (bill.status or "").replace("_", " ") or "updated"
    if len(items) == 1:
        return f"{lead} is now {status} — the change, the materials it covers, and what's next."
    return f"{lead} is now {status}, plus {len(items) - 1} more for your products and markets."


def _build_consolidated_html(
    items: list[AlertItem], unsubscribe_url: str | None = None
) -> str:
    """One email covering every bill that moved for a single recipient this cycle. Blocks are joined
    by a rule so the recipient gets one message, not one per bill."""
    # Cards stack with a gap; each card carries its own border, so no divider rule.
    gap = '<div style="height:16px;line-height:16px;font-size:16px;">&nbsp;</div>'
    body = gap.join(_bill_block(b, ch, lit) for b, ch, lit in items)
    return render_shell(
        body,
        tagline=None,
        kicker=_alert_kicker(),
        preheader=_alert_preheader(items),
        colophon=_ALERT_COLOPHON,
        unsubscribe_url=unsubscribe_url,
        subscribe_url=subscribe_url("bill_alert_forward"),
    )


def _consolidated_subject(items: list[AlertItem]) -> str:
    if len(items) == 1:
        bill = items[0][0]
        return f"{bill.state} {bill.bill_number or 'Bill'} — Legislative Update"
    return f"{len(items)} bills you follow moved"


class EmailSender:
    """Every outbound message goes through here. Stateless — the provider and its token are read per
    send, so a settings change (or a test monkeypatching one) takes effect without re-instantiating.
    Callers never name a provider; they gate on settings.email_configured."""

    async def send_html(
        self,
        to_email: str,
        subject: str,
        html: str,
        list_unsubscribe_url: str | None = None,
        text: str | None = None,
        from_email: str | None = None,
    ) -> bool:
        """Send a fully-rendered HTML email (e.g. the monthly digest).

        Always multipart/alternative: pass `text` for a hand-written plain-text part, otherwise one is
        derived from the HTML (an HTML-only body scores worse with spam filters). Pass
        `list_unsubscribe_url` for the recurring/marketing emails so mail clients render a native
        unsubscribe control and Gmail/Outlook honour one-click (RFC 8058).

        `from_email` overrides the sending identity for one send — e.g. a founder-voice broadcast as
        hello@. An authenticated DOMAIN covers every local-part on atlascircular.com, so no new DNS
        is needed; a single verified sender identity would not. Use it sparingly: the automated
        cycles should stay on the default identity, which is the one with the warmed reputation.
        Replies go to email_reply_to regardless of who the mail is from."""
        message = _build_message(
            to_email,
            subject,
            html,
            # A caller-supplied text part skips the HTML, so it'd otherwise ship without the sender
            # identity the HTML footer carries; derived parts already include it via html_to_text.
            (text + identity_text()) if text else html_to_text(html),
            from_email=from_email,
            list_unsubscribe_url=list_unsubscribe_url,
        )
        return await _post(message, "email_html")

    async def send_text_alert(
        self,
        to_email: str,
        subject: str,
        body_text: str,
        cta_url: str | None = None,
        cta_label: str = DEFAULT_TEXT_ALERT_CTA,
        kicker: str | None = None,
        preheader: str | None = None,
        unsubscribe_url: str | None = None,
        subscribe_url: str | None = None,
        from_email: str | None = None,
    ) -> bool:
        """Send a plain-text/HTML alert not tied to a Bill object (e.g., litigation events).

        `body_text` is channel-neutral prose — the same string goes to Slack — so any URL in it
        arrives as bare text. Email needs anchors, hence _linkify. `cta_url` renders the primary
        in-app button; litigation alerts pass the case's Atlas Circular page so the reader lands on
        our analysis and follows the CourtListener link from there, rather than being handed straight
        to an external docket. `kicker`/`preheader`/`unsubscribe_url`/`subscribe_url` pass through to
        the shell — see render_shell.
        """
        html = build_text_alert_html(
            body_text,
            cta_url=cta_url,
            cta_label=cta_label,
            kicker=kicker,
            preheader=preheader,
            unsubscribe_url=unsubscribe_url,
            subscribe_url=subscribe_url,
        )
        # The plain-text part keeps the bare URL so the CTA isn't lost on a text-only client.
        text_part = f"{body_text}\n\n{cta_label.rstrip(' →')}: {cta_url}" if cta_url else body_text
        if unsubscribe_url:
            text_part += f"\n\nUnsubscribe: {unsubscribe_url}"
        text_part += identity_text()
        # An unsubscribe URL both sets the RFC 8058 one-click header (matching the body's button —
        # bulk-ish mail without it is penalised by Gmail/Outlook) and, on Postmark, routes the send
        # to the broadcast stream. See _stream_for.
        message = _build_message(
            to_email,
            subject,
            html,
            text_part,
            from_email=from_email,
            list_unsubscribe_url=unsubscribe_url,
        )
        return await _post(message, "email_text_alert")

    async def send_consolidated_alert(
        self,
        to_email: str,
        items: list[AlertItem],
        list_unsubscribe_url: str | None = None,
    ) -> bool:
        """Send ONE email covering every bill that moved for this recipient this cycle. `items` is a
        list of (bill, changes, litigation_context). Passes the List-Unsubscribe header so the
        real-time channel matches the digest/new-bill emails' one-click unsubscribe."""
        if not items:
            return False
        subject = _consolidated_subject(items)
        # The header and the in-body button carry the same token, so the two unsubscribe routes can't
        # disagree.
        html_content = _build_consolidated_html(items, unsubscribe_url=list_unsubscribe_url)
        return await self.send_html(
            to_email, subject, html_content, list_unsubscribe_url=list_unsubscribe_url
        )

    async def send_alert(
        self,
        to_email: str,
        bill: Bill,
        changes: list[BillChange],
        litigation_context: str = "",
        list_unsubscribe_url: str | None = None,
    ) -> bool:
        """Single-bill alert — thin wrapper over the consolidated path so both share one renderer."""
        return await self.send_consolidated_alert(
            to_email,
            [(bill, changes, litigation_context)],
            list_unsubscribe_url=list_unsubscribe_url,
        )

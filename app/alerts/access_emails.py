"""Emails for the "request access / pricing" capture: an auto-reply to the requester and a lead
notification to the team. Both are best-effort (SendGrid, fire-and-forget from a FastAPI background
task) and silently no-op without an API key. Styled to match the digest's Gazette voice.
"""
from __future__ import annotations

import structlog

from app.alerts.digest import _ACCENT, _INK, _INK_SOFT, _MUTED, _PAPER, _RULE, _SERIF
from app.config import settings

log = structlog.get_logger()

# Human labels for the tiers a visitor can request.
PLAN_LABELS = {
    "pro": "Pro",
    "team": "Team",
    "enterprise": "Enterprise / API",
    "api": "API",
    "company_impact": "Portfolio Exposure",
    "research": "Researcher",
    "student": "Students",
    "bespoke": "Bespoke",
    # Engagements (the /pricing "Work with Atlas" ladder, 2026-11).
    "snapshot": "Exposure Snapshot",
    "outlook": "Priority Markets Outlook",
    "design": "Design work",
    "retainer": "Refresh retainer",
}

# Requests that are a conversation about client work rather than access to the tool. Their auto-reply
# promises a scoping call instead of "onboarding early users".
ENGAGEMENT_PLANS = {"snapshot", "outlook", "design", "retainer", "bespoke", "enterprise"}


def plan_label(slug: str | None) -> str:
    if not slug:
        return "a plan"
    return PLAN_LABELS.get(slug, slug.replace("_", " ").title())


def _shell(title: str, body: str) -> str:
    return f"""
<html><body style="margin:0;padding:0;background:{_PAPER};">
 <div style="max-width:600px;margin:0 auto;background:#fff;">
  <div style="background:{_PAPER};padding:24px 28px 16px;text-align:center;border-bottom:3px double {_INK};">
    <div style="border-top:1px solid {_INK};border-bottom:1px solid {_INK};padding:3px 0;
         font:11px {_SERIF};letter-spacing:0.18em;text-transform:uppercase;color:{_MUTED};">
      Atlas Circular · {title}
    </div>
    <h1 style="font:bold 34px {_SERIF};text-transform:uppercase;letter-spacing:0.06em;
        color:{_INK};margin:14px 0 4px;line-height:1.05;">Atlas Circular</h1>
  </div>
  <div style="padding:22px 28px;font:16px {_SERIF};color:{_INK};line-height:1.55;">
    {body}
  </div>
 </div>
</body></html>
"""


def render_confirmation_subject(plan: str | None) -> str:
    return f"Thanks — your {plan_label(plan)} request is in"


def render_confirmation_html(name: str | None, plan: str | None) -> str:
    greeting = f"Hi {name}," if name else "Hi there,"
    if plan in ENGAGEMENT_PLANS:
        lead = f"""
    <p style="margin:0 0 14px;">
      Thanks for getting in touch about <strong>{plan_label(plan)}</strong>. We'll reply personally
      to set up a short scoping call: what you make, where you sell, and the
      decision you're facing. You'll get a written scope back before any commitment.</p>"""
    else:
        lead = f"""
    <p style="margin:0 0 14px;">
      Thanks for your interest in <strong>{plan_label(plan)}</strong> on Atlas Circular. We've
      got your request and we'll reply personally to get you set up.</p>"""
    body = f"""
    <p style="margin:0 0 14px;">{greeting}</p>{lead}
    <p style="margin:0 0 14px;color:{_INK_SOFT};">
      In the meantime, the full bill explorer, map, deadline dashboard, and free email alerts are
      open to you at <a href="https://www.atlascircular.com" style="color:{_ACCENT};">the dashboard</a>.</p>
    <p style="margin:0;color:{_MUTED};">— The Atlas Circular team</p>"""
    return _shell("Request received", body)


def render_notification_subject(email: str, plan: str | None) -> str:
    return f"New {plan_label(plan)} access request — {email}"


# UTM keys we surface as human labels in the lead email, in reading order.
_ATTR_LABELS = [
    ("utm_source", "Channel"),
    ("utm_medium", "Medium"),
    ("utm_campaign", "Campaign"),
    ("utm_content", "Content"),
    ("utm_term", "Term"),
    ("referrer", "Referrer"),
]


def _attribution_rows(attribution: dict[str, str] | None) -> list[tuple[str, str]]:
    """Turn the captured utm_*/referrer dict into labeled rows, skipping anything absent. Empty list
    when there's no marketing signal (direct visit) so the lead email stays clean."""
    if not attribution:
        return []
    return [(label, attribution[key]) for key, label in _ATTR_LABELS if attribution.get(key)]


def render_notification_html(
    email: str,
    name: str | None,
    organization: str | None,
    plan: str | None,
    message: str | None,
    source: str | None,
    attribution: dict[str, str] | None = None,
) -> str:
    attr_rows = _attribution_rows(attribution)
    rows = [
        ("Email", email),
        ("Name", name or "—"),
        ("Organization", organization or "—"),
        ("Tier", plan_label(plan)),
        ("Source", source or "—"),
        *attr_rows,
        ("Message", message or "—"),
    ]
    table = "".join(
        f'<tr><td style="padding:6px 12px 6px 0;color:{_MUTED};white-space:nowrap;'
        f'vertical-align:top;">{k}</td>'
        f'<td style="padding:6px 0;color:{_INK};">{v}</td></tr>'
        for k, v in rows
    )
    body = f"""
    <p style="margin:0 0 14px;">A new access request just came in:</p>
    <table style="width:100%;border-collapse:collapse;font:14px {_SERIF};
        border-top:1px solid {_RULE};border-bottom:1px solid {_RULE};">{table}</table>"""
    return _shell("New lead", body)


async def send_access_request_emails(
    email: str,
    name: str | None,
    organization: str | None,
    plan: str | None,
    message: str | None,
    source: str | None,
    attribution: dict[str, str] | None = None,
) -> None:
    """Best-effort: auto-reply to the requester + notify the team. Never raises."""
    if not settings.email_configured:
        log.info("access_request_emails_skipped_no_email_key", email=email)
        return
    try:
        from app.alerts.email_sender import EmailSender

        sender = EmailSender()
        await sender.send_html(
            email, render_confirmation_subject(plan), render_confirmation_html(name, plan)
        )
        notify = settings.access_request_notify_email
        if notify:
            await sender.send_html(
                notify,
                render_notification_subject(email, plan),
                render_notification_html(
                    email, name, organization, plan, message, source, attribution
                ),
            )
    except Exception as e:  # never let an email failure surface to the API caller
        log.warning("access_request_emails_failed", email=email, error=str(e))

"""House rules for the reader-facing bill summary (bills.ai_summary).

Shared by the classifier pass (haiku_classifier.py) and the repair script
(scripts/regenerate_summaries.py) so both write the same shape:

  - Open with what the measure requires, and of whom: "Would create..." for a pending bill,
    "Requires producers to..." for a law in force.
  - No assessment meta-commentary ("limits full assessment", "clearly indicate").
  - When Atlas has no full text, end with MISSING_TEXT_NOTE, exactly. The note is appended in code,
    not left to the model, so the wording never drifts.

Kept free of heavy imports so scripts and tests can load it cheaply.
"""
from __future__ import annotations

import re

MISSING_TEXT_NOTE = (
    "Atlas doesn't have the full text yet, so this summary is based on the bill's title and description."
)

# The summary rule shared by both prompts. Examples follow docs/copy-principles.md and the
# December 2026 copy revision (section 11).
SUMMARY_RULES = """\
- One sentence, at most 35 words, US English, neutral and factual.
- Open with what the measure requires, and of whom. A bill that is not yet law opens with "Would" \
(e.g. "Would create an EPR program for mattresses, making producers responsible for collecting and \
recycling them."). An enacted law, regulation or decree states the duty in the present tense \
(e.g. "Requires producers of packaging to join a producer responsibility organization and pay \
fees based on recyclability.", "Bans the sale of single-use plastic wet wipes.").
- Name who it binds (producers, retailers, the state agency) and the main mechanism; add a date or \
number only when it is central.
- Describe the measure only. Never comment on its relevance or classification: do not say it is or \
is not EPR, product stewardship or circular-economy policy; no stance, urgency or legislative status.
- Never comment on the input or your assessment: no "limits full assessment", "clearly indicate", \
"no text provided", "based on the title" or similar. If the input is thin, stay general rather than \
invent detail.
- Do not open with the bill number or the jurisdiction name; both are shown separately.
- Write in English even when the input is in another language."""

# Sentences or clauses that talk about the input or the assessment rather than the measure.
_META_RE = re.compile(
    r"full assessment|clearly indicat|no (?:text|full text|text excerpt)|text excerpt|"
    r"(?:full )?text (?:is |was )?(?:not |un)?(?:provided|available)|"
    r"based (?:solely |only )?on (?:the )?(?:bill'?s? )?title|title and description|"
    r"limits? (?:the |a )?(?:full |complete )?(?:assessment|analysis|review)|"
    r"atlas doesn'?t have the full text",
    re.IGNORECASE,
)


def _clauses(text: str) -> list[str]:
    """Split on sentence ends and semicolons, keeping each piece's own punctuation."""
    parts = re.split(r"(?<=[.;!?])\s+", text.strip())
    return [p.strip() for p in parts if p.strip()]


def finalize_summary(summary: str | None, has_full_text: bool) -> str:
    """Strip meta-commentary from a model summary and append MISSING_TEXT_NOTE when there is no
    full text. Returns "" when nothing descriptive is left (the caller then keeps what it had)."""
    kept = [c for c in _clauses(summary or "") if not _META_RE.search(c)]
    if not kept:
        return ""
    body = " ".join(kept).strip()
    # A kept clause that ended on ";" now ends the summary: close it as a sentence.
    body = re.sub(r"[;,:\s]+$", "", body)
    if not body.endswith((".", "!", "?")):
        body += "."
    if not has_full_text:
        body = f"{body} {MISSING_TEXT_NOTE}"
    return body

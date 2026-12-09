"""The reader-facing bill summary (bills.ai_summary): prompt rules and the code-side finishing pass.

Copy revision Dec 2026, section 11: summaries open with what the measure requires and of whom, never
carry assessment meta-commentary, and end with one fixed sentence when Atlas has no full text.
"""
import asyncio
import json
from types import SimpleNamespace

from app.classification.haiku_classifier import USER_TEMPLATE, HaikuClassifier
from app.classification.summary_style import MISSING_TEXT_NOTE, SUMMARY_RULES, finalize_summary

TARGET = (
    "Would create an EPR program for mattresses, making producers responsible for collecting and "
    "recycling them."
)
OLD_NY_A1209 = (
    "Bill establishes a new EPR program for mattresses, a circular-economy instrument that shifts "
    "end-of-life responsibility to producers; introduced bill with no text excerpt provided limits full "
    "assessment but title and description clearly indicate EPR establishment."
)


def test_missing_text_note_is_the_exact_sentence():
    assert MISSING_TEXT_NOTE == (
        "Atlas doesn't have the full text yet, so this summary is based on the bill's title and description."
    )


def test_note_appended_when_there_is_no_full_text():
    assert finalize_summary(TARGET, has_full_text=False) == f"{TARGET} {MISSING_TEXT_NOTE}"


def test_no_note_when_full_text_exists():
    assert finalize_summary(TARGET, has_full_text=True) == TARGET


def test_note_not_doubled_when_the_model_echoes_it():
    out = finalize_summary(f"{TARGET} {MISSING_TEXT_NOTE}", has_full_text=False)
    assert out.count(MISSING_TEXT_NOTE) == 1


def test_meta_commentary_is_dropped():
    out = finalize_summary(OLD_NY_A1209, has_full_text=False)
    assert "limits full assessment" not in out
    assert "clearly indicate" not in out
    assert "no text excerpt" not in out
    assert out.endswith(MISSING_TEXT_NOTE)
    # The descriptive clause survives, closed as a sentence.
    assert out.startswith("Bill establishes a new EPR program for mattresses")


def test_all_meta_returns_empty_so_the_caller_keeps_what_it_had():
    assert finalize_summary("Title and description clearly indicate EPR.", has_full_text=False) == ""
    assert finalize_summary("", has_full_text=False) == ""
    assert finalize_summary(None, has_full_text=True) == ""


def test_prompt_carries_the_rules():
    assert '"Would"' in SUMMARY_RULES and "Requires producers" in SUMMARY_RULES
    assert "limits full assessment" in SUMMARY_RULES  # named as forbidden
    assert "{summary_rules}" in USER_TEMPLATE and "Status: {status}" in USER_TEMPLATE


class _FakeMessages:
    def __init__(self, payload: dict):
        self.payload = payload
        self.prompt = ""

    async def create(self, **kw):
        self.prompt = kw["messages"][0]["content"]
        return SimpleNamespace(content=[SimpleNamespace(text=json.dumps(self.payload))])


def _classify(payload: dict, **kw):
    fake = _FakeMessages(payload)
    clf = HaikuClassifier(client=SimpleNamespace(messages=fake))
    res = asyncio.run(clf.classify(state="NY", bill_number="A-1209", title="Mattress EPR", **kw))
    return res, fake.prompt


PAYLOAD = {
    "is_ce_relevant": True, "confidence": 0.9, "material_categories": ["mattresses"],
    "instrument_types": ["epr"], "stance": "advances", "urgency": "low",
    "reasoning": "EPR program.", "summary": TARGET,
}


def test_classify_appends_note_without_text_and_passes_status():
    res, prompt = _classify(PAYLOAD, status="introduced")
    assert res.summary == f"{TARGET} {MISSING_TEXT_NOTE}"
    assert "Status: introduced" in prompt
    assert "Summary rules" in prompt


def test_classify_with_text_has_no_note():
    res, _ = _classify(PAYLOAD, text_excerpt="Section 1. Producers of mattresses shall ...")
    assert res.summary == TARGET

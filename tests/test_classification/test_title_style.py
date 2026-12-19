"""Ingest-time fixes for native-language titles and stale "no full text yet" summaries."""
import asyncio
import json
from types import SimpleNamespace

from app.classification.haiku_classifier import HaikuClassifier
from app.classification.summary_style import MISSING_TEXT_NOTE
from app.classification.title_style import apply_english_title, refresh_stale_summaries

RU = "Постановление Правительства Российской Федерации от 14.05.2022 № 873 О лицензировании"
RU_EN = "Resolution of the Government of the Russian Federation No. 873 of 14.05.2022 on Licensing"


def _bill(**kw):
    base = dict(region="RU", title=RU, title_native=None, title_native_lang=None)
    base.update(kw)
    return SimpleNamespace(**base)


def test_native_title_moves_to_title_native():
    b = _bill()
    assert apply_english_title(b, RU_EN, "ru")
    assert (b.title, b.title_native, b.title_native_lang) == (RU_EN, RU, "ru")


def test_english_title_left_alone():
    b = _bill(region="UK", title="Packaging Waste Regulations 2024")
    assert not apply_english_title(b, "", "en")
    assert not apply_english_title(b, "Packaging Waste Regulations 2024", "en")
    assert b.title_native is None


def test_us_rows_never_retitled():
    b = _bill(region="US", title="An act relating to packaging")
    assert not apply_english_title(b, "Something else", "es")
    assert b.title == "An act relating to packaging"


def test_existing_native_title_is_kept():
    # Translated before (by normalize_titles.py or an earlier run): a reclassify must not redo it.
    b = _bill(title=RU_EN, title_native=RU, title_native_lang="ru")
    assert not apply_english_title(b, "A different rendering", "ru")
    assert b.title == RU_EN


def test_runaway_translation_rejected():
    b = _bill()
    assert not apply_english_title(b, "x" * 401, "ru")
    assert b.title == RU


class _FakeMessages:
    def __init__(self, payload):
        self.payload = payload
        self.calls = 0

    async def create(self, **kw):
        self.calls += 1
        return SimpleNamespace(content=[SimpleNamespace(text=json.dumps(self.payload))])


def _clf(payload):
    return HaikuClassifier(client=SimpleNamespace(messages=_FakeMessages(payload)))


def test_classify_parses_english_title():
    payload = {"is_ce_relevant": True, "confidence": 0.9, "material_categories": [], "instrument_types": ["epr"],
               "stance": "advances", "urgency": "low", "reasoning": "x", "summary": "Requires producers to pay.",
               "title_language": "RU", "english_title": f"  {RU_EN} "}
    res = asyncio.run(_clf(payload).classify(state="RU", bill_number="1", title=RU, region="RU"))
    assert res.english_title == RU_EN and res.title_language == "ru"


def test_summarize_from_text_has_no_note():
    out = asyncio.run(_clf({"summary": "Requires licensing of lead waste exports."}).summarize(
        state="RU", bill_number="1", title=RU_EN, text_excerpt="Статья 1 ...", region="RU"))
    assert out == "Requires licensing of lead waste exports."
    assert MISSING_TEXT_NOTE not in out


class _FakeDB:
    """Just enough of an AsyncSession for refresh_stale_summaries."""

    def __init__(self, rows):
        self.rows = rows
        self.updates = []
        self.committed = False

    async def execute(self, stmt, params):
        if "update bills" in str(stmt):
            self.updates.append(params)
            return SimpleNamespace(rowcount=1)
        assert params["note"] == MISSING_TEXT_NOTE
        return SimpleNamespace(all=lambda: self.rows)

    async def commit(self):
        self.committed = True


def _row(i, summary):
    return SimpleNamespace(id=i, region="US", state="CA", bill_number="SB-719", status="enacted",
                           title="Access to connected vehicle service.", ai_summary=summary,
                           text="Senate Bill No. 719 ... " * 40)


def test_refresh_rewrites_stale_summary_only_where_unchanged():
    old = f"Requires connected vehicles to notify occupants. {MISSING_TEXT_NOTE}"
    db = _FakeDB([_row(1, old)])
    counts = asyncio.run(refresh_stale_summaries(
        db, classifier=_clf({"summary": "Requires vehicle manufacturers to indicate location access."})))
    assert counts == {"candidates": 1, "rewritten": 1, "failed": 0}
    (u,) = db.updates
    # Guarded on the summary it read, so a concurrent edit is never overwritten.
    assert u["old"] == old and MISSING_TEXT_NOTE not in u["new"] and db.committed


def test_refresh_skips_empty_model_output():
    db = _FakeDB([_row(1, f"Old. {MISSING_TEXT_NOTE}")])
    counts = asyncio.run(refresh_stale_summaries(db, classifier=_clf({"summary": ""})))
    assert counts["failed"] == 1 and not db.updates

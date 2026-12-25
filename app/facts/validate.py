"""Checks every extracted fact against the law's stored source text before it can be shown.

A field that fails is removed from the displayable facts and recorded as a rejection (field, item index,
value, reason). Rejections are hidden from readers and listed for review (spec section 6). The checks:

- Evidence: each fact's excerpt must occur in the source text. Matching ignores case, Unicode width
  forms, quote and dash styles, and whitespace, because PDF and HTML extraction break lines unpredictably.
- Numbers: every number in a fact (or in a model-written sentence) must occur in the source. "0,0457"
  and "0.0457", "1 000" and "1,000" count as the same number.
- Dates: a calendar date's year and day must both occur in its evidence excerpt (the month is written in
  the source language, so it is not compared).
- Limits: plain title 70 characters, what it does 30 words, who it affects 20 words.
- Advice: model-written text may not tell the reader what to do ("should", "consult", "monitor",
  "ensure", ...). The facts block states what the law requires, never what to do about it.
- Tense: a proposed law's "what it does" says "would"; an enacted law's does not.

The cross-law check (the same sentence on more than three laws) needs the whole corpus, so it lives in
find_repeated_sentences, run after a batch.
"""
from __future__ import annotations

import re
import unicodedata
from decimal import Decimal, InvalidOperation

from app.facts.schema import (
    AFFECTED_MAX_WORDS,
    EVIDENCE_MAX_CHARS,
    EVIDENCED_LIST_FIELDS,
    PLAIN_TITLE_MAX_CHARS,
    WHAT_IT_DOES_MAX_WORDS,
)

# Words that tell the reader what to do. "ensure" and "monitor" are also how laws state duties ("requires
# Member States to ensure 90% separate collection"), so after "to" they describe the law, not advise.
ADVICE_RE = re.compile(
    # Always advice: these address the reader.
    r"\b(should|we suggest|we recommend|make sure|keep an eye)\b"
    # Duty verbs advise only as an instruction to the reader ("Consult a lawyer", "you should ensure",
    # "it is recommended"), not when the law gives them to a party ("producers must ensure", "requires
    # the working group to consult", "a board to recommend legislation").
    r"|(?:^|[.;:]\s+|\b(?:you|may want to|it is|is)\s+)(ensure|monitor|consult|consider|recommend(?:ed)?)\b",
    re.I,
)


PROPOSAL_WORDS = re.compile(r"\b(would|proposal|proposed|proposes|bill|draft)\b", re.I)

_QUOTES = str.maketrans({"\u2018": "'", "\u2019": "'", "\u201a": "'", "\u201c": '"', "\u201d": '"', "\u201e": '"',
                         "\u00ab": '"', "\u00bb": '"', "\u2013": "-", "\u2014": "-", "\u2212": "-", "\u00ad": None})


def _norm(s: str) -> str:
    """Comparable form: NFKC, lower case, one quote and dash style, no whitespace at all."""
    s = unicodedata.normalize("NFKC", s or "").translate(_QUOTES).lower()
    return re.sub(r"\s+", "", s)


# Line numbers printed inside bill text (LegiScan and many legislature PDFs: "shall be operated 32 in
# accordance with"), page footers ("-1- LSB 2742YH (1) 91 sb/js 1/ 24"), stripped for a second match.
_LINE_NO = re.compile(r"(?<![\d.,])\b\d{1,3}\b(?![\d.,%])")
_FOOTER = re.compile(r"-\d+-\s+LSB\s+\S+.*?(?=\s[A-Za-z]{3,})", re.S)


# A line number glued to the word before it ("that is3 intended", "substantial4 part"), as some
# legislature PDFs extract.
_GLUED_LINE_NO = re.compile(r"(?<=[A-Za-z,;:.)\]])\d{1,3}(?=\s)")
# A word split across a line break with a hyphen ("подато-\nци"), and bullet or private-use glyphs from
# PDF tables.
_HYPHEN_BREAK = re.compile(r"(?<=\w)-\s+(?=\w)")
_GLYPHS = re.compile(r"[\u2022\u25aa\u25cf\uf0b7\ue000-\uf8ff]")


def _norm_no_line_numbers(s: str) -> str:
    s = _FOOTER.sub(" ", s or "")
    s = _GLUED_LINE_NO.sub(" ", s)
    s = _LINE_NO.sub(" ", s)
    s = _HYPHEN_BREAK.sub("", s)
    s = _GLYPHS.sub(" ", s)
    return _norm(s)


def excerpt_found(excerpt: str | None, source_norm: str, source_norm_alt: str | None = None) -> bool:
    if _excerpt_in(_norm(excerpt or ""), source_norm):
        return True
    # Second try with printed line numbers removed from both the source and the excerpt.
    return bool(source_norm_alt) and _excerpt_in(_norm_no_line_numbers(excerpt or ""), source_norm_alt)


def _excerpt_in(e: str, source_norm: str) -> bool:
    # Ellipses mark a gap the model left out; each piece must still be in the source, in order.
    parts = [p for p in re.split(r"\.\.\.|…", e) if p]
    if not parts or sum(len(p) for p in parts) < 4:
        return False
    pos = 0
    for p in parts:
        i = source_norm.find(p, pos)
        if i < 0:
            return False
        pos = i + len(p)
    return True


# A number as written: digit groups split by thin or plain spaces ("1 000 000"), or digits with . and ,
# separators ("0,0457", "1,234.5"). The grouped form needs exactly three digits per group so a section
# number beside a year ("Art. 5 2027") doesn't merge into one number.
_NUM_RE = re.compile(r"\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?!\d)|\d+(?:[.,]\d+)*")


def _values(token: str) -> set[str]:
    """Every value a written number can mean, canonicalised ("0,050" and "0.05" both give "0.05")."""
    out: set[str] = set()
    cells = re.split(r"[ \u00a0\u202f]+", token)
    if len(cells) > 1 and len(cells[0]) >= 2 and not any(c.startswith("0") for c in cells[1:]):
        # "138 124" is 138,124 with a thin-space thousands mark, or two table cells (138 and 124): both.
        # "1 000" and "1 124" stay one number: a 1 next to a thousands group is almost always thousands.
        for cell in cells:
            out |= _values(cell)
    t = re.sub(r"[ \u00a0\u202f]", "", token)
    seps = re.findall(r"[.,]", t)
    candidates = [t.replace(",", "").replace(".", "")]  # all separators as thousands marks
    if seps:
        last = max(t.rfind("."), t.rfind(","))
        # The last separator as the decimal point, every earlier one a thousands mark.
        candidates.append(re.sub(r"[.,]", "", t[:last]) + "." + t[last + 1:])
    for c in candidates:
        try:
            d = Decimal(c)
        except InvalidOperation:
            continue
        out.add(format(d.normalize(), "f"))
    return out


def number_values(text: str | None) -> set[str]:
    vals: set[str] = set()
    for tok in _NUM_RE.findall(text or ""):
        vals |= _values(tok)
    return vals


def unsupported_numbers(text: str | None, allowed: set[str]) -> list[str]:
    """Numbers written in `text` whose every reading is missing from `allowed`."""
    bad = []
    for tok in _NUM_RE.findall(text or ""):
        if not (_values(tok) & allowed):
            bad.append(tok)
    return bad


# ── Amounts written in words ──
# Statutes often spell amounts out: "FIVE THOUSAND DOLLARS", "two lakh rupees", "处以一千元以上三千元以下罚款".
_EN_UNITS = {w: i for i, w in enumerate(
    "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen "
    "seventeen eighteen nineteen".split())}
_EN_TENS = {w: 10 * i for i, w in enumerate("_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()) if w != "_"}
_EN_SCALES = {"hundred": 100, "thousand": 1_000, "lakh": 100_000, "lakhs": 100_000, "lac": 100_000,
              "million": 1_000_000, "crore": 10_000_000, "crores": 10_000_000, "billion": 1_000_000_000}
_EN_WORD_RE = re.compile(r"[a-z]+", re.I)


def _english_number_values(text: str) -> set[int]:
    """Every number spelled out in English: runs of number words ("one hundred twenty-five thousand")."""
    out: set[int] = set()
    words = _EN_WORD_RE.findall(text.lower().replace("-", " "))
    total = cur = 0
    seen = False
    for w in words + ["."]:
        if w in _EN_UNITS:
            cur += _EN_UNITS[w]; seen = True
        elif w in _EN_TENS:
            cur += _EN_TENS[w]; seen = True
        elif w == "hundred" and seen:
            cur = (cur or 1) * 100
        elif w in _EN_SCALES and seen:
            total += (cur or 1) * _EN_SCALES[w]; cur = 0
        elif w == "and" and seen:
            continue
        else:
            if seen:
                out.add(total + cur)
                if cur:
                    out.add(cur)
            total = cur = 0
            seen = False
    return out


_ZH_DIGITS = {"〇": 0, "零": 0, "一": 1, "壹": 1, "二": 2, "两": 2, "兩": 2, "贰": 2, "三": 3, "叁": 3, "四": 4,
              "肆": 4, "五": 5, "伍": 5, "六": 6, "陆": 6, "七": 7, "柒": 7, "八": 8, "捌": 8, "九": 9, "玖": 9}
_ZH_SMALL = {"十": 10, "拾": 10, "百": 100, "佰": 100, "千": 1000, "仟": 1000}
_ZH_BIG = {"万": 10_000, "萬": 10_000, "亿": 100_000_000, "億": 100_000_000}
_ZH_RUN_RE = re.compile(r"[〇零一壹二两兩贰三叁四肆五伍六陆七柒八捌九玖十拾百佰千仟万萬亿億\d.]+")


def _zh_number(run: str) -> int | float | None:
    """一千 -> 1000, 三千 -> 3000, 二十万 -> 200000, 5万 -> 50000, 一百五十 -> 150."""
    total, section, digit = 0, 0, None
    i = 0
    while i < len(run):
        c = run[i]
        if c.isdigit() or c == ".":
            j = i
            while j < len(run) and (run[j].isdigit() or run[j] == "."):
                j += 1
            try:
                digit = float(run[i:j])
            except ValueError:
                return None
            i = j
            continue
        if c in _ZH_DIGITS:
            digit = _ZH_DIGITS[c]
        elif c in _ZH_SMALL:
            section += (1 if digit is None else digit) * _ZH_SMALL[c]
            digit = None
        elif c in _ZH_BIG:
            section += digit or 0
            total += (section or 1) * _ZH_BIG[c]
            section, digit = 0, None
        i += 1
    n = total + section + (digit or 0)
    return int(n) if float(n).is_integer() else n


def word_number_values(text: str | None) -> set[str]:
    """Canonical values of amounts written in words (English, Chinese and Japanese numerals)."""
    out: set[str] = set()
    for n in _english_number_values(text or ""):
        out |= _values(str(n))
    for run in _ZH_RUN_RE.findall(text or ""):
        if not re.search(r"[十拾百佰千仟万萬亿億〇零一壹二两兩贰三叁四肆五伍六陆七柒八捌九玖]", run):
            continue
        n = _zh_number(run)
        if n is not None:
            out |= _values(_fmt(n))
    return out


# A fee item that is really a penalty for breaking the law: shown as a fine, not in the fees table.
FINE_RE = re.compile(r"\b(fines?|penalt\w*|sanctions?|violations?|infractions?|offen[cs]es?|non-?compliance)\b", re.I)


def fee_kind(item: dict) -> str:
    """charge, fine or payment: the model's label when it gave one, else a fine by its wording."""
    if item.get("kind") in ("charge", "fine", "payment"):
        return item["kind"]
    return "fine" if FINE_RE.search(f"{item.get('item') or ''} {item.get('unit') or ''}") else "charge"


def is_fine(item: dict) -> bool:
    return fee_kind(item) == "fine"


def _words(s: str | None) -> int:
    return len((s or "").split())


_JA_ERAS = {"明治": 1867, "大正": 1911, "昭和": 1925, "平成": 1988, "令和": 2018}
_KANJI = {"〇": 0, "一": 1, "二": 2, "三": 3, "四": 4, "五": 5, "六": 6, "七": 7, "八": 8, "九": 9}


def _kanji_number(s: str) -> int | None:
    """十九 -> 19, 三十一 -> 31, 元 -> 1, 二〇二七 -> 2027; ASCII digits pass through."""
    if s == "元":
        return 1
    if s.isdigit():
        return int(s)
    if "十" not in s:
        digits = [_KANJI.get(c) for c in s]
        return int("".join(map(str, digits))) if s and None not in digits else None
    tens, _, ones = s.partition("十")
    t = _KANJI.get(tens, None) if tens else 1
    o = _KANJI.get(ones, None) if ones else 0
    return None if t is None or o is None else t * 10 + o


def _written_dates(excerpt: str) -> set[str]:
    """Calendar dates written in an excerpt, as YYYY-MM-DD: day.month.year and day/month/year (EU and most
    of the world), month/day/year (US), and Japanese era dates (令和元年七月一日)."""
    out: set[str] = set()
    for a, b, y in re.findall(r"\b(\d{1,2})[./-](\d{1,2})[./-](\d{4})\b", excerpt or ""):
        for d, m in ((a, b), (b, a)):
            if 1 <= int(m) <= 12 and 1 <= int(d) <= 31:
                out.add(f"{y}-{int(m):02d}-{int(d):02d}")
    for era, y, m, d in re.findall(r"(明治|大正|昭和|平成|令和)([元〇一二三四五六七八九十\d]+)年([〇一二三四五六七八九十\d]+)月([〇一二三四五六七八九十\d]+)日", excerpt or ""):
        yy, mm, dd = _kanji_number(y), _kanji_number(m), _kanji_number(d)
        if yy and mm and dd:
            out.add(f"{_JA_ERAS[era] + yy}-{mm:02d}-{dd:02d}")
    for y, m, d in re.findall(r"([〇一二三四五六七八九\d]{4})年([〇一二三四五六七八九十\d]+)月([〇一二三四五六七八九十\d]+)日", excerpt or ""):
        yy, mm, dd = _kanji_number(y), _kanji_number(m), _kanji_number(d)
        if yy and mm and dd:
            out.add(f"{yy}-{mm:02d}-{dd:02d}")
    return out


def _date_supported(date: str, excerpt: str) -> bool:
    m = re.fullmatch(r"(\d{4})-(\d{2})-(\d{2})", date or "")
    if not m:
        return False
    if date in _written_dates(excerpt):
        return True
    year, day = m.group(1), str(int(m.group(3)))
    vals = number_values(excerpt)
    # Year and day must be in the excerpt. A compact numeric date ("20270101", "01.01.2027") also counts.
    compact = re.sub(r"\D", "", excerpt or "")
    return (year in vals and day in vals) or (m.group(1) + m.group(2) + m.group(3)) in compact or (
        m.group(3) + m.group(2) + m.group(1)) in compact


_MINOR_UNIT = re.compile(r"\b(cents?|centavos?|c[ée]ntimos?|centimes?|öre|øre|pence|penny|kopecks?|kopeks?|копе[ейк]\w*|halier\w*|hal[eé]ř\w*|grosz\w*|groschen)\b|¢", re.I)


def validate_facts(raw: dict, source_text: str, *, proposed: bool, known_names: list[str] | None = None) -> tuple[dict, list[dict]]:
    """Split the model's output into displayable facts and rejections.

    Returns (facts, rejects). `facts` has the same keys as the schema, with failed values removed (a
    scalar becomes None, a list loses the failed items). Each reject is {field, index, value, reason}.
    """
    source_norm = _norm(source_text)
    source_norm_alt = _norm_no_line_numbers(source_text)
    source_nums = number_values(source_text)
    rejects: list[dict] = []
    facts: dict = {"source_check": raw.get("source_check") or "this_law"}

    def reject(field: str, index: int | None, value, reason: str) -> None:
        rejects.append({"field": field, "index": index, "value": value, "reason": reason})

    # Official number and common names: each must be in the source text.
    num = raw.get("official_number")
    if num and _norm(num) not in source_norm:
        reject("official_number", None, num, "not found in source text")
        num = None
    facts["official_number"] = num
    names = []
    for i, n in enumerate(raw.get("common_names") or []):
        # A name counts if the text has it, or if it is part of a name we already hold (bills.short_title).
        if n and (_norm(n) in source_norm or any(_norm(n) in _norm(k) for k in (known_names or []) if k)):
            names.append(n)
        elif n:
            reject("common_names", i, n, "not found in source text")
    facts["common_names"] = names

    # Model-written sentences.
    for field, limit_check in (
        ("plain_title", lambda v: len(v) <= PLAIN_TITLE_MAX_CHARS or f"over {PLAIN_TITLE_MAX_CHARS} characters"),
        ("what_it_does", lambda v: _words(v) <= WHAT_IT_DOES_MAX_WORDS or f"over {WHAT_IT_DOES_MAX_WORDS} words"),
    ):
        v = (raw.get(field) or "").strip() or None
        if v:
            reason = None
            over = limit_check(v)
            if over is not True:
                reason = over
            elif ADVICE_RE.search(v):
                reason = f"advice word: {ADVICE_RE.search(v).group(0)}"
            elif bad := unsupported_numbers(v, source_nums):
                reason = f"number not in source: {', '.join(bad)}"
            elif field == "plain_title" and proposed and not PROPOSAL_WORDS.search(v):
                reason = "proposed law's title does not say it is a proposal"
            elif field == "what_it_does" and proposed and not re.search(r"\bwould\b", v, re.I):
                reason = "proposed law not written with 'would'"
            elif field == "what_it_does" and not proposed and re.search(r"\bwould\b", v, re.I):
                reason = "enacted law written with 'would'"
            if reason:
                reject(field, None, v, reason)
                v = None
        facts[field] = v

    def evidence_ok(field: str, index: int | None, item: dict) -> bool:
        ev = item.get("evidence") or {}
        ex = ev.get("excerpt") or ""
        if len(ex) > EVIDENCE_MAX_CHARS * 1.5:
            reject(field, index, item, "evidence excerpt too long")
            return False
        if not excerpt_found(ex, source_norm, source_norm_alt):
            reject(field, index, item, "evidence excerpt not found in source text")
            return False
        return True

    aff = raw.get("affected")
    if aff:
        if _words(aff.get("text")) > AFFECTED_MAX_WORDS:
            reject("affected", None, aff, f"over {AFFECTED_MAX_WORDS} words")
            aff = None
        elif ADVICE_RE.search(aff.get("text") or ""):
            reject("affected", None, aff, "advice word")
            aff = None
        elif not evidence_ok("affected", None, aff):
            aff = None
    facts["affected"] = aff

    for field in EVIDENCED_LIST_FIELDS:
        kept = []
        for i, item in enumerate(raw.get(field) or []):
            if not evidence_ok(field, i, item):
                continue
            excerpt = (item.get("evidence") or {}).get("excerpt") or ""
            ex_nums = number_values(excerpt)
            text = item.get("text") or item.get("name") or item.get("item") or item.get("description") or ""
            if field in ("changes", "obligations", "exemptions", "reporting", "enforcement") and ADVICE_RE.search(text):
                reject(field, i, item, "advice word")
                continue
            if field == "fees":
                amt = _values(_fmt(item.get("amount")))
                # "10 cents" / "50 öre" / "20 centavos" in the text, 0.10 as the amount: compare in the minor unit.
                if _MINOR_UNIT.search(excerpt) and isinstance(item.get("amount"), (int, float)):
                    amt |= _values(_fmt(round(item["amount"] * 100, 6)))
                if not (amt & (ex_nums | word_number_values(excerpt))):
                    reject(field, i, item, "fee amount not in its evidence")
                    continue
            elif field == "dates":
                if item.get("date"):
                    if not _date_supported(item["date"], excerpt):
                        if item.get("relative_rule"):
                            # The model worked out a calendar date the text doesn't give ("by the end of
                            # 2007" -> Dec 31): keep the rule as the text states it, drop the computed day.
                            reject(field, i, dict(item), "computed date dropped; relative rule kept")
                            item = {**item, "date": None}
                        else:
                            reject(field, i, item, "date not in its evidence")
                            continue
                elif not item.get("relative_rule"):
                    reject(field, i, item, "neither a date nor a relative rule")
                    continue
            else:
                if bad := unsupported_numbers(text, ex_nums | source_nums):
                    reject(field, i, item, f"number not in source: {', '.join(bad)}")
                    continue
            kept.append(item)
        facts[field] = kept

    # Say each fact once: a change that only restates a relation ("Repeals NFS 2025:2 ...") goes, since
    # Related laws carries it.
    cites = [_norm(r.get("target_citation") or "") for r in facts.get("relations") or []]
    deduped = []
    for i, c in enumerate(facts.get("changes") or []):
        t = c.get("text") or ""
        if re.match(r"\s*(would\s+)?(repeal|amend|replace)s?\b", t, re.I) and any(ci and ci in _norm(t) for ci in cites):
            reject("changes", i, c, "restates a related law")
            continue
        deduped.append(c)
    facts["changes"] = deduped

    # A change that says the same thing as "what it does" (most words shared) goes too.
    what = set(sentence_key(facts.get("what_it_does")).split())
    if what:
        kept_changes = []
        for i, c in enumerate(facts["changes"]):
            words = set(sentence_key(c.get("text")).split())
            if words and len(words & what) / len(words | what) >= 0.5:
                reject("changes", i, c, "repeats what it does")
                continue
            kept_changes.append(c)
        facts["changes"] = kept_changes

    # The same qualifier on every main product ("batteries under EPR", "packaging under EPR") says nothing
    # per product: drop it when three or more share it.
    mains = [p for p in facts.get("products") or [] if not p.get("context")]
    tails = [re.search(r"\s+(under|subject to|covered by|within)\s+[^,;]+$", p.get("name") or "", re.I) for p in mains]
    common = {t.group(0).strip().lower() for t in tails if t}
    if len(mains) >= 3 and len(common) == 1 and all(tails):
        for p in mains:
            p["name"] = re.sub(r"\s+(under|subject to|covered by|within)\s+[^,;]+$", "", p["name"], flags=re.I).strip()

    # A product's context is a short purpose ("public procurement only"), not commentary.
    for p in facts.get("products") or []:
        if p.get("context") and _words(p["context"]) > 6:
            p["context"] = None
    # Penalties for breaking the law are facts worth showing, but not producer fees: keep them apart.
    fees = facts.get("fees") or []
    # Money paid to someone (grants, incentives, damages) is neither: kept, but not shown as a fee.
    facts["fines"] = [f for f in fees if fee_kind(f) == "fine"]
    facts["payments"] = [f for f in fees if fee_kind(f) == "payment"]
    facts["fees"] = [f for f in fees if fee_kind(f) == "charge"]
    return facts, rejects


def _fmt(n) -> str:
    if n is None:
        return ""
    return format(Decimal(str(n)).normalize(), "f")


def sentence_key(s: str | None) -> str:
    """Comparable form of a generated sentence for the repeated-sentence check."""
    return re.sub(r"[^a-z0-9 ]", "", (s or "").lower()).strip()


def find_repeated_sentences(rows: list[tuple[int, str | None, str | None]], limit: int = 3) -> dict[int, str]:
    """rows: (bill_id, what_it_does, source_text_hash). Returns {bill_id: sentence} for every law whose
    sentence appears on more than `limit` laws, counting laws with identical source texts as one
    (founder decision 2026-12-24: copycat bills that share their text may share their sentence)."""
    by_sentence: dict[str, dict[str, list[int]]] = {}
    for bill_id, sentence, text_hash in rows:
        k = sentence_key(sentence)
        if not k:
            continue
        by_sentence.setdefault(k, {}).setdefault(text_hash or f"id:{bill_id}", []).append(bill_id)
    out: dict[int, str] = {}
    for k, by_hash in by_sentence.items():
        if len(by_hash) > limit:
            for ids in by_hash.values():
                for i in ids:
                    out[i] = k
    return out

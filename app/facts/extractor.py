"""The facts extraction call: one law's full source text in, the structured facts out.

Claude Sonnet 5.5 (founder decision 2026-12-24) with structured outputs, so the reply always matches
OUTPUT_SCHEMA. The whole stored text is sent: nothing is clipped, because a fee table or an
entry-into-force article is often near the end. Server-side refusal fallbacks are on.

Nothing here decides what is shown; validate.py does that.
"""
from __future__ import annotations

import json
from dataclasses import dataclass

import anthropic
import structlog

from app.config import settings
from app.facts.schema import (
    AFFECTED_MAX_WORDS,
    FACTS_MODEL,
    OUTPUT_SCHEMA,
    normalize,
    PLAIN_TITLE_MAX_CHARS,
    WHAT_IT_DOES_MAX_WORDS,
)

log = structlog.get_logger()

SYSTEM = f"""You read laws and bills for Atlas Circular, a public reference on circular-economy law, and record the facts a producer needs to know whether a law affects their business.

Rules:
- Record only what the text says. If the text does not settle a field, return null or an empty list. A null is always better than a guess.
- source_check, decided first: "this_law" when the text is this law (a web page around it is fine if the law's own text is there); "partial" when only part of it is there (a summary, an excerpt, the first pages); "not_this_law" when it is something else: a site menu, an error page, a search page, a third party's page, or a law of a different place or a different law. With "not_this_law", leave every other field empty: facts drawn from the wrong document are worse than none.
- Absence is not proof. Do not record "no exemptions" or "no fees" because none appear.
- Every fact you record carries evidence: an excerpt copied character for character from the text in its original language (never translated, at most 400 characters), and the article or section number where it appears. Use "..." only to join two pieces of one sentence.
- Never give advice. Do not write "should", "consult", "monitor", "ensure", "consider" or "recommend". State what the law requires, sets or bans.
- A proposed law (not yet adopted) uses "would": "Would require producers to...". An adopted law uses "requires", "sets", "bans".
- Be specific. If a sentence would be equally true of another law, rewrite it with this law's particulars or leave it out.
- Say each fact once, in the one field it belongs to. Dates go only in dates, rates only in fees, repealed or amended laws only in relations, and products only as product items. "What it does" and the changes describe the effect without repeating those. The plain title, "what it does" and the changes must not repeat each other.
- Write dates in prose as "January 1, 2027".
- US English. Use the specific place name (Sweden, California, the EU), not "the region" or "the jurisdiction".

Voice (the Atlas Circular house voice, docs/brand/copywriting-guide.md, adapted to a reference page):
- Lead with the sharpest fact for a producer. The first change opens with the number, rate or date that most changes what a producer must do or pay (not a government's own target when producers carry other duties), never with the category ("Sweden charges up to SEK 0.0457 an item in 2027 litter fees", not "Swedish regulation on product fees").
- Give a number its scale with a second number from the same law: the lowest and highest rate, the first and last target, the old rate and the new one. Never compare with other places or laws; only this text is evidence.
- Use operational verbs: ban, charge, require, fine, bill, cap. Never "applies to", "governs", "addresses" or "regulates" when a sharper verb is true.
- Protect statutory precision. Never flatten partial coverage into a total ban; say "full or partial", "from 2030", "for plastic parts" when the text says so. Blunt never means overstated.
- Short sentences, one idea each. No filler adverbs (significantly, increasingly, importantly), no opinions, no stakes the text doesn't state.

Fields:
- official_number: the official number or citation copied exactly as the text prints it. If the text prints both a long and a short form, use the short one. Never shorten or reformat it yourself.
- common_names: only short names or abbreviations the law is known by and that appear in the text (for example "PPWR", "Circular Economy Act"). Never the official title.
- plain_title: the label a producer would search for, in 60 characters or fewer (hard limit {PLAIN_TITLE_MAX_CHARS}; count the characters, and if it is close, drop a word such as the instrument form or a second product). Not a headline: no verbs, no figures except a year.
  - If the law has a common name or abbreviation (in the text or given as "Common name in our records"), lead with it: "EU Batteries Regulation: EPR, recycled content and labeling", "France AGEC law: EPR, reuse targets and single-use bans".
  - Otherwise: place, then the products, then the instrument, in the words producers use (EPR, deposit return, producer fees, ban, labeling, recycled content, right to repair, take-back): "Oregon packaging EPR and recycling modernization law", "Japan home appliance take-back and recycling fees".
  - A proposed law says so: "bill" for a legislature's bill ("New York packaging EPR and reduction bill"), "proposal" for an EU or government draft ("EU end-of-life vehicles regulation (proposal)").
- what_it_does: the main effect, one sentence of about 20 words (hard limit {WHAT_IT_DOES_MAX_WORDS}; count the words). Leave enforcement, penalties, procedure and reporting mechanics to the other fields.
- affected: only the parties the law puts duties on, as it names them, in about 12 words (hard limit {AFFECTED_MAX_WORDS}; count the words). Leave out the agency or ministry that administers the law, the list of products (it has its own field) and what the parties must do (that goes in obligations). Group long lists under the law's own collective term ("producers of the listed products", "deposit beverage distributors and dealers").
- items: one entry per fact, with its kind:
  - product: a specific product or product group the law names, in English, most specific first. A product in scope only for a narrower purpose (for example public procurement or export restrictions) keeps that purpose in context, in at most five words ("public procurement only"); the main products leave context empty. Never put commentary in context. Give each product its Atlas categories (one or more), following the Atlas conventions: packaging by its material (plastic_packaging, paper_packaging, glass, metals), with bags, foodware, take-out containers, cups, lids, straws and cutlery as plastic_packaging (paper_packaging when paper); a product type that has its own category takes it (electronics, batteries, tires, mattresses, textiles, vehicles, solar_panels and so on); a product made of several materials gets each one the law covers (beverage containers of plastic, glass and metal: plastic_packaging, glass, metals); use "other" when none fits (for example ships). Every other kind of item gets no categories.
  - change: a concrete duty, fee, ban or target, most important first, at most five.
  - obligation, exemption, reporting, enforcement: the law's own provisions on each, one per provision.
- Write "" for any text field the law does not settle, and leave a list empty when the law has nothing for it.
- dates: typed dates. "takes_effect" is entry into force; "requirement_starts" is a duty or ban that starts on its own date. Legislative steps are not deadlines. A date stated relative to another event goes in relative_rule in plain words ("12 months after entry into force", "1 year after the program contract is signed"), never converted to a calendar date.
- fees: one row per rate, with the amount as a number exactly as the text states it, the ISO currency and the unit.
- relations: other laws this one repeals, amends, replaces, implements, or is made under, with any qualifier the text states (for example transitional rules).
"""


@dataclass
class FactsResult:
    raw: dict | None
    model: str
    input_tokens: int = 0
    output_tokens: int = 0
    stop_reason: str | None = None
    error: str | None = None


def _user_prompt(*, place: str, number: str | None, title: str | None, status: str | None, text: str,
                 common_name: str | None = None) -> str:
    return (
        f"Place: {place}\n"
        + (f"Common name in our records: {common_name}\n" if common_name else "")
        + f"Number in our records: {number or 'unknown'}\n"
        f"Title in our records: {title or 'unknown'}\n"
        f"Legislative status in our records: {status or 'unknown'}\n\n"
        f"<law_text>\n{text}\n</law_text>"
    )


class FactsExtractor:
    def __init__(self, client: anthropic.AsyncAnthropic | None = None, model: str = FACTS_MODEL, effort: str = "high"):
        self.model = model
        self.effort = effort
        self._client = client or anthropic.AsyncAnthropic(
            api_key=settings.anthropic_api_key, timeout=600.0, max_retries=3
        )

    def params(self, *, place: str, number: str | None, title: str | None, status: str | None,
               text: str, common_name: str | None = None) -> dict:
        """The request body for one law: shared by direct calls and Message Batches requests."""
        return {
            "model": self.model,
            # Room for 64k output tokens: an omnibus law can need more than 16k of thinking plus facts.
            "max_tokens": 64000,
            # The instructions are the same on every request: cached, later requests read them at a twentieth of
            # the input price. One-hour lifetime, because a batch is processed over more than five minutes.
            "system": [{"type": "text", "text": SYSTEM, "cache_control": {"type": "ephemeral", "ttl": "1h"}}],
            "messages": [{"role": "user", "content": _user_prompt(
                place=place, number=number, title=title, status=status, text=text, common_name=common_name)}],
            "output_config": {"effort": self.effort, "format": {"type": "json_schema", "schema": OUTPUT_SCHEMA}},
        }

    async def extract(self, *, place: str, number: str | None, title: str | None, status: str | None,
                      text: str, common_name: str | None = None) -> FactsResult:
        body = self.params(place=place, number=number, title=title, status=status, text=text, common_name=common_name)
        try:
            # Streamed: a non-streamed request with 64k max_tokens risks an HTTP timeout.
            async with self._client.beta.messages.stream(
                **body,
                # On a policy decline the API re-runs the request on the fallback the server picks. Haiku
                # has no server-side fallback, and Message Batches don't accept the parameter.
                **({} if self.model.startswith("claude-haiku") else {
                    "betas": ["server-side-fallback-2026-07-01"],
                    "extra_body": {"fallbacks": "default"},
                }),
            ) as stream:
                resp = await stream.get_final_message()
        except anthropic.APIStatusError as e:
            log.warning("facts.api_error", status=e.status_code, message=str(e.message)[:300])
            return FactsResult(raw=None, model=self.model, error=f"api {e.status_code}: {str(e.message)[:200]}")
        except anthropic.APIConnectionError as e:
            return FactsResult(raw=None, model=self.model, error=f"connection: {e}")
        return parse_message(resp)


def _billed_input(usage) -> int:
    """Input in full-price token equivalents, so cost sums stay simple: a one-hour cache write bills at 2x and
    a cache read at 0.05x on Sonnet 5.5 (cached tokens are not included in usage.input_tokens)."""
    write = getattr(usage, "cache_creation_input_tokens", 0) or 0
    read = getattr(usage, "cache_read_input_tokens", 0) or 0
    return (usage.input_tokens or 0) + 2 * write + round(0.05 * read)


def parse_message(resp) -> FactsResult:
    """A finished Message (direct or from a batch result) as a FactsResult."""
    usage = resp.usage
    result = FactsResult(
        raw=None, model=resp.model, stop_reason=resp.stop_reason,
        input_tokens=_billed_input(usage), output_tokens=usage.output_tokens or 0,
    )
    if resp.stop_reason == "refusal":
        result.error = "refused"
        return result
    if resp.stop_reason == "max_tokens":
        result.error = "hit max_tokens"
        return result
    text_out = next((b.text for b in resp.content if b.type == "text"), None)
    try:
        result.raw = normalize(json.loads(text_out)) if text_out else None
    except json.JSONDecodeError:
        result.error = "reply was not JSON"
    return result

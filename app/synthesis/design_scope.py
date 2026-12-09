"""Tag each design signal with what it applies to: packaging or other products, which packaging
materials, which packaging formats.

Why per signal: the only material tag we had was the law's (bills.material_categories), and most laws
with design signals cover several materials, so filtering on it put battery rules under plastic
packaging. Here Haiku reads one law's signals at a time and tags each one.

Grounding is mechanical, like validate_signals in design_levers.py: every material or form tag must
come with an `evidence` phrase that appears verbatim in the signal's source excerpt or the law's
title. A tag whose evidence isn't there is dropped, so a signal can only be called "specific to cups"
when the law text actually says cups. A signal left with no grounded tags is `general` (applies to
everything the law covers).

The vocabulary matches the Packaging Studio (components/studio/PackageForm PACKAGE_FORMS and the
lib/studio.ts material categories; see STUDIO_CATEGORY_TO_MATERIAL) so the Studio can join on it.
"""
from __future__ import annotations

import json
import re
from dataclasses import dataclass

import anthropic
import structlog

from app.config import settings
from app.utils.retry import retry_with_backoff

log = structlog.get_logger()

SCOPE_MODEL = "claude-haiku-4-5-20251001"

DOMAINS = ("packaging", "product", "both")

PACKAGING_MATERIALS: dict[str, str] = {
    "plastic": "Plastic (rigid or unspecified)",
    "plastic_film": "Plastic film and flexibles",
    "polystyrene_foam": "Expanded polystyrene (foam)",
    "paper": "Paper and fiber",
    "glass": "Glass",
    "metal": "Metal (aluminium, steel)",
    "compostable": "Compostable / bio-based",
    "wood": "Wood",
    "multi_material": "Multi-material and composites",
}

PACKAGING_FORMS: dict[str, str] = {
    # The Packaging Studio's forms
    "bottle": "Bottles",
    "jar": "Jars",
    "pouch": "Pouches",
    "carton": "Cartons",
    "can": "Cans",
    "tub": "Tubs",
    "film": "Wraps and film",
    "cap": "Caps and closures",
    "box": "Boxes",
    # Items laws name often
    "cup": "Cups and lids",
    "food_container": "Food containers",
    "beverage_container": "Beverage containers",
    "bag": "Bags",
    "cutlery": "Cutlery and stirrers",
    "straw": "Straws",
    "tray": "Trays",
    "label": "Labels",
    "transport_packaging": "Transport and secondary packaging",
}

# lib/studio.ts category -> guide material, for the Studio's join (Phase 3).
STUDIO_CATEGORY_TO_MATERIAL = {
    "plastic_packaging": "plastic",
    "pet_bottle_packaging": "plastic",
    "plastic_film": "plastic_film",
    "paper_packaging": "paper",
    "printed_paper": "paper",
    "glass_packaging": "glass",
    "aluminum_packaging": "metal",
    "compostable_packaging": "compostable",
    "wood_packaging": "wood",
}

_PROMPT = """You tag design obligations from one circular-economy law.

LAW: {jurisdiction} {bill_number} — {title}
LAW MATERIAL CATEGORIES: {law_materials}

For EACH signal below decide:
1. domain:
   - "packaging": the obligation is about packaging (containers, wrappers, bags, single-use
     serviceware, labels on packaging, deposit containers).
   - "product": it is about a non-packaging product (electronics, batteries, textiles, vehicles,
     tires, furniture, paint, appliances...) or the product itself rather than its packaging.
   - "both": it explicitly applies to products AND their packaging.
2. materials: packaging materials the obligation is LIMITED to, from: {materials}.
   Only tag a material if the obligation applies to that material specifically. If it applies to all
   packaging, leave it empty.
3. forms: packaging formats the obligation is LIMITED to, from: {forms}.
   Same rule: only when the obligation names that format. Empty if it applies to packaging generally.
   For "product" signals leave materials and forms empty.

Every material and form tag needs "evidence": the exact words from the signal's SOURCE text or the
LAW title above that name it (copy them character for character, 1-6 words). If you can't quote it,
don't tag it.

SIGNALS:
{signals}

Return JSON only:
{{"tags": [{{"id": <signal id>, "domain": "...",
  "materials": [{{"tag": "...", "evidence": "..."}}],
  "forms": [{{"tag": "...", "evidence": "..."}}]}}]}}
"""


def _norm(text: str | None) -> str:
    return re.sub(r"\s+", " ", text or "").strip().lower()


@dataclass
class ScopeTag:
    signal_id: int
    domain: str
    materials: list[str]
    forms: list[str]
    scope: str
    dropped: int  # tags rejected for missing / unverifiable evidence


# A signal naming this many materials ("65% recycling across paper, glass, metal, plastic, wood")
# applies to packaging broadly, not to a material, so it is filed as general.
BROAD_MATERIAL_COUNT = 4


def normalize_tags(materials: list[str], forms: list[str]) -> tuple[list[str], list[str]]:
    if len(materials) >= BROAD_MATERIAL_COUNT and not forms:
        return [], []
    return materials, forms


def derive_scope(materials: list[str], forms: list[str]) -> str:
    if forms:
        return "form"
    if materials:
        return "material"
    return "general"


def _grounded(items, vocab: dict, haystack: str) -> tuple[list[str], int]:
    kept: list[str] = []
    dropped = 0
    for it in items or []:
        if not isinstance(it, dict):
            dropped += 1
            continue
        tag = str(it.get("tag", "")).strip()
        ev = _norm(str(it.get("evidence", "")))
        if tag not in vocab or len(ev) < 3 or ev not in haystack:
            dropped += 1
            continue
        if tag not in kept:
            kept.append(tag)
    return kept, dropped


def validate_tags(raw: dict, signals: list[dict], title: str | None) -> list[ScopeTag]:
    """Turn the model's JSON into grounded ScopeTags. Signals the model skipped get no tag
    (they stay untagged and are retried next run)."""
    by_id = {s["id"]: s for s in signals}
    out: list[ScopeTag] = []
    seen: set[int] = set()
    for t in (raw or {}).get("tags", []) or []:
        try:
            sid = int(t.get("id"))
        except (TypeError, ValueError):
            continue
        sig = by_id.get(sid)
        if sig is None or sid in seen:
            continue
        seen.add(sid)
        domain = str(t.get("domain", "")).strip()
        if domain not in DOMAINS:
            continue
        haystack = _norm(sig.get("source_excerpt")) + " || " + _norm(title)
        if domain == "product":
            mats, forms, dropped = [], [], 0
        else:
            mats, d1 = _grounded(t.get("materials"), PACKAGING_MATERIALS, haystack)
            forms, d2 = _grounded(t.get("forms"), PACKAGING_FORMS, haystack)
            dropped = d1 + d2
            mats, forms = normalize_tags(mats, forms)
        out.append(ScopeTag(sid, domain, mats, forms, derive_scope(mats, forms), dropped))
    return out


def _parse_json(text: str) -> dict:
    s = text.strip()
    if s.startswith("```"):
        s = re.sub(r"^```(?:json)?\s*|\s*```$", "", s)
    i, j = s.find("{"), s.rfind("}")
    if i < 0 or j < 0:
        return {}
    try:
        return json.loads(s[i:j + 1], strict=False)
    except json.JSONDecodeError:
        return {}


class DesignScopeTagger:
    def __init__(self, client: anthropic.AsyncAnthropic | None = None):
        self._client = client or anthropic.AsyncAnthropic(
            api_key=settings.anthropic_api_key, timeout=60.0, max_retries=0
        )

    @retry_with_backoff(max_attempts=3)
    async def _call(self, prompt: str) -> str:
        resp = await self._client.messages.create(
            model=SCOPE_MODEL, max_tokens=3000, messages=[{"role": "user", "content": prompt}],
        )
        return resp.content[0].text

    async def tag_bill(self, bill: dict, signals: list[dict]) -> list[ScopeTag]:
        """bill: {jurisdiction, bill_number, title, material_categories}; signals: {id, lever,
        obligation_type, design_action, source_excerpt}."""
        lines = [
            f"- id {s['id']} [{s['lever']} / {s['obligation_type']}] ACTION: {s.get('design_action') or ''}"
            f"\n  SOURCE: {s['source_excerpt']}"
            for s in signals
        ]
        prompt = _PROMPT.format(
            jurisdiction=bill.get("jurisdiction") or "",
            bill_number=bill.get("bill_number") or "",
            title=bill.get("title") or "",
            law_materials=", ".join(bill.get("material_categories") or []) or "none",
            materials=", ".join(PACKAGING_MATERIALS),
            forms=", ".join(PACKAGING_FORMS),
            signals="\n".join(lines),
        )
        return validate_tags(_parse_json(await self._call(prompt)), signals, bill.get("title"))

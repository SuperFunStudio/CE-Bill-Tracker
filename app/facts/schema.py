"""What the facts extraction returns, and the limits each field is held to.

The schema is sent as a structured-output format, so the model's reply always parses. Parsing is not the
same as being right: validate.py checks every value against the source text afterwards.

Every extracted fact carries its evidence: a short excerpt copied from the source in its original
language, and the article or section it sits in. A field the law does not settle is null or an empty
list. Null is better than a guess (spec section 6).
"""

# Bump when the schema or prompt changes, so a run can select the rows written by an older version.
FACTS_VERSION = 8

FACTS_MODEL = "claude-sonnet-5-5"

# Display limits (spec section 5). The model is told them; validate.py enforces them.
PLAIN_TITLE_MAX_CHARS = 70
WHAT_IT_DOES_MAX_WORDS = 30
AFFECTED_MAX_WORDS = 20
CHANGES_SHOWN = 3
DATES_SHOWN = 4
PRODUCTS_SHOWN = 6
EVIDENCE_MAX_CHARS = 400

# Key date types (spec section 5). "takes_effect" is entry into force; "requirement_starts" is a duty or
# ban that begins to apply on its own date (EU "shall apply from").
DATE_TYPES = [
    "published",
    "adopted",
    "takes_effect",
    "registration_due",
    "report_due",
    "fee_due",
    "requirement_starts",
    "evaluation",
]

RELATION_TYPES = ["repeals", "amends", "replaces", "implements", "made_under"]

# The schema the model fills. Kept flat (no nested evidence objects, no nullable unions, one list for
# every kind of provision) because the API compiles it into a grammar with a size limit; the first,
# nested version was rejected as too large. "" means "the text doesn't say". normalize() turns the reply
# into the internal shape below (evidence objects, nulls, one list per kind) that validate.py and the
# frontend use.
FEE_KINDS = ["charge", "fine", "payment"]
ITEM_KINDS = ["product", "change", "obligation", "exemption", "reporting", "enforcement"]

# The Atlas category list, the same 24 values the classifier tags laws with
# (app/classification/haiku_classifier.py, material_categories). Each extracted product gets one, so a
# law's tags can be checked against the products it actually covers (the Phase 2 tag review list).
ATLAS_CATEGORIES = [
    "plastic_packaging", "paper_packaging", "glass", "metals", "electronics", "batteries", "paint", "carpet",
    "mattresses", "tires", "vehicles", "construction", "furniture", "used_oil", "pharmaceuticals",
    "solar_panels", "textiles", "organics", "biobased", "agriculture", "hazardous_materials", "water",
    "biodiversity", "other",
]

_EV = {
    "excerpt": {"type": "string", "description": "Copied character for character from the source text, original language, at most 400 characters."},
    "section": {"type": "string", "description": "The article or section with the label the source uses ('Article 6(1)', 'Sec. 17710', '3 §'), or \"\" if unnumbered."},
}


def _obj(props: dict) -> dict:
    return {"type": "object", "properties": props, "required": list(props), "additionalProperties": False}


SOURCE_CHECKS = ["this_law", "partial", "not_this_law"]

OUTPUT_SCHEMA: dict = _obj({
    # First, so the model decides it before writing facts.
    "source_check": {"type": "string", "enum": SOURCE_CHECKS},
    "official_number": {"type": "string", "description": "Official number or citation exactly as the text gives it, or \"\"."},
    "common_names": {"type": "array", "items": {"type": "string"}},
    "plain_title": {"type": "string"},
    "what_it_does": {"type": "string"},
    "affected": _obj({"text": {"type": "string"}, **_EV}),
    "items": {"type": "array", "items": _obj({
        "kind": {"type": "string", "enum": ITEM_KINDS},
        "text": {"type": "string"},
        "context": {"type": "string", "description": "For a product in scope only for a narrower purpose, that purpose (e.g. 'public procurement only'); otherwise \"\"."},
        "categories": {"type": "array", "items": {"type": "string", "enum": ATLAS_CATEGORIES},
                       "description": "For a product: its Atlas categories, one or more. For any other kind: empty."},
        **_EV,
    })},
    "dates": {"type": "array", "items": _obj({
        "type": {"type": "string", "enum": DATE_TYPES},
        "date": {"type": "string", "description": "YYYY-MM-DD, or \"\" for a relative rule."},
        "relative_rule": {"type": "string", "description": "As the text states it, or \"\"."},
        "scope": {"type": "string", "enum": ["whole_law", "some_provisions"]},
        "description": {"type": "string"},
        **_EV,
    })},
    "fees": {"type": "array", "items": _obj({
        "kind": {"type": "string", "enum": ["charge", "fine", "payment"],
                 "description": "charge: a fee, levy, tax or deposit someone must pay under the law. fine: a penalty for "
                                "breaking it. payment: money paid TO someone (grant, incentive, refund rate, reimbursement, "
                                "damages, savings owed)."},
        "item": {"type": "string"},
        "amount": {"type": "number"},
        "currency": {"type": "string"},
        "unit": {"type": "string"},
        **_EV,
    })},
    "relations": {"type": "array", "items": _obj({
        "type": {"type": "string", "enum": RELATION_TYPES},
        "target_citation": {"type": "string"},
        "note": {"type": "string"},
        **_EV,
    })},
})

_KIND_TO_FIELD = {
    "product": "products", "change": "changes", "obligation": "obligations",
    "exemption": "exemptions", "reporting": "reporting", "enforcement": "enforcement",
}


def normalize(reply: dict) -> dict:
    """The model's flat reply in the internal shape: evidence objects, None for "", one list per kind."""
    def s(v):
        v = (v or "").strip() if isinstance(v, str) else v
        return v or None

    def ev(d):
        return {"excerpt": d.get("excerpt") or "", "section": s(d.get("section"))}

    out: dict = {
        # Replies saved before the check existed count as "this_law".
        "source_check": s(reply.get("source_check")) or "this_law",
        "official_number": s(reply.get("official_number")),
        "common_names": [n for n in (reply.get("common_names") or []) if s(n)],
        "plain_title": s(reply.get("plain_title")),
        "what_it_does": s(reply.get("what_it_does")),
    }
    aff = reply.get("affected") or {}
    out["affected"] = {"text": aff["text"].strip(), "evidence": ev(aff)} if s(aff.get("text")) else None
    for f in _KIND_TO_FIELD.values():
        out[f] = []
    for it in reply.get("items") or []:
        f = _KIND_TO_FIELD.get(it.get("kind"))
        if f and s(it.get("text")):
            key = "name" if f == "products" else "text"
            item = {key: it["text"].strip(), "evidence": ev(it)}
            if f == "products":
                item["context"] = s(it.get("context"))
                item["categories"] = list(dict.fromkeys(c for c in it.get("categories") or [] if c in ATLAS_CATEGORIES))
            out[f].append(item)
    out["dates"] = [{"type": d.get("type"), "date": s(d.get("date")), "relative_rule": s(d.get("relative_rule")),
                     "scope": d.get("scope") or "whole_law", "description": s(d.get("description")) or "",
                     "evidence": ev(d)} for d in reply.get("dates") or []]
    out["fees"] = [{**({"kind": f["kind"]} if f.get("kind") in FEE_KINDS else {}), "item": f.get("item") or "", "amount": f.get("amount"), "currency": f.get("currency") or "",
                    "unit": f.get("unit") or "", "evidence": ev(f)} for f in reply.get("fees") or []]
    out["relations"] = [{"type": r.get("type"), "target_citation": r.get("target_citation") or "",
                         "note": s(r.get("note")), "evidence": ev(r)} for r in reply.get("relations") or []]
    return out


# Fields made only of free text the model writes (no evidence of their own). validate.py checks their
# numbers against the source text and their wording for advice.
GENERATED_TEXT_FIELDS = ("plain_title", "what_it_does")
EVIDENCED_LIST_FIELDS = (
    "products", "changes", "dates", "fees", "relations", "obligations", "exemptions", "reporting", "enforcement",
)

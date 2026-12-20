"""Re-check three loose tags on every in-scope row: disposal_ban, recycled_content, and the biobased material.

The 2026-12-20 step-count audit sampled every butterfly step and found these three tags the noisiest:
  * disposal_ban fires on single-use SALE bans (Bahamas, Tamil Nadu, Hungary...), which the classifier prompt
    already says are product_ban. Leak read 2 real of 30 sampled.
  * recycled_content (the instrument) lands on packaging EPR acts and EU directives that only mention recycled
    content. The recycled-content step read 6 real of 30.
  * biobased (the material) lands on bag bans that merely allow compostable bags. Feedstock read 2 real of 30.

Two steps, so what was decided is in the repo before anything is written:

    python scripts/tag_review_2026_12_20.py label --dsn ...      # one Sonnet batch -> data/corpus_fixes/<RUN>.json
    python scripts/tag_review_2026_12_20.py apply --dsn ...      # dry run: what would change
    python scripts/tag_review_2026_12_20.py apply --dsn ... --commit

`apply` changes a row only if its tags still match what the model judged (a later reclassify wins), so it is
idempotent and safe to rerun. Every change is logged to classification_changes under run_id RUN.
"""
from __future__ import annotations

import argparse
import asyncio
import json
import os
import re
import sys
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

import asyncpg

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from scripts._llm_batch import run_batch  # noqa: E402

RUN = "tag-review-2026-12-20"
OUT = ROOT / "data" / "corpus_fixes" / f"{RUN}.json"
MODEL = "claude-sonnet-5-5"
MATERIALS = ["plastic_packaging", "paper_packaging", "glass", "metals", "electronics", "batteries", "paint", "carpet",
             "mattresses", "tires", "vehicles", "construction", "furniture", "used_oil", "pharmaceuticals",
             "solar_panels", "textiles", "organics", "agriculture", "hazardous_materials", "water", "biodiversity",
             "other"]

HEAD, WIN, CAP = 5_000, 1_600, 22_000
# Rows left alone by `apply`: a strategy whose full text lists "prohibit disposal of hazardous waste ... in
# dumpsites" outside the excerpt the model saw (a full-text search over every drop found only this one).
KEEP_AS_IS = {131366}
THIN_TEXT, THIN_SUMMARY = 1_000, 40  # below both, the model judged from a title alone: absence is no evidence
# Hand review of the verdicts (2026-12-20). The model's own reason calls these a ban on making, selling, supplying
# or handing out a product, yet it left add_product_ban false (often assuming the row already had the tag).
# Mercury-battery market bans are left out on purpose: a substance limit is chemical_restriction, not product_ban.
ADD_PRODUCT_BAN = {113142, 128192, 128204, 128232, 129529, 129530, 129589, 129878, 129880, 130417, 130475, 131313,
                   131322, 131964, 131965}
# Biobased procurement preferences (2018 Farm Bill s. 9002, USDA BioPreferred): public procurement is an incentive.
ADD_INCENTIVES = {111563, 111568}
ANCHOR = {
    "disposal_ban": r"landfill|incinerat|dispos|dump|décharge|enfouiss|deponi|vertedero|aterro|discarica|składow|"
                    r"skládk|deponer|kaatopaik|填埋|焚烧|埋立|焼却|매립|захорон|полигон",
    "recycled_content": r"recycled[ -]content|recycled material|post-?consumer|secondary (raw )?material|rezyklat|"
                        r"contenu recycl|matière recycl|material reciclad|contenido reciclad|riciclat|"
                        r"recyclaat|z recyklingu|再生材|再生原料|再生塑料|再生プラスチック",
    "biobased": r"bio-?based|biopolymer|bioplastic|compost|biodegrad|biosourc|biobasiert|kompostier|"
                r"biodégrad|biodegradabl|compostabl|biodegradow|生物降解|可堆肥|生分解|バイオマス",
}

SYSTEM = """You check whether three classification tags fit one circular-economy measure (any language). \
Judge only from the text given. Answer in English.

disposal_ban (only if the row carries it): "keep" when the measure itself PROHIBITS or restricts sending \
specified materials or products to landfill, incineration or other disposal ("may not be disposed of in a \
landfill", a landfill ban on e-waste, yard waste, food waste, tyres, C&D waste). "drop" otherwise. A ban or \
restriction on MAKING, SELLING, SUPPLYING, IMPORTING or HANDING OUT a product (single-use plastics, bags, foam, \
straws) is not a disposal ban: drop it, and set add_product_ban true. An anti-littering or dumping-fine rule, \
a general waste hierarchy, or a target alone is not a disposal ban.

add_product_ban: true only when the measure bans or restricts making, selling, supplying, importing or \
handing out a product or packaging AND the row does not already carry product_ban. A charge or levy alone is \
not a ban. Otherwise false.

recycled_content (only if the row carries it): "keep" when the measure itself requires a minimum share of \
recycled material in new products or packaging, or sets a binding recycled-content standard, or gives a \
procurement preference or fee reduction specifically for recycled content. "drop" when recycled content is \
only mentioned, encouraged, planned, or appears as one criterion of a general goal, and when the measure is \
about recycling (collection, sorting, recycling targets) rather than what new products must contain.

biobased (only if the row carries it): "keep" when the measure sets a rule about bio-based, compostable or \
biodegradable materials themselves: a standard, certification or labeling rule for them, a requirement to \
use them, or support for producing them. "drop" when such materials are only mentioned, exempted or allowed \
as an alternative to a banned item (a bag ban that permits compostable bags), or when "organic" refers to \
food or organic waste rather than a bio-based material. If you drop it, set replace_material to the material \
the measure is about from the list, or "none" if another tag on the row already covers it.

Use "not_tagged" for any tag the row does not carry. reason: one short sentence naming the decisive clause."""

SCHEMA = {
    "type": "object",
    "properties": {
        "disposal_ban": {"type": "string", "enum": ["keep", "drop", "not_tagged"]},
        "add_product_ban": {"type": "boolean"},
        "recycled_content": {"type": "string", "enum": ["keep", "drop", "not_tagged"]},
        "biobased": {"type": "string", "enum": ["keep", "drop", "not_tagged"]},
        "replace_material": {"type": "string", "enum": MATERIALS + ["none"]},
        "reason": {"type": "string"},
    },
    "required": ["disposal_ban", "add_product_ban", "recycled_content", "biobased", "replace_material", "reason"],
    "additionalProperties": False,
}

CANDIDATES = """
SELECT b.id, b.region, b.state, b.status, b.bill_number, b.title, b.ai_summary, b.instrument_type,
       b.instrument_types, b.material_categories, bt.text AS full_text
FROM bills b LEFT JOIN bill_texts bt ON bt.bill_id = b.id
WHERE b.ce_relevant AND (b.instrument_types @> '["disposal_ban"]' OR b.instrument_types @> '["recycled_content"]'
                         OR b.material_categories @> '["biobased"]')
ORDER BY b.id
"""


def _list(v) -> list:
    if isinstance(v, str):
        v = json.loads(v)
    return list(v or [])


def tags_of(r) -> list[str]:
    insts, mats = _list(r["instrument_types"]), _list(r["material_categories"])
    return [t for t in ("disposal_ban", "recycled_content") if t in insts] + (["biobased"] if "biobased" in mats else [])


def window(text: str, tags: list[str]) -> str:
    if len(text) <= CAP:
        return text
    rx = re.compile("|".join(ANCHOR[t] for t in tags), re.IGNORECASE)
    spans, pos, budget = [], HEAD, CAP - HEAD
    for m in rx.finditer(text, HEAD):
        if m.start() < pos:
            continue
        start = max(pos, m.start() - WIN // 3)
        spans.append(text[start:start + WIN])
        pos, budget = start + WIN, budget - WIN
        if budget < WIN:
            break
    return "\n[...]\n".join([text[:HEAD], *spans])


def message(r) -> str:
    insts = _list(r["instrument_types"])
    return (f"Jurisdiction: {r['region']} {r['state'] or ''}\nMeasure: {r['bill_number'] or ''} {(r['title'] or '').strip()}\n"
            f"Tags on this row: instruments {insts}; materials {_list(r['material_categories'])}\n"
            f"Tags to check: {tags_of(r)}\n\nSummary: {r['ai_summary'] or '(none)'}\n\n"
            f"Text:\n{window(r['full_text'] or '', tags_of(r)) or '(no stored text: judge from the title and summary)'}")


async def connect(dsn):
    return await asyncpg.connect(dsn, password=os.environ.get("PW") or os.environ.get("PGPASSWORD"), ssl=False)


async def label(a):
    conn = await connect(a.dsn)
    rows = await conn.fetch(CANDIDATES)
    await conn.close()
    if a.ids:
        want = {int(x) for x in a.ids.split(",")}
        rows = [r for r in rows if r["id"] in want]
    print(f"{len(rows)} rows: {Counter(t for r in rows for t in tags_of(r))}")
    if a.dry:
        print(message(rows[0])[:3000])
        return
    res = run_batch({str(r["id"]): message(r) for r in rows}, system=SYSTEM, schema=SCHEMA, model=MODEL,
                    effort="low", max_tokens=1500)
    prior = {d["id"]: d for d in json.loads(OUT.read_text(encoding="utf-8"))} if OUT.exists() else {}
    for r in rows:
        v = res.get(str(r["id"]))
        if v is None:
            continue
        prior[r["id"]] = {"id": r["id"], "state": r["state"], "status": r["status"], "title": (r["title"] or "")[:160],
                          "instrument_types": _list(r["instrument_types"]),
                          "material_categories": _list(r["material_categories"]), "verdict": v}
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(sorted(prior.values(), key=lambda d: d["id"]), indent=1, ensure_ascii=False) + "\n",
                   encoding="utf-8")
    missing = [r["id"] for r in rows if res.get(str(r["id"])) is None]
    print(f"wrote {OUT.relative_to(ROOT)} ({len(prior)} rows)" + (f"; no answer for {missing}" if missing else ""))


def proposal(d) -> tuple[list, list] | None:
    v, insts, mats = d["verdict"], list(d["instrument_types"]), list(d["material_categories"])
    new_i, new_m = list(insts), list(mats)
    if v["disposal_ban"] == "drop" and "disposal_ban" in new_i:
        new_i.remove("disposal_ban")
    if (v["add_product_ban"] or d["id"] in ADD_PRODUCT_BAN) and "product_ban" not in new_i:
        new_i.append("product_ban")
    if d["id"] in ADD_INCENTIVES and "incentives" not in new_i:
        new_i.append("incentives")
    if v["recycled_content"] == "drop" and "recycled_content" in new_i:
        new_i.remove("recycled_content")
    if v["biobased"] == "drop" and "biobased" in new_m:
        new_m.remove("biobased")
        rep = v["replace_material"]
        if rep != "none" and rep not in new_m:
            new_m.append(rep)
    new_i = new_i or ["other"]
    new_m = new_m or ["other"]
    return (new_i, new_m) if (new_i, new_m) != (insts, mats) else None


async def apply(a):
    decided = json.loads(OUT.read_text(encoding="utf-8"))
    conn = await connect(a.dsn)
    cur = {r["id"]: r for r in await conn.fetch(
        "SELECT b.id, b.ce_relevant, b.instrument_type, b.instrument_types, b.material_categories, "
        "coalesce(t.char_len, 0) AS text_len, length(coalesce(b.ai_summary, '')) AS summary_len "
        "FROM bills b LEFT JOIN bill_texts t ON t.bill_id = b.id WHERE b.id = ANY($1)",
        [d["id"] for d in decided])}
    todo, stale, held, n = [], 0, [], Counter()
    for d in decided:
        r = cur.get(d["id"])
        if r and (d["id"] in KEEP_AS_IS or (r["text_len"] < THIN_TEXT and r["summary_len"] < THIN_SUMMARY)):
            held.append(d["id"])
            continue
        if not r or _list(r["instrument_types"]) != d["instrument_types"] or _list(r["material_categories"]) != d["material_categories"]:
            stale += 1
            continue
        p = proposal(d)
        if not p:
            continue
        new_i, new_m = p
        primary = r["instrument_type"] if r["instrument_type"] in new_i else new_i[0]
        todo.append((d, r, new_i, new_m, primary))
        for t in set(d["instrument_types"]) - set(new_i):
            n[f"-{t}"] += 1
        for t in set(new_i) - set(d["instrument_types"]):
            n[f"+{t}"] += 1
        for t in set(d["material_categories"]) - set(new_m):
            n[f"-material:{t}"] += 1
        for t in set(new_m) - set(d["material_categories"]):
            n[f"+material:{t}"] += 1
    for d, r, new_i, new_m, primary in todo[: a.show]:
        print(f"  {d['id']:>7} {d['state']:<7} {d['title'][:60]:<60} {d['instrument_types']}->{new_i} "
              f"{d['material_categories']}->{new_m}\n           {d['verdict']['reason'][:150]}")
    print(f"\n{len(decided)} judged, {len(todo)} to change, {stale} skipped (tags changed since judged), "
          f"{len(held)} held (no text to judge from, or KEEP_AS_IS): {held}\n{dict(n)}")
    if not a.commit or not todo:
        print("(dry run — add --commit to write)" if todo else "Nothing to change.")
        await conn.close()
        return
    now = datetime.now(timezone.utc)
    async with conn.transaction():
        for d, r, new_i, new_m, primary in todo:
            old = {"instrument_type": r["instrument_type"], "instrument_types": d["instrument_types"],
                   "material_categories": d["material_categories"]}
            new = {"instrument_type": primary, "instrument_types": new_i, "material_categories": new_m,
                   "reason": d["verdict"]["reason"], "model": MODEL}
            await conn.execute("UPDATE bills SET instrument_type=$1, instrument_types=$2::jsonb, "
                               "material_categories=$3::jsonb, updated_at=now() WHERE id=$4",
                               primary, json.dumps(new_i), json.dumps(new_m), d["id"])
            await conn.execute("INSERT INTO classification_changes (bill_id, run_id, old_value, new_value, created_at) "
                               "VALUES ($1, $2, $3::jsonb, $4::jsonb, $5)", d["id"], RUN, json.dumps(old),
                               json.dumps(new), now)
    await conn.close()
    print(f"UPDATED {len(todo)} rows. Audit run_id={RUN}.")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("cmd", choices=["label", "apply"])
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--ids", help="label: only these ids (comma-separated), merged into the existing file")
    ap.add_argument("--dry", action="store_true", help="label: print the row count and one message, submit nothing")
    ap.add_argument("--commit", action="store_true", help="apply: write")
    ap.add_argument("--show", type=int, default=40, help="apply: rows to print")
    a = ap.parse_args()
    asyncio.run(label(a) if a.cmd == "label" else apply(a))


if __name__ == "__main__":
    main()

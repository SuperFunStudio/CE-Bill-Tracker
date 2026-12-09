"""Rewrite compliance deadline descriptions as plain action phrases, and record who each one binds.

Copy revision (2026-12-08, section 6): deadline titles read "{Place}: {action}" (app/deadline_titles.py
builds the title at read time from region + description). Stored descriptions were written by several
extractor generations: long, code-first ("wsi/2025/716 takes effect"), or legalese. This rewrites ONLY
the wording and who-it-binds; it never re-extracts the law, so dates, types, hand corrections and every
other field stay as they are (a full reextract_deadlines_targeted.py run would rebuild compliance_details).

  # 1. propose: one Message Batch, writes tmp/deadline_proposals.json, nothing to the DB
  python scripts/rewrite_deadline_descriptions.py --dsn postgresql://...
  # 2. read the file, then apply / revert
  python scripts/rewrite_deadline_descriptions.py --dsn ... --apply tmp/deadline_proposals.json
  python scripts/rewrite_deadline_descriptions.py --dsn ... --revert tmp/deadline_proposals.json

Applying, per row whose description still equals the proposal's `old`:
  - compliance_deadlines.description = the new action phrase;
  - the matching compliance_details.deadlines[] entry (same bill, date, old description) gets the same
    description and `binds` (the read-time tagger's first choice);
  - when there is no matching entry and who_affected is empty, who_affected gets "Producers" or
    "Government agency" so the tagger reads it.
"""
import argparse
import asyncio
import json
import sys
from pathlib import Path

import asyncpg

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(REPO))

from _llm_batch import run_batch  # noqa: E402
from app.deadline_titles import place_name, short_law_name  # noqa: E402

DEFAULT_OUT = REPO / "tmp" / "deadline_proposals.json"
MODEL = "claude-sonnet-5-5"

SYSTEM = """\
You rewrite compliance deadlines for Atlas Circular, a reference site on circular-economy law \
(extended producer responsibility, deposit return, bans, recycled content, labeling). The site shows each \
deadline as "{Place}: {description}" next to its date, so you write only the description.

Rules for the description:
- The action that happens or is due on the date, in plain US English, at most 15 words. Examples: \
"ban on supplying single-use plastic wet wipes takes effect"; "last day to use waste codes GC010 and \
GC020 for e-waste shipments within the EU"; "producers must register with the state agency"; \
"Commission review of the WEEE Directive due".
- Start lowercase unless it starts with a proper noun or acronym. No final period.
- Never start with the place name, and never use a statutory code or bill number (e.g. "wsi/2025/716", \
"SB-54", "JORFTEXT…") as the subject. Use the law's common name if the law itself is the subject \
("the Packaging Act takes effect").
- Keep the kind of event exactly. An end date, expiry, sunset or "last day" stays an end ("…ends", \
"last day to…", "…expires"); a start stays a start ("…takes effect", "…begins"); a deadline to act stays \
"must…" or "…due". Never turn an end date into a due date or the reverse.
- Keep the facts in the input: who, what, thresholds and qualifiers that change who is covered \
("for chains with 20 or more locations"). Don't repeat the date. Don't invent anything.
- Hard limit of 15 words: drop secondary detail (lists of percentages, reference years, adoption dates) \
rather than go over. US spelling (tire, program, labeling).
- No legalese ("shall", "pursuant to", "hereinafter"), and never the word "escape".

Also say who the deadline binds: "producers" when businesses (producers, retailers, importers, \
operators, restaurants) must act or are newly covered; "government" when an agency, ministry, \
Commission, legislature or member state must act (rules, reviews, reports, plans, transposition)."""

SCHEMA = {
    "type": "object",
    "properties": {
        "description": {"type": "string"},
        "binds": {"type": "string", "enum": ["producers", "government"]},
    },
    "required": ["description", "binds"],
    "additionalProperties": False,
}


def _norm(s):
    return " ".join((s or "").lower().split())


async def propose(conn, out, limit, ids, model):
    where = "where d.bill_id is not null" + (" and d.id = any($1::int[])" if ids else "")
    rows = await conn.fetch(
        f"""select d.id, d.bill_id, d.region, d.state, d.deadline_type, d.deadline_date, d.description, d.who_affected,
                   b.title bill_title, b.bill_number
            from compliance_deadlines d join bills b on b.id = d.bill_id {where} order by d.id
            {'limit ' + str(limit) if limit else ''}""", *([ids] if ids else []))
    items, meta = {}, {}
    for r in rows:
        place = place_name(r["region"], r["state"], r["bill_title"])
        law = short_law_name(r["bill_title"], r["bill_number"])
        items[f"d{r['id']}"] = (f"Place: {place}\nLaw: {law}\nDeadline type: {r['deadline_type']}\n"
                                f"Who is affected (if stated): {r['who_affected'] or '-'}\n"
                                f"Current description: {r['description'] or '-'}")
        meta[f"d{r['id']}"] = {"id": r["id"], "bill_id": r["bill_id"], "date": r["deadline_date"].isoformat(),
                               "old": r["description"], "who_affected": r["who_affected"], "place": place}
    print(f"{len(items)} deadline rows -> batch ({model})")
    res = run_batch(items, system=SYSTEM, schema=SCHEMA, model=model, max_tokens=400)
    props, failed = [], 0
    for k, m in meta.items():
        r = res.get(k)
        if not r or not (r.get("description") or "").strip():
            failed += 1
            continue
        new = r["description"].strip().rstrip(".")
        props.append({**m, "new": new, "binds": r["binds"]})
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(props, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"wrote {len(props)} proposals ({failed} failed) to {out}")
    for p in props[:12]:
        print(f"  {p['place']}: {p['new']}  [{p['binds']}]   <- {(p['old'] or '')[:70]}")


async def apply(conn, path, revert=False):
    props = json.loads(Path(path).read_text(encoding="utf-8"))
    done = skipped = cd_hits = who_set = 0
    by_bill = {}
    for p in props:
        by_bill.setdefault(p["bill_id"], []).append(p)
    for bill_id, ps in by_bill.items():
        async with conn.transaction():
            cd = json.loads(await conn.fetchval("select compliance_details::text from bills where id=$1", bill_id) or "{}")
            items = cd.get("deadlines") if isinstance(cd.get("deadlines"), list) else []
            changed_cd = False
            for p in ps:
                src, dst = (p["new"], p["old"]) if revert else (p["old"], p["new"])
                cur = await conn.fetchval("select description from compliance_deadlines where id=$1", p["id"])
                if cur != src:
                    skipped += 1
                    continue
                await conn.execute("update compliance_deadlines set description=$1 where id=$2", dst, p["id"])
                done += 1
                hit = False
                for it in items:
                    if isinstance(it, dict) and str(it.get("date") or "")[:10] == p["date"] and _norm(it.get("description")) == _norm(src):
                        it["description"] = dst
                        if revert:
                            it.pop("binds", None)
                        else:
                            it["binds"] = p["binds"]
                        hit = changed_cd = True
                if hit:
                    cd_hits += 1
                elif not revert and not p.get("who_affected"):
                    await conn.execute("update compliance_deadlines set who_affected=$1 where id=$2 and who_affected is null",
                                       "Government agency" if p["binds"] == "government" else "Producers", p["id"])
                    who_set += 1
                elif revert and not p.get("who_affected"):
                    await conn.execute("update compliance_deadlines set who_affected=null where id=$1 and "
                                       "who_affected in ('Producers','Government agency')", p["id"])
            if changed_cd:
                await conn.execute("update bills set compliance_details=$1::jsonb where id=$2",
                                   json.dumps(cd, ensure_ascii=False), bill_id)
    print(f"{'reverted' if revert else 'applied'} {done} rows; skipped {skipped} (changed since the proposal); "
          f"matched {cd_hits} compliance_details entries; who_affected set on {who_set}")


async def main(a):
    conn = await asyncpg.connect(a.dsn, ssl=False)
    try:
        if a.apply:
            await apply(conn, a.apply)
        elif a.revert:
            await apply(conn, a.revert, revert=True)
        else:
            ids = [int(x) for x in a.ids.split(",")] if a.ids else None
            await propose(conn, Path(a.out), a.limit, ids, a.model)
    finally:
        await conn.close()


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--out", default=str(DEFAULT_OUT))
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--ids", default=None)
    ap.add_argument("--model", default=MODEL)
    ap.add_argument("--apply", metavar="FILE")
    ap.add_argument("--revert", metavar="FILE")
    asyncio.run(main(ap.parse_args()))

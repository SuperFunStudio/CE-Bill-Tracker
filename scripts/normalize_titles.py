"""Give every tracked measure an English title that says what it is.

Three kinds of title read as noise on the site (docs/copy-principles.md, "Bill modals"):

  BR designation   Câmara bills titled only "PL 3668/2021" (the adapter stored siglaTipo/numero/ano).
                   The official summary (ementa) is fetched from the Câmara API and becomes the native
                   title; the English title is written from it. The adapter now stores the ementa.
  native-only      CJK / non-English official titles with no English rendering. The original moves to
                   title_native (+ title_native_lang); title becomes a faithful English translation.
  annotated        curated titles carrying editorial notes ("Packaging Act (VerpackG — EPR for
                   packaging)", "... (EPR)"). The note is removed; the official name stays.

Every non-US ce_relevant row (plus US rows with file-path titles) goes to the model, which returns
"keep" for a title that is already a clean English official name. EU recital-sentence titles are fixed
from CELLAR by scripts/repair_law_titles.py instead (authoritative source, no model).

    venv/Scripts/python.exe scripts/normalize_titles.py --dsn "...:5462/signalscout"          # propose
    venv/Scripts/python.exe scripts/normalize_titles.py --dsn "..." --apply tmp/title_proposals.json
    venv/Scripts/python.exe scripts/normalize_titles.py --dsn "..." --revert tmp/title_proposals.json

--apply writes only rows whose title still equals the proposal's `old`, and rewrites the matching seed
labels in app/ingestion/foreign.py and data/seed/*.json so a re-ingest doesn't bring the old annotated
title back. Changed titles change bill-page slugs; the 404 page forwards old /bill/<id>/ URLs.
"""
from __future__ import annotations

import argparse
import asyncio
import json
import re
import sys
from pathlib import Path

import asyncpg
import httpx

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _llm_batch import MODEL, run_batch  # noqa: E402

REPO = Path(__file__).resolve().parent.parent
DEFAULT_OUT = REPO / "tmp" / "title_proposals.json"
CAMARA = "https://dadosabertos.camara.leg.br/api/v2/proposicoes/{id}"
SENADO = "https://legis.senado.leg.br/dadosabertos/processo/{id}"
UA = {"User-Agent": "Mozilla/5.0 (compatible; AtlasCircular/1.0; +https://atlascircular.com)",
      "Accept": "application/json"}
BR_DESIGNATION = re.compile(r"^\s*(PL|PLP|PLS|PEC|MPV|PDL)\s*\d+/\d{4}\s*$", re.I)
PATHY = re.compile(r"\.(html?|pdf|aspx?|php)\b|\b[A-Z]{2,}\d{4}-\d{4}/", re.I)
SEED_FILES = [REPO / "app" / "ingestion" / "foreign.py", *sorted((REPO / "data" / "seed").glob("*.json"))]

SYSTEM = """\
You edit the titles of laws and bills listed on Atlas Circular, an English-language reference site that \
tracks circular-economy law worldwide. A title is a name, not a sentence and not commentary.

For each measure return one verdict and the resulting English title:
- "keep": the current title is already an English official name (or a faithful English rendering of \
one) with no editorial notes. Return it exactly.
- "translate": the current title is not in English. Return a faithful English translation of the \
official title. Keep official numbering ("Decree No. 110/2026/ND-CP"). Do not add commentary.
- "clean": the title is in English but carries editorial notes added by an editor, such as \
"(EPR)", "(EPR for plastic packaging)", "— framework", "— EPR legal basis", "superseded for EPR by ...", \
or a list of covered streams after a dash. Remove the notes. Keep the official name and, when present, \
the native short name or abbreviation in parentheses ("Packaging Act (VerpackG)"). If removing the notes \
would leave only a number ("Decree 12/2020"), keep a short neutral subject instead ("Decree 12/2020 on \
packaging collection and recovery targets").
- "describe": the title identifies nothing (only a bill designation, a file path, an id). Write a \
concise English title of at most 14 words naming what the measure does, as a noun phrase \
("Plastic wrap ban on printed publications"), from the official summary or text provided. Do not \
include the bill number.

Never invent facts that are not in the input. Use US spelling for your own words; keep official names \
as written (a UK act keeps "Packaging"). native_language is the ISO 639-1 code of the original-language \
title when the verdict is "translate" or when an official summary in another language was provided; \
otherwise "en"."""

SCHEMA = {
    "type": "object",
    "properties": {
        "verdict": {"type": "string", "enum": ["keep", "translate", "clean", "describe"]},
        "title": {"type": "string"},
        "native_language": {"type": "string"},
    },
    "required": ["verdict", "title", "native_language"],
    "additionalProperties": False,
}

SELECT = """
  SELECT b.id, b.region, b.state, b.bill_number, b.foreign_id, b.status, b.title, b.title_native,
         b.title_native_lang, left(bt.text, 900) AS text
  FROM bills b LEFT JOIN bill_texts bt ON bt.bill_id = b.id
  WHERE b.ce_relevant AND (b.region <> 'US' OR b.title ~* '\\.(html?|pdf|aspx?|php)\\M') {extra}
  ORDER BY b.id
"""


async def fetch_ementas(rows) -> dict[int, str]:
    """Official ementa per designation-titled BR row, from the Câmara or Senado API (bill_number is
    the source's own id: Câmara proposição id / Senado processo id)."""
    out: dict[int, str] = {}
    targets = [r for r in rows if r["region"] == "BR" and BR_DESIGNATION.match(r["title"] or "")
               and (r["foreign_id"] or "").startswith(("BR:camara:", "BR:senado:"))]
    async with httpx.AsyncClient(timeout=30, headers=UA) as client:
        for r in targets:
            senado = r["foreign_id"].startswith("BR:senado:")
            try:
                resp = await client.get((SENADO if senado else CAMARA).format(id=r["bill_number"]))
                resp.raise_for_status()
                body = resp.json() or {}
                ementa = (((body.get("conteudo") or {}) if senado else (body.get("dados") or {}))
                          .get("ementa") or "").strip()
            except (httpx.HTTPError, ValueError) as e:
                print(f"   ! {r['id']} {r['bill_number']}: ementa fetch failed ({type(e).__name__})")
                continue
            if ementa:
                out[r["id"]] = re.sub(r"\s+", " ", ementa)
            await asyncio.sleep(0.3)  # public API; be polite
    print(f"fetched {len(out)}/{len(targets)} Brazilian ementas")
    return out


def user_message(r, ementa: str | None) -> str:
    parts = [f"Jurisdiction: {r['region']}/{r['state']}", f"Bill number: {r['bill_number'] or ''}",
             f"Current title: {r['title'] or ''}"]
    if r["title_native"] and r["title_native"] != r["title"]:
        parts.append(f"Native title: {r['title_native']}")
    if ementa:
        parts.append(f"Official summary (ementa, Portuguese): {ementa}")
    if r["text"]:
        parts.append(f"Start of the text:\n{r['text']}")
    return "\n".join(parts)


async def propose(conn, args) -> None:
    extra, params = "", []
    if args.ids:
        extra, params = "AND b.id = ANY($1::int[])", [[int(x) for x in args.ids.split(",")]]
    rows = await conn.fetch(SELECT.format(extra=extra), *params)
    if args.limit:
        rows = rows[: args.limit]
    print(f"{len(rows)} titles to review")
    ementas = await fetch_ementas(rows)
    by_cid = {f"b{r['id']}": r for r in rows}
    results = run_batch({cid: user_message(r, ementas.get(r["id"])) for cid, r in by_cid.items()},
                        system=SYSTEM, schema=SCHEMA, model=args.model)
    proposals, failed = [], []
    for cid, r in by_cid.items():
        res = results.get(cid)
        if res is None:
            failed.append(r["id"])
            continue
        new = re.sub(r"\s+", " ", res["title"]).strip()
        verdict = res["verdict"] if new != (r["title"] or "").strip() else "keep"
        native, lang = r["title_native"], r["title_native_lang"]
        if r["id"] in ementas:
            native, lang = ementas[r["id"]], "pt"
        elif verdict == "translate" and not native:
            native, lang = r["title"], (res["native_language"] or None)
        proposals.append({
            "id": r["id"], "region": r["region"], "bill_number": r["bill_number"], "verdict": verdict,
            "old": r["title"], "new": new,
            "old_native": r["title_native"], "new_native": native,
            "old_native_lang": r["title_native_lang"], "new_native_lang": lang,
        })
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps({"model": args.model, "failed_ids": failed, "proposals": proposals},
                              indent=2, ensure_ascii=False), encoding="utf-8")
    counts: dict[str, int] = {}
    for p in proposals:
        counts[p["verdict"]] = counts.get(p["verdict"], 0) + 1
    print(f"wrote {out}: {counts}; failed {len(failed)} {failed[:20]}")


def rewrite_seed_labels(pairs: list[tuple[str, str]]) -> int:
    """Replace an old curated label with its cleaned title wherever it appears verbatim in seeds."""
    changed = 0
    for f in SEED_FILES:
        s = f.read_text(encoding="utf-8")
        orig = s
        for old, new in pairs:
            if f.suffix == ".json":
                s = s.replace(json.dumps(old, ensure_ascii=False), json.dumps(new, ensure_ascii=False))
            else:
                for q in ('"', "'"):
                    if q not in new:
                        s = s.replace(f"{q}{old}{q}", f"{q}{new}{q}")
        if s != orig:
            f.write_text(s, encoding="utf-8", newline="\n")
            changed += 1
            print(f"   seed labels updated in {f.relative_to(REPO)}")
    return changed


async def apply(conn, path: str, revert: bool) -> None:
    data = json.loads(Path(path).read_text(encoding="utf-8"))
    todo = [p for p in data["proposals"] if p["verdict"] != "keep"]
    done = skipped = 0
    async with conn.transaction():
        for p in todo:
            if revert:
                frm, to, native, lang = p["new"], p["old"], p["old_native"], p["old_native_lang"]
            else:
                frm, to, native, lang = p["old"], p["new"], p["new_native"], p["new_native_lang"]
            status = await conn.execute(
                "UPDATE bills SET title = $1, title_native = $2, title_native_lang = $3 "
                "WHERE id = $4 AND title IS NOT DISTINCT FROM $5", to, native, lang, p["id"], frm)
            if status.endswith(" 1"):
                done += 1
            else:
                skipped += 1
    print(f"{'reverted' if revert else 'applied'} {done}; skipped {skipped} (changed since the proposal)")
    if not revert:
        # Seed labels only change when one old label maps to one new title. A label shared by several
        # rows (the FR "Code de l'environnement — ... provision" seeds) can't take one row's new title;
        # those rows are listed so their seeds can be split by hand.
        # Only curated English labels: a native title or a BR designation can be a discovery key in the
        # adapters (KR/CN title search), and rewriting it would break the lookup.
        targets: dict[str, set[str]] = {}
        for p in todo:
            if p["verdict"] == "clean" or (p["verdict"] == "describe" and not BR_DESIGNATION.match(p["old"])):
                targets.setdefault(p["old"], set()).add(p["new"])
        pairs = [(old, next(iter(news))) for old, news in targets.items() if len(news) == 1]
        shared = {old: len(news) for old, news in targets.items() if len(news) > 1}
        rewrite_seed_labels(pairs)
        if shared:
            print(f"   {len(shared)} shared seed labels left unchanged (rows revert on a re-ingest "
                  f"until split): {list(shared)[:5]}")


async def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dsn", default=None)
    ap.add_argument("--out", default=str(DEFAULT_OUT))
    ap.add_argument("--ids", default=None)
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--model", default=MODEL)
    ap.add_argument("--apply", metavar="FILE", default=None)
    ap.add_argument("--revert", metavar="FILE", default=None)
    args = ap.parse_args()
    import os
    dsn = args.dsn or os.environ.get("TARGET_DSN")  # TARGET_DSN keeps the password off the command line
    if not dsn:
        from app.config import settings
        dsn = settings.database_url
    conn = await asyncpg.connect(dsn, ssl=False)
    try:
        if args.apply or args.revert:
            await apply(conn, args.apply or args.revert, revert=bool(args.revert))
        else:
            await propose(conn, args)
    finally:
        await conn.close()


if __name__ == "__main__":
    asyncio.run(main())

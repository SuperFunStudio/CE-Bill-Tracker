"""Re-run the classifier on ban-type laws under the 2026-12-16 scope rule: sale / single-use bans
("product_ban") and disposal bans count in scope on the tag alone.

    venv/Scripts/python scripts/reclassify_bans.py --dsn postgresql://...            # dry run
    venv/Scripts/python scripts/reclassify_bans.py --dsn postgresql://... --apply    # write

Candidates: rows whose title, description or summary names a bag, single-use, foam, straw, foodware or
similar ban, in the main corpus languages. Rows deliberately taken out of scope are skipped: merged
duplicates and rows carrying a scope ruling in compliance_details._corrections.

The script only ever moves rows INTO scope or adds tags. A row the new run would drop is reported, not
changed. On --apply it sets, per row: ce_relevant (out -> in only), instrument_type(s) (product_ban /
disposal_ban added, primary taken from the new run), material_categories (union), confidence_score,
needs_review when only the keyword net kept it. Before-state goes to tmp/reclassify_bans_backup_<stamp>.json
and the full report to tmp/reclassify_bans_<stamp>.md.
"""
import argparse, asyncio, datetime, json, os, re, sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

import asyncpg  # noqa: E402

from app.classification.haiku_classifier import (  # noqa: E402
    TRACKED_INSTRUMENTS, HaikuClassifier, drop_ban_tag_for_charge_only)
from app.classification.keywords import KeywordFilter  # noqa: E402
from app.classification.materials import normalize_materials  # noqa: E402

BAN_TERMS = (
    r"single[- ]use|carry[- ]?out bag|carrier bag|checkout bag|shopping bag|plastic bag|bag ban|bag charge|"
    r"polystyrene|styrofoam|foam (food|container|cup)|plastic straw|disposable (cup|cutlery|tableware|plate)|"
    r"foodware|food service ware|take[- ]?out container|microbead|"
    r"sacola|sacos? plástic|bolsas? (plástic|de plástico)|un solo uso|uso único|kantong plastik|sekali pakai|"
    r"sacs? (en )?plastique|usage unique|einweg|monouso|wegwerp|túi ni[- ]?lông|nhựa sử dụng một lần|"
    r"一次性|塑料袋|レジ袋|ワンウェイ|일회용"
)
def _jlist(v):
    """A jsonb list column, which may come back as text, JSON null or None."""
    v = json.loads(v) if isinstance(v, str) else v
    return v if isinstance(v, list) else []


LOCK_NOTE = re.compile(r"duplicate of|out of scope so the law counts once|founder|scope ruling", re.I)
CONCURRENCY = 8


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dsn", default=os.environ.get("RECLASS_DSN"))
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--limit", type=int)
    a = ap.parse_args()
    conn = await asyncpg.connect((a.dsn or "").replace("postgresql+asyncpg://", "postgresql://"), ssl=False)
    try:
        if not a.apply:
            await conn.execute("set default_transaction_read_only = on")
        rows = await conn.fetch(
            """select b.id, b.region, b.state, b.bill_number, b.status, b.title, b.description, b.ai_summary,
                      b.ce_relevant, b.instrument_type, b.instrument_types, b.material_categories,
                      b.confidence_score, b.needs_review, b.compliance_details, t.text
                 from bills b left join bill_texts t on t.bill_id = b.id
                where b.title ~* $1 or coalesce(b.description,'') ~* $1 or coalesce(b.ai_summary,'') ~* $1
                order by b.id""", BAN_TERMS)
        locked, cands = [], []
        for r in rows:
            cd = r["compliance_details"]
            cd = json.loads(cd) if isinstance(cd, str) else (cd or {})
            notes = " ".join(str(n.get("note", "")) for n in (cd.get("_corrections") or []) if isinstance(n, dict))
            (locked if (not r["ce_relevant"] and LOCK_NOTE.search(notes)) else cands).append(r)
        if a.limit:
            cands = cands[: a.limit]
        print(f"{len(rows)} ban-type rows; {len(locked)} locked out (duplicates / scope rulings); classifying {len(cands)}")

        haiku, kf, sem = HaikuClassifier(), KeywordFilter(), asyncio.Semaphore(CONCURRENCY)
        # Verdicts are cached, so --apply after a reviewed dry run writes exactly what was reviewed.
        cache_path = ROOT / "tmp" / "reclassify_bans_cache.json"
        cache = json.loads(cache_path.read_text(encoding="utf-8")) if cache_path.exists() else {}

        async def run(r):
            hit = cache.get(str(r["id"]))
            if hit:
                res = SimpleNamespace(**{**hit, "instrument_types": drop_ban_tag_for_charge_only(
                    hit["instrument_types"], r["title"] or "", hit.get("reasoning", ""))})
            else:
                async with sem:
                    out = await haiku.classify(
                        state=r["state"] or "", region=r["region"] or "US", bill_number=r["bill_number"] or "",
                        status=r["status"] or "", title=r["title"] or "", description=r["description"] or "",
                        text_excerpt=r["text"] or "")
                if out.reasoning == "parse_error":
                    res = out
                else:
                    cache[str(r["id"])] = {"is_ce_relevant": bool(out.is_ce_relevant), "confidence": out.confidence,
                                           "instrument_types": out.instrument_types,
                                           "material_categories": out.material_categories, "reasoning": out.reasoning}
                    res = SimpleNamespace(**cache[str(r["id"])])
            gate = res.confidence >= 0.4 and (res.is_ce_relevant or any(i in TRACKED_INSTRUMENTS for i in res.instrument_types))
            rescued = not gate and kf.strong_signal(r["title"] or "", r["description"] or "", r["text"] or "")
            return r, res, gate or rescued, rescued

        results = await asyncio.gather(*(run(r) for r in cands))
        cache_path.parent.mkdir(exist_ok=True)
        cache_path.write_text(json.dumps(cache), encoding="utf-8")

        flips_in, would_drop, retags, same, held = [], [], [], [], []
        for r, res, in_scope, rescued in results:
            old_tags = _jlist(r["instrument_types"])
            new_bans = [i for i in res.instrument_types if i in ("product_ban", "disposal_ban") and i not in old_tags]
            if in_scope and not r["ce_relevant"]:
                # Held for a person, not applied: a flip only the keyword net made (descriptions that
                # mention single-use plastic in passing: budget trailer bills, study orders), and a flip
                # whose ban tag rides on a chemical restriction (PFAS food-packaging laws await a scope call).
                if rescued:
                    held.append((r, res, "keyword net only"))
                elif "chemical_restriction" in res.instrument_types:
                    held.append((r, res, "chemical restriction (PFAS etc.) - scope call pending"))
                else:
                    flips_in.append((r, res, rescued))
            elif not in_scope and r["ce_relevant"]:
                would_drop.append((r, res))
            elif new_bans:
                retags.append((r, res, new_bans))
            else:
                same.append(r)

        stamp = f"{datetime.datetime.now():%Y%m%d_%H%M%S}"
        rep = [f"# Ban reclassification {'APPLY' if a.apply else 'dry run'} {stamp}",
               f"{len(rows)} ban-type rows, {len(locked)} locked, {len(cands)} classified.",
               f"- out -> in: {len(flips_in)}", f"- product/disposal ban tag added (already in scope): {len(retags)}",
               f"- held for review, not applied: {len(held)}",
               f"- in scope now, new run would drop (REPORT ONLY): {len(would_drop)}", f"- unchanged: {len(same)}", ""]

        def line(r, res, extra=""):
            return (f"| {r['id']} | {r['region']} | {r['state']} | {(r['title'] or '')[:80].replace('|','/')} | "
                    f"{','.join(res.instrument_types)} | {res.confidence:.2f} | {extra}{(res.reasoning or '')[:140].replace('|','/')} |")
        hdr = ["| id | region | state | title | new instruments | conf | note / reasoning |", "|---|---|---|---|---|---|---|"]
        rep += ["## Out of scope -> in scope", *hdr, *[line(r, res, "RESCUE ONLY; " if resc else "") for r, res, resc in flips_in], ""]
        rep += ["## Ban tag added", *hdr, *[line(r, res, f"+{'+'.join(nb)}; ") for r, res, nb in retags], ""]
        rep += ["## Held for review (not applied)", *hdr, *[line(r, res, f"{why}; ") for r, res, why in held], ""]
        rep += ["## Would drop (not applied)", *hdr, *[line(r, res) for r, res in would_drop], ""]
        out = ROOT / "tmp" / f"reclassify_bans_{stamp}.md"
        out.parent.mkdir(exist_ok=True)
        out.write_text("\n".join(rep), encoding="utf-8")
        print("\n".join(rep[:7]))
        from collections import Counter
        print("out->in by region:", Counter(r["region"] for r, _, _ in flips_in).most_common())
        print("report:", out)

        if not a.apply:
            print("DRY RUN: nothing written. Re-run with --apply.")
            return
        changes = [(r, res, True, resc) for r, res, resc in flips_in] + [(r, res, False, False) for r, res, _ in retags]
        backup = ROOT / "tmp" / f"reclassify_bans_backup_{stamp}.json"
        backup.write_text(json.dumps([{k: r[k] for k in ("id", "ce_relevant", "instrument_type", "instrument_types",
                                                          "material_categories", "confidence_score", "needs_review")}
                                      for r, *_ in changes], default=str), encoding="utf-8")
        async with conn.transaction():
            for r, res, flip, resc in changes:
                old_tags = _jlist(r["instrument_types"])
                old_mats = _jlist(r["material_categories"])
                tags = list(dict.fromkeys([*res.instrument_types, *[t for t in old_tags if t != "other"]])) if flip \
                    else list(dict.fromkeys([*old_tags, *[i for i in res.instrument_types if i in ("product_ban", "disposal_ban")]]))
                tags = [t for t in tags if t != "other"] or ["other"]
                mats = normalize_materials(list(dict.fromkeys([*old_mats, *res.material_categories])))
                await conn.execute(
                    """update bills set ce_relevant = ce_relevant or $2, instrument_types = $3::jsonb, instrument_type = $4,
                       material_categories = $5::jsonb, confidence_score = case when $2 then $6 else confidence_score end,
                       needs_review = needs_review or $7, updated_at = now() where id = $1""",
                    r["id"], flip, json.dumps(tags), tags[0], json.dumps(mats), res.confidence, resc)
        print(f"APPLIED: {len(flips_in)} into scope, {len(retags)} retagged. Before-state: {backup}")
    finally:
        await conn.close()


if __name__ == "__main__":
    asyncio.run(main())

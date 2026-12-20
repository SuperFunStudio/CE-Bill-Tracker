"""Keep FAOLEX seeds dated: list the ones that would land undated, and merge in dates read from FAOLEX.

A FAOLEX seed gets its status_date from (1) its own "date", (2) the record's "Date of text" in
data/foreign_seeds/faolex_dates.json, or (3) a year in its id or English label. A seed with none of the
three is stored undated and silently drops out of every by-year chart; 277 such rows had piled up on prod
by 2026-12-20. FAOLEX's record page is client-rendered behind a bot check and its data API needs a key,
so (2) is read in a real browser (Claude in Chrome) and merged here.

tests/test_ingestion/test_faolex_seed_dates.py fails when a seed is added that would land undated and
isn't in data/foreign_seeds/faolex_undated_baseline.json (the backlog as of 2026-12-20, which may only
shrink). So when you add FAOLEX seeds:

    venv/Scripts/python.exe scripts/faolex_seed_dates.py todo --new-only   # what needs a date
    venv/Scripts/python.exe scripts/faolex_seed_dates.py js                 # the browser reader to use
    venv/Scripts/python.exe scripts/faolex_seed_dates.py merge results.json # write dates, prune baseline

Browser pass (about 1.5 s a page, no throttling seen over 239 pages on 2026-12-20): open any FAOLEX
record page in Chrome and wait out the bot check once. Run the `install` snippet once. Then for each
`page` in the todo list, navigate there and run the `read` snippet. Finally run `dump`, which returns
the results in chunks; save them as JSON and `merge` them. Pages showing "Document not found" are
recorded with nf=true and skipped by merge.

`baseline` rewrites the baseline to the seeds that are undated now. It refuses to add ids unless
--allow-grow is given, which is for accepting a seed that genuinely has no date anywhere.
"""
import argparse
import datetime
import json
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from app.ingestion import foreign as F  # noqa: E402

DATES_FILE = F.EXTRA_SEEDS_DIR / "faolex_dates.json"
BASELINE_FILE = F.EXTRA_SEEDS_DIR / "faolex_undated_baseline.json"

# Browser snippets for Claude in Chrome (javascript_tool). `install` stores the reader in the site's
# localStorage so each page needs only the short `read` call; results pile up in localStorage.fxres.
JS = {
    "install": r"""localStorage.fx = `(async()=>{let t='';for(let i=0;i<40;i++){t=document.body?document.body.innerText:'';if(/DATE OF TEXT|Document not found/.test(t))break;await new Promise(r=>setTimeout(r,500));}const want=(location.pathname.match(/LEX-FAOC\\d+/)||[''])[0];const m=t.match(/FAOLEX ID\\s+(LEX-FAOC\\d+)/);const d=t.match(/DATE OF TEXT\\s+([^\\n]+)/);const rec={want,id:m&&m[1],date:d&&d[1],nf:/Document not found/.test(t),ch:/Just a moment/.test(document.title)};const all=JSON.parse(localStorage.fxres||'{}');all[want]=rec;localStorage.fxres=JSON.stringify(all);return (rec.ch?'CHALLENGE ':'')+(rec.nf?'NF ':'')+want.slice(8)+' '+(rec.id===want?'':'MISMATCH ')+rec.date;})()`; localStorage.fxres='{}'; 'ok'""",
    "read": "await eval(localStorage.fx)",
    # Tool output is cut at 1,000 characters, so dump in chunks: change the 0 to 1, 2, ... until done.
    "dump": "const v=Object.values(JSON.parse(localStorage.fxres)); JSON.stringify(v.slice(0*8, 0*8+8))",
}


def load_dates() -> dict[str, dict]:
    return json.loads(DATES_FILE.read_text(encoding="utf-8")) if DATES_FILE.exists() else {}


def load_baseline() -> set[str]:
    return set(json.loads(BASELINE_FILE.read_text(encoding="utf-8"))) if BASELINE_FILE.exists() else set()


def undated() -> list[tuple[str, dict]]:
    F._faolex_dates.cache_clear()
    return [(key, seed) for key, seed in F.faolex_seeds() if F.faolex_seed_date(seed) is None]


def parse_date_of_text(text: str) -> tuple[datetime.date, bool] | None:
    """'1 December 2011est.' -> (date, estimated=True); '2011-12-01' also accepted."""
    text = (text or "").strip()
    estimated = text.endswith("est.") or "(estimated" in text
    text = text.replace("(estimated date)", "").removesuffix("est.").strip()
    for fmt in ("%d %B %Y", "%Y-%m-%d"):
        try:
            return datetime.datetime.strptime(text, fmt).date(), estimated
        except ValueError:
            continue
    return None


def cmd_todo(args) -> None:
    base = load_baseline()
    rows = [(k, s) for k, s in undated() if not (args.new_only and s["id"] in base)]
    work = [{"id": s["id"], "key": k, "page": F.faolex_page(s["id"]), "en": s.get("en", "")} for k, s in rows]
    print(f"{len(work)} FAOLEX seeds would land undated" + (" (not in the baseline)" if args.new_only else ""))
    for key, n in Counter(w["key"] for w in work).most_common():
        print(f"  {key:14} {n}")
    if args.out:
        args.out.write_text(json.dumps(work, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"work list -> {args.out}")


def cmd_js(_args) -> None:
    for name, code in JS.items():
        print(f"--- {name}\n{code}\n")


def cmd_merge(args) -> None:
    raw = json.loads(args.file.read_text(encoding="utf-8"))
    records = list(raw.values()) if isinstance(raw, dict) else raw
    dates, today = load_dates(), datetime.date.today().isoformat()
    added = changed = skipped = 0
    for rec in records:
        want = str(rec.get("want") or rec.get("id") or "")
        sid = want.removeprefix("LEX-FAOC").lstrip("0")
        if rec.get("nf") or rec.get("ch") or not sid.isdigit():
            skipped += 1
            continue
        if rec.get("id") and rec.get("want") and rec["id"] != rec["want"]:
            print(f"  skip {sid}: page showed {rec['id']}, not {rec['want']}")
            skipped += 1
            continue
        parsed = parse_date_of_text(rec.get("date") or rec.get("date_of_text") or "")
        if parsed is None:
            print(f"  skip {sid}: can't read date {rec.get('date')!r}")
            skipped += 1
            continue
        d, est = parsed
        est = est or bool(rec.get("estimated"))
        new = {"date": d.isoformat(), **({"estimated": True} if est else {}), "read": today}
        old = dates.get(sid)
        if old and (old["date"], old.get("estimated", False)) != (new["date"], est):
            if not args.force:
                print(f"  keep {sid}: stored {old['date']}, browser read {new['date']} (use --force to replace)")
                continue
            changed += 1
        elif not old:
            added += 1
        dates[sid] = new
    ordered = dict(sorted(dates.items(), key=lambda kv: int(kv[0])))
    DATES_FILE.write_text(json.dumps(ordered, indent=1) + "\n", encoding="utf-8")
    pruned = prune_baseline()
    print(f"merged: {added} added, {changed} replaced, {skipped} skipped -> {DATES_FILE.relative_to(ROOT)} "
          f"({len(ordered)} dates). Baseline pruned by {pruned}.")


def prune_baseline() -> int:
    base = load_baseline()
    still = {s["id"] for _, s in undated()}
    keep = sorted(base & still, key=lambda x: (len(x), x))
    BASELINE_FILE.write_text(json.dumps(keep, indent=0) + "\n", encoding="utf-8")
    return len(base) - len(keep)


def cmd_baseline(args) -> None:
    base, now = load_baseline(), {s["id"] for _, s in undated()}
    grow = now - base
    if grow and not args.allow_grow:
        sys.exit(f"{len(grow)} undated seeds aren't in the baseline: {sorted(grow)[:10]} ... "
                 "Find their FAOLEX dates (todo --new-only) instead, or pass --allow-grow.")
    BASELINE_FILE.write_text(json.dumps(sorted(now, key=lambda x: (len(x), x)), indent=0) + "\n", encoding="utf-8")
    print(f"baseline: {len(base)} -> {len(now)} ids")


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    sub = ap.add_subparsers(dest="cmd", required=True)
    t = sub.add_parser("todo", help="list seeds that would land undated")
    t.add_argument("--new-only", action="store_true", help="skip the ones already in the baseline")
    t.add_argument("--out", type=Path, help="write the work list (id, key, page, en) as JSON")
    sub.add_parser("js", help="print the browser snippets")
    m = sub.add_parser("merge", help="merge browser results into faolex_dates.json")
    m.add_argument("file", type=Path)
    m.add_argument("--force", action="store_true", help="replace a stored date that differs")
    b = sub.add_parser("baseline", help="rewrite the undated baseline")
    b.add_argument("--allow-grow", action="store_true")
    args = ap.parse_args()
    {"todo": cmd_todo, "js": cmd_js, "merge": cmd_merge, "baseline": cmd_baseline}[args.cmd](args)


if __name__ == "__main__":
    main()

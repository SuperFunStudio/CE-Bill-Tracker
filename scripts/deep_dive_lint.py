"""Lint a deep dive's research.json before its page is built (docs/deep-dive-process.md, "Sources and checks").

Flags what a reader would see or what would mislead, without changing anything:
  - working notes in text that reaches the page ("per slice", "couldn't open", "403"...)
  - a route or end-of-life record rated medium/high that rests only on a secondary source
  - a rule marked verified "wrong" that the page would still show (it should be removed or repealed)
  - facts that disagree between packaging dives for the same jurisdiction (route system, PRO count)
  - EU members whose end-of-life targets only restate the EU baseline without saying so

  python scripts/deep_dive_lint.py --dive transit
  python scripts/deep_dive_lint.py --dive transit --compare cups bags
Reviewed cross-dive differences that are right (household vs B2B route, label-only) live in
data/deep_dives/lint_accepted.json with their reason, and aren't flagged again.
Exit code 1 when anything is flagged, so it can gate a build.
"""
import argparse, json, re, sys, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SAVED = ROOT / "data" / "deep_dives"
EU27 = set("AT BE BG CY CZ DE DK EE ES FI FR GR HR HU IE IT LT LU LV MT NL PL PT RO SE SI SK".split())
WORK = re.compile(r"\bslice\b|re-read|this pass|first pass|not read\b|unread|could not (open|read|fetch)|couldn't (open|read)"
                  r"|\b403\b|search excerpt|per the brief|from memory|HTTP 999", re.I)
EU_NUMS = re.compile(r"\b(25|30|50|55|65|70|75|80|85)%")


LEGAL = re.compile(r"\b(ad|jsc|asbl|sa|s\.a|vsi|všį|oy|ab|as|a\.s|ltd|gmbh|srl|s\.r\.l|inc|llc|bv|nv|spa|zrt|ao|ooo|a\.o|a\.p|ag)\b\.?", re.I)


def norm(name):
    """PRO names compared loosely: no accents, legal forms, quotes or bracketed notes."""
    n = unicodedata.normalize("NFKD", (name or "").split(" (")[0]).encode("ascii", "ignore").decode().lower()
    n = LEGAL.sub(" ", re.sub(r"[\"'“”„.,]", " ", n))
    return " ".join(n.split())


def load(dive):
    return {r["key"]: r for r in json.loads((SAVED / dive / "research.json").read_text(encoding="utf-8"))}


def texts(r):
    """Text fields the page builders show."""
    for ru in r.get("rules") or []:
        yield "rule " + str(ru.get("name")), " ".join(str(ru.get(f) or "") for f in ("name", "what", "date_meaning"))
    rt = r.get("route") or {}
    yield "route", " ".join([str(rt.get("register") or "")] + [str(p.get("name") or "") + " " + str(p.get("products") or "") for p in rt.get("pros") or []])
    e = r.get("eol") or {}
    yield "eol", " ".join(str(e.get(f) or "") for f in ("reuse", "take_back", "cup_collection", "disposal_detail", "compostable_detail", "export_detail")) + \
        " ".join(str(t.get("value") or "") for t in e.get("targets") or [])


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--dive", required=True)
    ap.add_argument("--compare", nargs="*", default=[], help="other packaging dives to cross-check routes against")
    a = ap.parse_args()
    recs = load(a.dive)
    out = []
    for k, r in sorted(recs.items()):
        for where, t in texts(r):
            m = WORK.search(t)
            if m:
                out.append((k, "working note", f"{where}: …{t[max(0, m.start() - 40): m.end() + 40]}…"))
        for fld in ("route", "eol"):
            rec = r.get(fld) or {}
            if rec and rec.get("source_kind") == "secondary" and rec.get("confidence") in ("medium", "high") \
                    and not rec.get("manual_check") and not rec.get("image_check"):
                out.append((k, "secondary rated " + rec["confidence"], fld))
        for ru in r.get("rules") or []:
            if (ru.get("verification") or {}).get("status") == "wrong" and ru.get("status") != "repealed":
                out.append((k, "verified wrong, still live", ru.get("name")))
        e = r.get("eol") or {}
        if k in EU27:
            for t in e.get("targets") or []:
                if not t.get("basis") and len(EU_NUMS.findall(str(t.get("value")))) >= 2 and "national" not in str(t).lower():
                    out.append((k, "EU baseline restated?", str(t.get("value"))[:100]))
    accepted_path = SAVED / "lint_accepted.json"   # reviewed cross-dive differences, with the reason each is right
    accepted = json.loads(accepted_path.read_text(encoding="utf-8")) if accepted_path.exists() else {}
    for other in a.compare:
        o = load(other)
        ok = {**accepted.get(f"{a.dive}|{other}", {}), **accepted.get(f"{other}|{a.dive}", {})}
        for k, r in sorted(recs.items()):
            r1, r2 = (r.get("route") or {}), ((o.get(k) or {}).get("route") or {})
            if not r1 or not r2 or "low" in (r1.get("confidence"), r2.get("confidence")) or k.split("-")[0] in ok:
                continue
            n1 = {norm(p.get("name")) for p in r1.get("pros") or []} - {""}
            n2 = {norm(p.get("name")) for p in r2.get("pros") or []} - {""}
            n1 |= {w for x in n1 for w in x.split() if len(w) > 5}
            n2 |= {w for x in n2 for w in x.split() if len(w) > 5}
            if r1.get("system") != r2.get("system") and "none" not in (r1.get("system"), r2.get("system")):
                out.append((k, f"route differs from {other}", f"{r1.get('system')} vs {r2.get('system')} (fine if the B2B route really differs)"))
            elif n1 and n2 and not (n1 & n2):
                out.append((k, f"no PRO in common with {other}", f"{sorted(n1)[:3]} vs {sorted(n2)[:3]}"))
    for k, what, detail in out:
        print(f"{k:8} {what:32} {detail}")
    print(f"{a.dive}: {len(out)} flagged")
    sys.exit(1 if out else 0)


if __name__ == "__main__":
    main()

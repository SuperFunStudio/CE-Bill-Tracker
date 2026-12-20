"""Backfill compliance_details.reporting_requirements for enacted, in-scope measures that never got it.

Why: the v2 dimension extraction (extract_dimensions*.py) only fills the twelve envelopes, so ~875
enacted measures on prod carry compliance_details with no reporting_requirements at all. Any
"how many laws require reporting results" count is then silent on 43% of the corpus (worst in the US).

What it does, per bill: one Message Batch request (50% price) reads the law's text and returns
  * reporting_requirements: the same free-text field the v1 extractor writes;
  * reporting: {what, reporter} where what is the strongest thing anyone must report:
      results (amounts collected/recycled/returned/reused, or progress against a target)
      > inputs (amounts placed on the market, sold or imported) > admin (registers, plans, activity
      reports, notifications) > none; reporter is who carries the duty.
Writes only the two keys, only where reporting_requirements is still empty, and never creates
compliance_details for a bill that has none (those need a full extraction, not this patch).

Reporting clauses sit late in many laws (a records/reporting chapter, a review article), so long
texts go as a head slice plus windows around reporting terms rather than the EPR-anchored window.

    PW=... venv/Scripts/python scripts/backfill_reporting_requirements.py plan --dsn DSN
    PW=... venv/Scripts/python scripts/backfill_reporting_requirements.py run --dsn DSN --limit 20 [--write]
    PW=... venv/Scripts/python scripts/backfill_reporting_requirements.py write --dsn DSN --results FILE

`run` saves raw results to --out before any write, so `write` can replay them. Idempotent.
"""
from __future__ import annotations

import argparse
import asyncio
import json
import os
import re
import sys
from collections import Counter
from datetime import date
from pathlib import Path

import asyncpg

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from scripts._llm_batch import run_batch  # noqa: E402

MODEL = "claude-sonnet-5-5"
TAG = "reporting_backfill_2026_12_20"
WHOLE_CAP = 60_000
HEAD = 8_000
WIN = 6_000
REPORT_ANCHOR = re.compile(
    r"report|record|register|declar|statistic|monitor|review|evaluat|rapport|déclar|registre|bilan|"
    r"bericht|melde|nachweis|dokumentation|verslag|rapportage|informe|relatório|declaração|relazione|"
    r"comunicazion|sprawozd|ewidencj|zpráv|evidenc|rapporter|redovisa|raportoi|ilmoit|報告|报告|统计|記録|"
    r"보고|отчет|отчёт|звіт",
    re.IGNORECASE)

SYSTEM = """You read one enacted circular-economy measure (any language) and report what it makes anyone \
report. Answer in English.

reporting_requirements: one to four sentences, in the style "Producers must report annually to <body> by \
<date> on <contents>. <Body> must report to <body> on ...". Name who reports, to whom, how often and what. \
If the text sets no reporting duty, write "Not specified in this measure." Do not infer duties the text \
does not state, and do not count a duty to keep records unless they must be submitted or disclosed; \
records kept only for inspection count as admin.

what: the strongest thing anyone must report under this measure.
- results: outcomes after the rule bites: amounts collected, recycled, recovered, returned, reused, \
repaired or diverted; collection/recycling/return rates; progress against a target; an evaluation of \
whether the measure worked.
- inputs: only amounts placed on the market, sold, imported or produced.
- admin: only registrations, plans, activity or financial reports, notifications, transposition notices, \
records submitted without quantities.
- none: no reporting duty.

A duty that applies only after a violation notice is not a reporting duty. A one-off study or working-group \
report to the legislature is admin unless it must measure outcomes. If reporting_requirements says \
"Not specified", what and reporter must be none.

reporter: who carries the strongest duty: producers (incl. importers, retailers, PROs/schemes, \
operators, waste handlers), government (states, agencies, ministries, councils), both, or none."""

SCHEMA = {
    "type": "object",
    "properties": {
        "reporting_requirements": {"type": "string"},
        "what": {"type": "string", "enum": ["results", "inputs", "admin", "none"]},
        "reporter": {"type": "string", "enum": ["producers", "government", "both", "none"]},
    },
    "required": ["reporting_requirements", "what", "reporter"],
    "additionalProperties": False,
}

CANDIDATES = """
SELECT b.id, b.region, b.state, b.bill_number, b.title, bt.text AS full_text
FROM bills b LEFT JOIN bill_texts bt ON bt.bill_id = b.id
WHERE b.ce_relevant AND b.status IN ('enacted','active')
  AND b.compliance_details IS NOT NULL AND b.compliance_details <> 'null'::jsonb
  AND COALESCE(btrim(b.compliance_details->>'reporting_requirements'), '') = ''
ORDER BY b.id
"""


def window(text: str) -> tuple[str, str]:
    if len(text) <= WHOLE_CAP:
        return text, "whole"
    spans, pos = [], HEAD
    budget = WHOLE_CAP - HEAD
    for m in REPORT_ANCHOR.finditer(text, HEAD):
        if m.start() < pos:
            continue
        start = max(pos, m.start() - 1500)
        spans.append((start, start + WIN))
        pos = start + WIN
        budget -= WIN
        if budget < WIN:
            break
    # Always keep the tail: final/transitional/review articles often carry reporting duties.
    tail_start = max(len(text) - WIN, pos)
    parts = [text[:HEAD]] + [text[a:b] for a, b in spans] + ([text[tail_start:]] if tail_start < len(text) else [])
    return "\n[...]\n".join(parts), "anchored"


def message(r) -> str:
    body, _ = window(r["full_text"])
    return (f"Jurisdiction: {r['region']} {r['state'] or ''}\nMeasure: {r['bill_number'] or ''} "
            f"{(r['title'] or '').strip()}\n\nText:\n{body}")


async def connect(dsn: str):
    return await asyncpg.connect(dsn, password=os.environ.get("PW") or os.environ.get("PGPASSWORD"), ssl=False)


async def fetch(args):
    conn = await connect(args.dsn)
    try:
        rows = await conn.fetch(CANDIDATES)
    finally:
        await conn.close()
    if args.ids:
        want = {int(x) for x in args.ids.split(",")}
        rows = [r for r in rows if r["id"] in want]
    return rows


async def write(dsn: str, results: dict[str, dict | None]) -> Counter:
    conn = await connect(dsn)
    n = Counter()
    try:
        for cid, res in results.items():
            if not res:
                n["no_result"] += 1
                continue
            bill_id = int(cid)
            async with conn.transaction():
                cd = await conn.fetchval("SELECT compliance_details FROM bills WHERE id=$1 FOR UPDATE", bill_id)
                cd = json.loads(cd) if isinstance(cd, str) else cd
                if not isinstance(cd, dict):
                    n["skipped_no_details"] += 1
                    continue
                if str(cd.get("reporting_requirements") or "").strip():
                    n["skipped_already_set"] += 1
                    continue
                cd["reporting_requirements"] = res["reporting_requirements"].strip()
                cd["reporting"] = {"what": res["what"], "reporter": res["reporter"],
                                   "source": TAG, "model": MODEL, "date": date.today().isoformat()}
                await conn.execute("UPDATE bills SET compliance_details = CAST($1 AS jsonb), updated_at = now() "
                                   "WHERE id = $2", json.dumps(cd, ensure_ascii=False), bill_id)
                n["written"] += 1
                n[f"what:{res['what']}"] += 1
    finally:
        await conn.close()
    return n


async def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("mode", choices=["plan", "run", "write"])
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--ids", default="")
    ap.add_argument("--write", action="store_true", help="run: write results to the DB after the batch")
    ap.add_argument("--out", default=str(Path(os.environ.get("CLAUDE_SCRATCH", ".batch_state")) / f"{TAG}.json"))
    ap.add_argument("--results", default="")
    args = ap.parse_args()

    if args.mode == "write":
        print(dict(await write(args.dsn, json.loads(Path(args.results).read_text(encoding="utf-8")))))
        return

    rows = await fetch(args)
    with_text = [r for r in rows if r["full_text"] and len(r["full_text"].strip()) > 200]
    if args.limit:
        with_text = with_text[: args.limit]
    chars = sum(len(window(r["full_text"])[0]) for r in with_text)
    print(f"candidates {len(rows)}; with text {sum(1 for r in rows if r['full_text'] and len(r['full_text'].strip()) > 200)}; "
          f"this run {len(with_text)}; ~{chars / 3.6 / 1e6:.1f}M input tokens; "
          f"by region {Counter(r['region'] for r in rows).most_common(8)}; "
          f"windowed {sum(1 for r in with_text if window(r['full_text'])[1] == 'anchored')}")
    if args.mode == "plan":
        return

    results = run_batch({str(r["id"]): message(r) for r in with_text}, system=SYSTEM, schema=SCHEMA,
                        model=MODEL, effort="low", max_tokens=1500)
    Path(args.out).parent.mkdir(parents=True, exist_ok=True)
    Path(args.out).write_text(json.dumps(results, ensure_ascii=False, indent=0), encoding="utf-8")
    print(f"saved {args.out}; what {Counter((v or {}).get('what') for v in results.values())}")
    if args.write:
        print(dict(await write(args.dsn, results)))


if __name__ == "__main__":
    asyncio.run(main())

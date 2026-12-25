"""Label every extracted fee row as a charge, a fine or a payment, without re-reading the law.

Each request holds one law's fee rows (item, amount, unit and the source excerpt), not the law text, so a
run over the whole corpus costs about a dollar through Message Batches. The labels are written into the
saved model replies ("kind" on each fee), so validation and every later re-validation (--from-raw) use them.

    venv/Scripts/python scripts/facts_fee_kinds.py submit RAW_DIR RUN_DIR
    venv/Scripts/python scripts/facts_fee_kinds.py collect RAW_DIR RUN_DIR      # waits, then writes "kind"
"""
import asyncio
import json
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

import anthropic  # noqa: E402

from app.config import settings  # noqa: E402
from app.facts.schema import FACTS_MODEL  # noqa: E402

SYSTEM = """You label money amounts taken from one law. For each row decide who pays whom:
- charge: a fee, levy, tax, contribution or deposit that someone (a producer, seller, operator, applicant or
  consumer) must pay under the law. A deposit charged on a container counts as a charge.
- fine: a penalty for breaking the law (fine, administrative penalty, sanction, surcharge for non-compliance).
- payment: money the law pays TO someone: a grant, subsidy, incentive, bonus, reimbursement, handling fee paid
  to a collector or retailer, refund value paid back, damages awarded, or savings owed to an authority.
Judge by the source excerpt first, then the item name. Return one label per row, using the row's index."""

SCHEMA = {
    "type": "object", "additionalProperties": False, "required": ["labels"],
    "properties": {"labels": {"type": "array", "items": {
        "type": "object", "additionalProperties": False, "required": ["index", "kind"],
        "properties": {"index": {"type": "integer"}, "kind": {"type": "string", "enum": ["charge", "fine", "payment"]}},
    }}},
}


def rows_of(reply: dict) -> list[dict]:
    return [{"index": i, "item": f.get("item"), "amount": f.get("amount"), "currency": f.get("currency"),
             "unit": f.get("unit"), "excerpt": ((f.get("evidence") or {}).get("excerpt") or "")[:600],
             "section": (f.get("evidence") or {}).get("section")}
            for i, f in enumerate(reply.get("fees") or [])]


def body(rows: list[dict]) -> dict:
    return {
        "model": FACTS_MODEL, "max_tokens": 8000,
        "system": [{"type": "text", "text": SYSTEM, "cache_control": {"type": "ephemeral"}}],
        "messages": [{"role": "user", "content": json.dumps(rows, ensure_ascii=False)}],
        "output_config": {"effort": "low", "format": {"type": "json_schema", "schema": SCHEMA}},
    }


async def main(cmd: str, raw_dir: Path, run_dir: Path) -> None:
    client = anthropic.AsyncAnthropic(api_key=settings.anthropic_api_key, max_retries=5)
    run_dir.mkdir(parents=True, exist_ok=True)
    manifest = run_dir / "fee_kinds_manifest.json"
    if cmd == "submit":
        requests = []
        for p in sorted(raw_dir.glob("*.json")):
            rows = rows_of(json.loads(p.read_text(encoding="utf-8")))
            if rows:
                requests.append({"custom_id": p.stem, "params": body(rows)})
        batch = await client.messages.batches.create(requests=requests)
        manifest.write_text(json.dumps({"batch_id": batch.id, "laws": len(requests)}), encoding="utf-8")
        print(f"Submitted {batch.id}: {len(requests)} laws, {sum(len(json.loads(r['params']['messages'][0]['content'])) for r in requests)} rows")
        return

    batch_id = json.loads(manifest.read_text(encoding="utf-8"))["batch_id"]
    while True:
        b = await client.messages.batches.retrieve(batch_id)
        if b.processing_status == "ended":
            break
        print(time.strftime("%H:%M:%S"), b.processing_status, b.request_counts, flush=True)
        await asyncio.sleep(60)
    counts = {"charge": 0, "fine": 0, "payment": 0}
    tin = tout = 0
    failed = []
    async for r in await client.messages.batches.results(batch_id):
        if r.result.type != "succeeded":
            failed.append(r.custom_id)
            continue
        msg = r.result.message
        u = msg.usage
        tin += (u.input_tokens or 0) + 2 * (u.cache_creation_input_tokens or 0) + round(0.05 * (u.cache_read_input_tokens or 0))
        tout += u.output_tokens or 0
        text = next((c.text for c in msg.content if c.type == "text"), "{}")
        labels = {x["index"]: x["kind"] for x in json.loads(text).get("labels", [])}
        p = raw_dir / f"{r.custom_id}.json"
        reply = json.loads(p.read_text(encoding="utf-8"))
        for i, f in enumerate(reply.get("fees") or []):
            if i in labels:
                f["kind"] = labels[i]
                counts[labels[i]] += 1
        p.write_text(json.dumps(reply, ensure_ascii=False, indent=1), encoding="utf-8")
    cost = (tin / 1e6 * 2 + tout / 1e6 * 10) * 0.5
    print(f"Labels written: {counts}. Failed: {len(failed)} {failed[:10]}. Cost ≈ ${cost:.2f} (batch price)")


if __name__ == "__main__":
    asyncio.run(main(sys.argv[1], Path(sys.argv[2]), Path(sys.argv[3])))

"""Shared Message Batches runner for the corpus-copy scripts (regenerate_summaries, normalize_titles,
audit_design_signal_domain).

Each script builds one user message per row, this module submits them as a single Message Batch (50%
of standard token prices; most batches finish within the hour), waits, and returns the parsed JSON
per row. Structured outputs (`output_config.format`) guarantee the text block is schema-valid JSON.

Rows that fail come back as None and are reported, never guessed at: an errored/expired request, a
`refusal` stop (batches can't carry the server-side `fallbacks` parameter), or a `max_tokens` cut.
Re-run the script for just those ids (`--ids`).
"""
from __future__ import annotations

import json
import sys
import time
from pathlib import Path

import anthropic
from anthropic.types.message_create_params import MessageCreateParamsNonStreaming
from anthropic.types.messages.batch_create_params import Request

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from app.config import settings  # noqa: E402

MODEL = "claude-opus-5-5"


def run_batch(
    items: dict[str, str],
    *,
    system: str,
    schema: dict,
    model: str = MODEL,
    effort: str = "low",
    max_tokens: int = 4000,
    poll_seconds: int = 30,
) -> dict[str, dict | None]:
    """items: custom_id -> user message. custom_id must match ^[A-Za-z0-9_-]{1,64}$."""
    if not items:
        return {}
    client = anthropic.Anthropic(api_key=settings.anthropic_api_key)
    requests = [
        Request(
            custom_id=cid,
            params=MessageCreateParamsNonStreaming(
                model=model,
                max_tokens=max_tokens,
                system=system,
                messages=[{"role": "user", "content": content}],
                output_config={"effort": effort, "format": {"type": "json_schema", "schema": schema}},
            ),
        )
        for cid, content in items.items()
    ]
    batch = client.messages.batches.create(requests=requests)
    print(f"batch {batch.id}: {len(requests)} requests submitted ({model}, effort={effort})", flush=True)
    while True:
        batch = client.messages.batches.retrieve(batch.id)
        if batch.processing_status == "ended":
            break
        c = batch.request_counts
        print(f"   {batch.processing_status}: processing={c.processing} succeeded={c.succeeded} "
              f"errored={c.errored}", flush=True)
        time.sleep(poll_seconds)

    out: dict[str, dict | None] = {cid: None for cid in items}
    problems: dict[str, int] = {}
    for res in client.messages.batches.results(batch.id):
        if res.result.type != "succeeded":
            problems[res.result.type] = problems.get(res.result.type, 0) + 1
            continue
        msg = res.result.message
        if msg.stop_reason in ("refusal", "max_tokens"):
            problems[msg.stop_reason] = problems.get(msg.stop_reason, 0) + 1
            continue
        text = next((b.text for b in msg.content if b.type == "text"), "")
        try:
            out[res.custom_id] = json.loads(text)
        except ValueError:
            problems["bad_json"] = problems.get("bad_json", 0) + 1
    print(f"batch {batch.id} ended: {sum(v is not None for v in out.values())} parsed; problems {problems}",
          flush=True)
    return out

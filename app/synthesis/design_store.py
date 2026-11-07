"""Persist design signals without destroying reviews.

`synthesize_design_principles.py --persist` used to DELETE every signal for the processed bills and
re-insert the fresh set, which made any human review (and any scope tag) disappear on the next run.
Now each signal has a stable `signal_key` and persisting is an upsert:

  * key seen before    -> refresh the extraction fields (wording, threshold, confidence); keep review
                          and scope fields; clear superseded_at if it had been set
  * key not seen       -> insert as a new, unreviewed, untagged signal
  * old key not re-produced for a processed bill -> set superseded_at (kept for audit, hidden from
                          every reader), never deleted

`plan_persist` is the pure core (tested); `persist_signals` applies it with asyncpg.
"""
from __future__ import annotations

import hashlib
import re
from dataclasses import dataclass, field

# Readers filter on this so a superseded or rejected signal never reaches the guide.
LIVE_SIGNAL_SQL = "s.superseded_at IS NULL AND s.review_status <> 'rejected'"

REVIEW_STATUSES = ("unreviewed", "approved", "corrected", "rejected")


def signal_key(bill_id: int, lever: str, obligation_type: str, excerpt: str | None) -> str:
    """Stable identity of a signal. Must match alembic 053's inlined _key exactly."""
    norm = re.sub(r"\s+", " ", excerpt or "").strip().lower()
    raw = f"{bill_id}|{lever}|{obligation_type}|{norm}"
    return hashlib.md5(raw.encode("utf-8")).hexdigest()


def _clip(v, n):
    return v[:n] if isinstance(v, str) and len(v) > n else v


@dataclass
class PersistPlan:
    inserts: list[dict] = field(default_factory=list)
    updates: list[tuple[int, dict]] = field(default_factory=list)  # (row id, fields)
    supersede_ids: list[int] = field(default_factory=list)
    duplicates_dropped: int = 0


def plan_persist(existing: list[dict], signals: list, processed_bill_ids: list[int],
                 extractor_model: str) -> PersistPlan:
    """existing: rows {id, bill_id, signal_key, superseded_at} for the processed bills.
    signals: DesignSignal-like objects (bill_id, lever, obligation_type, design_action,
    source_excerpt, threshold_value, threshold_unit, confidence)."""
    plan = PersistPlan()
    processed = set(processed_bill_ids)

    # One live row per key; extra rows sharing a key (pre-053 duplicates) get superseded.
    by_key: dict[str, dict] = {}
    for row in sorted(existing, key=lambda r: (r["superseded_at"] is not None, r["id"])):
        if row["bill_id"] not in processed:
            continue
        if row["signal_key"] in by_key:
            if row["superseded_at"] is None:
                plan.supersede_ids.append(row["id"])
            continue
        by_key[row["signal_key"]] = row

    seen: set[str] = set()
    for s in signals:
        k = signal_key(s.bill_id, s.lever, s.obligation_type, s.source_excerpt)
        if k in seen:
            plan.duplicates_dropped += 1
            continue
        seen.add(k)
        fields = {
            "design_action": s.design_action,
            "threshold_value": s.threshold_value,
            "threshold_unit": _clip(s.threshold_unit, 40),
            "confidence": s.confidence,
            "extractor_model": extractor_model,
        }
        row = by_key.get(k)
        if row is not None:
            plan.updates.append((row["id"], fields))
        else:
            plan.inserts.append({
                "bill_id": s.bill_id,
                "lever": _clip(s.lever, 40),
                "obligation_type": _clip(s.obligation_type, 20),
                "source_excerpt": s.source_excerpt,
                "signal_key": k,
                **fields,
            })

    for k, row in by_key.items():
        if k not in seen and row["superseded_at"] is None:
            plan.supersede_ids.append(row["id"])
    return plan


async def persist_signals(conn, signals: list, processed_bill_ids: list[int],
                          extractor_model: str) -> PersistPlan:
    """Apply plan_persist in one transaction on an asyncpg connection."""
    async with conn.transaction():
        existing = [dict(r) for r in await conn.fetch(
            "SELECT id, bill_id, signal_key, superseded_at FROM bill_design_signal "
            "WHERE bill_id = ANY($1::int[])", processed_bill_ids)]
        plan = plan_persist(existing, signals, processed_bill_ids, extractor_model)
        if plan.updates:
            await conn.executemany(
                "UPDATE bill_design_signal SET design_action=$2, threshold_value=$3, "
                "threshold_unit=$4, confidence=$5, extractor_model=$6, superseded_at=NULL "
                "WHERE id=$1",
                [(rid, f["design_action"], f["threshold_value"], f["threshold_unit"],
                  f["confidence"], f["extractor_model"]) for rid, f in plan.updates])
        if plan.inserts:
            await conn.executemany(
                "INSERT INTO bill_design_signal (bill_id, lever, obligation_type, design_action, "
                "source_excerpt, threshold_value, threshold_unit, confidence, extractor_model, "
                "signal_key) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)",
                [(i["bill_id"], i["lever"], i["obligation_type"], i["design_action"],
                  i["source_excerpt"], i["threshold_value"], i["threshold_unit"], i["confidence"],
                  i["extractor_model"], i["signal_key"]) for i in plan.inserts])
        if plan.supersede_ids:
            await conn.execute(
                "UPDATE bill_design_signal SET superseded_at = now() WHERE id = ANY($1::int[])",
                plan.supersede_ids)
    return plan

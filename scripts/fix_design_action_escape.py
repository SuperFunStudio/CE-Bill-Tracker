"""Reword the Design Guide "In practice" lines that say "escape" (copy revision, 2026-12-08).

25 live bill_design_signal rows told readers how to "escape" an obligation. House copy says a design
choice "falls outside" a rule or "avoids" a fee. The fix goes in corrected_action, the reviewer override
every reader applies (coalesce(corrected_action, design_action)): the extraction is kept for audit,
review status is untouched, and a later re-synthesis can't bring the old wording back. The extractor
prompts now forbid "escape" (app/synthesis/design_levers.py, design_guide.py).

  python scripts/fix_design_action_escape.py --dsn postgresql://...            # report only
  python scripts/fix_design_action_escape.py --dsn postgresql://... --apply
"""
import argparse
import asyncio

import asyncpg

# id -> new wording (each checked against the row's current design_action below)
NEW = {
    2469: "Use long-term durable packaging (≥5 years) to fall outside producer responsibility obligations.",
    2475: "Design paper carryout bags with basis weight ≤30 pounds to fall outside the bag-fee rule.",
    4233: "Avoid free liquid electrolyte in rechargeable batteries to fall outside the stewardship program.",
    3493: "Charge a fee for specified single-use plastic products to fall outside Article 28 obligations.",
    3436: "Design PCs for reuse as functioning units to fall outside recycling obligations.",
    4096: "Design drink containers for refill and reuse to fall outside the reporting scope.",
    2529: "Design products for refilling or multiple life cycles to fall outside the law's scope.",
    2546: "Use natural, unmodified polymers to fall outside the single-use plastic ban.",
    2622: "Design filters and mouthpieces for refill or reuse to fall outside EPR obligations.",
    2623: "Use naturally occurring, unmodified polymers to fall outside the single-use plastic scope.",
    2316: "Formulate oils as non-recoverable (e.g., two-stroke, chain) to fall outside EPR.",
    2317: "Keep annual volume placed on the market at or below 66 liters to fall outside EPR.",
    4018: "Use naturally occurring, chemically unmodified polymers to fall outside the law's coverage.",
    4019: "Design balloons for multiple reuse or refill to fall outside the single-use classification.",
    2301: "Design packaging as reusable to fall outside collection and recovery targets.",
    4013: "Use naturally occurring, unmodified polymers to fall outside the plastic definition.",
    2788: "Increase wall thickness above 50 microns to fall outside the lightweight bag category.",
    2473: "Design reusable carryout bags that meet the durability and capacity specs to avoid the fee.",
    2258: "Use certified compostable materials to fall outside collection and management obligations.",
    2570: "Use glass or metal beverage containers with plastic caps to fall outside EPR coverage.",
    2571: "Enroll beverage containers in the deposit-return scheme to fall outside EPR obligations.",
    3585: "Use very lightweight plastic bags (<15 microns) for hygiene or loose foodstuffs to fall outside the restrictions.",
    2232: "Use refillable containers of 10 liters or more to fall outside deposit requirements.",
    3793: "Obtain a biodegradability certificate for plastic products to avoid the tax.",
    3792: "Design PET bottles as returnable and refillable to fall outside single-use restrictions.",
}
NOTE = "copy revision 2026-12-08: no 'escape'"


async def main(dsn, apply):
    conn = await asyncpg.connect(dsn, ssl=False)
    try:
        for sid, new in NEW.items():
            r = await conn.fetchrow("select design_action, corrected_action, superseded_at from bill_design_signal where id=$1", sid)
            if not r:
                print(f"signal {sid}: not found, skipped")
                continue
            if r["corrected_action"] == new:
                print(f"signal {sid}: already reworded")
                continue
            current = r["corrected_action"] or r["design_action"] or ""
            if "escap" not in current.lower():
                print(f"signal {sid}: no 'escape' in current wording, skipped: {current[:80]}")
                continue
            print(f"signal {sid}: {current[:70]} -> {new[:70]}")
            if apply:
                await conn.execute("update bill_design_signal set corrected_action=$1, "
                                   "review_note=trim(both ' ' from coalesce(review_note,'') || ' ' || $2) where id=$3",
                                   new, f"[{NOTE}]", sid)
        left = await conn.fetchval("select count(*) from bill_design_signal where superseded_at is null and "
                                   "coalesce(corrected_action, design_action) ~* 'escap'")
        print(f"live lines still saying 'escape': {left}" + ("" if apply else " (before this run)"))
        print("applied" if apply else "dry run: nothing written (pass --apply)")
    finally:
        await conn.close()


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()
    asyncio.run(main(a.dsn, a.apply))

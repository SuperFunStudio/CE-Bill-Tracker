# SKU analysis engine: design brief

Status: draft, 2026-12-16. Nothing here is built yet beyond the parts marked "exists".

## What it is for

The bespoke SKU analysis (the one engagement the site sells) answers four questions for a client's
product: where are they the obligated producer, what do they owe per year, which bans and deadlines
apply, and which design changes cut the bill. This engine produces the second answer, fee exposure, and
assembles the other three around it into one deliverable per SKU.

It replaces the company impact scoring, which answered the same question from guesses. That job ran
nightly for 84 seeded US companies on revenue-proxy tonnage until it was switched off on 2026-12-16.

## Principle: the client supplies the guesses

The old scoring chained four estimates: revenue to tonnage, tonnage split across materials, benchmark
fees, and population share to spread national tonnage across states. In a SKU analysis the client gives
us the first, second and fourth as facts:

| Input | Source | Replaces |
|---|---|---|
| SKU, components, material per component | client spec sheet | material split guess |
| Weight per component (g) | client spec sheet, or a typical weight flagged as such | revenue-to-tonnage proxy |
| Units placed on the market per year, per market | client sales data | population-share apportionment |
| Markets and channels (own brand, importer, franchise, e-commerce) | client | presence weights |

What remains ours is what Atlas is actually good at: which laws apply, who the producer is, the
published fee schedules, and the deadlines.

## Architecture

```
client SKU sheet ──► normalise (materials.py) ──► per market:
                                                   1. producer status   (producer_attribution.py)
                                                   2. fee receipt       (build_receipt + producer_charge)
                                                   3. bans + deadlines  (bills, compliance_deadlines)
                                                   4. design levers     (feeSchedule.applyModulation)
                                               ──► Exposure Estimate page (/estimate, migration 056)
```

The receipt engine is the core. It already exists and is live: `producer_charge` (2,249 rows, each with
origin, payer, status and confidence), `fee_program` (85 program statuses with checked-on dates), and
`build_receipt()` in `app/synthesis/producer_charges.py`, which picks the rate in force on a date and
itemises it by payer and line type. The Snapshot estimator already multiplies units by item weight.

## What to take from the company scoring

| Piece | File | Use in the engine |
|---|---|---|
| Material vocabulary normalisation | `app/scoring/materials.py` | Map client material names onto the receipt's categories. Already shared. |
| Producer attribution rules | `app/scoring/producer_attribution.py` | Step 1: who owes in each market (brand owner, importer, franchisor), with thresholds and exemptions. The most valuable piece. |
| Penalty parsing | `app/scoring/stakes.py` (`parse_penalty`) | Show the non-compliance penalty next to the fee, as the Stakes panel did. |
| California SB 54 schedule | `app/scoring/ca_sb54_fees.py` | Already superseded by the encoded schedule in `lib/feeSchedule.ts` and `producer_charge`; retire the Python copy once nothing reads it. |
| Pending-law likelihood | `app/scoring/engine.py` (`LIKELIHOOD_MAP`) | Optional: weight bills that aren't law yet in a "coming" section. Never mixed into the fee total. |
| Brief generator | `app/scoring/interpreter.py` | Optional: a drafted narrative per market, reviewed by a person before it goes to the client. |

## What to drop

- The revenue-to-tonnage proxy and the seeded company volumes (`data/seed/target_companies.json`).
- Category benchmark fees (`CATEGORY_BENCHMARKS` in `cost_estimator.py`). A market without a published
  rate shows "no published rate" and the program status, never a benchmark.
- Population-share apportionment (`_STATE_POPULATION_SHARE` in `stakes.py`). Clients give per-market units.
- The 0–100 composite score and the nightly precomputation. Exposure is computed per engagement, on demand.

## Every number carries its basis

Each line on the receipt is labelled with where its parts came from: the rate's origin and confidence
(published schedule, law text, web-checked), and whether each input was client-supplied or a typical value.
A total that includes any typical value is shown as a range and says so.

## Coverage today

| Category | What the engine can price |
|---|---|
| Packaging | about 31 markets on published tariffs or coded schedules; 52 with some rate |
| Textiles | France, Netherlands |
| Electronics, batteries, other streams | directional only: the law and the PRO are known, rate tables mostly aren't |

Known gaps: Spain 2026 Ecoembes, Korea, Ontario (portal-only); SI, MT, CY, SK, GR, RO and DK don't
publish rates.

## Design levers

`applyModulation()` in `lib/feeSchedule.ts` already prices eco-modulation where a program publishes it
(California SB 54, UK pEPR RAM red/green multipliers, Citeo bonus/malus). The missing piece is ranking:
for each component, re-price the SKU under each alternative the program rewards (mono-material,
recycled content, lighter weight) and list the savings. That is the one new calculation in this engine.

## Build order

1. A SKU input schema and an admin form on `/admin/estimates` that accepts the client's sheet.
2. A server-side receipt per SKU and market, reusing `build_receipt()` and producer attribution.
3. Labels on every line for the basis and confidence of each input and rate.
4. Bans and deadlines per market from the corpus, filtered to the SKU's materials.
5. Design-lever ranking where modulation is published.
6. Render into the existing `/estimate` client page.

## Open questions

- Do we show pending bills' likely fees, or only list them?
- Currency: totals per currency (as the Snapshot does), or converted at a stated date?
- Does the client see the confidence labels, or only the analyst?

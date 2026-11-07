# Design Guide: review recording, material/product filters, Studio integration

**Status:** Phases 0–2 shipped 2026-11-07 (commit 0636b2d, rev signalscout-api-00244), packaging-first. Phase 3 (Studio) not started.
**Date:** 2026-11-07.

## Decisions (founder, 2026-11-07)

- The filterable guide is members-only: it uses the existing `design_guide` capability, the same
  audience as the static guide it replaces.
- Build it around packaging first. Product signals (electronics, batteries, textiles) are tagged
  `product` and stay out of the guide for now.
- The static HTML guide is retired: `app/static/design_guide.html`, `GET /design-guide/full`,
  `scripts/build_design_guide.py` and `scripts/render_design_guide.py` are removed.

## What was built

- Migration `053_design_signal_review_and_scope.py`. `app/synthesis/design_store.py` gives the
  persist step an upsert that preserves reviews; `synthesize_design_principles.py` uses it.
- `app/synthesis/design_scope.py` and `scripts/tag_design_signal_scope.py` add grounded scope tags.
  The dry run over all 2,163 prod signals gave 1,251 product, 769 packaging and 143 both. Among the
  912 packaging signals, 495 are general, 143 material-specific and 274 form-specific; 80 tags were
  dropped for missing evidence. Output is in `tmp/design_scope_tags.json`, to be applied with
  `--apply --from-json` after 053 deploys.
- `app/synthesis/design_filter.py` and `GET /design-guide/principles` serve the members' guide.
- `app/api/admin_design.py` and the "Design guide review" tab in /admin record reviews.
- The front end is `components/design-guide/FilterableGuide.tsx`, wired into `/design-guide` for
  members; non-members keep the teaser deck.
- Tests: `tests/test_synthesis/test_design_guide_filters.py`.
- Deferred from Phase 1: threshold normalization, and adding packaging to `bill_product_coverage`.
- Cost panel ("What it can cost", 2026-11-07): `app/synthesis/design_costs.py` reads each cited law's
  `penalties`, `fee_amounts` and `eco_modulation` from `compliance_details` and returns them per
  market with the guide; `CostPanel.tsx` shows them, plus a per-principle fees line from
  penalized/rewarded signals. These are law-level facts: a penalty is the law's maximum for any
  violation. Reviews live in `law_cost_review` (migration 054), never in `compliance_details`, so
  re-extraction can't wipe them. An approval lapses if re-extraction changes the figures; corrections
  and rejections stand. Admin: `app/api/admin_costs.py` and the "Cost review" tab in /admin. At
  build time the queue held 269 figures across 175 laws.

## Why

The design guide (/design-guide) is generated from `bill_design_signal`. On prod that table holds 2,163
design actions from 605 laws in 46 jurisdictions. Three problems block using it as practical design
guidance across EPR jurisdictions:

1. **Reviews aren't recorded anywhere.** The founder reviewed the guide several times, but every row
   is still `reviewed = false`, and no UI or endpoint can set the flag. `synthesize_design_principles.py
   --persist` also deletes and re-inserts rows, so any flag set by hand would be lost on the next run.
2. **The guide can't be filtered by material or product.** A signal has a lever and an obligation type
   but no material or product of its own. The only material tag lives on the law
   (`bills.material_categories`), and 384 of the 605 laws cover more than one material. Filtering by
   the law's tag would show a battery-removability rule under "plastic packaging".
3. **The guide and the Packaging Studio don't share data.** The Studio prices packages against
   `lib/feeSchedule.ts` and checks compliance against `/compliance/pathways` (join this PRO, register,
   deadlines). It never shows which design choices a law requires, bans or rewards for the package
   being built.

Measured on prod (2026-11-07):

| | count |
|---|---|
| design signals / laws / jurisdictions | 2,163 / 605 / 46 |
| signals marked reviewed | 0 |
| signals with a numeric threshold | 373 |
| signal laws covering more than one material | 384 |
| signal laws that also have `bill_product_coverage` rows | 179 |
| packaging rows in `bill_product_coverage` | **0** (the taxonomy covers only electronics, batteries and textiles) |

## Phase 0: record reviews (do first; every later phase rewrites signals)

**Make the persist step non-destructive.**
- Give each signal a stable key: `(bill_id, lever, sha1(normalized source_excerpt))`.
- `persist_signals` upserts on that key instead of TRUNCATE+INSERT.
- A row the new run no longer produces gets `superseded_at` set instead of being deleted.
- Review fields on existing rows are never overwritten.

**Migration on `bill_design_signal`:**
- `review_status` (`unreviewed | approved | corrected | rejected`)
- `reviewed_by`, `reviewed_at`
- `review_note`
- `corrected_action` (the reviewer's wording, shown in place of `design_action`)
- `signal_key`
- `superseded_at`
- Keep the existing `reviewed` boolean as a derived flag for current readers.

**Admin API and UI.** Follow the existing `/admin/outcomes` pattern in `app/api/admin.py`:
- `GET /admin/design-signals` with filters for lever, jurisdiction, status, `review_status` and law
  status (enacted first).
- `PATCH /admin/design-signals/{id}` to approve, correct or reject one signal.
- `POST /admin/design-signals/bulk` to approve every signal a guide section cites, so one guide
  review is one action.
- A "Design guide review" tab in `/admin`: queue sorted by enacted law, then jurisdiction. Each row
  shows the design action, the verbatim excerpt and a source link, with approve, correct and reject
  buttons.

**Backfilling past reviews.**
- The founder has reviewed the guide more than once, but we don't know which signals those reviews
  covered.
- Once the tab exists, use the bulk "approve this section's citations" action to record each section
  the founder is confident in.
- Before approving the recycling section, re-check the known extraction blur: CA SB-54's 65% is a
  recycling-rate target, not a recycled-content requirement.

**Surfacing.** The guide and the API show "reviewed" or "auto-extracted" per signal and per principle,
matching the transparency language on /methodology.

## Phase 1: tag each signal with its own scope

**New columns on `bill_design_signal`:**
- `scope`: `general` (applies to all packaging or products the law covers), `material` (applies only
  to the named materials) or `product` (applies only to named product types or packaging formats).
- `materials text[]`: the law's material vocabulary (`plastic_packaging`, `paper_packaging`, `glass`,
  `metals`, `batteries`, …).
- `product_forms text[]`: packaging formats. Start from the Studio's existing `PACKAGE_FORMS`
  (`bottle, jar, pouch, carton, can, tub, film, cap, box`) and add the items laws actually name:
  `cup, food_container, beverage_container, bag, cutlery, straw, tray, wrapper, label, closure`.
- `product_slugs text[]`: non-packaging products, reusing the `bill_product_coverage` taxonomy
  (`phones`, `ev_propulsion`, `clothing`, …).

**Packaging taxonomy.** Add a `packaging` category to the product taxonomy with the forms above, so
`bill_product_coverage` stops being electronics, batteries and textiles only. The Studio, the guide
and coverage then share one vocabulary.

**Tagging pass.**
- New script `scripts/tag_design_signal_scope.py`. Haiku tags the existing signals; it does not
  regenerate them, so design actions and reviews stay stable.
- Input per signal: `design_action`, `source_excerpt`, the law's `material_categories` and the law's
  covered products.
- Output must use the vocabulary above.
- **Grounding rule** (same spirit as `validate_signals`): a product or form tag is kept only if the
  excerpt names it or the law's covered-product list includes it. Otherwise the signal falls back to
  `material` or `general`. This keeps the guide from inventing product-specific rules.
- Leave approved and corrected signals as they are unless a reviewer edits their tags in the admin
  tab, which gets tag editing.
- Cost: about 2,200 short Haiku calls.

**Thresholds.** Convert the 373 `threshold_value`/`threshold_unit` pairs to a small set of canonical
units (`percent_recycled_content`, `percent_recycling_rate`, `ppm`, `grams`, `mm`, …). This lets the
guide show "strictest in your markets" for recycled content and similar requirements. It is also
where the SB-54 rate-vs-content blur gets fixed for good.

## Phase 2: filterable guide

**API:** `GET /design/principles?materials=&forms=&products=&markets=&scope=&law_status=`
- Returns principles aggregated per lever, each with general vs specific counts.
- The signals come back with citations, law status and review status.
- Gate it like `/compliance/fee-amounts`: free for a teaser region set, full breadth for Pro (to be
  decided, see below).

**Page:** `/design-guide` stays statically exported, so crawlers and no-JS readers get the current
teaser. Filtered data loads client-side, the same way `LiveBillStatus` does.
- Filter bar: material, packaging format or product, and markets (the same market picker as the
  Studio).
- Each principle card splits into **General principles** (apply to everything the law covers) and
  **Specific to {format or product}**. With no filter set, the card reads as it does today.
- A "Strictest in your markets" line where normalized thresholds exist.
- Each signal shows a reviewed or auto-extracted badge.
- Print CSS keeps the existing save-as-PDF path. The static Pro HTML guide
  (`app/static/design_guide.html`) is retired once the live page covers it, which removes the
  hand-maintained teaser numbers in `gen_teaser.py`.

## Phase 3: revise the Packaging Studio around the same data

The Studio already models the right inputs: package components, each with a form, material and
weight, plus the markets the package sells into. Phase 1's vocabulary is chosen to match those inputs
so the join is direct.

1. **Design requirements panel.** For the spec's markets × component materials × forms, list the
   signals that require, ban or reward something. Show them per component ("Cap: PVC banned in FR")
   and as package-wide general principles. Each one links to the law through the existing `BillModal`.
2. **Guard findings from design signals.** `lib/guard.ts` adds a design finding type next to the
   pathway findings. Banned materials or forms block. Required labeling or recycled content becomes
   a to-do. Rewarded items appear as opportunities. The findings go into the exported `packaging.yaml`,
   so `spec-sheet-guard` in CI enforces the same rules.
3. **Fees from the PRO reference.** Load `scripts/pro_fee_reference.py` (38 countries, 7 verified
   against primary sources; currently uncommitted) into `compliance_entity` plus a tariff table, per
   `docs/PRO_TARIFF_INGESTION_PLAN.md`. Feed it to `feeSchedule.ts` so the Studio prices more markets.
   Link each eco-modulation rule to its design lever (FR dark-plastic malus ↔ `design_for_recycling`),
   so "the cheapest honest swap" and "what the law requires" point the same way.
4. **One vocabulary everywhere.** The Studio's material palette and `PACKAGE_FORMS` become the
   canonical packaging vocabulary that the tagging pass and `bill_product_coverage` use.

## Sequencing

| Phase | Depends on | Size |
|---|---|---|
| 0 Review recording | — | about 2 days (migration, upsert persist, admin endpoints and tab) |
| 1 Scope tagging + packaging taxonomy + thresholds | 0 | about 2–3 days, including a spot-check of tags |
| 2 Filterable guide | 1 | about 2–3 days |
| 3a Studio design panel + guard findings | 1 (2's API) | about 3 days |
| 3b PRO reference → tariffs in the Studio | independent; can run in parallel | about 2–3 days |

## Open decisions

- Gating for `/design/principles`: should it follow the fee-amounts model (US free, world = Pro) or be
  fully free as an acquisition surface?
- Should the filterable guide include non-packaging products (electronics, batteries, textiles), or
  stay packaging-first with right-to-repair as its own section as it is today?
- Should the static Pro HTML guide be retired once the live page prints well?

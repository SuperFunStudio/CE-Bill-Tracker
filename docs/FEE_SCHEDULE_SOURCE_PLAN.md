# Atlas fee schedules: our own sourced, citable fee data

**Status:** plan for review, not built. **Date:** 2026-12-09.
**Builds on:** `PRO_TARIFF_INGESTION_PLAN.md` (Aug 2026 scoping) and `FEE_DATA_API_SPEC.md`.

## Goal

Every fee figure on the site links to a page on atlascircular.com. That page shows the rate as the
producer responsibility organization (PRO) or the law published it, says exactly where it came from
(document, page, retrieval date) and links to the PRO's own page. We keep a private copy of each
source document as evidence. We never link to third-party summaries, and we don't republish the
PRO's files.

Why now: the 2026-12-09 site review found that one card linked a third-party site (eprrates.com),
and that the Citeo page cited for our French rates contains no rates at all. Citeo publishes its
guide only as a download behind a form, so there was nothing public to link to.

## What exists today

| Piece | What it holds | Gap |
|---|---|---|
| `producer_charge` table (from `scripts/producer_charges_curated.py`) | One row per rate: amount or range, basis, currency, program year, status, confidence, `source_label`, `source_url`, `source_excerpt`, review flags | Provenance is a free-text label and a URL per row, with no document version, page, retrieval date or stored copy. The French Citeo rows cite a page without the figures. |
| `fee_program` table (`scripts/fee_programs_curated.py`) | Where each market's program stands, `checked_on`, `recheck_days` | Fine as is; it should point at the schedule it describes. |
| `source_watch` + daily poll (`app/alerts/source_watch.py`) | Fingerprints pages, flags changes | Not yet pointed at PRO rates pages. |
| Fee recheck reminder (`app/alerts/fee_recheck.py`) | Emails admins when a `fee_program` row is due a recheck | Works per program, not per document. |
| UI: "How your fees add up" (`FeeBills`), the dashboard fees, Design Guide facts | Read `producer_charge`; facts are hand-written in `data/designGuideFees.ts` | No page of ours to link to, so each links straight to the source. |

## Proposal

### 1. A `fee_schedule` record per published document

One row per document a PRO or authority publishes. Fields:

- **Publisher:** PRO or authority, and `compliance_entity` id where we have one.
- **Coverage:** jurisdiction, category, program year, effective dates.
- **Document:** title as printed, language.
- **Links:** the publisher's page the document is reached from (what we link to), the document URL
  when it's public, and access (`public`, `form`, `login`).
- **Retrieval:** date retrieved, file hash, private storage path.
- **Checks:** verified by, verified on, and the law that sets up the program (`bill_id`).

Each `producer_charge` row gains `schedule_id`, `page` and `printed_label` (the line exactly as the
document prints it, e.g. "6.7.2 Other PVC"). A rate shown on the site must have a schedule and a page.

### 2. A private archive, not a public mirror

Source files go to a private Cloud Storage bucket, named by hash. They are our evidence for a
dispute or an audit, and let us re-check a figure after the PRO replaces the file. We publish the
figures with a precise citation, which is normal practice and doesn't copy the document. Files
behind a form (Citeo) are never made public.

### 3. Public pages on atlascircular.com

- `/fees/`: every schedule we hold, by country and product, with year and last check.
- `/fees/[country]/[pro]/[year]/`: the rates as published, keeping the PRO's own categories and
  units. Also: what the rates are for (weight fee, per-unit fee, eco-modulation), the law behind
  the program, the citation ("Citeo, 2027 rate guide for household packaging, p. 27, retrieved
  Dec 9, 2026"), a link to the PRO's page, and the previous year for comparison.
- Every fee figure on the site links here: the landing and dashboard cards, Design Guide facts,
  "How your fees add up", deep dives, Exposure Estimates.
- In the sitemap, with schema.org `Dataset` markup. Open to everyone, in line with "no paid
  gates; sign-in only guards breadth".

### 4. Change checks

- A `source_watch` entry for each schedule's publisher page.
- When a page changes, admins get one email: "Citeo rates page changed; 2027 guide on file,
  hash …". The recheck reminder also runs per schedule, not only per program.
- A new year's document becomes a new schedule. The old one stays, marked as superseded.

### 5. Verification before publishing

Extract the tables with `pypdf` (already in the venv), with model help for messy layouts. A person
then checks each figure against the page; only then is the row marked `reviewed`. Unreviewed rows
never show publicly. This is the step that would have caught the Citeo citation.

## First batch (packaging, where we already hold rates)

| Market | Publisher | Document | Access |
|---|---|---|---|
| France | Citeo | 2027 rate guide, household packaging (you supplied it, 2026-12-09) | form |
| France | Citeo Pro | 2026 offer and rates (professional packaging, from 2027) | to check |
| Finland | Suomen Pakkaustuottajat (invoiced by Rinki) | 2026 and 2027 price lists | public PDF |
| Belgium | Fost Plus | 2026 rates | to check |
| Luxembourg | Valorlux | 2026 Point Vert rates | to check |
| Austria | ARA | 2026 tariff | to check |
| Spain | Ecoembes | 2026 prices | to check |
| US: Oregon, Colorado | Circular Action Alliance | 2026/2027 fee schedules | public PDF |
| US: Washington | Circular Action Alliance | 2027 early fees (published Oct 1, 2026) | public PDF |
| UK | PackUK / Defra | pEPR 2026/27 base fees | public |

That's about 14 documents. The existing French Citeo rows are re-sourced first, because they
currently cite a page without the figures.

## Phases

1. **Schema and archive:** add `fee_schedule`, the new `producer_charge` columns, a private
   bucket and loader support. Re-source France (Citeo 2027) and Finland (SPT). Point the site's
   fixed facts at them.
2. **Public pages:** `/fees/` and the schedule pages. Switch every fee link on the site to them.
3. **Rest of the first batch:** Fost Plus, Valorlux, ARA, Ecoembes, CAA and the UK, each
   verified page by page.
4. **Watching:** source-watch entries and per-schedule rechecks.
5. **Later, optional:** non-packaging schedules (Refashion textiles, WEEE, batteries,
   mattresses), and the data-licensing API from `FEE_DATA_API_SPEC.md` built on the same table.

## Decisions for you

1. **URL and name:** `/fees/…` and "Fee schedules"? Or nest them under country profiles?
2. **Form-gated files (Citeo):** do you agree we keep a private copy and publish only figures and
   citations?
3. **Scope of phase 1:** France and Finland only, or the whole first batch before going public?
4. **Old unverified rows:** hide them from the site until re-verified, or show them labelled
   "unverified"?

## Risks

- **Annual churn:** most schedules change every January, and some mid-year. The change checks and
  dated schedules handle this, but someone has to verify each new document.
- **Terms of use:** a few PROs restrict reuse of their documents. Publishing figures with a
  citation is usually fine; check each publisher's terms when adding it.
- **False precision:** rates are only part of what a producer pays (eco-modulation, per-unit
  components, minimum fees). Each page says what the rates cover and what they don't, as the site's
  fee lines already do.

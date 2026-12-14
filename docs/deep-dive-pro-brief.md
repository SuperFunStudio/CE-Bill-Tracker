# Deep dive: compliance route pass (who producers join or pay)

> **Before you search the web, read "Sources and checks for every pass" in `docs/deep-dive-process.md`.** In short:
> (1) start from other dives' records and `data/deep_dives/sources.json` (law hosts and official scheme registers);
> (2) search our own corpus (`https://api.atlascircular.com/bills/search?q=…&regions=XX`, full text at `/bills/{id}/text`);
> (3) use the repo's law-API clients for blocked portals (`docs/deep-dive-law-apis.md`: Légifrance, retsinformation, AU/CA states, FAOLEX…);
> (4) save PDFs and extract them locally; a table printed as an image is readable: save it and open it with the Read tool;
> (5) confirm the text is the current consolidated version, not a repealed or replaced one.
> Don't mark a row unverifiable until you've tried these. In your reply, list any client that failed or lacked the law you needed.

The sweep records what a law covers. This pass records the other half: **how a producer complies in
practice**: which producer responsibility organization (PRO) they join, whether they pay a state fund, or
whether they file their own plan. Run it once per dive for jurisdictions whose route is missing. From
2026-12-13 the base sweep brief (`docs/deep-dive-sweep-brief.md`, `route` field) captures this up front,
so later dives shouldn't need a separate pass.

## Inputs

Your slice: `c:/Users/kenny/SignalScout/tmp/deep_dive/pros/p_<group>.json`. Each entry has the
jurisdiction key and name, its verdict, `paid_by` and up to four rules with their sources. Those clues
often already name the system. Confirm them from an official source; don't take them on trust.

## Method

1. **Look for the regulator's list of approved schemes first.** Most systems publish one: a ministry
   list of approved PROs, a register of compliance schemes, or a US state program page that names
   the approved plans. One fetch often settles the whole jurisdiction.
2. Then the PRO's own site, only to confirm the name, what it takes and its URL.
3. Secondary sources (consultancies, news) only as a lead. Mark `source_kind: "secondary"` and
   `confidence: "low"` if that is all you have.

Fetch before you search. Spend at most about 2 searches per jurisdiction. Your total budget is in your
task. Don't download or read long PDFs end to end; read the list or table you need.

## What to record

One object per jurisdiction, in the same order as your slice:

```json
{
  "key": "FR",
  "dive": "electronics",
  "route": {
    "system": "pro_competing | pro_single | state_run | individual_plans | mixed | none | unclear",
    "pros": [
      {"name": "ecosystem", "role": "pro | clearinghouse | state_body | register",
       "products": "household and professional EEE, lamps", "url": "https://www.ecosystem.eco"}
    ],
    "pro_count": 3,
    "must_join": "yes | yes_or_individual | no",
    "official_list_url": "regulator's list of approved schemes, or null",
    "register": "where producers register, if not the PRO, e.g. stiftung ear, the state agency",
    "source_url": "primary URL for the above",
    "source_kind": "law | regulator | pro | secondary",
    "notes": "anything a producer needs to know, e.g. B2B equipment has its own schemes"
  },
  "confidence": "high | medium | low",
  "checked_on": "2026-12-13"
}
```

Meanings:
- `pro_competing`: several approved PROs compete for producers (most of the EU, the UK).
- `pro_single`: one PRO (or one per product stream) by law or in practice, e.g. a Canadian
  province's single steward agency.
- `state_run`: a state body or fund collects the money and runs or contracts collection: Taiwan's
  Recycling Fund, Hungary's product fee, Washington's Materials Management and Financing Authority
  (a state-chartered body). Record the body in `pros` with `role: "state_body"`.
- `individual_plans`: each manufacturer files its own plan or meets its own target, usually through
  a recycler. Most US e-waste states. Name a shared or default plan if the state has one.
- `mixed`: different routes for different products, e.g. a single PRO for TVs and individual plans for
  solar panels. Explain in `notes`.
- `none`: the rule binds producers but there is no collective route (only a landfill ban or a RoHS
  limit, say).
- `unclear`: couldn't establish it; say what you tried in `notes`.

Name every approved PRO when there are 6 or fewer. Above that, name the largest 3–5, give `pro_count`
and link the official list. A register that isn't a PRO (Germany's stiftung ear, a US state agency)
goes in `register`, not `pros`. Separate PROs for lamps, solar panels or batteries inside a device all
count. Note which products each takes.

Write `c:/Users/kenny/SignalScout/tmp/deep_dive/pros/p_<group>_routes.json` as you go, every few
jurisdictions, so partial work survives a cut-off. If the file already exists, keep its entries and
continue from the first key that is missing.

When done, reply in at most 150 words:
- counts by `system`;
- any place where the slice's clues were wrong;
- any official list you could not open, with its URL.

## Check pass (low-confidence routes)

A second agent rechecks routes the first pass marked `confidence: "low"`. Input:
`tmp/deep_dive/pros/c_<group>.json`, which holds the first pass's entries unchanged. For each one:

- Try to reach an **official** source the first pass didn't: the regulator's list of approved
  schemes, the gazette or law text, a ministry register, or a national statistics or EPR report.
  Try another language version, the site's search page, or an archived copy (web.archive.org).
- Correct anything the official source contradicts. Raise `confidence` only on an official source.
- If you can't do better, **copy the entry unchanged**. Don't lower it, and never invent PRO names
  or URLs. A URL you haven't seen load goes in `notes` as unconfirmed, not in `url`.
- Add `"check": "confirmed | corrected | unchanged"` and `"check_note"` (one sentence: what you read)
  to each entry.

Write `tmp/deep_dive/pros/c_<group>_routes.json` as you go, every few entries, in input order. It is
read after the first pass, so it wins. Reply in at most 120 words: counts by `check`, the corrections,
and lists still unreachable.

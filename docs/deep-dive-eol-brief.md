# Deep dive: end-of-life pass (how collected products must be managed)

> **Before you search the web, read "Sources and checks for every pass" in `docs/deep-dive-process.md`.** In short:
> (1) start from other dives' records and `data/deep_dives/sources.json` (law hosts and official scheme registers);
> (2) search our own corpus (`https://api.atlascircular.com/bills/search?q=…&regions=XX`, full text at `/bills/{id}/text`);
> (3) use the repo's law-API clients for blocked portals (`docs/deep-dive-law-apis.md`: Légifrance, retsinformation, AU/CA states, FAOLEX…);
> (4) save PDFs and extract them locally; a table printed as an image is readable: save it and open it with the Read tool;
> (5) confirm the text is the current consolidated version, not a repealed or replaced one.
> Don't mark a row unverifiable until you've tried these. In your reply, list any client that failed or lacked the law you needed.

The sweep records what a law covers, and the route pass records who producers join or pay
(`docs/deep-dive-pro-brief.md`). This pass records the third part: **what must happen to products once
collected**. That covers treatment standards, who may recycle them, export limits, targets, disposal
bans, reuse priority and downstream reporting. Run it once per dive for jurisdictions where `eol` is
missing. From 2026-12-13 the base sweep brief asks for `eol` up front.

## Inputs

Your slice: `c:/Users/kenny/SignalScout/tmp/deep_dive/eol/e_<group>.json`. Each entry has the jurisdiction
key and name, its verdict, its compliance route, and its rules with their sources. Start from those
sources: the end-of-life duties usually sit in the same law, in its sections on recyclers, treatment,
export, targets or reporting.

## Method

1. Read the law or regulation already cited: its recycler, treatment, export, target and reporting
   sections. Then the regulator's guidance page.
2. **EU and EEA members:** the WEEE Directive 2012/19/EU is the baseline. It covers collection target
   65% of average weight placed on market (or 85% of WEEE generated), recovery and recycling targets by
   category (Annex V), selective treatment (Annex VII), and export only with proof of equivalent
   treatment (Art. 10). Record the baseline briefly and spend effort on what the member adds, e.g. a
   mandatory EN 50625 standard, a recycler certification, higher targets, a reuse quota.
3. **US states:** look for recycler standards in the statute: R2 or e-Stewards certification,
   registration with the agency, "no export to developing countries" clauses, and reporting on
   downstream vendors.
4. Secondary sources only as a lead, marked `source_kind: "secondary"`, `confidence: "low"`.

Fetch before you search. Spend at most about 2 searches per jurisdiction. Your total budget is in your
task. Read the sections you need, not whole PDFs.

## What to record

One object per jurisdiction, in slice order:

```json
{
  "key": "US-MN",
  "dive": "electronics",
  "eol": {
    "treatment_standard": null,
    "recycler_requirement": "certified | licensed | registered | none",
    "recycler_detail": "recyclers must be R2 or e-Stewards certified, or follow equivalent practices",
    "export": "banned | restricted | basel_only | no_rule",
    "export_detail": "",
    "targets": [{"kind": "collection", "value": "80% of weight of covered products sold", "applies_to": "video display devices", "from": "2007"}],
    "disposal_ban": "landfill | incineration | both | none",
    "reuse_priority": null,
    "reporting": "recyclers report pounds received and processed each year",
    "source_url": "https://www.revisor.mn.gov/statutes/cite/115A.1318",
    "source_kind": "law | regulator | pro | secondary",
    "notes": ""
  },
  "confidence": "high | medium | low",
  "checked_on": "2026-12-13"
}
```

Meanings:
- `recycler_requirement`:
  - `certified`: a named third-party standard is required (R2, e-Stewards, WEEELABEX, EN 50625
    conformity, ISO 14001).
  - `licensed`: a government permit or licence to treat e-waste is required.
  - `registered`: registration only, no permit.
  - `none`: no requirement found.
- `export`:
  - `banned`: export of e-waste is prohibited, or prohibited to non-OECD countries.
  - `restricted`: export is allowed only with conditions in this law (equivalent treatment, notice,
    proof).
  - `basel_only`: only the general Basel Convention or hazardous-waste shipment rules apply.
  - `no_rule`: nothing found.
- `targets`: only targets the law sets, with their numbers. A US state goal by weight counts.
- `disposal_ban`: a ban on landfilling or incinerating the covered products.
- Use null for anything the law doesn't address. Don't infer.

Write `c:/Users/kenny/SignalScout/tmp/deep_dive/eol/e_<group>_eol.json` as you go, every few jurisdictions.
If it already exists, keep its entries and continue from the first missing key.

When done, reply in at most 150 words:
- counts by `recycler_requirement` and by `export`;
- the most demanding regimes you found;
- any law text you couldn't open, with its URL.

## Check pass (low-confidence entries)

A second agent rechecks entries marked `confidence: "low"`. Input: `tmp/deep_dive/eol/k_<group>.json`.
Reach an official source the first pass didn't. Correct what it contradicts, and raise confidence only on
an official source. If you can't do better, copy the entry unchanged. Add `"check": "confirmed |
corrected | unchanged"` and `"check_note"`. Write `tmp/deep_dive/eol/k_<group>_eol.json`. It is read
after the first pass, so it wins.

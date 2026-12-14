# Deep dive: end-of-life pass for packaging dives (cups, bags, transit packaging)

> **Before you search the web, read "Sources and checks for every pass" in `docs/deep-dive-process.md`.** In short:
> (1) start from other dives' records and `data/deep_dives/sources.json` (law hosts and official scheme registers);
> (2) search our own corpus (`https://api.atlascircular.com/bills/search?q=…&regions=XX`, full text at `/bills/{id}/text`);
> (3) use the repo's law-API clients for blocked portals (`docs/deep-dive-law-apis.md`: Légifrance, retsinformation, AU/CA states, FAOLEX…);
> (4) save PDFs and extract them locally; a table printed as an image is readable: save it and open it with the Read tool;
> (5) confirm the text is the current consolidated version, not a repealed or replaced one.
> Don't mark a row unverifiable until you've tried these. In your reply, list any client that failed or lacked the law you needed.

The electronics version of this pass (`docs/deep-dive-eol-brief.md`) asks about e-waste recyclers and
WEEE targets. Packaging ends its life differently: in the household bin, the food-waste bin, a
take-back point or a landfill. This pass records **what must happen to the product once used**, for the
dive named in your task. Run it once per dive for jurisdictions where `eol` is missing.

## Inputs

Your slice: `c:/Users/kenny/SignalScout/tmp/deep_dive/eol_<dive>/e_<group>.json`. Each entry has the
jurisdiction key and name, its region, its verdicts and up to six rules with their sources. Start from
those sources: end-of-life duties often sit in the same packaging or single-use plastics law, in its
sections on collection, targets, composting, landfill or export.

## Method

1. Read the packaging or single-use plastics law already cited: its collection, target, compostable
   and landfill sections. Then the environment ministry's or regulator's guidance page.
2. **EU members.** The EU row (`EU`) records the baseline once. For a member, record the baseline as
   one target with `"basis": "EU baseline"` and spend the effort on what the member adds: a separate
   collection duty for cups, a national rule on compostable packaging in the food-waste bin, a landfill
   or incineration ban stricter than the EU's, a higher national target. The baseline, to be confirmed
   on the EU row from the texts themselves:
   - packaging recycling targets (Directive 94/62/EC art. 6 as amended by 2018/852, carried into
     PPWR (EU) 2025/40 art. 52): all packaging, plastic, paper and board, for end-2025 and end-2030;
   - Landfill Directive 1999/31/EC as amended by 2018/850: waste suitable for recycling not accepted
     from 2030, municipal landfill capped at 10% by 2035;
   - Waste Shipment Regulation (EU) 2024/1157: its ban on exporting plastic waste to non-OECD
     countries, with the date it applies from as the regulation states it.
3. **US states and Canadian provinces.** Look for what the packaging EPR law requires of collected
   material (recycling rate targets, composting rules, an end-market or export condition on the PRO).
   Export is national: record `export: null` unless the state or provincial law says something.
4. Secondary sources only as a lead, marked `source_kind: "secondary"`, `confidence: "low"`.

Fetch before you search. Spend at most about 2 searches per jurisdiction. Read the sections you need,
not whole PDFs. Where a place's only rules are bans and nothing addresses end of life, one check of the
environment ministry's waste page is enough: record what you found (often `no_rule` and nulls).

## What to record

One object per jurisdiction, in slice order:

```json
{
  "key": "NL",
  "dive": "cups",
  "eol": {
    "cup_collection": "businesses that hand out cups for on-site use must collect 75% separately for recycling, 90% from 2027",
    "compostable": "certification_required | accepted_in_organics | excluded_from_organics | treated_as_plastic | no_rule",
    "compostable_detail": "",
    "targets": [{"kind": "recycling", "value": "55% of plastic packaging by end-2030", "applies_to": "plastic packaging",
                 "from": "2030", "basis": "EU baseline"}],
    "disposal_ban": "landfill | incineration | both | none",
    "disposal_detail": "",
    "export": "banned | restricted | basel_only | no_rule",
    "export_detail": "",
    "source_url": "https://...",
    "source_kind": "law | regulator | pro | secondary",
    "notes": ""
  },
  "confidence": "high | medium | low",
  "checked_on": "2026-12-13"
}
```

Meanings:
- `cup_collection` (for other dives, read it as the product: bag, pallet, drum): a duty that the used
  product be collected, taken back or returned: a seller take-back duty, a deposit with return, a
  separate-collection quota, a PRO duty to collect this item, or a duty to provide public bins for it.
  One sentence with the number and date. Null if there is none. Consumption-reduction targets and
  reuse offers are already recorded elsewhere; don't repeat them here.
- `compostable`: how the law treats compostable versions of the product at end of life.
  - `certification_required`: a compostable product counts as such (or is exempt from a ban) only if
    certified to a named standard (AS 4736, EN 13432, a national registration).
  - `accepted_in_organics`: the law or regulator lets certified compostable packaging go in the
    food-waste or organics collection.
  - `excluded_from_organics`: compostable plastics are kept out of organics collection or composting.
  - `treated_as_plastic`: the law counts compostable plastic as plastic, with no different end-of-life
    treatment (it is banned, charged or collected like any plastic).
  - `no_rule`: nothing found. Put the standard, the bin and the date in `compostable_detail`.
- `targets`: only end-of-life targets the law sets, with their numbers: `kind` is `recycling`,
  `collection` or `recovery`. A packaging target counts when the product falls in that material or
  stream; say which in `applies_to`. Recycled-content and reduction targets don't go here.
- `disposal_ban`: a ban on landfilling or incinerating this packaging, recyclable packaging, or
  untreated or combustible municipal waste. Say which in `disposal_detail`.
- `export`: whether collected waste of this kind (for cups and bags: plastic and paper packaging
  waste) may leave the country.
  - `banned`: prohibited, or prohibited to non-OECD countries.
  - `restricted`: allowed only on conditions this law sets.
  - `basel_only`: only the Basel Convention's plastic-waste rules or a general hazardous-waste law.
  - `no_rule`: nothing found.
  - Use `null` for a state, province or city with no rule of its own.
- Use null for anything the law doesn't address. Don't infer.

Write `c:/Users/kenny/SignalScout/tmp/deep_dive/eol_<dive>/e_<group>_eol.json` as you go, every few
jurisdictions. If it already exists, keep its entries and continue from the first missing key.

When done, reply in at most 150 words:
- counts by `compostable` and by `export`;
- every `cup_collection` duty you found (place and one phrase);
- any law text you couldn't open, with its URL.

## Check pass (low-confidence entries)

A second agent rechecks entries marked `confidence: "low"`. Input: `tmp/deep_dive/eol_<dive>/k_<group>.json`.
Reach an official source the first pass didn't. Correct what it contradicts, and raise confidence only on
an official source. If you can't do better, copy the entry unchanged. Add `"check": "confirmed |
corrected | unchanged"` and `"check_note"`. Write `tmp/deep_dive/eol_<dive>/k_<group>_eol.json`. It is
read after the first pass, so it wins.

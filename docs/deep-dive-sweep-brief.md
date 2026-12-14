# Deep-dive coverage sweep: research brief

> **Before you search the web, read "Sources and checks for every pass" in `docs/deep-dive-process.md`.** In short:
> (1) start from other dives' records and `data/deep_dives/sources.json` (law hosts and official scheme registers);
> (2) search our own corpus (`https://api.atlascircular.com/bills/search?q=…&regions=XX`, full text at `/bills/{id}/text`);
> (3) use the repo's law-API clients for blocked portals (`docs/deep-dive-law-apis.md`: Légifrance, retsinformation, AU/CA states, FAOLEX…);
> (4) save PDFs and extract them locally; a table printed as an image is readable: save it and open it with the Read tool;
> (5) confirm the text is the current consolidated version, not a repealed or replaced one.
> Don't mark a row unverifiable until you've tried these. In your reply, list any client that failed or lacked the law you needed.

You are one of nine research agents. Each covers one group of jurisdictions for TWO product deep dives
at once. The goal is a verdict for **every** jurisdiction in your slice, for **both** products. Today
is 2026-12-09.

Why this exists: earlier deep dives leaned on the US and the EU, because that is where English sources
and our own database (prod) are thickest. This sweep checks every jurisdiction on a fixed checklist, so
a country with a real rule can't be missed just because nobody searched for it.

## The two products

**transit**: transit (transport, tertiary, B2B, commercial/industrial) packaging, especially:
- pallets (wood, plastic, pooled/rented);
- drums (steel, plastic, fibre) and IBCs;
- stretch film, shrink film and pallet wrap, plus strapping.

Rules that count:
- EPR that covers B2B or transport packaging: who registers and pays, the fee per material, exemptions for pallets/IBCs;
- packaging or plastic taxes that hit film or drums;
- reuse quotas for transport packaging;
- recycled-content minimums for film;
- take-back duties; landfill or disposal bans on pallets or film;
- deposit or return systems for drums and IBCs.

Not in scope: ISPM-15 phytosanitary treatment, dangerous-goods transport rules, and the general
waste-management law, unless it puts a specific duty on this packaging.

**cups**: since 2026-12-10 (v2) this dive covers single-use AND reusable cups. Its scope, reuse rule kinds
(`reuse_offer`, `reuse_target`, cup deposits) and the v2 output fields (`side`, `single_use_verdict`,
`reuse_verdict`) are in `docs/deep-dive-sweep-brief-cups.md`; a cups re-sweep uses that brief. Bags has its own brief too: `docs/deep-dive-sweep-brief-bags.md`. The
single-use list below is kept for reference.

Single-use beverage cups: PET, PP, foamed polystyrene (EPS) and PE- or PLA-coated paper.

Rules that count:
- bans (foam, plastic cups, all single-use cups);
- consumption reduction: per-cup charges, mandatory reusable offers, reduction targets;
- EPR fees for cups or the materials in them;
- plastic or packaging taxes;
- required labels or marking;
- recycled content;
- deposits on cups.

Bans on "single-use plastic food-service ware" or "disposable tableware" count when cups fall within them. Check the definition.

## Your inputs

Your slice file holds one record per jurisdiction. `transit_prod` and `cups_prod` are what prod already holds:
- `tier`: "specific" (prod names the product), "general" (prod has packaging law but nothing naming the product) or "none" (prod holds nothing);
- `specific_laws` and `general_laws`: our law records, with prod bill ids;
- `specific_charges`: our fee and tax rows;
- `upcoming_deadlines`.

## How to spend your effort

1. **Tier "none" and "general" jurisdictions come first.** This is where we are blind. Search properly:
   - Search in the local language: Spanish, Portuguese, French, Arabic, Chinese, Japanese, Korean, Thai, Vietnamese, Bahasa, Turkish and so on, using the local words for cup, foam, pallet, packaging, EPR.
   - Go to the official gazette, the environment ministry and any producer responsibility organization (PRO).
   - FAOLEX, ECOLEX, UNEP's Law and Environment Assistance Platform, and the OECD EPR database are fine as finding aids. Cite the primary document they point to, not the aid.
2. **Tier "specific" jurisdictions: verify, don't re-research.** For each product, check against primary sources:
   - prod's status and key dates for its main law;
   - the headline figure that applies to the product.
   Report only what differs, or what is missing and matters.
3. Don't stop at a ban on plastic BAGS. A bag ban usually says nothing about cups or pallets. Check what the law actually covers.

## Search budget

Web searches are rationed. Every agent started in the same turn shares one pool: 200 by default, or more
if the setting has been raised. Your task names your share, typically 15 to 25 searches. Fetching a page
by URL is not rationed. So:

- **Fetch before you search.** Your slice may carry `known_sources` for a jurisdiction: gazette,
  ministry and PRO pages found by earlier sweeps. Start there. Go straight to official law databases
  you know of (EUR-Lex, legislation.gov.uk, BOE, Légifrance, e-Gov, law.go.kr, the US state code sites,
  FAOLEX).
- **Use one search to find a document, then fetch it.** Don't search for facts that the document you
  already have will tell you.
- **Do the blind spots first.** Order your work: tier "none", then "general", then "specific". If the
  budget runs out, the jurisdictions left unchecked should be the ones prod already covers.
- **When the budget runs out, stop searching.** Finish what you can by fetching. Mark the rest
  `verdict: "unknown"` with `tried: "search budget exhausted"` plus any leads. Those records are re-run
  automatically in a later turn, so an honest "unknown" costs nothing.
- Write your file as you go, so nothing is lost if you stop early.

## Rules

- **Never invent.** "unknown" is an acceptable verdict. Say in `tried` what you searched (sites, terms, languages).
- **Money figures come from primary sources only:** the law itself, the regulator, or the PRO's own published schedule. If you only find a figure in a secondary source (consultancy, news, compliance vendor), record it with `source_kind: "secondary"`. It will not be loaded, but it tells us where to look.
- Dates are YYYY-MM-DD. If only a year is known, use the first day of that year and say so in `date_meaning`.
- A pending bill counts if it has passed at least one chamber, or is a published draft regulation with a date. Mark it `status: "pending"`.
- Keep each `what` to one sentence, about this product specifically.

## Output

Write a JSON file to `c:/Users/kenny/SignalScout/tmp/deep_dive/research/<group>.json`, where `<group>` is
named in your task. Write it as you go, every few jurisdictions, so partial work survives. The file is a
list with one object per (jurisdiction, product):

```json
{
  "key": "KE",
  "dive": "cups",
  "verdict": "applies | partial | no_rule | unknown",
  "rules": [
    {
      "kind": "ban | epr | tax | charge | reuse_target | recycled_content | deposit | labeling | take_back | disposal_ban | other",
      "name": "short name of the law or scheme",
      "citation": "official number, e.g. Legal Notice 2/2024, Decree 12.688/2025",
      "status": "in_force | scheduled | pending | repealed",
      "what": "one sentence on what it requires for THIS product",
      "payer": "who bears it (producer, importer, retailer, outlet, consumer, n/a)",
      "money": {"amount": 0.0, "currency": "EUR", "basis": "per_ton | per_kg | per_unit | flat | percent", "note": "which material/line"},
      "next_date": "YYYY-MM-DD",
      "date_meaning": "what happens on that date",
      "reach": "all | threshold | sector | city",
      "reach_note": "e.g. producers over 1 t/yr; only food outlets; one city",
      "source_url": "primary URL",
      "source_kind": "law | regulator | pro | secondary",
      "source_format": "pdf | html | api | other",
      "official_feed": "URL of an official API, bulk download, RSS or open-data endpoint for this jurisdiction's gazette or law database, or null"
    }
  ],
  "route": {
    "system": "pro_competing | pro_single | state_run | individual_plans | mixed | none | unclear",
    "pros": [
      {"name": "ecosystem", "role": "pro | clearinghouse | state_body | register",
       "products": "what it takes (all EEE; lamps only; packaging)", "url": "its own site"}
    ],
    "pro_count": 3,
    "must_join": "yes | yes_or_individual | no",
    "official_list_url": "the regulator's list of approved schemes, or null",
    "register": "where producers register, if not the PRO (e.g. stiftung ear, a state agency)",
    "source_url": "primary URL for the above",
    "source_kind": "law | regulator | pro | secondary",
    "notes": "e.g. 17 approved schemes, list linked rather than named"
  },
  "eol": {
    "treatment_standard": "the standard collected products must be treated to, e.g. EN 50625 series, WEEE Annex VII, a state rule, or null",
    "recycler_requirement": "certified | licensed | registered | none",
    "recycler_detail": "which certification or permit, e.g. R2 or e-Stewards; ISO 14001; state permit",
    "export": "banned | restricted | basel_only | no_rule",
    "export_detail": "conditions, e.g. only to facilities meeting equivalent standards, proof required",
    "targets": [{"kind": "collection | recovery | recycling | preparation_for_reuse | reuse",
                 "value": "65% of average weight placed on market", "applies_to": "all categories", "from": "2019"}],
    "disposal_ban": "landfill | incineration | both | none",
    "reuse_priority": "what the law says about reuse before recycling, or null",
    "reporting": "downstream tracking or reporting duties on producers, PROs or recyclers, or null",
    "source_url": "primary URL",
    "source_kind": "law | regulator | pro | secondary",
    "notes": ""
  },
  "prod_check": {
    "result": "matches | prod_wrong | prod_missing | nothing_needed",
    "notes": ["prod bill 108268 shows X; the decree says Y", "..."],
    "prod_ids": [108268]
  },
  "tried": "for unknown or no_rule: what you searched",
  "confidence": "high | medium | low"
}
```

Field notes:
- `route` is the other half of the regulation: **who a producer joins or pays to comply**. Fill it for
  every jurisdiction with a rule (null for no_rule). Name every approved PRO when there are 6 or fewer;
  above that, name the largest 3–5, give `pro_count` and link `official_list_url`. Prefer the
  regulator's list of approved schemes over a PRO's own claim. `state_run` means a state body or fund
  collects the money (Taiwan's Recycling Fund, Hungary's product fee); `individual_plans` means each
  producer files its own plan (most US e-waste states). A register that isn't a PRO (stiftung ear,
  a state agency) goes in `register`, not `pros`.
- `eol` is how collected products must be handled at end of life: treatment standards, who may
  recycle them, export limits, targets, disposal bans, reuse priority and downstream reporting. Fill
  it for every jurisdiction with a rule (null for no_rule). Read it from the law's own recycler,
  treatment and export sections; for EU members, start from the directive and record only what the
  member adds or changes.
- `money` is null when there is no figure.
- `verdict: "partial"` means a rule exists but covers only part of the product, e.g. foam cups only, or plastic pallets only.
- `prod_check.result`:
  - "prod_missing": a rule that applies is not in prod at all.
  - "prod_wrong": prod has it, with a wrong status, date or figure.
  - "nothing_needed": no rule, so prod correctly has nothing.

When done, reply with at most 200 words:
- counts by verdict for each product;
- the 5 most important findings, with dates and money;
- every prod error you found;
- any figure that needs a manual download (a form, paywall, or blocked site), with its URL.

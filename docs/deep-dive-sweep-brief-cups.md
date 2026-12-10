# Cups deep dive v2 (single-use AND reusable): research brief

You are one of ten research agents. Each covers one region's jurisdictions. Today is 2026-12-10.

The goal is one complete, current verdict for **every** jurisdiction in your slice. It covers
**everything that governs a beverage cup**, whether single-use or reusable.

## Why a v2

Yesterday's sweep (2026-12-09) covered single-use cups only: PET, PP, foam PS and coated paper. Its
record for each jurisdiction is in your slice as `prior_single_use_record`. The founder has now widened
the dive to the **whole cup system**, and the reuse side is mostly missing. Earlier dives also leaned
on the US and EU, so the reuse search must be global. Korea's cup deposit or Taiwan's BYO-cup discount
matter as much as Germany's Mehrweg duty.

## Scope: what counts

**Product**: beverage cups and their lids, in any material:
- single-use: PET, PP, PS and foam (EPS/XPS), plastic-lined paper (PE, PLA or aqueous coating), unlined
  paper, "compostable" or bioplastic (PLA, PHA), aluminium;
- reusable: cups for takeaway or on-site service, cup-share and deposit schemes, and customers' own
  cups (BYO).

**Single-use rules** (already covered by the prior record; verify and extend, don't redo):
- bans: foam, plastic cups, all single-use cups, single-use cups at events or in public buildings;
- per-cup charges or levies (latte levies) and plastic or packaging taxes;
- EPR fees, including SUP Directive Art. 8 cost coverage for cups (e.g. Germany's single-use plastic
  fund levy);
- marking and labels (EU SUP marking for cups), recycled content, compostability standards;
- consumption-reduction targets and plans.

**Reuse rules** (NEW, research these everywhere):
- **reuse_offer**: a duty to offer a reusable cup or container alongside single-use (e.g. DE VerpackG
  §33–34, PPWR Art. 33); a duty to accept and fill the customer's own cup; a required BYO discount;
  reusable tableware required for on-site dining (FR AGEC, NL, PT); reusable-only rules for events,
  festivals, public buildings or government offices.
- **reuse_target**: a quantitative reuse or refill share for takeaway beverage containers. Examples:
  PPWR Art. 32/33, the 10% offer aim for HoReCa takeaway by 2030; national quotas.
- **deposit**: a deposit on cups, single-use or reusable (e.g. KR 일회용컵 보증금제, and city systems
  that are legally required, not voluntary).
- **charge** that exists to push reuse, e.g. a surcharge on single-use when a reusable is available.
- **other**: hygiene rules that permit or forbid filling customers' own cups, standards for reusable
  cups (washing, minimum cycles), public-procurement rules requiring reusables, and tax or subsidy
  incentives for reuse systems.

Count a rule on "single-use tableware", "food-service ware", "takeaway packaging" or "disposable
beverage containers" when cups fall within it. **Check the definition**: many cup rules sit inside
broader takeaway or SUP laws. Voluntary industry pledges and pilots don't count. A city rule counts
(reach "city"), but only for cities big enough to matter: national or state capitals, or over 500k
people. Note at most 3 per jurisdiction. Mention any other notable city rules in `tried`.

Not in scope: bottles and beverage-container deposit systems (unless cups are included), bags, straws
and cutlery (unless the same rule covers cups and you are recording the cup part).

## Your inputs

Your slice file `c:/Users/kenny/SignalScout/tmp/deep_dive/cups2/slices/<group>.json` holds one record
per jurisdiction:
- `cups_prod`: what our database (prod) held as of 2026-12-09:
  - `tier`: "specific" (prod names cups or food service), "general" (packaging law only) or "none";
  - laws with prod bill ids, fee rows and upcoming deadlines.
- `prior_single_use_record`: yesterday's verdict, rules and prod_check for single-use cups.
- `known_sources`: official hosts found by earlier sweeps. Fetch these first.

**Checking prod for reuse laws**: the slice lists only laws that matched a keyword. Before you call a
reuse rule "prod_missing", search prod's public API (no auth, just fetch):
- `https://api.atlascircular.com/bills/search?q=<terms>&limit=20` (full-text; try native-language
  terms too);
- `https://api.atlascircular.com/bills/<id>`: the full record, including compliance_details;
- `https://api.atlascircular.com/compliance/producer-charges/receipt?market=<ISO2>`: fee rows.

A law that's in prod but whose extracted details omit the reuse duty is "prod_wrong", with a note
naming the missing duty. It is not "prod_missing".

## How to spend your effort

1. **Reuse first, everywhere.** For each jurisdiction, find the reuse rules (offer, BYO, on-site
   reusable, events, cup deposits, targets). Search in the local language, using the local words for
   reusable, own cup, takeaway, tableware and deposit. Examples:
   - Mehrweg, réemploi / vaisselle réutilisable, reutilizable, retornável, riutilizzabile, wielorazowy;
   - herbruikbaar, многоразовый, 다회용컵 / 텀블러, 環保杯 / 自備杯, 循环使用, マイカップ, แก้วส่วนตัว;
   - gelas guna ulang, ly tái sử dụng, قابلة لإعادة الاستخدام.
2. **Single-use: verify and fill holes.** Keep the prior record's single-use rules when you have no
   reason to doubt them; don't spend searches re-proving them. Re-research single-use only where:
   - the prior verdict is `unknown` or its confidence is low;
   - the prior record has no rules but the jurisdiction is tier "none" or "general";
   - a date in it has passed or falls within the next 3 months, so its status may have changed.
   Add any newly in-scope single-use item (unlined paper, PLA, aluminium, lids) when the rule covers it.
3. Order: tier "none", then "general", then "specific". The blind spots come first.

## Search budget

Your task names your share of web searches, and it's hard. Page fetches are unlimited. So:
- Fetch `known_sources`, prior rules' `source_url`s and official law databases directly: EUR-Lex,
  legislation.gov.uk, BOE, Légifrance, gesetze-im-internet, e-Gov, law.go.kr, law.moj.gov.tw,
  FAOLEX, and the state code sites.
- Use one search to find a document, then fetch it.
- When the budget runs out, stop searching. Finish by fetching, and mark the rest "unknown" with
  `tried: "search budget exhausted"`.

## Rules

- **Never invent.** "unknown" is acceptable. Say in `tried` what you searched (sites, terms, languages).
- Money figures come from primary sources only: the law, the regulator, or the PRO's own schedule. A
  figure from a secondary source gets `source_kind: "secondary"`.
- Dates are YYYY-MM-DD. If only the year is known, use January 1 and say so in `date_meaning`.
- A pending bill counts if it has passed one chamber, or if it is a published draft regulation with a
  date. Use `status: "pending"`.
- Each `what` is one sentence about cups specifically.

## Output

Write `c:/Users/kenny/SignalScout/tmp/deep_dive/research/zzz_cups2_<group>.json`. Write it as you go,
every few jurisdictions. It's a JSON list with ONE object per jurisdiction. That object **replaces**
the prior record, so it must carry the kept single-use rules **plus** the new reuse rules:

```json
{
  "key": "KR",
  "dive": "cups",
  "scope": "v2",
  "verdict": "applies | partial | no_rule | unknown",
  "single_use_verdict": "applies | partial | no_rule | unknown",
  "reuse_verdict": "applies | partial | no_rule | unknown",
  "rules": [
    {
      "side": "single_use | reuse",
      "kind": "ban | epr | tax | charge | deposit | reuse_offer | reuse_target | recycled_content | labeling | take_back | other",
      "name": "short name of the law or scheme",
      "citation": "official number",
      "status": "in_force | scheduled | pending | repealed",
      "what": "one sentence on what it requires for cups",
      "payer": "producer | importer | retailer | outlet | consumer | n/a",
      "money": {"amount": 0.0, "currency": "KRW", "basis": "per_unit | per_kg | per_ton | flat | percent", "note": "which line"},
      "next_date": "YYYY-MM-DD",
      "date_meaning": "what happens on that date",
      "reach": "all | threshold | sector | city",
      "reach_note": "e.g. chains with 100+ outlets; only takeaway sellers; Seoul only",
      "source_url": "primary URL",
      "source_kind": "law | regulator | pro | secondary",
      "source_format": "pdf | html | api | other",
      "official_feed": "official API, bulk download or RSS for this jurisdiction's laws, or null"
    }
  ],
  "prod_check": {
    "result": "matches | prod_wrong | prod_missing | nothing_needed",
    "notes": ["..."],
    "prod_ids": [0]
  },
  "tried": "what you searched, for anything unknown or no_rule",
  "confidence": "high | medium | low"
}
```

- `verdict` is the overall verdict: "applies" if either side applies in full, "partial" if only part
  applies, and so on.
- Copy kept prior rules in with `"side": "single_use"`.
- `prod_check` covers BOTH sides. Use "prod_wrong" if any error, else "prod_missing" if anything
  material is missing, else "matches" or "nothing_needed". Put every error and every missing item in
  `notes`, one per line, each starting "ERROR:" or "MISSING:". Keep the prior record's notes that are
  still true.

When done, reply with at most 250 words:
- counts of single_use_verdict and reuse_verdict;
- the 6 most important reuse findings, with dates and money;
- every prod error;
- any figure that needs a manual download (form, paywall, blocked site), with its URL.

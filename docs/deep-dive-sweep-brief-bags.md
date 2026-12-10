# Carryout bags deep dive (rerun 2026-12-10): research brief

You are one of ten research agents. Each covers one region's jurisdictions. Today is 2026-12-10.

The goal is one complete, current verdict for **every** jurisdiction in your slice. The verdict covers
**everything that governs a carryout bag**, single-use or reusable, in any material.

## Why a rerun

A first bags dive ran on 2026-12-08, before the deep-dive process existed (`docs/deep-dive-process.md`).
It split research loosely into US, Europe and "rest of world", so it leaned on the US and EU. Its findings
are in `c:/Users/kenny/SignalScout/tmp/deep_dive/bags2/prior_doc_2026-12-08.md`. Treat them as **leads**:
- re-confirm any claim you rely on at its primary source;
- don't spend searches re-proving a claim that cites a primary URL you can fetch.

Its weak spots: Africa, the Middle East, Oceania beyond Australia, Central and South Asia, the Caribbean,
Central America and Eastern Europe. Many of its secondary-source and "unconfirmed" items are listed in
that doc's "Not yet confirmed" section.

## Scope: what counts

**Product.** Bags handed to a customer at the point of sale, at pickup or on delivery, to carry goods
or food home. This covers checkout and shopping bags, takeout and delivery bags, and paper sacks. Any
material counts:
- thin HDPE film;
- thick LDPE "reusable" film;
- kraft or other paper;
- non-woven PP, woven PP, cotton, jute;
- compostable or bio-based film (PBAT, PLA, starch);
- oxo-degradable bags.

Very lightweight produce and bulk-food bags count as **partial** scope; record them when a rule names them.

**Out of scope:**
- trash and bin liners, garment and dry-cleaning bags;
- agricultural film, industrial sacks, mail and e-commerce shipping mailers;
- bags that are a product's primary packaging (bread bags, frozen-food bags).

Note these only when the same rule also covers carryout bags.

**Single-use rules:**
- bans by thickness, material or handle, at any thickness, or on giving bags away free;
- per-bag customer charges and minimum prices. Say who keeps the money: retailer, state, or a fund;
- bag taxes, levies and excises, per bag or per kg, and plastic packaging taxes that hit bags;
- EPR fees that price bags or film (per-kg PRO rates for film or kraft paper when the PRO names bags);
- recycled-content minimums, compostability or bio-based requirements, and thickness or GSM floors;
- labelling (thickness, maker, "compostable", recycled %), and consumption-reduction targets (e.g. 40 per person).

**Reuse rules:**
- definitions and standards for a "reusable bag" (uses, load, washability, stitched handles, minimum
  GSM or mil);
- duties to accept the customer's own bag, deposit or take-back schemes for bags, and charges designed
  to push reuse.

**The takeout question.** This decides most of the reader's exposure, so answer it for every rule:
- does the rule reach **restaurants, takeout, drive-through and delivery**? Read the definition of
  "store", "retailer" or "point of sale" and any exemption for prepared or unwrapped food;
- record the answer in `takeout`: "yes", "no", "partial" (e.g. a hot-food bag exemption) or "unknown".

**Cities.** A city or county rule counts (reach "city") only for national or state capitals or cities
over 500,000 people. Note at most 3 per jurisdiction. Mention other notable ones in `tried`.

A rule on "single-use plastics" or "single-use packaging" counts when bags fall within it. **Check the
definition.** Voluntary pledges and pilots don't count. A pending bill counts if it has passed one
chamber, or if it is a published draft regulation with a date. Give it `status: "pending"`.

## Your inputs

Your slice is `c:/Users/kenny/SignalScout/tmp/deep_dive/bags2/slices/<group>.json`. It holds one record
per jurisdiction:
- `bags_prod`: what our database (prod) held on 2026-12-10:
  - `tier`: "specific" (prod names bags), "general" (packaging law only) or "none";
  - `specific_laws` and `general_laws`, each with a prod bill id;
  - `specific_charges`: fee and charge rows;
  - `upcoming_deadlines`.
- `known_sources`: official hosts found by earlier sweeps. Fetch these first.

Some "specific" matches are false positives: a law that mentions a bag in passing. Check what each one
really says about carryout bags.

**Check prod before you call something missing.** The slice lists only keyword matches. Search prod's
public API first (no auth, just fetch):
- `https://api.atlascircular.com/bills/search?q=<terms>&limit=20`: full-text search; try native-language
  terms too;
- `https://api.atlascircular.com/bills/<id>`: the full record, including compliance_details;
- `https://api.atlascircular.com/compliance/producer-charges/receipt?market=<CODE>&include_proposed=true`:
  fee and charge rows. Use ISO2 codes, `US-XX` for US states and `UK` for the UK.

Use these labels:
- **"prod_missing"**: the bag rule is not in prod at all.
- **"prod_wrong"**: the law is in prod, but its extracted details omit the bag rule or get it wrong.
  Say which in the note.

## How to spend your effort

1. **Blind spots first.** Order your work: tier "none", then "general", then "specific".
2. For "none" and "general", research properly, in the local language:
   - Use the local words for bag, plastic bag, carry bag, charge, ban and thickness. Examples: bolsa,
     sacola, sac, Tragetasche, torba, poşet, kantong plastik, túi ni lông, 塑料袋, レジ袋, 비닐봉투,
     ถุงพลาสติก, أكياس بلاستيكية, שקית, пакет.
   - Go to the official gazette, the environment ministry and the tax authority.
   - FAOLEX, ECOLEX and UNEP's LEAP are fine for finding a law. Cite the primary document they point to.
3. For "specific", verify prod against the primary source and fill holes: missing charges, dates,
   thresholds, takeout coverage and repeal status.

## Search budget

Your task names your share of web searches, and it is a hard cap. Page fetches are unlimited. So:
- fetch `known_sources`, prior-doc URLs and official law databases directly (state code sites,
  legislation.gov.uk, EUR-Lex, BOE, Légifrance, gesetze-im-internet, e-Gov, law.go.kr, FAOLEX,
  gazette sites);
- use one search to find a document, then fetch it;
- when the budget runs out, stop searching. Finish by fetching, and mark the rest "unknown" with
  `tried: "search budget exhausted"`.

## Rules

- **Never invent.** "unknown" is acceptable. Say in `tried` what you searched: sites, terms, languages.
- Money figures come from primary sources only: the law, the regulator, the tax authority, or the PRO's
  own schedule. A figure from a secondary source gets `source_kind: "secondary"`.
- Dates are YYYY-MM-DD. If only the year is known, use January 1 and say so in `date_meaning`.
- Each `what` is one sentence about carryout bags specifically.

## Output

Write `c:/Users/kenny/SignalScout/tmp/deep_dive/research/zzz_bags2_<group>.json`. Write it as you go,
every few jurisdictions. It is a JSON list with ONE object per jurisdiction:

```json
{
  "key": "KE",
  "dive": "bags",
  "scope": "v2",
  "verdict": "applies | partial | no_rule | unknown",
  "single_use_verdict": "applies | partial | no_rule | unknown",
  "reuse_verdict": "applies | partial | no_rule | unknown",
  "rules": [
    {
      "side": "single_use | reuse",
      "kind": "ban | charge | tax | epr | recycled_content | labeling | deposit | take_back | reuse_offer | reuse_target | other",
      "name": "short name of the law or scheme",
      "citation": "official number",
      "status": "in_force | scheduled | pending | repealed",
      "what": "one sentence on what it requires for carryout bags",
      "materials": "e.g. plastic under 50 µm; all plastic; paper; any material",
      "takeout": "yes | no | partial | unknown",
      "payer": "producer | importer | retailer | outlet | consumer | n/a",
      "money": {"amount": 0.0, "currency": "KES", "basis": "per_unit | per_kg | per_ton | flat | percent", "note": "who keeps it, which line"},
      "next_date": "YYYY-MM-DD",
      "date_meaning": "what happens on that date",
      "reach": "all | threshold | sector | city",
      "reach_note": "e.g. supermarkets only; stores over 10,000 sq ft; Nairobi only",
      "source_url": "primary URL",
      "source_kind": "law | regulator | pro | secondary",
      "source_format": "pdf | html | api | other",
      "official_feed": "official API, bulk download or RSS for this jurisdiction's laws, or null"
    }
  ],
  "prod_check": {
    "result": "matches | prod_wrong | prod_missing | nothing_needed",
    "notes": ["ERROR: ...", "MISSING: ..."],
    "prod_ids": [0]
  },
  "tried": "what you searched, for anything unknown or no_rule",
  "confidence": "high | medium | low"
}
```

- `verdict` is the overall verdict: "applies" if a binding rule covers carryout bags in full, "partial"
  if it covers only some (e.g. only supermarkets, or only bags under 50 µm), and so on.
- `prod_check` covers both sides:
  - "prod_wrong" if there is any error, else "prod_missing" if anything material is missing, else
    "matches" or "nothing_needed";
  - put every error and missing item in `notes`, one per line, each starting "ERROR:" or "MISSING:".

When done, reply with at most 250 words:
- counts of `verdict` values;
- the 6 most important findings, with dates and money;
- every prod error;
- every rule where `takeout` is "yes" and money is involved;
- any figure that needs a manual download (form, paywall, blocked site), with its URL.

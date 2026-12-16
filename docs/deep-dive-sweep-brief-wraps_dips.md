# Wraps with an oil barrier and dip cups deep dive (2026-12-15): research brief

You are one of eight research agents. Each covers one region's jurisdictions. Today is 2026-12-15.

The goal is one complete, current verdict for **every** jurisdiction in your slice, covering everything that
governs a quick-service restaurant's **food wraps with an oil/grease barrier** and **dip cups**. The reader is a
global quick-service restaurant brand. Read `docs/deep-dive-process.md`, section "Sources and checks for every
pass", before you start: it sets the source order (earlier dives → our corpus → law-API clients → web).

## Scope: what counts

**In scope (four products):**
- **Wraps**: sheets and pouches that wrap a burger, sandwich, burrito or wrap. Any material: paper with a grease
  barrier (fluorochemical/PFAS, PE or other plastic coating, wax, silicone, glassine/greaseproof pulp), aluminium
  foil and foil-laminated paper, plastic film. Includes sandwich bags/pouches and deli sheets.
- **Dip cups**: small portion cups and pots for sauces, dips and condiments (souffle cups, ramekins), any
  material (PP, PET, PS/EPS, PLA, coated paper, moulded fibre).
- **Dip-cup lids.**
- **Sauce sachets**: single-serve condiment packets.

**Out of scope (founder decision):** clamshells, burger boxes, wrap boxes, cups for beverages, cutlery, straws,
bags. The same laws will mention them. Note them only where it explains a rule's reach. Don't give them a
verdict.

**Rules that count:**
- **PFAS / fluorinated chemicals in food packaging.** This is in scope by founder decision: it is the main rule
  for oil-barrier wraps. Bans, limits (total fluorine ppm), certificates of compliance, labelling and
  disclosure duties, and "currently unavoidable use" exemptions all count. Read the law's **definition of food
  packaging**. Many US states cover only paper, paperboard or plant-fibre packaging, which takes in paper wraps
  but not plastic dip cups. Others (e.g. Oregon "foodware container") cover all materials.
- Single-use plastic rules: bans, consumption-reduction duties, customer charges, on-request duties, and
  marking. Check whether a dip cup is a "food container" and a wrap is a "packet/wrapper", and whether a
  PE-coated paper wrap counts as plastic.
- Condiment / accessory "on request" rules, if sachets or dip cups fall within them.
- Packaging EPR fees that price these items. Use the PRO's per-kg rate for the line a wrap or dip cup falls in:
  kraft/greaseproof paper, foil, PP/PS rigid, flexible film or composites. Also SUP litter-cleanup levies
  (e.g. DE EWKFondsV "Tüten und Folienverpackungen"), plastic packaging taxes, recycled-content and
  compostability mandates (e.g. IT compostable packaging), reuse and refill duties for takeaway (PPWR Art. 32-33,
  DE Mehrwegangebotspflicht), on-premises bans on single-serve portions (PPWR Annex V), and labelling.

**The definition question is the point of this dive.** For every rule, quote the clause that brings (or
keeps) the product in or out: at most ~40 words, verbatim, in the original language plus an English gloss if
it isn't English. Record which of the four products it reaches.

**The takeout question.** For every rule, does it reach restaurants, takeout, drive-through and delivery?
Record it in `takeout`.

**Cities.** A city or county rule counts (reach "city") only for national or state capitals or cities over
500,000 people. Note at most 3 per jurisdiction (e.g. San Francisco, NYC, Los Angeles foodware ordinances).

**EU members.** The EU record carries SUPD 2019/904 and PPWR 2025/40. In member-state records, give only the
national transposition choices and anything stricter. Examples: DK's ban on fluorinated compounds in
food-contact paper since 2020; FR; DE's EWKFondsV; IT's compostability. Don't restate the EU baseline.

**Pending rules.** A pending bill counts if it passed one chamber, or if it is a published draft regulation
with a date: `status: "pending"`. Voluntary pledges don't count.

## Your inputs

Your slice is `c:/Users/kenny/SignalScout/tmp/deep_dive/wraps_dips/slices/<group>.json`. It holds one record per
jurisdiction:
- `wraps_prod`: what prod held on 2026-12-15:
  - `tier` (specific / general / none);
  - `specific_laws` (laws naming wraps, portion/condiment packaging or PFAS in packaging);
  - `umbrella_laws` (laws naming only takeaway/foodware/single-use plastic);
  - `general_laws`, `specific_charges` and `upcoming_deadlines`.
  - Keyword matches include false positives (e.g. "WRAP Printing Paper Scheme", boat wrap). Check what each
    really says.
- `known_sources`: official hosts and registers from earlier dives. Fetch these first.
- `cups_lead`: the cups dive's checked rules for the same jurisdiction. They share most SUP, EPR and foodware
  laws. Start from them and check only what differs for these products.

**PFAS laws prod holds out of scope.** `c:/Users/kenny/SignalScout/tmp/deep_dive/wraps_dips/prod_pfas_laws.json`
lists every prod law mentioning PFAS together with food, packaging or consumer products. Most are
`ce_relevant: false`, and the public search hides them, but `GET https://api.atlascircular.com/bills/<id>` and
`/bills/<id>/text` still serve them. If a PFAS food-packaging law is there with `ce_relevant: false`, it's
**not** missing. Note it as `"SCOPE: <id> held ce_relevant=false"` in `prod_check.notes`.

**Check prod before calling something missing:**
- `https://api.atlascircular.com/bills/search?q=<terms>&regions=<CODE>&limit=20`: native-language terms too;
- `https://api.atlascircular.com/bills/<id>`;
- `https://api.atlascircular.com/compliance/producer-charges/receipt?market=<CODE>&include_proposed=true`
  (ISO2, `US-XX`, `UK`).

Labels: **"prod_missing"** (rule not in prod), **"prod_wrong"** (in prod, but the extracted details omit or
misstate the product rule or a date). Notes start with "ERROR:", "MISSING:" or "SCOPE:".

## How to spend your effort

1. **Blind spots first:** tier "none", then "general", then "specific" (the slice is already in that order).
2. Research in the local language at the gazette, the environment, health or food-safety ministry (PFAS rules
   often sit under food-contact-material law, not waste law), and the PRO. Useful terms: greaseproof /
   papier ingraissable / fettdicht / papel antigrasa; PFAS / composés fluorés / fluorierte Verbindungen /
   sustancias perfluoroalquiladas; portion cup / pot à sauce / Dipbecher / Saucenbecher / vaso para salsa /
   copinho; sachet / dosette / Portionspackung / sobre monodosis; wrapping paper / papier d'emballage /
   Einwickelpapier.
3. FAOLEX, ECOLEX and UNEP LEAP are fine for finding a law. Cite the primary document they point to.
4. For PDFs, save the file and extract the text locally (`pdftotext` or PyMuPDF). Scanned pages are images:
   save and open them with the Read tool.

## Search budget

Your task names your share of web searches. It is a hard cap. Page fetches are unlimited. Fetch known sources,
cups-lead URLs and official law databases directly. Use one search to find a document, then fetch it. Fetch at
least one primary source per jurisdiction with a rule; don't fill rules from memory. When the budget runs out,
finish by fetching and mark the rest `unknown` with `tried: "search budget exhausted"`.

## Rules

- **Never invent.** "unknown" is acceptable; say in `tried` what you searched (sites, terms, languages).
- Money figures from primary sources only (law, regulator, tax authority, PRO schedule). Otherwise
  `source_kind: "secondary"`.
- Dates YYYY-MM-DD. If only the year is known, use January 1 and say so in `date_meaning`.
- Each `what` is one sentence about these products specifically.
- Write files as UTF-8.

## Output

Write `c:/Users/kenny/SignalScout/tmp/deep_dive/research/wraps_dips_<group>.json` as you go, every few
jurisdictions. It is a JSON list with ONE object per jurisdiction:

```json
{
  "key": "US-WA",
  "dive": "wraps_dips",
  "scope": "v1",
  "verdict": "applies | partial | no_rule | unknown",
  "product_verdicts": {"wraps": "applies | partial | no_rule | unknown", "dip_cups": "...", "lids": "...", "sachets": "..."},
  "pfas_verdict": "applies | partial | no_rule | unknown",
  "rules": [
    {
      "kind": "chemical_restriction | ban | charge | tax | epr | recycled_content | compostability | labeling | on_request | reuse_offer | reuse_target | other",
      "name": "short name of the law or scheme",
      "citation": "official number and section",
      "status": "in_force | scheduled | pending | repealed",
      "products": ["wraps", "dip_cups", "lids", "sachets"],
      "materials": "e.g. paper/paperboard/plant fibre only; EPS only; all plastic; any material",
      "what": "one sentence on what it requires for these products",
      "definition_quote": "verbatim clause (≤40 words) that brings the product in or keeps it out",
      "definition_gloss": "English gloss if the quote isn't English, else null",
      "pfas_limit": "e.g. intentionally added; 100 ppm total organic fluorine; null",
      "takeout": "yes | no | partial | unknown",
      "payer": "producer | importer | retailer | outlet | consumer | n/a",
      "money": {"amount": 0.0, "currency": "EUR", "basis": "per_unit | per_kg | per_ton | flat | percent", "note": "which line, who keeps it"},
      "next_date": "YYYY-MM-DD",
      "date_meaning": "what happens on that date",
      "reach": "all | threshold | sector | city",
      "reach_note": "e.g. food service businesses only; Los Angeles only",
      "source_url": "primary URL",
      "source_kind": "law | regulator | pro | secondary",
      "source_format": "pdf | html | api | other",
      "official_feed": "official API, bulk download or RSS for this jurisdiction's laws, or null"
    }
  ],
  "prod_check": {"result": "matches | prod_wrong | prod_missing | nothing_needed", "notes": ["MISSING: ..."], "prod_ids": [0]},
  "tried": "what you searched, for anything unknown or no_rule",
  "confidence": "high | medium | low"
}
```

- `verdict`: "applies" if binding rules reach both wraps and dip cups, "partial" if only some products or
  materials (e.g. PFAS paper-only, or EPS dip cups only), "no_rule" if none beyond a general packaging law
  without product-specific terms. A general packaging EPR whose fees price these items counts as "applies":
  record the fee line.
- `prod_check`: "prod_wrong" if any error; else "prod_missing" if anything material is missing; else
  "matches" or "nothing_needed". A SCOPE-only note on its own counts as "prod_wrong".

When done, reply with at most 250 words:
- counts of `verdict` and `pfas_verdict` values;
- the 6 most important findings, with dates and money;
- every prod error and every SCOPE note;
- any law-API client that failed or lacked a needed seed;
- any figure that needs a manual download (form, paywall, blocked site), with its URL.

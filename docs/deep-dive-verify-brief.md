# Deep-dive gap verification: brief

> **Before you search the web, read "Sources and checks for every pass" in `docs/deep-dive-process.md`.** In short:
> (1) start from other dives' records and `data/deep_dives/sources.json` (law hosts and official scheme registers);
> (2) search our own corpus (`https://api.atlascircular.com/bills/search?q=…&regions=XX`, full text at `/bills/{id}/text`);
> (3) use the repo's law-API clients for blocked portals (`docs/deep-dive-law-apis.md`: Légifrance, retsinformation, AU/CA states, FAOLEX…);
> (4) save PDFs and extract them locally; a table printed as an image is readable: save it and open it with the Read tool;
> (5) confirm the text is the current consolidated version, not a repealed or replaced one.
> Don't mark a row unverifiable until you've tried these. In your reply, list any client that failed or lacked the law you needed.

This is step 4 of docs/deep-dive-process.md. A coverage sweep flagged each item in your file as either a
prod **error** (prod says something wrong) or **missing** (a rule that matters is absent from prod).
Those flags are leads from other agents, and some will be wrong.

Your job is to confirm or reject each one against the **primary source**, and to write the exact fix
for each one you confirm. Nothing you write touches prod. A person reviews your fix specs, and scripts
apply them after approval.

## Inputs

Each item has:
- `dive`, `key` (jurisdiction), `kind` (error or missing), `score`;
- `notes`: the sweep agent's claim;
- `rules`: the sweep's findings, with source URLs;
- `prod`: what prod actually holds for that jurisdiction:
  - `bills`: law records (id, title, status, dates);
  - `charges`: fee and tax rows (id, label, amount, currency, basis, dates, status, origin);
  - `deadlines`: deadline rows.
- `known_sources`: official sites found earlier.

## Check prod first

Many "missing" claims came from a narrow keyword match. Read `prod.charges` and `prod.bills` before
researching anything. If prod already holds the rule or figure, under any label, the verdict is
`already_in_prod`. Give the ids.

## Search budget

You have **at most 25 web searches**, and page fetches are unlimited. So:
- Fetch the item's `source_url`s and `known_sources` first.
- Search only to find a document you can't reach directly.
- If the budget runs out, give the remaining items `verdict: "unverified"` with what you know. Don't
  guess.

## Rules

- Figures come only from the law, the regulator, or the PRO's own published schedule. Read the number
  from the document and give a locator: page, table, article or annex row. Never take a figure from a
  consultancy, news or vendor page.
- A date is the date in the official text: publication or entry into force, whichever the field asks for.
- If the only copy is a PDF or page you can't open (403, form-gated, script-only), put it in
  `needs_manual_download` with the URL and what it would settle.
- One fix spec per item, even when the verdict is `rejected`.

## Output

Write a JSON list to `c:/Users/kenny/SignalScout/tmp/deep_dive/verify/<group>_result.json`, where
`<group>` is named in your task. Write as you go. Each element:

```json
{
  "dive": "cups",
  "key": "NO",
  "kind": "error",
  "verdict": "confirmed | partly | rejected | already_in_prod | unverified",
  "summary": "one sentence: what is true",
  "evidence": [
    {"claim": "...", "source_url": "...", "locator": "§ 7A-3 / p. 4 table 2 / Annex II row 6.1"}
  ],
  "fix": {
    "bills": [
      {"action": "update", "bill_id": 123,
       "fields": {"status": "enacted", "status_date": "YYYY-MM-DD", "effective_date": "YYYY-MM-DD", "title": "..."},
       "note": "why"},
      {"action": "add", "region": "TR", "state": "TR", "title": "...", "bill_number": "official number",
       "status": "enacted", "status_date": "YYYY-MM-DD", "effective_date": "YYYY-MM-DD",
       "source_url": "...", "instrument_type": "epr | disposal_ban | ...", "note": "..."}
    ],
    "deadlines": [
      {"bill_id": 123, "deadline_type": "compliance | effective | reporting | registration | fee_payment | collection_targets | labeling | penalties | other",
       "deadline_date": "YYYY-MM-DD", "description": "...", "source_url": "..."}
    ],
    "charges": [
      {"action": "add | update | expire", "id": null,
       "jurisdiction": "NO", "region": "NO", "category": "packaging",
       "line_type": "pro_fee | government_epr_fee | product_tax | shortfall_levy | collected_charge | registration_admin | deposit | penalty | municipal_tax | other_party_cost",
       "label": "<= 120 chars, starts with the scheme or law name and year",
       "materials": ["plastic"], "product_scope": "...",
       "payer": "producer | importer | retailer_or_outlet | consumer | pro_or_scheme | public_body | waste_operator | unclear",
       "payee_name": "...",
       "basis": "per_tonne | per_kg | per_unit | flat_annual | percent_value | other",
       "amount": 0.0, "currency": "EUR",
       "effective_from": "YYYY-MM-DD", "effective_to": null,
       "status": "in_force | scheduled | proposed | expired",
       "source_label": "...", "source_url": "...", "conditions": "...", "locator": "..."}
    ]
  },
  "needs_manual_download": [{"url": "...", "settles": "..."}]
}
```

**`fix.details`** (added 2026-12-10): use it when the law IS in prod, but its extracted
`compliance_details` leave out a duty or misdate a ban. Your input shows the current envelopes under
`prod.details_for_named_bills`.

```json
"details": [
  {"bill_id": 107838,
   "reuse_refill": {"targets": [{"scope": "Reusable cups for on-site dining, outlets with 20+ covers (L541-15-10, D.541-342)", "by_year": "2023", "percent": null}],
                    "source_excerpt": "verbatim sentence(s) from the official text"},
   "bans_restrictions": {"items": [{"type": "sales_ban | material_restriction | use_restriction", "target": "what is banned, for cups", "effective_date": "YYYY-MM-DD"}]},
   "ban_edits": [{"match": "substring of an existing ban target", "set": {"effective_date": null}}],
   "note": "why, with the locator"}
]
```

- `reuse_refill.targets` holds reuse duties as well as numeric targets. Put the duty in `scope`, and
  leave `percent` null when there's no figure.
- Items are appended only when no item with the same scope or target text exists, so a rerun changes
  nothing.
- Use `ban_edits` to fix or remove a wrong item: `{"match": ..., "remove": true}` deletes it.
- For a bill you add in the same item, set `bill_id` to its `bill_number` string.

Field notes:
- Leave out fix sections you don't need.
- For a charge, `update` or `expire` needs the prod `id` from `prod.charges`.

When you finish, reply with at most 150 words:
- counts by verdict;
- the confirmed fixes, one line each;
- any manual downloads needed.

## Source checks (added 2026-12-12)

Some slices also ask you to check the sweep's findings against primary sources, not just the blocking
gaps. Every rule and scope record we keep, including for countries prod doesn't hold yet, should end
up either confirmed from a primary source or marked as a lead. These slices have one element per
jurisdiction:
- `reasons` says why it's in the pass:
  - `blocking_gap`;
  - `secondary_source`: the rule cites a news, consultancy or vendor page;
  - `low_confidence`;
  - `not_ingested`: prod doesn't hold the country, so this record is its profile;
  - `us_no_rule`: the sweep found no state law;
  - `memory_or_secondary_core`: the core list came from memory or a secondary page.
- `rules` (each with `idx`) and `rules_to_check`: the idx values to check.
- `scope`: the covered-product record, using the dive's product codes.
- `gaps`: blocking gaps, in the usual input fields.
- `prod`, `known_sources`, `notes`.

Write two files:
1. **`<group>_result.json`** holds one element per entry in `gaps`, in the format above, with `kind`
   set to the gap's kind. Leave it as `[]` if the slice has no gaps.
2. **`<group>_checks.json`** holds one element per rule in `rules_to_check`. It also holds:
   - one `scope` element for each jurisdiction whose reasons include `not_ingested`,
     `low_confidence` or `memory_or_secondary_core`;
   - one `verdict` element for each jurisdiction with `us_no_rule`, or whose sweep verdict was
     `no_rule` with `low_confidence`.

```json
{"dive": "electronics", "key": "GH", "check": "rule", "rule_idx": 0, "rule_name": "copied from the rule",
 "status": "confirmed | corrected | wrong | unverifiable",
 "primary_url": "law, gazette, regulator or PRO page", "locator": "s. 12 / Sch. 3 row 4 / p. 7",
 "corrections": {"status": "in_force", "citation": "...", "next_date": "YYYY-MM-DD",
                 "money": {"amount": 0.0, "currency": "GHS", "basis": "per_kg", "note": "..."}},
 "note": "one sentence"}
{"dive": "electronics", "key": "GH", "check": "scope", "status": "...", "primary_url": "...", "locator": "...",
 "corrections": {"model": "list", "covered": ["tv", "phone"], "excluded": ["medical"], "thresholds": "..."},
 "note": "..."}
{"dive": "electronics", "key": "US-AL", "check": "verdict", "status": "confirmed | corrected | unverifiable",
 "primary_url": "...", "corrections": {"verdict": "applies"}, "note": "..."}
```

What each status means:
- `confirmed`: the primary source says what the record says. `corrections` is `{}`.
- `corrected`: the rule exists, but some fields are wrong. Put only the changed fields in
  `corrections`, with the values from the source.
- `wrong`: the rule doesn't exist, or isn't in force as described, for example because it was
  repealed, is only a draft, or is a different instrument. Explain in `note`.
- `unverifiable`: you couldn't reach a primary copy. Put the URL that would settle it in `note`, and
  add it to `needs_manual_download` on any result element for that key.

How to check:
- **Only a primary source can confirm.** That means the law, the gazette, the regulator, or the PRO's
  own page. A news or consultancy page that repeats the claim leaves the status `unverifiable`.
- **Fetch first.** Fetch the rule's `source_url` and the `known_sources`, then search for the official
  text. For a secondary-sourced rule, the useful step is usually one search for the gazette or
  ministry copy.
- **Scope.** Read the law's definitions or product schedule and map them onto the dive's product codes.
  If it's an open-scope law, list the exclusions.
- **`us_no_rule`.** Confirm the state has no electronics take-back law, disposal ban or fee in force:
  - search the legislature's code site;
  - check the state environment agency's e-waste page.
  A repealed law still counts as `no_rule`, but give the repeal act and date in `note`.
- **Write as you go.** Keep both files valid JSON after every jurisdiction.

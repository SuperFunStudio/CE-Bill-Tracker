# Deep dive pages: review against the copywriting guide (v2)

Reviewed Dec 14, 2026: cups, bags, transit and electronics, as they stand in `dashboard-next/src/content/deepDives/*.ts`.

**Status (Dec 14, 2026): applied locally, not committed or deployed.** Each builder now ends with a `VOICE` list of exact replacements, applied by `tmp/deep_dive/builders/voice.py`. A pair that stops matching halts the build. Electronics also converts ISO dates to US dates. Found while applying and fixed as well:
- Bags: "Most of Africa… ban at any thickness" was wrong (the Africa section says 9 of 23).
- Bags: Oman's ban is phased to Jul 1, 2027, and Fiji's is 50 µm, so neither is "any thickness".
- Cups: the fee line now reads about 1.3¢ (Oregon) and 0.5¢ (Colorado) for a 12 g cup, from the CAA 2026 rates (48 and 20¢/lb).
Left for a decision: British spellings inside table rows (licence, programme, organisation, labelling). Many of them are official names.
Only the prose was reviewed; tables were skipped.

## Scope: where the guide applies on a dive page

A dive page is a reference document that clients forward. It is not a post. Proposed split:

| Part of the page | Voice |
|---|---|
| Summary (lede + bullets) | **Guide applies in full.** This is the "1-second glance" part of the page. |
| Region and section ledes (the paragraph under each H2/H3) | **Guide applies:** first line carries the sharpest fact, active verbs, no throat-clearing. |
| "What this means for…" | **Guide applies:** imperative, most urgent first, a number in every bullet. |
| Headings, table legends, definitions, tables, sources | **House style stays:** plain, descriptive, neutral. |

The edits must go into the generators, not the `.ts` files, or the next rebuild undoes them:
- cups: `tmp/deep_dive/builders/cups_v3.py` → `tmp/deep_dive/cups3/cups_v3.md`
- transit: `tmp/deep_dive/builders/transit_v2.py`
- bags: `tmp/deep_dive/builders/bags_v3.py` → `bags_page.sh`
- electronics: `tmp/deep_dive/electronics/electronics_v2.md`

---

## Findings that are accuracy problems (Skeptic Test), fix first

| Page | Line on the page | Problem |
|---|---|---|
| Cups | "A 12 g paper cup pays well under a cent in producer fees in any market reviewed." (Fees and charges) | **Contradicts the same page.** Material by material says Oregon's fees "come to about 1 to 1.8¢ a cup for every material." One of the two is wrong, so check the Oregon rate × cup weight. The LinkedIn posts use "1 to 1.8¢", so they depend on the answer. |
| Cups | "Foam is banned in most markets we checked." (Summary) and "Foam is banned almost everywhere we checked." (Rules by region) | **Overstated.** Foam bans cover the EU, 12 US states, DC and a list of named countries. But 36 US states and many markets in Africa, Asia and Latin America have no cup rule at all. Name the places instead of saying "most". |
| Cups | "PE-coated paper is still the safe single-use default almost everywhere except India." | The page's own bullets add Hungary (>10% plastic banned), Sweden (>15%), France (8% cap, plastic-free 2030), Mauritius and Tamil Nadu. "Except India" is too narrow. |
| Bags | "Outside North America, banning plastic bags is the norm." (Summary) and "a bag ban is the norm, not the exception" (Rules by region) | **Contradicts the same paragraph.** It says "Europe and the rich Asian markets mostly charge for them instead," and the EU section says 12 members regulate by price. |
| Bags | "Bans are global, not Western." | **Strawman (rule 5).** It's the line the founder dropped from the LinkedIn post, and it's still on the page. |
| Bags | "the Gulf is the exception" (paper legal almost everywhere) | Material by material names the exceptions precisely: the UAE, Dubai and Quezon City. Kuwait has no rule, and Oman's ban only reaches restaurants in 2027. "The Gulf" overstates it, and Quezon City isn't in the Gulf. |
| Bags | "Half of the 27 ban thin plastic bags outright" | The page itself gives 12 members that regulate by price, so 15 ban. Say "15 of 27". |
| Transit | "Most EU schemes charge 3 to 30 times as much for film as for wood" (Summary and Fees) | The page's own example is Citeo Pro €282 vs €9, which is 31×, and Twiice is 33×. Make the range "3 to 33 times" or "up to 33 times". |
| Transit | "a third whose name is behind a paywall" (pallet poolers) | Reads as unfinished on a page clients see. Find the name, or say "and one more approved pooler". |
| Electronics | "Watch these dates" table | Rows are out of order (Sep 30, 2027 sits above Jul 1, 2027). The first row (BC, Dec 15, 2026) goes stale tomorrow. |

## Findings against the voice rules

### Cups
| Rule | Now | Proposed |
|---|---|---|
| 1. Lead with the number | "A cup's legal exposure now runs two ways." (announces the topic) | "Oregon's producer fees on a cup: 1 to 1.8¢. A German city's cup tax: €0.50. The material barely moves the cost. Per-cup charges and reuse duties do." *(only once the Oregon figure is settled)* |
| 3. Active verbs | "Reuse duties already bind in much of Europe." | "Nine EU states already force a reusable option." (Germany and Sweden plus the seven named) |
| 3 | "Dine-in is moving to reusable cups." | "France and Luxembourg have required reusable cups for dine-in drinks since Jan 1, 2023. The EU follows on Jan 1, 2030." |
| 3 | "Foam (EPS) cups are on the way out." | "Foam (EPS) cups are banned across the EU, in 12 US states and DC, and in England, Scotland, Canada, New Zealand, the UAE and China." |
| 3 | "Plastic-lined paper is under pressure in a few places." | "Three markets cap the plastic in a paper cup: Hungary 10%, Sweden 15%, France 8%." |
| 7. Stop talking | The coverage paragraph closes the Summary and then opens Coverage word for word. "The rules are set out region by region below." | Keep one copy of the coverage paragraph, under Coverage. Cut the signpost. |
| 1 | Timeline: "Something that reaches cups changes every year from 2025 to 2032." | "2027 has the most cup deadlines: new charges and taxes in Europe, California's fee plan and the EU own-cup rule." |

"What this means for a quick-service brand" already passes: it's imperative, dated and ordered by urgency.

### Bags
| Rule | Now | Proposed |
|---|---|---|
| 3. Avoid list | "A rule governs carryout bags in 155 of the 200 jurisdictions we checked." | "155 of the 200 markets we checked regulate carryout bags. The US is the outlier: 18 of 50 states." |
| 4, 5 | "Bans are global, not Western. All 23 African markets checked have a bag rule…" | "Every market we tracked in Africa has a bag rule on the books, full or partial. Kenya, Rwanda, Tanzania, Ethiopia and Morocco ban plastic bags at any thickness." |
| 4 | Rules by region lede: "Outside North America, a bag ban is the norm, not the exception." | "Africa, the Gulf and the Pacific mostly ban plastic carrier bags. Europe and the richer Asian markets mostly charge for them. The US is the outlier: 11 states ban bags and 21 stop their cities from acting." |
| 3 | "Thick 'reusable' film is on its way out." | "Thick 'reusable' film is now banned too." (California since Jan 1, 2026, Oregon from Jan 1, 2027) |
| 7 | Rules by region has two legend paragraphs that say the same thing ("Each table lists…" and "Each region opens…") | Keep the second. Delete the first. |

### Transit
| Rule | Now | Proposed |
|---|---|---|
| 3. Avoid list | "pallets, drums and stretch film are moving from a cheap per-tonne fee to a reuse mandate." | "From Jan 1, 2027, plastic transit packaging pays €281.84 a tonne in France. Wood pays €9.00. From Jan 1, 2030, 40% of the transit packaging used in the EU must be reusable, and 100% inside one company or one country, with exemptions." |
| 2. Contrast | "What this means": "film costs several times as much per tonne as wood or steel" | "In France, film pays 31 times what wood pays per tonne." |
| 7 | "The rules are set out region by region below." | Cut. |

The region ledes are already strong: each opens with the operative fact.

### Electronics
| Rule | Now | Proposed |
|---|---|---|
| 1. Lead with the contradiction | "There are three ways a law decides what's covered, and which one a market uses matters more than any single product." | "Sell a phone in London and it's regulated e-waste. Sell it in most US states and it isn't. The difference is how each law draws its scope. There are three ways:" |
| 1 | "Canada's lists are widening fast." | "Alberta went from IT and AV only to 500+ product types on Apr 1, 2025. Four more provinces have added products since 2024." |
| 2, 7 | "What this means" opens with "Ask your PRO or recycler where the e-waste goes", the least urgent item, and its bullets carry no numbers. | Order: check the scope model → find the route → battery products → fees. Give each bullet a figure, e.g. California $4–6 per screen device, Alberta 500+ types, China's catalog from Aug 1, 2027. |

House style (not the guide, but it shows up next to the guide's fixes): electronics uses ISO dates throughout ("2026-12-15"). The other three pages and the house style use "Dec 15, 2026". It also has British spellings: "Labelling", "licence".

---

## Suggested order
1. Settle the cups fee contradiction. The LinkedIn cups post depends on it.
2. Fix the remaining accuracy rows: foam "most", bags "the norm" and "Western", transit "3 to 30", the electronics dates table.
3. Rewrite each Summary and "What this means" in the voice above.
4. Electronics: switch to US dates.
5. Rebuild each page from its generator. Then review locally before any deploy.

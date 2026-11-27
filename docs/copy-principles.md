# Atlas Circular — Copy Principles

Standard for all user-facing text on atlascircular.com: page copy, headings, labels, buttons, stat captions, empty states and generated/templated strings.

## Voice

**Neutral and authoritative.** Write like a legal reference, not a conversation. State facts plainly, and cite where possible. No hype, no jokes, no rhetorical questions, no "we'll show you."

**US English throughout.** Use US spelling (organization, labeled, analyze), US date format (Nov 27, 2026), and US word choice ("higher," not "dearer").

Visitors are short on time and easily distracted. Copy that reads like someone talking is dense on screen and forces the reader to untangle it.

## Principles

1. **Name the page's job.** Headlines are short noun phrases ("Design obligations in packaging law"). No rhetorical questions and no full sentences. Question headings are fine only in an FAQ, where they repeat a real user question.
2. **Outcome first, context second.** Say what the visitor gets, then why it matters.
3. **Disclose in layers.** Keep caveats, methodology and sub-counts off the surface. Put them in an expandable section (the `▶ Source text` pattern), a footnote or the Methodology page. The Methodology page is itself the detail layer, so paragraphs belong there.
4. **Structure, not sentences.** Show numbers as stat rows, three or more items as a list or chips, and definitions as a legend.
5. **Full sentences in paragraph copy are fine**, as long as they don't repeat themselves or use spoken connectors. In labels, subheads and UI text, keep one idea per line.
6. **Imperative instructions.** "Filter by market." "Answer 4 questions." Not "Tell us… and we'll show you…"
7. **Cut spoken connectors.** Drop words like "already," "every one we've found," "some… some… whoever," "so here are the answers up front," "the thing is."
8. **Labels must scan.** "Lower fees in:" rather than "FEES lowered for doing it in."
9. **No repetition.** Don't restate a sentence in parentheses (for example, "Design for minimum two trips… (2 trips or rotations)").
10. **Numbers must add up.** Check templated copy for logic (no "875 reviewed; the rest are…" when there is no rest). The same stat must match across pages.
11. **Consistent terms.** One word per concept, defined once, never varied (see Glossary).
12. **No em-dash headlines.** If a heading needs a dash, it's two ideas. Pick one.
13. **Keep promos off reference pages.** Referral and upgrade offers don't belong on Methodology or Guides.

## Word budgets

| Element | Max |
|---|---|
| Eyebrow | 1–2 words |
| Headline | 8 words |
| Subhead | 15 words |
| UI body block | 25 words |
| Button / CTA | 2–4 words |
| Paragraph (detail pages) | 3–4 sentences |

## The 3-second test

A visitor scanning the page can say **what it is**, **why it matters** and **what to click**. If not, rewrite.

## Glossary

| Use | Don't use | Notes |
|---|---|---|
| region | jurisdiction, market | Generic term for any governing body Atlas tracks (EU, country, state). Matches the `REGIONS` filter label. Define once on Methodology. |
| state, country | region | Use the specific level when content is about that level: "Oregon and Colorado" are *states* in a US brief; "by state" beats "by region" there. |
| obligation | requirement, duty | A single thing a law requires |
| obligated producer | the one the law points at | Party that owes the obligation |
| law | measure, bill (when enacted) | Enacted and in force |
| measure | — | Any tracked item, including bills, amendments and pending items |
| reviewed | verified, checked | Human-reviewed classification |
| auto-classified | AI-generated, extracted | Machine classification, not yet reviewed |

Product names keep their own wording: *Priority Markets Outlook* stays as named even though "market" is otherwise replaced by "region."

## Bill modals

- **Say it once.** Each fact appears in one place only. Don't repeat the product phrase in every obligation line.
- **Match the wording to the bill's status.** For pending bills, say "proposed" and "no obligations in force yet." Use "obligations" and "next steps" only for enacted laws.
- **Title = what it does** ("Plastic wrap ban on printed publications"). The bill number, region, status and last action go in a metadata line.
- **One-sentence summary.** Put classifier reasoning ("classified as X rather than EPR because…") in an expandable *Classification details* section.
- **Key-value facts:** Applies to · Product · Requirement · Enforcement · Scope.
- **No schema keys** (`disposal_ban`), **no doubled labels** ("Not specified: Not specified"). Hide empty fields, or show "Not specified" once.
- **Full region names** ("Brazil," not "BR"). Abbreviations are fine in dense table headers.
- **Clear links:** *Official source ↗* and *Full text in Atlas →*.

Implementation: `dashboard-next/src/lib/billCopy.ts` holds the status-aware wording, full place names, empty-value cleanup and deadline-type labels shared by the bill modal and the static bill page.

## Briefs (exposure briefs and client deliverables)

- **Paragraphs and "you" are fine.** A brief is written to the client, so address them directly. Site pages stay neutral.
- **Finding-style headings are fine** for insights ("Weight beats material"). Section headings still name the job (*Findings*, *Obligated producer by state*, *What drives the fees*).
- **Check every claim against the tables.** Percentages, counts of swaps and per-unit figures must match the numbers shown.
- **Don't restate a number at another scale** ($50 per 1,000 orders = $50,000 per million). Pick one.
- **No idioms or rhetorical CTAs** ("leaves money on the table," "Want this for your own menu?").
- **Keep table cells short.** Put nuance in the note under the table.
- **Badges are 2–4 words** ("Illustrative: weights assumed").

## Before / after

**Producer Check**

Before:
> Are you the one the law points at? Four questions, answered from the statute. Packaging laws don't all make the brand pay. Some name the franchisor, some the first seller, some whoever imports the packaging. Tell us what you make, where you sell and how you're set up, and we'll show who owes the obligation in each of your markets, with the citation.

After:
> **Who's the obligated producer?**
> Packaging EPR laws don't always name the brand. Depending on the region, it's the brand owner, franchisor, first seller or importer.
> Answer 4 questions → see who owes in each region, with citations.

**Guides (Design obligations)**

Before:
> What circular-economy law already requires you to design for — and what ignoring it can cost. Every packaging design obligation we've found in circular-economy law, each quoting the clause it comes from. Pick your materials, formats and markets: General obligations apply to all packaging a law covers; Specific ones only to what you selected. 875 design obligations from 308 enacted laws in 39 jurisdictions. 875 reviewed by our team; the rest are extracted from the law text and cite it. Of the 308 laws behind this view, 146 set penalties (62 state a maximum), 78 set fees, and 45 vary fees by design. See what it can cost ↓

After:
> GUIDES
> **Design obligations in packaging law**
> What's required, and what non-compliance costs.
>
> **875** obligations · **308** laws · **39** regions
> Every obligation cites its source clause.
>
> Filter by material, format and region.
> **General:** applies to all covered packaging
> **Specific:** applies only to your selection
>
> **146** laws set penalties · **78** set fees · **45** vary fees by design
> See costs ↓

**Obligation card**

| Before | After |
|---|---|
| FEES lowered for doing it in European Union, Finland… | Lower fees in: EU, Finland… |
| Design packaging for minimum two trips/rotations and track each cycle. (2 trips or rotations) | Design for at least 2 reuse cycles and track each one. |

## Workflow

1. Inventory every user-facing string per page, including templates that generate copy from data.
2. Apply the principles above. Don't change code logic, data keys or schema.
3. For templated strings, fix the template, not one rendered instance. Check edge cases (zero, all, singular/plural).
4. Flag any data issue you find (counts that disagree, mis-tagged laws). Don't silently rewrite around it.
5. Return a changelog per page: before → after, grouped by principle.

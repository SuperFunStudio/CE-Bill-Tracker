# How we run a product and material deep dive

Adopted 2026-12-09. Transit packaging and cups are the first two dives run this way. Bags, first done on 2026-12-08, was rerun under it on 2026-12-10 (brief: `docs/deep-dive-sweep-brief-bags.md`).

A deep dive answers one question for one product: which rules hit it, where, from when, and at what
cost. Each step below has a script or a file, and a dive is done only when every step's check passes.

## Sources and checks for every pass

Every agent brief (sweep, verify, route, end of life) points here. These rules come from the cups and transit
redos, where agents marked rows "not yet confirmed" although we already held the text, a client for the
portal, or the same fact from an earlier dive.

**Source order.** For each jurisdiction, try these in order and stop as soon as one answers:
1. **Earlier dives.** `data/deep_dives/<other dive>/research.json` (`rules`, `route`, `eol`) and
   `data/deep_dives/sources.json` (law hosts, feeds and `registers`, the official lists of approved schemes).
   Cups, bags and transit share most packaging laws, schemes and registers. Start from what's recorded and
   check only where this product differs: household vs B2B route, product-specific bans and targets. Slices
   should carry the other dives' records for the same key.
2. **Our own corpus.** Prod holds the full text of the laws we've ingested.
   `GET https://api.atlascircular.com/bills/search?q=<terms>&regions=<CODE>&limit=20` returns each matching
   law with snippets; `GET /bills/{id}/text` returns its full text. Search in the law's own language.
3. **The repo's law-API clients** (`docs/deep-dive-law-apis.md`): Légifrance (PISTE), retsinformation,
   Legilux, e-seimas, the Australian and Canadian state portals, FAOLEX and about 60 more. Several are seed-only:
   if the law you need isn't among a client's seeds, say so in your reply; it feeds the adapter backlog
   (`docs/deep-dive-adapter-backlog.md`).
4. **The web:** official gazette, ministry, regulator, then the scheme's own page.
5. **Claude in Chrome** (step 8) for whatever still blocks: bot walls, JavaScript-only sites, scans.

**Reading what you fetch.**
- **PDFs:** save the file and extract its text locally (`pdftotext`, or PyMuPDF if installed). A web fetch
  often returns a PDF as unreadable binary.
- **Images and scans are readable.** A table printed as an image (LeyChile, scanned gazettes) is read by
  saving the image and opening it with the Read tool. Render a scanned PDF page to PNG first. Never stop at
  "the table is an image".
- **Is the text current?** Before you rely on a text, check that it is the consolidated version in force today
  and that no later act has repealed or replaced it. Record the version date in the locator. Denmark's row
  was once read from a replaced order (BEK 323/2025 instead of BEK 851/2026).

**Keeping what you find.**
- A route pass or a hand check that reaches an official list of approved schemes records it in
  `route.official_list_url` or `manual_check.primary_url`. `deep_dive_refresh.py save` copies these into
  `sources.json` under `registers`, so the next dive starts there. The law clients don't cover registers.
- A client that failed, or a law missing from a client's seeds, goes in the agent's reply. The main
  session adds a failing client to `KNOWN_FAILURES` in `scripts/deep_dive_adapter_backlog.py`, and after every
  dive reruns it (`venv/Scripts/python.exe scripts/deep_dive_adapter_backlog.py`). That regenerates
  `docs/deep-dive-adapter-backlog.md`: what to fix, which seeds to add and which adapters to build next, ranked by
  what the dives needed.
- Seeds are not added by hand any more: once the page is approved, step 9 turns the dive's cited laws into
  adapter seeds (`scripts/deep_dive_seed_candidates.py`).

**Lint before the page build.** Run `python scripts/deep_dive_lint.py --dive <dive> --compare <other packaging
dives>`. It flags:
- working notes in text that reaches the page;
- route or end-of-life rows rated medium or high on a secondary source alone;
- rules verified "wrong" that are still live;
- EU members restating the EU baseline;
- routes or schemes that disagree with another dive for the same jurisdiction.

A difference can be right: a B2B route really can differ from the household one. Review each flag, fix or
explain it, then build.

## 1. Read prod first

`scripts/deep_dive_inventory.py --dive <name>` (read-only) lists what prod already holds for every
jurisdiction on the checklist:
- laws that name the product;
- general packaging laws that cover it by default;
- fee and tax rows that name it;
- upcoming deadlines.

Each jurisdiction lands in one of three tiers:
- **specific**: prod names the product;
- **general**: prod has packaging law, but nothing naming the product;
- **none**: prod holds nothing.

A new dive needs its search patterns added to `DIVES` in that script. Include native-language terms: an
English-only pattern is one of the ways a US/EU lean gets in.

## 2. Coverage checklist: every jurisdiction gets a verdict

The checklist (`scripts/deep_dive_universe.py`) has two layers:
- **Baseline: every region prod already holds**, plus every US state, Canadian province, Australian
  state and UK nation prod holds a law for. It is read from prod at run time, so a newly ingested
  country joins automatically.
- **Additions:** jurisdictions with packaging or single-use rules that prod lacks. This layer is how
  research reaches places our data hasn't.

Research gives each jurisdiction a verdict for the product:
- **applies**;
- **partial**: covers part of the product, e.g. foam cups only;
- **no_rule**;
- **unknown**: we couldn't tell, with a note of what was searched.

A dive isn't done while any jurisdiction lacks a verdict.

How the research is split:
- **Effort goes where we are blind.** Jurisdictions in the "none" and "general" tiers get full
  research, in the local language, at the gazette, ministry and PRO. "Specific" ones are verified
  against prod, not researched from scratch.
- **Agents are split by region, with more agents for the thin regions.** The EU and the US get one or
  two agents each. Latin America, Asia, the Middle East, Africa and Oceania each get their own.
- **Plan the search budget before launching.**
  - Web searches are rationed per turn and shared by every agent started in it: 200 by default.
    `CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION=500` is set in the user's Claude Code settings, but it's not
    yet confirmed to lift the per-turn cap.
  - Give each agent an explicit share in its task, e.g. 20 searches, and keep about 20% in reserve.
  - Launch only as many agents per turn as the budget supports, about 8 at 20 each out of 200. Run the
    rest in the next turn.
  - Page fetches aren't rationed, so agents fetch known official sources first. Every saved sweep adds
    its sources to `data/deep_dives/sources.json` (see step 5), so each sweep needs fewer searches than
    the one before.
  - An agent that runs out marks the rest "unknown"; the refresh check re-queues those automatically.
    Running out of budget makes the dive slower, never wrong.
- **Every agent works from the same brief:** `docs/deep-dive-sweep-brief.md`, which includes the output
  schema. The brief names transit and cups as its two products; for a new dive, rewrite that section.

The coverage table, broken down by continent, is part of the output. It shows at a glance whether the
checking was spread evenly.

## 3. Rank by urgency, money and reach

`scripts/deep_dive_rank.py --dive <name>` scores every rule found, from 0 to 9, on three parts:

| Part | 3 | 2 | 1 | 0 |
|---|---|---|---|---|
| **Urgency** | next date within 12 months | in force now, or a date 1–2 years out | a date more than 2 years out | pending with no date, or repealed |
| **Money** | binding, with a fee or tax figure from the law or the PRO | a binding obligation without a figure (ban, target, take-back), or a figure only from a secondary source | pending | — |
| **Reach** | all producers nationally | above a threshold, or one sector | one city | — |

The ranking decides:
- **What blocks publishing.** This rule is the founder's decision of 2026-12-09.
  - Every prod error blocks.
  - A missing item blocks when it scores **8 or more** and sits in a jurisdiction prod already holds.
    A score of 8 needs either a figure from the law or PRO, or a date within 12 months. The first run
    showed that a threshold of 7 blocks almost every national ban.
  - Everything else the sweep found missing goes to the ingestion backlog
    (`scripts/deep_dive_backlog.py` → `docs/ingestion-backlog-from-deep-dives.md`). That includes rules
    in jurisdictions prod doesn't hold yet. So each dive seeds the next ingestion round.
- **Verification before fixing.** Sweep flags are leads. Each blocking item is checked against its
  primary source by verification agents (`docs/deep-dive-verify-brief.md`) before it becomes a ledger
  item and a fix script. The agents see prod's full records for the jurisdiction, because many
  "missing" claims are just a label the keyword match didn't catch.
- **Fix order.** Fixes run from the highest score down.
- **What we ask the founder to download.** A blocked or form-gated schedule is requested only when the
  rule it supports scores 7 or more.

## 4. Gap ledger and prod fixes

This step is unchanged; see `scripts/deep_dive_gap_ledger.py` and the deep-dive-gap-ledger memory:
- Each error and missing item becomes a Gap with a SQL check.
- Fixes are idempotent, dry run first, and applied with approval.
- Fee figures come from the law or the PRO only.

## 5. Save the sweep

`scripts/deep_dive_refresh.py save --dive <name>` stores the verdicts and research in the repo, under
`data/deep_dives/<name>/`. With them goes a fingerprint of what prod held for each jurisdiction at the
time: its tier, the law ids naming the product, the fee labels naming it, and its count of packaging laws.

**Verification covers every source, not only blocking gaps** (from the electronics dive, 2026-12-12).
Besides the blocking gaps, the verify pass checks these against a primary source, using the "Source
checks" section of `docs/deep-dive-verify-brief.md`:
- every rule that cites only a secondary source;
- every low-confidence verdict;
- every rule and scope record in jurisdictions prod doesn't hold.

`deep_dive_refresh.py stamp --dive <name> --groups "<prefix>*"` then records the results on the saved
records:
- **Rules** get a `verification` entry: status, date, primary URL and locator.
- **Corrected fields** keep their sweep value under `sweep_values`.
- **Scope and verdict checks** are stored the same way.
- **Gap verdicts** go under `gap_verifications`.

A later `save` carries stamps forward.

**Country profiles.** `scripts/deep_dive_profiles.py` merges every dive's records into one profile per
jurisdiction (`data/deep_dives/profiles.json`, `docs/deep-dive-country-profiles.md`). It grades each rule
as one of:
- **verified**: checked by a verification agent;
- **cited**: the sweep cites a primary source, not yet re-checked;
- **lead**: secondary source only, or the primary copy couldn't be reached;
- **refuted**: verification found it wrong.

So each dive adds to what we know about countries we haven't ingested, and ingesting one starts from its
verified rules. Run it after every `save` or `stamp`.

## 6. Keep it current as prod grows

Run `deep_dive_refresh.py check --dsn ... --all`:
- after ingesting a new country or adapter;
- after a big extraction backfill;
- monthly in any case.

For every saved dive, it lists the jurisdictions where:
- prod now holds something it didn't, such as a new region, a new law naming the product, a new fee row
  or a changed count of packaging laws;
- there's no verdict yet;
- the verdict is over a year old.

It writes a research slice for just those jurisdictions. The re-sweep uses the same brief
(`docs/deep-dive-sweep-brief.md`), then runs steps 3 to 5 again, and the page is updated from the
result. A new region therefore never needs a whole dive redone, only its own row.

## 7. Page

The page is built from the research doc. It goes live at 0 blocking, with two more requirements:
- It states the coverage: "we checked N jurisdictions; the rules apply in X, partly in Y; none found
  in Z; couldn't confirm W".
- It carries the "check current rates" note.

What the public page leaves out, per the founder's decision of 2026-12-10, since pages are made to be shared:
- **No gaps, confidence or corrections sections.** Open items and the database corrections stay in
  the research doc and the gap ledger. A reader with a question uses the follow-up at the end.
- **The page ends with Sources**, right after the "what this means" section, then a single soft
  follow-up: "Questions on this deep dive?" with a "Get in touch" button (lead source
  `deep_dive_question_<slug>`). The header button asks the same question ("Questions? Get in touch"), and
  there's no "request a deep dive" pitch anywhere on the page, since these pages go to clients.
- **Every table and chart offers its data as CSV.** The article builds it from the blocks.
  Charts need a `figureCsv` case in `components/deepDive/figures.tsx`.

## 8. Close the last unconfirmed rows by hand (Claude in Chrome)

After the agent passes and their check passes, some rows still show "not yet confirmed from an official
source". Their sources block bots, need JavaScript, or are scanned PDFs. First retry them through the repo's
law-API clients (`docs/deep-dive-law-apis.md`). Then hand what's left to the founder for Claude in Chrome:

1. Generate a handoff doc from research.json: the rows the page shows as unconfirmed, in 2–4 self-contained
   batches by region. Each batch opens with a prompt to paste (what the dive covers, official sources only,
   the JSON shape to return). Each item gives the current value, what's needed, URLs to start from, why the
   automated check failed, and any lead from earlier dives. Transit's generator is
   `tmp/deep_dive/builders/transit_chrome_handoff.py` → `tmp/deep_dive/transit2/CHROME_HANDOFF.md`; cups' is
   `tmp/deep_dive/cups3/CHROME_HANDOFF.md`.
2. The founder pastes one batch at a time and returns the JSON arrays
   (`tmp/deep_dive/verify/<dive>_manual_checks_<batch>.json`).
3. Review before applying. Hold confidence down where the check still rests on a non-official copy or names
   no list. Turn a "confirmed: no route" into `system: none`. Drop corrections that only restate the EU
   baseline. Then apply (`tmp/deep_dive/builders/apply_<dive>_manual.py`), rebuild the page and rerun the
   overflow and nav checks.
4. Whatever is still unreachable goes on a short manual-search list for the founder
   (cups: `tmp/deep_dive/cups3/MANUAL_SEARCH.md`).

## 9. Once the page is approved for the live site: turn the dive's laws into adapter seeds

Run this after the founder approves the page to go live, so the laws the dive relied on keep refreshing
through the law adapters instead of sitting in the research doc:

```
venv/Scripts/python.exe scripts/deep_dive_seed_candidates.py --dive <dive> --dsn <prod DSN>            # plan
venv/Scripts/python.exe scripts/deep_dive_seed_candidates.py --dive <dive> --fetch --write --dsn <prod DSN>
venv/Scripts/python.exe scripts/ingest_foreign.py --region <KEY> --only-new --dsn <prod DSN>          # per adapter
```

- It reads every law the dive cited, works out the adapter id from the URL, and skips what an adapter already
  seeds or prod already holds. It also skips a law that prod holds under another id, matched on the source
  URL: usually a row the dive's own fixes added (`dd:` id). Those are listed with "same law already in the DB";
  merge one into the adapter's id only if it should refresh (as done for B.C. Reg. 254/2023 and Ley 21.368).
- It test-fetches each new id through the real adapter. `--write` saves only the ones that fetched, to
  `data/foreign_seeds/<KEY>.json`, which `sync_foreign` merges into discovery. No edit to `foreign.py`.
- Citations it can't turn into an id go to `data/deep_dives/needs_id.json`: the work list for a
  Claude-in-Chrome id lookup. Add a resolver to `RESOLVERS` in the script when a portal's URLs carry the id.
- Then rerun `scripts/deep_dive_adapter_backlog.py` (step "Keeping what you find").

Ordering with step 4: `apply_deep_dive_fixes.py` now matches a law already in prod (same region, same source
URL or law number) before adding a `dd:` row, so running seeds first and fixes second doesn't duplicate either.

This closed 41 cups rows and 20 of 24 transit rows.

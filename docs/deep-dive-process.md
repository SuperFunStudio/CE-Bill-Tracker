# How we run a product and material deep dive

Adopted 2026-12-09. Transit packaging and cups are the first two dives run this way. Bags, first done on 2026-12-08, was rerun under it on 2026-12-10 (brief: `docs/deep-dive-sweep-brief-bags.md`).

A deep dive answers one question for one product: which rules hit it, where, from when, and at what
cost. Each step below has a script or a file, and a dive is done only when every step's check passes.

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

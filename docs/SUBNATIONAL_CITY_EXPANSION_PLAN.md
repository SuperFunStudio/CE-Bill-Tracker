# State, province and city law outside the US: plan

Status (2026-12-18): Waves 0-3 and both browser hand-off passes are on prod; all code deployed
2026-12-17. What's left is under "Still open".
Extends `docs/FEDERATED_EXPANSION_PLAN.md` (AU/CA/CN sources) and the US city layer
(`data/seed/municipal_ordinances.json`, `scripts/import_municipal_ordinances.py`).

## What prod holds today (read-only audit, 2026-12-16 05:00 UTC)

**The tree has no non-US state or city nodes.** 57 countries, 52 US states, 15 US cities. All 902
CE-relevant non-US laws attach at country or bloc level; none at state level.

**Sub-national bill rows already exist, from two paths, with three code styles:**

| Path | Rows | Codes | Jurisdiction attached | Visible (ce_relevant) |
|---|---|---|---|---|
| Province/state clients (`sync_foreign`) | CA-BC 10, CA-ON 5, CA-QC 3 (synced 2026-12-16), AU-NSW 2, AU-QLD 1, AU-TAS 1, BE-VLG 3, BE-WAL 3 | ISO | to the **country** node (CA-QC: none, backfill not run) | yes, except the Québec EQA |
| Deep-dive fixes (`apply_deep_dive_fixes.py`, `dd:` ids) | 21 rows: MX-JAL/NLE/PUE/YUC/ZAC, IN-MH, BE-BRU ×2, CA-ON, UK-ENGLAND ×3, UK-NI ×2, UK-SCOTLAND, UK-WALES ×2; cities BE-BRU-BRUXELLES, BR-SP-SAO_PAULO, CA-BC-VANCOUVER, US NM-SANTAFE | ISO for MX/IN/BE; long names for the UK; city slugs with and without underscores | **none** (the insert copies the jurisdiction of an existing row with the same state, and there is none) | **no**: 19 of 21 are `ce_relevant = false` (see below) |
| UK client | 39 devolved instruments (ssi 16, wsi 10, nisr 11, asp 1, asc 1) | stored as plain `UK` | country | yes |

**`producer_charge.jurisdiction` already carries city codes**, with no bill behind them: `DE-TUEBINGEN`,
`DE-KONSTANZ`, `DE-FREIBURG`, `DE-POTSDAM` (packaging taxes), `BR-SP-SAO_PAULO` ×4, `US-CO-DENVER`,
`US-NM-SANTAFE`, and `UK-ENGLAND/SCOTLAND/WALES/NI` bag charges. That column is the full code (`US-CO`,
`CA-BC`), the same shape this plan proposes for `jurisdiction_code()`. (The earlier draft said the
Tübingen, Konstanz and Freiburg taxes were national bill rows. They are charge rows only.)

**Deep-dive rows are being hidden by the nightly classifier.** `apply_deep_dive_fixes.py` inserts rows
with `ce_relevant = true` but no `confidence_score`. The classification cycle in
`app/scheduler/jobs.py` selects every row whose score is NULL; these rows can't be classified (most
have no text), so the stall guard at jobs.py:583-590 force-resolves them to score 0 and
`ce_relevant = false`. Prod: 82 of 125 `dd:` rows flipped (66 on 2026-12-11 04:00 UTC, 16 on
2026-12-14 03:17), US rows included. 23 rows added 2026-12-15 22:35 UTC still have no score and are
exposed on the next run. This bug sits outside this plan, but every city row the plan adds through
that script would meet it, so it is fixed first (Wave 0, step 0).

**Duplicates:** the Wales single-use plastics Act is in twice (`dd:UK:2023 asc 2` 129519, state
UK-WALES, and `UK:leggov:asc/2023/2` 108172, state UK); England's SI 2023/982 is in twice as `dd:` rows
(128180 and 129518). The fix script's "match a law already in prod" check misses a law whose
`foreign_id` format or state differs.

**US gap found in passing:** `NM-SANTAFE` has a bill and a charge in prod but no node in
`US_MUNICIPALITIES`, so it attaches nowhere.

## What the dives tell us

Data: every rule in the five dives (`data/deep_dives/{bags,cups,electronics,transit,wraps_dips}/research.json`),
US states excluded. 117 rules carry `reach: "city"`. About half of those are really state-level
(Selangor, Lagos State, Tamil Nadu, Hainan, Bali, the Dubai and Abu Dhabi emirates). Others are
state rules recorded under a national key with `reach: "all"` (Buenos Aires province, Rio de Janeiro
state, Estado de México, Sindh, Punjab). I re-sorted them by hand into the two tiers below; false
positives (EU Member State duties, national laws applied regionally, such as Korea's Jeju cup
deposit) are dropped.

Score = 2 × dives citing the place + rules cited, the same shape as `docs/deep-dive-adapter-backlog.md`.

### Ranking: countries with sub-national or city rules inside a national key

| # | Country | Score | Dives | State/province rules | City rules |
|---|---|---|---|---|---|
| 1 | Canada (cities) | 28 | bags, cups, wraps | (provinces have own keys, below) | Edmonton 7 (+ Calgary, repealed), Toronto 6, Montréal 3, Vancouver 3 (mostly repealed), Regina 2 |
| 2 | UAE | 17 | bags, cups, electronics, wraps | Dubai ECR 124/2023 ×4, Abu Dhabi SUP policy ×4, Tadweer EPR pilot | — |
| 3 | Mexico | 16 | bags, cups, wraps | CDMX Ley de Residuos Sólidos art. 25 XI BIS, Edomex Código para la Biodiversidad ×3, Colima, Chiapas | Zapopan ×3, Tijuana (press only) |
| 4 | Argentina | 14 | bags, cups, electronics, wraps | Buenos Aires prov. Ley 13.868, Ley 14.321 RAEE ×3; Chaco Ley 3700 ×2; CABA Ley 3.147 | — |
| 5 | Brazil | 13 | bags, cups, wraps | Rio de Janeiro Lei 5.502 ×2; Distrito Federal Lei 6.864 | São Paulo Lei 15.374, Lei 17.261 ×3 |
| 6 | Switzerland | 13 | bags, cups, wraps | Basel-Stadt USG BS § 20a; Geneva LGD art. 11A; Bern GGV art. 17a | Ville de Genève ×2, Stadt Bern |
| 7 | India | 12 | bags, cups, wraps | Tamil Nadu G.O. 84 ×3, Maharashtra 2018 notification, Kerala (HC order + Green Protocol) | — |
| 8 | Pakistan | 12 | bags, cups, wraps | Islamabad CT SROs 2013/2019/2023 ×4, Punjab 2023 regs, Sindh 2014 rules | — |
| 9 | Malaysia | 12 | bags, cups, wraps | Selangor ×3, Penang, Perak, Federal Territories (KL) | — (all are state policies with no instrument found) |
| 10 | Belgium | 9 | bags, cups | Brussels Brudalex ×2, VLAREMA, Walloon Waste Decree 2023 | Ville de Bruxelles events rule |
| 11 | China | 9 | bags, cups, wraps | Hainan SEZ regulation ×3 | — |
| 12 | Nigeria | 9 | bags, cups, wraps | Lagos State directive ×3 (no gazetted text found) | — |
| 13 | Philippines | 9 | bags, cups, wraps | — | Quezon City SP-2868, SP-2876 ×2 |
| 14 | Indonesia | 8 | bags, cups | Jakarta Pergub 142/2019 ×2, Bali Pergub 97/2018 ×2 | — |
| 15 | Germany | 6 + prod | cups, wraps | — | Potsdam Verpackungssteuersatzung ×2; Tübingen, Konstanz, Freiburg already in prod |
| 16 | Australia (cities) | 6 | cups, wraps | — | Hobart By-law 1/2020 ×2, Darwin (council policy) |
| 17 | Vietnam | 6 | bags, cups | Hanoi Resolution 22/2025/NQ-HĐND ×2 | — |
| 18 | Austria | 4 | cups | Wien AWG § 10d, Upper Austria AWG § 4a | — |
| — | Myanmar, Egypt, Bolivia | ≤ 6 | | Yangon/Mandalay/Naypyitaw orders, Red Sea governorate, La Paz department | press sources only |

### Ranking: sub-national keys of their own (federations)

These are scored in the adapter backlog already; listed so the whole tier is in one place.

| Jurisdiction | Rules | Dives | Client today | Backlog item |
|---|---|---|---|---|
| UK: England / Wales / Scotland / NI | 14 / 13 / 11 / 10 | 4 each | UK (legislation.gov.uk), all stored as state "UK" | re-tag, no new source (see Wave 0) |
| CA-QC, CA-BC | 17, 21 | 5, 4 | yes | seeds (QC food-safety, BC Reg 254/2023) |
| AU-SA | 13 | 5 | none | build (RTF + WAF) |
| CA-SK | 11 | 4 | none | build (PDF) |
| CA-NS | 10 | 4 | none | blocked: non-commercial licence |
| CA-NB | 9 | 4 | none | build (laws.gnb.ca) |
| AU-NSW, AU-WA, CA-MB | 9 each | 5, 5, 4 | yes | NSW fix (403, missing POEO seed), MB seed |
| AU-ACT | 5 | 4 | yes | fix (HTTP 999 to scripts) |
| AU-VIC | 5 | 5 | none | blocked: personal-use licence, needs legal review |
| CA-PE, CA-NL, AU-NT, CA-YT, CA-NT | ≤ 5 | ≤ 3 | none | later |

## Sources per tier

Grades: **A** = API or deterministic URL, fits an existing client; **B** = stable official per-document
URL (HTML or PDF), seedable through a `url` seed (`FaolexSeedClient` already supports `url`, `html`,
`start`/`end`); **C** = no official text found, only a policy page or press.

| Country | State/province source | Grade | City source | Grade |
|---|---|---|---|---|
| China | flk.npc.gov.cn also holds 地方性法规 and 经济特区法规; existing `ChinaFlkClient` takes a seed (Hainan) | A | — | — |
| Indonesia | peraturan.bpk.go.id holds Perda/Pergub; existing `IndonesiaBpkClient` takes a seed. Fallback jdih.jakarta.go.id (reachable) | A | — | — |
| Austria | RIS OGD API `data.bka.gv.at/ris/api/v2.6/Landesrecht` (all nine Länder, same API as `AustriaRisClient`) | A | Vienna = Land, same source | A |
| Korea | law.go.kr Open API `target=ordin` (local ordinances), same key issue as KR | A | same | A |
| UK | already ingested: types asp/ssi = Scotland, anaw/asc/wsi = Wales, nia/nisr = NI; England-only uksi via the extent metadata | A | — | — |
| Canada | existing BC/ON/MB/QC/AB clients; new SK (publications.saskatchewan.ca, PDF), NB (laws.gnb.ca), PE, NL; NS blocked | A/B | city by-law PDFs: toronto.ca (Municipal Code ch. 702), montreal.ca / guichetguta.ca, edmonton.ca, vancouver.ca, regina.ca | B |
| Australia | existing NSW/QLD/TAS/ACT/WA; new SA (RTF, retry-once WAF, curl_cffi); VIC licence-blocked; NT .doc | A/B | Hobart by-law (hobartcity.com.au PDF) | B |
| Belgium | FAOLEX for VLG/WAL today; add BE-BRU via FAOLEX or ejustice.just.fgov.be | A/B | bruxelles.be règlement communal | B |
| Switzerland | cantonal collections; BS (gesetzessammlung.bs.ch) and BE (belex.sites.be.ch) appear to share one LexWork URL grammar, so probe one client for both; GE silgeneve.ch. LexFind.ch indexes all cantons, so check its terms before using it | B (probe) | Ville de Genève and Stadt Bern: council decisions and permit conditions, no regulation text | C |
| India | FAOLEX for state notifications where present (Maharashtra 2018); `url` seeds to tnpcb.gov.in / mpcb.gov.in PDFs; indiacode.nic.in holds state Acts but not G.O.s | B | no unified source (city bye-laws come out through state gazettes) | C |
| Pakistan | FAOLEX holds Pak-EPA SROs (ICT); Punjab epd.punjab.gov.pk PDF, Punjab Code site; Sindh sindhlaws.gov.pk | B | ICT is a subdivision, not a city tier | — |
| Mexico | CDMX data.consejeria.cdmx.gob.mx (reachable); state congress PDFs (Edomex, Colima congresocol.gob.mx, Chiapas semahn); ordenjuridico.gob.mx aggregates state law, needs a probe | B | Zapopan Gaceta Municipal PDF (servicios.zapopan.gob.mx:8000); Tijuana press only | B / C |
| Brazil | FAOLEX (RJ Lei 5.502); SINJ-DF for Distrito Federal; LexML Brasil SRU endpoint indexes state + municipal norms, needs a probe | A/B | legislacao.prefeitura.sp.gov.br (reachable, one page per norm) | B |
| Argentina | normas.gba.gob.ar (Buenos Aires prov.), CABA boletinoficial.buenosaires.gob.ar; SAIJ indexes provincial law. No national AR client yet | B | — | — |
| UAE | Dubai Legislation Portal dlp.dubai.gov.ae; Abu Dhabi EAD circulars (PDF). No national AE client yet | B / C | — | — |
| Vietnam | vbpl.vn (national normative-document DB, includes provincial resolutions), needs a probe | B | — | — |
| Philippines | — | — | quezoncity.gov.ph / QC council ordinance PDFs | B |
| Germany | — | — | city Satzung PDFs (potsdam.de and the existing Tübingen/Konstanz/Freiburg sources) | B |
| Malaysia, Nigeria, Myanmar, Egypt, Bolivia | state policies, directives and governor decisions with no instrument found | C | — | — |

## Data model

### Codes

- **Subdivisions use ISO 3166-2.** The three precedents already match it: `CA-BC`, `AU-NSW`, `BE-VLG`
  are all ISO codes. New ones: `AE-DU`, `AE-AZ`, `MX-CMX`, `MX-MEX`, `BR-RJ`, `BR-DF`, `AR-B`, `AR-C`,
  `CH-BS`, `CH-GE`, `CH-BE`, `IN-TN`, `IN-MH`, `IN-KL`, `PK-IS`, `PK-PB`, `PK-SD`, `ID-JK`, `ID-BA`,
  `CN-HI`, `AT-9`, `AT-4`, `VN-HN`, `MY-10` (Malaysia's ISO codes are numeric; names come from aliases).
  Prod's MX-JAL/NLE/PUE/YUC/ZAC, IN-MH, BE-BRU and CA-QC rows already follow it.
- **UK nations follow ISO too (decided 2026-12-16):** `UK-ENG`, `UK-SCT`, `UK-WLS`, `UK-NIR`. These
  are the ISO subdivision suffixes under our region code `UK` (ISO's own prefix is `GB`). The rename
  covers prod bills, `producer_charge.jurisdiction` (curated rows in `producer_charges_curated.py`) and
  the dive keys in `research.json`, where `UK-ENGLAND` is used today.
- **Cities: `<subdivision>-<CITY>`, letters only**, for example `CA-QC-MONTREAL`, `CA-AB-EDMONTON`,
  `DE-BW-KONSTANZ`, `MX-JAL-ZAPOPAN`, `PH-00-QUEZONCITY`. Prod's `BE-BRU-BRUXELLES` and `CA-BC-VANCOUVER`
  fit. Two prod codes don't, and get renamed in Wave 0: `BR-SP-SAO_PAULO` → `BR-SP-SAOPAULO` (1 bill,
  4 charges) and the German charge codes `DE-TUEBINGEN/KONSTANZ/FREIBURG` → `DE-BW-…`,
  `DE-POTSDAM` → `DE-BB-POTSDAM` (4 charges, defined in `producer_charges_curated.py`). The US form stays
  as it is (`OR-PORTLAND` with region `US`), because US state codes are not namespaced.
- **A city that is itself a first-level subdivision is a state-level node**: Jakarta (`ID-JK`),
  Mexico City (`MX-CMX`), CABA (`AR-C`), Brussels-Capital (`BE-BRU`), Vienna (`AT-9`), Basel-Stadt
  (`CH-BS`), Islamabad (`PK-IS`), Kuala Lumpur (`MY-14`), Hanoi (`VN-HN`), Dubai and Abu Dhabi, Brasília
  (`BR-DF`). The city name goes in its aliases. That covers about a dozen of the "capital city" rules
  the dives cite, so the state tier carries most of the work.
- `bills.state` is `String(16)`. The longest code above is 16 (`PH-00-QUEZONCITY`, `BE-BRU-BRUXELLES`).
  Keep the column and add a test that every seeded code fits, rather than migrate.

### Jurisdiction tree (`app/geo/jurisdictions.py`)

1. Add `SUBNATIONAL: dict[str, tuple[name, kind, aliases]]` keyed by the ISO code; `kind` is the
   display word (province, state, canton, emirate, Land, territory, region), and `level` is always
   `state`. Parent = the country prefix. Path `world.ca.ca_qc`.
2. Add `MUNICIPALITIES` for non-US cities, `level = municipality`, parent = its subdivision, path
   `world.ca.ca_qc.ca_qc_montreal`. Keep `US_MUNICIPALITIES` as is.
3. `jurisdiction_code()`: for non-US rows, return `state` when it starts with `region + "-"`, else
   `region`. Today every `CA-BC`/`AU-NSW`/`BE-VLG` row attaches to the country node, because the
   function ignores `state` outside the US (the memory's "phase 2", never built). This one change plus a
   `backfill_jurisdictions.py` run re-homes them. The output then matches the full codes
   `producer_charge.jurisdiction` already stores (`CA-BC`, `US-CO-DENVER`).
4. Delete the second copy of `jurisdiction_code` in `app/synthesis/design_filter.py` and import the one
   in `app/geo`; it ignores `state` for non-US rows too.
5. The frontend mirror (`dashboard-next/src/lib/jurisdictions.ts`, `US_CITY_NAMES`) has to grow the
   same lists. Prefer serving the node list from the API over hand-mirroring two more dicts.

**Alias collisions to guard in `tests/test_api/test_jurisdiction_tree.py`:** Punjab (IN and PK),
Victoria (AU-VIC and the BC capital), Distrito Federal (BR-DF, and Mexico City's old name), "México"
(country alias vs Estado de México), Buenos Aires (province vs CABA), Geneva/Bern/Basel (canton vs city:
give the city node "Ville de Genève", "City of Geneva", "Stadt Bern"), "Capital Territory" (ACT vs ICT),
Lagos (also a Portuguese town), Georgia and Washington (already handled for the US). Bare ISO codes are
never aliases (`AR-B`, `MY-10` mean nothing to a reader, and short ones collide).

### Ingestion

- **Per-law sub-national code.** Add `ForeignLaw.subnational: str | None` and, in `sync_foreign`,
  `state_code = law.subnational or client.subnational or law.region`. Today a client stamps one code,
  so a national client cannot carry a state seed. With this, the cheapest wins are seed lines: a
  `"sub": "CN-HI"` on a flk seed, `"sub": "PK-PB"` on a FAOLEX seed.
- **Cities get full text, not summary-only rows.** The US importer stores no text. Outside the US,
  use a `CitySeedClient(FaolexSeedClient)` per country with `url` seeds pointing at the city's own PDF
  or HTML (`_pdf_to_text` and the `html`/`start`/`end` markers already exist). Rows then flow through
  the normal classifier and Sonnet extraction, and get deadlines and compliance details like any
  other law.
- `foreign_id` stays `"<REGION>:<source>:<id>"`; the `source` names the city (`CA:montreal:21-040`).

### Counting rules and the tier filter (decided 2026-12-16)

- **Every tier counts toward its country by default**: national, state/province and city law all sit
  in the country's totals (globe, laws-in-force, coverage). This changes one thing today: US city
  ordinances are now left out of laws-in-force (`app/api/bills.py:739`, `openstates_id LIKE 'muni:%'`),
  and they would be counted.
- **A tier filter narrows it**: `All` (default) · `Regional bloc` · `National` · `State/province` ·
  `City`. One control, same five options, same meaning in every region:
  - Regional bloc = `level = bloc`: the EU today; later any bloc that issues binding law to its members
    (EAC, ECOWAS, Mercosur, ASEAN, CARICOM) as it is ingested. The tree already has this level.
  - National = `level = country`, including federal law (US federal, CA/AU federal).
  - State/province = `level = state`: US states, provinces, Länder, cantons, emirates, UK nations.
  - City = `level = municipality`.
- **The convention this follows.** No single standard names these tiers, but the sources we already
  use agree on the shape:
  - FAOLEX, our biggest foreign source, files each record under a country, a *regional organization*
    (bodies that issue rules their member states approve, such as the EU and ASEAN) or a *territorial
    subdivision* (constitutionally autonomous units with their own legislative power). That is three
    of our five tiers, with the bloc kept apart from its members.
  - EUR-Lex keeps EU acts apart from the member-state laws that transpose them, and links the two:
    every directive lists its *national implementing measures* (title, date, directive transposed).
  - ISO 3166 has `EU` as an exceptionally reserved code, and ISO 3166-2 has the subdivisions, so the
    codes need no house scheme. ELI is the EU's standard for law identifiers, already used by the UK
    and French adapters.
  - OECD multi-level governance work uses the same supranational / national / subnational split.
- **EU acts count under the EU, not under each member.** A French total counts French law only;
  directives are shown beside it (the existing "bloc-wide frame shown under member states"), not added
  to it. That avoids counting the same obligation 27 times, and keeps France's DDADUE, as a French law,
  in France's National tier.
- **Transposition links (new, Wave 1).** Add a `transposes` relation from a national law to the EU act(s)
  it implements, filled from EUR-Lex's national implementing measures data (CELLAR, which the EU
  client already queries). With it, an EU directive's page lists each member's transposing law, and a
  national law shows which directive it implements. Today that link exists only as text in titles
  ("transposing the Waste and Packaging Directives"). The same relation later covers other blocs.
- **Defined once, in the backend.** The tier comes from the bill's jurisdiction node level, through one
  helper in `app/geo` that every endpoint uses (bill search, Explore, the butterfly and coverage
  aggregates, laws-in-force, the globe). Query param `tier=all|bloc|national|state|city`, kept in the page
  URL. Rows without a jurisdiction can't be tiered, so Wave 0 attaching every row is a prerequisite;
  a test fails if any CE-relevant row has a NULL `jurisdiction_id`.
- **UI:** one segmented control component, in Explore's advanced filters and on the butterfly page
  first, then wherever a country total is shown.
- **Balance across regions.** The filter will make the uneven coverage visible: the US has all 50
  states and 16 curated cities; most countries have no state or city rows yet. Same principle as the
  dives' 9-region layout: measure coverage per region and per tier (add a tier column to the
  coverage-gap dashboard), say on the page when a tier is curated rather than complete ("City law:
  curated, N cities"), and build the waves below so each region gets its state and city tier, not
  just the regions that are easy to reach.
- Any per-state tally must keep keying on a known list (`STATE_NAMES` for the US; `SUBNATIONAL` for
  the rest), never on raw `state` values (lesson in the municipal-ordinances memory).
- `research.py`'s sub-national ranking filters `level == 'state'`, so provinces, cantons and emirates
  join it automatically. Check that the ranking still reads fairly when 50 US states sit beside four
  Swiss cantons.

## Build order

### Wave 0: plumbing and re-homing (no new sources, about 1 session)

**Built locally 2026-12-16, awaiting review.** What landed, beyond the steps below:
- England-only instruments are found by a "(England)" title first, then by an extent of England alone:
  extent says where a law forms part of the law, not where it applies (the plates/polystyrene ban,
  uksi/2023/982, extends to England and Wales).
- Five UK duplicates, not two: the three bag-charge SIs were in prod twice too (dive row and leggov
  row). The re-homing script folds each into the adapter row and takes the dive row out of scope.
- The leggov adapter now stamps the nation itself (`uk_nation`), and a sync never moves a re-homed row
  back to its country, so a refresh keeps the result.
- No ingestion path set `jurisdiction_id` (9,420 prod rows were unattached, about 9,000 of them US
  bills, invisible to place-scoped research). Foreign sync now sets it on write, and the nightly run
  attaches any row still missing it (`attach_unplaced_bills`).
- Bare two-letter state filters (bills, compliance, deadlines, Explore) keep US rows: Albania's rows
  carry state "AL" and Canada's "CA", the same letters as Alabama and California.
- Step 5 uses a sidecar (`data/deep_dives/rule_jurisdictions.json`, built by
  `scripts/deep_dive_rule_jurisdictions.py`) instead of editing the published research.json files; the
  adapter backlog ranks 52 non-US state and city places from it.

0. **Stop the classifier hiding deep-dive rows. Code fixed locally 2026-12-16; prod data restore
   awaiting a yes.** The cause was the pipeline's Stage 1 keyword gate, not the stall guard: the
   nightly cycle ran unscored rows through it, and it is tuned to US bill language.
   - `apply_deep_dive_fixes.py` now inserts with `confidence_score = 1.0`, like the other curated
     importers. It runs locally, so this protects the next batch immediately.
   - `run_classification_cycle` skips `dd:` rows and sends non-US rows to the LLM without the keyword
     gate, as foreign ingestion already does. Takes effect on deploy.
   - `scripts/restore_deep_dive_rows.py` (dry run by default): 83 hidden rows back in scope, plus a
     score on the 23 unscored rows (yesterday's wraps batch, PFAS laws included) so tonight's run
     skips them. The prod dry run is clean, with nothing held for review.
1. Tree: `SUBNATIONAL` for every code prod already uses (CA-BC/ON/QC, AU-NSW/QLD/TAS, BE-VLG/WAL/BRU,
   MX-JAL/NLE/PUE/YUC/ZAC, IN-MH, UK ×4) plus the CA-MB/AB and AU-ACT/WA clients; `MUNICIPALITIES` for
   BE-BRU-BRUXELLES, BR-SP-SAOPAULO, CA-BC-VANCOUVER; add NM-SANTAFE to `US_MUNICIPALITIES`;
   `jurisdiction_code` change; remove the duplicate in `design_filter.py`; alias tests.
2. `ForeignLaw.subnational` + `sync_foreign` change; the tier helper in `app/geo` and the `tier`
   param, replacing the `muni:` exclusion in `bills.py` (cities count by default).
3. `apply_deep_dive_fixes.py`: take `jurisdiction_id` from the tree via `jurisdiction_code()`, not by
   copying a sibling row with the same state (which returns NULL for every new code). Make the
   "already in prod" match normalize UK ids (`SI 2023/982` = `uksi/2023/982`, `2023 asc 2` =
   `asc/2023/2`) and ignore `state`.
4. One dry-run-first re-homing script for prod:
   - re-tag the 39 UK devolved rows from their legislation.gov.uk type (ssi/asp → UK-SCT,
     wsi/asc/anaw → UK-WLS, nisr/nia → UK-NIR); England-only uksi → UK-ENG from the extent metadata;
   - merge the duplicates (Wales SUP Act 129519 into 108172; England SI 2023/982 129518 into 128180);
   - rename `BR-SP-SAO_PAULO`, the four German charge codes and the four UK nation codes;
   - then `backfill_jurisdictions.py`, which attaches all of the above to their new nodes.
5. Dive tooling: give each research rule a `jurisdiction` code (ISO, or city code) instead of
   overloading `reach: "city"`, so `deep_dive_adapter_backlog.py` ranks this tier directly from now on.

### Wave 1: sub-national seeds on clients that already exist (hours each)

**Built locally 2026-12-16, awaiting review.** Every seed below was test-fetched through its client and
lands on its state node:
- In: Hainan (flk, current edition amended 2026-09-30), Jakarta Pergub 142/2019 (new `ID_STATES`, JDIH),
  Vienna Wr. AWG and Upper Austria Oö. AWG 2009 (RIS Landesrecht, consolidated), Islamabad 2013 and 2023
  S.R.O.s and the Sindh 2014 Rules (new `PK` client), Maharashtra 2018 notification (MPCB copy), Rio de
  Janeiro Lei 5.502/2009 (new `BR_STATES`, FAOLEX). Seeds carry `sub`; `ForeignLaw.subnational` stores it.
- For the browser hand-off (portals block scripts or give no text): Tamil Nadu G.O. 84 (tnpcb.gov.in
  times out), Bali Pergub 97/2018 (JDIH Bali), DF Lei 6.322/2019 as amended (no official copy found),
  Punjab 2023 regulations (scanned PDF, needs OCR), NSW (every request now 403) and ACT (HTTP 999).
- The Canada seeds (BC Reg 254/2023, MB Reg 195/2008) were already in place.
- `legal_form` (migration 062) is filled from the title by `app/ingestion/legal_form.py`: the first
  document word wins. Prod dry run: 2,063 statutes, 848 regulations, 114 decisions, 49 directives, 23
  ordinances, 9 policies (national plans, strategies, State Council opinions) and 46 unknown among in-scope
  rows. Policy rows leave "laws in force".
- Transposition links (`bill_transposition`) from EUR-Lex national implementing measures: prod dry run
  240 pairs linking 104 in-scope national laws, matched by URL (21), national identifier (162) or number
  plus closest date (57).
- Three deep-dive rows duplicate new adapter rows and get folded after the sync: 128202 (Vienna), 128203
  (Upper Austria), 128223 (Maharashtra).

| Item | Client | Seeds |
|---|---|---|
| China | `ChinaFlkClient` | Hainan SEZ single-use plastics regulation (2019-12-31) |
| Indonesia | `IndonesiaBpkClient` (fallback JDIH Jakarta) | Pergub DKI 142/2019; Pergub Bali 97/2018 |
| Austria | `AustriaRisClient` + Landesrecht endpoint | Wr. AWG § 10d (LGBl. 23/2020); Oö. AWG § 4a (LGBl. 86/2021) |
| Pakistan | new `PakistanFaolexClient` with `sub` seeds | ICT SROs 2013, 2019, 935(I)/2023; Punjab 2023 regs; Sindh 2014 rules |
| India | `IndiaFaolexClient` `url` seeds | TN G.O.(Ms) 84/2018; Maharashtra 2018 notification |
| Brazil | FAOLEX `url` seed + SINJ-DF | RJ Lei 5.502/2009 (as amended by Lei 8.006/2018); DF Lei 6.864/2021 |
| Australia | fixes already in the backlog | AU_ACT (HTTP 999), AU_NSW (POEO Waste Reg Part 8, PRCE Act 2021) |
| Canada | seeds already in the backlog | BC Reg 254/2023; MB Reg 195/2008 |
| EU transposition | EU CELLAR client | `transposes` links from national implementing measures to the CE directives prod holds (packaging, SUP, WEEE, batteries, waste framework); matched to existing national rows by ELI or CELEX |

Wave 1 also adds the `bills.legal_form` column (approved) and backfills it: statute/regulation from
the source type, ordinance for city rows, directive for EU directives.

### Wave 2: new state/province clients, in score order

**Applied on prod 2026-12-16, code not yet deployed (not needed: every step ran from a workstation;
the tier filter reads code shape, the site reads names from the tree).** 18 laws synced, all in scope
and attached (bills 130404-130421); tree 196 nodes; 701 empty legal forms filled; rows 128198,
128199, 128200, 128201, 128188 moved (backup tmp/move_rows_backup_20261216_104559.json); 128188 and
128198 folded into 130412 and 130418 (backup tmp/fold_backup_20261216_104618.json). New module `app/ingestion/foreign_subnational.py`
(`StateSeedClient`: one fetch path for PDF, HTML with start/end markers, Swiss LexWork JSON and the
Buenos Aires normas portal), merged into `FOREIGN_CLIENTS`. Every seed below was test-fetched through
its client, lands on its state node, and contains the provision the dives cite:

| Key | Place | Laws |
|---|---|---|
| `AU_SA` | AU-SA | Single-use Plastics Act 2020 and Regulations 2021; Environment Protection Regulations 2023 (container deposits); Waste to Resources EPP 2010; Used Packaging Materials EPP 2012 |
| `CA_SK` | CA-SK | Household Packaging and Paper Stewardship Regs 2023; Electronic Equipment Stewardship Regs 2025 (gazette PDFs; host chain repaired) |
| `CA_NB` | CA-NB | Designated Materials Regulation 2024-37 |
| `MX_STATES` | MX-CMX, MX-COL, MX-CHP | Mexico City Ley de Residuos Sólidos (PAOT consolidation to 2025-12-24); Colima Decreto 114/2019; Chiapas Decreto 204/2019 |
| `AR_PROVINCES` | AR-B, AR-C | Buenos Aires Province Ley 13.868 (bags) and Ley 14.321 (WEEE); Buenos Aires City Ley 3.147 (bags) |
| `CH_CANTONS` | CH-BS, CH-GE | Basel-Stadt USG (§ 20a reusable tableware, LexWork); Geneva LGD (art. 11A bags) |
| `AE`, `AE_EMIRATES` | AE, AE-AZ | UAE Ministerial Resolution 380/2022 (FAOLEX; Arabic text extracts poorly, the English label carries it); Abu Dhabi Circular 4/2022 (WEEE) |

New tree nodes: countries AR (Argentina; no bare "AR" alias, Arkansas is US-AR) and AE; states AU-SA,
CA-SK, CA-NB, MX-CMX, MX-COL, MX-CHP, MX-MEX, AR-B, AR-C, AR-H, CH-BS, CH-BE, CH-GE, AE-AZ, AE-DU,
VN-HN; cities CH-GE-GENEVE and CH-BE-BERN (for the two city rows prod already holds).

Prod steps, each after a yes: (1) deploy; (2) seed the tree (`scripts/backfill_jurisdictions.py`);
(3) sync the eight new keys; (4) move the five deep-dive rows filed under their country
(`scripts/move_rows_to_jurisdiction.py`: 128198 CH-BS, 128199 CH-BE, 128200 CH-GE-GENEVE,
128201 CH-BE-BERN, 128188 MX-CMX; the fix file now carries these codes too); (5) fold 128188 into the
Mexico City adapter row and 128198 into the Basel-Stadt one (`scripts/fold_duplicate_rows.py`).

Finished 2026-12-16 (80f5aa0): the Canton of Bern GGV (from the canton's LexWork host
be.lexwork.naz.ch, Stand 2023-03-01) and the State of Mexico Código para la Biodiversidad (from the
Interior Ministry's Orden Jurídico Nacional compilation, a Word 97 file read by `word97_to_text`, last
reform 2025-10-31) are synced (130423, 130422; 130422 forced in scope with a note, the classifier read
only the 2006 preamble); 128199 folded into 130423.

Browser hand-off, Waves 1 and 2 together: `tmp/subnational/CHROME_HANDOFF.md`, two batches, ten items
(Dubai ECR 124/2023, Hanoi 22/2025, Tamil Nadu G.O. 84, Bali Pergub 97/2018, Punjab 2023 scans, Chaco
Ley 3700, consolidated Brudalex, DF Lei 6.322/6.864, NSW POEO (Waste) Reg + 2026 Act No 52, ACT
Circular Economy Act and Regulation 2023). Files go to `tmp/subnational/files/`; they become seeds read
from disk, with the official URL as the source. Blocked on you: Korea `target=ordin` needs a
law.go.kr OC key (register at open.law.go.kr); Vietnam beyond Hanoi has no fetchable official source
(vbpl.vn answers 403 to scripts).

Original order:

1. **AU-SA** (13 rules, 5 dives): RTF path + curl_cffi for the WAF.
2. **CA-SK** and **CA-NB** (11 and 9 rules): PDF and laws.gnb.ca.
3. **Mexico states**: CDMX (consejería), Edomex, Colima, Chiapas as `url` seeds on one MX state client;
   probe ordenjuridico.gob.mx for discovery.
4. **Argentina**: Buenos Aires province (normas.gba.gob.ar, Ley 13.868 and 14.321), CABA, Chaco. No
   national AR client exists yet; build the provincial one first, since it covers more of what the
   dives cited than national law does.
5. **Switzerland cantons**: probe the LexWork grammar on BS and BE; GE via silgeneve.ch.
6. **UAE emirates**: Dubai via dlp.dubai.gov.ae; Abu Dhabi EAD circular PDFs.
7. **BE-BRU** (Brudalex): FAOLEX or ejustice.
8. Vietnam (vbpl.vn probe, Hanoi) and Korea (`target=ordin`, after the KR OC key fix).

### Wave 3: cities with official text (one `CitySeedClient` per country, `url` seeds)

**City selection (decided 2026-12-16):** (1) the cities the dives cite; (2) a circular-economy search
across every covered country, led by city networks (OECD circular cities programme, EU CCRI, Ellen
MacArthur Foundation, C40, ICLEI, Circle Economy, Zero Waste Cities) and confirmed on each city's own
site, so a city with an adopted CE or zero-waste strategy is found even without a packaging rule.
City strategies the city itself publishes become rows with `legal_form` policy (counted in the city
tier, not in laws in force). Every examined city gets a verdict (rules found / strategy only / nothing
found / no official source). Deferred: seeding the 2-3 biggest cities per state. Search results land in
`tmp/subnational/ce_search_<region>.json` for review before any row is added.

**Applied on prod 2026-12-16 as data (code b4a1110, not deployed):** tree 217 nodes; the 23 instruments
synced (bills 130433-130475, all in scope; the four German packaging-tax Satzungen 130435-130438 forced in
scope with a note, backup tmp/wave3_force_backup_20261216_134044.json); 128163 folded into 130452;
62 empty legal forms filled; 33 mislabelled rows corrected by `scripts/relabel_legal_form.py` (old
labels in tmp/relabel_legal_form_backup_20261216_134122.json). Not yet done: link the German packaging-tax
fee rows in producer_charge to bills 130435-130438.

Search: 107 cities in 3 regions (merged in
`tmp/subnational/ce_search_merged.json`, review list `tmp/subnational/CITY_REVIEW.md`); each fetched
text read before seeding. 23 instruments seeded in `WAVE3_CITY_CLIENTS` (app/ingestion/foreign_subnational.py):
Toronto ch. 702, Victoria 23-013, the four German packaging-tax Satzungen (Tübingen, Konstanz, Freiburg,
Potsdam), Berlin's AV Mehrweg, Zapopan, São Paulo Lei 15.374 and 17.261, Medellín Decreto 1720138728/2024,
Guayaquil (Gaceta 91), Lima Ordenanzas 2362 and 2367, Kyoto (amending ordinance), Tokyo Plastic Reduction
Programme, Madrid Ordenanza 12/2022, Paris PLPDMA, Sydney waste strategy, Oslo and Ljubljana CE strategies,
Shanghai and Beijing household-waste regulations (via flk). Cities ISO lists as first-level subdivisions
(Berlin, Lima, Tokyo, Oslo, Ljubljana, Beijing, Shanghai) use that code and sit in the state tier.
Every examined city has a verdict in `data/subnational/city_verdicts.json` (127 cities). 50 instruments
whose official page blocks scripts or is only a landing page are batches 3-5 of
`tmp/subnational/CHROME_HANDOFF.md`; 6 US finds (Honolulu, Baltimore, DC, Minneapolis, San José) go to
the US city layer. `legal_form`: city strategies are now policy; "Circular" no longer reads as a circular
unless numbered; titles ending in "Regulations/Order <year>" are regulations (33 prod rows to correct).

Canada first (score 28): Toronto ch. 702, Montréal 16-051 and 21-040, Edmonton Charter Bylaw 20117,
Regina bag bylaw; Vancouver's by-law 4450 only for the provisions still in force. Then São Paulo
(Lei 15.374; text for Lei 17.261, which prod holds without a jurisdiction), Zapopan, the four German
packaging-tax Satzungen (Potsdam, Tübingen, Konstanz, Freiburg: prod has their charges but no law
behind them, so the charge rows get a `bill_id`), Quezon City
(SP-2868, SP-2876), Ville de Bruxelles, Hobart. City rows carry repeal status (Calgary, Vancouver)
like any other law.

### Deferred

- **Licence-blocked:** AU-VIC, CA-NS. Need legal review, as before.
- **Grade C, no instrument:** Malaysian state policies, the Lagos directive, Geneva and Bern city
  decisions, Abu Dhabi's 2020 policy, Darwin, Myanmar, Red Sea governorate, La Paz, Tijuana. They stay
  in the dive pages with their sources; they don't become bill rows unless you decide otherwise
  (see "Rules without a legal text").

## Rules without a legal text

**How they're recorded today.** Two paths already store rows with no text, and neither says so:
- the US city importer stores a summary (`ai_summary`) and a link-checked `source_url`, no `bill_texts`;
- the deep-dive applier stores the dive's findings in `compliance_details`, no `bill_texts`.

A reader can't tell a Selangor state policy from a statute: both look like a law with a missing PDF.

**Approved 2026-12-16.**
- Add `bills.legal_form`: `statute`, `regulation`, `ordinance`, `decision`, `directive`, `policy`,
  `court_order`. `instrument_type` says what a rule does (ban, EPR, fee); this says what kind of
  document it is. Backfill: statute/regulation from the source type, ordinance for city rows.
- A rule with no legal text becomes a row only when the issuing body publishes it: the state
  government's notice, the ministry's directive page, the city council decision. The row records the
  issuing body, date, status, that page as `source_url` (link-health checked weekly), the dive's
  summary and compliance details, `confidence_score = 1.0`, no text.
- Press-only rules stay on the dive pages and don't become rows (same primary-source rule as fee
  facts). Today that is Myanmar, the Red Sea governorate, La Paz and Tijuana; Lagos and Malaysia's
  states qualify only if an official notice is found.
- The UI labels them: "Policy: no published legal text", next to the issuing body.
- They count in their tier like any rule, but not in "laws in force", because they aren't laws. The
  tier filter applies to them as usual.

## Decisions (2026-12-16)

- Fix the classifier bug now (code done locally; prod restore awaiting a yes).
- ISO 3166-2 for every state and province, including the UK nations; `<state>-<CITY>` for cities;
  renaming existing codes is OK.
- State/province (and city) law counts toward country totals; a tier filter (All, National,
  State/province, City) narrows it, defined the same way in every region.
- EU law gets its own tier, `Regional bloc`, following FAOLEX and EUR-Lex; EU acts don't add to member
  totals; national transposing laws link to the directive they implement.
- `legal_form` approved, with official-notice policies as labeled rows outside "laws in force".
- Order: Wave 0, then Wave 1.

## Still open (2026-12-18)

Waves 0-3, both browser hand-off passes and the classifier fix are on prod; the code was deployed
2026-12-17. The prod restore was applied (backup `tmp/restore_deep_dive_rows_backup_20261215_234241.json`).

**Can move without a decision**
- Nothing. (NSW Act 2026 No 52 is on prod as bill 131954, 2026-12-18: text of the bill as passed by both
  Houses, seed `nsw-act-2026-052` in `AU_HANDOFF`, legal_form statute. Its status_date is a 2026-01-01
  placeholder until the assent date is published.)

Closed 2026-12-18: Surabaya has no amendment to Perwali 16/2022 (JDIH lists it in force). Perwali
63/2026 amends the city's 2025-2029 department strategic plans and is unrelated; the 2026 waste
items (Perwali 45/2026 sanctions procedure, Perda 1/2026 environment plan) are waste operations, out of scope.

**Needs the founder**
- Korea: law.go.kr OC key (register at open.law.go.kr), for national law and local ordinances.
- AU-VIC and CA-NS: licence-blocked, need legal review.
- Law-to-law link table (transposes / implements / enabled_by / preempts): proposed, not decided.
- Rules with no published text (Malaysian states, Lagos, Geneva and Bern decisions, Abu Dhabi): stay on
  the dive pages unless an official notice turns up or you decide otherwise.
- Seeding the 2-3 biggest cities per state: deferred.

**Unreachable from this network** (retry from another network): Dubai, Tamil Nadu, Chaco, Zürich,
Porto Alegre, Bogotá, ELIS (KR), bruxelles.be, towardszerowaste.gov.sg.

**Blocked, not to be bypassed:** ACT (firewall), the Belgian gazette (CAPTCHA).

**No official source:** Freetown (no text online), Regina (bylaw not published), Montréal (third-party
site only), Montevideo (consultation draft only).

## Done when

- Every Wave 0 item is in place locally, with a dry-run diff of the re-homed rows reviewed by you.
- `deep_dive_adapter_backlog.py` reports this tier from the new `jurisdiction` field.
- Each wave's prod write gets its own yes, following the usual dry-run-first rule; nothing in this plan
  writes to prod.

## Browser hand-off results (2026-12-16)

Run from Claude Code through Claude in Chrome. Results per item: `tmp/subnational/chrome_results.json`.

- **On prod, bills 131426-131448 (24 rows).** Every row is in scope and has a legal form.
  - State tier: Hanoi, Bali, the NSW Waste Regulation 2014, Brasília Lei 6.322 and 6.864, Punjab 2023 regulations, Buenos Aires City Ley 1854, Prague x2, Auckland plan and bylaw, Wellington Region plan, Taipei waste-fee ordinance.
  - City tier: Ghent, Copenhagen, Stockholm, London, Quezon City SP-2868 and SP-2876, Guelph, Ottawa, Hobart, Kamikatsu.
- **Texts only a browser could get, or official scans,** are stored in `data/subnational/texts/` (seed kind `file`) and cite the official URL. The scans (Punjab, Quezon City) were transcribed with Claude.
- **Second city pass, on prod, bills 131484-131503 (15 rows).** Covers the 14 cities left to check (Glasgow, Amsterdam, Melbourne, Shenzhen, Surabaya, Tofino, Wellington bylaw, Belo Horizonte, Helsinki, Barcelona, Utrecht x2, Vienna) and Edmonton. Edmonton and Belo Horizonte were forced in (backup `tmp/handoff2_fix_backup_20261216_190522.json`). Shenzhen (131499) is city-appearance and sanitation law and stays out of scope (confirmed 2026-12-18). Freetown has no official text online.
- **Still open:** see "Still open" above.
- **Verdicts:** Montevideo's plan is a consultation draft. Regina's bylaw is not published online. Montréal's by-laws are only on a third-party site.
- **Unreachable from this network:** Dubai, Tamil Nadu, Chaco, Zürich, Porto Alegre, Bogotá, ELIS, bruxelles.be, towardszerowaste.gov.sg.
- **Blocked:** ACT (firewall) and the Belgian gazette (CAPTCHA). Not bypassed.

## City rebalancing round (2026-12-18)

A comparison of the city layer (Claude Doc "City circular-economy rules compared") showed it lopsided: Europe
had the strategies, US and Canadian cities only ordinances, and Africa and the Middle East nothing. Four
regional sourcing agents and two inner-loop agents (research in `tmp/city_dive/sourcing/`) found 64 + 22
candidates; 25 official documents were ingested on prod.

- **Non-US:** `REBALANCE_SEEDS` in `app/ingestion/foreign_subnational.py` (clients `<REGION>_REBALANCE`, all
  kind `file`), plus `CN_ZEROWASTE` for China's two national zero-waste city plans.
- **US:** 8 entries in `data/seed/municipal_ordinances.json`, loaded with
  `import_municipal_ordinances.py --keys ...`, which now stores full text (`text_file`), sets `legal_form` and
  can place a row on a state node (`state_level`, for Washington, DC).
- **New nodes:** 7 US cities, KR-11 Seoul, CO-DC Bogotá, UY-MO Montevideo, ZA-WC, ZA-KZN, DE-NI and six non-US
  cities.
- **Post-ingest (backup `tmp/city_rebalance_fix_backup_20261218_110054.json`, audit run
  `city-rebalance-2026-12-18`):** legal forms set; Cape Town and eThekwini by-laws brought into scope for their
  end-of-life duties on builders; Vienna's repair voucher set to `expired` (programme paused, budget
  exhausted) and kept as a trialed programme; Montevideo's draft plan kept as `introduced` and out of scope.
- **Chrome batch (same day):** texts attached to 8 US rows that had none (Portland, San Antonio, Palo Alto,
  Pittsburgh EO, Seattle C&D, Chicago C&D and bag tax, Berkeley) with
  `import_municipal_ordinances.py --keys ... --text-only`; Vancouver Green Demolition By-law 11023 added
  (bill 131988). Code hosts (American Legal, Municode, municipal.codes) refuse scripts; the page text was saved
  from the browser as a .txt download. Trick for a redirecting host: open any page on the file's own host
  (e.g. its robots.txt) and fetch the PDF same-origin from there.
- **Still open:** Mexico City Circular Economy Law (site down from this network, in Chrome too), Xi'an plan
  (unreachable), Shenzhen plan (expired TLS certificate; not bypassed), Boulder Ordinance 8366 (a 17.9 MB scan
  with no text layer for the deconstruction sections; needs OCR or the codified B.R.C. section), and the
  outer-loop rows still without text (Denver x2, Philadelphia, Los Angeles, Brussels, Vancouver foam
  (repealed)), deliberately left. Seoul's ordinance text needs the law.go.kr key.
- **Scope guidance (founder):** recycling and waste-management rules are in scope but weighted low; source
  inner-loop instruments first. Programmes that ended stay in with their status.

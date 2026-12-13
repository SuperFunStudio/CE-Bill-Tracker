# Electronics deep dive (2026-12-12): research brief

You are one of ten research agents. Each covers one region's jurisdictions. Today is 2026-12-12.

The goal is one current verdict for **every** jurisdiction in your slice. The question the dive answers:

> **Which electrical and electronic products does each jurisdiction's law cover, and which does it leave out?**

Every US state has its own list of "covered electronic devices". The EU covers almost everything that
runs on a plug or a battery, then carves out exclusions. Japan splits the job across two laws, and India,
China and Korea each publish a schedule. Your job is to pin down each list, so the dive can show a
product-by-jurisdiction matrix of what is in scope and what isn't.

This is the first electronics dive, so there are no prior findings to reuse. The general process is in
`c:/Users/kenny/SignalScout/docs/deep-dive-process.md`, and the shared rules (search budget, never invent,
primary sources) are in `c:/Users/kenny/SignalScout/docs/deep-dive-sweep-brief.md`. Read both before
you start. This brief replaces that brief's "two products" section and extends its output schema.

## Scope: what counts

**Product.** Electrical and electronic equipment (EEE), from phones and TVs to fridges, lamps, power
tools, solar panels and vapes. The rules that matter:

1. **Main rule kinds** (research these fully):
   - `epr`: producer responsibility or take-back schemes. Who registers, who pays, and what the
     covered-product list or category scope is;
   - `take_back`: retailer or distributor take-back duties (1:1, 0:1, in-store bins);
   - `fee`: advance recycling fees charged to consumers (California-style), visible fees, registration
     or per-unit or per-kg producer fees set by law or the PRO;
   - `disposal_ban`: landfill or incineration bans on e-waste or on named products.
2. **Material rules** (record when found; one or two searches at most per jurisdiction):
   - `rohs`: restrictions on hazardous substances in EEE (lead, mercury, cadmium, hexavalent chromium,
     PBB/PBDE, phthalates). Record the scope: open, a product catalog, or named products only;
   - `labeling`: crossed-out wheeled bin, material or recycling marks, substance disclosure;
   - `recycled_content` and `ecodesign` (repairability index, spare parts, durability);
   - `repair`: right-to-repair laws. In the US these have their own covered-product lists. Prod already
     holds many, so verify the scope rather than research them from scratch.
3. **Batteries.** Standalone battery laws are a separate dive. Record only how the electronics rule
   treats batteries **inside** devices (covered with the device, removed and handled under battery law,
   and so on), in `scope.notes`.

**Out of scope:** vehicles and their parts (except e-bikes and e-scooters, which count), medical waste
rules, general hazardous-waste shipment rules (unless the rule names e-waste specifically, e.g. a
Basel-style e-waste import ban, which counts as `other`), and telecom or product-safety rules.

## The scope record: the heart of this dive

For every jurisdiction with a rule, fill `scope` from the **law's own definitions and schedules**, not a
summary. Read the "covered electronic device" definition, the annex or schedule, and the exclusions.

`scope.model` is one of:
- `open`: everything that meets a definition of EEE, minus listed exclusions (EU WEEE style);
- `list`: only listed products (most US states, Japan's Home Appliance Recycling Act, Korea's list);
- `categories`: a fixed set of categories with examples, where products outside are not covered
  (China's catalog, India's Schedule I);
- `none`: no electronics rule.

`scope.covered` and `scope.excluded` use **only this vocabulary**, so jurisdictions can be compared:

| Code | Meaning |
|---|---|
| `tv` | televisions |
| `monitor` | computer monitors and other video displays |
| `desktop` | desktop computers |
| `laptop` | laptops and notebooks |
| `tablet` | tablets and e-readers |
| `phone` | mobile and smart phones |
| `printer` | printers, fax machines, copiers and multifunction devices |
| `peripheral` | keyboards, mice and other computer peripherals |
| `av_player` | DVD and Blu-ray players, VCRs, cable and satellite boxes, DVRs, streaming devices |
| `game_console` | video game consoles |
| `audio` | stereos, speakers, headphones and portable audio |
| `small_appliance` | small household appliances (kettles, toasters, vacuums, microwaves) |
| `large_appliance` | large household appliances (washing machines, dryers, dishwashers, ovens) |
| `cooling` | fridges, freezers, air conditioners and heat pumps |
| `lighting` | lamps and luminaires, including fluorescent and LED lamps |
| `solar_pv` | solar photovoltaic panels |
| `vape` | e-cigarettes and vapes |
| `tool` | electrical and electronic tools |
| `toy` | electric toys and leisure or sports equipment |
| `medical` | medical devices |
| `instrument` | monitoring and control instruments, including thermostats and smoke detectors |
| `it_business` | servers, routers, networking equipment and other B2B IT |
| `wearable` | smartwatches and fitness trackers |
| `cable_charger` | cables, chargers and power adapters |
| `e_mobility` | e-bikes, e-scooters and other light electric vehicles |
| `vending` | automatic dispensers and vending machines |

Each code goes in one of three places:
- `covered`: in scope;
- `excluded`: out of scope;
- left out of both: the law doesn't settle it.

For an `open` scope, list as `covered` the codes the definition plainly reaches, and list the explicit
exclusions under `excluded`. Use `scope.notes` for anything the codes don't capture.

Other `scope` fields:
- `thresholds`: size and other limits, e.g. "screens > 4 in. diagonal", "EEE over 50 cm in any
  external dimension = large", "under 25 kg";
- `who_is_covered`: whose products or whose discards count: households only, households plus small
  business or schools, or all;
- `b2b`: "yes", "no" or "partial". This says whether equipment sold business-to-business is in scope;
- `paid_by`: who funds the system: manufacturers by market share or return share, PRO members,
  consumers through an advance fee, a state fund;
- `list_source`: the citation for the list itself, e.g. "Cal. Pub. Res. Code §42463(f)",
  "Schedule I, E-Waste (Management) Rules 2022";
- `changes`: dated scope changes, e.g. "adds solar PV from 2027-01-01", "list expanded 2024".

## Regions: what to look for

- **US states.** Read the statute's "covered electronic device" (CED) definition. They differ in many
  ways:
  - screen-size floors (4 in. and 9 in. are common);
  - whether printers, peripherals, game consoles and AV players are in;
  - whether only households, or also small businesses, are covered;
  - per-unit fees, e.g. CA's advance fee, or manufacturer registration fees.
  Check for repeals, sunsets and list expansions since 2020 (e.g. NY, IL, VT, WA, OR), and for
  landfill bans in states without EPR (e.g. MA, NH, CO, NC). A state with no rule gets `no_rule`.
  The ERCC "Electronics Recycling Coordination Clearinghouse" law comparison is a fine finding aid;
  cite the statute.
- **Canada.** Every province runs its own program. Some are EPR (ON, BC, QC), and some are run by an
  agency with a visible environmental handling fee (EHF), e.g. AB and SK. Program lists differ a lot:
  some include small appliances, tools and lighting, and some cover IT and AV only. EPRA (Electronic
  Products Recycling Association) publishes per-province product lists and EHF rates; cite the
  provincial regulation or the program's own published schedule.
- **EU and wider Europe.** The WEEE Directive 2012/19/EU sets an open scope with 6 categories and fixed
  exclusions. Member states transpose it, and some add more:
  - registration rules, an authorised representative, and visible fees (e.g. FR "éco-participation");
  - retailer take-back with no purchase required (0:1) for small items;
  - specific treatment of vapes, PV panels or lamps;
  - national repairability or durability indexes.

  Don't re-describe WEEE 27 times. Note where a member state **departs from or adds to** the
  directive, and check prod's national law record. The UK runs its own WEEE Regulations 2013 with 14
  categories; note the 2025–26 reform (vape category, online marketplaces, distributor collection).
  Switzerland's VREG has a positive list.
- **Asia.**
  - Japan: the Home Appliance Recycling Act covers 4 items; the Small Appliance Recycling Act covers 28
    categories; PCs fall under the Act on Promotion of Effective Utilization of Resources.
  - Korea: the EEE and Vehicles Resource Circulation Act lists 50 items; check whether the
    move to an open scope has started
  - China: the WEEE treatment fund catalog, the 2024 trade-in policies, and China RoHS.
  - Taiwan: the four-in-one recycling program fee list.
  - India: E-Waste (Management) Rules 2022, Schedule I, with 106 items, and its EPR certificate price
    floor.
  - Vietnam: Decree 05/2025 and the new Decree 110/2026 product list.
  - Also check Singapore's e-waste EPR (2021), Thailand's WEEE law status, Malaysia's household e-waste
    regulations, and the Philippines and Indonesia.
- **Latin America.** Check:
  - Brazil Decree 10.240/2020 (household EEE);
  - Chile's REP law, where EEE is a priority product with targets not yet set;
  - Colombia Res. 0851/2022;
  - Peru DS 009-2019;
  - Costa Rica, Argentina (Buenos Aires province), Ecuador and Mexico's state rules (CDMX).
- **Middle East and Africa.** Check:
  - South Africa's Section 18 EPR notice for EEE (2021);
  - Nigeria's 2022 EEE sector regulations;
  - Ghana Act 917 and its eco-levy;
  - Rwanda, Kenya (check whether the 2024 EPR regulations cover EEE), Egypt Law 202/2020 and Morocco;
  - in the Gulf: Saudi Arabia, UAE (Dubai, Abu Dhabi), Israel's 2012 e-waste law, Jordan's 2021
    regulation;
  - RoHS-style rules in UAE, SA and other GCC states.
- **Oceania.** Australia:
  - the NTCRS (TVs, computers and peripherals only), the Product Stewardship Act;
  - the proposed national e-waste scheme expansion (2024–25 consultations);
  - state landfill bans: VIC since 2019, SA since 2013, and the ACT; WA's ban timeline;
  - Solar PV stewardship.

  New Zealand: e-waste declared a priority product (2020); check the regulated scheme's status and
  scope. Pacific island states: likely `no_rule`; one search each at most.

## Effort, budget and output

Follow `docs/deep-dive-sweep-brief.md` for effort order (tier none, then general, then specific),
**search budget** (your share is in your task; fetch before you search), and the rules on dates and
money. Money: record the headline figure only. Examples: CA's advance fee per screen size, a state
registration fee, an EHF for a laptop in one province, India's EPR certificate floor price, one PRO's
per-kg rate for a phone. Don't try to load full fee schedules.

Write `c:/Users/kenny/SignalScout/tmp/deep_dive/research/zzz_elec_<group>.json` as you go. It holds one
object per jurisdiction. Use the base brief's schema with `"dive": "electronics"`, plus a `scope`
object at the top level of the record:

```json
{
  "key": "US-NY",
  "dive": "electronics",
  "verdict": "applies | partial | no_rule | unknown",
  "scope": {
    "model": "open | list | categories | none",
    "covered": ["tv", "monitor", "desktop", "laptop", "tablet", "printer", "peripheral", "av_player", "game_console", "audio"],
    "excluded": ["large_appliance", "cooling", "phone"],
    "thresholds": "screens over 4 in. diagonal",
    "who_is_covered": "households, small business (<50 FTE), nonprofits (<75 FTE), schools",
    "b2b": "partial",
    "paid_by": "manufacturers, by market share",
    "list_source": "N.Y. ECL §27-2603(5)",
    "changes": "2024: ...",
    "notes": "batteries inside covered devices travel with the device"
  },
  "rules": [ { "...": "base schema; kind adds: fee, rohs, repair, registration, ecodesign" } ],
  "prod_check": { "result": "...", "notes": [], "prod_ids": [] },
  "tried": "...",
  "confidence": "high | medium | low"
}
```

Verdict meanings for this dive:
- **applies**: an electronics EPR, take-back or fee rule binds producers or sellers;
- **partial**: only a landfill ban, a single product (e.g. only solar PV or only vapes), a RoHS rule
  with no take-back, or a scheme that isn't yet operative;
- **no_rule**: nothing found;
- **unknown**: couldn't tell; say what you tried.

`prod_check` compares what you find against `electronics_prod` in your slice. Report it the same way as
the base brief: prod_missing, prod_wrong, matches or nothing_needed. Common ways prod goes wrong:
- a repealed state law still shown as enacted;
- a missing provincial or national law;
- right-to-repair rows with the wrong scope.

When done, reply in at most 250 words:
- counts by verdict;
- the 5 findings that most change "what's in scope", with dates;
- every prod error;
- anything that needs a manual download.

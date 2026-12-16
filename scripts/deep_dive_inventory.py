"""Step 1 of a product and material deep dive: what prod already holds, for every jurisdiction on the checklist.

Read-only. For each jurisdiction (prod's own regions as the baseline, plus the additions in
deep_dive_universe.py) it lists:
  - laws that name the product (title, summary or extracted details match the dive's patterns);
  - general packaging laws that cover the product by default (packaging EPR, deposits, bans, taxes);
  - producer_charge rows that name the product, and how many packaging charges are on file at all;
  - upcoming deadlines on those laws.
Each jurisdiction lands in one of three tiers: "specific" (prod names the product), "general" (prod has
packaging law but nothing product-specific), "none" (prod holds nothing). Research then gives every
jurisdiction a verdict; the inventory is what it checks against, not what it is limited to.

  python scripts/deep_dive_inventory.py --dsn postgresql://... --dive transit --out tmp/deep_dive
  python scripts/deep_dive_inventory.py --dsn ... --dive cups --out tmp/deep_dive

Writes <out>/<dive>_inventory.json (one record per jurisdiction, for research agents) and
<out>/<dive>_inventory.md (the coverage table, with counts by continent so skew is visible).
"""
import argparse
import asyncio
import datetime
import json
import sys
from collections import Counter, defaultdict
from pathlib import Path

import asyncpg

sys.path.insert(0, str(Path(__file__).parent))
from deep_dive_universe import ADDITIONS, continent  # noqa: E402

# Patterns are Postgres regexes (case-insensitive, \m \M = word boundaries). Native-language terms are
# included on purpose: an English-only pattern is one of the ways the US/EU lean gets in.
DIVES = {
    "transit": {
        "name": "Transit packaging (pallets, drums and IBCs, stretch film)",
        "pattern": (
            r"\mpallets?\M|\mpalettes?\M|\mpalets?\M|\mpaletes?\M|\mdrums?\M|\mIBCs?\M|intermediate bulk|"
            r"stretch|pallet wrap|transport(ation)? packaging|tertiary packaging|transit packaging|"
            r"commercial packaging|industrial packaging|\mB2B\M|non-household packaging|"
            r"emballages? (industriel|professionnel|commerci)|Transportverpackung|imballagg?i (secondari|terziari)|"
            r"envases? (industrial|comercial)|embalagens? (de transporte|terci)|terciari|"
            r"Transportverpakking|bedrijfsmatige verpakking|opakowa[nń]\w* (transportow|zbiorcz)"
        ),
    },
    "cups": {
        # v2 (2026-12-10): single-use AND reusable cups. The reuse terms are qualified (reusable cup /
        # tableware / takeaway, Mehrweg..., vaisselle) so a general packaging reuse target doesn't count.
        "name": "Cups: single-use and reusable (PET, PP, foamed PS, coated paper, reusable systems)",
        "pattern": (
            r"\mcups?\M|gobelets?|\mBecher|\mvasos?\M|\mcopos?\M|\mbicchier|\mkubk|food ?service|"
            r"polystyrene|polistireno|polystyr[eè]ne|styrofoam|\mfoam|\mEPS\M|take-?away|takeout|to-go|"
            r"single[- ]use plastic|\mSUP\M|disposable|Einweg|usage unique|un solo uso|desechable|descart[aá]ve|"
            r"reusable (cup|tableware|food|takeaway|take-away|container)|Mehrweg(becher|angebot|alternative|pflicht)|"
            r"tableware|vaisselle|Geschirr|vajilla|bring[- ]your[- ]own|\mBYO\M|"
            r"일회용|다회용|컵|使い捨て|カップ|一次性|纸杯|塑料杯|ly nhựa|cốc nhựa"
        ),
    },
    "bags": {
        # 2026-12-10 rerun under the deep-dive process: carryout bags, single-use AND reusable, every
        # material (HDPE/LDPE film, paper, non-woven PP, compostable film), plus very lightweight produce
        # bags. Trash bags match too; research marks them out of scope.
        "name": "Carryout bags: single-use and reusable (plastic film, paper, non-woven, compostable)",
        "pattern": (
            r"\mbags?\M|carry-?out bag|checkout bag|carry ?bag|shopping bag|t-shirt bag|"
            r"\mbolsas?\M|\msacolas?\M|sacos? pl[aá]stic|\msacs?\M|sac (plastique|de caisse|cabas|[aà] usage unique)|"
            r"Tragetasche|Plastikt[uü]te|Einkaufst[uü]te|\msacchett|\mborse? di plastica|\mshopper|\mtorb[aey]|\mtorebk|"
            r"\mta[sš]k[ay]|igelitov|\mszatyor|zacsk[oó]|σακούλ|\mpung[ai]\M|vre[cćč]ic|vre[cč]k|\mmai[sš]el|mai[sš]i[nņ]|"
            r"kilekot|b[æae]repose|plastpose|plastp[aå]s|b[aä]rkass|muovikass|draagtas|plastic tas|"
            r"po[sş]et|kantong (plastik|belanja)|beg plastik|t[uú]i (ni ?l[oô]ng|nilon|nh[uự]a)|"
            r"塑料袋|购物袋|塑膠袋|購物袋|レジ袋|ビニール袋|비닐봉투|봉투|쇼핑백|ถุงพลาสติก|أكياس|كيس|שקי[תו]|"
            r"полиэтиленов\w* пакет|пакет\w* (полиэтилен|пластик)"
        ),
    },
    "electronics": {
        # 2026-12-12: electrical and electronic equipment (EEE/WEEE), the covered-device lists that differ
        # by jurisdiction. A bare "electronic" is NOT a term: packaging laws say "electronic registration".
        # Lamps, solar panels and vapes count (WEEE treats them as EEE); batteries alone do not.
        "name": "Electronics: electrical and electronic equipment (covered devices, WEEE categories, e-waste)",
        "pattern": (
            r"e-?waste|\mWEEE\M|\mEEE\M|electronics|electronic (devices?|equipment|waste|products?|appliances?|scrap)|"
            r"electrical (and|&) electronic|covered (electronic )?devices?|video display|\mtelevisions?\M|"
            r"\mcomputers?\M|\mlaptops?\M|\mmonitors? \(|cell(ular)? phones?|mobile phones?|household appliances?|"
            r"large appliances?|white goods|photovoltaic|solar panels?|\mvapes?\M|e-cigarettes?|"
            r"\mRAEE\M|\mDEEE\M|\mAEE\M|\mREEE\M|\mRAEE|[eé]quipements? [eé]lectriques|apparecchiature elettri|"
            r"aparatos el[eé]ctricos|residuos (de )?(aparatos )?el[eé]ctric|electrodom[eé]stic|eletroeletr[oô]nic|"
            r"equipamentos? el[eé]tric|Elektro(- und Elektronik)?(alt)?ger[aä]t|ElektroG|elektrische (en|of) elektronische|"
            r"elektro(nisch)?apparat|zu[zż]yt\w* sprz[eę]t|sprz[eę]t\w* elektr|elutrustning|elektronikk|"
            r"s[aä]hk[oö]- ja elektroniikka|elektroza[rř]í|elektromos|ΑΗΗΕ|elektrikli ve elektronik|\mAEEE\M|"
            r"电器电子|电子废物|废弃电器|電器電子|廢電子|家電|小型家電|電子機器|전기[·ㆍ]?전자|전자제품|폐가전|"
            r"อิเล็กทรอนิกส์|thiết bị điện|chất thải điện tử|sampah elektronik|limbah elektronik|"
            r"e-sisa|الإلكترونية|النفايات الإلكترونية|электронн|פסולת אלקטרונית|ציוד חשמלי"
        ),
        # Prod's material tag is a cleaner signal than text; it also files lamps and thermostats here.
        "specific_material": "electronics",
        # "general" tier for a non-packaging dive: the jurisdiction has an enacted EPR law of any kind,
        # but nothing naming electronics. The charge count uses the same category filter.
        "general_materials": None,
        "general_instruments": ["epr", "disposal_ban"],
        "charge_category": "electronics",
        # Every US state and Canadian province/territory gets a verdict: the covered-device list is the
        # question, and a state with no law is an answer too.
        "extra_additions": {
            **{f"US-{s}": n for s, n in {
                "AL": "Alabama", "AK": "Alaska", "AZ": "Arizona", "AR": "Arkansas", "CA": "California",
                "CO": "Colorado", "CT": "Connecticut", "DE": "Delaware", "DC": "District of Columbia",
                "FL": "Florida", "GA": "Georgia", "HI": "Hawaii", "ID": "Idaho", "IL": "Illinois",
                "IN": "Indiana", "IA": "Iowa", "KS": "Kansas", "KY": "Kentucky", "LA": "Louisiana",
                "ME": "Maine", "MD": "Maryland", "MA": "Massachusetts", "MI": "Michigan", "MN": "Minnesota",
                "MS": "Mississippi", "MO": "Missouri", "MT": "Montana", "NE": "Nebraska", "NV": "Nevada",
                "NH": "New Hampshire", "NJ": "New Jersey", "NM": "New Mexico", "NY": "New York",
                "NC": "North Carolina", "ND": "North Dakota", "OH": "Ohio", "OK": "Oklahoma", "OR": "Oregon",
                "PA": "Pennsylvania", "RI": "Rhode Island", "SC": "South Carolina", "SD": "South Dakota",
                "TN": "Tennessee", "TX": "Texas", "UT": "Utah", "VT": "Vermont", "VA": "Virginia",
                "WA": "Washington", "WV": "West Virginia", "WI": "Wisconsin", "WY": "Wyoming"}.items()},
            "CA-YT": "Yukon", "CA-NT": "Northwest Territories", "CA-NU": "Nunavut",
            "CN": "China", "JP": "Japan", "KR": "South Korea", "TW": "Taiwan", "IN": "India", "VN": "Vietnam",
            "TH": "Thailand", "PH": "Philippines", "MY": "Malaysia", "ID": "Indonesia",
            "CL": "Chile", "CO": "Colombia", "PE": "Peru", "EC": "Ecuador", "BR": "Brazil", "UY": "Uruguay",
            "RW": "Rwanda", "KE": "Kenya", "ZM": "Zambia", "BH": "Bahrain", "KW": "Kuwait",
        },
    },
    "wraps_dips": {
        # 2026-12-15: quick-service food wraps with an oil/grease barrier (coated, waxed, fluorinated or
        # foil-laminated paper; film) and dip/portion cups (sauce and condiment pots, souffle cups, lids).
        # Two match levels: "pattern" names the product or its barrier chemistry; "umbrella_pattern" only
        # names the takeaway/foodware category the product falls under. PFAS alone is not a match (it hits
        # firefighting foam, cosmetics): it needs a food-packaging term in the same text ("pairs").
        "name": "Wraps with an oil barrier and dip cups (quick-service takeaway packaging)",
        "pattern": (
            r"\mwraps?\M|\mwrappers?\M|wrapping (paper|film|material)|sandwich (wrap|paper|bag)|deli (paper|sheet|wrap)|"
            r"food wrap|cling (film|wrap)|grease[- ]?(proof|resistant|resistance|barrier)|oil[- ]?(proof|resistant|barrier)|"
            r"glassine|parchment|wax(ed)? paper|butcher paper|foil wrap|alumin(i)?um foil|"
            r"portion (cups?|pots?|containers?|packs?|packag)|souffl[eé] cups?|sauce (cups?|pots?|containers?|packets?)|"
            r"\mdip (cups?|pots?|containers?)|condiment|ramekin|individual portions?|single[- ]serv(e|ing) (portion|packag|condiment)|"
            r"papier sulfuris|ingraissable|emballages? (alimentaire|individuel)s?|portions? individuelles?|"
            r"Butterbrotpapier|Einschlagpapier|Einwickel|fettdicht|Portionsverpackung|Einzelportion|"
            r"papel (antigrasa|parafinado|encerado|de envolver)|envoltori|envoltura|porciones individuales|"
            r"embrulh|papel manteiga|por[cç][oõ]es individuais|carta (oleata|da forno|antigrasso)|monoporzion|"
            r"vetvrij|inpakpapier|wikkel|papier pergamin|pojedyncz\w* porcj|"
            r"防油纸|耐油紙|包装紙|小分け|调味|調味料|소스|일회용 (용기|포장)"
        ),
        "pairs": [(r"\mPFAS\M|perfluor|polyfluor|fluorinated|fluorochemical|\mPFOA\M|\mPFOS\M|per- and polyfluoro|"
                   r"PFAS|フッ素|全氟|과불화",
                   r"food (packaging|contact|service|ware)|foodware|food packag|packaging|emballage|Verpackung|"
                   r"envase|embalagem|imballagg|verpakking|opakowa|包装|포장")],
        "umbrella_pattern": (
            r"food (containers?|service ware|serviceware|ware|packaging)|foodware|food service|take-?away|takeout|"
            r"to-go|carry-?out food|prepared food|quick[- ]service|fast food|restaurant|clamshell|"
            r"single[- ]use plastic|\mSUP\M|disposable|"
            r"r[eé]cipients? alimentaires?|vente [aà] emporter|Lebensmittelverpackung|Speisen zum Mitnehmen|"
            r"Einweg|recipientes? (para|de) alimentos|comida para llevar|desechable|recipientes? alimentares|"
            r"descart[aá]ve|contenitori per alimenti|asporto|usa e getta|wegwerp|jednorazow|"
            r"外卖|一次性|テイクアウト|使い捨て|일회용|배달"
        ),
        # PFAS-in-food-packaging laws are mostly US state law; every state gets a verdict, like electronics.
        "extra_additions": {
            **{f"US-{s}": n for s, n in {
                "AL": "Alabama", "AK": "Alaska", "AZ": "Arizona", "AR": "Arkansas", "CA": "California",
                "CO": "Colorado", "CT": "Connecticut", "DE": "Delaware", "DC": "District of Columbia",
                "FL": "Florida", "GA": "Georgia", "HI": "Hawaii", "ID": "Idaho", "IL": "Illinois",
                "IN": "Indiana", "IA": "Iowa", "KS": "Kansas", "KY": "Kentucky", "LA": "Louisiana",
                "ME": "Maine", "MD": "Maryland", "MA": "Massachusetts", "MI": "Michigan", "MN": "Minnesota",
                "MS": "Mississippi", "MO": "Missouri", "MT": "Montana", "NE": "Nebraska", "NV": "Nevada",
                "NH": "New Hampshire", "NJ": "New Jersey", "NM": "New Mexico", "NY": "New York",
                "NC": "North Carolina", "ND": "North Dakota", "OH": "Ohio", "OK": "Oklahoma", "OR": "Oregon",
                "PA": "Pennsylvania", "RI": "Rhode Island", "SC": "South Carolina", "SD": "South Dakota",
                "TN": "Tennessee", "TX": "Texas", "UT": "Utah", "VT": "Vermont", "VA": "Virginia",
                "WA": "Washington", "WV": "West Virginia", "WI": "Wisconsin", "WY": "Wyoming"}.items()},
        },
    },
}

# Only the extracted-detail fields that describe what a law covers or charges. Matching the whole
# compliance_details blob counted laws that merely mention a word in passing (a battery standard's
# "producer obligations", a hazardous-waste rule's "exemptions") as naming the product.
PRODUCT_KEYS = ["covered_products", "bans_restrictions", "reuse_refill", "recycled_content", "fee_amounts",
                "collection_targets", "eco_modulation", "fees"]

PACKAGING_MATERIALS =["plastic_packaging", "paper_packaging"]
PACKAGING_INSTRUMENTS = ["epr", "deposit_return", "recycled_content", "disposal_ban", "labeling", "other", "incentives"]


def key_for(region: str, state: str) -> str:
    """Map a prod (region, state) to a checklist key. US states become US-XX; Canadian provinces,
    Australian states and UK nations keep their code; cities fold into their parent."""
    if region == "US":
        if state == "US":
            return "US"
        return "US-" + state.split("-")[0]
    if "-" in state and state.split("-")[0] == region:
        unit = state.split("-", 1)[1]
        if region in ("CA", "AU", "UK") and "-" not in unit:
            return state
        return region
    return region


def charge_key(jur: str) -> str:
    if jur.startswith("US-"):
        return "US-" + jur.split("-")[1]
    if jur.split("-")[0] in ("CA", "AU", "UK"):
        return jur
    return jur.split("-")[0]


async def run(dsn: str, dive: str, out: Path):
    spec = DIVES[dive]
    pat = spec["pattern"]
    additions = {**ADDITIONS, **spec.get("extra_additions", {})}
    spec_mat = spec.get("specific_material")
    gen_mats = spec.get("general_materials", PACKAGING_MATERIALS)
    gen_instr = spec.get("general_instruments", PACKAGING_INSTRUMENTS)
    charge_cat = spec.get("charge_category", "packaging")
    conn = await asyncpg.connect(dsn, ssl=False)
    today = datetime.date.today()

    # Optional (wraps_dips): "pairs" of patterns that must both match count as naming the product;
    # "umbrella_pattern" marks laws that only name the product's wider category.
    pairs = spec.get("pairs", [])
    umbrella = spec.get("umbrella_pattern") or "(?!x)x"
    pair_sql = "".join(f" or (t ~* ${4 + 2 * i} and t ~* ${5 + 2 * i})" for i in range(len(pairs)))
    pair_args = [p for pr in pairs for p in pr]
    bills = await conn.fetch(
        f"""
        select id, region, state, title, status, status_date, effective_date, instrument_type,
               material_categories, (t ~* $1{pair_sql}) as names_product, (t ~* $3) as names_umbrella
        from (
          select *, (coalesce(title,'') || ' ' || coalesce(description,'') || ' ' || coalesce(ai_summary,'') || ' '
                || coalesce((select string_agg(v::text, ' ') from jsonb_each(
                       case when jsonb_typeof(compliance_details) = 'object' then compliance_details else '{{}}'::jsonb end) e(k, v)
                     where k = any($2::text[])), '')) as t
          from bills where ce_relevant
        ) b
        """,
        pat, PRODUCT_KEYS, umbrella, *pair_args,
    )
    charges = await conn.fetch(
        """
        select id, jurisdiction, region, category, line_type, label, amount, currency, basis, status,
               effective_from, origin,
               (coalesce(label,'') || ' ' || coalesce(product_scope,'') || ' ' || coalesce(conditions,'') || ' '
                || coalesce(materials::text,'')) ~* $1 as names_product
        from producer_charge where status in ('in_force','scheduled','proposed')
        """,
        pat,
    )
    deadlines = await conn.fetch(
        "select bill_id, deadline_type, deadline_date, description from compliance_deadlines "
        "where bill_id is not null and deadline_date >= $1 order by deadline_date", today)
    await conn.close()

    dl_by_bill = defaultdict(list)
    for d in deadlines:
        dl_by_bill[d["bill_id"]].append(d)

    recs: dict[str, dict] = {}

    def rec(key):
        if key not in recs:
            recs[key] = {"key": key, "name": additions.get(key, key), "continent": continent(key),
                         "in_prod": False, "specific_laws": [], "general_law_count": 0, "general_laws": [],
                         "specific_charges": [], "packaging_charge_count": 0, "upcoming_deadlines": [],
                         "umbrella_laws": []}
        return recs[key]

    for b in bills:
        r = rec(key_for(b["region"], b["state"]))
        r["in_prod"] = True
        mats = b["material_categories"] or []
        if isinstance(mats, str):
            mats = json.loads(mats)
        row = {"id": b["id"], "title": (b["title"] or "")[:160], "status": b["status"],
               "status_date": str(b["status_date"] or ""), "effective_date": str(b["effective_date"] or ""),
               "instrument": b["instrument_type"]}
        # "is_packaging" = counts toward the dive's general tier (packaging law for packaging dives).
        is_packaging = ((gen_mats is None or any(m in mats for m in gen_mats))
                        and b["instrument_type"] in gen_instr)
        if b["names_product"] or (spec_mat and spec_mat in mats):
            r["specific_laws"].append(row)
        elif b["names_umbrella"] and (is_packaging or b["instrument_type"] in gen_instr):
            r["umbrella_laws"].append(row)
        elif is_packaging and b["status"] == "enacted":
            r["general_law_count"] += 1
            if len(r["general_laws"]) < 6:
                r["general_laws"].append(row)
        if b["names_product"] or (spec_mat and spec_mat in mats) or (is_packaging and b["status"] == "enacted"):
            for d in dl_by_bill.get(b["id"], [])[:4]:
                r["upcoming_deadlines"].append({"bill_id": b["id"], "type": d["deadline_type"],
                                                "date": str(d["deadline_date"]), "what": (d["description"] or "")[:140]})

    for c in charges:
        r = rec(charge_key(c["jurisdiction"]))
        r["in_prod"] = True
        if c["category"] == charge_cat:
            r["packaging_charge_count"] += 1
        if c["names_product"] or (charge_cat != "packaging" and c["category"] == charge_cat):
            r["specific_charges"].append({"id": c["id"], "label": c["label"], "amount": float(c["amount"]) if c["amount"] is not None else None,
                                          "currency": c["currency"], "basis": c["basis"], "status": c["status"],
                                          "from": str(c["effective_from"] or ""), "origin": c["origin"]})

    for k in additions:
        rec(k)

    for r in recs.values():
        r["specific_laws"].sort(key=lambda x: (x["status"] != "enacted", x["title"]))
        r["upcoming_deadlines"] = sorted(r["upcoming_deadlines"], key=lambda x: x["date"])[:8]
        r["tier"] = ("specific" if (r["specific_laws"] or r["specific_charges"])
                     else "general" if (r["general_law_count"] or r["packaging_charge_count"]) else "none")

    ordered = sorted(recs.values(), key=lambda r: (r["continent"], r["key"]))
    out.mkdir(parents=True, exist_ok=True)
    (out / f"{dive}_inventory.json").write_text(json.dumps({"dive": dive, "name": spec["name"], "as_of": str(today),
                                                             "jurisdictions": ordered}, indent=1, ensure_ascii=False), encoding="utf-8")

    by_cont = defaultdict(Counter)
    for r in ordered:
        by_cont[r["continent"]][r["tier"]] += 1
        by_cont[r["continent"]]["in_prod" if r["in_prod"] else "added"] += 1
    lines = [f"# {spec['name']}: prod inventory ({today})", "",
             f"{len(ordered)} jurisdictions on the checklist: {sum(r['in_prod'] for r in ordered)} from prod's baseline, "
             f"{sum(not r['in_prod'] for r in ordered)} added because prod holds nothing for them.", "",
             "| Continent | Jurisdictions | From prod | Added | Prod names the product | Packaging law only | Nothing |",
             "|---|---|---|---|---|---|---|"]
    for cont, cnt in sorted(by_cont.items()):
        total = cnt["specific"] + cnt["general"] + cnt["none"]
        lines.append(f"| {cont} | {total} | {cnt['in_prod']} | {cnt['added']} | {cnt['specific']} | {cnt['general']} | {cnt['none']} |")
    lines += ["", "| Jurisdiction | Continent | Tier | Laws naming the product | Umbrella laws | Packaging laws | Charges naming the product | Next deadline |",
              "|---|---|---|---|---|---|---|---|"]
    for r in ordered:
        nd = r["upcoming_deadlines"][0]["date"] if r["upcoming_deadlines"] else ""
        lines.append(f"| {r['key']} {'' if r['name'] == r['key'] else r['name']} | {r['continent']} | {r['tier']} | "
                     f"{len(r['specific_laws'])} | {len(r['umbrella_laws'])} | {r['general_law_count']} | {len(r['specific_charges'])} | {nd} |")
    (out / f"{dive}_inventory.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines[:4 + 2 + len(by_cont) + 1]))


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--dive", required=True, choices=sorted(DIVES))
    ap.add_argument("--out", default="tmp/deep_dive")
    a = ap.parse_args()
    asyncio.run(run(a.dsn, a.dive, Path(a.out)))

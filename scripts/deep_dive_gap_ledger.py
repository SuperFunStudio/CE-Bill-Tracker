"""Deep-dive gap ledger: what each deep dive found missing or wrong on prod, and whether prod has it now.

Every deep dive (product and material, or country) ends with a list of prod gaps. This file is where
they go, one item each, with a read-only SQL check that returns a row once the gap is closed. Running it
answers "is prod ready for this deep dive to go live?" and "what is still open across all of them?".

  python scripts/deep_dive_gap_ledger.py --dsn postgresql://...                 # all deep dives
  python scripts/deep_dive_gap_ledger.py --dsn ... --dive bags                  # one
  python scripts/deep_dive_gap_ledger.py --dsn ... --report docs/deep-dive-gap-ledger.md

Kinds:
  error    prod says something the deep dive shows is wrong. Blocks the deep dive going live.
  missing  a law, charge or date prod lacks. Blocks when `blocking=True` (the page leans on it).
  recheck  a time-sensitive fact to confirm by a date (e.g. a budget vote). Blocks once overdue.

Adding a deep dive: copy its "errors in our data" and "missing from our data" lists in as items, each
with a check, before the page is published. The check is the definition of done.
"""
import argparse
import asyncio
import datetime
from dataclasses import dataclass, field

import asyncpg


@dataclass
class Gap:
    dive: str
    kind: str          # error | missing | recheck
    region: str
    what: str
    check: str         # SQL; any row returned = closed
    blocking: bool = True
    due: str | None = None   # recheck: YYYY-MM-DD
    note: str = ""


def law(region, *patterns, status="enacted"):
    """A law exists in prod: region plus any title / bill_number pattern (ILIKE)."""
    ors = " or ".join(f"(title ilike '{p}' or bill_number ilike '{p}')" for p in patterns)
    st = f" and status='{status}'" if status else ""
    return f"select 1 from bills where region='{region}'{st} and ({ors}) limit 1"


def us_law(state, *patterns):
    ors = " or ".join(f"title ilike '{p}'" for p in patterns)
    # region='US' matters: state codes collide with country codes ("DE" is Delaware and Germany).
    return f"select 1 from bills where region='US' and state='{state}' and status='enacted' and ce_relevant and ({ors}) limit 1"


def charge(jur_like, label_like):
    return (f"select 1 from producer_charge where jurisdiction like '{jur_like}' and label ilike '{label_like}' "
            f"and status in ('in_force','scheduled') limit 1")


def corrected(bill_id, note_like):
    return f"select 1 from bills where id={bill_id} and compliance_details->'_corrections' @? '$[*] ? (@.note like_regex \"{note_like}\")' limit 1"


BAG = "%bag%"
L: list[Gap] = []
add = L.append

# ── Cups (Dec 4, 2026; page live on dev) ──────────────────────────────────────────────────────────
for st, pat in [("ME", "%Disposable Food Service Containers%"), ("MD", "%Expanded Polystyrene%"), ("VT", "%single-use products%"),
                ("WA", "%management of certain materials%"), ("VA", "%Expanded polystyrene%"), ("DE", "%Single-service Plastic%"),
                ("RI", "%Disposable Food Service%"), ("DC", "%Sustainable Dc Omnibus%"), ("NY", "%polystyrene foam container ban%"),
                ("CO", "Management Of Plastic Products"), ("OR", "%prohibitions for certain products%")]:
    add(Gap("cups", "missing", f"US-{st}", f"{st} foam food-service ban on prod", us_law(st, pat)))
add(Gap("cups", "error", "US-NJ", "NJ S-864 marked enacted", "select 1 from bills where id=83093 and status='enacted'"))
add(Gap("cups", "error", "ES", "Spain plastic tax stored per kg, not 0.45/t",
        "select 1 from bills b, jsonb_array_elements(b.compliance_details->'fee_amounts'->'rates') r where b.id=108267 "
        "and r->>'material' like 'Non-recycled plastic%' and (r->>'amount')::numeric=450"))
add(Gap("cups", "error", "DE", "Freiburg tax dated 2026 with the cups-only change",
        "select 1 from producer_charge where jurisdiction in ('DE-FREIBURG','DE-BW-FREIBURG') and effective_from='2026-01-01'"))
add(Gap("cups", "recheck", "IT", "Italy plastic tax: did the 2027 budget law move it to Jul 1, 2027? Update producer_charge 13047 and the page",
        "select 1 where false", due="2027-01-05"))

# ── Bags (Dec 8, 2026; page built, not published) ─────────────────────────────────────────────────
for bid, what in [(80773, "MD SB 313 marked failed"), (108217, "VerpackG marked repealed"), (108296, "SE 2016:1041 marked repealed")]:
    add(Gap("bags", "error", "", what, f"select 1 from bills where id={bid} and status in ('failed','repealed')"))
for bid, what, rx in [(107285, "EU Decision 2015/801 not a ban", "best-practice"), (107600, "EU Decision 2020/519 not a ban", "best-practice"),
                      (115906, "VN Decision 1746 not a ban", "non-binding"), (108241, "NL no-free-bags not a sales ban", "not given free"),
                      (114722, "GR strategy holds no bag ban", "4496"), (111387, "IN 2024 rules: 120 µm / 60 GSM moved to 571(E)", "571"),
                      (107334, "EU 2015/720 caps stated", "consumption caps"), (108172, "Wales bag ban not commenced", "not been commenced"),
                      (83093, "NJ bag ban dated", "May 4, 2022"), (82469, "DE film bag ban dated", "Jul 1, 2022"), (108327, "AT bag ban dated", "Jan 1, 2020"),
                      (108643, "NSW bag ban dated", "Jun 1, 2022"), (108504, "Canada bag export ban added", "export"), (111349, "Peru 2021 bag ban", "ban on non-reusable"),
                      (114004, "Zambia fee units", "fee units")]:
    add(Gap("bags", "error", "", what, corrected(bid, rx)))
# Matched on label, not id: curated rows are deleted and reinserted on every load_producer_charges.py run.
for jur, label, what, cond in [("CY", "Thin plastic carrier bag charge%", "Cyprus €0.05 charge expired", "status='expired'"),
                               ("DK", "%arrier%bag%", "DK DKK 4 from 2021", "effective_from='2021-01-01' and amount=4 and basis='per_unit'"),
                               # Closed either way: flagged unverified, or re-cited to NN 137/2024 Art. 10 (fees batch 2026-12-09b).
                               ("HR", "%plastic carrier bags, per tonne", "HR old kuna rate unverified or re-cited to NN 137/2024",
                                "(confidence='unverified' or source_url like '%narodne-novine.nn.hr%2024_11_137%')"),
                               ("TR", "%GEKAP%bag%", "TR GEKAP bag fee paid at the till", "payer='retailer_or_outlet' and label not ilike '%not bags%'"),
                               ("US-WA", "Paper carryout bag charge, per bag", "WA charges dated", "status='expired' and reviewed")]:
    add(Gap("bags", "error", jur, what, f"select 1 from producer_charge where jurisdiction='{jur}' and label like '{label}' and {cond}"))
# Matched on substance, not label: the 2026-12-10-bags2 batch re-labelled these rows with their law citations.
add(Gap("bags", "error", "PL", "PL bag fee PLN 0.20 alongside the PLN 1 cap",
        "select 1 from producer_charge where jurisdiction='PL' and label ilike '%carrier bag%' and amount=0.20 "
        "and basis='per_unit' and status='in_force'"))
add(Gap("bags", "error", "US-DE", "Delaware: no film bag is reusable (summary said 10 mils)", corrected(82469, "10 mils")))
add(Gap("bags", "error", "EC", "Ecuador bag recycled-content steps (50/55/60%) from art. 11", corrected(113987, "art. 11 table")))
add(Gap("bags", "error", "US-OR/CO", "OR and CO kraft rates (identical $0.08/lb, homepage source): load the 2027 schedules",
        "select 1 from producer_charge where jurisdiction in ('US-OR','US-CO') and label ilike '%kraft%' and program_year=2027"))
for st, pats in [("CA", ["%1053%", "%carryout bag%"]), ("NY", ["%Bag Waste Reduction%", "%plastic carryout bag%"]), ("CT", ["%single-use%bag%", "%checkout bag%"]),
                 ("OR", ["%checkout bags%", "%single-use checkout bag%"]), ("ME", ["%Carry-out Bag%", "%single-use bag%"]),
                 ("RI", ["%plastic waste reduction%", "%checkout bag%"]), ("DE", ["%RECYCLING AND WASTE REDUCTION%", "%carryout bag%"])]:
    add(Gap("bags", "missing", f"US-{st}", f"{st} statewide bag law", us_law(st, *pats)))
# DC's bag law (2009) predates LegiScan's DC coverage; the fee row stands for it.
add(Gap("bags", "missing", "US-DC", "DC 5¢ bag fee", charge("US-DC", BAG)))
add(Gap("bags", "missing", "US-VA", "Virginia local bag tax", charge("US-VA%", "%bag%"), blocking=False))
add(Gap("bags", "missing", "US-MD", "Montgomery County bag tax", charge("US-MD%", "%bag%"), blocking=False))
for jur, what in [("UK%", "UK nations' bag charges (England, Scotland, Wales, NI)"), ("IE", "Ireland €0.22 bag levy"), ("PT", "Portugal bag contribution"),
                  ("GR", "Greece €0.07 bag levy"), ("DK", "Denmark bag charge (present)"), ("TR", "Türkiye till price")]:
    add(Gap("bags", "missing", jur.rstrip('%'), what, charge(jur, BAG)))
for reg, what, pats in [("IT", "Italy art. 226-bis compostable bag rule", ["%226%", "%152/2006%"]), ("ES", "Spain RD 293/2018", ["%293/2018%", "%bolsas%"]),
                        ("MT", "Malta S.L. 117.40", ["%117.40%", "%carrier bag%"]), ("NZ", "New Zealand bag regulations", [BAG]),
                        ("CL", "Chile Ley 21.100", ["%21.100%", "%21100%", "%bolsas plásticas%"]), ("CN", "China NDRC 2020 No. 80", ["%塑料袋%", "%plastic bag%", "%plastic shopping bag%", "%2020〕80%"]),
                        ("ZA", "South Africa GN 317/2021", [BAG]), ("KE", "Kenya bag ban", ["%2356%", "%carrier bag%"]), ("AE", "UAE single-use bag ban", [BAG])]:
    chk = law(reg, *pats)
    if reg == "IT":   # the 2026-12-10-bags2 batch put arts. 226-bis/ter on the Environmental Code record (111431)
        chk = f"({chk}) union all ({corrected(111431, 'bags IT')})"
    add(Gap("bags", "missing", reg, what, chk, blocking=False))

# ── Transit packaging: pallets, drums, stretch film (Dec 9, 2026; doc only, no page yet) ──────────────
# Fixes: scripts/correct_transit_deep_dive.py (law records) + producer_charges_curated.py (fee lines).
for bid, what, cond in [(107795, "FR Décret 2025-1081 dated Nov 17, 2025, contributions from Jan 1, 2027", "status_date='2025-11-17'"),
                        (117362, "AT Verpackungsabgrenzungsverordnung enacted (BGBl. II 18/2026)", "status='enacted'"),
                        (81727, "NJ S2515 enacted as P.L.2021 c.391", "status='enacted'"),
                        (108139, "UK SI 1997/648 marked repealed (SI 2005/3468)", "status='repealed'"),
                        (108137, "UK SI 1999/3447 marked repealed (SI 2005/3468)", "status='repealed'"),
                        (111603, "UK Plastic Packaging Tax effective Apr 1, 2022", "effective_date='2022-04-01'"),
                        (72416, "CO HB22-1355 duplicate hidden (keep 104215)", "not ce_relevant")]:
    add(Gap("transit", "error", "", what, f"select 1 from bills where id={bid} and {cond}"))
add(Gap("transit", "error", "ES", "RD 1055/2022 reuse targets and recycled-content aims filled", corrected(108268, "reuse targets")))
add(Gap("transit", "error", "CL", "DS 12/2020 collection targets filled (household and non-household)", corrected(108277, "targets filled")))
add(Gap("transit", "error", "FR", "Citeo Pro rows from the withdrawn June 2026 schedule removed",
        "select 1 where not exists (select 1 from producer_charge where label like 'Citeo Pro professional packaging fee%' "
        "and program_year=2026)"))
# Rates we couldn't get from the PRO itself don't block: every deep-dive page carries a "check current rates"
# note (founder decision, 2026-12-09), so these stay open as non-blocking until a source turns up.
add(Gap("transit", "missing", "IT", "CONAI plastic bands from Oct 1, 2026 (A2 €264/t per BDO); needs CONAI's plastic-CAC circular",
        "select 1 from producer_charge where jurisdiction='IT' and label ilike '%band A2%' and amount=264", blocking=False))
add(Gap("transit", "error", "SE", "NPA household wood SEK 15.70 from Apr 1, 2026 (was dated Jan 1), NPA's own sheet as source",
        "select 1 from producer_charge where jurisdiction='SE' and label='NPA fee, wood, per kg' and effective_from='2026-04-01' "
        "and source_url like '%npa.se%'"))
add(Gap("transit", "error", "ES", "Spain plastic tax line cites Ley 7/2022 (BOE-A-2022-5809), from Jan 1, 2023",
        "select 1 from producer_charge where jurisdiction='ES' and label in ('Plastic packaging tax, non-recycled plastic, per kg', "
        "'Ley 7/2022 special tax on non-reusable plastic packaging, per kg non-recycled plastic') "
        "and source_url like '%BOE-A-2022-5809%' and effective_from='2023-01-01'"))
add(Gap("transit", "error", "UK", "UK Plastic Packaging Tax line dated 2026/27 (HMRC source)",
        "select 1 from producer_charge where jurisdiction='UK' and label='Plastic packaging tax, per tonne' and program_year=2026 "
        "and origin<>'law_extraction'"))
# B2B fee lines the page's fee table quotes. Blocking: the page can't show rates prod doesn't hold.
for jur, label, what in [("FR", "Léko Pro professional packaging fee%", "Léko Pro 2027 tariff"),
                         ("FR", "Citeo Pro%2027%", "Citeo Pro 2027 tariff (behind a download form)"),
                         ("FR", "Twiice%plastic%", "Twiice 2027 plastic rate"),
                                                  ("SE", "NPA fee, non-household%", "NPA non-household tariff"),
                         ("IT", "CONAI%wood%", "CONAI wood €10/t from 2026"),
                         ("BE", "Valipac%", "Valipac industrial tariff"),
                         ("NL", "Verpact%B2B%", "Verpact B2B-only tariff and logistics-item exemption"),
                         ("AT", "ARA%commercial%", "ARA commercial tariff"),
                         ("IE", "Repak%wood%", "Repak 2026 wood fee"),
                         ("CZ", "EKO-KOM%transport%", "EKO-KOM transport and industrial tariff"),
                         ("DK", "VANA%", "VANA commercial tariff"),
                         ("US-OR", "%Pallet Wrap%", "Oregon CAA 2027 non-consumer pallet-wrap line")]:
    add(Gap("transit", "missing", jur.split("-")[-1], what, charge(jur, label)))
add(Gap("transit", "missing", "ES", "Envalora 2027 industrial tariff (only a trade-press source so far)",
        charge("ES", "Envalora%"), blocking=False))
add(Gap("transit", "missing", "FR", "Twiice 2027 wood and steel rates (its rate table loads only in a browser)",
        charge("FR", "Twiice%wood%"), blocking=False))
for bid, date, what in [(107795, "2027-01-01", "FR EPRO start deadline"), (108268, "2030-01-01", "ES 20% reusable B2B deadline")]:
    add(Gap("transit", "missing", "", what,
            f"select 1 from compliance_deadlines where bill_id={bid} and deadline_date='{date}'"))
for reg, what, pats in [("BE", "Belgian interregional cooperation agreement (2008)", ["%samenwerkingsakkoord%", "%accord de coopération%", "%cooperation agreement%"]),
                        ("IT", "Italy plastic tax law (L. 160/2019)", ["%160/2019%"]),
                        ("CA", "Canada Federal Plastics Registry", ["%Plastics Registry%"]),
                        ("CN", "China express-packaging rules (NDRC 2020 No. 80 / GB 43352-2023)", ["%43352%", "%快递%"])]:
    add(Gap("transit", "missing", reg, what, law(reg, *pats, status=None), blocking=False))
add(Gap("transit", "recheck", "UK", "UK Plastic Packaging Tax £236.56/t from Apr 1, 2027: stored as proposed (Budget 2026); mark scheduled once Finance Bill 2026-27 passes",
        "select 1 from producer_charge where jurisdiction='UK' and label='Plastic packaging tax, per tonne' and program_year=2027 "
        "and status in ('scheduled','in_force')",
        due="2027-03-15"))

# ── Coverage-sweep gaps (Dec 9, 2026; docs/deep-dive-process.md) ──────────────────────────────────────
# One item per blocking gap the transit and cups sweeps found, generated from the verified fix batch in
# data/deep_dives/fixes/. Closed once any of that item's fixes is on prod: a bill carrying the item's
# correction note, a law-text fee row reviewed under the batch, or one of its new fee rows.
def _sweep_items():
    import json
    from pathlib import Path
    for f in sorted((Path(__file__).parent.parent / "data" / "deep_dives" / "fixes").glob("*.json")):
        batch = f.stem
        for it in json.loads(f.read_text(encoding="utf-8")):
            what = f"[{it['kind']}, sweep {batch}] {it.get('summary', '')[:150]}"
            reg = it["key"]
            if it["verdict"] == "already_in_prod":
                add(Gap(it["dive"], it["kind"], reg, what + " (verified already on prod)", "select 1"))
                continue
            if it["verdict"] == "unverified":
                add(Gap(it["dive"], "missing", reg, what + " (unverified: needs a manual source read)", "select 1 where false",
                        blocking=False))
                continue
            # Either dive's tag counts: a bill fix shared by two dives is applied once, under the first item.
            tag = f"deep dive [a-z_]+ {it['key']} ({batch})".replace("(", "\\\\(").replace(")", "\\\\)")
            fx = it.get("fix") or {}
            # A verified item with no fix: the claim was false, only planned (NL 2027 changes), or its fix is
            # carried by another item (UK-WALES under UK). Nothing can be checked in prod, so it is closed.
            if it["verdict"] == "rejected" or not any(fx.get(k) for k in ("bills", "deadlines", "charges", "details")):
                add(Gap(it["dive"], it["kind"], reg, what + " (verified: no prod change needed)", "select 1"))
                continue
            labels = [c["label"][:120].replace("'", "''") for c in fx.get("charges") or []
                      if c.get("action") == "add" and not c.get("hold") and c.get("label")]
            jur = it["key"].replace("'", "''")
            checks = [f"select 1 from bills where compliance_details->'_corrections' @? "
                      f"'$[*] ? (@.note like_regex \"{tag}\")'",
                      f"select 1 from producer_charge where jurisdiction='{jur}' and reviewed_by='deep_dive_fix_{batch}'"]
            if labels:
                # The loader cuts labels over 120 chars to 117 + "...", so match on a prefix.
                checks.append("select 1 from producer_charge where " + " or ".join(
                    f"label like '{l[:100].replace('%', '').replace('_', '#_')}%' escape '#'" for l in labels[:40]))
            # Charge updates: a later batch re-verifying the same row overwrites reviewed_by (GR 242: fixed by
            # 2026-12-09, re-checked by 2026-12-10-cups2), so any deep-dive review of the row closes the item.
            upd_ids = [int(c["id"]) for c in fx.get("charges") or [] if c.get("action") in ("update", "expire") and c.get("id")]
            if upd_ids:
                checks.append(f"select 1 from producer_charge where id in ({','.join(map(str, upd_ids))}) "
                              f"and reviewed_by like 'deep\\_dive\\_fix\\_%'")
            # The fee loader re-numbers rows, so a label edit is also closed by a row now carrying the new label.
            for c in fx.get("charges") or []:
                if c.get("action") == "update" and (c.get("label") or (c.get("fields") or {}).get("label")):
                    lab = (c.get("label") or c["fields"]["label"])[:120].replace("'", "''")
                    cj = (c.get("jurisdiction") or it["key"]).replace("'", "''")
                    checks.append(f"select 1 from producer_charge where (jurisdiction='{cj}' or jurisdiction like '{cj}-%') "
                                  f"and label='{lab}'")
            # A bill update applied under another item of the batch (shared fix): closed once prod has the values.
            for bu in fx.get("bills") or []:
                if bu.get("action") == "update" and bu.get("fields"):
                    conds = " and ".join(f"{k}::text='{str(v).lower() if isinstance(v, bool) else v}'"
                                         for k, v in bu["fields"].items() if k in ("state", "status", "ce_relevant"))
                    if conds:
                        checks.append(f"select 1 from bills where id={int(bu['bill_id'])} and {conds}")
            # Source-citation items (dive "fees"): closed once the region's fee program cites a primary source.
            if it.get("fee_program"):
                checks.append(f"select 1 from fee_program where jurisdiction='{jur}' and category='packaging' "
                              f"and source_url not ilike '%eprrates%'")
            # Deadline-only fixes: closed once any of the item's deadlines on an existing bill is in prod.
            for dl in fx.get("deadlines") or []:
                if isinstance(dl.get("bill_id"), int) and dl.get("deadline_date"):
                    checks.append(f"select 1 from compliance_deadlines where bill_id={dl['bill_id']} "
                                  f"and deadline_date='{dl['deadline_date']}' and deadline_type='{dl.get('deadline_type', '')}'")
            add(Gap(it["dive"], it["kind"], reg, what, " union all ".join(f"({c} limit 1)" for c in checks) + " limit 1",
                    note=f"fix batch {batch}"))


_sweep_items()

# ── Country profiles (Nov 2026) ───────────────────────────────────────────────────────────────────
for reg, what, pats in [
        ("IN", "PWM Rules 2026 (G.S.R. 237(E))", ["gsr-237e-2026"]), ("IN", "2022 EPR guidelines (133(E))", ["gsr-133e-2022"]),
        ("IN", "FSSAI packaging regulations", ["%FSSAI%", "%Food Safety and Standards (Packaging)%"]),
        ("MX", "General Law for Climate Change (LGCC)", ["LGCC", "%Cambio Climático%"]), ("MX", "Mexico City Solid Waste Law", ["%Residuos Sólidos de la Ciudad%"]),
        ("BR", "Decree 11.300 (glass)", ["%11.300%", "%11300%"]), ("BR", "Decree 12.451 (no certificates from imported waste)", ["%12.451%", "%12451%"]),
        ("BR", "Decree 12.688 (plastic packaging)", ["%12.688%", "%12688%"]), ("BR", "Decree 11.413 (certificates)", ["%11.413%", "%11413%"]),
        ("JP", "Food Loss Reduction Act", ["501AC1000000019", "%Food Loss%"]), ("JP", "Plastic Act item ordinance", ["504M60000F00001"]),
        ("JP", "Green Purchasing Act", ["%Green Purchasing%"]),
        ("FR", "Code de l'environnement L541-15-10", ["cenv/L541-15-10"]), ("FR", "Loi 2026-602 (fast fashion)", ["%2026-602%"]),
        ("PL", "2023 single-use plastics act (Dz.U. 2023/877)", ["DU/2023/877"]), ("PL", "SUP fee rates (Dz.U. 2023/2679)", ["DU/2023/2679"]),
        ("PL", "Clean-up fee rates (Dz.U. 2023/2686)", ["DU/2023/2686"]),
        ("UK", "DRS England and NI (SI 2025/67)", ["uksi/2025/67"]), ("UK", "DRS Scotland (SSI 2025/188)", ["ssi/2025/188"]),
        ("UK", "DRS Wales (WSI 2026/103)", ["wsi/2026/103"]), ("UK", "England SUP ban 2023", ["uksi/2023/1053", "%Single-use Plastic%(England)%"]),
        ("UK", "Simpler Recycling (England)", ["%Separation of Waste%(England)%", "%Simpler Recycling%"])]:
    dive = {"IN": "india", "MX": "mexico", "BR": "brazil", "JP": "japan", "FR": "france", "PL": "poland", "UK": "uk"}[reg]
    add(Gap(dive, "missing", reg, what, law(reg, *pats, status=None), blocking=False))
add(Gap("germany", "error", "DE", "BattG marked repealed", law("DE", "battg", status="repealed")))
add(Gap("germany", "error", "DE", "VerpackDG has an effective date", "select 1 from bills where id=113142 and effective_date is not null"))
add(Gap("france", "error", "FR", "Lapsed 3R decree (107815) recorded as lapsed", corrected(107815, "lapsed"),
        note="Prod has no 'expired' status; the status question for time-limited laws is open."))
add(Gap("mexico", "error", "MX", "Pathway 3473 has no French éco-organisme text",
        "select 1 from compliance_pathway where id=3473 and coalesce(action_summary,'') not ilike '%éco-organisme%'"))
add(Gap("japan", "error", "JP", "Solar Panel Act 107852 text not truncated", "select 1 from bill_texts where bill_id=107852 and char_len>5000"))
add(Gap("ram", "error", "US", "Eco-modulation extracted for WA 104217",
        "select 1 from bills where id=104217 and compliance_details->'eco_modulation'->>'status'='present'"))

# ── Country profiles: defects still open on prod (audit Dec 10, 2026) ─────────────────────────────
# Each profile's "prod corpus" defects, re-checked against prod. Missing-law items above stay non-blocking.
add(Gap("france", "recheck", "FR", "3R decree 2026-30: none exists yet (2021-517 lapsed Dec 31, 2025; successor promised early 2027). Add it once published",
        law("FR", "%2026-30 %", "%2026-30)%", "%2027-%réduction%emballages%plastique%", status=None), due="2027-03-01"))
for bid, what in [(111388, "E-Waste Rules 2016 superseded by the 2022 rules, still enacted"),
                  (111390, "SWM Rules 2016 superseded by SWM 2026, still enacted")]:
    add(Gap("india", "error", "IN", what, f"select 1 from bills where id={bid} and status='repealed'"))
add(Gap("india", "error", "IN", "PWM 2024: certificate price band stored as percent_revenue",
        "select 1 from bills where id=111387 and compliance_details::text not ilike '%percent_revenue%'"))
add(Gap("india", "missing", "IN", "Effective dates on SWM 2026, 571(E), 133(E)",
        "select 1 where not exists (select 1 from bills where id in (117593,118187,118188) and effective_date is null)", blocking=False))
add(Gap("india", "missing", "IN", "EP Act 1986 penalties as amended by the Jan Vishwas Act 2023",
        law("IN", "%Environment (Protection)%", "%Jan Vishwas%", status=None), blocking=False))
add(Gap("mexico", "error", "MX", "LGPGIR max fine is 50,000 days of minimum wage/UMA, stored as MXN 50,000",
        "select 1 from bills where id=111332 and not (compliance_details->'penalties'->>'currency'='MXN' "
        "and (compliance_details->'penalties'->>'max_amount')::numeric=50000)"))
add(Gap("mexico", "error", "MX", "LGEC regulation deadline (Jul 19, 2026) sits on the LGPGIR row",
        "select 1 where not exists (select 1 from compliance_deadlines where bill_id=111332 and deadline_date='2026-07-19')"))
add(Gap("mexico", "error", "MX", "LGAAS 117591 has no jurisdiction (Ask the Atlas undercounts MX)",
        "select 1 from bills where id=117591 and jurisdiction_id is not null"))
add(Gap("mexico", "missing", "MX", "Effective dates on LGEC (Jan 20, 2026), REG_LGPGIR, LGAAS",
        "select 1 where not exists (select 1 from bills where id in (114002,114003,117591) and effective_date is null)", blocking=False))
add(Gap("brazil", "error", "BR", "Planalto seeds carry Jan 1 status dates (PNRS, D10936, D11413, L14260)",
        "select 1 where not exists (select 1 from bills where region='BR' and foreign_id like 'BR:planalto:%' "
        "and extract(doy from status_date)=1)"))
for num, what in [("12.082", "Decree 12.082 (national circular economy strategy)"), ("11.043", "Decree 11.043 (Planares)"),
                  ("10.240", "Decree 10.240 (electronics reverse logistics)"), ("10.388", "Decree 10.388 (medicines reverse logistics)"),
                  ("12.644", "Decree 12.644")]:
    add(Gap("brazil", "missing", "BR", what, law("BR", f"%{num}%", f"%{num.replace('.', '')}%", status=None), blocking=False))
add(Gap("japan", "error", "JP", "Ship Recycling Act 107856 max fine 10x too high (JPY 10,000,000)",
        "select 1 from bills where id=107856 and (compliance_details->'penalties'->>'max_amount')::numeric <> 10000000"))
add(Gap("japan", "error", "JP", "107853 status_date is a year fallback (2024-01-01), effective_date NULL",
        "select 1 from bills where id=107853 and status_date<>'2024-01-01' and effective_date is not null"))
for bid in (107876, 107920):
    add(Gap("japan", "error", "JP", f"Deadlines on {bid} contradict the law's description", corrected(bid, "deadline")))
add(Gap("japan", "missing", "JP", "Waste Management Act cabinet order and enforcement rules",
        law("JP", "%Waste Management and Public Cleansing%Order%", "%Waste Management and Public Cleansing%Regulation%",
            "%Waste Management and Public Cleansing%Rules%", status=None), blocking=False))
add(Gap("japan", "missing", "JP", "JCPRA pathways show a fee (FY2027 plastic JPY 74/kg); all 113 are has_fee=false",
        "select 1 from compliance_pathway where region='JP' and entity_id=206 and has_fee", blocking=False))
add(Gap("germany", "error", "DE", "VerpackDG fines (§66(3): EUR 100k / 200k) not extracted",
        "select 1 from bills where id=113142 and (compliance_details->'penalties'->>'max_amount')::numeric=200000"))
add(Gap("germany", "error", "DE", "EWKFondsG/EWKFondsV pathways route to LUCID, not the DIVID fund portal",
        "select 1 where not exists (select 1 from compliance_pathway where bill_id in (108223,108231) and registration_url ilike '%lucid%')"))
for what, pats in [("Animal By-Products Disposal Act (TierNebG)", ["%TierNebG%", "%Tierische Nebenprodukte%", "%animal by-product%"]),
                   ("Bavaria packaging-tax ban (BayKAG Art. 3(3))", ["%BayKAG%", "%Kommunalabgabengesetz%"])]:
    add(Gap("germany", "missing", "DE", what, law("DE", *pats, status=None), blocking=False))
add(Gap("france", "error", "FR", "202 of 208 Légifrance rows carry a Jan 1 status date",
        "select 1 where (select count(*) from bills where region='FR' and foreign_id like 'FR:legifrance:%' "
        "and extract(doy from status_date)=1) < 20"))
add(Gap("france", "missing", "FR", "EPRO arrêté of Nov 3, 2026 (JORFTEXT000055098438)",
        "select 1 from bills where region='FR' and (foreign_id ilike '%055098438%' or source_url ilike '%055098438%')", blocking=False))
# One consolidated text per act is the act's current text; older ones must not count as separate laws.
add(Gap("poland", "error", "PL", "Older consolidated texts (obwieszczenia) counted as distinct laws beside the current one",
        "select 1 where not exists (select 1 from bills where region='PL' and ce_relevant and not coalesce(is_amending,false) "
        "and title ilike 'Announcement of the Marshal%consolidated text of the %' group by case "
        "when title ilike '%electrical%' then 'weee' when title ilike '%batteries%' then 'batt' "
        "when title ilike '%packaging%' then 'pack' when title ilike '%food waste%' then 'food' else 'waste' end "
        "having count(*) > 1)"))
add(Gap("poland", "error", "PL", "Batteries Act dated 2009-06-11; ELI gives 2009-06-12",
        "select 1 where not exists (select 1 from bills where region='PL' and effective_date='2009-06-11')"))
add(Gap("poland", "error", "PL", "SUP fee-rate draft 117413 tagged 'incentives'",
        "select 1 from bills where id=117413 and instrument_type<>'incentives'"))
for what, pats in [("Packaging product-fee rates (Dz.U. 2023/2683)", ["DU/2023/2683"]),
                   ("Product-fee act (Act of 11 May 2001)", ["%obowiązkach przedsiębiorców%", "%obligations of entrepreneurs%", "DU/2001/%"])]:
    add(Gap("poland", "missing", "PL", what, law("PL", *pats, status=None), blocking=False))
add(Gap("uk", "error", "UK", "Amendments to the revoked 1997/2007 packaging regs still shown enacted (~16 rows)",
        "select 1 where (select count(*) from bills where region='UK' and status='enacted' "
        "and title ilike 'The Producer Responsibility Obligations (Packaging Waste)%Amendment%') < 3"))
add(Gap("uk", "error", "UK", "Four repealed UK SIs still carry the French éco-organisme pathway text",
        "select 1 where not exists (select 1 from compliance_pathway where region='UK' and action_summary ilike '%éco-organisme%')"))
for what, pats in [("England straws, stirrers and cotton buds ban (SI 2020/971)", ["uksi/2020/971"]),
                   ("England single-use vapes ban (2025)", ["%Single-use Vapes%"]),
                   ("Wales workplace recycling regulations (2023)", ["%Waste Separation Requirements (Wales)%", "%Separate Collection of Waste%(Wales)%"])]:
    add(Gap("uk", "missing", "UK", what, law("UK", *pats, status=None), blocking=False))
add(Gap("uk", "missing", "UK", "pEPR pathway shows a fee (PackUK 2026/27 confirmed); all 93 UK pathways are has_fee=false",
        "select 1 from compliance_pathway where region='UK' and bill_id=108115 and has_fee", blocking=False))

add(Gap("all", "error", "", "No prod row cites a private Claude Doc",
        "select 1 where (select count(*) from producer_charge where source_url ilike '%claude.ai%') + "
        "(select count(*) from fee_program where source_url ilike '%claude.ai%') = 0"))


async def run(dsn, dive=None, report=None):
    conn = await asyncpg.connect(dsn, ssl=False)
    today = datetime.date.today().isoformat()
    rows = []
    try:
        for g in L:
            if dive and g.dive != dive:
                continue
            try:
                closed = bool(await conn.fetchval(g.check)) if "where false" not in g.check else False
                err = ""
            except Exception as e:  # a bad check is itself a finding
                closed, err = False, f"check failed: {type(e).__name__}: {str(e)[:80]}"
            overdue = g.kind == "recheck" and g.due and today > g.due
            blocks = not closed and (g.kind == "error" or (g.kind == "missing" and g.blocking) or overdue)
            rows.append((g, closed, blocks, err))
    finally:
        await conn.close()

    dives = sorted({g.dive for g, *_ in rows})
    lines = [f"# Deep-dive gap ledger ({today})", "",
             "| Deep dive | Closed | Open | Blocking | Ready to publish |", "|---|---|---|---|---|"]
    for d in dives:
        rs = [r for r in rows if r[0].dive == d]
        c = sum(1 for r in rs if r[1]); b = sum(1 for r in rs if r[2])
        lines.append(f"| {d} | {c} | {len(rs) - c} | {b} | {'yes' if b == 0 else 'no'} |")
    for d in dives:
        lines += ["", f"## {d}", ""]
        for g, closed, blocks, err in sorted((r for r in rows if r[0].dive == d), key=lambda r: (r[1], not r[2])):
            mark = "closed" if closed else ("**BLOCKING**" if blocks else "open")
            extra = f" (due {g.due})" if g.due else ""
            lines.append(f"- [{mark}] {g.kind}, {g.region or '-'}: {g.what}{extra}{' — ' + g.note if g.note else ''}{' — ' + err if err else ''}")
    out = "\n".join(lines) + "\n"
    print(out)
    if report:
        open(report, "w", encoding="utf-8").write(out)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dsn", required=True)
    ap.add_argument("--dive")
    ap.add_argument("--report")
    a = ap.parse_args()
    asyncio.run(run(a.dsn, a.dive, a.report))

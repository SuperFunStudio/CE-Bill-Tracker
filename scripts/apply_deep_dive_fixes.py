"""Apply verified deep-dive fixes to prod (step 4 of docs/deep-dive-process.md). Dry run by default.

Input is the verification agents' fix specs (docs/deep-dive-verify-brief.md), consolidated with `collect`
into data/deep_dives/fixes/<batch>.json so the batch that was applied is in the repo.

  python scripts/apply_deep_dive_fixes.py collect --batch 2026-12-09        # tmp/deep_dive/verify/*_result.json -> repo
  python scripts/apply_deep_dive_fixes.py plan    --batch 2026-12-09 --dsn ...   # dry run: what would change
  python scripts/apply_deep_dive_fixes.py apply   --batch 2026-12-09 --dsn ...   # one transaction

Where each kind of fix goes, so the next `load_producer_charges.py` run doesn't undo it:
  - bills (update / add) and compliance_deadlines: written here. Updates append a `_corrections` note;
    adds get foreign_id "dd:<region>:<bill_number>" so a rerun finds them instead of inserting twice.
  - producer_charge rows extracted from law text (origin law_extraction): updated here and marked
    reviewed, which the loader then leaves alone.
  - producer_charge rows from files (curated_reference, deep_dive, encoded_schedule): NOT touched here.
    The loader deletes and reinserts them from their source files on every run, so they are listed as
    source edits instead.
  - new charge rows: written to data/deep_dives/charges/<batch>.json, which producer_charges_curated.py
    loads as origin deep_dive. Run load_producer_charges.py --commit afterwards.
"""
import argparse
import asyncio
import datetime
import glob
import json
import os
import re
from pathlib import Path

import sys

import asyncpg

ROOT = Path(__file__).parent.parent
sys.path.insert(0, str(ROOT))
from app.geo.jurisdictions import canonical_code, jurisdiction_code  # noqa: E402
from app.ingestion.legal_form import FORMS as LEGAL_FORMS  # noqa: E402
FIXES = ROOT / "data" / "deep_dives" / "fixes"
CHARGES = ROOT / "data" / "deep_dives" / "charges"
SOURCE_FIXES = ROOT / "data" / "deep_dives" / "source_fixes"

LINE_TYPES = {"pro_fee", "government_epr_fee", "product_tax", "shortfall_levy", "collected_charge", "registration_admin",
              "deposit", "penalty", "municipal_tax", "other_party_cost"}
PAYERS = {"producer", "importer", "retailer_or_outlet", "consumer", "pro_or_scheme", "public_body", "waste_operator", "unclear"}
BASES = {"per_tonne", "per_kg", "per_lb", "per_short_ton", "per_unit", "flat_annual", "percent_value", "percent_revenue", "per_order", "per_violation", "other"}
STATUSES = {"in_force", "scheduled", "proposed", "expired", "deferred"}
# ce_relevant: a `fix.scope` item (wraps_dips, 2026-12-15) brings a held-but-out-of-scope law into scope.
BILL_FIELDS = {"status", "status_date", "effective_date", "title", "state", "instrument_type", "source_url", "bill_number",
               "legal_form",
               "ce_relevant"}
CHARGE_FIELDS = {"label", "line_type", "payer", "payee_name", "basis", "amount", "currency", "effective_from", "effective_to",
                 "status", "conditions", "product_scope", "source_label", "source_url", "materials"}
DATE_FIELDS = {"status_date", "effective_date", "effective_from", "effective_to", "deadline_date"}
MATERIALS_BY_DIVE = {"cups": ["plastic_packaging", "paper_packaging"],
                     "bags": ["plastic_packaging", "paper_packaging"],
                     "transit": ["plastic_packaging", "paper_packaging", "metals"],
                     "electronics": ["electronics"],
                     "batteries": ["batteries"],
                     "mattresses": ["mattresses"],
                     "wraps_dips": ["plastic_packaging", "paper_packaging", "metals"]}
TODAY = datetime.date.today()


def d(v):
    return datetime.date.fromisoformat(v) if isinstance(v, str) and v else v


def collect(batch, groups="*"):
    """groups: glob prefix for the verify result files, e.g. "b2_*" so one dive's batch doesn't sweep up another's."""
    items = []
    for f in sorted(glob.glob(str(ROOT / "tmp" / "deep_dive" / "verify" / f"{groups}_result.json"))):
        for it in json.loads(Path(f).read_text(encoding="utf-8")):
            it["_group"] = Path(f).stem.replace("_result", "")
            items.append(it)
    FIXES.mkdir(parents=True, exist_ok=True)
    (FIXES / f"{batch}.json").write_text(json.dumps(items, indent=1, ensure_ascii=False), encoding="utf-8")
    print(f"{len(items)} items -> {(FIXES / f'{batch}.json').relative_to(ROOT)}")


def charge_status(c):
    if c.get("status") in STATUSES:
        return c["status"]
    f, t = d(c.get("effective_from")), d(c.get("effective_to"))
    if t and t < TODAY:
        return "expired"
    return "scheduled" if f and f > TODAY else "in_force"


def problems_new_charge(c):
    p = []
    if c.get("line_type") not in LINE_TYPES: p.append(f"line_type {c.get('line_type')!r}")
    if c.get("payer") not in PAYERS: p.append(f"payer {c.get('payer')!r}")
    if c.get("basis") not in BASES: p.append(f"basis {c.get('basis')!r}")
    if not isinstance(c.get("amount"), (int, float)): p.append(f"amount {c.get('amount')!r}")
    if not (isinstance(c.get("currency"), str) and len(c["currency"]) == 3): p.append(f"currency {c.get('currency')!r}")
    if not c.get("source_url"): p.append("no source_url")
    if not c.get("label"): p.append("label missing")
    if not c.get("jurisdiction"): p.append("no jurisdiction")
    return p


def merge_details(cd, spec):
    """Merge a `details` fix into a bill's compliance_details (added 2026-12-10 for the cups v2 dive, where most
    errors were laws in prod whose extraction left out a reuse duty or misdated a ban).

    spec: {"reuse_refill": {"targets": [{"scope", "by_year", "percent"}], "source_excerpt": "..."},
           "bans_restrictions": {"items": [{"type", "target", "effective_date"}]},
           "ban_edits": [{"match": "<substring of an existing ban target>", "set": {...}} | {"match": ..., "remove": true}]}
    Appends only items not already present (same scope / target text), so a rerun changes nothing. Returns
    (new_cd, list of human-readable changes)."""
    cd = json.loads(json.dumps(cd or {}))
    changes = []
    rr = spec.get("reuse_refill")
    if rr:
        env = cd.get("reuse_refill") if isinstance(cd.get("reuse_refill"), dict) else {}
        env.setdefault("targets", [])
        have = {(t.get("scope") or "").strip().lower() for t in env["targets"] if isinstance(t, dict)}
        for t in rr.get("targets") or []:
            if (t.get("scope") or "").strip().lower() not in have:
                env["targets"].append(t); changes.append(f"reuse + {t.get('scope', '')[:70]}")
        if rr.get("source_excerpt") and rr["source_excerpt"] not in (env.get("source_excerpt") or ""):
            env["source_excerpt"] = ((env.get("source_excerpt") or "") + "\n\n" + rr["source_excerpt"]).strip()[:4000]
        if env.get("status") != "present" and env["targets"]:
            env["status"] = "present"; changes.append("reuse status -> present")
        env["_corrected"] = str(TODAY)
        cd["reuse_refill"] = env
    br = spec.get("bans_restrictions")
    edits = spec.get("ban_edits") or []
    if br or edits:
        env = cd.get("bans_restrictions") if isinstance(cd.get("bans_restrictions"), dict) else {}
        env.setdefault("items", [])
        for e in edits:
            hit = [i for i in env["items"] if isinstance(i, dict) and e["match"].lower() in (i.get("target") or "").lower()]
            if not hit:
                changes.append(f"!! ban edit matched nothing: {e['match'][:60]}"); continue
            for i in hit:
                if e.get("remove"):
                    env["items"].remove(i); changes.append(f"ban - {i.get('target', '')[:70]}")
                else:
                    diff = {k: v for k, v in (e.get("set") or {}).items() if i.get(k) != v}
                    if diff:
                        i.update(diff); changes.append(f"ban ~ {i.get('target', '')[:50]}: {diff}")
        have = {(i.get("target") or "").strip().lower() for i in env["items"] if isinstance(i, dict)}
        for i in (br or {}).get("items") or []:
            if (i.get("target") or "").strip().lower() not in have:
                env["items"].append(i); changes.append(f"ban + {i.get('target', '')[:70]}")
        if env["items"] and env.get("status") != "present":
            env["status"] = "present"
        env["_corrected"] = str(TODAY)
        cd["bans_restrictions"] = env
    return cd, changes


def _norm_url(u):
    """Compare URLs loosely: scheme, www., trailing slash and case don't make a different law."""
    u = (u or "").strip().lower()
    u = re.sub(r"^https?://(www\.)?", "", u)
    return u.rstrip("/")


def _norm_num(s):
    return re.sub(r"\W", "", (s or "").lower())


_UK_TYPES = "ukpga|uksi|asp|ssi|asc|anaw|mwa|wsi|nia|nisr|nisi|apni"
_UK_PATH_RE = re.compile(rf"\b({_UK_TYPES})\s*/\s*(\d{{4}})\s*/\s*(\d+)", re.I)   # uksi/2023/982, a URL
_UK_CITE_RE = re.compile(rf"\b(\d{{4}})\s+({_UK_TYPES})\s+(\d+)\b", re.I)          # 2023 asc 2
# SI 2023/982, SSI 2021/410, S.R. 2013 No. 4, SI 2023 No. 982
_UK_SI_RE = re.compile(r"\b(S\.?S\.?I|W\.?S\.?I|S\.?R|S\.?I)\.?\s*(\d{4})\s*(?:/|No\.?)\s*(\d+)", re.I)
_UK_SI_TYPE = {"si": "uksi", "ssi": "ssi", "wsi": "wsi", "sr": "nisr"}


def uk_law_key(*texts):
    """(type, year, number) of a UK instrument from any of its spellings, or None. The dives cite
    "SI 2023/982" or "2023 asc 2" where the leggov adapter stores "uksi/2023/982" and "asc/2023/2", so
    neither the number nor the URL matched and the same law went in twice (129518/128180, 129519/108172)."""
    for t in texts:
        t = t or ""
        m = _UK_PATH_RE.search(t)
        if m:
            return (m.group(1).lower(), m.group(2), str(int(m.group(3))))
        m = _UK_CITE_RE.search(t)
        if m:
            return (m.group(2).lower(), m.group(1), str(int(m.group(3))))
        m = _UK_SI_RE.search(t)
        if m:
            return (_UK_SI_TYPE[re.sub(r"\W", "", m.group(1).lower())], m.group(2), str(int(m.group(3))))
    return None


async def find_existing_law(conn, b):
    """An existing prod row for the law a dive wants to add, or None.

    Same region, then either the same source URL (normalised) or the same law number. A number match must
    be at least 4 characters so "1" or "12" never matches. Prefers an adapter row (non-dd foreign_id),
    since that's the one the monthly refresh keeps current."""
    rows = await conn.fetch("select id, foreign_id, source_url, bill_number from bills where region=$1",
                            b["region"])
    url, num = _norm_url(b.get("source_url")), _norm_num(b.get("bill_number"))
    uk = uk_law_key(b.get("bill_number"), b.get("source_url")) if b["region"] == "UK" else None
    hits = [r for r in rows
            if (url and _norm_url(r["source_url"]) == url)
            or (len(num) >= 4 and _norm_num(r["bill_number"]) == num)
            or (uk and uk_law_key(r["foreign_id"], r["bill_number"], r["source_url"]) == uk)]
    if not hits:
        return None
    hits.sort(key=lambda r: (str(r["foreign_id"] or "").startswith("dd:"), r["id"]))
    return {"id": hits[0]["id"], "foreign_id": hits[0]["foreign_id"]}


def deadline_target(dl, item_adds):
    """A deadline names its bill by id, or points at a bill added in the same item."""
    b = dl.get("bill_id")
    if isinstance(b, int):
        return b
    if not item_adds:
        return None
    if isinstance(b, str):
        for a in item_adds:
            num = re.sub(r"\W", "", a["bill_number"].lower())
            if num and (num in re.sub(r"\W", "", b.lower()) or re.sub(r"\W", "", b.lower()).endswith(num[-6:])):
                return ("new", a["_fid"])
    return ("new", item_adds[0]["_fid"]) if len(item_adds) == 1 else None


async def run(batch, dsn, do_apply):
    items = json.loads((FIXES / f"{batch}.json").read_text(encoding="utf-8"))
    conn = await asyncpg.connect(dsn, ssl=False)
    plan = {"bill_updates": [], "bill_adds": [], "deadlines": [], "charge_sql": [], "charge_source_edits": [],
            "charge_adds": [], "charge_add_dupes": [], "rejected": [], "skipped_items": [], "deadline_deletes": {}, "held": [], "details": []}
    seen_updates, seen_adds = set(), set()
    own_file = CHARGES / f"{batch}.json"
    own_labels = {r["label"] for r in json.loads(own_file.read_text(encoding="utf-8"))} if own_file.exists() else set()

    for it in items:
        fx = it.get("fix") or {}
        # A rejected item's claim was false: nothing of it applies. An unverified or already_in_prod item can
        # still carry fixes the agent did confirm (e.g. dates on rows whose rates prod already holds, or rates
        # read from the PRO page when an older figure couldn't be checked), and those apply like any other.
        if it["verdict"] == "rejected":
            plan["skipped_items"].append(f"{it['dive']} {it['key']}: rejected")
            continue
        if it["verdict"] in ("already_in_prod", "unverified"):
            n = sum(len(fx.get(k) or []) for k in ("bills", "deadlines", "charges", "details", "scope"))
            plan["skipped_items"].append(f"{it['dive']} {it['key']}: {it['verdict']}"
                                         + (f", but carries {n} confirmed fix(es) that apply" if n else ", nothing to apply"))
        tag = f"deep dive {it['dive']} {it['key']} ({batch})"
        adds = []
        # `fix.scope` = [{bill_id, ce_relevant: true, instrument_type?, note}] becomes an ordinary bill update.
        scope_updates = [{"action": "update", "bill_id": s["bill_id"], "note": "scope: " + s.get("note", ""),
                          "fields": {k: s[k] for k in ("ce_relevant", "instrument_type") if k in s}}
                         for s in fx.get("scope") or []]
        for b in (fx.get("bills") or []) + scope_updates:
            if b.get("action") == "update":
                row = await conn.fetchrow("select id, region, state, title, status, status_date, effective_date, instrument_type, source_url, bill_number, ce_relevant "
                                          "from bills where id=$1", b["bill_id"])
                if not row:
                    plan["rejected"].append(f"bill {b['bill_id']} not found ({tag})"); continue
                changes = {k: v for k, v in (b.get("fields") or {}).items()
                           if k in BILL_FIELDS and str(row[k] or "") != str(v or "")}
                bad = set(b.get("fields") or {}) - BILL_FIELDS
                if bad: plan["rejected"].append(f"bill {b['bill_id']}: unsupported fields {sorted(bad)}")
                key = (b["bill_id"], json.dumps(changes, sort_keys=True))
                if changes and key not in seen_updates:
                    seen_updates.add(key)
                    plan["bill_updates"].append({"id": b["bill_id"], "changes": changes,
                                                 "before": {k: str(row[k]) for k in changes}, "note": b.get("note", ""), "tag": tag})
                if b.get("delete_deadlines"):
                    n = await conn.fetchval("select count(*) from compliance_deadlines where bill_id=$1", b["bill_id"])
                    if n and b["bill_id"] not in plan["deadline_deletes"]:
                        plan["deadline_deletes"][b["bill_id"]] = n
            elif b.get("action") == "add":
                fid = f"dd:{b['region']}:{b['bill_number']}"[:120]
                b["_fid"] = fid
                adds.append(b)
                if fid in seen_adds:
                    continue
                seen_adds.add(fid)
                exists = await conn.fetchval("select id from bills where foreign_id=$1", fid)
                matched = None
                if not exists:
                    # The same law may already be in prod under an adapter's foreign_id (or an earlier dive's dd:
                    # id with a different bill_number). Adding it again made duplicates (BC Reg. 254/2023 three
                    # times, Chile Ley 21.368 twice, 2026-12-15). Match on source URL, then on the law number.
                    matched = await find_existing_law(conn, b)
                    exists = matched["id"] if matched else None
                plan["bill_adds"].append({**b, "dive": it["dive"], "exists": exists, "tag": tag,
                                          "matched": matched and matched["foreign_id"]})
        for spec in fx.get("details") or []:
            tgt = deadline_target(spec, adds)
            prev = None
            if tgt is None:
                plan["rejected"].append(f"details for {spec.get('bill_id')}: no bill ({tag})"); continue
            if isinstance(tgt, tuple):   # a bill added in this batch: if a rerun finds it inserted, merge onto that row
                tgt = await conn.fetchval("select id from bills where foreign_id=$1", tgt[1]) or tgt
            if isinstance(tgt, tuple):   # not inserted yet: it starts with empty details
                cd_before = {}
            else:
                raw = await conn.fetchval("select compliance_details::text from bills where id=$1", tgt)
                if raw is None and not await conn.fetchval("select 1 from bills where id=$1", tgt):
                    plan["rejected"].append(f"details: bill {tgt} not found ({tag})"); continue
                cd_before = json.loads(raw) if raw else {}
                # merge onto a previous spec for the same bill in this batch, so two items don't overwrite each other
                prev = next((x for x in plan["details"] if x["target"] == tgt), None)
                if prev:
                    cd_before = prev["after"]
            after, changes = merge_details(cd_before, spec)
            if changes:
                if not isinstance(tgt, tuple) and prev:
                    prev["after"] = after; prev["changes"] += changes; prev["note"] += " | " + spec.get("note", "")
                else:
                    plan["details"].append({"target": tgt, "after": after, "changes": changes,
                                            "note": spec.get("note", ""), "tag": tag})
        for dl in fx.get("deadlines") or []:
            tgt = deadline_target(dl, adds)
            if tgt is None:
                plan["rejected"].append(f"deadline {dl.get('deadline_date')} '{dl.get('description','')[:50]}': no bill ({tag})"); continue
            plan["deadlines"].append({**dl, "target": tgt, "tag": tag})
        for c in fx.get("charges") or []:
            if c.get("hold"):   # a reviewer parked this row: the figure needs a document we haven't read
                plan["held"].append(f"{c.get('jurisdiction')} {(c.get('label') or c.get('id'))}: {c['hold']}"); continue
            if c.get("action") in ("update", "expire"):
                row = await conn.fetchrow("select id, origin, label, jurisdiction from producer_charge where id=$1", c.get("id"))
                if not row:
                    plan["rejected"].append(f"charge {c.get('id')} not found ({tag})"); continue
                fields = {k: v for k, v in c.items() if k in CHARGE_FIELDS}
                if c["action"] == "expire":
                    fields["status"] = "expired"
                    fields.setdefault("effective_to", str(TODAY))
                if row["origin"] == "law_extraction":
                    plan["charge_sql"].append({"id": c["id"], "label": row["label"], "fields": fields, "tag": tag})
                else:
                    if c.get("locator"):
                        fields["locator"] = c["locator"]
                    plan["charge_source_edits"].append({"id": c["id"], "origin": row["origin"], "label": row["label"],
                                                        "jurisdiction": row["jurisdiction"],
                                                        "action": c["action"], "fields": fields, "tag": tag})
            elif c.get("action") == "add":
                if c.get("label") and len(c["label"]) > 120:
                    c["label"] = c["label"][:117].rsplit(" ", 1)[0].rstrip(",;:") + "..."
                p = problems_new_charge(c)
                if p:
                    plan["rejected"].append(f"new charge {c.get('jurisdiction')} '{(c.get('label') or '')[:50]}': {'; '.join(p)}"); continue
                # Rows this batch already wrote to its charges file stay in it: a re-apply rewrites the file, and
                # dropping them as "already in prod" would delete them at the next load_producer_charges run.
                # `not_duplicate` (set by the reviewer, with a reason) skips the same-rate match: PRO schedules often
                # give several material lines one rate (CAA Colorado 2027 compostables are all USD 595.25/t).
                dup = None if c["label"] in own_labels else await conn.fetchrow(
                    "select id, label, amount from producer_charge where jurisdiction=$1 and status not in ('expired','illustrative') and "
                    "(label=$2 or (not $7 and amount=$3 and currency=$4 and basis=$5 and effective_from is not distinct from $6 "
                    "and category=$8)) limit 1",
                    c["jurisdiction"], c["label"], c["amount"], c["currency"], c["basis"], d(c.get("effective_from")),
                    bool(c.get("not_duplicate")), c.get("category") or "packaging")
                row = {k: c.get(k) for k in ("jurisdiction", "line_type", "label", "payer", "basis", "amount", "currency",
                                             "effective_from", "effective_to", "conditions", "product_scope", "source_label", "source_url")}
                row.update(region=c.get("region") or c["jurisdiction"].split("-")[0][:2], category=c.get("category") or "packaging",
                           payee=c.get("payee_name"), materials=c.get("materials"), status=charge_status(c),
                           locator=c.get("locator"), batch=batch, dive=it["dive"])
                (plan["charge_add_dupes"] if dup else plan["charge_adds"]).append(
                    {**row, "dup_of": dict(dup) if dup else None})

    print_plan(plan)
    if do_apply:
        await apply(conn, plan, batch)
    await conn.close()
    if do_apply:   # the curated loader reads these files, so they only exist once the batch is approved and applied
        CHARGES.mkdir(parents=True, exist_ok=True)
        (CHARGES / f"{batch}.json").write_text(json.dumps(plan["charge_adds"], indent=1, ensure_ascii=False, default=str),
                                               encoding="utf-8")
        # Edits to curated_reference rows (new primary source, locator, label, dates, expiry): applied by
        # producer_charges_curated.py on load, matched on (jurisdiction, label). encoded_schedule rows are
        # edited in feeSchedule.ts by hand, so they are left out.
        # A curated row an earlier batch re-sourced reports origin deep_dive; it still lives in the curated file,
        # so its edit goes here too. deep_dive rows from a batch charges file are edited in that file instead.
        batch_labels = {r["label"] for f in CHARGES.glob("*.json") for r in json.loads(f.read_text(encoding="utf-8"))}
        edits = [e for e in plan["charge_source_edits"]
                 if e["origin"] == "curated_reference" or (e["origin"] == "deep_dive" and e["label"] not in batch_labels)]
        if edits:
            SOURCE_FIXES.mkdir(parents=True, exist_ok=True)
            (SOURCE_FIXES / f"{batch}.json").write_text(json.dumps(edits, indent=1, ensure_ascii=False, default=str),
                                                        encoding="utf-8")
    (ROOT / "tmp" / "deep_dive" / f"fix_plan_{batch}.json").write_text(json.dumps(plan, indent=1, ensure_ascii=False, default=str), encoding="utf-8")


def print_plan(p):
    print(f"Bills: {len(p['bill_updates'])} updates, {sum(1 for a in p['bill_adds'] if not a['exists'])} adds "
          f"({sum(1 for a in p['bill_adds'] if a['exists'])} already added)")
    for u in p["bill_updates"]:
        print(f"  ~ {u['id']}: " + "; ".join(f"{k} {u['before'][k]!r} -> {v!r}" for k, v in u["changes"].items()))
    for a in p["bill_adds"]:
        tail = (f"  (same law already in prod: {a['matched']}, id {a['exists']})" if a.get("matched")
                else "  (exists)" if a["exists"] else "")
        print(f"  + {a['region']}/{a['state']} {a['bill_number']} [{a['status']}] {a['title'][:80]}{tail}")
    print(f"Details: {len(p['details'])} bills get compliance_details fixes")
    for x in p["details"]:
        print(f"  * {x['target']}: " + "; ".join(x["changes"])[:400])
    print(f"Deadlines: {len(p['deadlines'])} to add (existing ones are skipped at apply); "
          f"{sum(p['deadline_deletes'].values())} to delete on bills {sorted(p['deadline_deletes'])}")
    print(f"Charges: {len(p['charge_sql'])} law-text rows updated in place; {len(p['charge_adds'])} new rows "
          f"(+{len(p['charge_add_dupes'])} skipped as already in prod); {len(p['charge_source_edits'])} file-origin rows need source edits")
    for x in p["charge_add_dupes"]:
        print(f"  = skip {x['jurisdiction']} '{x['label'][:60]}' (prod {x['dup_of']['id']} '{x['dup_of']['label'][:40]}')")
    for x in p["charge_source_edits"]:
        print(f"  ! source edit [{x['origin']}] {x['id']} {x['label'][:60]}: {x['action']} {sorted(x['fields'])}")
    if p["held"]:
        print(f"Held for a manual download ({len(p['held'])}):")
        for h in p["held"]:
            print(f"  h {h[:150]}")
    if p["rejected"]:
        print(f"Rejected ({len(p['rejected'])}):")
        for r in p["rejected"]:
            print(f"  x {r}")
    if p["skipped_items"]:
        print("Items not confirmed as claimed: " + "; ".join(p["skipped_items"]))


async def apply(conn, p, batch):
    async with conn.transaction():
        new_ids = {}
        for a in p["bill_adds"]:
            if a["exists"]:
                new_ids[a["_fid"]] = a["exists"]; continue
            # The node for the law's own code, from the tree. Copying a sibling row's jurisdiction_id (the old
            # way) found none for every new state or city code, so those rows went in unattached.
            a["state"] = canonical_code(a["state"]) or a["region"]
            jur = await conn.fetchval("select id from jurisdictions where code=$1", jurisdiction_code(a["region"], a["state"]))
            if jur is None:
                print(f"  ! no jurisdiction node for {jurisdiction_code(a['region'], a['state'])}: "
                      f"add it to app/geo/jurisdictions.py and run backfill_jurisdictions.py")
            new_ids[a["_fid"]] = await conn.fetchval(
                "insert into bills (foreign_id, region, state, jurisdiction_id, bill_number, title, status, status_date, effective_date, "
                "source_url, instrument_type, instrument_types, material_categories, ce_relevant, confidence_score, needs_review, "
                "compliance_details, legal_form) "
                # confidence_score 1.0, like the other curated importers: a NULL score queues the row for the
                # nightly classification cycle, whose US keyword gate dropped 82 of these rows in Dec 2026.
                # legal_form: "policy" when the dive marks an official notice with no legal text (the item's
                # "legal_form"); else NULL, and the nightly fill_legal_form reads it from the title.
                "values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12::jsonb,$13::jsonb,true,1.0,false,$14::jsonb,$15) returning id",
                a["_fid"], a["region"], a["state"], jur, a["bill_number"][:50], a["title"], a["status"], d(a.get("status_date")),
                d(a.get("effective_date")), a["source_url"], a["instrument_type"], json.dumps([a["instrument_type"]]),
                json.dumps(MATERIALS_BY_DIVE.get(a["dive"], ["plastic_packaging"])),
                json.dumps({"_corrections": [{"on": str(TODAY), "note": f"added from {a['tag']}: {a.get('note', '')}"[:500]}]}),
                a.get("legal_form") if a.get("legal_form") in LEGAL_FORMS else None)
        for u in p["bill_updates"]:
            sets, vals = [], []
            for k, v in u["changes"].items():
                vals.append(d(v) if k in DATE_FIELDS else v)
                sets.append(f"{k}=${len(vals)}")
            vals.append(json.dumps([{"on": str(TODAY), "note": f"{u['tag']}: {u['note']}"[:500]}]))
            sets.append(f"compliance_details = jsonb_set(coalesce(compliance_details,'{{}}'::jsonb), '{{_corrections}}', "
                        f"coalesce(compliance_details->'_corrections','[]'::jsonb) || ${len(vals)}::jsonb)")
            vals.append(u["id"])
            await conn.execute(f"update bills set {', '.join(sets)}, updated_at=now() where id=${len(vals)}", *vals)
        for x in p["details"]:
            bid = new_ids.get(x["target"][1]) if isinstance(x["target"], (list, tuple)) else x["target"]
            raw = await conn.fetchval("select compliance_details::text from bills where id=$1", bid)
            cd = json.loads(raw) if raw else {}
            # re-merge onto the row as it is now (an add above may have written _corrections), keeping the planned envelopes
            for k in ("reuse_refill", "bans_restrictions"):
                if k in x["after"]:
                    cd[k] = x["after"][k]
            cd["_corrections"] = (cd.get("_corrections") or []) + [
                {"on": str(TODAY), "note": f"{x['tag']}: details: {'; '.join(x['changes'])} {x['note']}"[:500]}]
            await conn.execute("update bills set compliance_details=$1::jsonb, updated_at=now() where id=$2", json.dumps(cd), bid)
        n_dl = 0
        for bid in p["deadline_deletes"]:
            await conn.execute("delete from compliance_deadlines where bill_id=$1", int(bid))
        for dl in p["deadlines"]:
            bid = new_ids.get(dl["target"][1]) if isinstance(dl["target"], (list, tuple)) else dl["target"]
            b = await conn.fetchrow("select region, state from bills where id=$1", bid)
            if not b:
                continue
            st = b["state"][:2] if b["region"] == "US" else b["region"]
            exists = await conn.fetchval("select 1 from compliance_deadlines where bill_id=$1 and deadline_type=$2 and deadline_date=$3",
                                         bid, dl["deadline_type"], d(dl["deadline_date"]))
            if not exists:
                await conn.execute("insert into compliance_deadlines (bill_id, region, state, deadline_type, deadline_date, description, source_url) "
                                   "values ($1,$2,$3,$4,$5,$6,$7)", bid, b["region"], st, dl["deadline_type"], d(dl["deadline_date"]),
                                   dl["description"][:1000], dl.get("source_url"))
                n_dl += 1
        for c in p["charge_sql"]:
            sets, vals = [], []
            for k, v in c["fields"].items():
                if k == "materials":
                    vals.append(json.dumps(v)); sets.append(f"materials=${len(vals)}::jsonb"); continue
                vals.append(d(v) if k in DATE_FIELDS else v)
                sets.append(f"{k}=${len(vals)}")
            vals += [f"deep_dive_fix_{batch}", c["id"]]
            await conn.execute(f"update producer_charge set {', '.join(sets)}, reviewed=true, reviewed_by=${len(vals)-1}, "
                               f"reviewed_at=now(), updated_at=now() where id=${len(vals)}", *vals)
    print(f"\nAPPLIED: {sum(1 for a in p['bill_adds'] if not a['exists'])} bills added, {len(p['bill_updates'])} updated, "
          f"{n_dl} deadlines, {len(p['details'])} details fixes, {len(p['charge_sql'])} law-text charge rows. Now run load_producer_charges.py --commit for the "
          f"{len(p['charge_adds'])} new rows in data/deep_dives/charges/{batch}.json.")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("cmd", choices=["collect", "plan", "apply"])
    ap.add_argument("--batch", required=True)
    ap.add_argument("--dsn", default=os.environ.get("DEEP_DIVE_DSN"), help="or set DEEP_DIVE_DSN, which keeps the password out of argv")
    ap.add_argument("--groups", default="*", help="collect only verify files matching <groups>_result.json")
    a = ap.parse_args()
    if a.cmd == "collect":
        collect(a.batch, a.groups)
    else:
        asyncio.run(run(a.batch, a.dsn, a.cmd == "apply"))

"""Load producer_charge (migration 057) from its four sources, or preview the receipts without writing.

    venv/Scripts/python scripts/load_producer_charges.py --dsn postgresql://... [--commit]
        [--receipts DE:packaging,FR:textiles] [--schedules schedules.json]

Sources:
1. curated  - scripts/producer_charges_curated.py (PRO tariffs, levies, city taxes, fines; verified research).
   Program status (fee_program, migration 058) comes from scripts/fee_programs_curated.py and is replaced
   wholesale; rows past checked_on + recheck_days are listed as overdue for a re-check.
2. encoded  - the fee schedules the site runs (dashboard-next/src/lib/feeSchedule.ts), exported by
              dashboard-next/scripts/export-fee-schedules.cjs. Run automatically unless --schedules is given.
3. extracted - every stated charge in bills.compliance_details.fee_amounts, typed by line type, payer and
              category. Types come from the existing producer_charge row when its text is unchanged, else
              from scripts/data/producer_charge_classified.jsonl when its text matches; anything else is
              reported as unclassified (run scripts/classify_producer_charges.py, then append the results).

Without --commit nothing is written: it prints row counts and the receipts for --receipts.
With --commit, in one transaction: curated, encoded and deep-dive rows are replaced wholesale (their
source of truth is the files), extracted rows are upserted on (bill_id, rate_index) keeping any review,
and extracted rows whose fee entry no longer exists are deleted unless reviewed. Reviewed extracted
rows are never overwritten either: mark a hand-corrected row reviewed and the next load keeps it.
"""
import argparse, asyncio, json, os, subprocess, sys
from collections import Counter
from datetime import date
from decimal import Decimal, InvalidOperation
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / "scripts"))

import asyncpg  # noqa: E402

from app.geo.jurisdictions import canonical_code, jurisdiction_code  # noqa: E402
from app.synthesis import producer_charges as pc  # noqa: E402
import producer_charges_curated as curated  # noqa: E402
import fee_programs_curated as programs  # noqa: E402
import source_watches_curated as watches  # noqa: E402

CLASSIFIED = ROOT / "scripts" / "data" / "producer_charge_classified.jsonl"
FILE_ORIGINS = ("curated_reference", "deep_dive", "encoded_schedule")
PENDING_STATUSES = {"introduced", "in_committee", "passed_chamber", "passed"}
COLUMNS = ("jurisdiction", "region", "category", "materials", "product_scope", "line_type", "label", "payer",
           "payee_name", "basis", "amount", "amount_min", "amount_max", "currency", "conditions",
           "effective_from", "effective_to", "program_year", "status", "confidence", "origin", "bill_id",
           "rate_index", "source_label", "source_url", "source_excerpt", "classified_by", "fee_class")
PROGRAM_COLUMNS = ("jurisdiction", "category", "stage", "summary", "next_step", "next_date", "pro_name", "bill_id",
                   "source_label", "source_url", "checked_on", "confidence", "recheck_days", "notes", "open_item")


# ── Row builders (pure, tested in tests/test_producer_charges.py) ────────────────────────────────────

def market_of(region, state):
    """Market code used across the site: country/bloc, "US-CA" or "CA-BC" for a state, "US-OR-PORTLAND"
    for a city. The tree's jurisdiction_code(), so a charge and its law sit on the same node."""
    return jurisdiction_code(region, state)


def num(v):
    if v in (None, ""):
        return None
    try:
        return Decimal(str(v))
    except (InvalidOperation, ValueError):
        return None


def basis_of(raw, label):
    return {"per_ton": "per_tonne", "per_tonne": "per_tonne", "per_kg": "per_kg", "per_unit": "per_unit",
            "per_lb": "per_lb", "per_short_ton": "per_short_ton", "percent_revenue": "percent_revenue"}.get(raw) or (
        "flat_annual" if raw == "flat" and "annual" in (label or "").lower() else "other")


def encoded_rows(schedules):
    """One row per format in each encoded schedule. Rates are stored per tonne in native currency."""
    rows = []
    for s in schedules:
        illustrative = "ILLUSTRATIVE" in s["provenance"].upper()
        preliminary = "PRELIMINARY" in s["provenance"].upper()
        confirmed = "CONFIRMED" in s["provenance"].upper()
        uk = s["jurisdiction"] == "UK"
        eff_to = s.get("effectiveTo")
        year = next((int(t) for t in s["id"].split("-") if t.isdigit() and len(t) == 4), None)
        mods = "; ".join(s.get("modulation") or [])
        for f in s["formats"]:
            rows.append({
                "jurisdiction": s["jurisdiction"], "region": s["jurisdiction"][:2], "category": "packaging",
                "materials": [f["category"]], "product_scope": f["label"],
                "line_type": "government_epr_fee" if uk else "pro_fee",
                "label": f"{s['program']}: {f['label']}"[:120], "payer": "producer", "payee_name": s["program"],
                "basis": "per_tonne", "amount": num(round(f["ratePerTonne"], 4)), "amount_min": None,
                "amount_max": None, "currency": s["currency"],
                "conditions": (f"Native rate {f['nativeRate']} ({s['rateUnit'].replace('_', ' ')})."
                               + (f" Modulation: {mods}." if mods else "")),
                "effective_from": s.get("effectiveFrom"), "effective_to": eff_to, "program_year": year,
                "status": "illustrative" if illustrative else ("proposed" if preliminary else "in_force"),
                "confidence": "verified" if confirmed else ("unverified" if s["jurisdiction"] == "US-CA" else "web_checked"),
                "origin": "encoded_schedule", "bill_id": None, "rate_index": None,
                "source_label": s["provenance"][:200], "source_url": s.get("sourceUrl"), "source_excerpt": None,
                "classified_by": None,
            })
    return rows


def drop_encoded_duplicates(curated_rows, enc_rows):
    """Skip a calculator row when a curated or deep-dive row already states the same rate for the same
    jurisdiction and start date: the calculator's number came from that primary row, and listing both
    would show the fee twice. Calculator rows with no primary twin stay."""
    def per_tonne(r):
        a = r.get("amount")
        if a is None:
            return None
        a = float(a)
        f = pc.TO_PER_TONNE.get(r.get("basis"))
        return a * f if f else None
    have = {}
    for r in curated_rows:
        v = per_tonne(r)
        if v is not None and r.get("status") not in ("expired", "illustrative"):
            have.setdefault((r["jurisdiction"], str(r.get("effective_from") or "")[:10]), []).append(v)
    keep, dropped = [], 0
    for r in enc_rows:
        v = per_tonne(r)
        # An undated primary row counts as a twin of any dated calculator row in its jurisdiction.
        twins = have.get((r["jurisdiction"], str(r.get("effective_from") or "")[:10]), []) + have.get((r["jurisdiction"], ""), [])
        if v is not None and any(abs(v - t) <= max(0.005 * t, 0.01) for t in twins):
            dropped += 1
            continue
        keep.append(r)
    return keep, dropped


def extracted_row(bill, idx, rate, cls, excerpt):
    """A producer_charge row for one fee_amounts entry, typed by `cls`. None for non-charges and bills
    that will never take effect."""
    if cls["line_type"] == "not_a_charge" or bill["status"] in ("failed", "vetoed", "repealed"):
        return None
    status = "in_force" if bill["status"] == "enacted" else "proposed"
    if status == "in_force" and bill.get("effective_date") and bill["effective_date"] > date.today():
        status = "scheduled"
    mats = bill.get("material_categories")
    return {
        "jurisdiction": market_of(bill["region"], bill["state"]), "region": bill["region"],
        "category": cls["category"], "materials": mats if isinstance(mats, list) else None,
        "product_scope": (rate.get("material") or "")[:500] or None, "line_type": cls["line_type"],
        "label": cls["label"][:120], "payer": cls["payer"] if cls["payer"] in pc.PAYERS else "unclear",
        "payee_name": None, "basis": basis_of(rate.get("basis"), cls["label"]), "amount": num(rate.get("amount")),
        "amount_min": None, "amount_max": None, "currency": (rate.get("currency") or None) and str(rate["currency"])[:3],
        "conditions": None, "effective_from": bill.get("effective_date"), "effective_to": None, "program_year": None,
        "status": status, "confidence": "extracted", "origin": "law_extraction", "bill_id": bill["id"],
        "rate_index": idx, "source_label": bill.get("bill_number"), "source_url": bill.get("source_url"),
        "source_excerpt": (excerpt or "")[:2000] or None, "classified_by": cls.get("classified_by"),
    }


def validate(row):
    """The CHECK constraints, in Python, so a bad curated row fails before the transaction does."""
    for col, allowed in (("line_type", pc.LINE_TYPES), ("payer", pc.PAYERS), ("category", pc.CATEGORIES),
                         ("basis", pc.BASES), ("origin", pc.ORIGINS), ("status", pc.STATUSES),
                         ("confidence", pc.CONFIDENCE)):
        if row[col] not in allowed:
            raise ValueError(f"{row['label']}: {col}={row[col]!r}")
    if row["origin"] == "law_extraction":
        if row["bill_id"] is None or row["rate_index"] is None:
            raise ValueError(f"{row['label']}: extracted row without bill_id/rate_index")
    elif not (row["source_url"] or row["source_label"]):
        raise ValueError(f"{row['label']}: curated row without a source")
    return row


# ── Loading ───────────────────────────────────────────────────────────────────────────────────────

def validate_program(r):
    """A fee_program row from fee_programs_curated.PROGRAMS, checked against the vocabulary."""
    assert r["category"] in pc.CATEGORIES, r
    assert r["stage"] in pc.STAGES, r
    assert r.get("summary") and len(r["summary"]) <= 300, r
    assert r.get("source_url") or r.get("source_label"), r
    r["checked_on"] = date.fromisoformat(r["checked_on"])
    if r.get("next_date"):
        r["next_date"] = date.fromisoformat(r["next_date"])
    r.setdefault("recheck_days", 90)
    r.setdefault("confidence", "unverified")
    return r


def load_schedules(path):
    if path:
        return json.loads(Path(path).read_text(encoding="utf-8"))
    out = subprocess.run(["node", str(ROOT / "dashboard-next" / "scripts" / "export-fee-schedules.cjs")],
                         capture_output=True, text=True, check=True, encoding="utf-8")
    return json.loads(out.stdout)


def load_classified():
    cache = {}
    if CLASSIFIED.exists():
        for line in CLASSIFIED.read_text(encoding="utf-8").splitlines():
            if line.strip():
                c = json.loads(line)
                cache[(c["bill_id"], c["rate_index"])] = c
    return cache


async def build_extracted(conn, has_table):
    bills = await conn.fetch("""
        select id, region, state, status, bill_number, source_url, effective_date, material_categories,
               compliance_details->'fee_amounts' fa
        from bills where ce_relevant and jsonb_typeof(compliance_details->'fee_amounts'->'rates') = 'array'""")
    existing = {}
    if has_table:
        for r in await conn.fetch("""select bill_id, rate_index, product_scope, line_type, payer, category, label,
                                            classified_by from producer_charge where origin = 'law_extraction'"""):
            existing[(r["bill_id"], r["rate_index"])] = dict(r)
    cache = load_classified()
    rows, unclassified, stale = [], 0, 0
    for b in bills:
        b = dict(b)
        for k in ("fa", "material_categories"):
            if isinstance(b[k], str):
                b[k] = json.loads(b[k])
        fa = b["fa"] or {}
        for i, rate in enumerate(fa.get("rates") or []):
            if not isinstance(rate, dict):
                continue
            text = (rate.get("material") or "")
            prev = existing.get((b["id"], i))
            if prev and (prev["product_scope"] or "") == text[:500]:
                cls = prev
            else:
                c = cache.get((b["id"], i))
                if c and c["material"] == text[:200]:
                    cls = c
                else:
                    stale += bool(c)
                    unclassified += 1
                    continue
            row = extracted_row(b, i, rate, cls, fa.get("source_excerpt"))
            if row:
                rows.append(validate(row))
    return rows, unclassified, stale


def fmt_amount(r):
    def n(v):
        return f"{float(v):,.4f}".rstrip("0").rstrip(".")
    if r["amount"] is not None:
        a = n(r["amount"])
    elif r["amount_min"] is None and r["amount_max"] is not None:
        return f"up to {r['currency'] or ''} {n(r['amount_max'])}".replace("  ", " ")
    elif r["amount_min"] is not None or r["amount_max"] is not None:
        a = f"{n(r['amount_min'])}–{n(r['amount_max'])}" if r["amount_max"] is not None else f"from {n(r['amount_min'])}"
    else:
        return "rate not stated"
    unit = {"per_kg": "/kg", "per_tonne": "/t", "per_lb": "/lb", "per_short_ton": "/short ton", "per_unit": "/item", "per_order": "/order", "flat_annual": "/yr",
            "percent_revenue": "% of revenue", "per_violation": " max"}.get(r["basis"], "")
    return f"{r['currency'] or ''} {a}{unit}".strip()


def print_receipt(rows, market, category):
    rec = pc.build_receipt(rows, market, category)
    print(f"\n{'=' * 78}\n{market} · {category}")
    titles = {"costs": "Costs", "contingent": "Only if a target is missed or a rule broken",
              "pass_through": "Collected from customers and passed on", "upcoming": "Not yet in force",
              "paid_by_others": "Paid by another party in the chain", "other_parties": "Other parties' costs"}
    for sec, title in titles.items():
        lines = rec[sec]
        if not lines:
            continue
        print(f"  {title}")
        for r in lines[:14]:
            where = f"[{r['where']}] " if r.get("where") else ""
            tag = {"law_extraction": "law", "curated_reference": "ref", "deep_dive": "dd", "encoded_schedule": "sched"}[r["origin"]]
            print(f"    {where}{r['label'][:58]:<58} {fmt_amount(r):>22}  {r['status']}/{tag}")
        if len(lines) > 14:
            print(f"    … {len(lines) - 14} more")
    if rec["superseded_by_tariffs"]:
        print(f"  ({rec['superseded_by_tariffs']} law-text lines superseded by tariffs)")


async def link_laws(conn, file_rows):
    """Point curated rows at the law that levies them (curated.LAW_LINKS), by the law's foreign_id."""
    ids = {fid: bid for fid, bid in await conn.fetch(
        "select foreign_id, id from bills where foreign_id = any($1::text[])", list(set(curated.LAW_LINKS.values())))}
    linked, missing = 0, set()
    for r in file_rows:
        fid = curated.LAW_LINKS.get((r["jurisdiction"], r["line_type"]))
        if fid and fid in ids:
            r["bill_id"] = ids[fid]
            linked += 1
        elif fid:
            missing.add(fid)
    print(f"law links: {linked} rows linked" + (f"; laws not in this database: {sorted(missing)}" if missing else ""))


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dsn", default=os.environ.get("DATABASE_URL"))
    ap.add_argument("--schedules")
    ap.add_argument("--receipts", default="DE:packaging,FR:packaging,FR:textiles,PL:packaging,US-OR:packaging,KR:electronics")
    ap.add_argument("--commit", action="store_true")
    a = ap.parse_args()
    dsn = (a.dsn or "").replace("postgresql+asyncpg://", "postgresql://")

    cur_rows = [validate(dict(r)) for r in curated.ROWS]
    enc_rows, enc_dupes = drop_encoded_duplicates(cur_rows, [validate(r) for r in encoded_rows(load_schedules(a.schedules))])
    if enc_dupes:
        print(f"calculator rows skipped as duplicates of curated/deep-dive rows: {enc_dupes}")
    file_rows = cur_rows + enc_rows
    for r in file_rows:
        r["fee_class"] = pc.fee_class(r["label"], r["category"], r["basis"], r.get("materials"))
    prog_rows = [validate_program(dict(r)) for r in programs.PROGRAMS]
    overdue = [(r, why) for r in prog_rows if (why := pc.program_due(r))]
    conn = await asyncpg.connect(dsn, ssl=False)
    try:
        has_table = await conn.fetchval("select to_regclass('public.producer_charge') is not null")
        ext_rows, unclassified, stale = await build_extracted(conn, has_table)
        await link_laws(conn, file_rows)
        rows = file_rows + ext_rows
        c = Counter((r["origin"], r["line_type"]) for r in rows)
        print(f"rows: {len(rows)}  (file-sourced {len(file_rows)}, extracted {len(ext_rows)}); "
              f"unclassified fee entries {unclassified} (of which stale {stale}); table exists: {has_table}")
        for origin in pc.ORIGINS:
            parts = [f"{lt}={c[(origin, lt)]}" for lt in pc.LINE_TYPES if c[(origin, lt)]]
            if parts:
                print(f"  {origin}: " + ", ".join(parts))
        print(f"fee programs: {len(prog_rows)} ({Counter(r['stage'] for r in prog_rows).most_common()}); "
              f"overdue for a re-check: {len(overdue)}")
        for r, why in overdue:
            print(f"  RE-CHECK {r['jurisdiction']}:{r['category']} ({why}) checked {r['checked_on']}, "
                  f"next {r.get('next_date') or '-'}: {r.get('source_url') or r.get('source_label')}")
        for spec in [s for s in a.receipts.split(",") if s]:
            m, k = spec.split(":")
            print_receipt(rows, m, k)

        if not a.commit:
            print("\nDry run: nothing written. Re-run with --commit to load.")
            return
        if not has_table:
            raise SystemExit("producer_charge does not exist: run `alembic upgrade head` (migration 057) first.")
        cols = ", ".join(COLUMNS)
        ph = ", ".join(f"${i}" for i in range(1, len(COLUMNS) + 1))
        upd = ", ".join(f"{c} = excluded.{c}" for c in COLUMNS if c not in ("bill_id", "rate_index", "origin"))

        def vals(r):
            out = []
            for c in COLUMNS:
                v = r.get(c)  # curated rows leave bill_id, materials, excerpt etc. unset
                if v is not None and c == "materials":
                    v = json.dumps(v)
                elif v is not None and c in ("effective_from", "effective_to"):
                    v = date.fromisoformat(str(v)[:10])
                elif c in ("amount", "amount_min", "amount_max"):
                    v = num(v)
                out.append(v)
            return out

        async with conn.transaction():
            await conn.execute("delete from producer_charge where origin = any($1::text[])", list(FILE_ORIGINS))
            await conn.executemany(f"insert into producer_charge ({cols}) values ({ph})", [vals(r) for r in file_rows])
            await conn.executemany(
                f"insert into producer_charge ({cols}) values ({ph}) "
                # A reviewed row was corrected by hand (e.g. a deep dive's fixes): reload never overwrites it,
                # just as the delete below never removes it.
                f"on conflict (bill_id, rate_index) where origin = 'law_extraction' do update set {upd}, updated_at = now() "
                f"where not producer_charge.reviewed",
                [vals(r) for r in ext_rows])
            keep = [(r["bill_id"], r["rate_index"]) for r in ext_rows]
            gone = await conn.execute("""
                delete from producer_charge p where origin = 'law_extraction' and not reviewed
                  and not exists (select 1 from unnest($1::int[], $2::int[]) k(b, i) where k.b = p.bill_id and k.i = p.rate_index)""",
                [k[0] for k in keep], [k[1] for k in keep])
            has_programs = await conn.fetchval("select to_regclass('public.fee_program') is not null")
            if has_programs:
                for r in prog_rows:
                    ref = r.pop("bill", None)
                    r["bill_id"] = await conn.fetchval(
                        "select id from bills where region = $1 and state = $2 and bill_number = $3 order by id limit 1",
                        *ref) if ref else None
                pcols = ", ".join(PROGRAM_COLUMNS)
                pph = ", ".join(f"${i}" for i in range(1, len(PROGRAM_COLUMNS) + 1))
                await conn.execute("delete from fee_program")
                await conn.executemany(f"insert into fee_program ({pcols}) values ({pph})",
                                       [[r.get(c) for c in PROGRAM_COLUMNS] for r in prog_rows])
            else:
                print("fee_program does not exist (migration 058): programs not loaded.")
            # Source watches (migration 059): upsert by key, keeping each watch's polling state; watches
            # removed from the file are switched off, not deleted, so their history stays.
            if await conn.fetchval("select to_regclass('public.source_watch') is not null"):
                for w in watches.WATCHES:
                    await conn.execute(
                        """insert into source_watch (key, jurisdiction, category, kind, url, label, keywords, title_only, active)
                           values ($1, $2, $3, $4, $5, $6, $7::jsonb, $8, true)
                           on conflict (key) do update set jurisdiction = excluded.jurisdiction,
                             category = excluded.category, kind = excluded.kind, label = excluded.label,
                             keywords = excluded.keywords, title_only = excluded.title_only, active = true,
                             url = excluded.url,
                             page_hash = case when source_watch.url = excluded.url then source_watch.page_hash end,
                             page_text = case when source_watch.url = excluded.url then source_watch.page_text end""",
                        w["key"], w["jurisdiction"], w["category"], w["kind"], w["url"], w["label"],
                        json.dumps(w["keywords"]), w.get("title_only", False))
                await conn.execute("update source_watch set active = false where not (key = any($1::text[]))",
                                   [w["key"] for w in watches.WATCHES])
                print(f"source watches: {len(watches.WATCHES)} loaded.")
            else:
                print("source_watch does not exist (migration 059): watches not loaded.")
        total = await conn.fetchval("select count(*) from producer_charge")
        print(f"\nCommitted. producer_charge now has {total} rows ({gone} stale extracted rows removed).")
    finally:
        await conn.close()


if __name__ == "__main__":
    asyncio.run(main())

// Pre-renders the read-heavy list endpoints to static JSON under public/data/.
// These ship inside the Next static export and are served from the CDN, so the
// dashboard's first paint (and all client-side bill search) never waits on the
// Cloud Run API and never shows "0 bills". The live API still backs company search
// and exposure briefs.
//
// It also bakes each bill's detail + text into .build-data/ (NOT public/) for the
// static /bill pages to read from disk during `next build`. See bakeBillPages().
//
// Run from the dashboard-next/ directory:
//   NEXT_PUBLIC_API_BASE_URL=https://…run.app node scripts/build-snapshot.mjs
//
// A failed endpoint is logged and skipped (its JSON simply isn't written) rather
// than aborting — the frontend degrades to live + localStorage for anything missing.

import { mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const API = process.env.NEXT_PUBLIC_API_BASE_URL ?? process.env.SNAPSHOT_API_URL ?? 'http://localhost:8000';
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = resolve(ROOT, 'public', 'data');

// Per-bill page data (detail + full text), baked for the /bill/[id]/[slug] static pages. Deliberately
// OUTSIDE public/: those pages publish one bill at a time, but a folder of every bill's text and
// compliance record on the CDN would be the corpus-wide bulk harvest the API gates. Read by
// src/lib/buildBillData.ts during `next build` and never shipped. Must match BUILD_DATA_DIR there.
const BILL_DATA_DIR = resolve(ROOT, '.build-data', 'bills');
// 8 bills at a time, detail and text in parallel = at most 16 requests in flight, which one API
// instance's DB pool (5 + 10 overflow) absorbs. Before this existed, the same ~6k requests ran inside
// Next's page workers one page at a time and took ~11 minutes of a ~22-minute deploy.
const BILL_CONCURRENCY = Number(process.env.SNAPSHOT_BILL_CONCURRENCY ?? 8);
const BILL_ATTEMPTS = 4;

// name → API path. `name` is also the localStorage key and the snapshot file the
// frontend reads (lib/snapshot.ts SNAPSHOTS must list the same names).
const ENDPOINTS = [
  // The bills list no longer carries compliance_details (the paid extraction) — this is just the
  // public Bill Explorer metadata, safe to bake to the CDN.
  //
  // region=all, added deliberately. This used to omit the region param, which the API reads as
  // US-ONLY — so the "whole corpus" snapshot silently held ~1,535 of ~2,335 relevant bills, and
  // every non-US row was missing from the fallback that the homepage, /states and every
  // jurisdiction profile rely on. Those surfaces all ask the live API for regions=all, so the
  // snapshot has to be the same superset or it is not a fallback, it is a different dataset.
  // It is also now the PRIMARY source for those reads (see hooks/useBills.ts), which makes the
  // completeness load-bearing rather than merely nice.
  { name: 'bills', path: '/bills?ce_relevant=true&region=all&limit=5000' },
  { name: 'map-summary', path: '/bills/map-summary' },
  // Only the ungated deadline COUNTS are baked. The deadline rows are Pro-gated server-side, so we
  // deliberately do NOT snapshot /bills/deadlines/upcoming (an unauthenticated build would only get
  // the public 5-row teaser anyway, and the CDN must not serve the paid calendar). See C-1.
  { name: 'deadlines-summary', path: '/bills/deadlines/summary?days_ahead=1095' },
  // Federal actions and litigation are CAP_FEDERAL. They used to be baked here in full, which quietly
  // made /data/federal-actions.json a public copy of the paid dataset — the frontend lock on /federal
  // was guarding a door next to an open window. Only the ungated counts are snapshotted now, exactly
  // as with deadlines above. The litigation feed has no free surface, so it isn't snapshotted at all.
  { name: 'federal-summary', path: '/federal-actions/summary' },
  { name: 'companies', path: '/companies?limit=200' },
];

const TIMEOUT_MS = 30_000;

// Sanity floors, by snapshot name. A snapshot that comes back implausibly short is WORSE than one
// that fails outright: a failure is logged and the file is skipped (the frontend falls back to live),
// while a short file is written, cached, and served from the CDN as if it were the whole corpus.
// That is the failure mode this guards — e.g. an API-side limit cap, a bad region default, or a
// half-migrated database quietly halving what the homepage shows for a whole deploy cycle.
// 2000 is chosen against the specific regression it has to catch, not as a round number. Dropping
// `region=all` yields the US-only corpus — 1,576 rows against 2,493 for every region, measured on
// prod 2026-08-15 — so a floor below that would sail straight past the exact bug this guards. The
// corpus only grows (37 regions and counting), so the headroom is in the safe direction.
const MIN_ROWS = { bills: 2000 };

async function fetchJson(path) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${API}${path}`, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

class HttpError extends Error {
  constructor(status, path) {
    super(`HTTP ${status} ${path}`);
    this.status = status;
  }
}

/** GET with retries on network errors, timeouts, 429 and 5xx. Any other 4xx is final. */
async function fetchJsonRetry(path) {
  for (let attempt = 1; ; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(`${API}${path}`, { signal: controller.signal });
      if (!res.ok) throw new HttpError(res.status, path);
      return await res.json();
    } catch (err) {
      const retryable = !(err instanceof HttpError) || err.status === 429 || err.status >= 500;
      if (!retryable || attempt >= BILL_ATTEMPTS) throw err;
      await new Promise(r => setTimeout(r, 500 * 2 ** (attempt - 1)));
    } finally {
      clearTimeout(timer);
    }
  }
}

/**
 * Writes .build-data/bills/<id>.json = { detail, text } for every bill in the corpus snapshot, plus
 * .build-data/meta.json. A bill that still fails after retries is left out and listed in meta; its
 * page falls back to a live fetch at render time, and that fetch fails the build rather than shipping
 * the page as a 404 (see src/lib/buildBillData.ts).
 */
async function bakeBillPages(bills) {
  const started = Date.now();
  await rm(resolve(BILL_DATA_DIR, '..'), { recursive: true, force: true });
  await mkdir(BILL_DATA_DIR, { recursive: true });

  const ids = bills.map(b => b.id);
  const failed = [];
  let written = 0;
  let next = 0;

  async function worker() {
    while (next < ids.length) {
      const id = ids[next++];
      try {
        const [detail, text] = await Promise.all([
          fetchJsonRetry(`/bills/${id}`),
          fetchJsonRetry(`/bills/${id}/text`),
        ]);
        await writeFile(resolve(BILL_DATA_DIR, `${id}.json`), JSON.stringify({ detail, text }));
        written += 1;
      } catch (err) {
        failed.push({ id, error: err.message });
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(BILL_CONCURRENCY, ids.length) }, worker));

  await writeFile(
    resolve(BILL_DATA_DIR, '..', 'meta.json'),
    JSON.stringify({ generated_at: new Date().toISOString(), api: API, count: written, failed }),
  );
  const secs = ((Date.now() - started) / 1000).toFixed(0);
  console.log(`[snapshot] ✓ bill pages: ${written}/${ids.length} baked to .build-data/bills in ${secs}s`);
  if (failed.length) {
    console.warn(
      `[snapshot] ✗ ${failed.length} bill(s) not baked; their pages will fetch live: ` +
        failed.slice(0, 10).map(f => `${f.id} (${f.error})`).join(', '),
    );
  }
}

/**
 * Writes .build-data/site-counts.json: the headline counts the static HTML prints before JavaScript
 * runs (search engines and AI crawlers read that HTML, and used to see "0 measures" and stale
 * fallbacks). next.config.mjs inlines the file as NEXT_PUBLIC_SITE_COUNTS; src/lib/siteCounts.ts
 * reads it. Each count uses the SAME definition as the client-side counter it seeds:
 *  - relevant: rows in the corpus snapshot (useBills ce_relevant, regions=all; Explore, Methodology).
 *  - lawsInForce: sum of /bills/laws-in-force (distinct laws, amending acts excluded; the globe).
 *  - regions: distinct regions in /bills/laws-in-force (Methodology, About, FAQ, pricing).
 * A count that can't be fetched is left out, and the page keeps its hand-set fallback.
 */
async function bakeSiteCounts(corpus) {
  const counts = {};
  if (corpus) counts.relevant = corpus.length;
  try {
    const points = await fetchJsonRetry('/bills/laws-in-force');
    if (!Array.isArray(points) || points.length === 0) throw new Error('empty response');
    counts.lawsInForce = points.reduce((s, p) => s + (p.count ?? 0), 0);
    counts.regions = new Set(points.map(p => p.region)).size;
  } catch (err) {
    console.warn(`[snapshot] ✗ laws-in-force counts: ${err.message}; pages keep their fallbacks`);
  }
  await mkdir(resolve(ROOT, '.build-data'), { recursive: true });
  await writeFile(
    resolve(ROOT, '.build-data', 'site-counts.json'),
    JSON.stringify({ generated_at: new Date().toISOString(), api: API, counts }),
  );
  console.log(`[snapshot] ✓ site counts: ${JSON.stringify(counts)} -> .build-data/site-counts.json`);
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  console.log(`[snapshot] source API: ${API}`);

  const counts = {};
  let ok = 0;
  let corpus = null;

  for (const { name, path } of ENDPOINTS) {
    try {
      const data = await fetchJson(path);
      const floor = MIN_ROWS[name];
      if (floor !== undefined && (!Array.isArray(data) || data.length < floor)) {
        // Thrown, not warned: this takes the same path as a failed fetch, so the short file is never
        // written and the frontend degrades to live instead of serving a truncated corpus as truth.
        throw new Error(`only ${Array.isArray(data) ? data.length : 'non-array'} rows, expected >= ${floor}`);
      }
      await writeFile(resolve(OUT_DIR, `${name}.json`), JSON.stringify(data));
      if (name === 'bills') corpus = data;
      counts[name] = Array.isArray(data) ? data.length : null;
      ok += 1;
      console.log(`[snapshot] ✓ ${name}: ${counts[name] ?? 'object'} -> public/data/${name}.json`);
    } catch (err) {
      console.warn(`[snapshot] ✗ ${name} (${path}): ${err.message} — skipping`);
    }
  }

  // meta drives the "showing saved data as of …" hint in the UI.
  await writeFile(
    resolve(OUT_DIR, 'meta.json'),
    JSON.stringify({ generated_at: new Date().toISOString(), counts }),
  );

  console.log(`[snapshot] wrote ${ok}/${ENDPOINTS.length} endpoints + meta.json`);

  // Only from the corpus snapshot just written, so the baked set is exactly the set of pages
  // generateStaticParams will build. No corpus snapshot → nothing baked; pages fetch live as before.
  if (corpus) {
    try {
      await bakeBillPages(corpus);
    } catch (err) {
      console.warn(`[snapshot] ✗ bill pages: ${err.message}; pages will fetch live`);
    }
  } else {
    await rm(resolve(BILL_DATA_DIR, '..'), { recursive: true, force: true });
  }
  // After the bill bake, which clears .build-data/ before it writes.
  await bakeSiteCounts(corpus);
  if (ok === 0) {
    // Nothing fetched — surface a non-zero exit so the build log flags it, but the
    // cloudbuild step swallows it with `|| true` so the deploy still proceeds.
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(`[snapshot] fatal: ${err.message}`);
  process.exitCode = 1;
});

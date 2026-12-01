import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fetchBill, fetchBillText } from '@/lib/api';
import type { BillDetail, BillFullText } from '@/lib/types';

/**
 * Per-bill data for the static /bill/[id]/[slug] pages, for BUILD-TIME use only (imports node:fs).
 *
 * scripts/build-snapshot.mjs bakes every corpus bill's detail and text into .build-data/ before
 * `next build`, so a page reads its own file instead of making two live API calls. That was ~6k
 * requests inside Next's page workers and ~11 minutes of every deploy.
 *
 * The other half of the job is that a page can no longer ship as a silent 404. The old loaders
 * caught every fetch error and returned null, and a null bill rendered notFound(), so one API blip
 * mid-build published that bill as "not found" until the next deploy. Now the live fallback retries,
 * and a persistent failure THROWS, which fails the build while the previous deploy keeps serving.
 * Only a genuine API 404 still renders notFound().
 */

const BUILD_DATA_DIR = resolve(process.cwd(), '.build-data');
// A local `next build` run days after the last snapshot must not publish stale pages. In Cloud Build
// the snapshot is minutes old.
const MAX_AGE_MS = 12 * 60 * 60 * 1000;
const LIVE_ATTEMPTS = 3;

interface BakedBill {
  detail: BillDetail;
  text: BillFullText;
}

interface BakeMeta {
  generated_at: string;
  api: string;
  count: number;
  failed: { id: number; error: string }[];
}

let usable: Promise<boolean> | null = null;

/** Whether the baked set exists, is fresh, and came from the API this build points at. Once per worker. */
function bakeIsUsable(): Promise<boolean> {
  usable ??= (async () => {
    try {
      const meta = JSON.parse(await readFile(resolve(BUILD_DATA_DIR, 'meta.json'), 'utf8')) as BakeMeta;
      const api = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8000';
      const age = Date.now() - Date.parse(meta.generated_at);
      if (meta.api !== api) {
        console.warn(`[build] baked bill data is from ${meta.api}, this build uses ${api}; fetching live`);
        return false;
      }
      if (!(age >= 0 && age <= MAX_AGE_MS)) {
        console.warn(`[build] baked bill data is from ${meta.generated_at}, too old; fetching live`);
        return false;
      }
      return true;
    } catch {
      return false;
    }
  })();
  return usable;
}

async function readBaked(id: number): Promise<BakedBill | null> {
  if (!(await bakeIsUsable())) return null;
  try {
    return JSON.parse(await readFile(resolve(BUILD_DATA_DIR, 'bills', `${id}.json`), 'utf8')) as BakedBill;
  } catch {
    return null; // not baked (listed in meta.failed): fall back to live
  }
}

const isNotFound = (err: unknown) => err instanceof Error && /^API error 404\b/.test(err.message);

async function withRetry<T>(what: string, fn: () => Promise<T>): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (isNotFound(err) || attempt >= LIVE_ATTEMPTS) throw err;
      console.warn(`[build] ${what} failed (attempt ${attempt}/${LIVE_ATTEMPTS}): ${(err as Error).message}`);
      await new Promise(r => setTimeout(r, 1000 * attempt));
    }
  }
}

/** The bill's detail. null ONLY when the API says the bill doesn't exist; any other failure throws. */
export async function loadBuildBill(id: number): Promise<BillDetail | null> {
  const baked = await readBaked(id);
  if (baked) return baked.detail;
  try {
    return await withRetry(`bill ${id}`, () => fetchBill(id));
  } catch (err) {
    if (isNotFound(err)) return null;
    throw new Error(`bill ${id}: detail unavailable after ${LIVE_ATTEMPTS} attempts; failing the build rather than publishing a 404`, { cause: err });
  }
}

/** The bill's full text record (its `text` is null when none is ingested). Throws on persistent failure. */
export async function loadBuildBillText(id: number): Promise<BillFullText> {
  const baked = await readBaked(id);
  if (baked) return baked.text;
  try {
    return await withRetry(`bill ${id} text`, () => fetchBillText(id));
  } catch (err) {
    throw new Error(`bill ${id}: text unavailable after ${LIVE_ATTEMPTS} attempts; failing the build rather than publishing the page without it`, { cause: err });
  }
}

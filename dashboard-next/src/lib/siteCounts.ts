import { REGION_COUNT_FALLBACK } from '@/lib/tiers';

/**
 * Headline counts as of the build, so the static HTML (what search engines and AI crawlers read)
 * carries real numbers instead of "0 measures" or a hand-set figure from weeks ago.
 *
 * scripts/build-snapshot.mjs bakes them into .build-data/site-counts.json; next.config.mjs inlines
 * that file as NEXT_PUBLIC_SITE_COUNTS. Each count uses the definition of the live counter it seeds
 * (see bakeSiteCounts), so the number in the HTML and the number after hydration agree unless the
 * corpus moved since the build.
 *
 * Live reads still win on the client: pages use these as the first-paint value and swap in the
 * fetched figure once it arrives. Without a fresh bake (local dev, a failed snapshot) each count
 * falls back to the hand-set value below.
 */
export interface SiteCounts {
  /** Tracked circular-economy measures: rows in the ce_relevant corpus, every region. */
  relevant: number;
  /** Distinct laws in force (amending acts excluded): the sum of /bills/laws-in-force. */
  lawsInForce: number;
  /** Regions with law in force: distinct regions in /bills/laws-in-force. */
  regions: number;
}

// Hand-set fallbacks, from the 2026-12-01 snapshot.
const FALLBACK: SiteCounts = {
  relevant: 2955,
  lawsInForce: 1064,
  regions: REGION_COUNT_FALLBACK,
};

function parseBaked(): Partial<SiteCounts> {
  try {
    const raw = JSON.parse(process.env.NEXT_PUBLIC_SITE_COUNTS ?? '{}') as Record<string, unknown>;
    const out: Partial<SiteCounts> = {};
    for (const key of Object.keys(FALLBACK) as (keyof SiteCounts)[]) {
      const v = raw[key];
      if (typeof v === 'number' && Number.isFinite(v) && v > 0) out[key] = v;
    }
    return out;
  } catch {
    return {};
  }
}

export const SITE_COUNTS: SiteCounts = { ...FALLBACK, ...parseBaked() };

/**
 * The region count's label, the same on every page that shows it (Methodology, About, FAQ): regions
 * are Bill.region values, so the United States and the EU count once each and the rest are countries.
 * The EU always has law in force, so the countries are one fewer than the regions.
 */
export function countriesAndEu(regions: number): string {
  return `${regions - 1} countries and the EU`;
}

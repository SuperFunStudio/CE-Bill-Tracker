/**
 * Jurisdiction tier of a law: regional bloc, national, state/province, or city. Same four meanings in
 * every region (docs/SUBNATIONAL_CITY_EXPANSION_PLAN.md). Mirrors tier_of() in app/geo/jurisdictions.py,
 * which the API's `tier` param uses, so a filtered count here matches the server's.
 *
 * Read from the shape of the row's code: the US keeps a two-letter state ("CA") and "<ST>-<CITY>" for a
 * city ("OR-PORTLAND"); elsewhere `state` is the country itself for national law, an ISO 3166-2 code
 * for a state or province ("CA-BC", "UK-SCT"), and "<state code>-<CITY>" for a city ("CA-BC-VANCOUVER").
 */
export type Tier = 'bloc' | 'national' | 'state' | 'city';
export type TierFilter = '' | Tier;

const BLOCS = new Set(['EU']);

export function tierOf(region: string | null | undefined, state: string | null | undefined): Tier {
  const r = (region ?? '').toUpperCase();
  if (BLOCS.has(r)) return 'bloc';
  const s = (state ?? '').toUpperCase();
  if (r === 'US') {
    if (!s || s === 'US') return 'national';
    return s.includes('-') ? 'city' : 'state';
  }
  if (!s.startsWith(`${r}-`)) return 'national';
  return s.split('-').length - 1 >= 2 ? 'city' : 'state';
}

/** Options for a tier control, '' = every tier (the default). */
export const TIER_OPTIONS: Array<[TierFilter, string]> = [
  ['', 'All levels'],
  ['bloc', 'Regional bloc'],
  ['national', 'National'],
  ['state', 'State / province'],
  ['city', 'City'],
];

export const isTier = (v: string | null | undefined): v is Tier =>
  v === 'bloc' || v === 'national' || v === 'state' || v === 'city';

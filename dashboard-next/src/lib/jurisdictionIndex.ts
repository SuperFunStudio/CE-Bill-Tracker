/**
 * Build-time facts for a jurisdiction page: its laws in force and pending bills, read from the corpus
 * snapshot (lib/buildCorpus). The profile itself renders client-side, so a crawler or an AI tool that
 * reads the HTML without running scripts saw only a title (founder, 2026-12-12). These facts are
 * rendered into the static HTML by components/jurisdictions/JurisdictionIndex.
 *
 * Server-only: imports buildCorpus (node:fs). Mirrors the profile's own matching
 * (components/jurisdictions/JurisdictionProfile, matchFor) so the two always describe the same laws.
 */
import { loadBuildCorpus } from '@/lib/buildCorpus';
import type { BillSummary } from '@/lib/types';

const IN_FORCE = new Set(['enacted', 'active']);
const ENDED = new Set(['failed', 'vetoed', 'repealed', 'dead', 'tabled', 'withdrawn', 'expired', 'dormant']);
const TAKE_BACK = new Set(['epr', 'deposit_return']);

/** Product types in plain words, from the corpus's material tags. */
const PRODUCT_TYPE: Record<string, string> = {
  plastic_packaging: 'packaging', paper_packaging: 'packaging', glass: 'packaging', metals: 'packaging',
  beverage_containers: 'beverage containers', electronics: 'electronics', lighting: 'electronics',
  batteries: 'batteries', textiles: 'textiles and footwear', furniture: 'furniture and mattresses',
  mattresses: 'furniture and mattresses', carpet: 'carpet', tires: 'tires', vehicles: 'vehicles',
  used_oil: 'used oil', construction: 'construction materials', paint: 'paint',
  hazardous_materials: 'hazardous products', mercury: 'mercury products', pesticides: 'pesticides',
  pharmaceuticals: 'pharmaceuticals', medical_sharps: 'medical sharps', solar_panels: 'solar panels',
  organics: 'organic waste',
};

let corpus: Promise<BillSummary[]> | null = null;
const loadCorpus = () => (corpus ??= loadBuildCorpus().catch(() => [] as BillSummary[]));

const instruments = (b: BillSummary) =>
  b.instrument_types?.length ? b.instrument_types : b.instrument_type ? [b.instrument_type] : [];
const mainInstrument = (b: BillSummary) => instruments(b).find(i => i !== 'other') ?? 'other';
const dateOf = (b: BillSummary) => b.status_date ?? b.last_action_date ?? b.effective_date ?? '';

export interface JurisdictionFacts {
  inForce: BillSummary[];
  pending: BillSummary[];
  /** Laws in force that set up producer responsibility (EPR or a deposit). */
  producer: number;
  /** Main requirement of each law in force, most common first. */
  requirements: { key: string; n: number }[];
  /** Product types the laws in force cover, most common first. */
  products: { label: string; n: number }[];
}

export async function jurisdictionFacts(region: string, code: string): Promise<JurisdictionFacts> {
  const r = region.toUpperCase();
  const c = code.toUpperCase();
  const match = (b: BillSummary) =>
    r === 'US' ? b.region === 'US' && b.state === c
      : r === 'EU' && c === 'EU' ? b.region === 'EU'
        : b.region === r;
  const mine = (await loadCorpus()).filter(match);
  const newest = (a: BillSummary, b: BillSummary) => dateOf(b).localeCompare(dateOf(a));
  const inForce = mine.filter(b => IN_FORCE.has(b.status ?? '')).sort(newest);
  const pending = mine.filter(b => !IN_FORCE.has(b.status ?? '') && !ENDED.has(b.status ?? '')).sort(newest);

  const req = new Map<string, number>();
  for (const b of inForce) req.set(mainInstrument(b), (req.get(mainInstrument(b)) ?? 0) + 1);
  const prod = new Map<string, number>();
  for (const b of inForce) {
    for (const label of new Set((b.material_categories ?? []).map(m => PRODUCT_TYPE[m]).filter(Boolean))) {
      prod.set(label, (prod.get(label) ?? 0) + 1);
    }
  }
  return {
    inForce,
    pending,
    producer: inForce.filter(b => instruments(b).some(i => TAKE_BACK.has(i))).length,
    requirements: [...req].map(([key, n]) => ({ key, n })).filter(x => x.key !== 'other').sort((a, b) => b.n - a.n),
    products: [...prod].map(([label, n]) => ({ label, n })).sort((a, b) => b.n - a.n),
  };
}

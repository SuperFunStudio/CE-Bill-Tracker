// Producer fee bills: what a business pays, line by line, to place a product on a market. Client for
// GET /compliance/producer-charges/{receipt,coverage} (app/api/producer_charges.py, open).
//
// A bill groups the lines into what the business pays (costs), what it owes only on a missed target or
// a breach (contingent), what it collects from customers and passes on (pass_through), what isn't in
// force yet (upcoming), and what another party in the chain pays (paid_by_others). Each line says where
// its figure came from, and the UI must show that: a rate read from law text is not a verified tariff.
import type { Scope } from './scope';
import type { Role, Stream } from './producerProfile';
import { EU_MEMBERS } from './jurisdictions';

const API = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8000';

export type ChargeLineType =
  | 'pro_fee' | 'government_epr_fee' | 'product_tax' | 'registration_admin' | 'municipal_tax'
  | 'shortfall_levy' | 'collected_charge' | 'deposit' | 'penalty' | 'other_party_cost';

export interface ChargeLine {
  label: string;
  line_type: ChargeLineType;
  payer: string;
  payee_name: string | null;
  basis: string;
  amount: number | null;
  amount_min: number | null;
  amount_max: number | null;
  currency: string | null;
  conditions: string | null;
  product_scope: string | null;
  status: string;
  confidence: 'verified' | 'web_checked' | 'extracted' | 'unverified';
  origin: 'law_extraction' | 'pro_tariff' | 'authority_schedule' | 'curated_reference' | 'deep_dive' | 'encoded_schedule';
  source_label: string | null;
  source_url: string | null;
  bill_id: number | null;
  effective_from: string | null;
  effective_to: string | null;
  program_year: number | null;
  /** Set on a city's line: the city code within the market ("FREIBURG"). */
  where?: string;
}

export type ReceiptSection = 'costs' | 'contingent' | 'pass_through' | 'upcoming' | 'paid_by_others' | 'other_parties';

export interface Receipt {
  market: string;
  category: string;
  as_of: string;
  sections: Record<ReceiptSection, ChargeLine[]>;
  superseded_by_tariffs: number;
}

export interface ChargeCoverage {
  markets: number;
  verified_markets: number;
  by_category: Record<string, string[]>;
  verified: string[];
}

/** First-paint fallback for the home page's count: markets with a current, priced business line on
 *  prod's producer_charge table, 2026-12-03 load (38; 13 of them backed by verified tariffs). */
export const FEE_MARKETS_FALLBACK = 38;

export async function fetchReceipt(market: string, category: string, payers: string[] | null): Promise<Receipt> {
  const url = new URL(`${API}/compliance/producer-charges/receipt`);
  url.searchParams.set('market', market);
  url.searchParams.set('category', category);
  if (payers?.length) url.searchParams.set('payers', payers.join(','));
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`API error ${res.status}: producer-charges/receipt`);
  return (await res.json()) as Receipt;
}

export async function fetchChargeCoverage(): Promise<ChargeCoverage> {
  const res = await fetch(`${API}/compliance/producer-charges/coverage`);
  if (!res.ok) throw new Error(`API error ${res.status}: producer-charges/coverage`);
  return (await res.json()) as ChargeCoverage;
}

// ── From the reader's answers to the bills to fetch ────────────────────────────────────────────────

/** The fee category each product stream is billed under. */
const STREAM_CATEGORY: Record<Stream, string> = {
  food_service_packaging: 'packaging',
  consumer_packaging: 'packaging',
  beverage_containers: 'packaging',
  electronics: 'electronics',
  batteries: 'batteries',
  solar: 'solar',
  textiles_footwear: 'textiles',
  furniture_mattresses: 'furniture',
  vehicles_tyres: 'vehicles',
  construction: 'construction',
  chemicals: 'chemicals',
  pharma_medical: 'pharma',
};

export const CATEGORY_LABEL: Record<string, string> = {
  packaging: 'Packaging', textiles: 'Textiles & footwear', electronics: 'Electronics', batteries: 'Batteries',
  vehicles: 'Vehicles & tyres', furniture: 'Furniture & mattresses', chemicals: 'Paint & chemicals',
  pharma: 'Pharma & medical', solar: 'Solar panels', construction: 'Construction', other: 'Other',
};

/** The payer roles a business plays, from its answers. Null means "show every business line". A
 *  franchising brand is both the producer and the franchisor; its outlets' city taxes are paid by the
 *  franchisees, so they land under "paid by another party". */
export function payerRoles(role: Role | null, franchised: boolean | null): string[] | null {
  switch (role) {
    case 'brand': return franchised ? ['producer', 'franchisor'] : ['producer', 'retailer_or_outlet'];
    case 'retailer': return franchised ? ['producer', 'franchisor'] : ['producer', 'retailer_or_outlet'];
    case 'importer': return ['importer', 'producer'];
    case 'manufacturer': return ['producer'];
    default: return null;
  }
}

/** The (market, category) pairs to bill, in the reader's order. Markets are countries, US states and
 *  EU countries; the EU itself and an unnarrowed US are left out (they have no single bill). */
export function billPairs(scope: Scope, max = 8): { market: string; category: string }[] {
  const cats = [...new Set(scope.streams.map(s => STREAM_CATEGORY[s]).filter(Boolean))];
  const categories = cats.length ? cats : ['packaging'];
  const markets = [
    ...scope.states.map(s => `US-${s}`),
    ...scope.regions.filter(r => r !== 'US' && r !== 'EU'),
  ];
  const pairs: { market: string; category: string }[] = [];
  for (const m of markets) for (const c of categories) pairs.push({ market: m, category: c });
  return pairs.slice(0, max);
}

export const isEuMember = (code: string) => code in EU_MEMBERS;

export const isPriced = (line: ChargeLine) =>
  line.amount != null || line.amount_min != null || line.amount_max != null;

/** Where a line's figure came from, as a reader would say it. An unpriced line has no figure to
 *  vouch for, so it says what is known instead. */
export function sourceTag(line: ChargeLine): string {
  if (!isPriced(line)) return line.origin === 'law_extraction' ? 'Named in law; rate not stated' : 'Confirmed fee; rate not published';
  if (line.origin === 'law_extraction') return 'Stated in law';
  if (line.origin === 'encoded_schedule') return line.status === 'illustrative' ? 'Illustrative schedule' : 'Published schedule';
  if (line.confidence === 'verified') return 'Verified tariff';
  if (line.confidence === 'web_checked') return 'Secondary source';
  return 'Unverified';
}

/** "€0.177/kg", "up to €200,000", "PLN 0.20 per item". */
export function formatCharge(line: ChargeLine): string {
  const cur = line.currency ?? '';
  const sym: Record<string, string> = { EUR: '€', GBP: '£', USD: '$', JPY: '¥', INR: '₹' };
  // Tariffs are published to three or four decimals (Citeo €2.1001/kg, the EWKFonds €3.801/kg); keep
  // them. Large amounts (fines, flat fees) read better as whole currency.
  const money = (v: number) => {
    const big = Math.abs(v) >= 100;
    const s = v.toLocaleString('en-US', { minimumFractionDigits: big ? 0 : 2, maximumFractionDigits: big ? 2 : 4 });
    return sym[cur] ? `${v < 0 ? '−' : ''}${sym[cur]}${s.replace('-', '')}` : `${cur} ${s}`.trim();
  };
  const unit: Record<string, string> = {
    per_kg: '/kg', per_tonne: '/t', per_unit: ' per item', per_order: ' per order', flat_annual: ' a year',
    percent_revenue: '% of revenue', percent_value: '% of value',
  };
  const u = unit[line.basis] ?? '';
  if (line.basis === 'percent_revenue' || line.basis === 'percent_value') {
    return line.amount != null ? `${line.amount}${u}` : 'Rate not stated';
  }
  if (line.amount != null) return `${money(line.amount)}${u}`;
  if (line.amount_min != null && line.amount_max != null) return `${money(line.amount_min)}–${money(line.amount_max)}${u}`;
  if (line.amount_max != null) return `up to ${money(line.amount_max)}`;
  return '—';
}

/** The order a short bill lists lines in: rates per kg, tonne, item or order first (they're what scales
 *  with volume), then flat fees, then lines with no published rate. Stable otherwise. */
export function compactOrder(lines: ChargeLine[]): ChargeLine[] {
  const rank = (l: ChargeLine) =>
    !isPriced(l) ? 2 : ['per_kg', 'per_tonne', 'per_unit', 'per_order'].includes(l.basis) ? 0 : 1;
  return lines.map((l, i) => ({ l, i })).sort((a, b) => rank(a.l) - rank(b.l) || a.i - b.i).map(x => x.l);
}

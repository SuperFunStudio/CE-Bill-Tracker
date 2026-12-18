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
  /** Which item rates this line prices (rigid_pet, sup_cup, textile_kg...); null for flat fees and law text. */
  fee_class?: string | null;
}

export type ProgramStage =
  | 'none' | 'proposed' | 'enacted' | 'pro_approved' | 'plan_approved' | 'fees_published' | 'fees_in_force';

/** Where a market's fee program stands, in one dated sentence (fee_program, migration 058). */
export interface FeeProgram {
  jurisdiction: string;
  stage: ProgramStage;
  summary: string;
  next_step: string | null;
  next_date: string | null;
  pro_name: string | null;
  bill_id: number | null;
  source_label: string | null;
  source_url: string | null;
  checked_on: string;
  confidence: 'verified' | 'web_checked' | 'unverified';
  /** Past its re-check window: show the date as possibly out of date. */
  stale: boolean;
}

export interface LawContext {
  enacted: number;
  /** Bills on this category in this market with an action in the past year. */
  pending: number;
  pending_bills: { id: number; bill_number: string | null; title: string | null; status: string; last_action: string | null }[];
}

export type ReceiptSection = 'costs' | 'contingent' | 'pass_through' | 'upcoming' | 'paid_by_others' | 'other_parties';

export interface Receipt {
  market: string;
  category: string;
  as_of: string;
  sections: Record<ReceiptSection, ChargeLine[]>;
  superseded_by_tariffs: number;
  program: FeeProgram | null;
  /** The EU-wide frame, for member states. */
  frame: FeeProgram | null;
  laws: LawContext;
}

export interface ProgramMarket { market: string; program: FeeProgram | null; priced_lines: number }

export interface ChargeCoverage {
  markets: number;
  verified_markets: number;
  by_category: Record<string, string[]>;
  verified: string[];
}

/** First-paint fallback for the home page's count: markets with a current, priced business line on
 *  prod's producer_charge table, 2026-12-03 research-pass load (52; 31 backed by tariffs or schedules). */
export const FEE_MARKETS_FALLBACK = 52;

export async function fetchReceipt(market: string, category: string, payers: string[] | null): Promise<Receipt> {
  const url = new URL(`${API}/compliance/producer-charges/receipt`);
  url.searchParams.set('market', market);
  url.searchParams.set('category', category);
  if (payers?.length) url.searchParams.set('payers', payers.join(','));
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`API error ${res.status}: producer-charges/receipt`);
  return (await res.json()) as Receipt;
}

/** Markets under a region (US states) with a fee program or a priced line in this category. */
export async function fetchProgramMarkets(region: string, category: string): Promise<ProgramMarket[]> {
  const res = await fetch(`${API}/compliance/producer-charges/markets?region=${region}&category=${category}`);
  if (!res.ok) throw new Error(`API error ${res.status}: producer-charges/markets`);
  return ((await res.json()) as { markets: ProgramMarket[] }).markets;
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

/** The bill material tags behind each fee category, for alert sign-ups. Mirrors CATEGORY_MATERIALS in
 *  app/synthesis/producer_charges.py. */
export const CATEGORY_MATERIALS: Record<string, string[]> = {
  packaging: ['plastic_packaging', 'paper_packaging', 'glass', 'metals'],
  textiles: ['textiles'],
  electronics: ['electronics', 'lighting'],
  batteries: ['batteries', 'nickel_cadmium'],
  solar: ['solar_panels'],
  furniture: ['furniture', 'mattresses', 'carpet'],
  vehicles: ['vehicles', 'tires', 'used_oil', 'auto_switches'],
  construction: ['construction'],
  chemicals: ['paint', 'hazardous_materials', 'mercury', 'pesticides'],
  pharma: ['pharmaceuticals', 'medical_sharps'],
};

export const CATEGORY_LABEL: Record<string, string> = {
  packaging: 'Packaging', textiles: 'Textiles and footwear', electronics: 'Electronics', batteries: 'Batteries',
  vehicles: 'Vehicles and tires', furniture: 'Furniture and mattresses', chemicals: 'Paint and chemicals',
  pharma: 'Pharma and medical', solar: 'Solar panels', construction: 'Construction', other: 'Other',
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
/** The fee categories the reader's products fall under (packaging when none is named). */
export function billCategories(scope: Scope): string[] {
  const cats = [...new Set(scope.streams.map(s => STREAM_CATEGORY[s]).filter(Boolean))];
  return cats.length ? cats : ['packaging'];
}

export function billPairs(scope: Scope, max = 8, categories = billCategories(scope)): { market: string; category: string }[] {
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
/** Rates by weight and each one's factor to a metric tonne. A law's own unit is kept ("$0.40 per
 *  pound", a US "ton" of 2,000 lb) and the per-tonne equivalent shown beside it (founder, 2026-12-12:
 *  per-pound rates had been filed as per tonne and shown about 2,200 times too low). */
export const TO_PER_TONNE: Record<string, number> = {
  per_kg: 1000, per_tonne: 1, per_lb: 2204.62262, per_short_ton: 1.10231131,
  per_ton: 1, // fee-amount rows: per_ton is a metric tonne
};

/** "≈ $882/t" for a rate stated per pound or per short ton; '' for any other basis. */
export function perTonneEquivalent(amount: number | null | undefined, basis: string | null | undefined, currency: string | null | undefined): string {
  if (!amount || !basis || (basis !== 'per_lb' && basis !== 'per_short_ton')) return '';
  const v = amount * TO_PER_TONNE[basis];
  const sym: Record<string, string> = { USD: '$', EUR: '€', GBP: '£', CAD: 'C$' };
  const s = v.toLocaleString('en-US', { maximumFractionDigits: v >= 100 ? 0 : 2 });
  return `≈ ${sym[currency ?? ''] ?? `${currency ?? ''} `}${s}/t`;
}

export function formatCharge(line: ChargeLine): string {
  const cur = line.currency ?? '';
  const sym: Record<string, string> = { EUR: '€', GBP: '£', USD: '$', JPY: '¥', INR: '₹', CLF: 'UF ' };
  // Tariffs are published to three or four decimals (Citeo €2.1001/kg, the EWKFonds €3.801/kg); keep
  // them. Large amounts (fines, flat fees) read better as whole currency.
  const money = (v: number) => {
    const big = Math.abs(v) >= 100;
    const s = v.toLocaleString('en-US', { minimumFractionDigits: big ? 0 : 2, maximumFractionDigits: big ? 2 : 4 });
    return sym[cur] ? `${v < 0 ? '−' : ''}${sym[cur]}${s.replace('-', '')}` : `${cur} ${s}`.trim();
  };
  const unit: Record<string, string> = {
    per_kg: '/kg', per_tonne: '/t', per_lb: '/lb', per_short_ton: ' per short ton', per_unit: ' per item', per_order: ' per order', flat_annual: ' a year',
    percent_revenue: '% of revenue', percent_value: '% of value',
  };
  const u = unit[line.basis] ?? '';
  if (line.basis === 'percent_revenue' || line.basis === 'percent_value') {
    return line.amount != null ? `${line.amount}${u}` : 'Rate not stated';
  }
  const eq = (v: number | null | undefined) => { const e = perTonneEquivalent(v, line.basis, cur); return e ? ` (${e})` : ''; };
  if (line.amount != null) return `${money(line.amount)}${u}${eq(line.amount)}`;
  if (line.amount_min != null && line.amount_max != null) return `${money(line.amount_min)}–${money(line.amount_max)}${u}`;
  if (line.amount_max != null) return `up to ${money(line.amount_max)}`;
  return '—';
}

/** The order a short bill lists lines in: rates per kg, tonne, item or order first (they're what scales
 *  with volume), then flat fees, then lines with no published rate. Stable otherwise. */
export function compactOrder(lines: ChargeLine[]): ChargeLine[] {
  const rank = (l: ChargeLine) =>
    !isPriced(l) ? 2 : ['per_kg', 'per_tonne', 'per_lb', 'per_short_ton', 'per_unit', 'per_order'].includes(l.basis) ? 0 : 1;
  return lines.map((l, i) => ({ l, i })).sort((a, b) => rank(a.l) - rank(b.l) || a.i - b.i).map(x => x.l);
}

// ── A rough yearly estimate for one item ───────────────────────────────────────────────────────────

/** A typical item: what it's made of and roughly what it weighs. Weights are typical figures for the
 *  format, to be replaced with the reader's own; a SKU analysis uses their actual specs. */
export interface EstimateItem {
  id: string;
  label: string;
  grams: number;
  /** The material rate that applies, by fee class. */
  material: string;
  /** The item rate that applies too (single-use cup, T-shirt...), if any. */
  item?: string;
}

export const ESTIMATE_ITEMS: Record<string, EstimateItem[]> = {
  packaging: [
    { id: 'paper_cup', label: 'Paper cup, 12 oz', grams: 12, material: 'paper_board', item: 'sup_cup' },
    { id: 'plastic_container', label: 'Plastic takeout container', grams: 25, material: 'rigid_pe_pp', item: 'sup_food_container' },
    { id: 'paper_box', label: 'Paperboard food box', grams: 30, material: 'paper_board', item: 'sup_food_container' },
    { id: 'pet_bottle', label: 'PET bottle, 500 ml', grams: 20, material: 'rigid_pet', item: 'sup_bev_container' },
    { id: 'can', label: 'Aluminum can', grams: 13, material: 'aluminium', item: 'sup_bev_container' },
    { id: 'carton', label: 'Beverage carton, 1 liter', grams: 28, material: 'carton' },
    { id: 'glass_jar', label: 'Glass jar', grams: 200, material: 'glass' },
    { id: 'film', label: 'Plastic film wrap or mailer', grams: 5, material: 'flexible_plastic' },
    { id: 'plastic_bag', label: 'Plastic carrier bag', grams: 8, material: 'flexible_plastic', item: 'sup_bag' },
    { id: 'paper_bag', label: 'Paper carrier bag', grams: 50, material: 'paper_board', item: 'sup_bag' },
    { id: 'cutlery', label: 'Plastic cutlery set', grams: 10, material: 'rigid_ps', item: 'sup_cutlery' },
    { id: 'box', label: 'Corrugated shipping box', grams: 300, material: 'paper_board' },
    // Anything else: priced by weight and material alone, the way most packaging EPR fees work.
    { id: 'mat_paper_board', label: 'Other: paper or cardboard', grams: 50, material: 'paper_board' },
    { id: 'mat_rigid_pet', label: 'Other: PET plastic', grams: 30, material: 'rigid_pet' },
    { id: 'mat_rigid_pe_pp', label: 'Other: HDPE or PP plastic', grams: 30, material: 'rigid_pe_pp' },
    { id: 'mat_rigid_ps', label: 'Other: polystyrene', grams: 10, material: 'rigid_ps' },
    { id: 'mat_rigid_other_plastic', label: 'Other: other rigid plastic', grams: 30, material: 'rigid_other_plastic' },
    { id: 'mat_flexible_plastic', label: 'Other: flexible plastic', grams: 10, material: 'flexible_plastic' },
    { id: 'mat_glass', label: 'Other: glass', grams: 200, material: 'glass' },
    { id: 'mat_aluminium', label: 'Other: aluminum', grams: 15, material: 'aluminium' },
    { id: 'mat_steel', label: 'Other: steel', grams: 50, material: 'steel' },
    { id: 'mat_wood', label: 'Other: wood', grams: 200, material: 'wood' },
    { id: 'mat_compostable', label: 'Other: compostable', grams: 20, material: 'compostable' },
    { id: 'mat_composite', label: 'Other: mixed-material composite', grams: 30, material: 'composite' },
  ],
  textiles: [
    { id: 'tshirt', label: 'T-shirt', grams: 200, material: 'textile_kg', item: 'textile_tshirt' },
    { id: 'shirt', label: 'Shirt or blouse', grams: 250, material: 'textile_kg', item: 'textile_shirt' },
    { id: 'sweater', label: 'Sweater', grams: 450, material: 'textile_kg', item: 'textile_sweater' },
    { id: 'jeans', label: 'Jeans', grams: 600, material: 'textile_kg', item: 'textile_jeans' },
    { id: 'trousers', label: 'Trousers (not jeans)', grams: 450, material: 'textile_kg', item: 'textile_trousers' },
    { id: 'coat', label: 'Coat or jacket', grams: 1200, material: 'textile_kg', item: 'textile_coat' },
    { id: 'trainers', label: 'Pair of trainers', grams: 800, material: 'textile_kg', item: 'textile_footwear' },
  ],
};

/** A program's single rate for a whole material family stands in when it has no rate for the exact form. */
const FALLBACK: Record<string, string[]> = {
  rigid_pet: ['plastic_any'], rigid_pe_pp: ['plastic_any'], rigid_ps: ['plastic_any'],
  rigid_other_plastic: ['plastic_any'], flexible_plastic: ['plastic_any'],
  aluminium: ['metal_any'], steel: ['metal_any'], carton: ['composite', 'paper_board'],
  textile_tshirt: ['textile_item'], textile_shirt: ['textile_item'], textile_sweater: ['textile_item'],
  textile_jeans: ['textile_trousers', 'textile_item'], textile_trousers: ['textile_item'],
  textile_coat: ['textile_item'], textile_footwear: ['textile_item'],
};

export interface BillEstimate {
  low: number;
  high: number;
  currency: string;
  /** Lines that went into it. */
  used: number;
  /** A program has a rate for this material but none matched the item's form exactly (fallback used). */
  approximate: boolean;
  /** Cities whose packaging taxes apply on top, only to sales in those cities (not estimated). */
  cities: string[];
  /** Only flat fees went in: no per-kg or per-item rate applied to the item. */
  flatOnly: boolean;
}

/** A year of fees for `units` of one item in one market, from the bill's current cost lines. Programs
 *  (a payee and line type) with several matching rates (Oregon prices HDPE bottles and tubs apart) give
 *  a range. Only tariffs and coded schedules count; rates read from law text aren't used. Null when no
 *  rate applies. */
export function estimateBill(receipt: Receipt, it: EstimateItem, units: number, grams: number): BillEstimate | null {
  return estimateBasket(receipt, [{ item: it, units, grams }]).total;
}

/** One line of a basket: an item, how many a year and what each weighs. */
export interface BasketLine { item: EstimateItem; units: number; grams: number }

/** A line's share of a basket estimate: only its own per-kg and per-item fees. */
export interface LineEstimate { low: number; high: number; currency: string; approximate: boolean }

/** A year of fees for several items in one market. Each line's per-kg and per-item fees add up; the
 *  program's flat annual fees and minimum fee are counted once for the whole basket, not once per item.
 *  `lines[i]` is line i's own share (null when no rate applies to it); `total` adds the flat fees and
 *  the minimum on top, so the shares plus the flat part sum to the total. */
export function estimateBasket(receipt: Receipt, basket: BasketLine[]): { total: BillEstimate | null; lines: (LineEstimate | null)[] } {
  let currency = '';
  let floor = 0;
  let flat = 0;
  let flatUsed = 0;
  const cities = new Set<string>();
  for (const l of receipt.sections.costs) {
    if (l.origin === 'law_extraction' || l.amount == null) continue;
    if (l.where) { cities.add(l.where); continue; }
    if (l.basis !== 'flat_annual') continue;
    if (/minimum/i.test(l.label)) floor = Math.max(floor, l.amount);
    else flat += l.amount;
    currency ||= l.currency ?? '';
    flatUsed++;
  }
  const active = basket.filter(b => b.units > 0 && b.grams >= 0);
  const lines = basket.map(b => (b.units > 0 && b.grams >= 0 ? variableFees(receipt, b.item, b.units, b.grams) : null));
  if (!active.length) return { total: null, lines: lines.map(() => null) };
  let low = 0, high = 0, used = flatUsed, approximate = false, any = false;
  for (const v of lines) {
    if (!v) continue;
    any = true;
    currency ||= v.currency;
    low += v.low; high += v.high; used += v.used;
    approximate ||= v.approximate;
  }
  // A minimum fee alone says nothing about these items: no estimate rather than a misleading floor.
  if (!any && !flat) return { total: null, lines: lines.map(() => null) };
  low += flat; high += flat;
  return {
    total: {
      low: Math.max(low, floor), high: Math.max(high, floor), currency, used, approximate,
      cities: [...cities], flatOnly: !any,
    },
    lines: lines.map(v => (v ? { low: v.low, high: v.high, currency: v.currency || currency, approximate: v.approximate } : null)),
  };
}

/** One item's per-kg and per-item fees in one market (no flat fees, no minimum). */
function variableFees(receipt: Receipt, it: EstimateItem, units: number, grams: number):
  { low: number; high: number; currency: string; used: number; approximate: boolean } | null {
  const kg = (grams / 1000) * units;
  const groups = new Map<string, { exact: number[]; fallback: number[] }>();
  let currency = '';
  let used = 0;
  for (const l of receipt.sections.costs) {
    if (l.origin === 'law_extraction' || l.amount == null) continue;
    // A city's tax applies only to sales in that city: can't be spread over national volume.
    if (l.where || l.basis === 'flat_annual') continue;
    const c = l.fee_class;
    if (!c) continue;
    let value: number | null = null;
    let exact = true;
    const toTonne = l.basis === 'per_unit' ? undefined : TO_PER_TONNE[l.basis];
    const perMass = toTonne != null && l.basis !== 'per_ton' ? ((l.amount * toTonne) / 1000) * kg : null;
    // A stand-in rate competes with the exact rate in the same group (item or material), never adds to it:
    // Refashion's trousers rate stands in for jeans only where no jeans rate exists.
    const itemFallback = it.item != null && (FALLBACK[it.item] ?? []).includes(c);
    const isItem = it.item != null && (c === it.item || itemFallback
      || (l.line_type === 'municipal_tax' && c.startsWith('sup_') && it.item.startsWith('sup_')));
    if (isItem) {
      value = l.basis === 'per_unit' ? l.amount * units : perMass;
      exact = !itemFallback;
    } else if (c === it.material) {
      value = perMass;
    } else if ((FALLBACK[it.material] ?? []).includes(c)) {
      value = perMass;
      exact = false;
    }
    if (value == null) continue;
    currency ||= l.currency ?? '';
    const key = `${l.line_type}|${l.payee_name ?? ''}|${l.where ?? ''}|${isItem ? 'item' : 'material'}`;
    const g = groups.get(key) ?? { exact: [], fallback: [] };
    (exact ? g.exact : g.fallback).push(value);
    groups.set(key, g);
    used++;
  }
  if (!groups.size) return null;
  let low = 0, high = 0, approximate = false;
  for (const g of groups.values()) {
    const vals = g.exact.length ? g.exact : g.fallback;
    if (!g.exact.length) approximate = true;
    low += Math.min(...vals);
    high += Math.max(...vals);
  }
  return { low, high, currency, used, approximate };
}

/** "€1,240" or "€1,240–€1,610", whole currency units. */
export function formatRange(e: { low: number; high: number; currency: string }): string {
  const sym: Record<string, string> = { EUR: '€', GBP: '£', USD: '$', JPY: '¥', INR: '₹', CLF: 'UF ' };
  const m = (v: number) => {
    const s = Math.round(v).toLocaleString('en-US');
    return sym[e.currency] ? `${sym[e.currency]}${s}` : `${e.currency} ${s}`;
  };
  return Math.round(e.low) === Math.round(e.high) ? m(e.low) : `${m(e.low)}–${m(e.high)}`;
}

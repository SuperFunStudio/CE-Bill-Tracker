// The Producer Check vocabulary: what a business makes, how it is set up, and what it needs the answer
// for. Asked once (scope editor today, /producer-check and signup next) and stored on the Scope, so every
// surface can show a visitor only what bears on their own streams and markets.
//
// Closed vocabularies on purpose: the anonymous write (app/api/scope.py) accepts only these slugs, so the
// two lists must stay in step. Labels are the reader's words; slugs are the storage.
import type { AttributionSourcing } from './producerAttribution';

/**
 * Product streams, in business terms. A reader thinks "we sell takeout food", not "plastic_packaging +
 * paper_packaging", so the question is asked in streams and each stream expands to the material
 * categories the bill filters understand. Filtering still runs on `Scope.materials`; streams are how
 * those materials got chosen, kept so we can ask the next question in the reader's own terms.
 */
export const STREAMS = {
  food_service_packaging: {
    label: 'Food-service and takeout packaging',
    materials: ['plastic_packaging', 'paper_packaging'],
  },
  consumer_packaging: {
    label: 'Packaged consumer goods',
    materials: ['plastic_packaging', 'paper_packaging', 'glass', 'metals'],
  },
  beverage_containers: {
    label: 'Beverage containers',
    materials: ['plastic_packaging', 'glass', 'metals'],
  },
  electronics: {
    label: 'Electronics and electrical equipment',
    materials: ['electronics', 'batteries', 'lighting'],
  },
  batteries: {
    label: 'Batteries',
    materials: ['batteries', 'nickel_cadmium', 'critical_minerals'],
  },
  solar: {
    label: 'Solar panels',
    materials: ['solar_panels'],
  },
  textiles_footwear: {
    label: 'Clothing, textiles and footwear',
    materials: ['textiles'],
  },
  furniture_mattresses: {
    label: 'Furniture, mattresses and carpet',
    materials: ['furniture', 'mattresses', 'carpet'],
  },
  vehicles_tyres: {
    label: 'Vehicles and tires',
    materials: ['vehicles', 'tires', 'used_oil', 'auto_switches'],
  },
  construction: {
    label: 'Building and construction products',
    materials: ['construction', 'paint'],
  },
  chemicals: {
    label: 'Paint, chemicals and household hazardous products',
    materials: ['paint', 'hazardous_materials', 'mercury', 'pesticides'],
  },
  pharma_medical: {
    label: 'Pharmaceuticals and medical',
    materials: ['pharmaceuticals', 'medical_sharps'],
  },
} as const satisfies Record<string, { label: string; materials: readonly string[] }>;

export type Stream = keyof typeof STREAMS;
export const STREAM_KEYS = Object.keys(STREAMS) as Stream[];

/** Streams whose obligations turn on who sourced the packaging — where the sourcing question earns its place. */
export const PACKAGING_STREAMS: readonly Stream[] = [
  'food_service_packaging', 'consumer_packaging', 'beverage_containers',
];

/** What kind of business this is. Decides which follow-up questions are worth asking. */
export const ROLES = {
  brand: 'Brand owner',
  retailer: 'Retailer or marketplace',
  manufacturer: 'Contract manufacturer or packaging supplier',
  importer: 'Importer or distributor',
  recycler: 'Recycler or waste operator',
} as const;
export type Role = keyof typeof ROLES;

/** Only a brand or retailer can have franchisees in a way that moves the producer obligation. */
export const FRANCHISE_ROLES: readonly Role[] = ['brand', 'retailer'];

/** Same slugs the attribution resolver takes, so a saved answer feeds the Producer Check directly. */
export type Sourcing = AttributionSourcing;
export const SOURCING: Record<Sourcing, string> = {
  own_brand: 'It carries our brand',
  domestic_supplier: 'We buy it from suppliers in-country',
  self_import: 'We import it ourselves',
};

/**
 * What the answer is for. Either compliance or strategy gets the SKU analysis offer (strategy also sees
 * the dated "What's coming" brief); 'exploring' is a real answer, not a skip, and gets no hard sell.
 */
export const HORIZONS = {
  compliance: "Meeting this year's obligations",
  strategy: 'Planning for the next 2–5 years',
  exploring: 'Research or learning',
} as const;
export type Horizon = keyof typeof HORIZONS;

/** Every material category the given streams imply, deduped, in stream order. */
export function streamMaterials(streams: readonly string[]): string[] {
  const out: string[] = [];
  for (const s of streams) {
    for (const m of STREAMS[s as Stream]?.materials ?? []) if (!out.includes(m)) out.push(m);
  }
  return out;
}

export const streamLabel = (s: string): string => STREAMS[s as Stream]?.label ?? s.replace(/_/g, ' ');

// Guards for anything read back from storage (localStorage, account prefs), which may predate a field
// or come from an older client. An unrecognised value reads as "not answered", never as an error.
export const isStream = (v: unknown): v is Stream => typeof v === 'string' && v in STREAMS;
export const isRole = (v: unknown): v is Role => typeof v === 'string' && v in ROLES;
export const isSourcing = (v: unknown): v is Sourcing => typeof v === 'string' && v in SOURCING;
export const isHorizon = (v: unknown): v is Horizon => typeof v === 'string' && v in HORIZONS;

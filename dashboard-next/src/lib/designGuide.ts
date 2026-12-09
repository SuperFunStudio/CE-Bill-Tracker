// Client for the members' Design Guide (GET /design-guide/principles) and its admin review queue
// (/admin/design-signals). Backend: app/api/design.py, app/api/admin_design.py, filter logic in
// app/synthesis/design_filter.py.
import { regionLabel } from '@/components/insights/RegionFilter';
import { STATE_NAMES } from '@/lib/utils';

const API = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8000';
type GetToken = () => Promise<string | null>;

export class GuideAccessError extends Error {}

async function authed<T>(path: string, getToken: GetToken, init: RequestInit = {}): Promise<T> {
  const token = await getToken();
  if (!token) throw new GuideAccessError('Please sign in first.');
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...init.headers,
      Authorization: `Bearer ${token}`,
    },
  });
  if (res.status === 401 || res.status === 403) throw new GuideAccessError('A membership is required.');
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Request failed (${res.status})${detail ? `: ${detail}` : ''}`);
  }
  return res.json();
}

/** The Design Guide's card names, one per lever, shared by the teaser deck and the members' guide.
 *  Plain names for what each principle covers; the lever keys and the classified data are unchanged. */
export const LEVER_CARD_NAME: Record<string, string> = {
  reuse_refill: 'Reuse and refill',
  repairability_durability: 'Repairability and durability',
  source_reduction: 'Material reduction',
  design_for_recycling: 'Recyclability',
  recycled_content: 'Recycled content',
  compostability: 'Compostability',
  material_restriction: 'Restricted materials and formats',
  toxics_elimination: 'Restricted substances',
  labeling_marking: 'Labeling',
};

/** "US-CA" → "California"; "FR" → "France"; "EU" → "EU". */
export function jurisdictionLabel(code: string): string {
  if (code.startsWith('US-')) return STATE_NAMES[code.slice(3)] ?? code.slice(3);
  return regionLabel(code);
}

// ── Guide ───────────────────────────────────────────────────────────────────────────────────

export interface GuideSignal {
  id: number;
  bill_id: number;
  bill_number: string | null;
  bill_title: string | null;
  jurisdiction: string;
  law_status: string | null;
  obligation_type: string;
  action: string | null;
  excerpt: string | null;
  threshold_value: number | null;
  threshold_unit: string | null;
  materials: string[];
  forms: string[];
  scope: 'general' | 'material' | 'form';
  review_status: 'unreviewed' | 'approved' | 'corrected';
  confidence: number | null;
}

export interface GuideLever {
  lever: string;
  statement: string;
  laws: number;
  jurisdictions: string[];
  general: GuideSignal[];
  specific: GuideSignal[];
}

export interface Facet {
  key: string;
  label: string;
  count: number;
}

/** Law-level cost facts, auto-extracted from the law text (app/synthesis/design_costs.py). */
export interface CostLaw {
  bill_id: number;
  bill_number: string | null;
  bill_title: string | null;
  jurisdiction: string;
  penalty: { max_amount: number | null; currency: string | null; per: string | null; excerpt: string | null; reviewed?: boolean } | null;
  fees: {
    rates: { amount: number; currency: string | null; basis: string | null; material: string | null }[];
    more: number;
    amount_set_elsewhere: boolean;
    excerpt: string | null;
    reviewed?: boolean;
  } | null;
  eco_modulation: { criteria: string[]; excerpt: string | null; reviewed?: boolean } | null;
}

export interface GuideCosts {
  summary: {
    laws: number;
    with_penalty: number;
    with_penalty_amount: number;
    with_fees: number;
    with_eco_modulation: number;
    facts: number;
    reviewed: number;
  };
  markets: { jurisdiction: string; laws: CostLaw[] }[];
}

export interface GuideResponse {
  filters: { materials: string[]; forms: string[]; markets: string[]; law_status: string; reviewed_only: boolean };
  coverage: { signals: number; laws: number; jurisdictions: number; reviewed: number };
  facets: { materials: Facet[]; forms: Facet[]; jurisdictions: { code: string; count: number }[] };
  levers: GuideLever[];
  costs?: GuideCosts;
}

export interface GuideFilters {
  materials: string[];
  forms: string[];
  markets: string[];
  lawStatus: 'enacted' | 'all';
  reviewedOnly: boolean;
}

export function fetchGuide(getToken: GetToken, f: GuideFilters): Promise<GuideResponse> {
  const p = new URLSearchParams();
  if (f.materials.length) p.set('materials', f.materials.join(','));
  if (f.forms.length) p.set('forms', f.forms.join(','));
  if (f.markets.length) p.set('markets', f.markets.join(','));
  p.set('law_status', f.lawStatus);
  if (f.reviewedOnly) p.set('reviewed_only', 'true');
  return authed<GuideResponse>(`/design-guide/principles?${p}`, getToken);
}

// ── Admin review queue ──────────────────────────────────────────────────────────────────────

export type ReviewStatus = 'unreviewed' | 'approved' | 'corrected' | 'rejected';

export interface AdminDesignSignal {
  id: number;
  bill_id: number;
  bill_number: string | null;
  bill_title: string | null;
  jurisdiction: string;
  law_status: string | null;
  lever: string;
  obligation_type: string;
  design_action: string | null;
  corrected_action: string | null;
  source_excerpt: string;
  threshold_value: number | null;
  threshold_unit: string | null;
  confidence: number | null;
  domain: 'packaging' | 'product' | 'both' | null;
  materials: string[];
  forms: string[];
  scope: string | null;
  review_status: ReviewStatus;
  reviewed_by: string | null;
  reviewed_at: string | null;
  review_note: string | null;
}

export interface AdminDesignPage {
  total: number;
  counts: Record<ReviewStatus, number>;
  vocab: { materials: Record<string, string>; forms: Record<string, string>; domains: string[] };
  items: AdminDesignSignal[];
}

export interface AdminDesignQuery {
  lever?: string;
  jurisdiction?: string;
  review_status?: string;
  domain?: string;
  law_status?: string;
  q?: string;
  limit?: number;
  offset?: number;
}

export function fetchDesignSignals(getToken: GetToken, opts: AdminDesignQuery): Promise<AdminDesignPage> {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(opts)) if (v !== undefined && v !== '') p.set(k, String(v));
  return authed<AdminDesignPage>(`/admin/design-signals?${p}`, getToken);
}

export interface DesignSignalPatch {
  review_status?: ReviewStatus;
  lever?: string;
  corrected_action?: string | null;
  review_note?: string | null;
  domain?: 'packaging' | 'product' | 'both';
  materials?: string[];
  forms?: string[];
}

export const patchDesignSignal = (getToken: GetToken, id: number, patch: DesignSignalPatch) =>
  authed<AdminDesignSignal>(`/admin/design-signals/${id}`, getToken, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  });

export const bulkReviewDesignSignals = (
  getToken: GetToken,
  ids: number[],
  review_status: 'approved' | 'rejected' | 'unreviewed',
) =>
  authed<{ updated: number }>(`/admin/design-signals/bulk-review`, getToken, {
    method: 'POST',
    body: JSON.stringify({ ids, review_status }),
  });

// ── Admin cost review (/admin/law-costs, app/api/admin_costs.py) ────────────────────────────

export type CostField = 'penalty' | 'fees' | 'eco_modulation';
export type PenaltyFact = NonNullable<CostLaw['penalty']>;
export type FeesFact = NonNullable<CostLaw['fees']>;
export type EcoFact = NonNullable<CostLaw['eco_modulation']>;
export type CostState = 'unreviewed' | 'stale' | 'approved' | 'corrected' | 'rejected';

export interface CostReview {
  review_status: 'approved' | 'corrected' | 'rejected';
  corrected: Record<string, unknown> | null;
  review_note: string | null;
  reviewed_by: string | null;
  reviewed_at: string | null;
}

export interface CostFact {
  extracted: (Partial<PenaltyFact> & Partial<FeesFact> & Partial<EcoFact>) | null;
  review: CostReview | null;
  state: CostState;
}

export interface CostQueueItem {
  bill_id: number;
  bill_number: string | null;
  bill_title: string | null;
  jurisdiction: string;
  facts: Record<CostField, CostFact>;
}

export interface CostQueuePage {
  total: number;
  counts: Record<CostState, number>;
  vocab: { fields: CostField[]; penalty_per: string[]; fee_bases: string[] };
  items: CostQueueItem[];
}

export interface CostQueueQuery {
  state?: string;
  field?: string;
  jurisdiction?: string;
  q?: string;
  limit?: number;
  offset?: number;
}

export function fetchCostQueue(getToken: GetToken, opts: CostQueueQuery): Promise<CostQueuePage> {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(opts)) if (v !== undefined) p.set(k, String(v));
  return authed<CostQueuePage>(`/admin/law-costs?${p}`, getToken);
}

export const reviewCostFact = (
  getToken: GetToken,
  billId: number,
  field: CostField,
  body: { review_status: 'approved' | 'corrected' | 'rejected' | 'unreviewed'; corrected?: unknown; review_note?: string | null },
) =>
  authed<CostFact & { bill_id: number; field: CostField }>(`/admin/law-costs/${billId}/${field}`, getToken, {
    method: 'PATCH',
    body: JSON.stringify(body),
  });

export const bulkReviewCostFacts = (
  getToken: GetToken,
  items: { bill_id: number; field: CostField }[],
  review_status: 'approved' | 'rejected' | 'unreviewed',
) =>
  authed<{ updated: number }>(`/admin/law-costs/bulk-review`, getToken, {
    method: 'POST',
    body: JSON.stringify({ items, review_status }),
  });

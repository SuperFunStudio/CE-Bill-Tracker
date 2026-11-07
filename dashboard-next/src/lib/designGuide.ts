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

export interface GuideResponse {
  filters: { materials: string[]; forms: string[]; markets: string[]; law_status: string; reviewed_only: boolean };
  coverage: { signals: number; laws: number; jurisdictions: number; reviewed: number };
  facets: { materials: Facet[]; forms: Facet[]; jurisdictions: { code: string; count: number }[] };
  levers: GuideLever[];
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

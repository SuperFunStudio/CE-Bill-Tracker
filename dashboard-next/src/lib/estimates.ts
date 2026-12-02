// Exposure Estimates — private client pages (/estimate/?t=<token>) with open, forward and share
// tracking. API: app/api/estimates.py (migration 056). DESIGN.md §6.6 (table) and §8.5 (page).

const API = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8000';
type GetToken = () => Promise<string | null>;

export interface EstimateRow {
  sku: string;
  material?: string | null;
  region: string;
  fee_basis?: string | null;
  /** USD per unit; a range when fee_high is set. */
  fee_low: number;
  fee_high?: number | null;
  units_per_year?: number | null;
  source_url?: string | null;
  source_label?: string | null;
  basis_date?: string | null;
}

export interface Estimate {
  company_name: string;
  regions: string[];
  summary: string | null;
  method_note: string | null;
  as_of: string;
  rows: EstimateRow[];
}

export type EstimateEvent = 'open' | 'print' | 'share';

export interface EstimateStats {
  opens: number;
  viewers: number;
  forwards: number;
  shares: number;
  share_opens: number;
  prints: number;
  first_open_at: string | null;
  last_open_at: string | null;
}

export interface AdminEstimate {
  id: string;
  url: string;
  company_name: string;
  recipient_label: string | null;
  regions: string[];
  as_of: string;
  status: 'active' | 'revoked';
  created_at: string;
  row_count: number;
  stats: EstimateStats;
}

export interface EstimateTimelineItem {
  at: string;
  event: EstimateEvent;
  viewer: string;
  via: string | null;
  referrer_host: string | null;
}

export interface AdminEstimateDetail extends AdminEstimate {
  summary: string | null;
  method_note: string | null;
  rows: EstimateRow[];
  timeline: EstimateTimelineItem[];
}

export interface EstimateInput {
  company_name: string;
  regions: string[];
  summary: string | null;
  method_note: string | null;
  as_of: string;
  recipient_label: string | null;
  rows: EstimateRow[];
}

// ---- Public ----------------------------------------------------------------------------------------

export async function fetchEstimate(token: string): Promise<Estimate | null> {
  const res = await fetch(`${API}/estimates/${encodeURIComponent(token)}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Estimate unavailable (${res.status})`);
  return res.json();
}

const VISITOR_KEY = 'ac_vid';

/** A random id this browser keeps, so the admin can tell viewers apart. Nothing else identifies them. */
export function visitorId(): string {
  try {
    let v = localStorage.getItem(VISITOR_KEY);
    if (!v || !/^[A-Za-z0-9_-]{8,64}$/.test(v)) {
      v = (crypto.randomUUID?.() ?? `${Date.now()}${Math.random()}`).replace(/[^A-Za-z0-9]/g, '').slice(0, 32);
      localStorage.setItem(VISITOR_KEY, v);
    }
    return v;
  } catch {
    return 'nostorage00';
  }
}

/** Our own devices (AnalyticsSignals sets the flag) never count as opens, or the founder previewing an
 *  estimate would become its "recipient". */
export function isInternalViewer(): boolean {
  try {
    return localStorage.getItem('ac_internal_traffic') === '1';
  } catch {
    return false;
  }
}

export function recordEstimateEvent(token: string, event: EstimateEvent, via: string | null): void {
  const body = JSON.stringify({ event, visitor_id: visitorId(), via, referrer: document.referrer || null });
  // keepalive so a print or a quick close still lands.
  fetch(`${API}/estimates/${encodeURIComponent(token)}/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
    keepalive: true,
  }).catch(() => {});
}

export async function shareEstimate(token: string): Promise<string> {
  const res = await fetch(`${API}/estimates/${encodeURIComponent(token)}/share`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ visitor_id: visitorId() }),
  });
  if (!res.ok) throw new Error('Could not create a share link.');
  const { url } = (await res.json()) as { url: string };
  // The API builds links from the production origin; keep local and dev links on their own origin.
  return url.replace(/^https:\/\/www\.atlascircular\.com/, window.location.origin);
}

// ---- Admin -----------------------------------------------------------------------------------------

async function authed<T>(path: string, getToken: GetToken, init: RequestInit = {}): Promise<T> {
  const token = await getToken();
  if (!token) throw new Error('Please sign in first.');
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: { ...(init.body ? { 'Content-Type': 'application/json' } : {}), Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    let detail = `Request failed (${res.status})`;
    try {
      const j = await res.json();
      if (typeof j.detail === 'string') detail = j.detail;
      else if (Array.isArray(j.detail)) detail = j.detail.map((d: { loc?: unknown[]; msg?: string }) => `${(d.loc ?? []).slice(1).join('.')}: ${d.msg}`).join('; ');
    } catch { /* keep the status line */ }
    throw new Error(detail);
  }
  return res.json();
}

export const listEstimates = (getToken: GetToken) => authed<AdminEstimate[]>('/admin/estimates', getToken);
export const fetchEstimateDetail = (getToken: GetToken, id: string) =>
  authed<AdminEstimateDetail>(`/admin/estimates/${id}`, getToken);
export const createEstimate = (getToken: GetToken, body: EstimateInput) =>
  authed<AdminEstimate>('/admin/estimates', getToken, { method: 'POST', body: JSON.stringify(body) });
export const revokeEstimate = (getToken: GetToken, id: string) =>
  authed<AdminEstimate>(`/admin/estimates/${id}/revoke`, getToken, { method: 'POST' });

// ---- Formatting (DESIGN.md §4.4) ---------------------------------------------------------------------

const USD0 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

/** Per-unit fee: at least three decimals ($0.031), and a fourth when the fee has one, so the printed
 *  rate is the one the annual figure was computed from ($0.0196, not $0.020). */
export function fmtUnitFee(n: number): string {
  const four = n.toFixed(4);
  return four.endsWith('0') ? n.toFixed(3) : four;
}

export function fmtFeeRange(lo: number, hi?: number | null): string {
  return hi != null && hi !== lo ? `$${fmtUnitFee(lo)}–${fmtUnitFee(hi)}` : `$${fmtUnitFee(lo)}`;
}

export function fmtUsdRange(lo: number, hi?: number | null): string {
  return hi != null && Math.round(hi) !== Math.round(lo) ? `$${USD0.format(lo)}–${USD0.format(hi)}` : `$${USD0.format(lo)}`;
}

/** Annual low/high for a row, or null when there's no volume. */
export function annual(row: EstimateRow): { lo: number; hi: number } | null {
  if (row.units_per_year == null) return null;
  return { lo: row.fee_low * row.units_per_year, hi: (row.fee_high ?? row.fee_low) * row.units_per_year };
}

/** "Mar 1, 2027" for running text. */
export function longDate(iso: string): string {
  const d = new Date(`${iso.slice(0, 10)}T12:00:00Z`);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

// ---- Category-map paste (admin) ----------------------------------------------------------------------

/** Minimal RFC-4180 CSV parse: quoted fields, doubled quotes, commas and newlines inside quotes. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let f = '';
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { f += '"'; i++; }
      else if (c === '"') q = false;
      else f += c;
    } else if (c === '"') q = true;
    else if (c === ',' || c === '\t') { row.push(f); f = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(f); f = '';
      if (row.some(x => x.trim())) rows.push(row);
      row = [];
    } else f += c;
  }
  row.push(f);
  if (row.some(x => x.trim())) rows.push(row);
  return rows;
}

const num = (s: string | undefined): number | null => {
  if (s == null) return null;
  const v = parseFloat(s.replace(/[$,\s]/g, ''));
  return Number.isFinite(v) ? v : null;
};

/**
 * Turn pasted rows into estimate rows. Accepts either the canonical headers (sku, material, region,
 * fee_basis, fee_low, fee_high, units_per_year, source_url, source_label, basis_date) or the Packaging
 * Supply Chain Database's Category map export, whose columns map as:
 *   "Category & typical pack" → sku, "Part 1 code"/"Part 2 code" → material, "CA fee per unit" → fee_low,
 *   "Weight basis" → fee_basis, region = defaultRegion (the Category map is California SB 54).
 * Every other column — including the prospects column — is ignored, so it never reaches a client page.
 */
export function rowsFromCsv(text: string, defaultRegion = 'California'): { rows: EstimateRow[]; skipped: number } {
  const grid = parseCsv(text.trim());
  if (grid.length < 2) return { rows: [], skipped: 0 };
  const head = grid[0].map(h => h.trim().toLowerCase());
  const col = (...names: string[]) => {
    for (const n of names) {
      const i = head.indexOf(n.toLowerCase());
      if (i >= 0) return i;
    }
    return -1;
  };
  const c = {
    sku: col('sku', 'category & typical pack'),
    material: col('material'),
    part1: col('part 1 code'),
    part2: col('part 2 code'),
    region: col('region'),
    basis: col('fee_basis', 'fee basis', 'weight basis'),
    lo: col('fee_low', 'fee per unit', 'ca fee per unit'),
    hi: col('fee_high'),
    units: col('units_per_year', 'units per year', 'units'),
    url: col('source_url', 'source'),
    label: col('source_label'),
    date: col('basis_date'),
  };
  const rows: EstimateRow[] = [];
  let skipped = 0;
  for (const r of grid.slice(1)) {
    const get = (i: number) => (i >= 0 ? (r[i] ?? '').trim() : '');
    const sku = get(c.sku);
    const lo = num(get(c.lo));
    if (!sku || lo == null) { skipped++; continue; }
    const material = get(c.material) || [get(c.part1), get(c.part2)].filter(Boolean).join(' + ') || null;
    const url = get(c.url);
    rows.push({
      sku,
      material,
      region: get(c.region) || defaultRegion,
      fee_basis: get(c.basis) || null,
      fee_low: lo,
      fee_high: num(get(c.hi)),
      units_per_year: num(get(c.units)) != null ? Math.round(num(get(c.units)) as number) : null,
      source_url: /^https?:\/\//.test(url) ? url : null,
      source_label: get(c.label) || null,
      basis_date: /^\d{4}-\d{2}-\d{2}$/.test(get(c.date)) ? get(c.date) : null,
    });
  }
  return { rows, skipped };
}

/**
 * Shared wording for the bill views (the in-app BillDetailPanel and the static /bill/[id]/[slug] page),
 * per the Copy Principles (docs/copy-principles.md, "Bill modals"):
 *
 *  - wording follows the bill's status: only an enacted law has obligations and next steps; a pending
 *    bill is "proposed", with no obligations in force yet;
 *  - full region names, never bare codes ("Brazil", not "BR");
 *  - each fact once, with no schema keys and no doubled "Not specified: Not specified" labels;
 *  - classifier reasoning sits in an expandable Classification details section, not the summary.
 *
 * Pure and dependency-light so both the client panel and the statically exported page can use it.
 */
import { jurisdictionCell } from '@/lib/jurisdictions';

/** law = enacted and in force; proposed = still moving; closed = failed, vetoed, repealed or ended (expired programmes). */
export type BillStage = 'law' | 'proposed' | 'closed';

const CLOSED = new Set(['failed', 'vetoed', 'tabled', 'repealed', 'dead', 'withdrawn', 'expired']);

export function billStage(status: string | null | undefined): BillStage {
  const s = (status ?? '').toLowerCase();
  if (s === 'enacted') return 'law';
  if (CLOSED.has(s)) return 'closed';
  return 'proposed';
}

/** One-line status note for a bill that is not law. Null for an enacted law, which needs none. */
export function stageNote(status: string | null | undefined): string | null {
  const s = (status ?? '').toLowerCase();
  if (s === 'repealed') return 'Repealed. No obligations in force.';
  if (s === 'passed') return 'Passed, not yet enacted. No obligations in force yet.';
  const stage = billStage(s);
  if (stage === 'closed') return 'Not enacted. No obligations in force.';
  if (stage === 'proposed') return 'Proposed. No obligations in force yet.';
  return null;
}

/** Full place name for a bill: "California", "Brazil", "New South Wales, Australia", "United States (federal)". */
export function placeName(region: string | null | undefined, state: string | null | undefined): string {
  const r = (region || 'US').toUpperCase();
  const c = (state || r).toUpperCase();
  if (r === 'US' && c === 'US') return 'United States (federal)';
  const { name, parent } = jurisdictionCell(r, c);
  return parent && parent !== 'US' && parent !== 'EU' && parent !== 'Federal' ? `${name}, ${parent}` : name;
}

/** Values the extractor writes when a field is empty. Rendering them as text produced
 *  "Not specified: Not specified"; treat them as absent instead. */
const EMPTY_VALUE = /^\s*(not specified|unspecified|not stated|n\/?a|none|unknown|null|-+|—)\.?\s*$/i;

export function cleanValue(v: string | null | undefined): string | null {
  if (v == null) return null;
  const t = String(v).trim();
  return t && !EMPTY_VALUE.test(t) ? t : null;
}

/** "label: detail" when both are present, either one alone otherwise, null when neither is. */
export function pairText(label: string | null | undefined, detail: string | null | undefined): { label: string | null; detail: string | null } | null {
  const l = cleanValue(label);
  const d = cleanValue(detail);
  if (!l && !d) return null;
  return { label: l, detail: d };
}

/** Display labels for extracted deadline types (the raw keys leaked into the UI as "fee_payment: …"). */
export const DEADLINE_TYPE_LABELS: Record<string, string> = {
  registration: 'Registration',
  reporting: 'Reporting',
  fee_payment: 'Fee payment',
  compliance: 'Compliance',
  effective: 'Takes effect',
  plan_submission: 'Plan submission',
  other: '',
};

export function deadlineTypeLabel(t: string | null | undefined): string {
  if (!t) return '';
  if (t in DEADLINE_TYPE_LABELS) return DEADLINE_TYPE_LABELS[t];
  const s = t.replace(/_/g, ' ').trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/**
 * Split classifier reasoning out of an AI summary. The summary prompt sometimes appends the relevance
 * call ("…; classified as incentives (grant funding) tied to…"); that clause belongs in Classification
 * details, not in the one-line summary. Conservative: only an explicit "classified as" clause moves.
 */
export function splitSummary(s: string | null | undefined): { summary: string; reasoning: string | null } {
  const text = (s ?? '').trim();
  const m = text.match(/[;,.]\s*(?:and\s+)?(?:it\s+is\s+|this\s+is\s+)?(classified as\b[\s\S]*)$/i);
  if (!m || m.index === undefined || m.index < 20) return { summary: text, reasoning: null };
  const summary = text.slice(0, m.index).trim().replace(/[,;]$/, '') + '.';
  const reasoning = m[1].charAt(0).toUpperCase() + m[1].slice(1);
  return { summary, reasoning };
}

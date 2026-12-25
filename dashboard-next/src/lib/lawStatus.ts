import type { BillSummary, LawFacts } from '@/lib/types';

/**
 * A law's status for the facts block (atlas-law-page-spec v0.2, section 5), computed from its
 * legislative stage and its dates, never written by a model. Run at build time and again in the browser,
 * so a law reads "In force" from its effective date on without anyone editing it; the daily rebuild
 * catches the static HTML up.
 *
 * Dates come from the validated facts (typed "takes_effect" dates), falling back to bills.effective_date.
 * A relative rule ("12 months after entry into force") never becomes a calendar date here.
 */
export type LawStatusKey =
  | 'proposed'
  | 'enacted_pending'
  | 'in_force'
  | 'partly_in_force'
  | 'repealed'
  | 'failed'
  | 'enacted_no_date';

export interface LawStatus {
  key: LawStatusKey;
  label: string;
  /** Where it stands and what happens next, in one sentence. Null when there is nothing to add. */
  sentence: string | null;
  /** A text-color class from the status palette. Always shown with the label, never alone. */
  colorClass: string;
}

const LABELS: Record<LawStatusKey, string> = {
  proposed: 'Proposed',
  enacted_pending: 'Enacted, not yet in force',
  in_force: 'In force',
  partly_in_force: 'Partly in force',
  repealed: 'Repealed or replaced',
  failed: 'Failed or withdrawn',
  enacted_no_date: 'Enacted, effective date not recorded',
};

const COLORS: Record<LawStatusKey, string> = {
  proposed: 'text-moving',
  enacted_pending: 'text-moving',
  in_force: 'text-enacted',
  partly_in_force: 'text-enacted',
  repealed: 'text-failed',
  failed: 'text-failed',
  enacted_no_date: 'text-enacted',
};

const FINAL = new Set(['enacted', 'adopted', 'signed', 'chaptered']);
const ENDED_REPEAL = new Set(['repealed', 'superseded']);
const ENDED_FAIL = new Set(['failed', 'vetoed', 'withdrawn', 'expired', 'dead']);

/** The source's own stage, kept in the status sentence (spec: "Keep the source's own stage"). */
const STAGE_PHRASE: Record<string, string> = {
  introduced: 'Introduced',
  in_committee: 'In committee',
  passed_chamber: 'Passed one chamber',
  passed: 'Passed the legislature, not yet signed',
  enrolled: 'Passed the legislature, not yet signed',
  vetoed: 'Vetoed',
  failed: 'Did not pass',
  expired: 'Expired',
  withdrawn: 'Withdrawn',
};

export function formatLongDate(iso: string): string {
  const d = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export function todayIso(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function lawStatus(
  bill: Pick<BillSummary, 'status' | 'effective_date' | 'last_action_date' | 'status_date'>,
  facts: LawFacts | null | undefined,
  today: string = todayIso(),
): LawStatus {
  const s = (bill.status ?? '').toLowerCase();
  const make = (key: LawStatusKey, sentence: string | null): LawStatus =>
    ({ key, label: LABELS[key], sentence, colorClass: COLORS[key] });
  const lastAction = bill.last_action_date || bill.status_date;

  if (ENDED_REPEAL.has(s)) {
    return make('repealed', bill.status_date ? `${s === 'superseded' ? 'Replaced' : 'Repealed'} ${formatLongDate(bill.status_date)}.` : null);
  }
  if (ENDED_FAIL.has(s)) {
    const phrase = STAGE_PHRASE[s] ?? 'Did not pass';
    return make('failed', lastAction ? `${phrase}, ${formatLongDate(lastAction)}.` : `${phrase}.`);
  }
  if (!FINAL.has(s)) {
    const phrase = STAGE_PHRASE[s];
    const parts = [phrase ? `${phrase}.` : null, lastAction ? `Last action ${formatLongDate(lastAction)}.` : null];
    return make('proposed', parts.filter(Boolean).join(' ') || null);
  }

  // Final. Work out entry into force from the typed dates.
  const effective = (facts?.dates ?? []).filter(d => d.type === 'takes_effect' || d.type === 'requirement_starts');
  const whole = effective.filter(d => d.type === 'takes_effect' && d.scope === 'whole_law' && d.date).map(d => d.date!) ;
  const some = effective.filter(d => d.scope === 'some_provisions' && d.date).map(d => d.date!);
  const relative = effective.find(d => !d.date && d.relative_rule);
  const start = whole.sort()[0] ?? bill.effective_date ?? null;

  if (!start) {
    if (relative) return make('enacted_no_date', `Takes effect ${relative.relative_rule}.`);
    return make('enacted_no_date', null);
  }
  if (start > today) {
    return make('enacted_pending', `Takes effect ${formatLongDate(start)}.`);
  }
  const laterParts = some.filter(d => d > today).sort();
  if (laterParts.length) {
    return make('partly_in_force', `In force since ${formatLongDate(start)}. More provisions apply from ${formatLongDate(laterParts[0])}.`);
  }
  return make('in_force', `In force since ${formatLongDate(start)}.`);
}

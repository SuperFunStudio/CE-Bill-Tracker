'use client';
// The three questions every reader brings (review, 2026-12-09): Do I owe? What's next? What can I
// change? On the landing they carry site-wide facts and open the onboarding; on the dashboard they carry
// the same facts for the reader's scope and open the matching tab. Every fact is read from the live
// data (the bill list and the deadline feed) except the fee-gap example, which is one fixed, sourced
// published rate.
import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchBillLevers } from '@/lib/api';
import { useDeadlines, useDeadlineStats } from '@/hooks/useDeadlines';
import { deadlineInScope, packagingInScope, scopeJurisdictionCodes, type Scope } from '@/lib/scope';
import { formatDate } from '@/lib/utils';
import { formatCount } from '@/lib/format';
import { jurisdiction } from '@/components/home/HeadlinesDeadlines';
import { deadlineHeadline } from '@/components/compliance/DeadlineBinds';
import { TEASER_LEVERS, type TeaserLever } from '@/data/designGuideTeaser';
import { FEE_MAGNITUDE } from '@/data/designGuideFees';
import { inRegions, productSummary } from '@/components/scope/SiteScopeBar';
import { IN_FORCE, instrumentsOf, producerLaws, where } from '@/components/scope/ScopeLawTables';
import type { BillSummary, DeadlineParams, DeadlineSummary } from '@/lib/types';

export type QuestionId = 'owe' | 'next' | 'change';

/** The dashboard names the same three cards by what they hold (founder, 2026-12-09). */
export const DASHBOARD_CARDS: Record<QuestionId, { title: string; line: string }> = {
  owe: { title: 'Laws in force', line: 'The producer responsibility laws that apply to what you make, where you sell it.' },
  next: { title: 'Upcoming deadlines', line: 'The next dated obligation in your markets, linked to its source.' },
  change: { title: 'Design opportunities', line: 'The design choices that lower your fees, by material and market.' },
};

export const QUESTIONS: Record<QuestionId, { title: string; line: string }> = {
  owe: {
    title: 'Do I owe?',
    line: "Whether you're the obligated producer in each market you sell in, and the fees that come with it.",
  },
  next: {
    title: "What's next?",
    line: 'Deadlines and pending bills in your markets, each dated and linked to its source.',
  },
  change: {
    title: 'What can I change?',
    line: 'The design choices that lower your fees, by material and market.',
  },
};

/** The one fixed fact: a published fee gap between two design choices, linked to the producer
 *  organization's own rates (founder, 2026-12-09: PRO schedules or laws only; France and Citeo first).
 *  Citeo's 2027 rate guide for household packaging, weight-based contribution (p. 27): "Other PVC"
 *  248.03 c€/kg vs rigid PE or PP 77.96 c€/kg. Same source as the Design Guide's material card. */
export const FEE_GAP_EXAMPLE = {
  figure: '€2.48 vs €0.78',
  unit: 'per kg',
  line: 'In France, from 2027, PVC packaging pays Citeo more than three times the weight fee of rigid PE or PP.',
  sourceLabel: FEE_MAGNITUDE.material_restriction.sourceLabel,
  sourceUrl: FEE_MAGNITUDE.material_restriction.sourceUrl,
};

// ── Deadlines for a scope ───────────────────────────────────────────────────────────────────────

/** The deadline feed's parameters for a scope (null = every region): the same on the dashboard,
 *  its cards and the landing. */
export function deadlineParamsFor(scope: Scope | null, days = 365): DeadlineParams {
  if (!scope) return { days_ahead: days, region: 'all' };
  const codes = scopeJurisdictionCodes(scope);
  return {
    days_ahead: days,
    ...(scope.regions.length > 1
      ? { regions: scope.regions.join(',') }
      : { region: scope.regions.length === 1 ? scope.regions[0] : 'all' }),
    materials: scope.materials.length ? scope.materials.join(',') : undefined,
    states: codes.length ? codes.join(',') : undefined,
  };
}

/** Upcoming deadlines for a scope, soonest first, plus the server's count for the same parameters. */
export function useScopeDeadlines(scope: Scope | null, days = 365) {
  const params = useMemo(() => deadlineParamsFor(scope, days), [scope, days]);
  const { data: rows = [], isPending } = useDeadlines(params);
  const { data: stats } = useDeadlineStats(params);
  const list = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return rows
      .filter(d => d.deadline_date >= today)
      .filter(d => (scope ? deadlineInScope(d, scope, dl => dl.material_categories) : true))
      .sort((a, b) => a.deadline_date.localeCompare(b.deadline_date));
  }, [rows, scope]);
  return { list, next: list[0] ?? null, count: stats?.total_upcoming ?? null, loading: isPending };
}

/**
 * Where a deadline applies, by name. A deadline row carries one `state` column that holds a US state
 * code or a country code, and the two share a namespace: "CA" is California or Canada (the landing
 * once said "California · Recycling Regulation (B.C. Reg. 449/2004)"). The linked law knows its
 * region, so it decides; the bare code is the fallback.
 */
export function deadlinePlace(d: DeadlineSummary, byId: Map<number, BillSummary>): string {
  const bill = d.bill_id != null ? byId.get(d.bill_id) : undefined;
  if (bill) return where(bill);
  // The API's display title leads with the place ("British Columbia: …"); use it before the bare code.
  const lead = d.title?.includes(':') ? d.title.split(':')[0].trim() : '';
  return lead && lead.length <= 40 ? lead : jurisdiction(d.state);
}

// ── Design levers for a scope ───────────────────────────────────────────────────────────────────

/** The Design Guide's levers ranked by how many of these laws carry them (unscoped: the whole guide). */
/** Requirements that are a design lever in themselves. The guide's levers were drawn from a sample of
 *  mostly packaging law, so for electronics, textiles and the rest their source laws barely touch the
 *  scope: a right-to-repair law in the reader's markets counts toward the repair lever even though it
 *  isn't one of the guide's sources (founder, 2026-12-12). */
const INSTRUMENT_LEVER: Record<string, string> = {
  right_to_repair: 'repairability_durability',
  recycled_content: 'recycled_content',
  labeling: 'labeling_marking',
  chemical_restriction: 'toxics_elimination',
};

/** Each law's levers from its structured extraction (GET /design-guide/bill-levers, app/synthesis/
 *  bill_levers.py): eco-modulation criteria, recycled content, bans, labeling, repairability, reuse.
 *  Category-agnostic, so textiles, batteries, furniture and the rest get levers from their own laws
 *  (founder, 2026-12-12). Until it loads, or if it fails, the guide's sources and the tags still count. */
export function useBillLevers() {
  return useQuery({
    queryKey: ['bill-levers'],
    queryFn: fetchBillLevers,
    staleTime: 60 * 60 * 1000,
  });
}

/** The design levers for a scope: every lever with at least one law or bill in it, by laws in force
 *  first, then pending bills. Counted from the guide's source laws in the scope plus the scope's laws
 *  whose requirement is the lever, each law once. `n` is laws in force, `pending` the rest; unscoped,
 *  `n` is the whole guide's count. */
export function scopeLevers(
  mine: BillSummary[], scoped: boolean, max = TEASER_LEVERS.length, extracted?: Record<string, string[]>,
): { l: TeaserLever; n: number; pending: number }[] {
  if (!scoped) {
    return TEASER_LEVERS.map(l => ({ l, n: l.billCount, pending: 0 })).sort((a, b) => b.n - a.n).slice(0, max);
  }
  const byId = new Map(mine.map(b => [b.id, b]));
  const byLever = new Map(TEASER_LEVERS.map(l => [l.lever, new Set(l.bills.filter(b => byId.has(b.billId)).map(b => b.billId))]));
  for (const b of mine) {
    for (const i of instrumentsOf(b)) {
      const lever = INSTRUMENT_LEVER[i];
      if (lever) byLever.get(lever)?.add(b.id);
    }
    for (const lever of extracted?.[b.id] ?? []) byLever.get(lever)?.add(b.id);
  }
  return TEASER_LEVERS
    .map(l => {
      const ids = [...(byLever.get(l.lever) ?? [])];
      const n = ids.filter(id => IN_FORCE.has(byId.get(id)?.status ?? '')).length;
      return { l, n, pending: ids.length - n };
    })
    .filter(x => x.n + x.pending > 0)
    .sort((a, b) => b.n - a.n || b.pending - a.pending)
    .slice(0, max);
}

/** The guide's headlines speak of packaging; for other products the same lever in product terms. */
const PRODUCT_HEADLINE: Record<string, string> = {
  design_for_recycling: 'Design products to be recyclable in the systems that exist',
  recycled_content: 'Use a minimum share of post-consumer recycled material',
  source_reduction: 'Use less material per unit',
  reuse_refill: 'Shift to reusable or refillable formats',
  material_restriction: 'Avoid banned and restricted materials',
  labeling_marking: 'Apply the required recycling and disposal labels',
  repairability_durability: 'Design for repair, spare-parts access and a longer life',
};

export const leverHeadline = (l: TeaserLever, packaging: boolean) =>
  packaging ? l.headline : PRODUCT_HEADLINE[l.lever] ?? l.headline;

// ── The cards ───────────────────────────────────────────────────────────────────────────────────

export function QuestionCards({
  scope, bills, lookup, billsLoading, onPick, action, compact = false, labels = QUESTIONS,
}: {
  /** The reader's scope, or null for the site-wide facts on the landing. */
  scope: Scope | null;
  /** The bills the facts count: every tracked law (landing) or the scope's (dashboard). */
  bills: BillSummary[];
  /** Every loaded law, to name a deadline's place from its law (defaults to `bills`). */
  lookup?: BillSummary[];
  billsLoading: boolean;
  onPick: (q: QuestionId) => void;
  /** The call to action under each card. */
  action: (q: QuestionId) => string;
  /** Phones: drop each card's explanatory line and tighten it, so the dashboard's tab bar is reached
   *  sooner (the reader already knows the questions there). */
  compact?: boolean;
  /** Card titles and lines: the questions (landing) or DASHBOARD_CARDS. */
  labels?: Record<QuestionId, { title: string; line: string }>;
}) {
  const dl = useScopeDeadlines(scope);
  const byId = useMemo(() => new Map((lookup ?? bills).map(b => [b.id, b])), [lookup, bills]);
  const producer = useMemo(() => producerLaws(bills), [bills]);
  const producerRegions = useMemo(() => new Set(producer.map(b => b.region)).size, [producer]);
  const { data: billLevers } = useBillLevers();
  const lever = useMemo(
    () => (scope ? scopeLevers(bills, true, 1, billLevers?.levers)[0] ?? null : null),
    [scope, bills, billLevers],
  );
  const where = scope ? inRegions(scope) : '';
  const what = scope ? productSummary(scope).toLowerCase() : '';

  return (
    <div className="grid gap-px overflow-hidden rounded-lg border border-rule bg-rule md:grid-cols-3">
      <Card q="owe" label={labels.owe} onPick={onPick} action={action('owe')} compact={compact}>
        <Fact
          loading={billsLoading}
          figure={formatCount(producer.length)}
          caption={
            scope
              ? `producer responsibility ${producer.length === 1 ? 'law' : 'laws'} in force for ${what} in ${where}`
              : `producer responsibility laws in force across ${formatCount(producerRegions)} regions`
          }
        />
      </Card>
      <Card q="next" label={labels.next} onPick={onPick} action={action('next')} compact={compact}>
        <NextDeadline next={dl.next} place={dl.next ? deadlinePlace(dl.next, byId) : ''} count={scope ? dl.count : null} loading={dl.loading} scoped={!!scope} />
      </Card>
      <Card q="change" label={labels.change} onPick={onPick} action={action('change')} compact={compact}>
        {lever ? (
          <Fact
            loading={billsLoading}
            figure={lever.l.name}
            small
            caption={`${leverHeadline(lever.l, scope ? packagingInScope(scope) : true)}. ${
              lever.n > 0
                ? `Required or rewarded by ${formatCount(lever.n)} ${lever.n === 1 ? 'law' : 'laws'} in force in your markets.`
                : `In ${formatCount(lever.pending)} pending ${lever.pending === 1 ? 'bill' : 'bills'} in your markets.`
            }`}
          />
        ) : billsLoading && scope ? (
          <Fact loading figure="" caption="" />
        ) : (
          <Fact
            loading={false}
            figure={FEE_GAP_EXAMPLE.figure}
            unit={FEE_GAP_EXAMPLE.unit}
            caption={
              <>
                {FEE_GAP_EXAMPLE.line}{' '}
                <a
                  href={FEE_GAP_EXAMPLE.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 text-action underline decoration-action/40 underline-offset-2 hover:decoration-action"
                >
                  {FEE_GAP_EXAMPLE.sourceLabel}
                </a>
              </>
            }
          />
        )}
      </Card>
    </div>
  );
}

/** One question: the whole card is the control (a stretched button), so the source link inside the
 *  fee example stays a real link above it. */
function Card({ q, label, onPick, action, compact, children }: {
  q: QuestionId;
  label: { title: string; line: string };
  onPick: (q: QuestionId) => void;
  action: string;
  compact: boolean;
  children: React.ReactNode;
}) {
  const { title, line } = label;
  return (
    <div className={`group relative flex flex-col bg-raised transition-colors duration-[160ms] hover:bg-action-tint focus-within:bg-action-tint ${compact ? 'gap-2 p-4 sm:gap-3 sm:p-5' : 'gap-3 p-5'}`}>
      <h3 className={`atlas-type leading-snug text-ink ${compact ? 'text-xl sm:text-2xl' : 'text-2xl'}`}>
        <button
          type="button"
          onClick={() => onPick(q)}
          className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
        >
          <span className="atlas-heading">{title}</span>
        </button>
      </h3>
      <p className={`text-[0.9375rem] leading-snug text-ink-muted ${compact ? 'hidden sm:block' : ''}`}>{line}</p>
      <div className={`mt-auto border-rule ${compact ? 'sm:border-t sm:pt-3' : 'border-t pt-3'}`}>{children}</div>
      <span aria-hidden className="text-sm font-semibold text-action">
        {action} <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
      </span>
    </div>
  );
}

function Fact({ loading, figure, unit, caption, small = false }: { loading: boolean; figure: string; unit?: string; caption: React.ReactNode; small?: boolean }) {
  if (loading) {
    return (
      <div aria-busy="true" className="space-y-2">
        <div className="h-8 w-24 animate-pulse rounded bg-surface" />
        <div className="h-4 w-full animate-pulse rounded bg-surface" />
      </div>
    );
  }
  return (
    <div>
      {/* ExtraLight, under the SemiBold headline, so the answer reads as the answer rather than a
          second heading (founder, 2026-12-09). */}
      <p className={`font-serif font-extralight leading-tight tabular-nums text-ink ${small ? 'text-xl' : 'text-[1.75rem]'}`}>
        {figure}
        {unit && <span className="ml-1.5 font-sans text-sm font-normal text-ink-subtle">{unit}</span>}
      </p>
      <p className="mt-1 text-sm leading-snug text-ink-muted">{caption}</p>
    </div>
  );
}

function NextDeadline({ next, place, count, loading, scoped }: { next: DeadlineSummary | null; place: string; count: number | null; loading: boolean; scoped: boolean }) {
  if (loading) return <Fact loading figure="" caption="" />;
  if (!next) {
    return (
      <Fact
        loading={false}
        figure="None"
        caption={scoped ? 'No deadlines in the next 12 months for your products and markets.' : 'No deadlines in the next 12 months.'}
      />
    );
  }
  const law = next.bill_title ?? deadlineHeadline(next);
  return (
    <Fact
      loading={false}
      figure={formatDate(next.deadline_date)}
      caption={
        <>
          <span className="text-ink">{place}</span>
          {' · '}
          <span className="line-clamp-2 inline">{law.length > 90 ? `${law.slice(0, 88)}…` : law}</span>
          {scoped && count != null && count > 1 && (
            <span className="block pt-1 text-xs text-ink-subtle">
              {formatCount(count)} deadlines in the next 12 months
            </span>
          )}
        </>
      }
    />
  );
}

'use client';
// "Obligated producer by region": one line per market the reader named, from the cited attribution
// table, with every market we can't answer listed as unknown. Rendered by the stepper's result step
// and by /producer-check, which adds the full rule cards with citations below it.
import { streamLabel, HORIZONS, ROLES, SOURCING } from '@/lib/producerProfile';
import { regionLabel } from '@/components/insights/RegionFilter';
import { STATE_NAMES } from '@/lib/utils';
import { REGIME_LABELS, type AttributionRegime } from '@/lib/producerAttribution';
import type { PlanInterest } from '@/lib/api';
import type { Scope } from '@/lib/scope';
import { marketLabel, ruleCardId, type useProducerResult } from './useProducerResult';
import { FollowUp } from './ProducerQuestions';

type Result = ReturnType<typeof useProducerResult>;

export function ObligatedByMarket({
  result, draft, linkRows = false, onAnswer,
}: {
  result: Result;
  draft: Scope;
  /** Link each line to its rule card further down the page (/producer-check only). */
  linkRows?: boolean;
  /** With this, the setup questions a matched rule turns on (franchisees, packaging source) are asked
   *  right here, inline, and the answer reshapes the list (review, 2026-12-09). */
  onAnswer?: (patch: Partial<Scope>) => void;
}) {
  const { matched, uncovered, isLoading, isError, packagingInPlay, hasMarkets } = result;

  if (!hasMarkets) {
    return <Hint>Pick where you sell to see the obligated producer in each market.</Hint>;
  }
  if (!packagingInPlay) {
    return (
      <div className="rounded-lg border border-rule bg-surface p-4 space-y-1.5">
        <h3 className="font-serif text-lg text-ink">Producer rules cover packaging only</h3>
        <p className="text-sm leading-relaxed text-ink-muted">
          Atlas holds cited producer rules for packaging today. For{' '}
          {draft.role === 'recycler'
            ? 'recyclers and waste operators'
            : draft.streams.map(streamLabel).join(', ').toLowerCase()}
          , an Exposure Estimate determines the obligated producer market by market. Your answers still
          filter Atlas to the laws that apply.
        </p>
      </div>
    );
  }
  if (isError) return <Hint>Producer rules failed to load. Try again shortly.</Hint>;
  if (isLoading) return <Hint>Loading the cited rules…</Hint>;
  if (matched.length === 0 && uncovered.length === 0) {
    return <Hint>Pick a country, US state or EU country to see the obligated producer.</Hint>;
  }

  return (
    <div className="rounded-lg border border-rule bg-surface p-4">
      <h3 className="font-serif text-lg text-ink mb-1">Obligated producer for packaging</h3>
      <ul className="divide-y divide-rule">
        {matched.map(row => {
          const name = (
            <>
              {marketLabel(row.jurisdiction)}
              {row.regime !== 'packaging_epr' && (
                <span className="text-ink-subtle"> · {REGIME_LABELS[row.regime as AttributionRegime] ?? row.regime}</span>
              )}
            </>
          );
          return (
            <li key={ruleCardId(row)} className="py-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              {linkRows ? (
                <a href={`#${ruleCardId(row)}`} className="text-sm text-ink-muted hover:text-ink">{name}</a>
              ) : (
                <span className="text-sm text-ink-muted">{name}</span>
              )}
              <span className="text-sm text-ink font-medium text-right">
                {row.liable_party_label ?? 'See rule'}
                <span className="ml-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">{row.confidence}</span>
              </span>
            </li>
          );
        })}
        {uncovered.map(m => (
          <li key={m} className="py-2 flex flex-wrap items-baseline justify-between gap-x-3">
            <span className="text-sm text-ink-muted">{m}</span>
            <span className="text-sm text-urgency-medium font-medium">Unknown: no cited rule</span>
          </li>
        ))}
      </ul>
      {uncovered.length > 0 && (
        <p className="text-xs text-ink-subtle mt-2">
          Unknown is <em>not</em> exempt. These markets are not yet researched.
        </p>
      )}
      {result.usPickedWithoutStates && (
        <p className="text-xs text-ink-subtle mt-2">
          US: cited rules for {result.coveredUsStates.join(', ')}. Pick states to narrow. Other states have
          no cited rule, which does not mean no obligation.
        </p>
      )}
      {result.euPickedWithoutMembers && (
        <p className="text-xs text-ink-subtle mt-2">
          EU: the Packaging Regulation sets common rules; producer registration and fees are national. Pick
          EU countries for an answer.
        </p>
      )}
      {onAnswer ? (
        <div className="mt-3 space-y-2">
          {/* Asked once a rule turns on the answer; still shown once answered, so it can be changed. */}
          {matched.some(r => r.applied?.franchised != null) && (
            <FollowUp k="franchise" value={draft.franchised} onAnswer={onAnswer} />
          )}
          {matched.some(r => (r.sourcing_options ?? []).length > 0) && (
            <FollowUp k="sourcing" value={draft.sourcing} onAnswer={onAnswer} />
          )}
        </div>
      ) : draft.franchised === null && matched.some(r => r.applied?.franchised != null) && (
        <p className="text-xs text-urgency-medium mt-2">
          Assumes no franchisees. If you have them, answer the franchise question; the result changes.
        </p>
      )}
    </div>
  );
}

function Hint({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-rule p-5 text-center text-sm text-ink-subtle">
      {children}
    </div>
  );
}

// ── Engagement offers ─────────────────────────────────────────────────────────────────────────────

export interface Offer {
  plan: PlanInterest;
  label: string;
  heading: string;
  pitch: string;
  cta: string;
}

export const SNAPSHOT_OFFER: Offer = {
  plan: 'snapshot',
  label: 'an Exposure Estimate',
  heading: 'Discuss an Exposure Estimate',
  pitch:
    'Exposure Estimate: the obligated producer in one market, current obligations, the next deadline ' +
    'and packaging fee estimates by SKU. About two weeks; credited toward an Outlook.',
  cta: 'Discuss an Exposure Estimate',
};

export const OUTLOOK_OFFER: Offer = {
  plan: 'outlook',
  label: 'a Priority Markets Outlook',
  heading: 'Plan a Priority Markets Outlook',
  pitch:
    'Priority Markets Outlook: up to five markets, 3–5 years ahead. Three scenarios per country, ' +
    'exposure ranges by who pays, and the design changes that respond.',
  cta: 'Plan an Outlook',
};

/** The horizon routes the offer: this year's compliance fits an Exposure Estimate, a multi-year view is an
 *  Outlook. Exploring (or no answer) gets no hard sell. */
export function offerFor(draft: Scope): Offer | null {
  return draft.horizon === 'strategy' ? OUTLOOK_OFFER : draft.horizon === 'compliance' ? SNAPSHOT_OFFER : null;
}

/** The answers, as a plain-text note to prefill the contact form. */
export function answersSummary(draft: Scope): string {
  const markets = [
    ...draft.regions.filter(r => r !== 'US' || draft.states.length === 0).map(regionLabel),
    ...draft.states.map(s => STATE_NAMES[s] ?? s),
  ];
  const lines = [
    draft.streams.length ? `We make/sell: ${draft.streams.map(streamLabel).join(', ')}` : null,
    markets.length ? `We sell in: ${markets.join(', ')}` : null,
    draft.role ? `We are: ${ROLES[draft.role]}` : null,
    draft.franchised !== null ? `Franchisees: ${draft.franchised ? 'yes' : 'no'}` : null,
    draft.sourcing ? `Packaging: ${SOURCING[draft.sourcing]}` : null,
    draft.horizon ? `For: ${HORIZONS[draft.horizon]}` : null,
  ].filter(Boolean);
  return lines.length ? `From the Producer Check:\n${lines.join('\n')}` : '';
}

'use client';
// "How your fees add up": one bill per market and product category the reader named, from the
// producer_charge table (GET /compliance/producer-charges/receipt). The compact form sits in the
// Producer Check's answer; the full form, with every section and source, is on /producer-check.
//
// Every line shows where its figure came from. A rate read from law text is labelled as such and
// never presented as a verified tariff, and a market with no priced line says so rather than
// implying nothing is owed.
import { useQueries } from '@tanstack/react-query';
import type { Scope } from '@/lib/scope';
import {
  CATEGORY_LABEL, billPairs, compactOrder, fetchReceipt, formatCharge, payerRoles, sourceTag,
  type ChargeLine, type Receipt, type ReceiptSection,
} from '@/lib/producerCharges';
import { marketLabel } from './useProducerResult';

const SECTION_TITLE: Record<ReceiptSection, string> = {
  costs: 'What you pay',
  contingent: 'Only if a target is missed or a rule is broken',
  pass_through: 'Collected from customers and passed on',
  upcoming: 'Not in force yet',
  paid_by_others: 'Paid by another business in the chain',
  other_parties: "Other parties' costs",
};
const SUMMARY_NOUN: Partial<Record<ReceiptSection, [string, string]>> = {
  contingent: ['charge owed only on a missed target or a breach', 'charges owed only on a missed target or a breach'],
  pass_through: ['charge collected from customers', 'charges collected from customers'],
  upcoming: ['charge not in force yet', 'charges not in force yet'],
  paid_by_others: ['charge paid by another business in the chain', 'charges paid by another business in the chain'],
};
const COMPACT_LINES = 4;

export function FeeBills({ scope, compact = false, enabled = true }: { scope: Scope; compact?: boolean; enabled?: boolean }) {
  const pairs = billPairs(scope);
  const payers = payerRoles(scope.role, scope.franchised);
  const results = useQueries({
    queries: pairs.map(p => ({
      queryKey: ['receipt', p.market, p.category, payers?.join(',') ?? ''],
      queryFn: () => fetchReceipt(p.market, p.category, payers),
      enabled,
      staleTime: 30 * 60 * 1000, // loaded from research and tariffs; changes on a reload, not per visit
    })),
  });

  const usWithoutStates = scope.regions.includes('US') && scope.states.length === 0;
  const notes = usWithoutStates ? (
    <p className="text-xs text-ink-subtle">US fees are set state by state. Pick states to see their bills.</p>
  ) : null;

  if (pairs.length === 0) {
    return notes ?? <p className="text-sm text-ink-subtle">Pick where you sell to see how your fees add up.</p>;
  }

  return (
    <div className="space-y-3">
      {pairs.map((p, i) => {
        const q = results[i];
        return (
          <Bill
            key={`${p.market}-${p.category}`}
            title={`${marketLabel(p.market)} · ${CATEGORY_LABEL[p.category] ?? p.category}`}
            receipt={q.data}
            loading={q.isLoading}
            error={q.isError}
            compact={compact}
          />
        );
      })}
      {notes}
      <p className="text-xs text-ink-subtle">
        Rates are per unit of material or item, as each source publishes them. An Exposure Snapshot applies
        them to your SKUs and volumes.
      </p>
    </div>
  );
}

function Bill({ title, receipt, loading, error, compact }: {
  title: string; receipt?: Receipt; loading: boolean; error: boolean; compact: boolean;
}) {
  const head = <h4 className="font-serif text-base text-ink">{title}</h4>;
  if (loading) return <div className="rounded-lg border border-rule bg-surface p-3">{head}<p className="text-sm text-ink-subtle mt-1">Loading the fees…</p></div>;
  if (error || !receipt) return <div className="rounded-lg border border-rule bg-surface p-3">{head}<p className="text-sm text-ink-subtle mt-1">The fees didn&apos;t load. Try again shortly.</p></div>;

  const s = receipt.sections;
  const costs = s.costs;
  const empty = (['costs', 'contingent', 'pass_through', 'upcoming', 'paid_by_others'] as ReceiptSection[])
    .every(k => s[k].length === 0);

  return (
    <div className="rounded-lg border border-rule bg-surface p-3 sm:p-4">
      {head}
      {empty ? (
        <p className="text-sm text-ink-muted mt-1">
          No published fees on record yet. That doesn&apos;t mean none apply; this market isn&apos;t researched yet.
        </p>
      ) : compact ? (
        <>
          {costs.length > 0 ? (
            <Lines lines={compactOrder(costs).slice(0, COMPACT_LINES)} />
          ) : (
            <p className="text-sm text-ink-muted mt-1">No published fee you pay directly; see below.</p>
          )}
          <p className="text-xs text-ink-subtle mt-2">
            {[
              costs.length > COMPACT_LINES ? `${costs.length - COMPACT_LINES} more fee${costs.length - COMPACT_LINES === 1 ? '' : 's'}` : null,
              ...(['contingent', 'pass_through', 'upcoming', 'paid_by_others'] as ReceiptSection[])
                .filter(k => s[k].length)
                .map(k => `${s[k].length} ${SUMMARY_NOUN[k]![s[k].length === 1 ? 0 : 1]}`),
            ].filter(Boolean).join(' · ')}
          </p>
        </>
      ) : (
        <div className="space-y-3 mt-2">
          {(Object.keys(SECTION_TITLE) as ReceiptSection[]).filter(k => s[k].length).map(k => (
            <div key={k}>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">{SECTION_TITLE[k]}</p>
              <Lines lines={s[k]} detail />
            </div>
          ))}
          {receipt.superseded_by_tariffs > 0 && (
            <p className="text-xs text-ink-subtle">
              {receipt.superseded_by_tariffs} rate{receipt.superseded_by_tariffs === 1 ? '' : 's'} stated in law text
              {' '}left out where a published tariff covers the same fee.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function Lines({ lines, detail = false }: { lines: ChargeLine[]; detail?: boolean }) {
  return (
    <ul className="divide-y divide-rule mt-1">
      {lines.map((l, i) => (
        <li key={i} className="py-1.5">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-sm text-ink min-w-0">
              {l.where && <span className="text-ink-subtle">{cityName(l.where)}: </span>}
              {l.label}
            </span>
            <span className="shrink-0 font-mono text-sm text-ink tabular-nums">{formatCharge(l)}</span>
          </div>
          <div className="flex flex-wrap gap-x-2 text-xs text-ink-subtle">
            <span>{sourceTag(l)}</span>
            {l.status === 'illustrative' && <span>· not final</span>}
            {l.effective_from && l.status !== 'in_force' && <span>· from {fmtDate(l.effective_from)}</span>}
            {detail && l.source_url && (
              <a href={l.source_url} target="_blank" rel="noopener noreferrer" className="text-action hover:underline">
                · {l.origin === 'law_extraction' ? (l.source_label ?? 'Law') : 'Source'}
              </a>
            )}
          </div>
          {detail && l.conditions && <p className="text-xs text-ink-muted mt-0.5">{l.conditions}</p>}
        </li>
      ))}
    </ul>
  );
}

// City codes are stored ASCII-upper ("TUEBINGEN"); names that need more than title case are listed.
const CITY_NAMES: Record<string, string> = { TUEBINGEN: 'Tübingen' };
const cityName = (code: string) =>
  CITY_NAMES[code] ?? code.split(/[-_ ]/).map(w => w.charAt(0) + w.slice(1).toLowerCase()).join(' ');
const fmtDate = (iso: string) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

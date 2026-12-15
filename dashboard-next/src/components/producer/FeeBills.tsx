'use client';
// "How your fees add up": one bill per market and product category the reader named, from the
// producer_charge table (GET /compliance/producer-charges/receipt). The compact form sits in the
// Producer Check's answer; the full form, with every section and source, is on /producer-check.
//
// Every bill opens with where the market's program stands, in one dated sentence (fee_program): "PRO
// approved; per-item fees not set yet · Checked Dec 3, 2026". A market with no program on record says
// what Atlas's law records show instead, never just "not researched". Every line shows where its figure
// came from: a rate read from law text is labelled as such and never presented as a verified tariff.
//
// With units and an item weight, each bill also shows a rough year of fees, and the bills add up to a
// total per currency (no FX). Typical weights are a starting point; a SKU analysis uses the client's specs.
import { useEffect, useState } from 'react';
import { SubscribeForm } from '@/components/about/SubscribeForm';
import { useQueries, useQuery } from '@tanstack/react-query';
import type { Scope } from '@/lib/scope';
import {
  CATEGORY_LABEL, CATEGORY_MATERIALS, ESTIMATE_ITEMS, billCategories, billPairs, compactOrder, estimateBill, fetchChargeCoverage, fetchProgramMarkets, fetchReceipt,
  isEuMember,
  formatCharge, formatRange, payerRoles, sourceTag,
  type BillEstimate, type ChargeLine, type EstimateItem, type FeeProgram, type Receipt, type ReceiptSection,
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
const US_STATES_SHOWN = 8;
const EU_MEMBERS_SHOWN = 8;

interface EstimateInput { itemId: string; units: string; grams: string }

/** The bills for a scope: the (market, category) pairs it names, plus, when it sells across the US
 *  without naming states, the states with a program on record. Shared by FeeBills and WhatsComing, which
 *  read the same cached receipts. */
export function useFeeBills(scope: Scope, enabled = true) {
  const payers = payerRoles(scope.role, scope.franchised);
  const named = billPairs(scope);
  const categories = billCategories(scope);
  const usWithoutStates = scope.regions.includes('US') && scope.states.length === 0;
  const usLists = useQueries({
    queries: (usWithoutStates ? categories : []).map(c => ({
      queryKey: ['program-markets', 'US', c],
      queryFn: () => fetchProgramMarkets('US', c),
      enabled,
      staleTime: 30 * 60 * 1000,
    })),
  });
  const usPairs = usWithoutStates
    ? categories.flatMap((c, i) => (usLists[i]?.data ?? []).slice(0, US_STATES_SHOWN).map(m => ({ market: m.market, category: c })))
    : [];
  const usCounts = usWithoutStates ? categories.map((c, i) => ({ c, n: usLists[i]?.data?.length ?? 0, loading: usLists[i]?.isLoading })) : [];
  // The EU has no fee program of its own: each member state runs its own. Picking the EU without naming
  // a member lists the members with published fees on record, as the US lists its states (founder,
  // 2026-12-12: an EU scope showed US fees only).
  const euWithoutMembers = scope.regions.includes('EU') && !scope.regions.some(isEuMember);
  const coverage = useQuery({
    queryKey: ['charge-coverage'],
    queryFn: fetchChargeCoverage,
    enabled: enabled && euWithoutMembers,
    staleTime: 30 * 60 * 1000,
  });
  const euLists = euWithoutMembers
    ? categories.map(c => ({ c, markets: (coverage.data?.by_category[c] ?? []).filter(isEuMember) }))
    : [];
  const euPairs = euLists.flatMap(({ c, markets }) => markets.slice(0, EU_MEMBERS_SHOWN).map(m => ({ market: m, category: c })));
  const euCounts = euLists.map(({ c, markets }) => ({ c, n: markets.length, loading: coverage.isLoading }));
  const pairs = [...named, ...usPairs, ...euPairs].slice(0, 24);
  const results = useQueries({
    queries: pairs.map(p => ({
      queryKey: ['receipt', p.market, p.category, payers?.join(',') ?? ''],
      queryFn: () => fetchReceipt(p.market, p.category, payers),
      enabled,
      staleTime: 30 * 60 * 1000, // loaded from research and tariffs; changes on a reload, not per visit
    })),
  });
  return { pairs, results, categories, usWithoutStates, usCounts, euWithoutMembers, euCounts };
}

export function FeeBills({ scope, compact = false, collapsible = false, enabled = true, title, onResult }: {
  scope: Scope;
  compact?: boolean;
  /** Each market starts as a one-line summary the reader can open (founder, 2026-12-12: the dashboard's
   *  fees ran to thousands of pixels with every market's lines open). One market alone starts open. */
  collapsible?: boolean;
  enabled?: boolean;
  /** Shown above the bills only when there are some. */
  title?: React.ReactNode;
  /** With this set, an empty result renders nothing and is reported instead (components/scope/
   *  ScopeLawTables FeesForScope), so a page never shows "no fee program" beside stated rates. */
  onResult?: (shown: boolean) => void;
}) {
  const showPending = !compact || scope.horizon === 'strategy';
  const { pairs, results, categories, usWithoutStates, usCounts, euWithoutMembers, euCounts } = useFeeBills(scope, enabled);
  const finding = (usWithoutStates && usCounts.some(u => u.loading)) || (euWithoutMembers && euCounts.some(u => u.loading));
  useEffect(() => {
    if (!finding) onResult?.(pairs.length > 0);
  }, [finding, pairs.length, onResult]);

  // The estimate inputs, one item per category that has typical items.
  const estCats = categories.filter(c => ESTIMATE_ITEMS[c]);
  const [inputs, setInputs] = useState<Record<string, EstimateInput>>({});
  const input = (c: string): EstimateInput => inputs[c] ?? { itemId: ESTIMATE_ITEMS[c][0].id, units: '', grams: '' };
  const itemOf = (c: string): EstimateItem | null => {
    const items = ESTIMATE_ITEMS[c];
    return items ? items.find(i => i.id === input(c).itemId) ?? items[0] : null;
  };
  const estimates: (BillEstimate | null)[] = pairs.map((p, i) => {
    const r = results[i]?.data;
    const it = itemOf(p.category);
    if (!r || !it) return null;
    const units = Number(input(p.category).units.replace(/,/g, ''));
    const g = input(p.category).grams === '' ? it.grams : Number(input(p.category).grams);
    return estimateBill(r, it, units, g);
  });
  const totals = new Map<string, { low: number; high: number; currency: string }>();
  for (const e of estimates) {
    if (!e) continue;
    const t = totals.get(e.currency) ?? { low: 0, high: 0, currency: e.currency };
    t.low += e.low; t.high += e.high;
    totals.set(e.currency, t);
  }

  if (pairs.length === 0) {
    if (onResult) return finding ? <div className="h-16 animate-pulse rounded-lg bg-surface" /> : null;
    if (usWithoutStates && usCounts.some(u => u.loading)) return <p className="text-sm text-ink-subtle">Finding the states with fee programs…</p>;
    if (usWithoutStates) {
      return <p className="text-sm text-ink-muted">No US state has a fee program on record for these products yet.</p>;
    }
    return <p className="text-sm text-ink-subtle">Pick where you sell to see how your fees add up.</p>;
  }

  return (
    <div className="space-y-3">
      {title}
      {estCats.length > 0 && (
        <div className="rounded-lg border border-rule bg-surface p-3 sm:p-4 space-y-2">
          <p className="text-sm text-ink">Estimate a year of fees</p>
          {estCats.map(c => {
            const it = itemOf(c)!;
            const v = input(c);
            const set = (patch: Partial<EstimateInput>) => setInputs(prev => ({ ...prev, [c]: { ...v, ...patch } }));
            return (
              <div key={c} className="grid grid-cols-1 sm:grid-cols-[1fr_7rem_6rem] gap-2 items-end">
                <label className="text-xs text-ink-subtle">
                  {estCats.length > 1 ? `${CATEGORY_LABEL[c]}: item` : 'Item'}
                  <select
                    value={v.itemId}
                    onChange={e => set({ itemId: e.target.value, grams: '' })}
                    className="mt-0.5 block w-full rounded-md border border-rule bg-raised px-2 py-1.5 text-sm text-ink"
                  >
                    {ESTIMATE_ITEMS[c].map(i => <option key={i.id} value={i.id}>{i.label}</option>)}
                  </select>
                </label>
                <label className="text-xs text-ink-subtle">
                  Units a year
                  <input
                    inputMode="numeric"
                    value={v.units}
                    onChange={e => set({ units: e.target.value.replace(/[^\d,]/g, '') })}
                    placeholder="e.g. 1,000,000"
                    className="mt-0.5 block w-full rounded-md border border-rule bg-raised px-2 py-1.5 text-sm text-ink tabular-nums"
                  />
                </label>
                <label className="text-xs text-ink-subtle">
                  Grams each
                  <input
                    inputMode="decimal"
                    value={v.grams}
                    onChange={e => set({ grams: e.target.value.replace(/[^\d.]/g, '') })}
                    placeholder={`${it.grams} typical`}
                    className="mt-0.5 block w-full rounded-md border border-rule bg-raised px-2 py-1.5 text-sm text-ink tabular-nums"
                  />
                </label>
              </div>
            );
          })}
          {totals.size > 0 ? (
            <p className="text-sm text-ink">
              Rough total: <span className="font-mono tabular-nums">{[...totals.values()].map(formatRange).join(' + ')}</span> a year
              <span className="block text-xs text-ink-subtle mt-0.5">
                From published tariffs and schedules, at {estCats.length > 1 ? 'these items’' : 'this item’s'} weight. Fees in
                force today only; rates read from law text and fees you collect from customers aren&apos;t included. A SKU
                analysis does this for every SKU, from your actual specs and volumes.
              </span>
            </p>
          ) : (
            <p className="text-xs text-ink-subtle">
              Enter how many you sell a year. Weights default to a typical item; use your own for a closer figure.
            </p>
          )}
        </div>
      )}

      {pairs.map((p, i) => {
        const q = results[i];
        return (
          <Bill
            key={`${p.market}-${p.category}`}
            title={`${marketLabel(p.market)} · ${CATEGORY_LABEL[p.category] ?? p.category}`}
            market={p.market}
            category={p.category}
            receipt={q.data}
            loading={q.isLoading}
            error={q.isError}
            compact={compact}
            showPending={showPending}
            estimate={estimates[i]}
            collapsible={collapsible && pairs.length > 1}
            estimating={totals.size > 0}
          />
        );
      })}
      {usCounts.filter(u => u.n > US_STATES_SHOWN).map(u => (
        <p key={u.c} className="text-xs text-ink-subtle">
          {u.n - US_STATES_SHOWN} more US states have a program on record for {CATEGORY_LABEL[u.c]?.toLowerCase()}. Pick states to see their bills.
        </p>
      ))}
      {euCounts.filter(u => u.n > EU_MEMBERS_SHOWN).map(u => (
        <p key={`eu-${u.c}`} className="text-xs text-ink-subtle">
          {u.n - EU_MEMBERS_SHOWN} more EU countries have published {CATEGORY_LABEL[u.c]?.toLowerCase()} fees. Pick countries to see their bills.
        </p>
      ))}
      <p className="text-xs text-ink-subtle">
        Rates are per unit of material or item, as each source publishes them.
        {usWithoutStates && ' Across the US, fees are set state by state; these are the states with a program on record.'}
        {euWithoutMembers && ' In the EU, fees are set country by country; these are the member states with published fees.'}
      </p>
    </div>
  );
}

function Bill({ title, market, category, receipt, loading, error, compact, showPending, estimate, estimating, collapsible = false }: {
  title: string; market: string; category: string; receipt?: Receipt; loading: boolean; error: boolean; compact: boolean;
  showPending: boolean; estimate: BillEstimate | null; estimating: boolean; collapsible?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const head = <h4 className="font-serif text-base text-ink">{title}</h4>;
  if (loading) return <div className="rounded-lg border border-rule bg-surface p-3">{head}<p className="text-sm text-ink-subtle mt-1">Loading the fees…</p></div>;
  if (error || !receipt) return <div className="rounded-lg border border-rule bg-surface p-3">{head}<p className="text-sm text-ink-subtle mt-1">The fees didn&apos;t load. Try again shortly.</p></div>;

  const s = receipt.sections;
  const costs = s.costs;
  const empty = (['costs', 'contingent', 'pass_through', 'upcoming', 'paid_by_others'] as ReceiptSection[])
    .every(k => s[k].length === 0);
  const cat = (CATEGORY_LABEL[category] ?? category).toLowerCase();

  // Collapsed: the market, what its fees come to in one line, and the estimate if there is one.
  if (collapsible && !open) {
    const summary = [
      costs.length ? `${costs.length} ${costs.length === 1 ? 'fee you pay' : 'fees you pay'}` : null,
      ...(['contingent', 'pass_through', 'upcoming', 'paid_by_others'] as ReceiptSection[])
        .filter(k => s[k].length)
        .map(k => `${s[k].length} ${SUMMARY_NOUN[k]![s[k].length === 1 ? 0 : 1]}`),
    ].filter(Boolean).join(' · ');
    return (
      <button
        type="button"
        aria-expanded={false}
        onClick={() => setOpen(true)}
        className="flex w-full items-start gap-3 rounded-lg border border-rule bg-surface p-3 text-left hover:bg-action-tint sm:px-4"
      >
        <span aria-hidden className="pt-1 text-xs text-ink-subtle">▶</span>
        <span className="min-w-0 flex-1">
          {head}
          <span className="mt-0.5 block text-xs text-ink-subtle">
            {summary || (receipt.program?.summary ?? 'No fee on record yet')}
          </span>
        </span>
        {estimate && (
          <span className="shrink-0 font-mono text-sm text-ink tabular-nums">
            {formatRange(estimate)}<span className="text-ink-subtle"> /yr</span>
          </span>
        )}
      </button>
    );
  }

  return (
    <div className="rounded-lg border border-rule bg-surface p-3 sm:p-4">
      <div className="flex items-baseline justify-between gap-3">
        {collapsible ? (
          <button type="button" aria-expanded onClick={() => setOpen(false)} className="flex items-baseline gap-3 text-left">
            <span aria-hidden className="inline-block rotate-90 text-xs text-ink-subtle">▶</span>
            {head}
          </button>
        ) : head}
        {estimate ? (
          <span className="shrink-0 font-mono text-sm text-ink tabular-nums">
            {formatRange(estimate)}<span className="text-ink-subtle"> /yr</span>
          </span>
        ) : null}
      </div>
      {/* No official rate for this item, or none published at all: say we're watching, offer alerts. */}
      {((estimating && !estimate) || (!estimating && !costs.some(isPricedCost))) && (
        <NoRateYet market={market} category={category} label={title} item={estimating} />
      )}
      {estimate?.approximate && (
        <p className="text-xs text-ink-subtle">Uses a general material rate; the program has no rate for this exact form.</p>
      )}
      {estimate?.flatOnly && (
        <p className="text-xs text-ink-subtle">Flat fee only; no per-item rate is set yet.</p>
      )}
      {estimate && estimate.cities.length > 0 && (
        <p className="text-xs text-ink-subtle">
          Plus fees that apply only to sales in {estimate.cities.map(cityName).join(', ')}, not included.
        </p>
      )}

      <Status program={receipt.program} frame={receipt.frame} />
      {!receipt.program && empty && <LawFallback laws={receipt.laws} cat={cat} />}
      {showPending && receipt.laws.pending > 0 && (
        <p className="text-xs text-ink-muted mt-1">
          {receipt.laws.pending} bill{receipt.laws.pending === 1 ? '' : 's'} on {cat} moved here in the past year
          {!compact && receipt.laws.pending_bills.length > 0 && (
            <>: {receipt.laws.pending_bills.map(b => b.bill_number || b.title).filter(Boolean).join(', ')}</>
          )}
          .
        </p>
      )}

      {empty ? null : compact ? (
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
              {receipt.superseded_by_tariffs} rate{receipt.superseded_by_tariffs === 1 ? '' : 's'} from law text or illustrative
              {' '}schedules left out where a published tariff covers the same fee.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

const isPricedCost = (l: ChargeLine) => l.amount != null || l.amount_max != null;

/** "No rate for this item yet": what we're doing about it, and alerts for this market and topic. The
 *  alerts are today's bill alerts (new laws, status changes, deadlines) for the market and the
 *  category's materials. */
function NoRateYet({ market, category, label, item }: { market: string; category: string; label: string; item: boolean }) {
  const [open, setOpen] = useState(false);
  const us = market.startsWith('US-');
  return (
    <div className="mt-1">
      <p className="text-sm text-ink-muted">
        {item ? 'No rate for this item yet.' : 'No published rate yet.'} We regularly check for pending updates.{' '}
        <button type="button" onClick={() => setOpen(o => !o)} className="text-action hover:underline">
          {open ? 'Hide' : `Get alerts on ${label.replace(' · ', ' ').toLowerCase().replace(/^\w/, c => c.toUpperCase())}`}
        </button>
      </p>
      {open && (
        <div className="mt-2 rounded-md border border-rule bg-raised p-3">
          <SubscribeForm
            prefill={{
              usStates: us ? [market.slice(3)] : undefined,
              regions: us ? undefined : [market.split('-')[0]],
              materials: CATEGORY_MATERIALS[category],
            }}
          />
        </div>
      )}
    </div>
  );
}

/** The program's one dated sentence, and the EU frame under it for member states. */
function Status({ program, frame }: { program: FeeProgram | null; frame: FeeProgram | null }) {
  if (!program && !frame) return null;
  return (
    <div className="mt-1 space-y-1">
      {program && (
        <p className="text-sm text-ink-muted">
          {program.summary}{' '}
          <span className="text-xs text-ink-subtle whitespace-nowrap">
            · {checkedLabel(program)}
            {program.source_url && (
              <>
                {' · '}
                <a href={program.source_url} target="_blank" rel="noopener noreferrer" className="text-action hover:underline">Source</a>
              </>
            )}
          </span>
        </p>
      )}
      {frame && (
        <p className="text-xs text-ink-subtle">
          EU: {frame.summary}
        </p>
      )}
    </div>
  );
}

/** No program on record: say what the law records show, so the bill is never a bare "not researched". */
function LawFallback({ laws, cat }: { laws: Receipt['laws']; cat: string }) {
  const parts: string[] = [];
  if (laws.enacted) parts.push(`${laws.enacted} law${laws.enacted === 1 ? '' : 's'} in force on ${cat}`);
  if (laws.pending) parts.push(`${laws.pending} bill${laws.pending === 1 ? '' : 's'} moving`);
  return (
    <p className="text-sm text-ink-muted mt-1">
      {parts.length
        ? `No producer fee on record. Atlas tracks ${parts.join(' and ')} here; none sets a published fee yet.`
        : `Atlas has no producer fee law on record for ${cat} here.`}
    </p>
  );
}

function checkedLabel(p: FeeProgram): string {
  if (p.confidence === 'unverified') return 'Not re-checked yet';
  const d = fmtDate(p.checked_on);
  return p.stale ? `Checked ${d}; may be out of date` : `Checked ${d}`;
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
const CITY_NAMES: Record<string, string> = {
  TUEBINGEN: 'Tübingen', BC: 'British Columbia', ON: 'Ontario', QC: 'Quebec', AB: 'Alberta',
};
const cityName = (code: string) =>
  CITY_NAMES[code] ?? code.split(/[-_ ]/).map(w => w.charAt(0) + w.slice(1).toLowerCase()).join(' ');
const fmtDate = (iso: string) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

'use client';
// Scope tables that work for every product stream, read from the public bill list and the stated fee
// rates. The cited producer table and the Design Guide cover packaging; these cover the rest, so
// electronics, batteries, textiles and the others get a scope-specific view too. Used by /dashboard
// and /producer-check.
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/components/auth/AuthContext';
import { useScope } from '@/components/scope/ScopeContext';
import { regionLabel } from '@/components/insights/RegionFilter';
import { fetchFeeAmounts } from '@/lib/api';
import { perTonneEquivalent } from '@/lib/producerCharges';
import { useBills } from '@/hooks/useBills';
import { inScope, type Scope } from '@/lib/scope';
import { FeeBills, useFeeBills } from '@/components/producer/FeeBills';
import { billHref, formatInstrumentType, formatStatusLabel, STATE_NAMES } from '@/lib/utils';
import { formatCount } from '@/lib/format';
import type { BillSummary, FeeAmountRow } from '@/lib/types';

export const IN_FORCE = new Set(['enacted', 'active']);

/**
 * The scope's laws, from the one bill list every scoped page reads (same query key as Explore, so it is
 * fetched once). The dashboard, Producer Check and the onboarding result all take their laws and fees
 * from here, so they can't disagree about the same scope (review, 2026-12-09: the onboarding said "no
 * fee program" for electronics while the dashboard listed four states' rates).
 */
export function useScopeBills(scope: Scope, apply = true) {
  const { data: bills = [], isPending } = useBills({ ce_relevant: true, limit: 5000, regions: 'all' });
  const mine = useMemo(() => (apply ? bills.filter(b => inScope(b, scope)) : bills), [bills, apply, scope]);
  return { bills, mine, loading: isPending };
}

/** Producer responsibility laws in force: EPR and deposit-return, the laws that make someone the
 *  obligated producer. One definition for the landing card, the dashboard card and the market table. */
export function producerLaws(bills: BillSummary[]): BillSummary[] {
  return bills.filter(b => IN_FORCE.has(b.status ?? '') && instrumentsOf(b).some(i => TAKE_BACK.has(i)));
}

// ── Opening a law in place ──────────────────────────────────────────────────────────────────────
// A page that provides an opener (the dashboard, Producer Check) shows a law in the bill modal over
// the page, so the reader never loses their place (founder, 2026-12-08). Without one, a law links to
// its page as before.
export const BillOpenerContext = createContext<((b: BillSummary) => void) | null>(null);

/** A law's name as a control: opens the bill modal when the page offers one, else its page. Underlined
 *  so it reads as a link either way. */
export function BillLink({ bill, children, className = '' }: { bill: BillSummary; children: React.ReactNode; className?: string }) {
  const open = useContext(BillOpenerContext);
  const cls = `text-action underline decoration-action/40 underline-offset-2 hover:decoration-action ${className}`;
  if (!open) return <Link href={billHref(bill)} className={cls}>{children}</Link>;
  return (
    <button type="button" onClick={e => { e.stopPropagation(); open(bill); }} className={`text-left ${cls}`}>
      {children}
    </button>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <span aria-hidden className={`inline-block text-xs text-ink-subtle transition-transform duration-150 ${open ? 'rotate-90' : ''}`}>▶</span>
  );
}

// Latest action, else the status date, else when it takes effect (some foreign rows carry only that).
export function activityDate(b: BillSummary): string {
  return b.last_action_date ?? b.status_date ?? b.effective_date ?? '';
}

/** The market a law belongs to: the US state, else the country or bloc. */
export function where(b: BillSummary): string {
  return b.region === 'US' ? STATE_NAMES[b.state] ?? b.state : regionLabel(b.region);
}

// ── Stream-agnostic tables (every product stream, read from the bill list) ─────────────────────
// The cited producer table and the Design Guide cover packaging. These two read the scope's laws
// themselves, so electronics, batteries, textiles and the rest get a dashboard of their own.

const TAKE_BACK = new Set(['epr', 'deposit_return']);
export const instrumentsOf = (b: BillSummary) => (b.instrument_types?.length ? b.instrument_types : b.instrument_type ? [b.instrument_type] : []);
/** A law's main requirement: its first tag other than "other" (the first-tag routing rule). Counting
 *  each law once, under this, is what keeps a table's rows adding up to the number of laws. */
export const mainInstrument = (b: BillSummary) => instrumentsOf(b).find(i => i !== 'other') ?? 'other';

export function ProducerLawsByMarket({ mine, loading, title }: { mine: BillSummary[]; loading: boolean; title?: React.ReactNode }) {
  const { scope } = useScope();
  const rows = useMemo(() => {
    const laws = producerLaws(mine);
    type Market = { key: string; label: string; match: (b: BillSummary) => boolean };
    let markets: Market[] = [];
    for (const r of scope.regions) {
      if (r === 'US' && scope.states.length) {
        for (const st of scope.states) markets.push({ key: `US-${st}`, label: STATE_NAMES[st] ?? st, match: b => b.region === 'US' && b.state === st });
      } else if (r === 'US') {
        // The whole US: one row per state that has such a law (and federal law, if any), most first,
        // rather than a single "United States: 80" row.
        const by = new Map<string, number>();
        for (const b of laws) if (b.region === 'US') by.set(b.state, (by.get(b.state) ?? 0) + 1);
        for (const [st] of [...by.entries()].sort((a, b) => b[1] - a[1])) {
          markets.push({ key: `US-${st}`, label: STATE_NAMES[st] ?? (st === 'US' ? 'United States (federal)' : st), match: b => b.region === 'US' && b.state === st });
        }
      } else {
        markets.push({ key: r, label: regionLabel(r), match: b => b.region === r });
      }
    }
    if (!markets.length) {
      const by = new Map<string, number>();
      for (const b of laws) by.set(b.region, (by.get(b.region) ?? 0) + 1);
      markets = [...by.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8)
        .map(([r]) => ({ key: r, label: regionLabel(r), match: (b: BillSummary) => b.region === r }));
    }
    return markets.map(m => {
      const list = laws.filter(m.match).sort((a, b) => activityDate(b).localeCompare(activityDate(a)));
      return { key: m.key, label: m.label, n: list.length, list, latest: list[0] ?? null };
    });
  }, [mine, scope.regions, scope.states]);
  // A market's row opens to list its laws; each law opens in place (founder, 2026-12-08).
  const [openRow, setOpenRow] = useState<string | null>(null);

  if (loading) return <div className="h-40 animate-pulse rounded-lg bg-surface" />;
  // Nothing in force in any market: no table of zeros under a bare heading.
  if (!rows.some(r => r.n > 0)) return null;
  return (
    <div className="space-y-2">
      {title}
      {/* Phones: one card per market (a three-column table ran off a 375px screen). */}
      <ul className="divide-y divide-rule rounded-lg border border-rule sm:hidden">
        {rows.map(r => {
          const isOpen = openRow === r.key;
          return (
            <li key={r.key} className="px-3 py-2.5">
              <button
                type="button"
                disabled={!r.n}
                aria-expanded={r.n ? isOpen : undefined}
                onClick={() => setOpenRow(isOpen ? null : r.key)}
                className="flex w-full items-baseline justify-between gap-3 text-left"
              >
                <span className="inline-flex items-center gap-2 text-sm text-ink">
                  {r.n ? <Chevron open={isOpen} /> : <span className="w-3" />}
                  {r.label}
                </span>
                <span className="shrink-0 text-sm tabular-nums text-ink">
                  {formatCount(r.n)} <span className="text-xs text-ink-subtle">in force</span>
                </span>
              </button>
              {isOpen && (
                <ul className="mt-2 space-y-2 pl-5">
                  {r.list.map(b => (
                    <li key={b.id} className="text-sm">
                      <BillLink bill={b} className="line-clamp-2">{b.title ?? b.bill_number ?? 'A law'}</BillLink>
                      <p className="mt-0.5 text-xs text-ink-subtle">
                        {formatStatusLabel(b.status)}{activityDate(b) ? ` · ${activityDate(b).slice(0, 4)}` : ''}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
      <div className="hidden overflow-x-auto rounded-lg border border-rule sm:block">
        <table className="w-full text-sm">
          <thead className="bg-surface text-left text-xs text-ink-subtle">
            <tr>
              <th className="px-3 py-2 font-medium">Market</th>
              <th className="px-3 py-2 text-right font-medium">EPR and take-back laws in force</th>
              <th className="px-3 py-2 font-medium">Most recent</th>
            </tr>
          </thead>
          {rows.map(r => {
            const isOpen = openRow === r.key;
            return (
              <tbody key={r.key} className="border-t border-rule first:border-t-0">
                <tr
                  onClick={r.n ? () => setOpenRow(isOpen ? null : r.key) : undefined}
                  className={r.n ? 'cursor-pointer hover:bg-surface' : ''}
                >
                  <td className="px-3 py-2 text-ink">
                    {r.n ? (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={e => { e.stopPropagation(); setOpenRow(isOpen ? null : r.key); }}
                        className="inline-flex items-center gap-2 text-left"
                      >
                        <Chevron open={isOpen} />
                        {r.label}
                      </button>
                    ) : (
                      <span className="pl-5">{r.label}</span>
                    )}
                  </td>
                  <td className="px-3 py-2 text-right tabular-nums text-ink">{formatCount(r.n)}</td>
                  <td className="px-3 py-2 text-ink-muted">
                    {r.latest ? <BillLink bill={r.latest}>{shortTitle(r.latest)}</BillLink> : 'None tracked'}
                  </td>
                </tr>
                {isOpen && (
                  <tr>
                    <td colSpan={3} className="bg-surface/60 px-3 pb-3 pt-1">
                      <ul className="divide-y divide-rule rounded-md border border-rule bg-raised">
                        {r.list.map(b => (
                          <li key={b.id} className="px-3 py-2">
                            <BillLink bill={b} className="line-clamp-2">{b.title ?? b.bill_number ?? 'A law'}</BillLink>
                            <p className="mt-0.5 text-xs text-ink-subtle">
                              {b.region === 'US' && b.bill_number ? `${b.bill_number} · ` : ''}
                              {formatStatusLabel(b.status)}
                              {activityDate(b) ? ` · ${activityDate(b).slice(0, 4)}` : ''}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                )}
              </tbody>
            );
          })}
        </table>
      </div>
      <p className="text-xs text-ink-subtle">
        Counts laws in force that set up producer responsibility or a deposit. Who the obligated producer is in
        each market, and what it costs per SKU, is what a SKU analysis confirms.
      </p>
    </div>
  );
}

const INSTRUMENT_ASK: Record<string, string> = {
  epr: 'Fund or run collection and recycling',
  deposit_return: 'Charge a refundable deposit',
  recycled_content: 'Use a minimum share of recycled material',
  right_to_repair: 'Make parts, tools and repair information available',
  labeling: 'Mark materials, recyclability or disposal',
  disposal_ban: 'Keep it out of landfill and incineration',
  product_ban: 'Stop selling or handing out the banned items',
  incentives: 'Grants, tax credits or purchasing preferences',
  organics_diversion: 'Divert organic waste',
  sharing: 'Allow, license or fund shared cars, bikes and other products',
  waste_shipment: 'Conditions on shipping waste across borders',
  preemption: 'Limits on what local rules can require',
  chemical_restriction: 'Keep restricted substances out of the product',
  budget: 'Public funding for collection and recycling programs',
  other: 'Other obligations, such as bans, reporting and procurement rules',
};

// Each law in force counted once, under its main requirement, so the rows add up to the total above
// them (founder, 2026-12-12: a law with three tags used to count three times, so the table read 134
// laws where the scope had far fewer). The producer-responsibility share is named in the same line, so
// it reconciles with the dashboard's "Laws in force" card.
export function RulesByInstrument({ mine, loading }: { mine: BillSummary[]; loading: boolean }) {
  const inForce = useMemo(() => mine.filter(b => IN_FORCE.has(b.status ?? '')), [mine]);
  const producer = useMemo(() => producerLaws(mine).length, [mine]);
  const rows = useMemo(() => {
    const by = new Map<string, BillSummary[]>();
    for (const b of inForce) {
      const i = mainInstrument(b);
      if (!by.has(i)) by.set(i, []);
      by.get(i)!.push(b);
    }
    return [...by.entries()]
      .map(([i, list]) => ({
        i,
        n: list.length,
        regions: new Set(list.map(b => b.region)).size,
        latest: list.slice().sort((a, b) => activityDate(b).localeCompare(activityDate(a)))[0],
      }))
      // "Other" last: it's the remainder, not a requirement of its own.
      .sort((a, b) => Number(a.i === 'other') - Number(b.i === 'other') || b.n - a.n);
  }, [inForce]);

  if (loading) return <div className="h-40 animate-pulse rounded-lg bg-surface" />;
  if (!rows.length) return <p className="text-sm text-ink-muted">No laws in force for your products and markets yet.</p>;
  return (
    <>
    <p className="text-sm text-ink">
      <span className="font-semibold tabular-nums">{formatCount(inForce.length)}</span>{' '}
      {inForce.length === 1 ? 'law' : 'laws'} in force, each counted once under its main requirement.{' '}
      <span className="text-ink-muted">
        {formatCount(producer)} of them {producer === 1 ? 'sets' : 'set'} up producer responsibility (EPR or a deposit).
      </span>
    </p>
    <ul className="divide-y divide-rule rounded-lg border border-rule sm:hidden">
      {rows.map(r => (
        <li key={r.i} className="space-y-0.5 px-3 py-2.5">
          <p className="flex items-baseline justify-between gap-3">
            <span className="text-sm font-medium text-ink">{formatInstrumentType(r.i)}</span>
            <span className="shrink-0 text-xs tabular-nums text-ink-subtle">{formatCount(r.n)} in force · {formatCount(r.regions)} {r.regions === 1 ? 'region' : 'regions'}</span>
          </p>
          <p className="text-sm text-ink-muted">{INSTRUMENT_ASK[r.i] ?? ''}</p>
          <p className="text-xs"><BillLink bill={r.latest}>{shortTitle(r.latest)}</BillLink></p>
        </li>
      ))}
    </ul>
    <div className="hidden overflow-x-auto rounded-lg border border-rule sm:block">
      <table className="w-full text-sm">
        <thead className="bg-surface text-left text-xs text-ink-subtle">
          <tr>
            <th className="px-3 py-2 font-medium">Rule</th>
            <th className="px-3 py-2 font-medium">What it asks</th>
            <th className="px-3 py-2 text-right font-medium">Laws in force</th>
            <th className="px-3 py-2 text-right font-medium">Regions</th>
            <th className="px-3 py-2 font-medium">Most recent</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-rule">
          {rows.map(r => (
            <tr key={r.i}>
              <td className="px-3 py-2 font-medium text-ink">{formatInstrumentType(r.i)}</td>
              <td className="px-3 py-2 text-ink-muted">{INSTRUMENT_ASK[r.i] ?? '—'}</td>
              <td className="px-3 py-2 text-right tabular-nums text-ink">{formatCount(r.n)}</td>
              <td className="px-3 py-2 text-right tabular-nums text-ink">{formatCount(r.regions)}</td>
              <td className="px-3 py-2 text-ink-muted">
                <BillLink bill={r.latest}>{shortTitle(r.latest)}</BillLink>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}

function shortTitle(b: BillSummary): string {
  const t = b.title ?? b.bill_number ?? 'A law';
  return t.length > 60 ? `${t.slice(0, 59)}…` : t;
}

// ── Fees in your scope ──────────────────────────────────────────────────────────────────────────
// The rates the laws in your scope state, each cited (/compliance/fee-amounts). Statutory rates only:
// where a producer organization sets the tariff in its plan, the law states none, and the table says
// so rather than guessing. Signed out, the API answers a scope of up to 5 regions in full and falls
// back to the US rows for anything wider (app/api/compliance ANON_MAX_REGIONS).

const FEE_KINDS_SHOWN = new Set(['producer_fee', 'registration', 'admin_cost', 'unspecified']);
const FEE_KIND_LABEL: Record<string, string> = {
  producer_fee: 'Producer fee', registration: 'Registration', admin_cost: 'Administrative fee', unspecified: 'Fee',
};
const BASIS_LABEL: Record<string, string> = {
  per_ton: 'per tonne', per_short_ton: 'per short ton', per_lb: 'per lb', per_kg: 'per kg',
  per_unit: 'per unit', flat: 'flat', percent_revenue: 'of revenue',
  eco_modulated: 'eco-modulated', unspecified: '',
};

function rate(r: FeeAmountRow): string {
  if (r.amount == null) return r.basis === 'eco_modulated' ? 'Eco-modulated, set by regulation' : 'Set by regulation';
  const basis = BASIS_LABEL[r.basis ?? 'unspecified'] ?? '';
  // The extractor files every percentage under percent_revenue, including cost-coverage shares ("80% of
  // household packaging costs covered by EPR"), so show the percentage and let the fee line say of what.
  if (r.basis === 'percent_revenue') return `${r.amount}%${percentOf(r)}`;
  let n: string;
  try {
    n = r.currency
      ? new Intl.NumberFormat('en-US', {
          style: 'currency', currency: r.currency, maximumFractionDigits: 2,
          minimumFractionDigits: Number.isInteger(r.amount) ? 0 : 2,
        }).format(r.amount)
      : r.amount.toLocaleString('en-US');
  } catch {
    n = `${r.amount.toLocaleString('en-US')} ${r.currency ?? ''}`.trim();
  }
  const eq = perTonneEquivalent(r.amount, r.basis, r.currency);
  return `${basis ? `${n} ${basis}` : n}${eq ? ` (${eq})` : ''}`;
}

/** What a percentage is a share of, read from the row's own descriptor: the extractor files cost
 *  shares, reimbursement minimums and revenue charges alike under percent_revenue, and a bare "90%"
 *  says none of that (founder, 2026-12-08, on Rhode Island's "minimum 90% of net cost"). */
function percentOf(r: FeeAmountRow): string {
  const t = `${r.material ?? ''} ${r.source_excerpt ?? ''}`.toLowerCase();
  if (/net cost/.test(t)) return ' of net cost';
  if (/revenue|turnover|sales/.test(t)) return ' of revenue';
  if (/cost/.test(t)) return ' of costs';
  return '';
}

/** A market's rates in one line, for its collapsed row: the spread of its most common kind of rate,
 *  in that kind's own unit (never a range across units, which would mislead). */
function rateRange(rows: { r: FeeAmountRow }[]): string | null {
  const by = new Map<string, FeeAmountRow[]>();
  for (const { r } of rows) {
    if (r.amount == null) continue;
    const k = `${r.basis}|${r.currency ?? ''}|${r.basis === 'percent_revenue' ? percentOf(r) : ''}`;
    if (!by.has(k)) by.set(k, []);
    by.get(k)!.push(r);
  }
  const top = [...by.values()].sort((a, b) => b.length - a.length)[0];
  if (!top) return null;
  const amounts = top.map(r => r.amount as number);
  const lo = top[amounts.indexOf(Math.min(...amounts))];
  const hi = top[amounts.indexOf(Math.max(...amounts))];
  if (lo.amount === hi.amount) return rate(lo);
  // "50%–90% of net cost", "€0.07–€120.00 per tonne": the unit once, after the high end.
  const low = rate(lo).replace(/\s.*$/, '');
  return `${low}–${rate(hi)}`;
}

/** The market a law belongs to, in the fee bills' codes: "US-CA", "FR", "EU". */
const marketOf = (b: BillSummary) => (b.region === 'US' ? `US-${b.state}` : b.region);

export function ScopeFees({ mine, loading, title, onResult, scope: scopeProp, exclude }: {
  mine: BillSummary[];
  loading: boolean;
  /** Markets already shown above with their fee bill, which carries the rates their laws state too:
   *  left out here so no market appears twice. */
  exclude?: Set<string>;
  /** The scope to read; defaults to the saved one (the onboarding passes its unsaved answers). */
  scope?: Scope;
  /** Shown above the list only when there is something to list. */
  title?: React.ReactNode;
  /** Told whether anything was listed once the rates have loaded, so a wrapper can hide its section. */
  onResult?: (shown: boolean) => void;
}) {
  const saved = useScope().scope;
  const scope = scopeProp ?? saved;
  const { user, getToken, openAuth } = useAuth();
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const regions = scope.regions.join(',');
  const { data, isPending, isError } = useQuery({
    queryKey: ['scopeFees', regions, user?.uid ?? null],
    queryFn: async () => fetchFeeAmounts({ regions: regions || undefined }, await getToken()),
    staleTime: 10 * 60 * 1000,
  });

  // Grouped by market (biggest first); within a market, laws in force first, then rates with a number.
  const groups = useMemo(() => {
    if (!data) return [];
    const byId = new Map(mine.map(b => [b.id, b]));
    const by = new Map<string, { r: FeeAmountRow; bill: BillSummary }[]>();
    for (const r of data.rows) {
      const bill = byId.get(r.bill_id);
      if (!bill || !FEE_KINDS_SHOWN.has(r.fee_kind)) continue;
      if (exclude?.has(marketOf(bill))) continue;
      const k = where(bill);
      if (!by.has(k)) by.set(k, []);
      by.get(k)!.push({ r, bill });
    }
    return [...by.entries()]
      .map(([market, rows]) => ({
        market,
        rows: rows.sort((a, b) =>
          Number(IN_FORCE.has(b.bill.status ?? '')) - Number(IN_FORCE.has(a.bill.status ?? ''))
          || Number(b.r.amount != null) - Number(a.r.amount != null)),
      }))
      .sort((a, b) => b.rows.length - a.rows.length);
  }, [data, mine, exclude]);
  const total = groups.reduce((n, g) => n + g.rows.length, 0);
  const settled = !(loading || isPending);
  useEffect(() => { if (settled) onResult?.(!isError && total > 0); }, [settled, isError, total, onResult]);

  if (!settled) return <div className="h-32 animate-pulse rounded-lg bg-surface" />;
  if (isError) return <p className="text-sm text-ink-muted">Fees failed to load. Try again shortly.</p>;
  // Inside a wrapper (FeesForScope) an empty list is left out; the wrapper says so once.
  if (total === 0 && onResult && !data?.teaser) return null;
  return (
    <div className="space-y-3">
      {title}
      {data?.teaser && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-rule bg-surface p-3 text-sm text-ink-muted">
          <span>Signed out, fees show for up to 5 markets at a time, so this shows the US only. A free account shows every market you sell in.</span>
          <button type="button" onClick={openAuth} className="font-semibold text-action hover:underline">Sign in</button>
        </div>
      )}
      {total === 0 ? (
        <p className="rounded-lg border border-rule bg-raised p-4 text-sm text-ink-muted">
          None of the laws for your products and markets states a fee rate. In most EPR programs the producer
          responsibility organization sets its tariffs in its plan, not in the law; a SKU analysis reads
          those for your products.
        </p>
      ) : (
        <>
          {groups.map(g => {
            // Collapsed to a one-line summary at first (founder, 2026-12-08): a market's rates show when
            // asked for, and a market with a single rate shows it straight away.
            const isOpen = g.rows.length === 1 || !!open[g.market];
            const laws = new Set(g.rows.map(x => x.bill.id)).size;
            const range = rateRange(g.rows);
            const inForce = g.rows.some(x => IN_FORCE.has(x.bill.status ?? ''));
            return (
              <div key={g.market} className="overflow-hidden rounded-lg border border-rule">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  disabled={g.rows.length === 1}
                  onClick={() => setOpen(o => ({ ...o, [g.market]: !o[g.market] }))}
                  className="flex w-full items-start gap-3 bg-surface px-3 py-2.5 text-left enabled:hover:bg-action-tint"
                >
                  {g.rows.length > 1 && <span className="pt-0.5"><Chevron open={isOpen} /></span>}
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-ink">{g.market}</span>
                    <span className="mt-0.5 block text-xs text-ink-subtle">
                      {formatCount(g.rows.length)} stated {g.rows.length === 1 ? 'rate' : 'rates'} in{' '}
                      {formatCount(laws)} {laws === 1 ? 'law' : 'laws'}
                      {!inForce && ' (none in force yet)'}
                      {!isOpen && ' · Expand to see them'}
                    </span>
                  </span>
                  {range && !isOpen && (
                    <span className="max-w-[45%] shrink-0 text-right font-mono text-sm font-semibold tabular-nums text-ink">{range}</span>
                  )}
                </button>
                {isOpen && (
                  <ul className="divide-y divide-rule border-t border-rule">
                    {g.rows.map(({ r, bill }, i) => {
                      const label = `${FEE_KIND_LABEL[r.fee_kind] ?? 'Fee'}${r.material ? `: ${r.material}` : ''}`;
                      return (
                        <FeeRow key={`${r.bill_id}-${i}`} bill={bill}>
                          <div className="min-w-0 flex-1">
                            <p className="line-clamp-2 text-sm text-ink" title={label}>{label}</p>
                            <p className="mt-0.5 truncate text-xs text-ink-subtle">
                              <span className="text-action underline decoration-action/40 underline-offset-2">{shortTitle(bill)}</span>
                              {!IN_FORCE.has(bill.status ?? '') && <> · {formatStatusLabel(bill.status)}</>}
                            </p>
                          </div>
                          <p className={`max-w-[42%] shrink-0 text-right font-mono text-sm tabular-nums ${r.amount == null ? 'text-ink-subtle' : 'font-semibold text-ink'}`}>
                            {rate(r)}
                          </p>
                        </FeeRow>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
          <p className="text-xs text-ink-subtle">
            Each rate is from the law&apos;s own text. Producer-organization tariffs are set outside the law and
            aren&apos;t here; Producer Check shows the published tariffs where we have them.
          </p>
        </>
      )}
    </div>
  );
}

/** One fee line, the whole row a control that opens its law (in place when the page offers it). */
function FeeRow({ bill, children }: { bill: BillSummary; children: React.ReactNode }) {
  const open = useContext(BillOpenerContext);
  const cls = 'flex w-full items-start gap-3 px-3 py-2.5 text-left hover:bg-surface';
  return (
    <li>
      {open ? (
        <button type="button" onClick={() => open(bill)} className={cls}>{children}</button>
      ) : (
        <Link href={billHref(bill)} className={cls}>{children}</Link>
      )}
    </li>
  );
}

// ── Fees for a scope, one block for every page ──────────────────────────────────────────────────
// The onboarding result, Producer Check and the dashboard all show this, so the same scope shows the
// same fees everywhere: the published program tariffs where Atlas holds them (FeeBills, with the
// estimator), then every rate the scope's laws state (ScopeFees). Either part is left out when it has
// nothing; when both are empty the block says so in one line, or shows nothing at all (`quiet`).

export function FeesForScope({
  scope, mine, loading, compact = false, enabled = true, quiet = false, heading = 'h2',
}: {
  scope: Scope;
  mine: BillSummary[];
  loading: boolean;
  compact?: boolean;
  enabled?: boolean;
  /** Render nothing at all when neither source has a fee (no heading, no line). */
  quiet?: boolean;
  heading?: 'h2' | 'h3';
}) {
  const [tariffs, setTariffs] = useState<boolean | null>(null);
  const [stated, setStated] = useState<boolean | null>(null);
  // One entry per market (founder, 2026-12-12): a market with a fee bill above isn't repeated in the
  // law-stated list, because its bill already carries those rates. Same cached queries as FeeBills.
  const { pairs } = useFeeBills(scope, enabled);
  const billed = useMemo(() => new Set(pairs.map(p => p.market)), [pairs]);
  const H = heading;
  const h = heading === 'h2' ? 'font-serif text-lg text-ink' : 'font-serif text-base text-ink';
  const none = tariffs === false && stated === false;
  if (none && quiet) return null;
  return (
    <div className="space-y-5">
      <FeeBills
        scope={scope}
        compact={compact}
        collapsible={!compact}
        enabled={enabled}
        onResult={setTariffs}
        title={<H className={h}>How your fees add up</H>}
      />
      <ScopeFees
        scope={scope}
        mine={mine}
        loading={loading}
        onResult={setStated}
        exclude={billed}
        title={<H className={h}>{billed.size ? 'Rates stated in law, other markets' : 'Fees the laws state'}</H>}
      />
      {none && (
        <p className="text-sm text-ink-muted">
          No fee is published or stated in law for your products and markets yet. In most programs the
          producer responsibility organization sets its fees in its plan; a SKU analysis reads those for you.
        </p>
      )}
    </div>
  );
}

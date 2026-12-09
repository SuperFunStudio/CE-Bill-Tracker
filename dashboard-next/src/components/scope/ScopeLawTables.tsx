'use client';
// Scope tables that work for every product stream, read from the public bill list and the stated fee
// rates. The cited producer table and the Design Guide cover packaging; these cover the rest, so
// electronics, batteries, textiles and the others get a scope-specific view too. Used by /dashboard
// and /producer-check.
import { createContext, useContext, useMemo, useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/components/auth/AuthContext';
import { useScope } from '@/components/scope/ScopeContext';
import { regionLabel } from '@/components/insights/RegionFilter';
import { fetchFeeAmounts } from '@/lib/api';
import { billHref, formatInstrumentType, formatStatusLabel, STATE_NAMES } from '@/lib/utils';
import { formatCount } from '@/lib/format';
import type { BillSummary, FeeAmountRow } from '@/lib/types';

export const IN_FORCE = new Set(['enacted', 'active']);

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
const instrumentsOf = (b: BillSummary) => (b.instrument_types?.length ? b.instrument_types : b.instrument_type ? [b.instrument_type] : []);

export function ProducerLawsByMarket({ mine, loading }: { mine: BillSummary[]; loading: boolean }) {
  const { scope } = useScope();
  const rows = useMemo(() => {
    const laws = mine.filter(b => IN_FORCE.has(b.status ?? '') && instrumentsOf(b).some(i => TAKE_BACK.has(i)));
    type Market = { key: string; label: string; match: (b: BillSummary) => boolean };
    let markets: Market[] = [];
    for (const r of scope.regions) {
      if (r === 'US' && scope.states.length) {
        for (const st of scope.states) markets.push({ key: `US-${st}`, label: STATE_NAMES[st] ?? st, match: b => b.region === 'US' && b.state === st });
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
  return (
    <div className="space-y-2">
      <div className="overflow-x-auto rounded-lg border border-rule">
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
        each market, and what it costs, is what an Exposure Estimate confirms.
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
  incentives: 'Grants, tax credits or purchasing preferences',
  organics_diversion: 'Divert organic waste',
  waste_shipment: 'Conditions on shipping waste across borders',
  preemption: 'Limits on what local rules can require',
};

export function RulesByInstrument({ mine, loading }: { mine: BillSummary[]; loading: boolean }) {
  const rows = useMemo(() => {
    const by = new Map<string, BillSummary[]>();
    for (const b of mine) {
      if (!IN_FORCE.has(b.status ?? '')) continue;
      for (const i of instrumentsOf(b)) {
        if (i === 'other') continue;
        if (!by.has(i)) by.set(i, []);
        by.get(i)!.push(b);
      }
    }
    return [...by.entries()]
      .map(([i, list]) => ({
        i,
        n: list.length,
        regions: new Set(list.map(b => b.region)).size,
        latest: list.slice().sort((a, b) => activityDate(b).localeCompare(activityDate(a)))[0],
      }))
      .sort((a, b) => b.n - a.n);
  }, [mine]);

  if (loading) return <div className="h-40 animate-pulse rounded-lg bg-surface" />;
  if (!rows.length) return <p className="text-sm text-ink-muted">No laws in force for your products and markets yet.</p>;
  return (
    <div className="overflow-x-auto rounded-lg border border-rule">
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
  per_ton: 'per tonne', per_unit: 'per unit', flat: 'flat', percent_revenue: 'of revenue',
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
  return basis ? `${n} ${basis}` : n;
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

export function ScopeFees({ mine, loading }: { mine: BillSummary[]; loading: boolean }) {
  const { scope } = useScope();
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
  }, [data, mine]);
  const total = groups.reduce((n, g) => n + g.rows.length, 0);

  if (loading || isPending) return <div className="h-32 animate-pulse rounded-lg bg-surface" />;
  if (isError) return <p className="text-sm text-ink-muted">Fees failed to load. Try again shortly.</p>;
  return (
    <div className="space-y-3">
      {data?.teaser && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-rule bg-surface p-3 text-sm text-ink-muted">
          <span>Signed out, fees show for up to 5 markets at a time, so this shows the US only. A free account shows every market you sell in.</span>
          <button type="button" onClick={openAuth} className="font-semibold text-action hover:underline">Sign in</button>
        </div>
      )}
      {total === 0 ? (
        <p className="rounded-lg border border-rule bg-raised p-4 text-sm text-ink-muted">
          None of the laws for your products and markets states a fee rate. In most EPR programs the producer
          responsibility organization sets its tariffs in its plan, not in the law; an Exposure Estimate reads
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

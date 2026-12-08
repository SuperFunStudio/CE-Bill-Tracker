'use client';
// Scope tables that work for every product stream, read from the public bill list and the stated fee
// rates. The cited producer table and the Design Guide cover packaging; these cover the rest, so
// electronics, batteries, textiles and the others get a scope-specific view too. Used by /dashboard
// and /producer-check.
import { useMemo, useState } from 'react';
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
      const list = laws.filter(m.match);
      const latest = list.slice().sort((a, b) => activityDate(b).localeCompare(activityDate(a)))[0] ?? null;
      return { key: m.key, label: m.label, n: list.length, latest };
    });
  }, [mine, scope.regions, scope.states]);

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
          <tbody className="divide-y divide-rule">
            {rows.map(r => (
              <tr key={r.key}>
                <td className="px-3 py-2 text-ink">{r.label}</td>
                <td className="px-3 py-2 text-right tabular-nums text-ink">{formatCount(r.n)}</td>
                <td className="px-3 py-2 text-ink-muted">
                  {r.latest ? (
                    <Link href={billHref(r.latest)} className="text-action hover:underline">{shortTitle(r.latest)}</Link>
                  ) : 'None tracked'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-ink-subtle">
        Counts laws in force that set up producer responsibility or a deposit. Who the obligated producer is in
        each market, and what it costs, is what an Exposure Snapshot confirms.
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
  if (!rows.length) return <p className="text-sm text-ink-muted">No laws in force in your scope yet.</p>;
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
                <Link href={billHref(r.latest)} className="text-action hover:underline">{shortTitle(r.latest)}</Link>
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
  if (r.basis === 'percent_revenue') return `${r.amount}%`;
  let n: string;
  try {
    n = r.currency
      ? new Intl.NumberFormat('en-US', { style: 'currency', currency: r.currency, maximumFractionDigits: 2 }).format(r.amount)
      : r.amount.toLocaleString('en-US');
  } catch {
    n = `${r.amount.toLocaleString('en-US')} ${r.currency ?? ''}`.trim();
  }
  return basis ? `${n} ${basis}` : n;
}

export function ScopeFees({ mine, loading }: { mine: BillSummary[]; loading: boolean }) {
  const { scope } = useScope();
  const { user, getToken, openAuth } = useAuth();
  const [all, setAll] = useState(false);
  const regions = scope.regions.join(',');
  const { data, isPending, isError } = useQuery({
    queryKey: ['scopeFees', regions, user?.uid ?? null],
    queryFn: async () => fetchFeeAmounts({ regions: regions || undefined }, await getToken()),
    staleTime: 10 * 60 * 1000,
  });

  const rows = useMemo(() => {
    if (!data) return [];
    const byId = new Map(mine.map(b => [b.id, b]));
    return data.rows
      .filter(r => byId.has(r.bill_id) && FEE_KINDS_SHOWN.has(r.fee_kind))
      .map(r => ({ r, bill: byId.get(r.bill_id)! }))
      .sort((a, b) =>
        Number(IN_FORCE.has(b.bill.status ?? '')) - Number(IN_FORCE.has(a.bill.status ?? ''))
        || Number(b.r.amount != null) - Number(a.r.amount != null)
        || where(a.bill).localeCompare(where(b.bill)));
  }, [data, mine]);
  const marketsWithFees = new Set(rows.map(x => where(x.bill)));
  const shown = all ? rows : rows.slice(0, 8);

  if (loading || isPending) return <div className="h-32 animate-pulse rounded-lg bg-surface" />;
  if (isError) return <p className="text-sm text-ink-muted">Fees failed to load. Try again shortly.</p>;
  return (
    <div className="space-y-2">
      {data?.teaser && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-rule bg-surface p-3 text-sm text-ink-muted">
          <span>Signed out, fees show for up to 5 markets at a time, so this shows the US only. A free account shows every market in your scope.</span>
          <button type="button" onClick={openAuth} className="font-semibold text-action hover:underline">Sign in</button>
        </div>
      )}
      {rows.length === 0 ? (
        <p className="rounded-lg border border-rule bg-raised p-4 text-sm text-ink-muted">
          None of the laws in your scope states a fee rate. In most EPR systems the producer organization sets
          its tariffs in its plan, not in the law; an Exposure Snapshot reads those for your products.
        </p>
      ) : (
        <>
          <div className="overflow-x-auto rounded-lg border border-rule">
            <table className="w-full text-sm">
              <thead className="bg-surface text-left text-xs text-ink-subtle">
                <tr>
                  <th className="px-3 py-2 font-medium">Market</th>
                  <th className="px-3 py-2 font-medium">Fee</th>
                  <th className="px-3 py-2 font-medium">Rate</th>
                  <th className="px-3 py-2 font-medium">Law</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {shown.map(({ r, bill }, i) => (
                  <tr key={`${r.bill_id}-${i}`}>
                    <td className="px-3 py-2 text-ink">{where(bill)}</td>
                    <td className="px-3 py-2 text-ink-muted">
                      {FEE_KIND_LABEL[r.fee_kind] ?? 'Fee'}{r.material ? `: ${r.material}` : ''}
                    </td>
                    <td className="px-3 py-2 tabular-nums text-ink">{rate(r)}</td>
                    <td className="px-3 py-2">
                      <Link href={billHref(bill)} className="text-action hover:underline">{shortTitle(bill)}</Link>
                      {!IN_FORCE.has(bill.status ?? '') && <span className="ml-1 text-xs text-ink-subtle">({formatStatusLabel(bill.status)})</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-xs text-ink-subtle">
              {formatCount(rows.length)} stated {rows.length === 1 ? 'rate' : 'rates'} across {formatCount(marketsWithFees.size)}{' '}
              {marketsWithFees.size === 1 ? 'market' : 'markets'}, each from the law&apos;s own text. Producer-organization
              tariffs are set outside the law and aren&apos;t here.
            </p>
            {rows.length > 8 && (
              <button type="button" onClick={() => setAll(a => !a)} className="text-sm text-action hover:underline">
                {all ? 'Show fewer' : `Show all ${formatCount(rows.length)}`}
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

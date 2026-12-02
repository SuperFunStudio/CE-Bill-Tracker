'use client';
/**
 * "What it can cost" for the members' Design Guide: penalties, fees and eco-modulation that the laws
 * behind the current view set, grouped per market. Law-level facts auto-extracted from the law text
 * (app/synthesis/design_costs.py), so they're labelled that way: a penalty is the law's maximum for
 * any violation, not necessarily a design violation.
 */
import { useState } from 'react';
import { jurisdictionLabel, type CostLaw, type GuideCosts } from '@/lib/designGuide';
import { lawName } from './lawName';
import { formatCount } from '@/lib/format';

const MARKET_PREVIEW = 8;
const FEE_PREVIEW = 3;

export const PER: Record<string, string> = { day: 'per day', violation: 'per violation', unit: 'per unit' };
const BASIS: Record<string, string> = {
  per_ton: 'per tonne',
  per_unit: 'per unit',
  flat: 'flat',
  per_violation: 'per violation',
  per_capita: 'per capita',
};

export function money(amount: number, currency: string | null): string {
  if (currency && /^[A-Z]{3}$/.test(currency)) {
    try {
      return new Intl.NumberFormat('en', { style: 'currency', currency, maximumFractionDigits: amount < 10 ? 2 : 0 }).format(amount);
    } catch {
      /* fall through */
    }
  }
  return `${amount.toLocaleString('en', { maximumFractionDigits: 2 })}${currency ? ` ${currency}` : ''}`;
}

export function feeText(r: NonNullable<CostLaw['fees']>['rates'][number]): string {
  if (r.basis === 'percent_revenue') return `${r.amount}% of revenue`;
  const b = r.basis ? BASIS[r.basis] : undefined;
  return `${money(r.amount, r.currency)}${b && b !== 'flat' ? ` ${b}` : ''}`;
}

/** Highest stated penalty in a market (laws in one jurisdiction share a currency in practice). */
function marketMax(laws: CostLaw[]): string | null {
  let best: CostLaw['penalty'] = null;
  for (const l of laws) {
    const p = l.penalty;
    if (p?.max_amount && (!best?.max_amount || p.max_amount > best.max_amount)) best = p;
  }
  return best?.max_amount ? `penalties up to ${money(best.max_amount, best.currency)}${best.per ? ` ${PER[best.per] ?? `per ${best.per}`}` : ''}` : null;
}

/** The cost figures as a stat line: "146 laws set penalties · 78 set fees · 45 vary fees by design".
 *  The "N state a maximum" sub-count is detail, so it lives in the panel header, not here. */
export function CostStats({ costs }: { costs: GuideCosts }) {
  const s = costs.summary;
  const items = [
    { n: s.with_penalty, label: s.with_penalty === 1 ? 'law sets penalties' : 'laws set penalties' },
    { n: s.with_fees, label: s.with_fees === 1 ? 'sets fees' : 'set fees' },
    { n: s.with_eco_modulation, label: s.with_eco_modulation === 1 ? 'varies fees by design' : 'vary fees by design' },
  ];
  return (
    <span>
      {items.map((it, i) => (
        <span key={it.label}>
          {i > 0 && ' · '}
          <span className="text-text-primary font-semibold">{formatCount(it.n)}</span> {it.label}
        </span>
      ))}
    </span>
  );
}

/** Header sentence for the cost panel, the detail layer: the same figures plus the maximum sub-count. */
function costDetail(c: GuideCosts): string {
  const s = c.summary;
  const max = s.with_penalty_amount
    ? ` ${formatCount(s.with_penalty_amount)} of the ${formatCount(s.with_penalty)} with penalties state a maximum amount.`
    : '';
  return `${formatCount(s.laws)} ${s.laws === 1 ? 'law' : 'laws'} in this view.${max}`;
}

export function CostPanel({
  costs,
  marketsSelected,
  expandAll,
  onOpenBill,
}: {
  costs: GuideCosts;
  marketsSelected: boolean;
  expandAll: boolean;
  onOpenBill: (id: number) => void;
}) {
  const [showAll, setShowAll] = useState(false);
  const markets = showAll || expandAll || marketsSelected ? costs.markets : costs.markets.slice(0, MARKET_PREVIEW);
  return (
    <section id="costs" className="rounded-2xl border border-border-default bg-bg-secondary overflow-hidden scroll-mt-24">
      <header className="border-b border-border-default bg-urgency-medium/5 px-5 py-4 space-y-1">
        <h3 className="font-serif text-xl text-text-primary">Penalties and fees</h3>
        <p className="text-text-secondary text-sm"><CostStats costs={costs} /></p>
        <p className="text-meta text-text-muted">
          {costDetail(costs)}{' '}
          {costs.summary.reviewed === 0
            ? 'All figures auto-classified; none reviewed yet. Check the quoted source.'
            : costs.summary.reviewed >= costs.summary.facts
              ? `All ${costs.summary.facts} figures reviewed (✓).`
              : `${costs.summary.reviewed} of ${costs.summary.facts} figures reviewed (✓); the rest are auto-classified. Check the quoted source.`}{' '}
          Penalties are each law&apos;s maximum for any violation, not only design violations.
        </p>
      </header>
      {costs.markets.length === 0 ? (
        <p className="p-5 text-sm text-text-muted">No penalties, fees or fee modulation stated in these laws.</p>
      ) : (
        <div className="divide-y divide-border-default">
          {markets.map(m => (
            <details key={m.jurisdiction} open={expandAll || marketsSelected} className="group px-5 py-3">
              <summary className="cursor-pointer list-none flex flex-wrap items-baseline gap-x-2 text-sm">
                <span className="text-text-muted group-open:rotate-90 transition-transform inline-block">›</span>
                <span className="font-medium text-text-primary">{jurisdictionLabel(m.jurisdiction)}</span>
                <span className="text-text-muted">
                  {m.laws.length} {m.laws.length === 1 ? 'law' : 'laws'}
                  {marketMax(m.laws) && <> · {marketMax(m.laws)}</>}
                </span>
              </summary>
              <ul className="mt-3 space-y-4 pl-4">
                {m.laws.map(l => (
                  <CostLawRow key={l.bill_id} law={l} expandAll={expandAll} onOpenBill={onOpenBill} />
                ))}
              </ul>
            </details>
          ))}
        </div>
      )}
      {!marketsSelected && !expandAll && costs.markets.length > MARKET_PREVIEW && (
        <button onClick={() => setShowAll(o => !o)} className="px-5 pb-4 text-xs text-green-accent hover:opacity-80 print:hidden">
          {showAll ? 'Show fewer regions' : `Show all ${costs.markets.length} regions`}
        </button>
      )}
    </section>
  );
}

function CostLawRow({ law, expandAll, onOpenBill }: { law: CostLaw; expandAll: boolean; onOpenBill: (id: number) => void }) {
  const [allFees, setAllFees] = useState(false);
  const { penalty, fees, eco_modulation: eco } = law;
  const rates = fees ? (allFees || expandAll ? fees.rates : fees.rates.slice(0, FEE_PREVIEW)) : [];
  const sources = [
    penalty?.excerpt && { label: 'Penalty', text: penalty.excerpt },
    fees?.excerpt && { label: 'Fees', text: fees.excerpt },
    eco?.excerpt && { label: 'Fee modulation', text: eco.excerpt },
  ].filter((x): x is { label: string; text: string } => Boolean(x));

  return (
    <li className="text-sm leading-relaxed space-y-1">
      <button
        onClick={() => onOpenBill(law.bill_id)}
        title={law.bill_title ?? undefined}
        className="font-medium text-text-primary underline decoration-dotted hover:text-green-accent text-left"
      >
        {lawName(law)}
      </button>
      {penalty && (
        <p>
          <span className="text-meta uppercase tracking-wider text-urgency-high mr-2">Penalty</span>
          {penalty.reviewed && <Reviewed />}
          {penalty.max_amount ? (
            <>
              up to <span className="text-text-primary font-medium">{money(penalty.max_amount, penalty.currency)}</span>
              {penalty.per && <> {PER[penalty.per] ?? `per ${penalty.per}`}</>}
            </>
          ) : (
            <span className="text-text-secondary">amount not stated</span>
          )}
        </p>
      )}
      {fees && (
        <div>
          <span className="text-meta uppercase tracking-wider text-urgency-medium mr-2">Fees</span>
          {fees.reviewed && <Reviewed />}
          {fees.amount_set_elsewhere ? (
            <span className="text-text-secondary">set by a regulator or producer organization, not in the law</span>
          ) : (
            <ul className="mt-0.5 space-y-0.5">
              {rates.map((r, i) => (
                <li key={i}>
                  <span className="text-text-primary font-medium">{feeText(r)}</span>
                  {r.material && <span className="text-text-secondary"> · {r.material}</span>}
                </li>
              ))}
              {fees.rates.length > FEE_PREVIEW && !expandAll && (
                <li>
                  <button onClick={() => setAllFees(o => !o)} className="text-xs text-green-accent hover:opacity-80 print:hidden">
                    {allFees ? 'Show fewer' : `+${fees.rates.length - FEE_PREVIEW} more`}
                  </button>
                </li>
              )}
              {fees.more > 0 && (allFees || expandAll) && (
                <li className="text-xs text-text-muted">+{fees.more} more rates in the law text</li>
              )}
            </ul>
          )}
        </div>
      )}
      {eco && (
        <p>
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted mr-2">Fees vary by</span>
          {eco.reviewed && <Reviewed />}
          <span className="text-text-secondary">{eco.criteria.length ? eco.criteria.join('; ') : 'design criteria set by the producer organization'}</span>
        </p>
      )}
      {sources.length > 0 && (
        <details open={expandAll} className="text-xs text-text-secondary">
          <summary className="cursor-pointer text-text-muted print:hidden">Source text</summary>
          {sources.map(s => (
            <blockquote key={s.label} className="mt-1 border-l-2 border-border-default pl-2 italic">
              <span className="not-italic text-text-muted">{s.label}: </span>“{s.text}”
            </blockquote>
          ))}
        </details>
      )}
    </li>
  );
}

function Reviewed() {
  return (
    <span className="text-[11px] text-ink-muted mr-1.5" title="Checked against the law by our team">
      ✓
    </span>
  );
}

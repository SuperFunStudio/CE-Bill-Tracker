'use client';

import { useEffect, useMemo, useState } from 'react';
import { fetchButterfly } from '@/lib/api';
import { useBills } from '@/hooks/useBills';
import type { BillSummary, ButterflyCounts, ButterflyStatus } from '@/lib/types';
import { RegionFilter, REGION_CODES, regionLabel } from './RegionFilter';
import { BOX_STEPS, BUTTERFLY_NODES, ButterflyDiagram } from './ButterflyDiagram';
import { ButterflyExplorer } from './ButterflyExplorer';
import { CountrySummary } from './CountrySummary';
import { track } from '@/lib/analytics';
import { formatCount } from '@/lib/format';
import { formatInstrumentType } from '@/lib/utils';

/**
 * Insights "Butterfly" tab: where a jurisdiction's law sits on the circular-economy butterfly.
 *
 * One region: the full diagram re-scoped to the picked region(s); empty = the whole corpus.
 * Compare: two jurisdictions as coverage fingerprints side by side, plus a step table that names the
 * gaps (steps one covers and the other doesn't). Defaults to law in force: introduced bills dominate
 * some places (US states) and barely exist in others (EU member states, tracked once they're law), so
 * only enacted law compares across borders.
 */

function useButterfly(regions: string | undefined, status: ButterflyStatus) {
  const [state, setState] = useState<{ data: ButterflyCounts | null; error: boolean }>({ data: null, error: false });
  useEffect(() => {
    let cancelled = false;
    setState(s => ({ data: s.data, error: false }));   // keep the old drawing while the new scope loads
    fetchButterfly({ regions, status })
      .then(d => { if (!cancelled) setState({ data: d, error: false }); })
      .catch(() => { if (!cancelled) setState({ data: null, error: true }); });
    return () => { cancelled = true; };
  }, [regions, status]);
  return state;
}

function Seg<T extends string>({ value, options, onChange, label }: {
  value: T; options: Array<[T, string]>; onChange: (v: T) => void; label: string;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex overflow-hidden rounded-md border border-rule">
      {options.map(([v, text], i) => (
        <button
          key={v}
          type="button"
          aria-pressed={value === v}
          onClick={() => onChange(v)}
          className={`px-3 py-1.5 text-sm ${i ? 'border-l border-rule' : ''} ${
            value === v ? 'bg-ink text-bg' : 'bg-raised text-ink-muted hover:text-ink'
          }`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

function RegionSelect({ id, value, onChange, label }: { id: string; value: string; onChange: (v: string) => void; label: string }) {
  return (
    <label htmlFor={id} className="flex items-center gap-2 text-sm">
      <span className="text-ink-subtle font-mono text-xs font-medium uppercase tracking-[0.08em]">{label}</span>
      <select
        id={id}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="h-8 rounded-md border border-rule bg-raised px-2 text-sm text-ink"
      >
        {REGION_CODES.map(c => <option key={c} value={c}>{regionLabel(c)}</option>)}
      </select>
    </label>
  );
}

const STEP_ROWS = BUTTERFLY_NODES.filter(n => !n.noSource);
const BOX_ROWS: Array<[string, string]> = BOX_STEPS.map(s => [s.id, s.long]);

export function InsightsButterfly() {
  const [mode, setMode] = useState<'one' | 'compare'>('one');
  const [status, setStatus] = useState<ButterflyStatus>('enacted');
  // Its own picker: Insights isn't tailored to the reader's scope, so the scope never filters it.
  const [regions, setRegions] = useState<string[]>([]);
  const [a, setA] = useState('FR');
  const [b, setB] = useState('DE');

  // One region: the zoomable explorer over the snapshot-backed bill list (it carries butterfly_steps),
  // filtered to the picked regions. Memoised so the explorer only resets its zoom on a real scope change.
  const { data: allBills } = useBills({ ce_relevant: true, limit: 5000, regions: 'all' });
  const regionKey = regions.join(',');
  const oneBills = useMemo(
    () => (allBills ? allBills.filter(b => !regions.length || regions.includes(b.region)) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [allBills, regionKey],
  );
  const inScope = useMemo(
    () => (oneBills ?? []).filter(b => status === 'all' || ['enacted', 'active'].includes(b.status ?? '')).length,
    [oneBills, status],
  );
  const left = useButterfly(mode === 'compare' ? a : undefined, status);
  const right = useButterfly(mode === 'compare' ? b : undefined, status);
  const noun = status === 'enacted' ? 'laws in force' : 'laws and bills';

  const setModeTracked = (m: 'one' | 'compare') => { setMode(m); track('insights_butterfly_mode', { mode: m }); };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Seg label="View" value={mode} onChange={setModeTracked} options={[['one', 'One region'], ['compare', 'Compare two']]} />
        <Seg label="Status" value={status} onChange={setStatus} options={[['enacted', 'In force'], ['all', 'All bills']]} />
        {mode === 'one' ? (
          <RegionFilter selected={regions} onChange={setRegions} variant="toolbar" />
        ) : (
          <>
            <RegionSelect id="bf-a" label="A" value={a} onChange={v => { setA(v); track('insights_butterfly_compare', { a: v, b }); }} />
            <RegionSelect id="bf-b" label="B" value={b} onChange={v => { setB(v); track('insights_butterfly_compare', { a, b: v }); }} />
          </>
        )}
      </div>

      {mode === 'one' ? (
        <div className="space-y-3">
          <p className="text-sm text-ink-muted">
            {/* The total counts distinct laws (oneBills), not placements across stages. */}
            {oneBills
              ? <><span className="font-mono text-ink">{formatCount(inScope)}</span> {noun} in {regions.length ? regions.map(regionLabel).join(', ') : 'every region'}. Hatched stages have no tracked law. Select a stage to see its laws and bills.{regions.length !== 1 && ' Pick one country for its summary.'}</>
              : 'Loading…'}
          </p>
          {regions.length === 1 && <CountrySummary code={regions[0]} bills={allBills ?? null} />}
          <ButterflyExplorer
            bills={oneBills}
            groupByCountry={regions.length > 0}
            baseStatus={status === 'enacted' ? 'enacted' : 'all'}
            haloColor="var(--bg-secondary)"
          />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {([[a, left], [b, right]] as const).map(([code, s], i) => (
              <div key={i} className="rounded-lg border border-rule bg-bg p-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-lg text-ink">{regionLabel(code)}</h3>
                  <span className="text-xs text-ink-subtle">
                    {s.data ? <><span className="font-mono text-ink">{formatCount(s.data.total)}</span> {noun}</> : s.error ? 'unavailable' : '…'}
                  </span>
                </div>
                <ButterflyDiagram counts={s.data} compact unit={noun} ariaLabel={`Coverage fingerprint for ${regionLabel(code)}`} />
              </div>
            ))}
          </div>
          <CompareTable aName={regionLabel(a)} bName={regionLabel(b)} a={left.data} b={right.data} />
        </div>
      )}
    </div>
  );
}

/** A stage's laws by instrument (what kind of law they are), most common first. A law with several
 *  instruments counts under each, like a law on several stages. */
function instrumentMix(bills: BillSummary[]): Array<[string, number]> {
  const n: Record<string, number> = {};
  for (const b of bills) {
    const its = b.instrument_types?.length ? b.instrument_types : b.instrument_type ? [b.instrument_type] : ['other'];
    for (const t of new Set(its)) n[t] = (n[t] ?? 0) + 1;
  }
  return Object.entries(n).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]));
}

function MixList({ bills }: { bills: BillSummary[] }) {
  if (!bills.length) return <p className="text-xs text-ink-subtle">None found.</p>;
  return (
    <ul className="space-y-0.5 text-xs">
      {instrumentMix(bills).map(([t, n]) => (
        <li key={t} className="flex justify-between gap-3">
          <span className="text-ink-muted">{formatInstrumentType(t)}</span>
          <span className="font-mono text-ink">{formatCount(n)}</span>
        </li>
      ))}
    </ul>
  );
}

/** Step-by-step counts for the two jurisdictions, with the one-sided gaps called out.
 *  Given each side's bills, a row opens to show what kinds of law sit behind its two counts, and tells
 *  the caller which stage is open (so a law list below can narrow to it). */
export function CompareTable({ aName, bName, a, b, aBills, bBills, openStep, onOpenStep }: {
  aName: string; bName: string; a: ButterflyCounts | null; b: ButterflyCounts | null;
  aBills?: BillSummary[]; bBills?: BillSummary[];
  openStep?: string | null; onOpenStep?: (id: string | null) => void;
}) {
  if (!a || !b) return null;
  const rows: Array<[string, string]> = [...STEP_ROWS.map(n => [n.id, n.name] as [string, string]), ...BOX_ROWS];
  const onlyA = rows.filter(([id]) => (a.steps[id] ?? 0) > 0 && !(b.steps[id] ?? 0)).map(([, n]) => n);
  const onlyB = rows.filter(([id]) => (b.steps[id] ?? 0) > 0 && !(a.steps[id] ?? 0)).map(([, n]) => n);
  const expandable = !!(aBills && bBills && onOpenStep);
  const onStep = (xs: BillSummary[], id: string) => xs.filter(x => x.butterfly_steps?.includes(id));
  return (
    <div className="space-y-3">
      {(onlyA.length > 0 || onlyB.length > 0) && (
        <div className="grid gap-2 text-sm sm:grid-cols-2">
          <p className="text-ink-muted"><span className="text-ink font-medium">Only {aName}:</span> {onlyA.length ? onlyA.join(', ') : 'none'}</p>
          <p className="text-ink-muted"><span className="text-ink font-medium">Only {bName}:</span> {onlyB.length ? onlyB.join(', ') : 'none'}</p>
        </div>
      )}
      <div className="overflow-x-auto rounded-lg border border-rule">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle border-b border-rule">
              <th className="px-3 py-2 font-medium">Stage</th>
              <th className="px-3 py-2 font-medium text-right">{aName}</th>
              <th className="px-3 py-2 font-medium text-right">{bName}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([id, name]) => {
              const x = a.steps[id] ?? 0, y = b.steps[id] ?? 0;
              const gap = (x === 0) !== (y === 0);
              const canOpen = expandable && (x > 0 || y > 0);
              const isOpen = canOpen && openStep === id;
              const toggle = () => onOpenStep?.(isOpen ? null : id);
              return [
                <tr key={id} className={`border-b border-rule last:border-0 ${gap ? 'bg-surface' : ''} ${canOpen ? 'cursor-pointer hover:bg-surface' : ''}`}
                  onClick={canOpen ? toggle : undefined}>
                  <td className="px-3 py-1.5 text-ink-muted">
                    {canOpen ? (
                      <button type="button" aria-expanded={isOpen} onClick={e => { e.stopPropagation(); toggle(); }}
                        className="flex items-center gap-1.5 text-left hover:text-ink">
                        <span aria-hidden className={`inline-block w-3 text-ink-subtle transition-transform ${isOpen ? 'rotate-90' : ''}`}>›</span>
                        {name}
                      </button>
                    ) : (
                      <span className={expandable ? 'pl-[1.125rem]' : ''}>{name}</span>
                    )}
                  </td>
                  <td className={`px-3 py-1.5 text-right font-mono ${x ? 'text-ink' : 'text-ink-subtle'}`}>{x ? formatCount(x) : '—'}</td>
                  <td className={`px-3 py-1.5 text-right font-mono ${y ? 'text-ink' : 'text-ink-subtle'}`}>{y ? formatCount(y) : '—'}</td>
                </tr>,
                isOpen && aBills && bBills && (
                  <tr key={`${id}-mix`} className="border-b border-rule bg-surface">
                    <td colSpan={3} className="px-3 py-3">
                      <p className="mb-2 text-xs text-ink-subtle">What kind of law sits here. A law with several instruments counts under each. Its laws are listed below.</p>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div><p className="mb-1 text-xs font-medium text-ink">{aName}</p><MixList bills={onStep(aBills, id)} /></div>
                        <div><p className="mb-1 text-xs font-medium text-ink">{bName}</p><MixList bills={onStep(bBills, id)} /></div>
                      </div>
                    </td>
                  </tr>
                ),
              ];
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

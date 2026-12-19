'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useBills } from '@/hooks/useBills';
import { useReferralShare } from '@/hooks/useReferralShare';
import type { BillSummary } from '@/lib/types';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { CheckIcon } from '@/components/ui/icons';
import { MATERIAL_CATEGORIES, categoryMatchValues } from '@/components/bills/BillFilters';
import {
  BOX_STEPS, BUTTERFLY_NODES, ButterflyDiagram, UNPLACED_LABELS,
  type ButterflyStepId, type ButterflyUnplacedId,
} from '@/components/insights/ButterflyDiagram';
import { ButterflyExplorer, sgroup, tallyButterfly } from '@/components/insights/ButterflyExplorer';
import { CompareTable } from '@/components/insights/InsightsButterfly';
import { BillTable } from '@/components/bills/BillTable';
import { RegionFilter, REGION_CODES, regionLabel } from '@/components/insights/RegionFilter';
import { buildShareLink, captureShareLanding, trackShare } from '@/lib/ceShare';
import { renderShareCard } from '@/lib/svgImage';
import { track } from '@/lib/analytics';
import { formatCount } from '@/lib/format';
import { TIER_OPTIONS, isTier, tierOf, type Tier } from '@/lib/jurisdictionTier';

/**
 * /circular-economy: the butterfly as a shareable explorer. It works like the Insights country view
 * (the same ButterflyExplorer: select a stage to zoom into its laws by region, then by country or state,
 * then a dot to read the law; the breadcrumb or "Zoom out" steps back), and adds what a share needs:
 * a material filter, a one-line headline, a Reset, and the view kept in the URL.
 *
 * Compare mode is the Insights comparison too: two fingerprints, with each one-sided step ringed, and
 * the step table under them.
 *
 * Counts are tallied in the browser from the CDN bill snapshot (it carries butterfly_steps and
 * material_categories), so every filter is instant and the counts match Insights exactly. See
 * lib/ceShare for how shares are tagged so the loop's viral coefficient can be read in GA.
 */

type Mode = 'one' | 'compare';
type Status = 'enacted' | 'all';
type StepId = ButterflyStepId | ButterflyUnplacedId;

// The steps a law can sit on (Share has no law anywhere and Biogas is out of scope by design).
const COUNTED: Array<[string, string]> = [
  ...BUTTERFLY_NODES.filter(n => !n.noSource).map(n => [n.id, n.name] as [string, string]),
  ...BOX_STEPS.map(s => [s.id, s.name] as [string, string]),
];
const OPENABLE = new Set<string>([...COUNTED.map(([k]) => k), ...Object.keys(UNPLACED_LABELS)]);
const stepName = (id: string) => COUNTED.find(([k]) => k === id)?.[1] ?? id;
const materialLabel = (m: string) => {
  const s = m.replace(/_/g, ' ');
  return s.charAt(0).toUpperCase() + s.slice(1);
};
const listNames = (ids: string[], max = 3) =>
  ids.length <= max ? ids.map(stepName).join(', ') : `${ids.slice(0, max).map(stepName).join(', ')} +${ids.length - max} more`;
const scopeName = (codes: string[]) =>
  !codes.length ? 'Every region' : codes.length <= 2 ? codes.map(regionLabel).join(' + ') : `${codes.length} regions`;
const isMobile = () => typeof navigator !== 'undefined' && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

const DEFAULT_A = 'FR';
const DEFAULT_B = 'US';

function Seg<T extends string>({ value, options, onChange, label }: {
  value: T; options: Array<[T, string]>; onChange: (v: T) => void; label: string;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex shrink-0 overflow-hidden rounded-md border border-rule">
      {options.map(([v, text], i) => (
        <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)}
          className={`px-3 py-1.5 text-sm ${i ? 'border-l border-rule' : ''} ${
            value === v ? 'bg-ink text-bg' : 'bg-raised text-ink-muted hover:text-ink'}`}>
          {text}
        </button>
      ))}
    </div>
  );
}

function RegionSelect({ id, value, onChange, label }: { id: string; value: string; onChange: (v: string) => void; label: string }) {
  return (
    <label htmlFor={id} className="flex items-center gap-2 text-sm">
      <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">{label}</span>
      <select id={id} value={value} onChange={e => onChange(e.target.value)}
        className="h-8 max-w-[11rem] rounded-md border border-rule bg-raised px-2 text-sm text-ink">
        {REGION_CODES.map(c => <option key={c} value={c}>{regionLabel(c)}</option>)}
      </select>
    </label>
  );
}

export default function CircularEconomyPage() {
  const [mode, setMode] = useState<Mode>('one');
  const [regions, setRegions] = useState<string[]>([]);
  const [a, setA] = useState(DEFAULT_A);
  const [b, setB] = useState(DEFAULT_B);
  const [material, setMaterial] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>('enacted');
  // Jurisdiction tier: every level by default; narrows to regional bloc, national, state/province or city.
  const [tier, setTier] = useState<'all' | Tier>('all');
  // The explorer's open step, mirrored here only so the URL (and a share) carries it.
  const [step, setStep] = useState<StepId | null>(null);
  const [initialStep, setInitialStep] = useState<StepId | null>(null);
  // Bumped by Reset: remounts the explorer, which drops its zoom, in-stage status and search.
  const [explorerKey, setExplorerKey] = useState(0);
  // Compare: the stage row opened in the table (or clicked on either diagram); narrows the law list.
  const [cmpStep, setCmpStep] = useState<string | null>(null);
  const [cmpPageSize, setCmpPageSize] = useState(10);
  const [urlReady, setUrlReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const [busyImage, setBusyImage] = useState(false);

  const oneRef = useRef<HTMLDivElement>(null);
  const aRef = useRef<HTMLDivElement>(null);
  const bRef = useRef<HTMLDivElement>(null);

  const { link: refLink } = useReferralShare('ce_map');
  const refCode = useMemo(() => {
    try { return refLink ? new URL(refLink).searchParams.get('ref') : null; } catch { return null; }
  }, [refLink]);

  // Read the view from the URL once, and record a share-link landing.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const known = (c: string | null) => (c && REGION_CODES.includes(c.toUpperCase()) ? c.toUpperCase() : null);
    if (p.get('a') || p.get('b')) {
      setMode('compare');
      setA(known(p.get('a')) ?? DEFAULT_A);
      setB(known(p.get('b')) ?? DEFAULT_B);
    } else if (p.get('r')) {
      setRegions(p.get('r')!.split(',').map(known).filter((c): c is string => !!c));
    }
    const m = p.get('m');
    if (m && MATERIAL_CATEGORIES.includes(m)) setMaterial(m);
    if (p.get('s') === 'all') setStatus('all');
    const t = p.get('t');
    if (isTier(t)) setTier(t);
    const st = p.get('step');
    if (st && OPENABLE.has(st) && !p.get('a') && !p.get('b')) {
      setStep(st as StepId);
      setInitialStep(st as StepId);
      setExplorerKey(k => k + 1);  // the explorer reads initialStep on mount
    }
    captureShareLanding();
    setUrlReady(true);
  }, []);

  const viewParams = () => {
    const p = new URLSearchParams();
    if (mode === 'compare') { p.set('a', a); p.set('b', b); }
    else if (regions.length) p.set('r', regions.join(','));
    if (material) p.set('m', material);
    if (status === 'all') p.set('s', 'all');
    if (tier !== 'all') p.set('t', tier);
    if (step && mode === 'one') p.set('step', step);
    return p;
  };

  // Keep the address bar on the current view, so a copied URL is a working share too. Waits for the
  // read above: the first write also drops the landing's via/utm/ref params, which the attribution and
  // referral capture (AuthContext, a parent, so its mount effect runs after ours) have read by then.
  useEffect(() => {
    if (!urlReady) return;
    const q = viewParams().toString();
    window.history.replaceState(null, '', q ? `?${q}` : window.location.pathname);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlReady, mode, regions, a, b, material, status, tier, step]);

  const { data: all } = useBills({ ce_relevant: true, limit: 5000, regions: 'all' });

  const matSet = useMemo(() => (material ? new Set(categoryMatchValues(material)) : null), [material]);
  const matOk = (x: BillSummary) => !matSet || (x.material_categories ?? []).some(m => matSet.has(m as string));
  const statusOk = (x: BillSummary) => status === 'all' || sgroup(x) === 'enacted';
  const tierOk = (x: BillSummary) => tier === 'all' || tierOf(x.region, x.state) === tier;

  // Region + material scope, every status: the explorer applies the status itself (baseStatus), so its
  // in-stage status chips can still narrow within it.
  const oneBills = useMemo(() => {
    if (!all) return null;
    return all.filter(x => (!regions.length || regions.includes(x.region)) && matOk(x) && tierOk(x));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, regions, matSet, tier]);

  // Status + region scope before the material filter: the material row counts against it.
  const base = useMemo(() => {
    if (!all) return null;
    const inScope = mode === 'compare'
      ? (x: BillSummary) => x.region === a || x.region === b
      : (x: BillSummary) => !regions.length || regions.includes(x.region);
    return all.filter(x => statusOk(x) && tierOk(x) && inScope(x));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, mode, regions, a, b, status, tier]);
  const scoped = useMemo(() => (base ? base.filter(matOk) : null), [base, matSet]); // eslint-disable-line react-hooks/exhaustive-deps
  const aBills = useMemo(() => (scoped ?? []).filter(x => x.region === a), [scoped, a]);
  const bBills = useMemo(() => (scoped ?? []).filter(x => x.region === b), [scoped, b]);

  const counts = useMemo(() => (scoped ? tallyButterfly(scoped) : null), [scoped]);
  // Compare's law list: both regions, newest first, narrowed to the open stage.
  const cmpBills = useMemo(
    () => [...aBills, ...bBills]
      .filter(x => !cmpStep || (x.butterfly_steps ?? []).includes(cmpStep))
      .sort((p, q) => (q.last_action_date ?? q.status_date ?? '').localeCompare(p.last_action_date ?? p.status_date ?? '')),
    [aBills, bBills, cmpStep],
  );
  const aCounts = useMemo(() => (scoped ? tallyButterfly(aBills) : null), [scoped, aBills]);
  const bCounts = useMemo(() => (scoped ? tallyButterfly(bBills) : null), [scoped, bBills]);

  const materials = useMemo(() => {
    if (!base) return [];
    const rows = MATERIAL_CATEGORIES.filter(m => m !== 'other').map(m => {
      const vals = new Set(categoryMatchValues(m));
      return { m, n: base.filter(x => (x.material_categories ?? []).some(v => vals.has(v as string))).length };
    });
    return rows.filter(r => r.n > 0 || r.m === material).sort((x, y) => y.n - x.n);
  }, [base, material]);

  const covered = (c: ReturnType<typeof tallyButterfly> | null) => COUNTED.filter(([id]) => (c?.steps[id] ?? 0) > 0).map(([id]) => id);
  const gaps = (c: ReturnType<typeof tallyButterfly> | null) => COUNTED.filter(([id]) => !(c?.steps[id] ?? 0)).map(([id]) => id);
  const onlyA = useMemo(() => covered(aCounts).filter(id => !(bCounts?.steps[id] ?? 0)), [aCounts, bCounts]);
  const onlyB = useMemo(() => covered(bCounts).filter(id => !(aCounts?.steps[id] ?? 0)), [aCounts, bCounts]);
  const highlight = useMemo(() => new Set([...onlyA, ...onlyB]), [onlyA, onlyB]);

  const noun = status === 'enacted' ? 'laws in force' : 'laws and bills';
  const on = material ? ` on ${materialLabel(material).toLowerCase()}` : '';
  const tierLabel = tier === 'all' ? '' : ` · ${TIER_OPTIONS.find(([v]) => v === tier)?.[1] ?? tier}`;
  const title = mode === 'compare'
    ? `${regionLabel(a)} vs ${regionLabel(b)}${tierLabel}${material ? ` · ${materialLabel(material)}` : ''}`
    : `${scopeName(regions)}${tierLabel}${material ? ` · ${materialLabel(material)}` : ''}`;

  // How much state and city law the corpus holds outside the US, so a State or City view says it is a
  // curated sample (most countries have none yet), not the full picture.
  const curated = useMemo(() => {
    if (!all) return null;
    const states = new Set<string>(), cities = new Set<string>(), usCities = new Set<string>();
    for (const x of all) {
      const t = tierOf(x.region, x.state);
      if (x.region === 'US') { if (t === 'city') usCities.add(x.state.toUpperCase()); continue; }
      if (t === 'state') states.add(x.state.toUpperCase());
      else if (t === 'city') cities.add(x.state.toUpperCase());
    }
    return { states: states.size, cities: cities.size, usCities: usCities.size };
  }, [all]);
  const headline = !counts
    ? 'Loading the corpus…'
    : mode === 'compare'
      ? `${regionLabel(a)} covers ${covered(aCounts).length} of ${COUNTED.length} circular-economy categories${on}; ${regionLabel(b)} covers ${covered(bCounts).length}.`
      : counts.total
        ? `${formatCount(counts.total)} ${noun}${on} cover ${covered(counts).length} of ${COUNTED.length} circular-economy categories.`
        : `No ${noun}${on} yet: every category is a gap.`;

  // What Reset would undo: every filter, plus an open stage.
  const changed = (mode !== 'one' ? 1 : 0) + (regions.length ? 1 : 0) + (material ? 1 : 0) + (status !== 'enacted' ? 1 : 0)
    + (tier !== 'all' ? 1 : 0)
    + (mode === 'compare' && (a !== DEFAULT_A || b !== DEFAULT_B) ? 1 : 0);
  const canReset = changed > 0 || !!step;

  // ── actions ──
  const pick = <T,>(set: (v: T) => void, kind: string, value: T, label?: string) => {
    set(value);
    track('ce_map_filter', { filter_kind: kind, filter_value: label ?? String(value ?? 'all') });
  };
  const reset = () => {
    setMode('one'); setRegions([]); setA(DEFAULT_A); setB(DEFAULT_B); setMaterial(null); setStatus('enacted'); setTier('all');
    setStep(null); setInitialStep(null); setExplorerKey(k => k + 1); setCmpStep(null);
    track('ce_map_reset', { filters: changed, had_step: !!step });
  };
  const onStepChange = (id: StepId | null) => {
    setStep(id);
    if (id) track('ce_map_step', { step: id, view_mode: mode });
  };
  const shareCtx = () => ({ view_mode: mode, material: material ?? 'all', status, has_step: !!step });

  async function onShare() {
    if (isMobile() && navigator.share) {
      const s = buildShareLink(viewParams(), 'native', refCode);
      try {
        await navigator.share({ title: `Circular Economy Policies: ${title}`, text: headline, url: s.url });
        trackShare('native', s.id, s.gen, shareCtx());
      } catch { /* dismissed */ }
      return;
    }
    const s = buildShareLink(viewParams(), 'copy', refCode);
    try {
      await navigator.clipboard.writeText(s.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt('Copy this link:', s.url);
    }
    trackShare('copy', s.id, s.gen, shareCtx());
  }

  async function onImage() {
    const svgs = (mode === 'compare' ? [aRef, bRef] : [oneRef])
      .map(r => r.current?.querySelector('svg'))
      .filter((x): x is SVGSVGElement => !!x);
    if (!svgs.length) return;
    setBusyImage(true);
    try {
      const blob = await renderShareCard({
        title,
        headline,
        panels: svgs.map((svg, i) => ({ svg, caption: mode === 'compare' ? regionLabel(i ? b : a) : undefined })),
        footer: 'atlascircular.com/circular-economy',
      });
      const file = new File([blob], `circular-economy-${mode === 'compare' ? `${a}-vs-${b}` : regions.join('-') || 'world'}${material ? `-${material}` : ''}.png`.toLowerCase(), { type: 'image/png' });
      if (isMobile() && navigator.canShare?.({ files: [file] })) {
        const s = buildShareLink(viewParams(), 'image', refCode);
        try {
          await navigator.share({ files: [file], title: `Circular Economy Policies: ${title}`, text: `${headline} ${s.url}` });
          trackShare('image', s.id, s.gen, shareCtx());
        } catch { /* dismissed */ }
      } else {
        const href = URL.createObjectURL(blob);
        const el = document.createElement('a');
        el.href = href;
        el.download = file.name;
        el.click();
        setTimeout(() => URL.revokeObjectURL(href), 1000);
        track('ce_map_image_download', shareCtx());
      }
    } catch {
      track('ce_map_image_error', {});
    } finally {
      setBusyImage(false);
    }
  }

  return (
    <div className="page py-10 space-y-6">
      <GazetteHeader
        title="Circular Economy Policies"
        subtitle="Where each region's law sits on the circular economy, by material. Select a stage to see its laws, or compare two regions."
      />

      {/* Scope: mode, status, region(s). Same controls, same order, as the Insights country view. */}
      <div className="flex flex-wrap items-center gap-3">
        <Seg label="View" value={mode} onChange={v => pick(setMode, 'mode', v)} options={[['one', 'One region'], ['compare', 'Compare two']]} />
        <Seg label="Status" value={status} onChange={v => pick(setStatus, 'status', v)} options={[['enacted', 'In force'], ['all', 'All bills']]} />
        <Seg label="Level" value={tier} onChange={v => pick(setTier, 'tier', v)}
          options={TIER_OPTIONS.map(([v, text]) => [v || 'all', v ? text : 'All levels'] as ['all' | Tier, string])} />
        {mode === 'one' ? (
          <RegionFilter selected={regions} variant="toolbar" onChange={v => pick(setRegions, 'regions', v, v.join(',') || 'all')} />
        ) : (
          <div className="flex items-center gap-2">
            <RegionSelect id="ce-a" label="A" value={a} onChange={v => pick(setA, 'region_a', v)} />
            <button type="button" aria-label="Swap the two regions" onClick={() => { setA(b); setB(a); track('ce_map_filter', { filter_kind: 'swap', filter_value: '' }); }}
              className="h-8 rounded-md px-1.5 text-ink-subtle hover:bg-surface hover:text-ink">⇄</button>
            <RegionSelect id="ce-b" label="B" value={b} onChange={v => pick(setB, 'region_b', v)} />
          </div>
        )}
        <div className="ml-auto flex shrink-0 items-center gap-2">
          {/* Reset, as on Explore: one click back to the whole world, in force, every material, zoomed out. */}
          <button type="button" onClick={reset} disabled={!canReset}
            className="rounded border border-rule px-3 py-1 text-meta text-ink-muted transition-colors hover:border-ink hover:text-ink disabled:opacity-40 disabled:hover:border-rule disabled:hover:text-ink-muted">
            Reset{changed ? ` (${changed})` : ''}
          </button>
          <button type="button" onClick={onImage} disabled={busyImage} aria-label="Download this view as an image"
            className="hidden h-8 items-center rounded-md border border-rule px-3 text-sm text-ink-muted hover:text-ink disabled:opacity-50 sm:inline-flex">
            {busyImage ? 'Rendering…' : 'Image'}
          </button>
          <button type="button" onClick={onShare}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-action px-3 text-sm font-semibold text-on-action hover:bg-action-hover">
            {copied ? <CheckIcon /> : null}{copied ? 'Link copied' : 'Share this view'}
          </button>
        </div>
      </div>
      {(tier === 'state' || tier === 'city') && curated && (
        <p className="text-meta text-ink-subtle">
          {tier === 'state'
            ? `Every US state is covered. Outside the US, state and province law is curated, not complete: ${curated.states} so far.`
            : `City law is curated, not complete: ${curated.usCities} US cities and ${curated.cities} elsewhere so far.`}
        </p>
      )}

      {/* Material row: one at a time, so the diagram answers "what about plastics?" cleanly. One row
          that scrolls sideways, busiest first, so the 30-odd materials don't push the diagram down. */}
      <div role="group" aria-label="Material" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]">
        {[{ m: null as string | null, n: base?.length ?? 0 }, ...materials].map(({ m, n }) => {
          const active = material === m;
          return (
            <button key={m ?? 'all'} type="button" aria-pressed={active} onClick={() => pick(setMaterial, 'material', active && m ? null : m, m ?? 'all')}
              className={`shrink-0 whitespace-nowrap rounded-full border px-3 py-1 text-xs transition-colors ${
                active ? 'border-ink bg-ink text-bg' : 'border-rule text-ink-muted hover:border-ink-subtle hover:text-ink'}`}>
              {m ? materialLabel(m) : 'All materials'} <span className={`font-mono ${active ? '' : 'text-ink-subtle'}`}>{formatCount(n)}</span>
            </button>
          );
        })}
      </div>

      {/* The headline: the sentence a share carries. */}
      <div>
        <p className="font-serif text-lg leading-snug text-ink sm:text-xl">
          <span className="text-ink-subtle">{title}: </span>{headline}
        </p>
        {mode === 'one' && counts && (
          <p className="mt-1 text-sm text-ink-muted">Gaps: {gaps(counts).length ? listNames(gaps(counts), 4) : 'none'}.</p>
        )}
      </div>

      {mode === 'one' ? (
        <div ref={oneRef}>
          <ButterflyExplorer
            key={explorerKey}
            bills={oneBills}
            groupByCountry={regions.length > 0}
            baseStatus={status === 'enacted' ? 'enacted' : 'all'}
            haloColor="var(--bg-secondary)"
            unit={noun}
            initialStep={initialStep}
            onStepChange={onStepChange}
            listAtRest
          />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {([[a, aCounts, aRef, aBills], [b, bCounts, bRef, bBills]] as const).map(([code, c, ref, xs], i) => (
              <div key={i} className="rounded-lg border border-rule bg-bg p-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-lg text-ink">{regionLabel(code)}</h3>
                  <span className="text-xs text-ink-subtle">
                    <span className="font-mono text-ink">{covered(c).length}/{COUNTED.length}</span> categories · <span className="font-mono">{formatCount(xs.length)}</span> {noun}
                  </span>
                </div>
                <div ref={ref}>
                  <ButterflyDiagram counts={c} compact unit={noun} highlight={highlight} ariaLabel={`Coverage fingerprint for ${regionLabel(code)}`}
                    onStepClick={id => setCmpStep(s => (s === id ? null : id))} />
                </div>
              </div>
            ))}
          </div>
          {highlight.size > 0 && (
            <p className="text-xs text-ink-subtle">Dashed rings mark the categories only one of the two covers.</p>
          )}
          <CompareTable aName={regionLabel(a)} bName={regionLabel(b)} a={aCounts} b={bCounts}
            aBills={aBills} bBills={bBills} openStep={cmpStep} onOpenStep={setCmpStep} />
          <div className="space-y-2">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="font-serif text-lg text-ink">
                {regionLabel(a)} and {regionLabel(b)}{cmpStep ? ` · ${stepName(cmpStep)}` : ''}
                <span className="ml-2 font-sans text-sm text-ink-subtle">{formatCount(cmpBills.length)} {noun}</span>
              </h3>
              {cmpStep && (
                <button type="button" onClick={() => setCmpStep(null)} className="text-xs text-action hover:underline">Show every stage</button>
              )}
            </div>
            {cmpBills.length ? (
              <BillTable bills={cmpBills} autoPageSize={cmpPageSize} pageSizeOptions={[5, 10, 25, 50, 100]} onPageSizeChange={setCmpPageSize} />
            ) : (
              <p className="rounded-lg border border-rule px-3 py-4 text-center text-sm text-ink-subtle">No {noun} here for either region.</p>
            )}
          </div>
        </div>
      )}

      <p className="text-xs leading-relaxed text-ink-subtle">
        Mapped to the{' '}
        <a href="https://www.ellenmacarthurfoundation.org/circular-economy-diagram" target="_blank" rel="noopener noreferrer"
          className="text-action hover:underline">Ellen MacArthur Foundation&apos;s butterfly diagram</a>: technical cycle on the
        right, biological cycle on the left. The number on each stage is its count; hatched or dashed means none found. One law
        can sit on several stages. <Link href="/methodology/" className="text-action hover:underline">How stages are assigned</Link>
        {' · '}<Link href="/" onClick={() => track('ce_map_exit', { target: 'explore' })} className="text-action hover:underline">Explore every law</Link>
      </p>
    </div>
  );
}

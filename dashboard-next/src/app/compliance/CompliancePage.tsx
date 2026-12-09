'use client';
import { useState, useMemo } from 'react';
import { useDeadlines, useDeadlineStats } from '@/hooks/useDeadlines';
import { useBill } from '@/hooks/useBills';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { DeadlineModal } from '@/components/compliance/DeadlineModal';
import { QuarterDeadlinesModal } from '@/components/compliance/QuarterDeadlinesModal';
import { useScope, useScopeActive } from '@/components/scope/ScopeContext';
import { ScopeBar } from '@/components/scope/ScopeBar';
import { useAuth, useProGate } from '@/components/auth/AuthContext';
import { UpcomingDeadlinesLock } from '@/components/compliance/UpcomingDeadlinesLock';
import { DeadlinesTabs } from '@/components/compliance/DeadlinesTabs';
import { ComplianceChecker } from '@/components/compliance/ComplianceChecker';
import { ProducerAttributionPanel } from '@/components/compliance/ProducerAttributionPanel';
import { RegionFilter } from '@/components/insights/RegionFilter';
import { useRegion } from '@/components/layout/RegionContext';
import { DOORS_LAYOUT } from '@/lib/doors';
import { SiteScopeBar, inRegions, productSummary, regionSummary } from '@/components/scope/SiteScopeBar';
import { formatCount } from '@/lib/format';
import { LockIcon } from '@/components/ui/icons';
import { deadlineInScope, scopeJurisdictionCodes, isEmptyScope } from '@/lib/scope';
import { formatDate, daysUntil, downloadCsv, STATE_NAMES } from '@/lib/utils';
import type { DeadlineSummary } from '@/lib/types';
import { BindsTag, deadlineHeadline } from '@/components/compliance/DeadlineBinds';
import { SkeletonList } from '@/components/ui/SkeletonList';
import { EmptyState } from '@/components/ui/EmptyState';
import { usePathwaysScoped } from '@/hooks/useCompliancePathways';

const HORIZON_LABEL: Record<number, string> = { 90: '90 days', 180: '6 months', 365: '12 months', 730: '2 years', 1095: '3 years' };

// Past deadlines are capped to the last 5 years — the historical EPR backfill carries laws back to the
// 1990s, whose compliance dates aren't actionable.
const PAST_DEADLINE_CUTOFF_DAYS = 5 * 365;
// "Later" (>90 days out) can run to hundreds of rows; show a slice, then reveal the rest on request.
const LATER_PREVIEW = 25;

/** Plain-language relative time for a deadline date. */
function relDays(dateStr: string | null): string | null {
  const n = daysUntil(dateStr);
  if (n === null) return null;
  if (n === 0) return 'today';
  if (n > 0) return `in ${n} day${n === 1 ? '' : 's'}`;
  return `${-n} day${n === -1 ? '' : 's'} ago`;
}

/** The action a row is really asking for — the specific requirement, then the bill, then the type. */
const headlineFor = deadlineHeadline;

// Urgency lives in the grouping, not a per-row rainbow: one tone per band.
type Tone = 'over' | 'soon' | 'later';
const BANDS: { key: string; label: string; tone: Tone; test: (n: number | null) => boolean }[] = [
  { key: 'overdue', label: 'Overdue',      tone: 'over',  test: n => n !== null && n < 0 },
  { key: 'soon',    label: 'Next 30 days', tone: 'soon',  test: n => n !== null && n >= 0 && n <= 30 },
  { key: 'quarter', label: 'Next 90 days', tone: 'later', test: n => n !== null && n > 30 && n <= 90 },
  { key: 'later',   label: 'Later',        tone: 'later', test: n => n === null || n > 90 },
];
const TONE: Record<Tone, { tag: string; date: string }> = {
  over:  { tag: 'text-urgency-high',   date: 'text-urgency-high' },
  soon:  { tag: 'text-urgency-medium', date: 'text-ink' },
  later: { tag: 'text-ink-subtle',     date: 'text-ink' },
};

export default function CompliancePage() {
  const [daysAhead, setDaysAhead] = useState(1095);
  const [stateFilter, setStateFilter] = useState('');
  // Region scope for the calendar. Empty = All regions (spans US + EU + every foreign jurisdiction) —
  // the deadline endpoints default to US-only otherwise, which hid the EU/UK/foreign deadlines (e.g.
  // PPWR's 12 Aug 2026). One pick -> single region; 2+ -> the `regions` CSV param.
  // In the doors layout the scope bar under the nav is the region filter (ScopeRegionBridge), so the
  // calendar reads the site-wide selection instead of keeping its own.
  const [localRegions, setLocalRegions] = useState<string[]>([]);
  const siteRegions = useRegion();
  const selectedRegions = DOORS_LAYOUT ? siteRegions.regions : localRegions;
  const setSelectedRegions = DOORS_LAYOUT ? siteRegions.setRegions : setLocalRegions;
  const [includePast, setIncludePast] = useState(false);
  const [showAllLater, setShowAllLater] = useState(false);
  const [selected, setSelected] = useState<DeadlineSummary | null>(null);
  const [selectedQuarter, setSelectedQuarter] = useState<string | null>(null);

  // `scoped` from the context is deliberately NOT destructured here: this file already uses that name
  // for the scope-filtered deadline list below.
  const { scope, setScoped, openEditor } = useScope();
  const scopeActive = useScopeActive();
  // A scope EXISTS (whether or not it's currently applied). This — not scopeActive — is what decides
  // whether the scope strip renders: gating the strip on scopeActive made "Show everything" a one-way
  // door, since turning the scope off removed the only control that could turn it back on.
  const hasScope = !isEmptyScope(scope);
  const { isPro, isAdmin, loading } = useAuth();
  const gatePro = useProGate();
  const proView = isPro || isAdmin;

  // The list is gated server-side: Pro → full merged calendar (spans up to 5y of past dates too),
  // free → the soonest few rows. Pass scope only on the free path so the teaser stays relevant.
  const scopeMaterials = scopeActive && scope.materials.length ? scope.materials.join(',') : undefined;
  // Regions AND states, unioned: a deadline row carries one jurisdiction column holding a US state
  // code or a region/country code depending on the row, so the server-side `states` filter is the
  // only place either can be applied. See scopeJurisdictionCodes.
  const scopeCodes = scopeActive ? scopeJurisdictionCodes(scope) : [];
  const scopeStates = scopeCodes.length ? scopeCodes.join(',') : undefined;
  // 0 regions selected → span everything ("all"); 1 → that single region; 2+ → the CSV `regions` param.
  const regionParams: { region?: string; regions?: string } =
    selectedRegions.length === 0
      ? { region: 'all' }
      : selectedRegions.length === 1
        ? { region: selectedRegions[0] }
        : { regions: selectedRegions.join(',') };
  const { data: deadlines = [], isLoading } = useDeadlines({
    days_ahead: daysAhead,
    state: stateFilter || undefined,
    ...regionParams,
    materials: proView ? undefined : scopeMaterials,
    states: proView ? undefined : scopeStates,
  });
  const { data: stats } = useDeadlineStats({
    days_ahead: daysAhead,
    state: stateFilter || undefined,
    ...regionParams,
    materials: scopeMaterials,
    states: scopeStates,
  });

  // The laws behind the "which laws apply" list, filtered to the scope's products: their count heads
  // the collapsed list, so an empty calendar still says what applies.
  const lawMaterials = DOORS_LAYOUT && scopeActive ? scope.materials : [];
  const { data: pathways = [] } = usePathwaysScoped(regionParams);
  const lawCount = useMemo(
    () => (lawMaterials.length ? pathways.filter(p => (p.material_categories ?? []).some(m => lawMaterials.includes(m))) : pathways).length,
    [pathways, lawMaterials],
  );
  const horizonLabel = HORIZON_LABEL[daysAhead] ?? `${daysAhead} days`;

  // The bill behind the selected deadline powers the modal's full detail (fetched on demand).
  const { data: selectedBill } = useBill(selected?.bill_id ?? null);

  // Scope first (materials live on the linked bill, denormalized onto the row), then windows.
  const scoped = useMemo(
    () => (scopeActive ? deadlines.filter(d => deadlineInScope(d, scope, dl => dl.material_categories)) : deadlines),
    [deadlines, scopeActive, scope],
  );

  // Overdue is surfaced even when "include past" is off (the Pro fetch already carries recent past dates),
  // so an overdue obligation never hides. But it is only alarming when it's *yours*: to an unscoped
  // reader "820 overdue" is a corpus statistic that reads as personal failure, so the red count (and
  // the "act now" tag) are gated on an active scope. Unscoped, the same number stays available as a
  // muted count on the "Include past" toggle — factual, discoverable, not shouted.
  const overdueCount = useMemo(
    () => scoped.filter(d => { const n = daysUntil(d.deadline_date); return n !== null && n < 0 && n >= -PAST_DEADLINE_CUTOFF_DAYS; }).length,
    [scoped],
  );

  // The display set: horizon + include-past window, sorted soonest-first.
  const windowed = useMemo(
    () =>
      scoped
        .filter(d => {
          const days = daysUntil(d.deadline_date);
          if (!includePast && days !== null && days < 0) return false;
          if (includePast && days !== null && days < -PAST_DEADLINE_CUTOFF_DAYS) return false;
          if (days !== null && days > daysAhead) return false;
          return true;
        })
        .slice()
        .sort((a, b) => a.deadline_date.localeCompare(b.deadline_date)),
    [scoped, includePast, daysAhead],
  );

  // Group into urgency bands (the grouping IS the signal).
  const bands = useMemo(
    () =>
      BANDS.map(band => ({
        ...band,
        items: windowed.filter(d => band.test(daysUntil(d.deadline_date))),
      })).filter(b => b.items.length > 0),
    [windowed],
  );

  // The one glance-chart: deadline density by quarter, single hue. Quarters read at a glance
  // where twelve month-letters didn't, and each bar carries its own deadlines so a tap opens
  // that quarter's list — urgency you can act on, not just feel.
  const rail = useMemo(() => {
    const now = new Date();
    const startQ = Math.floor(now.getMonth() / 3);
    const startYear = now.getFullYear();
    const qIndex = (dt: Date) =>
      (dt.getFullYear() - startYear) * 4 + (Math.floor(dt.getMonth() / 3) - startQ);
    // Span just enough quarters to cover the data (min 4, max 12) so the axis stays legible.
    let span = 4;
    for (const d of windowed) {
      const qi = qIndex(new Date(d.deadline_date));
      if (qi >= 0) span = Math.max(span, qi + 1);
    }
    span = Math.min(12, span);
    const buckets = Array.from({ length: span }, (_, i) => {
      const qAbs = startQ + i;
      const year = startYear + Math.floor(qAbs / 4);
      const quarter = (qAbs % 4) + 1;
      return {
        key: `${year}-Q${quarter}`,
        label: `Q${quarter} ${year}`,
        quarter,
        year,
        count: 0,
        items: [] as DeadlineSummary[],
      };
    });
    for (const d of windowed) {
      const qi = qIndex(new Date(d.deadline_date));
      if (qi >= 0 && qi < buckets.length) {
        buckets[qi].count++;
        buckets[qi].items.push(d);
      }
    }
    return buckets;
  }, [windowed]);
  const railMax = Math.max(1, ...rail.map(b => b.count));
  const railTotal = rail.reduce((s, b) => s + b.count, 0);
  const activeQuarter = useMemo(
    () => rail.find(b => b.key === selectedQuarter) ?? null,
    [rail, selectedQuarter],
  );

  const totalUpcoming = stats?.total_upcoming ?? 0;
  const shownCount = windowed.length;
  const lockedRemaining = Math.max(0, totalUpcoming - shownCount);
  const nextRel = relDays(stats?.next_date ?? null);

  function handleExport() {
    gatePro(() => downloadCsv('atlascircular_deadlines.csv', windowed.map(d => ({
      State: d.state,
      Type: d.deadline_type,
      Date: d.deadline_date,
      Description: d.description ?? '',
      Bill: d.bill_number ?? '',
      'Who Affected': d.who_affected ?? '',
    }))), 'csv_export_deadlines');
  }

  const controlCls = 'bg-bg border border-rule rounded px-2 py-1 text-sm text-ink focus:outline-none focus:border-action';

  return (
    <div className="page py-6 space-y-6">
      <DeadlinesTabs />
      <GazetteHeader
        title="Deadlines"
        subtitle={DOORS_LAYOUT && scopeActive
          ? `Deadlines for ${productSummary(scope).toLowerCase()} in ${regionSummary(scope)}`
          : 'Deadlines by date'}
      />
      {DOORS_LAYOUT && <SiteScopeBar inline />}

      {/* One honest summary line — replaces the four metric tiles. */}
      <p className="text-body text-ink-muted">
        <span className="text-ink font-semibold">{totalUpcoming}</span> deadline{totalUpcoming === 1 ? '' : 's'} ahead
        {nextRel && <> · next <span className="text-ink font-semibold">{nextRel}</span></>}
        {(stats?.within_30 ?? 0) > 0 && <> · <span className="text-urgency-medium font-semibold">{stats?.within_30} within 30 days</span></>}
        {scopeActive && overdueCount > 0 && <> · <span className="text-urgency-high font-semibold">{overdueCount} overdue</span></>}
      </p>

      {/* Scope controls. Readers with no scope get the invitation; readers with one get the standing
          strip (summary + Edit + Show everything). The strip used to be missing from this page
          entirely — the "set your scope" button vanished the moment a scope was set, and the note
          below pointed at a scope bar that only ever existed on Explore. Pick a jurisdiction with no
          deadlines and you landed on an empty page with no control left to undo it. */}
      {DOORS_LAYOUT ? null : hasScope ? (
        <div className="-mx-6 -mt-3">
          <ScopeBar />
        </div>
      ) : (
        <p className="text-sm text-ink-subtle -mt-3">
          Showing all regions.{' '}
          <button onClick={() => openEditor()} className="text-action hover:underline">
            Add products and markets to filter by region and material →
          </button>
        </p>
      )}

      {/* Quiet inline controls — no boxed filter panel. */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <label className="flex items-center gap-1.5 text-xs text-ink-subtle uppercase tracking-wider">
          Horizon
          <select value={daysAhead} onChange={e => setDaysAhead(Number(e.target.value))} className={controlCls}>
            {[{ v: 90, l: '90 days' }, { v: 180, l: '6 months' }, { v: 365, l: '1 year' }, { v: 730, l: '2 years' }, { v: 1095, l: '3 years' }].map(o => (
              <option key={o.v} value={o.v}>{o.l}</option>
            ))}
          </select>
        </label>
        {!DOORS_LAYOUT && <RegionFilter selected={selectedRegions} onChange={setSelectedRegions} />}
        <label className="flex items-center gap-1.5 text-xs text-ink-subtle uppercase tracking-wider">
          US state
          <select value={stateFilter} onChange={e => setStateFilter(e.target.value)} className={controlCls}>
            <option value="">All</option>
            {Object.entries(STATE_NAMES).map(([a, n]) => <option key={a} value={a}>{a} — {n}</option>)}
          </select>
        </label>
        {proView && (
          <label className="flex items-center gap-2 cursor-pointer text-sm text-ink-muted">
            <input type="checkbox" checked={includePast} onChange={e => setIncludePast(e.target.checked)} className="accent-green-accent" />
            Include past
            {overdueCount > 0 && <span className="text-ink-subtle tabular-nums">({overdueCount})</span>}
          </label>
        )}
        <button
          onClick={handleExport}
          title={isPro ? undefined : 'Sign in to export (free account)'}
          className="ml-auto text-sm text-action hover:underline inline-flex items-center gap-1.5"
        >
          {!isPro && <LockIcon className="text-xs" />}
          ↓ Export CSV
        </button>
      </div>

      {/* The old "Filtered to your scope · plastic packaging · Estonia" note lived here. The scope
          strip above now says exactly that, with working controls attached, so repeating it was two
          summaries of the same state one above the other. */}

      {/* The one glance-chart: shape of the year by quarter (Pro; the full calendar).
          Each bar opens that quarter's deadlines so the density is a doorway, not just a warning. */}
      {proView && railTotal > 0 && (
        <div>
          {/* The instruction sits ABOVE the bars, not under them. Below, it read as a caption on a
              chart the reader had already decided was decorative — nothing about a bar chart says
              "tappable", so the affordance has to be announced before the eye moves past it. */}
          <p className="text-xs text-ink-subtle mb-1.5">
            Select a quarter to see its deadlines.
          </p>
          <div
            className="grid gap-1 items-end h-20 border-b border-rule pb-1"
            style={{ gridTemplateColumns: `repeat(${rail.length}, minmax(0, 1fr))` }}
            aria-label="Deadline density by quarter"
          >
            {rail.map((b, i) => {
              const showYear = i === 0 || b.quarter === 1;
              return (
                <button
                  key={b.key}
                  type="button"
                  onClick={() => b.count > 0 && setSelectedQuarter(b.key)}
                  disabled={b.count === 0}
                  aria-label={`Q${b.quarter} ${b.year}: ${b.count} deadline${b.count === 1 ? '' : 's'}`}
                  title={`${b.count} deadline${b.count === 1 ? '' : 's'} · Q${b.quarter} ${b.year}`}
                  className="group flex flex-col items-center justify-end gap-1 h-full disabled:cursor-default"
                >
                  <span className={`text-meta tabular-nums ${b.count ? 'text-ink-subtle group-hover:text-ink' : 'text-transparent'}`}>
                    {b.count || 0}
                  </span>
                  <div
                    className={`w-full max-w-[34px] rounded-t-sm transition-colors ${
                      b.count ? 'bg-rose group-hover:bg-rose-4 cursor-pointer' : 'bg-rule'
                    }`}
                    style={{ height: `${b.count ? Math.max(8, (b.count / railMax) * 100) : 4}%` }}
                  />
                  <span className="text-meta text-ink-subtle font-mono leading-none">Q{b.quarter}</span>
                  <span className="text-meta text-ink-subtle font-mono leading-none">
                    {showYear ? `’${String(b.year).slice(2)}` : ' '}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* The agenda — grouped by urgency, time-ordered. */}
      {(isLoading || loading) ? (
        <SkeletonList rows={6} />
      ) : windowed.length === 0 && DOORS_LAYOUT && scopeActive ? (
        // One line (review, 2026-12-09); the laws that apply sit collapsed under their count below.
        <p className="text-body text-ink-muted">
          No deadlines in the next {horizonLabel} for your products and markets.
          {daysAhead < 1095 && (
            <>
              {' '}
              <button onClick={() => setDaysAhead(1095)} className="text-action hover:underline">Look 3 years ahead</button>
            </>
          )}
        </p>
      ) : windowed.length === 0 ? (
        // An empty calendar has to name which control emptied it and offer to undo that one — a bare
        // "no deadlines found" next to four filters is a dead end. Scope is checked first because it
        // is the filter set on another page, so it's the one a reader has forgotten about.
        <EmptyState
          title="No deadlines here yet."
          body={
            scopeActive
              ? 'No dated obligations for your products and markets in this window. Extend the horizon or add markets.'
              : selectedRegions.length
                ? 'No dated obligations in the selected regions for this window. Extend the horizon or change regions.'
                : 'No deadlines in this horizon. Extend it to see more.'
          }
          action={
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
              {scopeActive && (
                <button onClick={() => setScoped(false)} className="text-action hover:underline">
                  Show all regions
                </button>
              )}
              {hasScope && (
                <button onClick={() => openEditor()} className="text-action hover:underline">
                  Edit products and markets
                </button>
              )}
              {selectedRegions.length > 0 && (
                <button onClick={() => setSelectedRegions([])} className="text-action hover:underline">
                  Clear the region filter
                </button>
              )}
              {daysAhead < 1095 && (
                <button onClick={() => setDaysAhead(1095)} className="text-action hover:underline">
                  Look 3 years ahead
                </button>
              )}
            </div>
          }
        />
      ) : (
        <div className="space-y-7">
          {bands.map(band => {
            const isLater = band.key === 'later';
            const items = isLater && !showAllLater ? band.items.slice(0, LATER_PREVIEW) : band.items;
            const tone = TONE[band.tone];
            return (
              <section key={band.key}>
                <div className="flex items-baseline gap-3 mb-2">
                  <h2 className={`font-mono text-xs font-medium uppercase tracking-[0.08em] font-semibold ${tone.tag}`}>{band.label}</h2>
                  <span className="text-xs text-ink-subtle">{band.items.length}</span>
                  {band.key === 'overdue' && scopeActive && <span className="text-xs text-urgency-high">act now</span>}
                </div>
                <div className="divide-y divide-rule border-y border-rule">
                  {items.map((d, i) => {
                    const rel = relDays(d.deadline_date);
                    const who = [d.who_affected, [d.state, d.bill_number].filter(Boolean).join(' ')].filter(Boolean).join(' · ');
                    return (
                      <button
                        key={`${d.id}-${i}`}
                        type="button"
                        onClick={() => setSelected(d)}
                        className="w-full text-left grid grid-cols-[6.5rem_1fr_auto] items-center gap-x-4 gap-y-0.5 py-2.5 hover:bg-raised transition-colors"
                      >
                        <span className={`font-mono text-sm font-semibold ${tone.date}`}>
                          {formatDate(d.deadline_date)}
                          {rel && <span className={`block text-meta font-normal ${tone.tag}`}>{rel}</span>}
                        </span>
                        <span className="min-w-0">
                          <span className="flex min-w-0 items-center gap-2">
                            <span className="block text-sm text-ink truncate">{headlineFor(d)}</span>
                            <BindsTag binds={d.binds} />
                          </span>
                          {who && <span className="block text-xs text-ink-subtle truncate">{who}</span>}
                        </span>
                        <span className="font-mono text-xs text-ink-muted border border-rule rounded px-1.5 py-0.5 shrink-0">{d.state}</span>
                      </button>
                    );
                  })}
                </div>
                {isLater && band.items.length > LATER_PREVIEW && (
                  <button
                    type="button"
                    onClick={() => setShowAllLater(v => !v)}
                    className="mt-2 text-sm text-action hover:underline"
                  >
                    {showAllLater ? 'Show fewer' : `Show all ${band.items.length} →`}
                  </button>
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* Free visitors: the unlock card sits below the teaser rows. */}
      {!loading && !proView && <UpcomingDeadlinesLock lockedCount={lockedRemaining} totalCount={totalUpcoming} />}

      {/* "Who owes the obligation" — the attribution question that precedes every deadline above.
          Open (not a disclosure) on purpose: it's the answer this product is built around. */}
      <ProducerAttributionPanel />

      {/* Self-serve "which laws apply to my products?" — a different job from the calendar, so it's
          tucked into a disclosure rather than competing with the deadline agenda above. */}
      <details className="rounded-lg border border-rule bg-raised">
        <summary className="cursor-pointer px-4 py-3 text-sm text-ink-muted">
          {DOORS_LAYOUT && scopeActive ? (
            <>
              <span className="font-semibold tabular-nums text-ink">{formatCount(lawCount)}</span>{' '}
              {lawCount === 1 ? 'law applies' : 'laws apply'} to {productSummary(scope).toLowerCase()} in {inRegions(scope)}
            </>
          ) : 'Check which laws apply to your products →'}
        </summary>
        <div className="px-4 pb-4">
          <ComplianceChecker regionParams={regionParams} initialMaterials={lawMaterials} />
        </div>
      </details>

      <QuarterDeadlinesModal
        title={activeQuarter ? activeQuarter.label : null}
        items={activeQuarter?.items ?? []}
        onClose={() => setSelectedQuarter(null)}
        onSelect={d => { setSelectedQuarter(null); setSelected(d); }}
      />
      <DeadlineModal deadline={selected} bill={selectedBill ?? null} onClose={() => setSelected(null)} />
    </div>
  );
}

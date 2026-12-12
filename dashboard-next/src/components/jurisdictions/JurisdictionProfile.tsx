'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useBills } from '@/hooks/useBills';
import { useDeadlines } from '@/hooks/useDeadlines';
import { usePathwaysScoped } from '@/hooks/useCompliancePathways';
import { PathwayCard } from '@/components/compliance/PathwayCard';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { RegionHeadline } from '@/components/home/RegionHeadline';
import { BillTable } from '@/components/bills/BillTable';
import { BillFilters, DEFAULT_FILTERS, applyBillFilters, type BillFilterState } from '@/components/bills/BillFilters';
import { formatInstrumentType, formatDate, daysUntil } from '@/lib/utils';
import { US_CITY_NAMES, isCityOf, jurisdictionDisplayName, unitNoun } from '@/lib/jurisdictions';
import { programsForState, PROGRAM_KIND_LABEL } from '@/lib/stateProfiles';
import type { BillSummary } from '@/lib/types';
import { BindsTag, deadlineHeadline } from '@/components/compliance/DeadlineBinds';

/**
 * Pipeline stages, earliest → latest. Mirrors the State Standings leaderboard so a bill's
 * "momentum" reads the same everywhere; opacity climbs with progress.
 */
const STAGES = [
  { key: 'introduced', label: 'Introduced', statuses: ['introduced'], opacity: 0.25 },
  { key: 'committee', label: 'In committee', statuses: ['in_committee'], opacity: 0.5 },
  { key: 'advancing', label: 'Advancing', statuses: ['passed_chamber', 'passed', 'enrolled'], opacity: 0.75 },
  { key: 'enacted', label: 'Enacted', statuses: ['enacted', 'signed'], opacity: 1 },
] as const;
type StageKey = (typeof STAGES)[number]['key'];
const STAGE_OF: Record<string, StageKey> = Object.fromEntries(
  STAGES.flatMap(s => s.statuses.map(st => [st, s.key])),
);

const DEAD_STATUSES = new Set(['failed', 'vetoed', 'tabled', 'dead']);

/** The profile's tabs. Each is addressable by hash (/jurisdictions/pl/pl/#comply) so the Explore stat
 *  card can deep-link straight to the section a figure summarizes. */
type Tab = 'comply' | 'activity' | 'bills' | 'cities';
const TAB_LABEL: Record<Tab, string> = { comply: 'How to comply', activity: 'Activity', bills: 'Bills', cities: 'City laws' };

/** Action types that impose a concrete producer obligation (vs. monitor/none). */
const ACTIONABLE = new Set([
  'join_pro', 'file_individual_plan', 'register_with_state', 'pay_into_program', 'arrange_collection',
]);

/**
 * Collision-safe bill predicate for a jurisdiction leaf. Keys on the (region, code) pair, never
 * `state` alone — US "DE" (Delaware) and "DE" (Germany) share a code but differ by region.
 *  - US:  region "US" + matching state code.
 *  - EU-wide (eu/eu):  every region "EU" act (member countries have their own profiles).
 *  - Foreign national law:  region == the country code.
 */
function billMatcher(region: string, code: string): (b: BillSummary) => boolean {
  if (region === 'US') return b => b.region === 'US' && b.state === code;
  if (region === 'EU' && code === 'EU') return b => b.region === 'EU';
  return b => b.region === region;
}

export function JurisdictionProfile({ region, code }: { region: string; code: string }) {
  region = region.toUpperCase();
  code = code.toUpperCase();
  const name = jurisdictionDisplayName(region, code);
  const isUS = region === 'US';
  const noun = unitNoun(region);

  // regions:'all' so foreign/EU profiles get their own bills — the endpoint defaults to US, which left
  // every non-US jurisdiction page showing "0 tracked bills" (billMatcher keys on region/state).
  const { data: bills = [], isLoading, isPending } = useBills({ ce_relevant: true, limit: 5000, regions: 'all' });
  // No laws loaded yet: the static HTML and the first paint. Say nothing rather than "0 enacted" and
  // "no EPR law yet", which a crawler would take as fact (the page's at-a-glance section, rendered at
  // build, carries the real counts).
  const noData = isPending && bills.length === 0;
  const { data: deadlines = [] } = useDeadlines();
  // Pathways now exist for every region (build_compliance_pathways --region ALL). A US state scopes by
  // `state`; a foreign/EU jurisdiction scopes by `region` (the country/EU code) — so non-US profiles
  // finally show their action layer instead of hiding it behind the old isUS gate.
  const { data: pathways = [], isLoading: pathwaysLoading, isError: pathwaysError } =
    usePathwaysScoped(isUS ? { state: code } : { region });
  const programs = isUS ? programsForState(code) : [];

  // Compliance pathways exist only for enacted laws. Split into actionable obligations
  // (join a PRO / file a plan / register) vs. tracked-but-no-obligation (labeling, study, …).
  const actionable = useMemo(
    () => pathways.filter(p => ACTIONABLE.has(p.action_type ?? '')),
    [pathways],
  );
  const hasPRO = useMemo(
    () => actionable.some(p => p.action_type === 'join_pro' || p.entity?.entity_type === 'pro'),
    [actionable],
  );
  // The first "Join a PRO" card spells the acronym out; the rest keep it short.
  const firstJoinPro = actionable.find(p => p.action_type === 'join_pro')?.bill_id;
  // Bill-explorer filters, scoped to this jurisdiction (the State select is hidden).
  const [filters, setFilters] = useState<BillFilterState>({ ...DEFAULT_FILTERS, state: isUS ? code : '' });
  const [showAllPathways, setShowAllPathways] = useState(false);

  // Tabs replace the long scroll. The hash picks the tab (deep links from Explore's stat card), and
  // switching tabs rewrites it so Back / share keep the place. null = not chosen yet → default below.
  const [tabChoice, setTabChoice] = useState<Tab | null>(null);
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1) as Tab;
      if (h in TAB_LABEL) setTabChoice(h);
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);
  function openTab(t: Tab) {
    setTabChoice(t);
    window.history.replaceState(null, '', `#${t}`);
  }

  // A headline counter sets the matching bill filter and opens the Bills tab.
  const PATHWAY_PAGE = 5;
  function focusBills(partial: Partial<BillFilterState>) {
    setFilters({ ...DEFAULT_FILTERS, state: isUS ? code : '', ...partial });
    openTab('bills');
  }

  const match = useMemo(() => billMatcher(region, code), [region, code]);
  const jxBills = useMemo(() => bills.filter(match), [bills, match]);

  // City ordinances in this state (state = "<ST>-<CITY>"). Kept out of jxBills so the counters,
  // momentum, and policy mix stay a read on the state legislature; listed in their own section.
  const cityBills = useMemo(
    () =>
      isUS
        ? bills
            .filter(b => b.region === 'US' && isCityOf(b.state, code))
            .sort((a, b) => a.state.localeCompare(b.state) || (b.status_date ?? '').localeCompare(a.status_date ?? ''))
        : [],
    [bills, code, isUS],
  );
  const cityCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    cityBills.forEach(b => { counts[b.state] = (counts[b.state] ?? 0) + 1; });
    return Object.entries(counts);
  }, [cityBills]);

  const stats = useMemo(() => {
    const blank = () => ({ introduced: 0, committee: 0, advancing: 0, enacted: 0 } as Record<StageKey, number>);
    const stages = blank();
    let dead = 0;
    jxBills.forEach(b => {
      const stage = STAGE_OF[(b.status ?? '').toLowerCase()];
      if (stage) stages[stage] += 1;
      if (DEAD_STATUSES.has((b.status ?? '').toLowerCase())) dead += 1;
    });
    const inMotion = stages.introduced + stages.committee + stages.advancing + stages.enacted;
    return { stages, inMotion, dead, total: jxBills.length };
  }, [jxBills]);

  const instrumentMix = useMemo(() => {
    const counts: Record<string, number> = {};
    jxBills.forEach(b => {
      const k = b.instrument_type ?? 'other';
      counts[k] = (counts[k] ?? 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [jxBills]);

  const recentBills = useMemo(
    () =>
      [...jxBills].sort((a, b) =>
        (b.last_action_date ?? '').localeCompare(a.last_action_date ?? ''),
      ),
    [jxBills],
  );

  const filteredBills = useMemo(() => applyBillFilters(recentBills, filters), [recentBills, filters]);

  // Deadlines are US-state-keyed; only meaningful for US jurisdictions.
  const upcomingDeadlines = useMemo(
    () =>
      isUS
        ? deadlines
            .filter(d => d.state === code)
            .filter(d => (daysUntil(d.deadline_date) ?? -1) >= 0)
            .sort((a, b) => a.deadline_date.localeCompare(b.deadline_date))
            .slice(0, 8)
        : [],
    [deadlines, code, isUS],
  );

  // Tabs that have something to show. Comply leads when there's enacted law to comply with.
  const tabs: Tab[] = ['comply', 'activity', 'bills', ...(cityBills.length > 0 ? ['cities' as Tab] : [])];
  // Opens on How to comply; with no enacted law that panel says so and points to the Bills tab.
  const tab: Tab = tabChoice && tabs.includes(tabChoice) ? tabChoice : 'comply';

  if (!name || name === code) {
    return (
      <div className="page py-6 space-y-4">
        <GazetteHeader title="Unknown region" />
        <p className="text-ink-muted text-body">
          We don&rsquo;t recognize &ldquo;{code}&rdquo;.{' '}
          <Link href="/states/" className="text-action hover:underline">Back to Rankings</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="page py-6 space-y-6">
      <GazetteHeader title={name} subtitle="EPR and circular-economy laws, bills and producer obligations" />

      <div className="flex items-center justify-between gap-4 flex-wrap">
        <Link href="/states/" className="link-quiet text-sm text-ink-muted">All rankings</Link>
        <Link
          href={isUS && code !== 'US' ? `/?regions=US&state=${code}` : `/?regions=${region}`}
          className="link-arrow"
        >
          Explore {name}
        </Link>
      </div>

      {/* The same gazette line Explore leads with. */}
      <RegionHeadline
        focus={{ region, state: isUS && code !== 'US' ? code : null, name }}
        bills={bills}
      />

      {/* At-a-glance counters. Tracked + Enacted filter the table below and scroll to it; Advancing is
          a momentum read-out that matches the Momentum bar. ("In motion" left: it repeated the tracked
          count.) */}
      <section className="grid grid-cols-3 gap-3">
        <Stat label="Bills tracked" value={noData ? '—' : stats.total} onClick={() => focusBills({})} />
        <Stat label="Enacted" value={noData ? '—' : stats.stages.enacted} onClick={() => focusBills({ status: 'enacted' })} />
        <Stat label="Advancing" value={noData ? '—' : stats.stages.advancing} hint="cleared at least one chamber" />
      </section>

      {/* Tab bar — one section on screen at a time instead of a page-long scroll. */}
      <nav role="tablist" aria-label={`${name} sections`} className="flex gap-1 overflow-x-auto border-b border-rule">
        {tabs.map(t => (
          <button
            key={t}
            role="tab"
            id={`tab-${t}`}
            aria-selected={tab === t}
            aria-controls={`panel-${t}`}
            onClick={() => openTab(t)}
            className={`-mb-px whitespace-nowrap border-b-2 px-3 py-2 text-sm transition-colors ${
              tab === t ? 'border-ink text-ink font-medium' : 'border-transparent text-ink-muted hover:text-ink'
            }`}
          >
            {TAB_LABEL[t]}
          </button>
        ))}
      </nav>

      {/* How to comply — the action layer: each enacted law → its next step, then upcoming deadlines.
          Region-generic: pathways are built for US, EU, and every foreign jurisdiction. */}
      {tab === 'comply' && (
        <section id="panel-comply" role="tabpanel" aria-labelledby="tab-comply" className="space-y-3">
          <div>
            <h2 className="font-serif text-lg text-ink">How to comply</h2>
            <p className="text-ink-subtle text-xs">
              For each enacted law, who a producer registers with and what to do next.
            </p>
          </div>

          {noData ? (
            <div className="space-y-2">{[...Array(2)].map((_, i) => <div key={i} className="h-20 bg-raised rounded animate-pulse" />)}</div>
          ) : stats.stages.enacted === 0 ? (
            <p className="rounded-lg border border-rule bg-raised px-4 py-3 text-body text-ink-muted">
              No enacted EPR law in {name} yet.{' '}
              {stats.total > 0 && (
                <button type="button" onClick={() => focusBills({})} className="text-action hover:underline">
                  See its bills
                </button>
              )}
            </p>
          ) : pathwaysLoading && pathways.length === 0 ? (
            <div className="space-y-2">{[...Array(2)].map((_, i) => <div key={i} className="h-20 bg-raised rounded animate-pulse" />)}</div>
          ) : pathwaysError ? (
            <p className="rounded-lg border border-rule bg-raised px-4 py-3 text-body text-ink-muted">
              Compliance details failed to load. Try again shortly.
            </p>
          ) : pathways.length === 0 ? (
            <p className="rounded-lg border border-rule bg-raised px-4 py-3 text-body text-ink-muted">
              Compliance pathways for {name} aren&rsquo;t available yet.
            </p>
          ) : actionable.length === 0 ? (
            <p className="rounded-lg border border-rule bg-raised px-4 py-3 text-body text-ink-muted">
              {name} has enacted circularity law, but none imposes a producer obligation yet (for example,
              labeling, disposal-ban or study laws).
            </p>
          ) : (
            <>
              {!hasPRO && (
                <p className="rounded-lg border border-rule bg-surface px-4 py-2.5 text-xs text-ink-subtle">
                  No producer responsibility organization (PRO) operates in {name} yet. Obligations are met
                  through individual filings or state-run programs.
                </p>
              )}
              <ul className="space-y-3">
                {(showAllPathways ? actionable : actionable.slice(0, PATHWAY_PAGE)).map(p => (
                  <PathwayCard key={p.bill_id} p={p} spellOutPro={p.bill_id === firstJoinPro} />
                ))}
              </ul>
              {actionable.length > PATHWAY_PAGE && (
                <button
                  onClick={() => setShowAllPathways(s => !s)}
                  className="link-quiet text-xs text-ink-muted"
                >
                  {showAllPathways
                    ? 'Show fewer'
                    : `Show all ${actionable.length} compliance actions`}
                </button>
              )}
              {pathways.length - actionable.length > 0 && (
                <p className="text-ink-subtle text-xs">
                  {pathways.length - actionable.length === 1
                    ? '1 more enacted law doesn’t place obligations on producers.'
                    : `${pathways.length - actionable.length} more enacted laws don’t place obligations on producers.`}{' '}
                  <button type="button" onClick={() => focusBills({ status: 'enacted' })} className="text-action hover:underline">
                    See them in Bills
                  </button>
                </p>
              )}
            </>
          )}

          {upcomingDeadlines.length > 0 && (
            <div className="space-y-2 pt-2">
              <h3 className="field-label">Upcoming deadlines</h3>
              <ul className="rounded-lg border border-rule divide-y divide-rule overflow-hidden">
                {upcomingDeadlines.map(d => (
                  <li key={d.id} className="px-4 py-2.5 flex items-baseline justify-between gap-3 bg-raised">
                    <span className="text-sm text-ink min-w-0">
                      {deadlineHeadline(d)}
                      {d.bill_number && <span className="text-ink-subtle"> · {d.bill_number}</span>}
                      <BindsTag binds={d.binds} className="ml-2 align-middle" />
                    </span>
                    <span className="text-xs text-ink-subtle whitespace-nowrap tabular-nums">{formatDate(d.deadline_date)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {tab === 'activity' && (
        <div id="panel-activity" role="tabpanel" aria-labelledby="tab-activity" className="space-y-6">
      {/* Momentum bar — same visual language as the leaderboard */}
      {stats.inMotion > 0 && (
        <section className="space-y-2">
          <h2 className="font-serif text-lg text-ink">Momentum</h2>
          <span className="flex h-2.5 w-full rounded-sm overflow-hidden bg-surface">
            {STAGES.map(s =>
              stats.stages[s.key] > 0 ? (
                <span
                  key={s.key}
                  title={`${stats.stages[s.key]} ${s.label.toLowerCase()}`}
                  style={{
                    width: `${(stats.stages[s.key] / stats.inMotion) * 100}%`,
                    backgroundColor: s.key === 'enacted' ? 'var(--atlas-status-enacted)' : `color-mix(in srgb, var(--atlas-status-moving) ${Math.round((s.opacity / 0.75) * 100)}%, transparent)`,
                  }}
                />
              ) : null,
            )}
          </span>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-subtle">
            {STAGES.map(s => (
              <span key={s.key} className="inline-flex items-center gap-1.5">
                <span className="inline-block w-3 h-3 rounded-sm" style={{ backgroundColor: s.key === 'enacted' ? 'var(--atlas-status-enacted)' : `color-mix(in srgb, var(--atlas-status-moving) ${Math.round((s.opacity / 0.75) * 100)}%, transparent)` }} />
                {s.label} · {stats.stages[s.key]}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Instrument mix */}
      {instrumentMix.length > 0 && (
        <section className="space-y-2">
          <h2 className="font-serif text-lg text-ink">Policy mix</h2>
          <div className="flex flex-wrap gap-2">
            {instrumentMix.map(([type, n]) => (
              <span key={type} className="inline-flex items-center gap-1.5 rounded border border-rule bg-raised px-3 py-1 text-xs">
                <span className="text-ink">{formatInstrumentType(type)}</span>
                <span className="font-serif tabular-nums text-ink-subtle">{n}</span>
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Curated "beyond the bills" programs / incentives (US-keyed content layer) */}
      {programs.length > 0 && (
        <section className="space-y-3">
          <div>
            <h2 className="font-serif text-lg text-ink">Notable programs &amp; incentives</h2>
            <p className="text-ink-subtle text-xs">
              Curated non-legislative programs, such as permanent-fund investment and standing incentives.
            </p>
          </div>
          <ul className="space-y-3">
            {programs.map((p, i) => (
              <li key={i} className="rounded-lg border border-rule bg-raised p-4">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted border border-rule rounded px-1.5 py-0.5">
                    {PROGRAM_KIND_LABEL[p.kind]}
                  </span>
                  <h3 className="font-serif text-ink">{p.title}</h3>
                </div>
                <p className="text-ink-muted text-body mt-1.5 leading-relaxed">{p.summary}</p>
                {(p.url || p.source) && (
                  <p className="text-xs text-ink-subtle mt-2">
                    {p.url ? (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-action hover:underline">
                        {p.source ?? 'Source'} &rarr;
                      </a>
                    ) : (
                      p.source
                    )}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

        </div>
      )}

      {/* Tracked bills */}
      {tab === 'bills' && (
      <section id="panel-bills" role="tabpanel" aria-labelledby="tab-bills" className="space-y-2">
        <div className="flex items-baseline gap-3">
          <h2 className="font-serif text-lg text-ink">Tracked bills</h2>
          {!isLoading && recentBills.length > 0 && (
            <span className="text-ink-subtle text-sm">{filteredBills.length} of {recentBills.length}</span>
          )}
        </div>
        {isLoading ? (
          <div className="space-y-2">{[...Array(4)].map((_, i) => <div key={i} className="h-12 bg-raised rounded animate-pulse" />)}</div>
        ) : recentBills.length > 0 ? (
          <>
            <BillFilters filters={filters} onChange={setFilters} hideState />
            {filteredBills.length > 0 ? (
              <BillTable bills={filteredBills} autoPageSize={10} />
            ) : (
              <p className="text-ink-muted text-body py-2">No bills match these filters.</p>
            )}
          </>
        ) : (
          <p className="text-ink-muted text-body">
            No tracked circularity legislation in {name} yet.{isUS ? '' : ` Coverage of this ${noun} is in progress.`}
          </p>
        )}
      </section>
      )}

      {/* City ordinances — curated municipal law (deconstruction, C&D diversion, reuse/foodware, bags),
          separate from the state-legislature counts above. */}
      {tab === 'cities' && cityBills.length > 0 && (
        <section id="panel-cities" role="tabpanel" aria-labelledby="tab-cities" className="space-y-2">
          <div>
            <h2 className="font-serif text-lg text-ink">City ordinances</h2>
            <p className="text-ink-subtle text-xs">
              Curated city ordinances in {name}. Not counted in the statewide totals above.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {cityCounts.map(([st, n]) => (
              <span key={st} className="inline-flex items-center gap-1.5 rounded border border-rule bg-raised px-3 py-1 text-xs">
                <span className="text-ink">{US_CITY_NAMES[st] ?? st}</span>
                <span className="font-serif tabular-nums text-ink-subtle">{n}</span>
              </span>
            ))}
          </div>
          <BillTable bills={cityBills} autoPageSize={10} />
        </section>
      )}
    </div>
  );
}

function Stat({ label, value, hint, danger, onClick }: { label: string; value: number | string; hint?: string; danger?: boolean; onClick?: () => void }) {
  const inner = (
    <>
      <div className={`font-serif text-2xl lining-nums proportional-nums ${danger ? 'text-urgency-high' : 'text-ink'}`}>{value}</div>
      <div className="text-xs text-ink-subtle">{label}</div>
    </>
  );
  const base = 'rounded-lg border border-rule bg-raised px-3 py-2.5';
  if (!onClick) {
    return <div className={base} title={hint}>{inner}</div>;
  }
  return (
    <button
      type="button"
      onClick={onClick}
      title={hint ? `${hint}. Select to filter.` : 'Select to filter the bills below'}
      className={`${base} text-left w-full transition-colors hover:border-ink-subtle hover:bg-surface focus:outline-none focus:border-ink`}
    >
      {inner}
    </button>
  );
}

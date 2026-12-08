'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DOORS_LAYOUT } from '@/lib/doors';
import { useBills } from '@/hooks/useBills';
import { useFederalSummary } from '@/hooks/useFederal';
import { useRegion } from '@/components/layout/RegionContext';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { RegionFilter, regionLabel } from '@/components/insights/RegionFilter';
import { ButterflyExplorer } from '@/components/insights/ButterflyExplorer';
import { RankingTicker } from '@/components/rankings/RankingTicker';
import { HeadlineScroll } from '@/components/rankings/HeadlineScroll';
import { STATE_NAMES } from '@/lib/utils';
import { EU_MEMBERS, jurisdictionDisplayName } from '@/lib/jurisdictions';
import { track } from '@/lib/analytics';

/**
 * Pipeline stages, ordered from earliest to latest. A bill's momentum is how far
 * right it has reached. Opacity climbs with progress so a more-saturated bar reads
 * as "more advanced," independent of how many bills a state has filed.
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

const ENACTED = new Set(['enacted', 'signed']);

type SortMode = 'active' | 'enacted';

// ── Two ranks (see WorldStandings) ──────────────────────────────────────────────────────────────
// ENACTED — laws in force, the fair cross-jurisdiction comparison (the metric the homepage globe
// shades by). ACTIVITY — a plain count of every tracked bill (all statuses), plus US federal
// regulatory actions, so it reads as an honest tally of movement rather than an abstract index.
// `total` counts every bill regardless of status; the per-stage fields drive the momentum bar.
type StageTally = { introduced: number; committee: number; advancing: number; enacted: number; total: number };
const blankStage = (): StageTally => ({ introduced: 0, committee: 0, advancing: 0, enacted: 0, total: 0 });

function tallyStage(t: StageTally, status: string | null | undefined): void {
  t.total += 1; // every tracked bill counts toward Activity, whatever its status
  const stage = STAGE_OF[(status ?? '').toLowerCase()];
  if (stage) t[stage] += 1; // failed/vetoed/dead map to no stage — the momentum bar shows LIVE movement
}

/**
 * Rankings — benchmarking the regions enabling the circular economy.
 *
 * The page's job is to send readers into the jurisdiction profiles, not to be a table: the ranking is a
 * ticker of links at the top, the documented outcomes step past as you scroll, and the butterfly shows
 * what the selected region's laws cover. A sub-national board appears only when it means something —
 * the US states when the US is selected, the member states for the EU. The full national list is kept
 * one click down, so every profile stays reachable without the ticker.
 */
export default function StatesPage() {
  // Doors layout: Rankings is a tab on Insights (founder, 2026-12-07), so this route forwards there.
  const router = useRouter();
  useEffect(() => {
    if (DOORS_LAYOUT) router.replace(`/insights/?tab=rankings${window.location.search.replace(/^\?/, '&')}`);
  }, [router]);
  if (DOORS_LAYOUT) return null;
  return <LegacyStatesPage />;
}

/** The Rankings tab on Insights (doors layout): the national ranking, then the US or EU board when the
 *  scope picks one. The outcome headlines and the butterfly are left out: Insights has both as tabs. */
export function RankingsPanel() {
  const { regions, setRegions } = useRegion();
  const usSelected = regions.includes('US');
  const euSelected = !usSelected && (regions.includes('EU') || regions.some(r => r in EU_MEMBERS));
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <RegionFilter
          selected={regions}
          onChange={r => { setRegions(r); track('rankings_region', { regions: r.join(',') || 'all' }); }}
          variant="toolbar"
        />
        <WorldStandings />
      </div>
      {(usSelected || euSelected) && (
        <section className="space-y-4">
          {usSelected ? <UsStandings /> : <RegionStandings />}
        </section>
      )}
    </div>
  );
}

function LegacyStatesPage() {
  const { regions, setRegions } = useRegion();
  const usSelected = regions.includes('US');
  const euSelected = !usSelected && (regions.includes('EU') || regions.some(r => r in EU_MEMBERS));
  const scopeName = regions.length === 0 ? 'every region' : regions.map(regionLabel).join(', ');

  return (
    <div className="mx-auto max-w-5xl space-y-12 p-4 sm:p-6">
      <div className="space-y-5">
        <GazetteHeader title="Rankings" subtitle="Regions ranked by circular-economy law" />
        <WorldStandings />
      </div>

      <HeadlineScroll />

      {(usSelected || euSelected) && (
        <section className="space-y-4">
          {usSelected ? <UsStandings /> : <RegionStandings />}
        </section>
      )}

      <RankingsButterfly regions={regions} setRegions={setRegions} scopeName={scopeName} />
    </div>
  );
}

/** What the selected region's laws cover — the butterfly, scoped by the same region picker as the rest
 *  of the site, so picking a place here re-scopes the boards above too. */
function RankingsButterfly({ regions, setRegions, scopeName }: {
  regions: string[]; setRegions: (r: string[]) => void; scopeName: string;
}) {
  const { data: allBills } = useBills({ ce_relevant: true, limit: 5000, regions: 'all' });
  const regionKey = regions.join(',');
  const bills = useMemo(
    () => (allBills ? allBills.filter(b => !regions.length || regions.includes(b.region)) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [allBills, regionKey],
  );
  return (
    <section aria-labelledby="rank-butterfly-title" className="space-y-3">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="rank-butterfly-title" className="font-serif text-2xl text-ink">What the laws cover</h2>
          <p className="mt-1 text-sm text-ink-subtle">
            Laws in force in {scopeName}, by butterfly category. Select a category to see its laws.
          </p>
        </div>
        <RegionFilter
          selected={regions}
          onChange={r => { setRegions(r); track('rankings_region', { regions: r.join(',') || 'all' }); }}
          variant="toolbar"
        />
      </div>
      <ButterflyExplorer bills={bills} groupByCountry={regions.length > 0} baseStatus="enacted" haloColor="var(--bg-secondary)" />
    </section>
  );
}

/** US-state momentum leaderboard — the original "State Standings" board. */
function UsStandings() {
  const { data: bills = [], isLoading, isError, refetch } = useBills({ ce_relevant: true, limit: 5000 });
  const [sortBy, setSortBy] = useState<SortMode>('active');

  const ranking = useMemo(() => {
    const blank = () => ({ introduced: 0, committee: 0, advancing: 0, enacted: 0 } as Record<StageKey, number>);
    const stages: Record<string, Record<StageKey, number>> = {};
    const counts: Record<string, number> = {};
    bills.forEach(b => {
      if (b.region !== 'US') return;
      counts[b.state] = (counts[b.state] ?? 0) + 1;
      const stage = STAGE_OF[(b.status ?? '').toLowerCase()];
      if (stage) (stages[b.state] ??= blank())[stage] += 1;
    });
    return Object.keys(STATE_NAMES)
      .map(abbr => {
        const s = stages[abbr] ?? blank();
        // Bills still alive in the pipeline (excludes failed/vetoed) — the basis for the bar.
        const inMotion = s.introduced + s.committee + s.advancing + s.enacted;
        return { abbr, name: STATE_NAMES[abbr], count: counts[abbr] ?? 0, inMotion, ...s };
      })
      .sort((a, b) =>
        sortBy === 'enacted'
          ? b.enacted - a.enacted || b.count - a.count || a.name.localeCompare(b.name)
          : b.count - a.count || a.name.localeCompare(b.name),
      );
  }, [bills, sortBy]);

  const active = ranking.filter(r => r.count > 0);
  const dormant = ranking.filter(r => r.count === 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h2 className="font-serif text-2xl text-ink">US states</h2>
        <div className="inline-flex rounded-md border border-rule overflow-hidden text-xs">
          {([['active', 'Most active'], ['enacted', 'Most enacted']] as const).map(([mode, label]) => (
            <button
              key={mode}
              onClick={() => setSortBy(mode)}
              aria-pressed={sortBy === mode}
              className={`px-3 py-1.5 font-mono uppercase tracking-wide transition-colors ${
                sortBy === mode
                  ? 'bg-action text-bg'
                  : 'bg-raised text-ink-subtle hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <p className="text-ink-muted text-body -mt-2">
        {sortBy === 'enacted'
          ? 'Ranked by bills enacted. Bars show momentum: how far each state’s bills have advanced.'
          : 'Ranked by bills introduced. Bars show momentum: how far each state’s bills have advanced.'}
      </p>

      {/* Momentum legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-subtle">
        {STAGES.map(s => (
          <span key={s.key} className="inline-flex items-center gap-1.5">
            <span
              className="inline-block w-3 h-3 rounded-sm"
              style={{ backgroundColor: s.key === 'enacted' ? 'var(--atlas-status-enacted)' : `color-mix(in srgb, var(--atlas-status-moving) ${Math.round((s.opacity / 0.75) * 100)}%, transparent)` }}
            />
            {s.label}
          </span>
        ))}
      </div>

      {isError ? (
        <div className="surface-inset px-4 py-8 text-center space-y-2">
          <p className="text-body text-ink">Couldn&rsquo;t load state standings.</p>
          <button onClick={() => refetch()} className="text-sm text-action hover:underline">
            Try again
          </button>
        </div>
      ) : isLoading ? (
        <div className="space-y-2">{[...Array(8)].map((_, i) => <div key={i} className="h-9 bg-raised rounded animate-pulse" />)}</div>
      ) : (
        <ol className="rounded-lg border border-rule overflow-hidden">
          <li className="flex items-center gap-3 bg-raised px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">
            <span className="w-6 text-right">#</span>
            <span className="w-8">St</span>
            <span className="flex-1">Momentum</span>
            <span className="w-16 text-right">Enacted</span>
            <span className="w-12 text-right">Bills</span>
          </li>
          {active.map((r, i) => (
            <li key={r.abbr} className="border-t border-rule">
              <Link
                href={`/jurisdictions/us/${r.abbr.toLowerCase()}/`}
                className="flex items-center gap-3 px-4 py-2 hover:bg-raised"
              >
                <span className="font-serif text-ink-subtle w-6 text-right tabular-nums">{i + 1}</span>
                <span className="font-mono font-bold text-ink-muted w-8" title={r.name}>{r.abbr}</span>
                <span className="flex-1 min-w-0">
                <span className="flex h-2.5 w-full rounded-sm overflow-hidden bg-surface" title={momentumTitle(r)}>
                  {STAGES.map(s =>
                    r[s.key] > 0 ? (
                      <span
                        key={s.key}
                        style={{
                          width: `${(r[s.key] / r.inMotion) * 100}%`,
                          backgroundColor: s.key === 'enacted' ? 'var(--atlas-status-enacted)' : `color-mix(in srgb, var(--atlas-status-moving) ${Math.round((s.opacity / 0.75) * 100)}%, transparent)`,
                        }}
                      />
                    ) : null,
                  )}
                </span>
              </span>
                <span className="text-ink-subtle text-sm tabular-nums w-16 text-right">{r.enacted || '—'}</span>
                <span className="font-serif text-ink tabular-nums w-12 text-right">{r.count}</span>
              </Link>
            </li>
          ))}
        </ol>
      )}

      {dormant.length > 0 && (
        <section className="border-t border-rule pt-5">
          <h2 className="font-serif text-xl text-ink mb-1">No tracked legislation</h2>
          <p className="text-ink-muted text-body mb-3">
            {dormant.length} {dormant.length === 1 ? 'state has' : 'states have'} no tracked circularity legislation yet.
          </p>
          <div className="flex flex-wrap gap-2">
            {dormant.map(r => (
              <Link
                key={r.abbr}
                href={`/jurisdictions/us/${r.abbr.toLowerCase()}/`}
                title={r.name}
                className="font-mono text-xs border border-rule rounded px-2 py-1 text-ink-subtle hover:text-ink hover:border-ink-subtle"
              >
                {r.abbr}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

/**
 * EU board — EU-wide act + member countries. This corpus is enacted-heavy national law with no
 * introduced→enacted funnel, so we rank by bill count and show an enacted-share bar instead of the
 * US momentum stages. (The world/all-regions view is the two-column WorldStandings below.)
 */
function RegionStandings() {
  // region: 'all' — the endpoint defaults to US-only, but this board filters to EU rows, so without
  // it the EU list would always be empty.
  const { data: bills = [], isLoading, isError, refetch } = useBills({ ce_relevant: true, limit: 5000, region: 'all' });

  const rows = useMemo(() => {
    const groups: Record<string, { region: string; code: string; count: number; enacted: number }> = {};
    for (const b of bills) {
      if (b.region === 'US') continue;
      const isEuWide = b.region === 'EU';
      const isMember = b.region in EU_MEMBERS;
      if (!(isEuWide || isMember)) continue;
      const key = isEuWide ? 'EU' : b.region;
      const g = (groups[key] ??= { region: key, code: key, count: 0, enacted: 0 });
      g.count += 1;
      if (ENACTED.has((b.status ?? '').toLowerCase())) g.enacted += 1;
    }
    return Object.values(groups)
      .map(g => ({ ...g, name: jurisdictionDisplayName(g.region, g.code) }))
      .sort((a, b) => b.count - a.count || b.enacted - a.enacted || a.name.localeCompare(b.name));
  }, [bills]);

  const title = 'EU member states';
  const subtitle = 'Circular-economy law across the European Union';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl text-ink">{title}</h2>
        <p className="mt-1 text-sm text-ink-subtle">{subtitle}</p>
      </div>

      <p className="text-ink-muted text-body -mt-2">
        Ranked by tracked laws. Bars show the share enacted; most national law is already in force.
      </p>

      {isError ? (
        <div className="surface-inset px-4 py-8 text-center space-y-2">
          <p className="text-body text-ink">Couldn&rsquo;t load standings.</p>
          <button onClick={() => refetch()} className="text-sm text-action hover:underline">Try again</button>
        </div>
      ) : isLoading ? (
        <div className="space-y-2">{[...Array(6)].map((_, i) => <div key={i} className="h-9 bg-raised rounded animate-pulse" />)}</div>
      ) : rows.length === 0 ? (
        <p className="rounded-lg border border-rule bg-raised px-4 py-6 text-body text-ink-muted text-center">
          No tracked laws in this region yet.
        </p>
      ) : (
        <ol className="rounded-lg border border-rule overflow-hidden">
          <li className="flex items-center gap-3 bg-raised px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">
            <span className="w-6 text-right">#</span>
            <span className="w-8">Jx</span>
            <span className="flex-1">Jurisdiction</span>
            <span className="w-16 text-right">Enacted</span>
            <span className="w-12 text-right">Laws</span>
          </li>
          {rows.map((r, i) => (
            <li key={`${r.region}/${r.code}`} className="border-t border-rule">
              <Link
                href={`/jurisdictions/${r.region.toLowerCase()}/${r.code.toLowerCase()}/`}
                className="flex items-center gap-3 px-4 py-2 hover:bg-raised"
              >
                <span className="font-serif text-ink-subtle w-6 text-right tabular-nums">{i + 1}</span>
                <span className="font-mono font-bold text-ink-muted w-8" title={r.name}>{r.code}</span>
                <span className="flex-1 min-w-0 flex items-center gap-2">
                  <span className="truncate text-sm text-ink">{r.name}</span>
                  <span className="flex-1 h-2 rounded-sm overflow-hidden bg-surface min-w-8" title={`${r.enacted} of ${r.count} enacted`}>
                    <span
                      className="block h-full"
                      style={{ width: `${r.count ? (r.enacted / r.count) * 100 : 0}%`, backgroundColor: 'var(--atlas-status-enacted)' }}
                    />
                  </span>
                </span>
                <span className="text-ink-subtle text-sm tabular-nums w-16 text-right">{r.enacted || '—'}</span>
                <span className="font-serif text-ink tabular-nums w-12 text-right">{r.count}</span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

/**
 * One row shared by both Standings columns. The jurisdiction NAME is the `flex-1` element and the
 * progress bar is FIXED-width — previously the bar grew (`flex-1`) and starved the name to zero in the
 * narrow two-column desktop grid, so the name showed on mobile (wide single column) but vanished on
 * desktop. The bar hides below `sm` to give the name the whole row on the smallest screens.
 */
function StandingRow({ rank, code, name, href, primary, secondary, barPct, tag, note }: {
  rank: number; code: string; name: string; href: string;
  primary: number | string; secondary: number | string; barPct: number; tag?: string; note?: string;
}) {
  return (
    <li className="border-t border-rule first:border-t-0">
      <Link href={href} className="flex items-center gap-2.5 px-3 py-2 hover:bg-raised">
        <span className="font-serif text-ink-subtle w-5 text-right tabular-nums shrink-0">{rank}</span>
        <span className="font-mono font-bold text-ink-muted w-9 shrink-0" title={name}>{code}</span>
        <span className="flex-1 min-w-0 truncate text-sm text-ink" title={name}>{name}</span>
        {tag && (
          <span className="shrink-0 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle border border-rule rounded px-1 leading-4">
            {tag}
          </span>
        )}
        {note && <span className="shrink-0 text-xs text-ink-subtle whitespace-nowrap hidden md:inline">{note}</span>}
        <span className="hidden sm:block w-14 h-2 rounded-sm overflow-hidden bg-surface shrink-0" title={`${Math.round(barPct)}%`}>
          <span className="block h-full" style={{ width: `${Math.min(100, barPct)}%`, backgroundColor: 'var(--atlas-rose)' }} />
        </span>
        <span className="text-ink-subtle text-xs tabular-nums w-8 text-right shrink-0">{secondary || '—'}</span>
        <span className="font-serif text-ink tabular-nums w-9 text-right shrink-0">{primary}</span>
      </Link>
    </li>
  );
}

// A ranked jurisdiction row (a country in the national column, or a US state in the sub-national one).
// `combinedEnacted`/`combinedMotion` fold in the country's sub-national tier (US states today); they
// only differ from the national figures for a federation with tracked sub-national law.
type StandingEntry = {
  region: string; code: string; name: string;
  enacted: number; motion: number; activity: number;
  combinedEnacted: number; combinedMotion: number;
};

/**
 * The national ranking, as the ticker at the top of Rankings (plus the full list one click down).
 * Ranked by ENACTED laws in force — national law is enacted-heavy with no introduced→enacted funnel, so
 * enacted is the fair comparison across borders. The toggle is "National" vs "Combined": Combined folds
 * each country's sub-national enacted laws into its total — today only the US has a tracked
 * sub-national tier, so Combined is what lifts the US (no federal EPR statute) on the strength of its
 * states. It generalizes as more federations gain state coverage. (Foreign provinces collapse to their
 * country code in the data — see foreign_id in app/ingestion/foreign.py.)
 *
 * The US state board is no longer a standing second column: it shows on Rankings only when the US is
 * selected (UsStandings).
 */
function WorldStandings() {
  // region: 'all' is REQUIRED here — the /bills endpoint defaults to US-only when no region is given,
  // so without this the national column would only ever show the United States (no France/Japan/…).
  const { data: bills = [], isLoading, isError, refetch } = useBills({ ce_relevant: true, limit: 5000, region: 'all' });
  // US FEDERAL regulatory activity — agency rulemakings (EPA/GSA/FTC) live in a separate table from
  // bills. They feed the sub-national ACTIVITY score only (movement, not enacted law); the national
  // column ranks purely by enacted law and never counts them.
  // The rollup line needs ONE number (how many federal actions there are). The rows behind it are
  // CAP_FEDERAL now, so read the ungated count rather than pulling 500 gated records to call .length
  // on them.
  const { data: federalStats } = useFederalSummary();
  const federalCount = federalStats?.total ?? 0;
  const [natView, setNatView] = useState<'national' | 'combined'>('national'); // left column: enacted scope

  const { nations, usRollup } = useMemo(() => {
    const stStage: Record<string, StageTally> = {};
    const natStage: Record<string, StageTally> = { US: blankStage() };
    const natMeta: Record<string, { region: string; code: string; name: string }> = {
      US: { region: 'US', code: 'US', name: 'United States' },
    };
    for (const b of bills) {
      if (b.region === 'US') {
        if (b.state && b.state in STATE_NAMES) tallyStage((stStage[b.state] ??= blankStage()), b.status);
        else if (!b.state || b.state === 'US') tallyStage(natStage.US, b.status); // state == "US" → federal law
        // City ordinances (state "<ST>-<CITY>") are neither state nor federal law — they rank nowhere.
        continue;
      }
      // Foreign / EU: region is the country/bloc bucket (region == state for foreign national law).
      natMeta[b.region] ??= { region: b.region, code: b.region, name: jurisdictionDisplayName(b.region, b.region) };
      tallyStage((natStage[b.region] ??= blankStage()), b.status);
    }

    const toRow = (meta: { region: string; code: string; name: string }, s: StageTally, activityBonus = 0): StandingEntry => {
      const enacted = s.enacted;
      const motion = s.introduced + s.committee + s.advancing + s.enacted;
      return { ...meta, enacted, motion, activity: s.total + activityBonus, combinedEnacted: enacted, combinedMotion: motion };
    };

    const states = Object.keys(stStage)
      .map(abbr => toRow({ region: 'US', code: abbr, name: STATE_NAMES[abbr] ?? abbr }, stStage[abbr]))
      .filter(r => r.motion > 0);

    // Per-country sub-national totals, folded into the national row's "Combined" view. Only the US has a
    // tracked sub-national tier today; the map generalizes as more federations gain state coverage.
    const subEnactedByCountry: Record<string, { enacted: number; motion: number }> = {
      US: {
        enacted: states.reduce((n, r) => n + r.enacted, 0),
        motion: states.reduce((n, r) => n + r.motion, 0),
      },
    };

    const nations = Object.keys(natStage).map(code => {
      const row = toRow(natMeta[code], natStage[code]);
      const sub = subEnactedByCountry[code];
      if (sub) { row.combinedEnacted = row.enacted + sub.enacted; row.combinedMotion = row.motion + sub.motion; }
      return row;
    });

    // Per-country combined rollup callout: the US across every tier (federal + all 50 states).
    const usNat = nations.find(n => n.code === 'US')!;
    const usRollup = {
      enacted: usNat.combinedEnacted,
      motion: usNat.combinedMotion,
      states: states.length,
      federalActions: federalCount,
    };

    return { nations, usRollup };
  }, [bills, federalCount]);

  // National column ranks by enacted law only; "Combined" swaps in the tier-combined figures.
  const isCombined = natView === 'combined';
  const sortedNations = useMemo(() => {
    const key = (r: StandingEntry) => (isCombined ? r.combinedEnacted : r.enacted);
    const tie = (r: StandingEntry) => (isCombined ? r.combinedMotion : r.motion);
    return [...nations].sort((a, b) => key(b) - key(a) || tie(b) - tie(a) || a.name.localeCompare(b.name));
  }, [nations, isCombined]);
  const natRowFor = (r: StandingEntry) =>
    isCombined
      ? { primary: r.combinedEnacted, secondary: r.combinedMotion, barPct: r.combinedMotion ? (r.combinedEnacted / r.combinedMotion) * 100 : 0 }
      : { primary: r.enacted, secondary: r.motion, barPct: r.motion ? (r.enacted / r.motion) * 100 : 0 };

  const Toggle = <T extends string>({ value, options, onChange }: {
    value: T; options: readonly (readonly [T, string])[]; onChange: (v: T) => void;
  }) => (
    <div className="inline-flex rounded-md border border-rule overflow-hidden text-xs">
      {options.map(([mode, label]) => (
        <button
          key={mode}
          onClick={() => onChange(mode)}
          aria-pressed={value === mode}
          className={`px-2.5 py-1 font-mono uppercase tracking-wide transition-colors ${
            value === mode ? 'bg-action text-bg' : 'bg-raised text-ink-subtle hover:text-ink'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );

  const profileHref = (r: StandingEntry) => `/jurisdictions/${r.region.toLowerCase()}/${r.code.toLowerCase()}/`;
  const tickerEntries = sortedNations
    .map(r => ({ code: r.code, name: r.name, href: profileHref(r), count: natRowFor(r).primary }))
    .filter(e => e.count > 0);
  const natToggle = (
    <Toggle value={natView} onChange={v => { setNatView(v); track('rankings_view', { view: v }); }}
      options={[['national', 'National'], ['combined', 'Combined']] as const} />
  );

  if (isError) {
    return (
      <div className="surface-inset px-4 py-8 text-center space-y-2">
        <p className="text-body text-ink">Couldn&rsquo;t load the rankings.</p>
        <button onClick={() => refetch()} className="text-sm text-action hover:underline">Try again</button>
      </div>
    );
  }
  if (isLoading) return <div className="h-11 rounded bg-raised animate-pulse" />;

  return (
    <div className="space-y-3">
      {/* Ranked by enacted law: national statutes only, or Combined with each country's sub-national
          tier folded in (today the US and its states — which is what lifts the US). */}
      <RankingTicker entries={tickerEntries} controls={natToggle} />
      <details className="group text-sm">
        <summary className="cursor-pointer list-none text-ink-muted hover:text-ink">
          <span className="link-arrow">Full ranking — {tickerEntries.length} regions</span>
        </summary>
        <ol className="mt-3 rounded-lg border border-rule overflow-hidden">
          {sortedNations.map((r, i) => {
            const v = natRowFor(r);
            return (
              <StandingRow key={`${r.region}/${r.code}`} rank={i + 1} code={r.code} name={r.name}
                href={profileHref(r)} primary={v.primary} secondary={v.secondary} barPct={v.barPct}
                tag={r.region === 'US' && !isCombined ? 'federal' : undefined} />
            );
          })}
        </ol>
        <p className="mt-2 text-meta text-ink-subtle">
          Laws in force per region. The smaller figure counts pending measures.{' '}
          <span className="tabular-nums">{usRollup.federalActions}</span>{' '}
          <Link href="/federal" className="text-action hover:underline">US federal regulatory actions</Link> are tracked separately.
        </p>
      </details>
    </div>
  );
}

function momentumTitle(r: Record<StageKey, number> & { name: string }): string {
  const parts = STAGES.filter(s => r[s.key] > 0).map(s => `${r[s.key]} ${s.label.toLowerCase()}`);
  return parts.length ? `${r.name}: ${parts.join(', ')}` : r.name;
}

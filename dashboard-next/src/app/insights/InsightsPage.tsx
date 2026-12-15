'use client';

import { useEffect, useMemo, useState } from 'react';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { BillTimelineChart } from '@/components/insights/BillTimelineChart';
import { StanceMomentumChart } from '@/components/insights/StanceMomentumChart';
import { CollectionTargetBasisChart } from '@/components/insights/CollectionTargetBasisChart';
import { FeeCoverageChart } from '@/components/insights/FeeCoverageChart';
import { InstrumentMaterialMatrix } from '@/components/insights/InstrumentMaterialMatrix';
import { RegionInstrumentMatrix } from '@/components/insights/RegionInstrumentMatrix';
import { RealWorldImpact } from '@/components/insights/RealWorldImpact';
import { OutliersPlaylist } from '@/components/insights/OutliersPlaylist';
import { MaterialRegimeMap } from '@/components/insights/MaterialRegimeMap';
import { InsightsButterfly } from '@/components/insights/InsightsButterfly';
import { RankingsPanel } from '@/app/states/StatesPage';
import { useRegion } from '@/components/layout/RegionContext';
import { RegionFilter } from '@/components/insights/RegionFilter';
import { DOORS_LAYOUT } from '@/lib/doors';
import { useAuth } from '@/components/auth/AuthContext';
import { LockIcon } from '@/components/ui/icons';
import { fetchBillTimeline } from '@/lib/api';
import { track } from '@/lib/analytics';
import type { BillTimelinePoint } from '@/lib/types';
import { formatCount } from '@/lib/format';

// Tabs group the visualizations so the page isn't one long scroll.
//
// 2026-10-30: Butterfly LEADS — the most visual view, and the one that answers "what does this
// region's law actually cover" at a glance. One row of four equal tabs. Two views are ARCHIVED, not
// deleted (their components stay; restoring one is a tab entry + an import):
//   - Flows (BillFlowSankey) — tab removed.
//   - Momentum's "Shots on goal" timeline (BillTimelineChart, instrument pills) — removed from the
//     Momentum tab; the chart still renders in the non-member teaser below.
//
// Before that, Momentum led. The old first tab was "World", whose global-coverage choropleth said the same thing
// as the globe on Explore — so the briefing room opened on a restatement of the front page. Momentum
// (are these laws multiplying, and in which direction?) is the question the corpus can answer and the
// map can't, so it opens the page; Coverage — which instruments meet which materials — follows.
//
// "World" is gone. Its two sections split: the global map was a duplicate and is dropped, and the
// regulatory-personality matrix (region × instrument) moved into Coverage, where the other matrix
// already lived. Two tabs both called "coverage" was the confusion.
//
// The region multi-select applies to Momentum ALONE (see the filter inside that panel). Coverage now
// reads the whole corpus deliberately: it's a "what has ever been tried, anywhere" reference, and a
// region filter left on from another tab quietly emptied its cells.
//
// Geography · US has MOVED to the admin console's "Pending Insights" tab. It was admin-only here,
// which made this page carry a tab only one person could see, on top of analysis that isn't finished:
// the passage-gap, cycle, and champion views all rest on OpenStates sponsor/vote data backfilled for
// US states alone. Unfinished work belongs in the staging ground with the unreviewed outcome queue,
// not behind a hidden flap on a member-facing page. The views themselves live on in
// components/insights/GeographyPanels — promoting one back is an import.
// See memory: state-profile-pages / legislative-analytics-dump.
const ALL_TABS = [
  { id: 'butterfly', label: 'Butterfly' },
  { id: 'rankings', label: 'Rankings' },
  { id: 'momentum', label: 'Momentum' },
  { id: 'coverage', label: 'Coverage' },
  { id: 'impact', label: 'Impact' },
] as const;
type TabId = (typeof ALL_TABS)[number]['id'];
// Rankings joined as a tab in the doors layout (founder, 2026-12-07: it was its own nav item, and its
// outcome headlines repeated the Impact tab). /states forwards to ?tab=rankings there.
const TABS = DOORS_LAYOUT ? ALL_TABS : ALL_TABS.filter(t => t.id !== 'rankings');
// Tabs open without an account in the doors layout: Rankings was a public page before it moved here,
// and the butterfly already opened the signed-out page.
const OPEN_TABS: TabId[] = ['butterfly', 'rankings'];

/**
 * Insights — a curated, link-shareable briefing room for legislative staffers. A Pro membership
 * feature: surfaced in the nav for Pro members/admins, gated with the standard sign-up-or-purchase
 * card for everyone else (still reachable by URL, where the gate does the selling). Organized into
 * tabs (Butterfly / Momentum / Coverage / Impact) with a region filter on the
 * cross-jurisdiction views.
 */

function Section({
  title,
  kicker,
  children,
}: {
  title: string;
  kicker?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-lg border border-rule bg-raised p-5 sm:p-6 space-y-4">
      <div>
        {kicker && (
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
            {kicker}
          </p>
        )}
        <h2 className="font-serif text-xl text-ink">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg border border-rule bg-bg p-4">
      <div className="font-bold text-ink text-2xl">{value}</div>
      <div className="text-ink-subtle text-xs mt-0.5">{label}</div>
    </div>
  );
}

export default function InsightsPage() {
  const [tab, setTab] = useState<TabId>('butterfly');
  // ?tab= deep links (doors: /states forwards to ?tab=rankings; the dashboard links tabs directly).
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('tab');
    if (t && TABS.some(x => x.id === t)) setTab(t as TabId);
  }, []);
  const pickTab = (id: TabId) => {
    setTab(id);
    track('insights_tab', { tab: id });
    if (DOORS_LAYOUT) {
      const q = new URLSearchParams(window.location.search);
      q.set('tab', id);
      window.history.replaceState(null, '', `${window.location.pathname}?${q}`);
    }
  };
  // The region selection now lives IN the Momentum panel rather than in the site-wide bar under the
  // nav (which /insights no longer renders — see REGION_BAR_HIDDEN in AppShell). It's still the same
  // shared RegionContext, so a selection made here survives a nav to Explore and back.
  const { regions, setRegions, regionsParam: regionsCsv } = useRegion();
  const { isPro, isAdmin, openAuth } = useAuth();

  const [points, setPoints] = useState<BillTimelinePoint[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    setPoints(null);
    fetchBillTimeline({ regions: regionsCsv })
      .then((d) => {
        if (!cancelled) setPoints(d);
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Could not load timeline.');
      });
    return () => {
      cancelled = true;
    };
  }, [regionsCsv]);

  // Headline figures: total laws on the books, and the current year's introductions.
  // points are region-grouped now, so sum across regions for the aggregate stat.
  //
  // The introductions figure used to be labelled "(peak year)", picked by max(). That was a coverage
  // artifact dressed up as a finding: continuous bill tracking only starts ~2019, so the peak is
  // always the newest year and the label implied a record where there was only a deeper dataset.
  // Now it names the year plainly and lets the chart carry the trend.
  const stats = useMemo(() => {
    if (!points) return null;
    const enacted = points.filter((p) => p.status === 'enacted').reduce((s, p) => s + p.count, 0);
    const introByYear = new Map<number, number>();
    for (const p of points) {
      if (p.status === 'introduced') introByYear.set(p.year, (introByYear.get(p.year) ?? 0) + p.count);
    }
    const latestIntroYear = introByYear.size ? Math.max(...introByYear.keys()) : 0;
    const latestIntro = { year: latestIntroYear, count: introByYear.get(latestIntroYear) ?? 0 };
    const firstYear = points.reduce((m, p) => Math.min(m, p.year), Infinity);
    return { enacted, latestIntro, firstYear: Number.isFinite(firstYear) ? firstYear : null };
  }, [points]);

  // The full Insights page needs a free account (no paid tier gates it any more). An anonymous visitor
  // gets one real chart rather than a wall: the enacted-laws-over-time view, with the headline figures
  // above it, then a sign-in card naming what the account opens.
  //
  // The teaser is built from data that is ALREADY PUBLIC (/bills/timeline — the same aggregate the
  // pricing ledger sums), not from a softened version of the gated routes. That distinction is what
  // lets the server gate stay absolute: /insights/* still 403s, and nothing here asks it to bend.
  // Kept after the hooks above so the rules-of-hooks order is stable.
  const signedIn = isPro || isAdmin;
  const preview = (
      <>
        <section className="space-y-4">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
              Free preview
            </p>
            <h2 className="font-serif text-xl text-ink">
              {stats?.firstYear ? `Circular-economy law since ${stats.firstYear}, in one line` : 'Circular-economy law over time, in one line'}
            </h2>
            <p className="text-ink-muted text-body leading-relaxed mt-1">
              Every law and bill Atlas tracks, by the year it moved.
            </p>
          </div>

          {stats && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {/* /bills/timeline counts distinct laws (is_amending excluded). It runs above "laws in force"
                  because it includes laws enacted but not yet in force. */}
              <Stat
                value={formatCount(stats.enacted)}
                label="Laws enacted to date, amendments excluded"
              />
              {stats.latestIntro.year > 0 && (
                <Stat
                  value={formatCount(stats.latestIntro.count)}
                  label={`Bills introduced in ${stats.latestIntro.year} so far`}
                />
              )}
              {stats.firstYear && <Stat value={`${stats.firstYear}`} label="Earliest law tracked" />}
            </div>
          )}

          {error ? (
            <p className="text-sm text-error">{error}</p>
          ) : !points ? (
            <div className="h-[360px] w-full animate-pulse rounded-lg bg-surface" />
          ) : (
            <BillTimelineChart points={points} />
          )}
        </section>

        {/* What's behind the sign-in, named specifically: saying what each view answers is what makes
            the account worth creating. */}
        <section className="surface-card p-6 space-y-4">
          <div>
            <h2 className="font-serif text-xl text-ink">More analysis</h2>
            <p className="text-ink-muted text-body mt-1">Free with an account.</p>
          </div>
          <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2 text-body text-ink-muted">
            {[
              ['Momentum', 'whether bills are strengthening obligations or rolling them back'],
              ['Region-by-region trajectories', 'the enacted-law line for any set of regions'],
              ['Policy mix', 'the tool each region uses most'],
              ['Instrument × material', 'which policy tools are aimed at which materials'],
              ['Producer fees', 'fee rates as written in each law'],
              ['Real-world impact', 'documented outcomes of enacted laws, with citations'],
            ].map(([title, desc]) => (
              <li key={title} className="flex gap-2">
                <LockIcon className="text-xs mt-1 shrink-0 text-ink-subtle" />
                <span>
                  <span className="text-ink font-medium">{title}</span> — {desc}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => { track('cta_click', { entry_source: 'insights_teaser_signin' }); openAuth(); }}
              className="rounded-md bg-action px-5 py-2 text-sm font-medium text-bg hover:opacity-90"
            >
              Sign up free
            </button>
          </div>
        </section>
      </>
  );

  if (!signedIn && !DOORS_LAYOUT) {
    return (
      <div className="page py-10 space-y-6">
        <GazetteHeader
          title="Insights"
          subtitle="Where circular-economy law is growing, and what it has changed"
        />

        {/* The circular-economy profile opens the page for everyone (website revision D): it reads
            the public bill list and /bills/butterfly, so nothing here bends the /insights/* gate.
            Picking one country adds its free summary and the SKU analysis offer. */}
        <Section kicker="Country profiles" title="Where each country's law sits on the circular economy">
          <p className="text-ink-muted text-body">
            Tracked laws mapped to the Ellen MacArthur Foundation&apos;s butterfly diagram. Pick a country for its summary, or compare two.
          </p>
          <InsightsButterfly />
        </Section>

        {preview}
      </div>
    );
  }
  // Doors layout, signed out: every tab shows, the open ones render, the rest show the free preview.
  const locked = !signedIn && !OPEN_TABS.includes(tab);

  return (
    <div className="page py-10 space-y-8">
      <GazetteHeader
        title="Insights"
        subtitle="Where circular-economy law is growing, and what it has changed"
      />

      {/* Tab bar. The region filter is not here — it belongs to Momentum, the only view it changes. */}
      <div className="border-b border-rule">
        <div className={`-mb-px grid ${TABS.length === 5 ? 'grid-cols-5' : 'grid-cols-4'}`} role="tablist">
          {TABS.map((t) => {
            const active = t.id === tab;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={active}
                onClick={() => pickTab(t.id)}
                className={`border-b-2 px-1 py-2.5 text-center text-sm transition-colors ${
                  active
                    ? 'border-[rgb(var(--green-accent))] text-ink font-semibold'
                    : 'border-transparent text-ink-subtle hover:text-ink-muted'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {tab === 'butterfly' && (
        <Section kicker="Country profiles" title="Where each country's law sits on the circular economy">
          <p className="text-ink-muted text-body">
            Tracked laws mapped to the Ellen MacArthur Foundation&apos;s butterfly diagram. Pick a country for its summary, or compare two.
          </p>
          <InsightsButterfly />
        </Section>
      )}

      {tab === 'rankings' && (
        <Section kicker="Rankings" title="Regions ranked by circular-economy law in force">
          <p className="text-ink-muted text-body">
            Ranked by laws in force, because enacted law compares fairly across borders. Pick the US or an EU
            country to rank its states.
          </p>
          <RankingsPanel />
        </Section>
      )}

      {locked && preview}

      {!locked && tab === 'momentum' && (
        <>
          {/* The region multi-select, at the top of the one tab that reads it. As the site-wide bar it
              sat above every tab and changed three charts out of a dozen — so on the tabs it did
              nothing it was noise, and on the tabs it DID something the effect was invisible. */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-rule bg-bg px-4 py-3">
            <RegionFilter selected={regions} onChange={setRegions} />
            <p className="text-xs text-ink-subtle">
              {regions.length === 0
                ? 'All regions combined. Select regions to compare their trajectories.'
                : 'Filters the chart below only; other tabs use the whole corpus.'}
            </p>
            {regions.length > 0 && (
              <button
                onClick={() => setRegions([])}
                className="ml-auto text-xs text-action hover:underline"
              >
                All regions
              </button>
            )}
          </div>

          <Section kicker="Momentum" title="Policy momentum: advancing vs. rolled back">
            <p className="text-ink-muted text-body">
              Above the line, bills that <em>strengthen</em> a circular-economy obligation; below it, bills
              that <em>roll one back</em>.
            </p>
            <StanceMomentumChart regions={regionsCsv} />
          </Section>
        </>
      )}

      {!locked && tab === 'coverage' && (
        <>
          <div className="rounded-lg border border-rule bg-bg px-4 py-3 text-sm text-ink-muted">
            <span className="font-semibold text-ink">All regions.</span> These views use the whole
            corpus as a reference for what has been tried anywhere. The region filter is on the Momentum tab.
          </div>

          <Section kicker="Policy mix" title="Instruments by region">
            <p className="text-ink-muted text-body">
              Read across a row to see each region's leading instrument.
            </p>
            <RegionInstrumentMatrix />
          </Section>

          <Section kicker="Coverage" title="Instruments by material">
            <p className="text-ink-muted text-body leading-relaxed">
              Dense cells: established combinations. Empty cells: untested ones.
            </p>
            <InstrumentMaterialMatrix />
          </Section>

          <Section kicker="Intervention regime" title="Materials by intervention needed">
            <p className="text-ink-muted text-body leading-relaxed">
              High-value materials circulate on their own economics. Low-value, dispersed materials need law
              to build critical mass.
            </p>
            <MaterialRegimeMap />
          </Section>

          <Section kicker="Coverage" title="How collection targets are measured">
            <p className="text-ink-muted text-body leading-relaxed">
              Most targets are by <em>weight</em>; a minority measure <em>value recovered</em> or set
              material-specific mandates.
            </p>
            <CollectionTargetBasisChart />
          </Section>

          <Section kicker="Producer fees" title="Producer fees by region">
            <p className="text-ink-muted text-body leading-relaxed">
              Fees from the enacting text, with citations.
            </p>
            <FeeCoverageChart />
          </Section>

          <Section kicker="Outliers" title="Unclassified instruments">
            <p className="text-ink-muted text-body leading-relaxed">
              Bills that fit no named instrument yet. New categories often appear here first.
            </p>
            <OutliersPlaylist />
          </Section>
        </>
      )}

      {!locked && tab === 'impact' && (
        <Section kicker="Field notes" title="Real-world impact: what enacted laws actually did">
          <p className="text-ink-muted text-body leading-relaxed">
            What enacted laws have been documented to <em>produce</em>, positive and negative, each cited.
          </p>
          <RealWorldImpact />
        </Section>
      )}
    </div>
  );
}

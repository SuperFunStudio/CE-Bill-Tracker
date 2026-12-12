'use client';
// /dashboard — where every door lands once the reader has set their scope (doors layout, dev first).
// One page for every reader. Its first screen is the three questions (Do I owe? What's next? What can I
// change?) answered for the scope, and a tab bar; the tabs show one section at a time (review,
// 2026-12-09: twelve sections stacked on one scroll was too much). The tabs are grouped by the role
// they serve, each group marked by its own color band:
//   Operations & finance       who owes, the fees the laws state, the next deadlines;
//   Policy & compliance        your regions side by side, what changed, what is moving;
//   Design & engineering       the design levers that bite, what the rules ask, deep dives;
//   Yours                      your library and your alerts.
// Everything is computed from the public bill list and the ungated deadline counts, so it works
// signed out and adds nothing gated. Laws open in the bill modal over the page.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/components/auth/AuthContext';
import { subscribe } from '@/lib/api';
import { WatchListSection } from '@/components/watchlist/WatchListSection';
import { SavedPackagesSection, useSavedPackages } from '@/components/studio/SavedPackages';
import { BillModal } from '@/components/ui/BillModal';
import { useScope, useScopeActive } from '@/components/scope/ScopeContext';
import { SiteScopeBar, productSummary, regionSummary } from '@/components/scope/SiteScopeBar';
import { ObligatedByMarket, answersSummary } from '@/components/producer/ObligatedByMarket';
import { useProducerResult } from '@/components/producer/useProducerResult';
import { RequestAccessModal } from '@/components/access/RequestAccessModal';
import { RequestDeepDive } from '@/components/deepDive/DeepDiveClient';
import { SAMPLE_DEEP_DIVE, sampleDeepDiveHref } from '@/content/deepDives/meta';
import { regionLabel } from '@/components/insights/RegionFilter';
import { FEE_MAGNITUDE } from '@/data/designGuideFees';
import { DASHBOARD_CARDS, QuestionCards, deadlinePlace, leverHeadline, scopeLevers, useBillLevers, useScopeDeadlines, type QuestionId } from '@/components/scope/QuestionCards';
import { useRouter } from 'next/navigation';
import { DOORS, DOOR_IDS, DOORS_LAYOUT, type DoorId } from '@/lib/doors';
import { inScope, isEmptyScope, packagingInScope, type Scope } from '@/lib/scope';
import { PACKAGING_STREAMS, STREAMS, streamLabel } from '@/lib/producerProfile';
import { formatDate, formatInstrumentType, formatStatusLabel } from '@/lib/utils';
import { formatCount } from '@/lib/format';
import { track } from '@/lib/analytics';
import type { BillSummary, DeadlineSummary } from '@/lib/types';
import { BindsTag, deadlineHeadline } from '@/components/compliance/DeadlineBinds';
import {
  BillLink, BillOpenerContext, FeesForScope, IN_FORCE, ProducerLawsByMarket, activityDate, producerLaws, useScopeBills, where,
} from '@/components/scope/ScopeLawTables';

const ENDED = new Set(['failed', 'vetoed', 'repealed', 'dead', 'tabled', 'withdrawn', 'expired']);
const isPending = (b: BillSummary) => !IN_FORCE.has(b.status ?? '') && !ENDED.has(b.status ?? '');
// "On the move" = a pending bill with an action this recent.
const MOVING_DAYS = 30;

/** The role groups, in page order. The band color marks a group's sections in the page and its chips
 *  in the section menu; 'yours' is the reader's own things and carries no role color. */
type GroupId = DoorId | 'yours';
const GROUPS: Record<GroupId, { label: string; band: string }> = {
  ops: { label: DOORS.ops.short, band: 'bg-atlas-teal' },
  policy: { label: DOORS.policy.short, band: 'bg-atlas-blue' },
  design: { label: DOORS.design.short, band: 'bg-atlas-pink' },
  yours: { label: 'Yours', band: 'bg-ink-subtle' },
};
const GroupContext = createContext<GroupId | null>(null);

/** The tabs, in order, each in its role group. The hash names the open tab (#fees), so a link or the
 *  account menu's "My library" (/dashboard/#library) opens it. */
type TabId = 'owe' | 'fees' | 'deadlines' | 'regions' | 'enacted' | 'moving' | 'levers' | 'deep-dives' | 'library' | 'alerts';
const TABS: { id: TabId; label: string; group: GroupId }[] = [
  { id: 'owe', label: 'Who owes', group: 'ops' },
  { id: 'fees', label: 'Fees', group: 'ops' },
  { id: 'deadlines', label: 'Deadlines', group: 'ops' },
  { id: 'regions', label: 'Regions', group: 'policy' },
  { id: 'enacted', label: 'Recently enacted', group: 'policy' },
  { id: 'moving', label: 'Bills on the move', group: 'policy' },
  { id: 'levers', label: 'Design levers', group: 'design' },
  { id: 'deep-dives', label: 'Deep dives', group: 'design' },
  { id: 'library', label: 'Library', group: 'yours' },
  { id: 'alerts', label: 'Alerts', group: 'yours' },
];
const isTab = (v: string): v is TabId => TABS.some(t => t.id === v);
const TAB_FOR_QUESTION: Record<QuestionId, TabId> = { owe: 'owe', next: 'deadlines', change: 'levers' };
const QUESTION_ACTION: Record<QuestionId, string> = { owe: 'See who owes', next: 'View all deadlines', change: 'See the design levers' };

export default function DashboardPage() {
  const { ready, scope, updateScope } = useScope();
  const active = useScopeActive();
  const [offer, setOffer] = useState<DoorId | null>(null);
  const [modalBill, setModalBill] = useState<BillSummary | null>(null);
  const [tab, setTab] = useState<TabId>('owe');
  const tabsRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  // Picking a tab from the pinned bar while scrolled down: bring the new section's top up to just under
  // the bar (founder, 2026-12-12: from the foot of the page a tab showed only "Go further").
  const showPanelTop = () => requestAnimationFrame(() => {
    const bar = tabsRef.current;
    const panel = panelRef.current;
    if (!bar || !panel) return;
    const barBottom = bar.getBoundingClientRect().bottom;
    if (panel.getBoundingClientRect().top >= barBottom) return; // already in view below the bar
    panel.style.scrollMarginTop = `${bar.offsetHeight + 12}px`;
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  const router = useRouter();

  // The same laws Producer Check and the onboarding read (useScopeBills), so the three agree.
  const { bills, mine, loading: billsLoading } = useScopeBills(scope, active);
  const billsById = useMemo(() => new Map(bills.map(b => [b.id, b])), [bills]);
  const openBill = useCallback((b: BillSummary) => {
    track('dashboard_open_bill', { bill_id: b.id });
    // Deadline rows carry only an id and a title; the list has the rest.
    setModalBill(billsById.get(b.id) ?? b);
  }, [billsById]);
  const dl = useScopeDeadlines(active ? scope : null);

  // The hash names the open tab: on arrival, and on Back/Forward between tabs.
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1);
      if (isTab(h)) setTab(h);
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);
  const openTab = (t: TabId, how: string) => {
    setTab(t);
    window.history.replaceState(null, '', `#${t}`);
    track('dashboard_tab', { to: t, how });
  };

  if (!DOORS_LAYOUT) {
    return (
      <div className="mx-auto max-w-xl px-6 py-20 text-center">
        <p className="text-ink-muted">This page isn&apos;t available yet.</p>
        <Link href="/" className="text-action hover:underline">Go to the home page</Link>
      </div>
    );
  }

  // The dashboard is a reading of the reader's scope, so without one it only points back to the home
  // page, where the scope is set (founder, 2026-12-07).
  if (!ready) {
    return <div className="page py-4 sm:py-6"><div className="h-40 animate-pulse rounded-lg bg-surface" /></div>;
  }
  if (isEmptyScope(scope)) return <NoScope />;

  const view: ViewProps = { mine, deadlines: dl.list, loading: billsLoading, deadlinesLoading: dl.loading, byId: billsById };
  const answer = (patch: Partial<Scope>) => {
    track('producer_check_follow_up', { field: Object.keys(patch)[0] ?? '', where: 'dashboard' });
    updateScope({ ...scope, ...patch });
  };
  const current = TABS.find(t => t.id === tab)!;

  return (
    <BillOpenerContext.Provider value={openBill}>
      <div className="page space-y-6 py-4 sm:py-6">
        {/* The scope shows in the scope line, so the title stays plain (founder, 2026-12-08: "Cups +2"
            made a poor headline). */}
        <header className="space-y-3">
          <h1 className="atlas-title text-[1.875rem] leading-[1.15] text-ink sm:text-[2.25rem]">
            Dashboard
          </h1>
          <SiteScopeBar inline />
        </header>

        <QuestionCards
          scope={active ? scope : null}
          bills={mine}
          lookup={bills}
          billsLoading={billsLoading}
          action={q => QUESTION_ACTION[q]}
          compact
          labels={DASHBOARD_CARDS}
          onPick={q => {
            // "View all deadlines" opens the Deadlines page; the other two open their tab.
            if (q === 'next') { track('cta_click', { entry_source: 'dashboard_card_deadlines' }); router.push('/compliance'); return; }
            openTab(TAB_FOR_QUESTION[q], `card_${q}`);
            requestAnimationFrame(() => tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
          }}
        />

        <TabBar barRef={tabsRef} current={tab} onPick={t => { openTab(t, 'tab'); showPanelTop(); }} />

        <GroupContext.Provider value={current.group}>
          <div ref={panelRef} role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="min-h-[16rem]">
            {tab === 'owe' && <OweTab {...view} onAnswer={answer} />}
            {tab === 'fees' && (
              <Section title="Fees for your products and markets">
                <FeesForScope scope={scope} mine={mine} loading={billsLoading} />
              </Section>
            )}
            {tab === 'deadlines' && (
              <Section title="Next deadlines" more={{ href: '/compliance', label: 'All deadlines' }}>
                <DeadlineList rows={dl.list} loading={dl.loading} byId={billsById} />
              </Section>
            )}
            {tab === 'regions' && <RegionsTab {...view} />}
            {tab === 'enacted' && (
              <Section title="Recently enacted" more={{ href: '/explore/', label: 'Explore the laws' }}>
                <p className="-mt-1 text-sm text-ink-muted">Laws in force for your products and markets, by when their status last changed.</p>
                <BillList bills={recentlyEnacted(mine)} loading={billsLoading} empty="No laws in force for your products and markets yet." />
              </Section>
            )}
            {tab === 'moving' && (
              <Section title="Bills on the move" more={{ href: '/explore/', label: 'Explore the laws' }}>
                <p className="-mt-1 text-sm text-ink-muted">Pending bills for your products and markets with an action in the last {MOVING_DAYS} days.</p>
                <BillList bills={moving(mine)} loading={billsLoading} empty={`No pending bill for your products and markets has moved in the last ${MOVING_DAYS} days.`} />
              </Section>
            )}
            {tab === 'levers' && <DesignTab {...view} active={active} />}
            {tab === 'deep-dives' && <DeepDivesTab />}
            {tab === 'library' && <DashboardLibrary />}
            {tab === 'alerts' && <ScopeAlerts />}
          </div>
        </GroupContext.Provider>

        {/* Each role's engagement, side by side: the reader picks, nothing is pushed. */}
        <section className="space-y-3 border-t border-rule pt-6">
          <h2 className="atlas-heading text-2xl text-ink">Go further</h2>
          <div className="grid gap-px overflow-hidden rounded-lg border border-rule bg-rule md:grid-cols-3">
            {DOOR_IDS.map(id => {
              const o = DOORS[id].offer;
              return (
                <div key={id} className="flex flex-col gap-3 bg-raised p-4">
                  <div className="flex items-center gap-2">
                    <span className={`h-1 w-6 rounded-full ${GROUPS[id].band}`} aria-hidden />
                    <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">{GROUPS[id].label}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-muted">{o.pitch}</p>
                  <button
                    type="button"
                    onClick={() => { track('cta_click', { entry_source: `dashboard_offer_${id}` }); setOffer(id); }}
                    className="mt-auto self-start rounded-md border border-ink px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bg"
                  >
                    {o.cta} →
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {offer && (
          <RequestAccessModal
            plan={DOORS[offer].offer.plan}
            planLabel={DOORS[offer].offer.label}
            heading={DOORS[offer].offer.cta}
            source={`dashboard_${offer}`}
            intro="We reply personally to set up a short scoping call. A written scope comes before any commitment."
            defaultMessage={answersSummary(scope)}
            submitLabel="Get in touch"
            onClose={() => setOffer(null)}
          />
        )}
        <BillModal bill={modalBill} onClose={() => setModalBill(null)} />
      </div>
    </BillOpenerContext.Provider>
  );
}

/**
 * The tab bar: one row, grouped by role (each group under its color band and name), pinned to the top of
 * the page's scroll area (<main>, which starts under the site header) once scrolled to (founder,
 * 2026-12-12: it had stopped sticking because a wrapper div, there only to scroll to it, was its whole
 * sticky range; it must stay a direct child of the page column). Scrolls sideways on a phone with the
 * current tab kept in view.
 */
function TabBar({ current, onPick, barRef }: { current: TabId; onPick: (t: TabId) => void; barRef?: React.Ref<HTMLElement> }) {
  const listRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const list = listRef.current;
    const chip = list?.querySelector<HTMLElement>(`[data-tab="${current}"]`);
    if (!list || !chip) return;
    const l = chip.offsetLeft - list.offsetLeft;
    if (l < list.scrollLeft || l + chip.offsetWidth > list.scrollLeft + list.clientWidth) {
      list.scrollTo({ left: Math.max(0, l - 16), behavior: 'smooth' });
    }
  }, [current]);
  const groups = (Object.keys(GROUPS) as GroupId[]).map(g => ({ g, tabs: TABS.filter(t => t.group === g) }));
  return (
    <nav
      ref={barRef}
      aria-label="Dashboard sections"
      className="sticky top-0 z-30 -mx-4 border-b border-rule bg-bg/95 px-4 backdrop-blur sm:-mx-6 sm:px-6"
    >
      <div ref={listRef} role="tablist" className="flex items-end gap-4 overflow-x-auto pb-2 pt-2 [scrollbar-width:none]">
        {groups.map(({ g, tabs }) => (
          <div key={g} className="shrink-0" role="presentation">
            <div className="mb-1 flex items-center gap-1.5 px-1" aria-hidden>
              <span className={`h-1 w-4 rounded-full ${GROUPS[g].band}`} />
              <span className="whitespace-nowrap text-[0.6875rem] leading-none text-ink-subtle">{GROUPS[g].label}</span>
            </div>
            <div className="flex gap-1" role="presentation">
              {tabs.map(t => (
                <button
                  key={t.id}
                  id={`tab-${t.id}`}
                  type="button"
                  role="tab"
                  data-tab={t.id}
                  aria-selected={current === t.id}
                  aria-controls={`panel-${t.id}`}
                  onClick={() => onPick(t.id)}
                  className={`inline-flex min-h-[36px] items-center whitespace-nowrap rounded-full border px-3 text-sm transition-colors ${
                    current === t.id ? 'border-ink bg-ink text-bg' : 'border-rule text-ink-muted hover:bg-surface hover:text-ink'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </nav>
  );
}

function NoScope() {
  return (
    <div className="mx-auto max-w-xl space-y-3 px-6 py-20 text-center">
      <h1 className="atlas-title text-[1.875rem] leading-[1.15] text-ink">Dashboard</h1>
      <p className="text-base text-ink-muted">Add your products and markets to build your dashboard.</p>
      <p className="text-sm text-ink-subtle">
        Your dashboard shows the laws, deadlines and producer rules for what you make and where you sell it.
      </p>
      <p className="pt-2">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-md bg-action px-5 text-sm font-semibold text-on-action hover:bg-action-hover"
        >
          Add products and markets
        </Link>
      </p>
    </div>
  );
}

/** One tab's section, marked with its role group's band. */
function Section({ title, more, children }: { title: string; more?: { href: string; label: string }; children: React.ReactNode }) {
  const group = useContext(GroupContext);
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="atlas-type flex items-center gap-2.5 text-2xl text-ink">
          {group && <span aria-hidden className={`h-1 w-5 rounded-full ${GROUPS[group].band}`} />}
          <span className="atlas-heading">{title}</span>
        </h2>
        {more && <Link href={more.href} className="text-sm text-action hover:underline">{more.label} →</Link>}
      </div>
      {children}
    </section>
  );
}

interface ViewProps {
  mine: BillSummary[];
  deadlines: DeadlineSummary[];
  loading: boolean;
  deadlinesLoading: boolean;
  byId: Map<number, BillSummary>;
}

// ── Operations, supply chain and finance ────────────────────────────────────────────────────────

/** Who owes: the cited obligated producer for packaging (with the follow-ups a rule turns on), and the
 *  producer responsibility laws for every other product. Parts with nothing to show are left out. */
/**
 * A product's packaging is its own obligation (founder, 2026-12-12, checked against the laws): the EU
 * Packaging Regulation gives producers EPR for "packaging, including packaging of packaged products"
 * (Regulation (EU) 2025/40, Art. 45(1)), and Oregon (ORS 459A.866), California (PRC 42041(w)) and
 * Colorado (C.R.S. 25-17-703(30)) make the brand owner of the packaged item its packaging's producer.
 * So a reader who named electronics or textiles but not packaging is shown the packaging laws in their
 * markets, with one step to add packaging to their products.
 */
function YourPackaging({ all, onAnswer }: { all: BillSummary[]; onAnswer: (patch: Partial<Scope>) => void }) {
  const { scope } = useScope();
  const packagingMaterials = STREAMS.consumer_packaging.materials as readonly string[];
  const laws = useMemo(() => {
    const asPackaging: Scope = { ...scope, streams: ['consumer_packaging'], materials: [...packagingMaterials] };
    return producerLaws(all.filter(b => inScope(b, asPackaging)));
  }, [all, scope, packagingMaterials]);
  const markets = useMemo(() => new Set(laws.map(where)).size, [laws]);
  const ppwr = useMemo(() => all.find(b => b.region === 'EU' && b.bill_number === '32025R0040') ?? null, [all]);
  if (laws.length === 0) return null;
  const products = scope.streams.map(streamLabel).join(', ').toLowerCase();
  return (
    <section aria-labelledby="your-packaging" className="space-y-2 rounded-lg border border-rule bg-surface p-4">
      <h3 id="your-packaging" className="font-serif text-lg text-ink">Your packaging is a separate obligation</h3>
      <p className="text-sm text-ink-muted">
        The boxes, wrapping and shipping materials around your {products} fall under packaging laws too, usually
        with their own registration and producer organization.{' '}
        <span className="text-ink">
          {formatCount(laws.length)} packaging producer responsibility {laws.length === 1 ? 'law is' : 'laws are'} in force
          in {formatCount(markets)} of your {markets === 1 ? 'market' : 'markets'}.
        </span>
      </p>
      <p className="text-xs text-ink-subtle">
        Whoever sells a product under their own brand is usually the producer of its packaging too:{' '}
        {ppwr ? <BillLink bill={ppwr}>the EU Packaging Regulation</BillLink> : 'the EU Packaging Regulation'} (Art. 45)
        covers &ldquo;packaging of packaged products&rdquo;, and Oregon, California and Colorado name the brand owner of
        the packaged item.
      </p>
      <button
        type="button"
        onClick={() => {
          track('cta_click', { entry_source: 'dashboard_add_packaging' });
          onAnswer({
            streams: [...scope.streams, 'consumer_packaging'],
            materials: [...new Set([...scope.materials, ...packagingMaterials])],
          });
        }}
        className="text-sm font-semibold text-action hover:underline"
      >
        Add packaging to your products →
      </button>
    </section>
  );
}

function OweTab({ mine, loading, onAnswer, byId }: ViewProps & { onAnswer: (patch: Partial<Scope>) => void }) {
  const { scope } = useScope();
  const result = useProducerResult(scope);
  const packaging = packagingInScope(scope);
  const others = scope.streams.filter(s => !PACKAGING_STREAMS.includes(s));
  const allBills = useMemo(() => [...byId.values()], [byId]);
  const otherMaterials = others.flatMap(s => STREAMS[s].materials as readonly string[]);
  return (
    <div className="space-y-8">
      {packaging && (
        <Section title="The obligated producer in your markets" more={{ href: '/producer-check', label: 'Rules and citations' }}>
          <ObligatedByMarket result={result} draft={scope} onAnswer={onAnswer} />
        </Section>
      )}
      {(!packaging || others.length > 0) && (
        <ProducerLawsByMarket
          mine={packaging ? mine.filter(b => (b.material_categories ?? []).some(c => otherMaterials.includes(c))) : mine}
          loading={loading}
          title={
            <Section
              title={packaging ? `Producer responsibility laws for ${others.map(streamLabel).join(', ').toLowerCase()}` : 'Producer responsibility laws in your markets'}
              more={{ href: '/explore/', label: 'Explore the laws' }}
            >{null}</Section>
          }
        />
      )}
      {!packaging && !loading && !mine.some(b => IN_FORCE.has(b.status ?? '')) && (
        <p className="text-sm text-ink-muted">No laws in force for your products and markets yet.</p>
      )}
      {!packaging && scope.role !== 'recycler' && !loading && <YourPackaging all={allBills} onAnswer={onAnswer} />}
    </div>
  );
}

// ── Sustainability, policy and compliance ───────────────────────────────────────────────────────

function RegionsTab({ mine, loading }: ViewProps) {
  const { scope } = useScope();
  const active = useScopeActive();
  return (
    <div className="space-y-6">
      <Section title={active && scope.regions.length ? 'Your regions side by side' : 'The most active regions'} more={{ href: '/insights', label: 'Insights' }}>
        <RegionTable mine={mine} picked={active ? scope.regions : []} loading={loading} />
      </Section>
      <nav aria-label="More for policy readers" className="grid gap-px overflow-hidden rounded-lg border border-rule bg-rule sm:grid-cols-3">
        {[
          { href: '/insights', label: 'Insights', line: 'How each region builds its circular economy, step by step.' },
          { href: '/insights/?tab=rankings', label: 'Rankings', line: 'Regions ranked by the laws they have in force.' },
          { href: '/federal', label: 'Court cases', line: 'Federal actions and the litigation around them.' },
        ].map(l => (
          <Link key={l.href} href={l.href} className="block bg-raised p-4 transition-colors hover:bg-action-tint">
            <span className="font-semibold text-ink">{l.label} →</span>
            <span className="mt-1 block text-sm text-ink-muted">{l.line}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}

function RegionTable({ mine, picked, loading }: { mine: BillSummary[]; picked: string[]; loading: boolean }) {
  const rows = useMemo(() => {
    const by = new Map<string, BillSummary[]>();
    for (const b of mine) {
      const k = b.region ?? '';
      if (!by.has(k)) by.set(k, []);
      by.get(k)!.push(b);
    }
    const today = new Date().toISOString().slice(0, 10);
    const summarize = (code: string) => {
      const list = by.get(code) ?? [];
      const inForce = list.filter(b => IN_FORCE.has(b.status ?? ''));
      const inst = new Map<string, number>();
      for (const b of inForce) if (b.instrument_type && b.instrument_type !== 'other') inst.set(b.instrument_type, (inst.get(b.instrument_type) ?? 0) + 1);
      const top = [...inst.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
      const next = inForce
        .filter(b => b.effective_date && b.effective_date.slice(0, 10) > today)
        .sort((a, b) => a.effective_date!.localeCompare(b.effective_date!))[0] ?? null;
      return { code, inForce: inForce.length, pending: list.filter(isPending).length, top, next };
    };
    const codes = picked.length
      ? picked
      : [...by.keys()].sort((a, b) => (by.get(b)!.length - by.get(a)!.length)).slice(0, 8);
    return codes.map(summarize);
  }, [mine, picked]);

  if (loading) return <div className="h-40 animate-pulse rounded-lg bg-surface" />;
  const href = (code: string) => (code === 'US' ? '/insights/?tab=rankings' : `/jurisdictions/${code.toLowerCase()}/${code.toLowerCase()}/`);
  return (
    <>
    {/* Phones: one card per region (the five-column table ran off a 375px screen). */}
    <ul className="divide-y divide-rule rounded-lg border border-rule sm:hidden">
      {rows.map(r => (
        <li key={r.code} className="space-y-1 px-3 py-2.5 text-sm">
          <p className="flex items-baseline justify-between gap-3">
            <Link href={href(r.code)} className="font-medium text-action hover:underline">{regionLabel(r.code)}</Link>
            <span className="shrink-0 text-xs tabular-nums text-ink-subtle">{formatCount(r.inForce)} in force · {formatCount(r.pending)} pending</span>
          </p>
          {r.top && <p className="text-xs text-ink-muted">Main instrument: {formatInstrumentType(r.top)}</p>}
          {r.next && (
            <p className="text-xs text-ink-muted">
              Next to take effect: <BillLink bill={r.next}>{r.next.bill_number ?? 'A law'}</BillLink> on {formatDate(r.next.effective_date)}
            </p>
          )}
        </li>
      ))}
    </ul>
    <div className="hidden overflow-x-auto rounded-lg border border-rule sm:block">
      <table className="w-full text-sm">
        <thead className="bg-surface text-left text-xs text-ink-subtle">
          <tr>
            <th className="px-3 py-2 font-medium">Region</th>
            <th className="px-3 py-2 text-right font-medium">In force</th>
            <th className="px-3 py-2 text-right font-medium">Pending</th>
            <th className="px-3 py-2 font-medium">Main instrument</th>
            <th className="px-3 py-2 font-medium">Next to take effect</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-rule">
          {rows.map(r => (
            <tr key={r.code}>
              <td className="px-3 py-2">
                <Link href={r.code === 'US' ? '/insights/?tab=rankings' : `/jurisdictions/${r.code.toLowerCase()}/${r.code.toLowerCase()}/`} className="text-action hover:underline">
                  {regionLabel(r.code)}
                </Link>
              </td>
              <td className="px-3 py-2 text-right tabular-nums text-ink">{formatCount(r.inForce)}</td>
              <td className="px-3 py-2 text-right tabular-nums text-ink">{formatCount(r.pending)}</td>
              <td className="px-3 py-2 text-ink-muted">{r.top ? formatInstrumentType(r.top) : '—'}</td>
              <td className="px-3 py-2 text-ink-muted">
                {r.next ? (
                  <>
                    <BillLink bill={r.next}>{r.next.bill_number ?? 'A law'}</BillLink>
                    {' '}on {formatDate(r.next.effective_date)}
                  </>
                ) : '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}

// ── Design and engineering ──────────────────────────────────────────────────────────────────────

function DesignTab({ mine, active, loading }: ViewProps & { active: boolean }) {
  const { scope } = useScope();
  // The guide's fee sizes are packaging fees; under a non-packaging scope they'd mislead.
  const packaging = packagingInScope(scope);
  // Every lever with a law in the reader's scope, most first; unscoped, the whole guide.
  const { data: billLevers } = useBillLevers();
  const levers = useMemo(() => scopeLevers(mine, active, undefined, billLevers?.levers), [mine, active, billLevers]);

  return (
    <Section title="Design levers for your products" more={{ href: '/design-guide', label: 'The Design Guide' }}>
      {loading ? (
        <div className="h-40 animate-pulse rounded-lg bg-surface" />
      ) : levers.length === 0 ? (
        <p className="text-sm text-ink-muted">None of the Design Guide&apos;s laws cover your products and markets yet. The guide covers packaging first.</p>
      ) : (
        <div className="grid gap-px overflow-hidden rounded-lg border border-rule bg-rule sm:grid-cols-2">
          {levers.map(({ l, n, pending }) => {
            const fee = FEE_MAGNITUDE[l.lever];
            return (
              <article key={l.lever} className="space-y-2 bg-raised p-4">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">
                  {l.name} · {active
                    ? [n > 0 && `${formatCount(n)} in force`, pending > 0 && `${formatCount(pending)} pending`].filter(Boolean).join(' · ')
                    : `${formatCount(n)} ${n === 1 ? 'law' : 'laws'}`}
                </p>
                <h3 className="font-serif text-lg leading-snug text-ink">{leverHeadline(l, packaging)}</h3>
                {fee && packaging && (
                  <p className="text-sm text-ink-muted">
                    {fee.fact}{' '}
                    <a href={fee.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-action hover:underline">{fee.sourceLabel}</a>
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}
      {/* The rules table lives on the Design Guide; one link here instead of a second copy. */}
      <p className="text-sm">
        <Link href="/design-guide/#what-the-rules-ask" className="font-semibold text-action hover:underline">
          What the rules ask of your products, law by law →
        </Link>
      </p>
    </Section>
  );
}

/** No deep dive is tied to a reader's scope yet, so this is the request, with the cups review as the
 *  sample (founder, 2026-12-08). */
function DeepDivesTab() {
  return (
    <Section title="Product deep dives">
      <div className="space-y-3 rounded-lg border border-rule bg-raised p-4">
        <p className="text-sm text-ink-muted">
          <span className="font-semibold text-ink">No deep dives built yet. Build one for your product.</span>{' '}
          A deep dive puts every rule on one product side by side: bans, per-item charges and producer fees,
          by material and market.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <RequestDeepDive slug="dashboard" where="dashboard" />
          <Link
            href={sampleDeepDiveHref('dashboard')}
            onClick={() => track('cta_click', { entry_source: 'dashboard_deep_dive_sample', slug: SAMPLE_DEEP_DIVE.slug })}
            className="text-sm font-semibold text-action hover:underline"
          >
            See a sample: {SAMPLE_DEEP_DIVE.short.toLowerCase()} →
          </Link>
        </div>
      </div>
    </Section>
  );
}

// ── Your library ────────────────────────────────────────────────────────────────────────────────
// What used to be My Library (founder, 2026-12-08): the bills the reader stars and the packages they
// saved, on the page that is their home. Saved packages show only when there are some: the Packaging
// Studio that makes them is archived. /library forwards here for everyone but admins.

function DashboardLibrary() {
  const { user, loading, openAuth } = useAuth();
  const { packages } = useSavedPackages();
  if (loading) return null;
  if (!user) {
    return (
      <section className="space-y-2">
        <h2 className="atlas-heading text-2xl text-ink">Your library</h2>
        <p className="text-sm text-ink-muted">
          Star any law to follow it, and your tracked bills collect here.{' '}
          <button type="button" onClick={openAuth} className="text-action hover:underline">Sign in</button>{' '}
          to keep them across devices. It&apos;s free.
        </p>
      </section>
    );
  }
  return (
    <section className="space-y-8">
      <WatchListSection />
      {packages.length > 0 && <SavedPackagesSection />}
    </section>
  );
}

// ── Alerts for your scope ───────────────────────────────────────────────────────────────────────
// The public double opt-in subscription (/subscriptions), filled from the scope: its regions (US
// narrowed to the picked states) and materials. Nothing is sent until the emailed link is clicked.

const ALERT_KEY = 'atlas-scope-alert';

function ScopeAlerts() {
  const { scope } = useScope();
  const { user } = useAuth();
  const [email, setEmail] = useState('');
  const [deadlines, setDeadlines] = useState(true);
  const [status, setStatus] = useState<'idle' | 'sending' | 'pending' | 'error'>('idle');
  const [sentTo, setSentTo] = useState<string | null>(null);

  useEffect(() => {
    try { setSentTo(localStorage.getItem(ALERT_KEY)); } catch { /* private mode */ }
  }, []);
  useEffect(() => { if (user?.email && !email) setEmail(user.email); }, [user, email]);

  const summary = `${productSummary(scope).toLowerCase()} in ${regionSummary(scope)}`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    const region_scope: Record<string, string[]> = {};
    for (const r of scope.regions) region_scope[r] = r === 'US' && scope.states.length ? scope.states : ['*'];
    try {
      await subscribe({
        email: email.trim(),
        region_scope,
        instrument_types: ['ALL'],
        material_categories: scope.materials.length ? scope.materials : ['ALL'],
        alert_on: ['status_change', 'new_bill', ...(deadlines ? ['deadline'] : [])],
      });
      track('subscribe', {
        where: 'dashboard', regions_count: scope.regions.length, materials_count: scope.materials.length,
        deadlines, pending_confirmation: true,
      });
      try { localStorage.setItem(ALERT_KEY, email.trim()); } catch { /* private mode */ }
      setSentTo(email.trim());
      setStatus('pending');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section className="space-y-3 rounded-lg border border-rule bg-raised p-4 sm:p-5">
      <div>
        <h2 className="atlas-heading text-2xl text-ink">Alerts for your products and markets</h2>
        <p className="mt-1 text-sm text-ink-muted">
          An email when a bill on {summary} is introduced or changes status. We check every 30 minutes.
        </p>
      </div>
      {sentTo && status !== 'idle' && status !== 'sending' && status !== 'error' ? (
        <p className="text-sm text-ink-muted">
          Check your inbox: we sent a confirmation link to <span className="text-ink">{sentTo}</span>. Alerts start once you click it.
        </p>
      ) : sentTo && status === 'idle' ? (
        <p className="text-sm text-ink-muted">
          Alerts requested for <span className="text-ink">{sentTo}</span>. If you haven&apos;t confirmed yet, look for our email.{' '}
          <button type="button" onClick={() => setSentTo(null)} className="text-action hover:underline">Update them for this scope</button>
        </p>
      ) : (
        <form onSubmit={submit} className="space-y-3">
          <div className="flex flex-wrap items-end gap-3">
            <label className="flex min-w-[16rem] flex-1 flex-col gap-1 text-xs text-ink-subtle">
              Email
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-11 rounded-md border border-rule bg-bg px-3 text-sm text-ink placeholder-ink-subtle focus:border-action focus:outline-none"
              />
            </label>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="h-11 rounded-md bg-action px-5 text-sm font-semibold text-on-action hover:bg-action-hover disabled:opacity-60"
            >
              {status === 'sending' ? 'Turning on…' : 'Turn on alerts'}
            </button>
          </div>
          <label className="flex items-center gap-2 text-sm text-ink-muted">
            <input type="checkbox" checked={deadlines} onChange={e => setDeadlines(e.target.checked)} className="h-4 w-4 accent-green-accent" />
            Also email me when a deadline for my products and markets is 30 days away
          </label>
          {status === 'error' && <p className="text-sm text-urgency-high">That didn&apos;t go through. Try again shortly.</p>}
          <p className="text-xs text-ink-subtle">
            We email a link to confirm the address first; nothing else is sent until you click it. Every email
            has an unsubscribe link. See our <a href="/privacy" className="underline hover:text-ink-muted">Privacy Policy</a>.
          </p>
        </form>
      )}
    </section>
  );
}

// ── Shared lists ────────────────────────────────────────────────────────────────────────────────

// Two different questions, so two different lists (review, 2026-12-09: "Recently changed" and "Bills
// on the move" returned the same six bills): laws in force by when their status last changed, and
// pending bills with an action in the last MOVING_DAYS days. No bill can be in both.
const statusDate = (b: BillSummary) => b.status_date ?? b.last_action_date ?? b.effective_date ?? '';

function recentlyEnacted(bills: BillSummary[]): BillSummary[] {
  return bills
    .filter(b => IN_FORCE.has(b.status ?? '') && statusDate(b))
    .sort((a, b) => statusDate(b).localeCompare(statusDate(a)))
    .slice(0, 8);
}

function moving(bills: BillSummary[]): BillSummary[] {
  const since = new Date(Date.now() - MOVING_DAYS * 864e5).toISOString().slice(0, 10);
  return bills
    .filter(b => isPending(b) && (b.last_action_date ?? '') >= since)
    .sort((a, b) => (b.last_action_date ?? '').localeCompare(a.last_action_date ?? ''))
    .slice(0, 8);
}

function BillList({ bills, loading, empty = 'No laws for your products and markets yet.' }: { bills: BillSummary[]; loading: boolean; empty?: string }) {
  if (loading) return <div className="h-48 animate-pulse rounded-lg bg-surface" />;
  if (bills.length === 0) return <p className="text-sm text-ink-muted">{empty}</p>;
  return (
    <ul className="divide-y divide-rule rounded-lg border border-rule bg-raised">
      {bills.map(b => {
        const date = activityDate(b);
        return (
          <li key={b.id} className="p-3">
            <BillLink bill={b} className="line-clamp-2 text-sm">
              {b.title ?? b.bill_number}
            </BillLink>
            <p className="mt-0.5 text-xs text-ink-subtle">
              {where(b)}{b.region === 'US' && b.bill_number ? ` · ${b.bill_number}` : ''} · {formatStatusLabel(b.status)}
              {date && ` · ${b.date_precision === 'year' ? date.slice(0, 4) : formatDate(date)}`}
            </p>
          </li>
        );
      })}
    </ul>
  );
}

function DeadlineList({ rows, loading, byId }: { rows: DeadlineSummary[]; loading: boolean; byId: Map<number, BillSummary> }) {
  if (loading) return <div className="h-48 animate-pulse rounded-lg bg-surface" />;
  if (rows.length === 0) return <p className="text-sm text-ink-muted">No dated obligations for your products and markets in the next 12 months.</p>;
  return (
    <ul className="divide-y divide-rule rounded-lg border border-rule bg-raised">
      {rows.slice(0, 6).map(d => (
        <li key={d.id} className="flex gap-3 p-3">
          <span className="w-24 shrink-0 font-mono text-xs text-ink">{formatDate(d.deadline_date)}</span>
          <span className="min-w-0 text-sm">
            <span className="line-clamp-2 text-ink">
              {deadlineHeadline(d)} <BindsTag binds={d.binds} className="ml-1 align-middle" />
            </span>
            <span className="mt-0.5 block text-xs text-ink-subtle">
              {deadlinePlace(d, byId)}
              {d.bill_id != null && d.bill_number && (
                <>
                  {' · '}
                  {/* The title, not the number: foreign numbers are registry IDs (JORFTEXT000041553759). */}
                  <BillLink bill={{ id: d.bill_id, bill_number: d.bill_number, title: d.bill_title } as BillSummary}>
                    {d.bill_title && d.bill_title.length <= 70 ? d.bill_title : d.bill_title ? `${d.bill_title.slice(0, 67)}…` : d.bill_number}
                  </BillLink>
                </>
              )}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

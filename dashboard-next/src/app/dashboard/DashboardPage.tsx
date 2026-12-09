'use client';
// /dashboard — where every door lands once the reader has set their scope (doors layout, dev first).
// One page for every reader (founder, 2026-12-08: the per-door views hid sections without saying
// which, so the doors now live only on the landing). Its sections are grouped by the role they serve,
// in the page and in the section menu alike, each group marked by its own color band:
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
import { useBills } from '@/hooks/useBills';
import { useDeadlines, useDeadlineStats } from '@/hooks/useDeadlines';
import { useRegion } from '@/components/layout/RegionContext';
import { useScope, useScopeActive } from '@/components/scope/ScopeContext';
import { SiteScopeBar, productSummary, regionSummary } from '@/components/scope/SiteScopeBar';
import { ObligatedByMarket, answersSummary } from '@/components/producer/ObligatedByMarket';
import { useProducerResult } from '@/components/producer/useProducerResult';
import { RequestAccessModal } from '@/components/access/RequestAccessModal';
import { RequestDeepDive } from '@/components/deepDive/DeepDiveClient';
import { SAMPLE_DEEP_DIVE, deepDiveHref } from '@/content/deepDives/meta';
import { regionLabel } from '@/components/insights/RegionFilter';
import { jurisdiction } from '@/components/home/HeadlinesDeadlines';
import { TEASER_LEVERS } from '@/data/designGuideTeaser';
import { FEE_MAGNITUDE } from '@/data/designGuideFees';
import { DOORS, DOOR_IDS, DOORS_LAYOUT, type DoorId } from '@/lib/doors';
import { deadlineInScope, inScope, isEmptyScope, packagingInScope, scopeJurisdictionCodes } from '@/lib/scope';
import { PACKAGING_STREAMS, STREAMS, streamLabel } from '@/lib/producerProfile';
import { formatDate, formatInstrumentType, formatStatusLabel } from '@/lib/utils';
import { formatCount } from '@/lib/format';
import { track } from '@/lib/analytics';
import type { BillSummary, DeadlineSummary } from '@/lib/types';
import { BindsTag, deadlineHeadline } from '@/components/compliance/DeadlineBinds';
import {
  BillLink, BillOpenerContext, IN_FORCE, ProducerLawsByMarket, RulesByInstrument, ScopeFees, activityDate, where,
} from '@/components/scope/ScopeLawTables';

const ENDED = new Set(['failed', 'vetoed', 'repealed', 'dead', 'tabled', 'withdrawn', 'expired']);
const isPending = (b: BillSummary) => !IN_FORCE.has(b.status ?? '') && !ENDED.has(b.status ?? '');
const YEAR = 365;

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

export default function DashboardPage() {
  const { ready, scope } = useScope();
  const active = useScopeActive();
  const { regionsParam } = useRegion();
  const [offer, setOffer] = useState<DoorId | null>(null);
  const [modalBill, setModalBill] = useState<BillSummary | null>(null);

  const { data: bills = [], isPending: billsLoading } = useBills({ ce_relevant: true, limit: 5000, regions: regionsParam ?? 'all' });
  const mine = useMemo(() => (active ? bills.filter(b => inScope(b, scope)) : bills), [bills, active, scope]);
  const billsById = useMemo(() => new Map(bills.map(b => [b.id, b])), [bills]);
  const openBill = useCallback((b: BillSummary) => {
    track('dashboard_open_bill', { bill_id: b.id });
    // Deadline rows carry only an id and a title; the list has the rest.
    setModalBill(billsById.get(b.id) ?? b);
  }, [billsById]);

  // Deadlines: the same parameters the Upcoming Deadlines page sends for this scope.
  const codes = active ? scopeJurisdictionCodes(scope) : [];
  const dlParams = {
    days_ahead: YEAR,
    ...(active && scope.regions.length > 1 ? { regions: scope.regions.join(',') } : { region: active && scope.regions.length === 1 ? scope.regions[0] : 'all' }),
    materials: active && scope.materials.length ? scope.materials.join(',') : undefined,
    states: codes.length ? codes.join(',') : undefined,
  };
  const { data: stats } = useDeadlineStats(dlParams);
  const { data: deadlineRows = [], isPending: deadlinesLoading } = useDeadlines(dlParams);
  const deadlines = useMemo(
    () => (active ? deadlineRows.filter(d => deadlineInScope(d, scope, dl => dl.material_categories)) : deadlineRows)
      .slice()
      .sort((a, b) => a.deadline_date.localeCompare(b.deadline_date)),
    [deadlineRows, active, scope],
  );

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

  const inForce = mine.filter(b => IN_FORCE.has(b.status ?? '')).length;
  const pending = mine.filter(isPending).length;
  const view = { mine, deadlines, loading: billsLoading, deadlinesLoading };

  return (
    <BillOpenerContext.Provider value={openBill}>
      <div className="page space-y-8 py-4 sm:py-6">
        {/* The scope shows in the scope line, so the title stays plain (founder, 2026-12-08: "Cups +2"
            made a poor headline). */}
        <header className="space-y-3">
          <h1 className="font-serif text-[1.875rem] font-medium leading-[1.15] tracking-[-0.01em] text-ink sm:text-[2.25rem]">
            Dashboard
          </h1>
          <p className="max-w-[72ch] text-base leading-relaxed text-ink-muted">
            The laws, fees, deadlines and design rules for what you make and where you sell it: who owes and
            what it costs, how your regions are moving, and what the rules ask of your products.
          </p>
          <SiteScopeBar inline />
        </header>

        <SectionNav />

        <dl id="overview" data-toc="Overview" className="scroll-mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-rule bg-rule lg:grid-cols-4" aria-busy={billsLoading}>
          <Stat label="Laws in force" value={billsLoading ? null : formatCount(inForce)} />
          <Stat label="Bills and drafts pending" value={billsLoading ? null : formatCount(pending)} />
          <Stat label="Deadlines in the next 12 months" value={stats ? formatCount(stats.total_upcoming) : null} />
          <Stat label="Next deadline" value={stats ? (stats.next_date ? formatDate(stats.next_date) : 'None scheduled') : null} />
        </dl>

        <Group id="ops"><OpsSections {...view} /></Group>
        <Group id="policy"><PolicySections {...view} /></Group>
        <Group id="design"><DesignSections {...view} active={active} /></Group>
        <Group id="yours">
          <DashboardLibrary />
          <ScopeAlerts />
        </Group>

        {/* Each role's engagement, side by side: the reader picks, nothing is pushed. */}
        <section className="space-y-3 border-t border-rule pt-6">
          <h2 className="font-serif text-xl text-ink">Go further</h2>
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

/** A role's run of sections, opened by its color band and name. */
function Group({ id, children }: { id: GroupId; children: React.ReactNode }) {
  const g = GROUPS[id];
  return (
    <GroupContext.Provider value={id}>
      <div className="space-y-8">
        <div className="flex items-center gap-3 pt-2" aria-hidden>
          <span className={`h-1 w-10 rounded-full ${g.band}`} />
          <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">{g.label}</span>
          <span className="h-px flex-1 bg-rule" />
        </div>
        {children}
      </div>
    </GroupContext.Provider>
  );
}

/**
 * The dashboard's section index: one row of jump links that sticks to the top of the scroll area,
 * scrolls sideways on a phone, and marks the section you're in. The chips sit in their role groups,
 * in page order (so the menu maps onto the page), each group under its color band and name. Built
 * from the page itself ([data-toc] sections); a MutationObserver keeps it current as data and the
 * signed-in library arrive. Also honors a #hash on arrival (the menu's My library link).
 */
function SectionNav() {
  const [items, setItems] = useState<{ id: string; label: string; group: string }[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const hashDone = useRef(false);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const read = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>('[data-toc]'));
      const next = els.map(e => ({ id: e.id, label: e.dataset.toc ?? '', group: e.dataset.group ?? '' }));
      setItems(prev => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
      const hash = window.location.hash.slice(1);
      if (!hashDone.current && hash && next.some(i => i.id === hash)) {
        hashDone.current = true;
        requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ block: 'start' }));
      }
    };
    read();
    const mo = new MutationObserver(read);
    const root = document.querySelector('main') ?? document.body;
    mo.observe(root, { childList: true, subtree: true });
    const onScroll = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>('[data-toc]'));
      let cur: string | null = els[0]?.id ?? null;
      for (const e of els) if (e.getBoundingClientRect().top <= 160) cur = e.id;
      setActive(cur);
    };
    root.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { mo.disconnect(); root.removeEventListener('scroll', onScroll); };
  }, []);

  // Keep the current chip in view as the page scrolls (the row scrolls sideways on a phone). Scrolls
  // only the row itself, never the page.
  useEffect(() => {
    const list = listRef.current;
    const chip = active ? list?.querySelector<HTMLElement>(`[data-chip="${active}"]`) : null;
    if (!list || !chip) return;
    const l = chip.offsetLeft - list.offsetLeft;
    if (l < list.scrollLeft || l + chip.offsetWidth > list.scrollLeft + list.clientWidth) {
      list.scrollTo({ left: Math.max(0, l - 16), behavior: 'smooth' });
    }
  }, [active]);

  const groups = useMemo(() => {
    const out: { group: string; items: typeof items }[] = [];
    for (const i of items) {
      const last = out[out.length - 1];
      if (last && last.group === i.group) last.items.push(i);
      else out.push({ group: i.group, items: [i] });
    }
    return out;
  }, [items]);

  if (items.length < 3) return null;
  return (
    <nav aria-label="On this page" className="sticky top-0 z-20 -mx-4 border-b border-rule bg-bg/95 px-4 backdrop-blur sm:-mx-6 sm:px-6">
      <ul ref={listRef} className="relative flex items-end gap-4 overflow-x-auto pb-2 pt-2 [scrollbar-width:none]">
        {groups.map(g => {
          const meta = GROUPS[g.group as GroupId];
          return (
            <li key={g.group || 'top'} className="shrink-0">
              {meta ? (
                <div className="mb-1 flex items-center gap-1.5 px-1">
                  <span className={`h-1 w-4 rounded-full ${meta.band}`} aria-hidden />
                  <span className="whitespace-nowrap text-[0.6875rem] leading-none text-ink-subtle">{meta.label}</span>
                </div>
              ) : (
                <div className="mb-1 h-[11px]" aria-hidden />
              )}
              <ul className="flex gap-1" aria-label={meta?.label}>
                {g.items.map(i => (
                  <li key={i.id}>
                    <a
                      href={`#${i.id}`}
                      data-chip={i.id}
                      onClick={e => {
                        e.preventDefault();
                        document.getElementById(i.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        window.history.replaceState(null, '', `#${i.id}`);
                        track('dashboard_jump', { to: i.id });
                      }}
                      aria-current={active === i.id ? 'true' : undefined}
                      className={`inline-flex min-h-[34px] items-center whitespace-nowrap rounded-full border px-3 text-sm transition-colors ${
                        active === i.id ? 'border-ink bg-ink text-bg' : 'border-rule text-ink-muted hover:bg-surface hover:text-ink'
                      }`}
                    >
                      {i.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function NoScope() {
  return (
    <div className="mx-auto max-w-xl space-y-3 px-6 py-20 text-center">
      <h1 className="font-serif text-[1.875rem] font-medium leading-[1.15] tracking-[-0.01em] text-ink">Dashboard</h1>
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

function Stat({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="bg-raised p-4">
      <dt className="text-xs text-ink-subtle">{label}</dt>
      <dd className="mt-1 text-2xl font-semibold tabular-nums text-ink">
        {value ?? <span className="inline-block h-7 w-16 animate-pulse rounded bg-surface align-middle" />}
      </dd>
    </div>
  );
}

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** A dashboard section. `toc` is its short name in the section index (SectionNav), which also gives
 *  it its anchor (#fees, #deadlines …); its role group comes from the Group it sits in. */
function Section({ title, toc, more, children }: { title: string; toc: string; more?: { href: string; label: string }; children: React.ReactNode }) {
  const group = useContext(GroupContext);
  return (
    <section id={slug(toc)} data-toc={toc} data-group={group ?? ''} className="scroll-mt-24 space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-serif text-xl text-ink">{title}</h2>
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
}

// ── Operations, supply chain and finance ────────────────────────────────────────────────────────

function OpsSections({ mine, deadlines, loading, deadlinesLoading }: ViewProps) {
  const { scope } = useScope();
  const result = useProducerResult(scope);
  const packaging = packagingInScope(scope);
  const others = scope.streams.filter(s => !PACKAGING_STREAMS.includes(s));
  const otherMaterials = others.flatMap(s => STREAMS[s].materials as readonly string[]);
  return (
    <>
      {packaging && (
        <Section title="The obligated producer in your markets" toc="Obligated producer" more={{ href: '/producer-check', label: 'Fees and citations' }}>
          <ObligatedByMarket result={result} draft={scope} />
        </Section>
      )}
      {(!packaging || others.length > 0) && (
        <Section
          toc="Producer laws"
          title={packaging ? `Producer-responsibility laws for ${others.map(streamLabel).join(', ').toLowerCase()}` : 'Producer-responsibility laws in your markets'}
          more={{ href: '/explore/', label: 'Explore the laws' }}
        >
          <ProducerLawsByMarket mine={packaging ? mine.filter(b => (b.material_categories ?? []).some(c => otherMaterials.includes(c))) : mine} loading={loading} />
        </Section>
      )}
      <Section title="Fees for your products and markets" toc="Fees">
        <ScopeFees mine={mine} loading={loading} />
      </Section>
      <Section title="Next deadlines" toc="Deadlines" more={{ href: '/compliance', label: 'All deadlines' }}>
        <DeadlineList rows={deadlines} loading={deadlinesLoading} />
      </Section>
    </>
  );
}

// ── Sustainability, policy and compliance ───────────────────────────────────────────────────────

function PolicySections({ mine, loading }: ViewProps) {
  const { scope } = useScope();
  const active = useScopeActive();
  return (
    <>
      <Section title={active && scope.regions.length ? 'Your regions side by side' : 'The most active regions'} toc="Regions" more={{ href: '/insights', label: 'Insights' }}>
        <RegionTable mine={mine} picked={active ? scope.regions : []} loading={loading} />
      </Section>
      <div className="grid gap-8 lg:grid-cols-2">
        <Section title="Recently changed" toc="Recent changes" more={{ href: '/explore/', label: 'Explore the laws' }}>
          <BillList bills={recent(mine)} loading={loading} />
        </Section>
        <Section title="Bills on the move" toc="On the move" more={{ href: '/explore/', label: 'Explore the laws' }}>
          <BillList bills={recent(mine.filter(isPending))} loading={loading} empty="No pending bills for your products and markets." />
        </Section>
      </div>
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
    </>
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
  return (
    <div className="overflow-x-auto rounded-lg border border-rule">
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
  );
}

// ── Design and engineering ──────────────────────────────────────────────────────────────────────

function DesignSections({ mine, active, loading }: ViewProps & { active: boolean }) {
  const { scope } = useScope();
  // The guide's fee sizes are packaging fees; under a non-packaging scope they'd mislead.
  const packaging = packagingInScope(scope);
  const nonPackaging = scope.streams.some(s => !PACKAGING_STREAMS.includes(s));
  // The levers ranked by how many of the reader's laws carry them; unscoped, by the whole guide.
  const levers = useMemo(() => {
    const ids = new Set(mine.map(b => b.id));
    return TEASER_LEVERS
      .map(l => ({ l, n: active ? l.bills.filter(b => ids.has(b.billId)).length : l.billCount }))
      .filter(x => x.n > 0)
      .sort((a, b) => b.n - a.n)
      .slice(0, 4);
  }, [mine, active]);

  return (
    <>
      <Section title="Design levers for your products" toc="Design levers" more={{ href: '/design-guide', label: 'The Design Guide' }}>
        {loading ? (
          <div className="h-40 animate-pulse rounded-lg bg-surface" />
        ) : levers.length === 0 ? (
          <p className="text-sm text-ink-muted">None of the Design Guide&apos;s laws cover your products and markets yet. The guide covers packaging first; the table below reads every law for your products and markets.</p>
        ) : (
          <div className="grid gap-px overflow-hidden rounded-lg border border-rule bg-rule sm:grid-cols-2">
            {levers.map(({ l, n }) => {
              const fee = FEE_MAGNITUDE[l.lever];
              return (
                <article key={l.lever} className="space-y-2 bg-raised p-4">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">
                    {l.name} · {formatCount(n)} {n === 1 ? 'law' : 'laws'}{active ? ' for your products and markets' : ''}
                  </p>
                  <h3 className="font-serif text-lg leading-snug text-ink">{l.headline}</h3>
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
      </Section>
      {(nonPackaging || (!loading && levers.length === 0)) && (
        <Section title="What the rules ask of your product" toc="What rules ask" more={{ href: '/explore/', label: 'Explore the laws' }}>
          <RulesByInstrument mine={mine} loading={loading} />
        </Section>
      )}
      {/* No deep dive is tied to a reader's scope yet, so this is the request, with the cups review as
          the sample (founder, 2026-12-08). */}
      <Section title="Product deep dives" toc="Deep dives">
        <div className="space-y-3 rounded-lg border border-rule bg-raised p-4">
          <p className="text-sm text-ink-muted">
            <span className="font-semibold text-ink">No deep dives built yet. Build one for your product.</span>{' '}
            A deep dive puts every rule on one product side by side: bans, per-item charges and producer fees,
            by material and market.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <RequestDeepDive slug="dashboard" where="dashboard" />
            <Link
              href={`${deepDiveHref(SAMPLE_DEEP_DIVE)}?from=dashboard`}
              onClick={() => track('cta_click', { entry_source: 'dashboard_deep_dive_sample', slug: SAMPLE_DEEP_DIVE.slug })}
              className="text-sm font-semibold text-action hover:underline"
            >
              See a sample: {SAMPLE_DEEP_DIVE.short.toLowerCase()} →
            </Link>
          </div>
        </div>
      </Section>
    </>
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
      <section id="library" data-toc="Library" data-group="yours" className="scroll-mt-24 space-y-2">
        <h2 className="font-serif text-xl text-ink">Your library</h2>
        <p className="text-sm text-ink-muted">
          Star any law to follow it, and your tracked bills collect here.{' '}
          <button type="button" onClick={openAuth} className="text-action hover:underline">Sign in</button>{' '}
          to keep them across devices. It&apos;s free.
        </p>
      </section>
    );
  }
  return (
    <section id="library" data-toc="Library" data-group="yours" className="scroll-mt-24 space-y-8">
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
    <section id="alerts" data-toc="Alerts" data-group="yours" className="scroll-mt-24 space-y-3 rounded-lg border border-rule bg-raised p-4 sm:p-5">
      <div>
        <h2 className="font-serif text-xl text-ink">Alerts for your products and markets</h2>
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

function recent(bills: BillSummary[]): BillSummary[] {
  return bills.filter(b => activityDate(b)).sort((a, b) => activityDate(b).localeCompare(activityDate(a))).slice(0, 6);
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

function DeadlineList({ rows, loading }: { rows: DeadlineSummary[]; loading: boolean }) {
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
              {jurisdiction(d.state)}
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

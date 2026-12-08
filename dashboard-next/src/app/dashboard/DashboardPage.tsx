'use client';
// /dashboard — where every door lands once the reader has set their scope (doors layout, dev first).
// One page, three readings of the same scope (lib/doors):
//   ops     who owes in your markets, the next deadlines, what changed;
//   policy  your regions side by side, the next deadlines, what is moving;
//   design  the design levers that bite on your products, with sourced fee sizes.
// Each ends on that door's engagement. Everything is computed from the public bill list and the
// ungated deadline counts, so it works signed out and adds nothing gated.
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/components/auth/AuthContext';
import { subscribe } from '@/lib/api';
import { WatchListSection } from '@/components/watchlist/WatchListSection';
import { SavedPackagesSection, useSavedPackages } from '@/components/studio/SavedPackages';
import { useBills } from '@/hooks/useBills';
import { useDeadlines, useDeadlineStats } from '@/hooks/useDeadlines';
import { useRegion } from '@/components/layout/RegionContext';
import { useScope, useScopeActive } from '@/components/scope/ScopeContext';
import { SiteScopeBar, productSummary, regionSummary } from '@/components/scope/SiteScopeBar';
import { ObligatedByMarket, answersSummary } from '@/components/producer/ObligatedByMarket';
import { useProducerResult } from '@/components/producer/useProducerResult';
import { RequestAccessModal } from '@/components/access/RequestAccessModal';
import { regionLabel } from '@/components/insights/RegionFilter';
import { jurisdiction } from '@/components/home/HeadlinesDeadlines';
import { TEASER_LEVERS } from '@/data/designGuideTeaser';
import { FEE_MAGNITUDE } from '@/data/designGuideFees';
import { DOORS, DOOR_IDS, DOORS_LAYOUT, type DoorId } from '@/lib/doors';
import { setDoor, useDoor } from '@/lib/doorChoice';
import { deadlineInScope, inScope, isEmptyScope, packagingInScope, scopeJurisdictionCodes } from '@/lib/scope';
import { PACKAGING_STREAMS, STREAMS, streamLabel } from '@/lib/producerProfile';
import { billHref, formatDate, formatInstrumentType, formatStatusLabel, STATE_NAMES } from '@/lib/utils';
import { formatCount } from '@/lib/format';
import { track } from '@/lib/analytics';
import type { BillSummary, DeadlineSummary } from '@/lib/types';
import { IN_FORCE, ProducerLawsByMarket, RulesByInstrument, ScopeFees, activityDate, where } from '@/components/scope/ScopeLawTables';

const ENDED = new Set(['failed', 'vetoed', 'repealed', 'dead', 'tabled', 'withdrawn', 'expired']);
const isPending = (b: BillSummary) => !IN_FORCE.has(b.status ?? '') && !ENDED.has(b.status ?? '');
const YEAR = 365;

export default function DashboardPage() {
  const chosen = useDoor();
  const door: DoorId = chosen ?? 'ops';
  const { ready, scope } = useScope();
  const active = useScopeActive();
  const { regionsParam } = useRegion();
  const [offerOpen, setOfferOpen] = useState(false);

  const { data: bills = [], isPending: billsLoading } = useBills({ ce_relevant: true, limit: 5000, regions: regionsParam ?? 'all' });
  const mine = useMemo(() => (active ? bills.filter(b => inScope(b, scope)) : bills), [bills, active, scope]);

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
    return <div className="mx-auto max-w-6xl p-4 sm:p-6"><div className="h-40 animate-pulse rounded-lg bg-surface" /></div>;
  }
  if (isEmptyScope(scope)) return <NoScope />;

  const d = DOORS[door];
  const inForce = mine.filter(b => IN_FORCE.has(b.status ?? '')).length;
  const pending = mine.filter(isPending).length;

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-4 sm:p-6">
      <header className="space-y-4">
        <ViewSwitch door={door} />
        <h1 className="font-serif text-[30px] font-semibold leading-[1.15] tracking-[-0.01em] text-ink sm:text-[36px]">
          {headline(scope)}
        </h1>
        <p className="max-w-[72ch] text-base leading-relaxed text-ink-muted">{d.subhead}</p>
        <SiteScopeBar inline />
      </header>

      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-rule bg-rule lg:grid-cols-4" aria-busy={billsLoading}>
        <Stat label="Laws in force" value={billsLoading ? null : formatCount(inForce)} />
        <Stat label="Bills and drafts pending" value={billsLoading ? null : formatCount(pending)} />
        <Stat label="Deadlines in the next 12 months" value={stats ? formatCount(stats.total_upcoming) : null} />
        <Stat label="Next deadline" value={stats ? (stats.next_date ? formatDate(stats.next_date) : 'None scheduled') : null} />
      </dl>

      {door === 'ops' && <OpsView mine={mine} deadlines={deadlines} loading={billsLoading} deadlinesLoading={deadlinesLoading} />}
      {door === 'policy' && <PolicyView mine={mine} deadlines={deadlines} loading={billsLoading} deadlinesLoading={deadlinesLoading} />}
      {door === 'design' && <DesignView mine={mine} active={active} deadlines={deadlines} loading={billsLoading} deadlinesLoading={deadlinesLoading} />}

      <DashboardLibrary />

      <ScopeAlerts />

      <section className="flex flex-col gap-4 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl space-y-1">
          <h2 className="font-serif text-xl text-ink">Go further: {d.offer.label}</h2>
          <p className="text-body text-ink-muted">{d.offer.pitch}</p>
        </div>
        <button
          type="button"
          onClick={() => { track('cta_click', { entry_source: `dashboard_offer_${door}` }); setOfferOpen(true); }}
          className="shrink-0 rounded-md border border-ink px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bg"
        >
          {d.offer.cta} →
        </button>
      </section>

      {offerOpen && (
        <RequestAccessModal
          plan={d.offer.plan}
          planLabel={d.offer.label}
          heading={d.offer.cta}
          source={`dashboard_${door}`}
          intro="We reply personally to set up a short scoping call. A written scope comes before any commitment."
          defaultMessage={answersSummary(scope)}
          submitLabel="Get in touch"
          onClose={() => setOfferOpen(false)}
        />
      )}
    </div>
  );
}

function NoScope() {
  return (
    <div className="mx-auto max-w-xl space-y-3 px-6 py-20 text-center">
      <h1 className="font-serif text-[30px] font-semibold leading-[1.15] tracking-[-0.01em] text-ink">Your dashboard</h1>
      <p className="text-base text-ink-muted">
        <Link href="/" className="font-semibold text-action hover:underline">Set your scope</Link> to view your dashboard.
      </p>
      <p className="text-sm text-ink-subtle">
        Tell us what you make and where you sell it, and this page shows the laws, deadlines and producer
        rules for exactly that.
      </p>
    </div>
  );
}

function headline(scope: Parameters<typeof productSummary>[0]): string {
  const what = productSummary(scope);
  const where = regionSummary(scope);
  return `${what === 'All products' ? 'Every product' : what} in ${where}`;
}

/** Which reading of the scope: the reader's door, switchable here and only here. */
function ViewSwitch({ door }: { door: DoorId }) {
  return (
    // One row at every width: equal columns on a phone (a label wraps inside its own segment), the
    // natural widths from sm up; the type shrinks with the viewport.
    <div role="radiogroup" aria-label="View for" className="grid w-full grid-cols-3 rounded-md bg-surface p-0.5 text-[clamp(12px,3.4vw,14px)] leading-tight sm:inline-grid sm:w-auto sm:grid-flow-col sm:auto-cols-max">
      {DOOR_IDS.map(id => (
        <button
          key={id}
          role="radio"
          aria-checked={id === door}
          onClick={() => { setDoor(id); track('door_switch', { to: id, where: 'dashboard' }); }}
          className={`rounded px-2 py-1.5 transition-colors sm:px-3 ${id === door ? 'bg-raised font-semibold text-ink shadow-sm' : 'text-ink-muted hover:text-ink'}`}
        >
          {DOORS[id].short}
        </button>
      ))}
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

function Section({ title, more, children }: { title: string; more?: { href: string; label: string }; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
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

// ── Door A: operations, supply chain and finance ────────────────────────────────────────────────

function OpsView({ mine, deadlines, loading, deadlinesLoading }: ViewProps) {
  const { scope } = useScope();
  const result = useProducerResult(scope);
  const packaging = packagingInScope(scope);
  const others = scope.streams.filter(s => !PACKAGING_STREAMS.includes(s));
  const otherMaterials = others.flatMap(s => STREAMS[s].materials as readonly string[]);
  return (
    <>
      {packaging && (
        <Section title="Who owes in your markets" more={{ href: '/producer-check', label: 'Fees and citations' }}>
          <ObligatedByMarket result={result} draft={scope} />
        </Section>
      )}
      {(!packaging || others.length > 0) && (
        <Section
          title={packaging ? `Producer-responsibility laws for ${others.map(streamLabel).join(', ').toLowerCase()}` : 'Producer-responsibility laws in your markets'}
          more={{ href: '/explore/', label: 'Explore the laws' }}
        >
          <ProducerLawsByMarket mine={packaging ? mine.filter(b => (b.material_categories ?? []).some(c => otherMaterials.includes(c))) : mine} loading={loading} />
        </Section>
      )}
      <Section title="Fees in your scope">
        <ScopeFees mine={mine} loading={loading} />
      </Section>
      <div className="grid gap-8 lg:grid-cols-2">
        <Section title="Next deadlines" more={{ href: '/compliance', label: 'All deadlines' }}>
          <DeadlineList rows={deadlines} loading={deadlinesLoading} />
        </Section>
        <Section title="Recently changed" more={{ href: '/explore/', label: 'Explore the laws' }}>
          <BillList bills={recent(mine)} loading={loading} />
        </Section>
      </div>
    </>
  );
}

// ── Door B: sustainability, policy and compliance ───────────────────────────────────────────────

function PolicyView({ mine, deadlines, loading, deadlinesLoading }: ViewProps) {
  const { scope } = useScope();
  const active = useScopeActive();
  return (
    <>
      <Section title={active && scope.regions.length ? 'Your regions side by side' : 'The most active regions'} more={{ href: '/insights', label: 'Insights' }}>
        <RegionTable mine={mine} picked={active ? scope.regions : []} loading={loading} />
      </Section>
      <div className="grid gap-8 lg:grid-cols-2">
        <Section title="Next deadlines" more={{ href: '/compliance', label: 'All deadlines' }}>
          <DeadlineList rows={deadlines} loading={deadlinesLoading} />
        </Section>
        <Section title="Bills on the move" more={{ href: '/explore/', label: 'Explore the laws' }}>
          <BillList bills={recent(mine.filter(isPending))} loading={loading} empty="No pending bills in your scope." />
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
                    <Link href={billHref(r.next)} className="text-action hover:underline">{r.next.bill_number ?? 'A law'}</Link>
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

// ── Door C: design and engineering ──────────────────────────────────────────────────────────────

function DesignView({ mine, active, deadlines, loading, deadlinesLoading }: ViewProps & { active: boolean }) {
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
      <Section title="Design levers for your products" more={{ href: '/design-guide', label: 'The Design Guide' }}>
        {loading ? (
          <div className="h-40 animate-pulse rounded-lg bg-surface" />
        ) : levers.length === 0 ? (
          <p className="text-sm text-ink-muted">None of the Design Guide&apos;s laws fall in your scope yet. The guide covers packaging first; the table below reads every law in your scope.</p>
        ) : (
          <div className="grid gap-px overflow-hidden rounded-lg border border-rule bg-rule sm:grid-cols-2">
            {levers.map(({ l, n }) => {
              const fee = FEE_MAGNITUDE[l.lever];
              return (
                <article key={l.lever} className="space-y-2 bg-raised p-4">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">
                    {l.name} · {formatCount(n)} {n === 1 ? 'law' : 'laws'}{active ? ' in your scope' : ''}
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
        <Section title="What the rules ask of your product" more={{ href: '/explore/', label: 'Explore the laws' }}>
          <RulesByInstrument mine={mine} loading={loading} />
        </Section>
      )}
      <div className="grid gap-8 lg:grid-cols-2">
        <Section title="Product deep dives">
          <div className="space-y-2 rounded-lg border border-rule bg-raised p-4 text-sm text-ink-muted">
            <p>
              <span className="font-semibold text-ink">Cups first.</span> Our first product deep dive puts every rule
              on one product side by side: foam and plastic bans, cup charges and fee rates, by material and market.
            </p>
            <p>We can do the same for your product, whether it&apos;s containers, cutlery, bottles or something else.</p>
          </div>
        </Section>
        <Section title="Next deadlines" more={{ href: '/compliance', label: 'All deadlines' }}>
          <DeadlineList rows={deadlines} loading={deadlinesLoading} />
        </Section>
      </div>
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
      <section id="library" className="scroll-mt-20 space-y-2 border-t border-rule pt-6">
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
    <section id="library" className="scroll-mt-20 space-y-8 border-t border-rule pt-6">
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
        <h2 className="font-serif text-xl text-ink">Alerts for your scope</h2>
        <p className="mt-1 text-sm text-ink-muted">
          An email when a bill on {summary} is introduced or changes status.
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
            Also remind me before a deadline in my scope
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

function BillList({ bills, loading, empty = 'No laws in your scope yet.' }: { bills: BillSummary[]; loading: boolean; empty?: string }) {
  if (loading) return <div className="h-48 animate-pulse rounded-lg bg-surface" />;
  if (bills.length === 0) return <p className="text-sm text-ink-muted">{empty}</p>;
  return (
    <ul className="divide-y divide-rule rounded-lg border border-rule bg-raised">
      {bills.map(b => {
        const date = activityDate(b);
        return (
          <li key={b.id} className="p-3">
            <Link href={billHref(b)} className="line-clamp-2 text-sm text-ink hover:text-action hover:underline">
              {b.title ?? b.bill_number}
            </Link>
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
  if (rows.length === 0) return <p className="text-sm text-ink-muted">No dated obligations in your scope in the next 12 months.</p>;
  return (
    <ul className="divide-y divide-rule rounded-lg border border-rule bg-raised">
      {rows.slice(0, 6).map(d => (
        <li key={d.id} className="flex gap-3 p-3">
          <span className="w-24 shrink-0 font-mono text-xs text-ink">{formatDate(d.deadline_date)}</span>
          <span className="min-w-0 text-sm">
            <span className="line-clamp-2 text-ink">{d.description ?? d.deadline_type.replace(/_/g, ' ')}</span>
            <span className="mt-0.5 block text-xs text-ink-subtle">
              {jurisdiction(d.state)}
              {d.bill_id != null && d.bill_number && (
                <>
                  {' · '}
                  {/* The title, not the number: foreign numbers are registry IDs (JORFTEXT000041553759). */}
                  <Link href={billHref({ id: d.bill_id, bill_number: d.bill_number, title: d.bill_title })} className="text-action hover:underline">
                    {d.bill_title && d.bill_title.length <= 70 ? d.bill_title : d.bill_title ? `${d.bill_title.slice(0, 67)}…` : d.bill_number}
                  </Link>
                </>
              )}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { CompassIcon, LockIcon } from '@/components/ui/icons';
import { CAP, useAuth, useProGate } from '@/components/auth/AuthContext';
import { useBills } from '@/hooks/useBills';
import { BillModal } from '@/components/ui/BillModal';
import { PrincipleCard } from '@/components/design-guide/PrincipleCard';
import { GuidesTabs } from '@/components/guides/GuidesTabs';
import { FilterableGuide } from '@/components/design-guide/FilterableGuide';
import { RequestAccessModal } from '@/components/access/RequestAccessModal';
import { useScope, useScopeActive } from '@/components/scope/ScopeContext';
import { SiteScopeBar, productSummary } from '@/components/scope/SiteScopeBar';
import { RulesByInstrument } from '@/components/scope/ScopeLawTables';
import { DOORS_LAYOUT } from '@/lib/doors';
import { PACKAGING_STREAMS } from '@/lib/producerProfile';
import { LEVER_CARD_NAME, jurisdictionLabel } from '@/lib/designGuide';
import Link from 'next/link';
import { lawName } from '@/components/design-guide/lawName';
import { inScope } from '@/lib/scope';
import { track } from '@/lib/analytics';
import { TEASER_LEVERS, GUIDE_COVERAGE, type TeaserBill, type TeaserLever } from '@/data/designGuideTeaser';
import { US_PACKAGING_FEE_STATUS } from '@/data/designGuideFees';

// Members (design_guide capability) get the live guide: every packaging design obligation, filterable
// by material, format and market, split into general vs. specific (components/design-guide/
// FilterableGuide). Everyone else gets the free teaser deck: the headline imperative per lever with
// three grounded examples and the source bills. The SKU-scoped version is the bespoke SKU analysis.

// Deck geometry: cards pin at DECK_TOP + i·HEADER_H so each header stacks below the previous one.
// HEADER_H must equal PrincipleCard's header-bar height for the collapsed strip to be exactly the header.
const DECK_TOP = 8;
const HEADER_H = 52;

// The deck is read as one sequence — the Re-X principles first (highest-value: reuse/repair down
// through recycling and composting), then the material and disclosure rules. Each card carries its
// reading group as an eyebrow so the grouping survives the flat scroll.
const DECK: { lever: string; group: string }[] = [
  { lever: 'reuse_refill', group: 'Keep it in the loop' },
  { lever: 'repairability_durability', group: 'Keep it in the loop' },
  { lever: 'source_reduction', group: 'Keep it in the loop' },
  { lever: 'design_for_recycling', group: 'Keep it in the loop' },
  { lever: 'recycled_content', group: 'Keep it in the loop' },
  { lever: 'compostability', group: 'Keep it in the loop' },
  { lever: 'material_restriction', group: 'Materials and disclosure' },
  { lever: 'toxics_elimination', group: 'Materials and disclosure' },
  { lever: 'labeling_marking', group: 'Materials and disclosure' },
];

// Card names (lib/designGuide LEVER_CARD_NAME), shared with the members' guide. Levers without one
// fall back to lever.name.
const LEVER_DISPLAY_NAME = LEVER_CARD_NAME;

// The card count in words, for the line above the deck ("Nine design principles.").
const COUNT_WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];

const LEVER_BY_KEY = new Map<string, TeaserLever>(TEASER_LEVERS.map(l => [l.lever, l]));

export default function DesignGuidePage() {
  const { hasCapability, loading, getToken, refreshEntitlement } = useAuth();
  const canGuide = hasCapability(CAP.DESIGN_GUIDE);
  const gatePro = useProGate();
  const { scope } = useScope();
  const scopeActive = useScopeActive();
  const [snapshotOpen, setSnapshotOpen] = useState(false);

  const { data: bills = [], isPending: billsLoading } = useBills({ ce_relevant: true, limit: 5000, regions: 'all' });
  // Doors layout: the guide's principles are drawn from packaging law. A scope with other products
  // gets what the laws in its scope ask (by instrument) first, and the deck is labelled for what it is.
  const nonPackaging = DOORS_LAYOUT && scopeActive && scope.streams.some(s => !PACKAGING_STREAMS.includes(s));
  const mine = useMemo(() => (scopeActive ? bills.filter(b => inScope(b, scope)) : bills), [bills, scope, scopeActive]);
  const billsById = useMemo(() => new Map(bills.map(b => [b.id, b])), [bills]);
  const [selectedBillId, setSelectedBillId] = useState<number | null>(null);
  const selectedBill = selectedBillId != null ? billsById.get(selectedBillId) ?? null : null;

  // The ordered, resolved deck (drops any lever missing from the teaser data).
  const deck = useMemo(
    () =>
      DECK.map(d => ({ ...d, lever: LEVER_BY_KEY.get(d.lever) }))
        .filter((d): d is { lever: TeaserLever; group: string } => Boolean(d.lever)),
    [],
  );
  // Deck-wide max bill count — normalizes each card's activity level (0..1) for its accent color.
  const maxBills = useMemo(() => Math.max(1, ...deck.map(d => d.lever.bills.length)), [deck]);

  // Each card's source bills, most relevant first (revision plan §12 E: the back of a card was a wall
  // of several hundred IDs). Order: in the visitor's saved regions/materials, then enacted, then the
  // newest status date. Bills missing from the live list keep their place at the end.
  const rankedBills = useMemo(() => {
    const out = new Map<string, { bills: TeaserBill[]; inScopeCount: number; enactedCount: number }>();
    for (const d of deck) {
      const scored = d.lever.bills.map(tb => {
        const b = billsById.get(tb.billId);
        return {
          tb,
          inS: scopeActive && b ? inScope(b, scope) : false,
          enacted: b?.status === 'enacted',
          date: b?.status_date ?? b?.last_action_date ?? '',
        };
      });
      scored.sort((x, y) =>
        Number(y.inS) - Number(x.inS) ||
        Number(y.enacted) - Number(x.enacted) ||
        y.date.localeCompare(x.date));
      out.set(d.lever.lever, {
        bills: scored.map(s => s.tb),
        inScopeCount: scored.filter(s => s.inS).length,
        enactedCount: scored.filter(s => s.enacted).length,
      });
    }
    return out;
  }, [deck, billsById, scope, scopeActive]);

  // Source labels: foreign corpus IDs (e.g. CN 4028abcc6127…) read as noise, so a source whose number is
  // a raw ID shows "{Country}: {short title}" instead. Null keeps the "{code} {number}" chip (US bill
  // numbers, short IDs, or no title to show).
  const sourceTitle = (billId: number, state: string, billNumber: string): string | null => {
    const rawId = billNumber.length > 12 || /^\d{5}[A-Z]\d{4}$/.test(billNumber);
    const title = rawId ? billsById.get(billId)?.title : null;
    if (!title) return null;
    return `${jurisdictionLabel(state)}: ${lawName({ bill_number: null, bill_title: title, jurisdiction: state })}`;
  };

  // Each card's header bar pins at a cascading offset (DECK_TOP + i·HEADER_H) so every previous
  // header stays stacked as you scroll — the accumulated stack is the table of contents, and each
  // header links back to its card. HEADER_H must match PrincipleCard's header-bar height.
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const focusCard = (i: number) => slotRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.search.includes('checkout=success')) return;
    let n = 0;
    const t = setInterval(() => {
      refreshEntitlement();
      if (++n >= 4) clearInterval(t);
    }, 1500);
    return () => clearInterval(t);
  }, [refreshEntitlement]);

  // The full guide needs a free account; only an anonymous visitor sees this gate.
  function handlePrimary() {
    track('design_guide_cta', { action: 'sign_in' });
    gatePro(() => {}, 'design_guide_full');
  }

  return (
    <div className="page py-6 space-y-8">
      <GazetteHeader
        title="Guides"
        subtitle={nonPackaging ? 'Design Guide: what circular-economy law requires of design' : 'Design Guide: what packaging law requires of design'}
      />
      {DOORS_LAYOUT && <SiteScopeBar inline />}

      <GuidesTabs />

      {/* The one home of this table: the dashboard links here (#what-the-rules-ask) rather than
          repeating it (review, 2026-12-09). Shown for any scoped reader. */}
      {DOORS_LAYOUT && scopeActive && (
        <section id="what-the-rules-ask" className="scroll-mt-20 space-y-3">
          <div>
            <h2 className="font-serif text-xl text-ink">What the rules ask of {productSummary(scope).toLowerCase()}</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Every law in force for your products and markets, by what it requires.
              {nonPackaging && ' The design principles below are drawn from packaging law; each card counts how many of its source laws apply to you.'}
            </p>
          </div>
          <RulesByInstrument mine={mine} loading={billsLoading} />
        </section>
      )}

      <p className="text-ink-muted text-body">What each law requires, and how design choices change your fees.</p>

      {/* The principle deck is for everyone (founder, 2026-12-08: the landing's tablet shows it, so the
          page must too); signed-in readers get the filterable guide under it, the rest a sign-in card. */}
      <div className="space-y-1 text-body text-ink-muted">
        <p>
          <Link href="/methodology/#counts" className="hover:text-ink">
            <span className="text-ink font-medium">{GUIDE_COVERAGE.bills}</span> laws and bills ·{' '}
            <span className="text-ink font-medium">{GUIDE_COVERAGE.states}</span> regions, counting US states
          </Link>
        </p>
        <p className="text-ink-subtle text-sm">
          {COUNT_WORDS[deck.length] ?? deck.length} design principles. Flip a card (&#8635;) to see the laws behind each one.
        </p>
        <p className="text-ink-subtle text-sm">
          <span className="text-ink-muted font-medium">US fees:</span> {US_PACKAGING_FEE_STATUS}
        </p>
      </div>

      {/* ── The deck: each card's header pins at a cascading offset, so scrolling leaves a growing
             stack of headers. Those stacked headers double as the table of contents — click one to
             jump back to its card — which is why there's no separate index grid below. ── */}
      <div className="relative">
        {deck.map((d, i) => {
          const top = DECK_TOP + i * HEADER_H;
          return (
            <div
              key={d.lever.lever}
              ref={el => {
                slotRefs.current[i] = el;
              }}
              className="sticky"
              style={{ top, scrollMarginTop: top, zIndex: i + 1 }}
            >
              <PrincipleCard
                lever={d.lever}
                displayName={LEVER_DISPLAY_NAME[d.lever.lever]}
                index={i + 1}
                total={deck.length}
                activity={d.lever.bills.length / maxBills}
                headerHeight={HEADER_H}
                onFocusCard={() => {
                  track('design_header_jump', { lever: d.lever.lever, index: i });
                  focusCard(i);
                }}
                onOpenBill={setSelectedBillId}
                rankedBills={rankedBills.get(d.lever.lever)?.bills}
                inScopeCount={rankedBills.get(d.lever.lever)?.inScopeCount ?? 0}
                enactedCount={rankedBills.get(d.lever.lever)?.enactedCount}
                sourceTitle={sourceTitle}
              />
            </div>
          );
        })}
      </div>

      {canGuide ? (
        <section className="space-y-3 pt-4">
          <div>
            <h2 className="font-serif text-xl text-ink">Every obligation behind these principles</h2>
            <p className="mt-1 text-sm text-ink-muted">Filter by material, format and region, with numeric targets and source text.</p>
          </div>
          <FilterableGuide getToken={getToken} onOpenBill={setSelectedBillId} />
        </section>
      ) : (
      /* Sign-in gate — the filterable guide is free with an account */
      <section className="rounded-lg border border-rule bg-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-1">
            <CompassIcon className="text-ink-muted text-lg" />
            <h3 className="font-serif text-xl text-ink">Full Design Guide</h3>
          </div>
          <p className="text-ink-muted text-body leading-relaxed">
            Every packaging obligation behind these cards, filterable by material, format and region,
            with numeric targets and source text. Printable. Free with an account.
          </p>
        </div>
        <div className="shrink-0 flex flex-col items-stretch gap-1.5">
          <button
            onClick={handlePrimary}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-action text-bg px-5 py-2.5 font-medium text-sm hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            <LockIcon className="text-sm" />
            Sign up free →
          </button>
        </div>
      </section>
      )}

      <BillModal bill={selectedBill} onClose={() => setSelectedBillId(null)} />

      {/* Engagement line: the SKU-level version of this guide is the bespoke SKU analysis. Opens the same
          inquiry as the home page's SKU door instead of a bare calendar link. */}
      <section className="border-t border-rule pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-ink-muted text-body leading-relaxed max-w-2xl">
          Applied to your SKUs: the material and format swaps that move each one out of a high-fee
          tier or restricted category, ranked by savings, with sources on every row.
        </p>
        <button
          type="button"
          onClick={() => {
            track('cta_click', { entry_source: 'design_guide_snapshot' });
            setSnapshotOpen(true);
          }}
          className="shrink-0 font-serif text-action font-medium hover:opacity-90 transition-opacity"
        >
          Book a scoping call →
        </button>
      </section>
      {snapshotOpen && (
        <RequestAccessModal
          plan="bespoke"
          planLabel="a SKU analysis"
          heading="Book a scoping call"
          source="design_guide_snapshot"
          intro="Producer status, fees per SKU, upcoming restrictions and design levers ranked by savings, with sources. We reply personally to set up a short scoping call; a written scope and fixed fee come before any commitment."
          messagePlaceholder="Your products and materials, where you sell, and rough annual volumes."
          submitLabel="Get in touch"
          onClose={() => setSnapshotOpen(false)}
        />
      )}
    </div>
  );
}

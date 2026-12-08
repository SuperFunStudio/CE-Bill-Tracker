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
import { inScope } from '@/lib/scope';
import { track } from '@/lib/analytics';
import { TEASER_LEVERS, GUIDE_COVERAGE, type TeaserBill, type TeaserLever } from '@/data/designGuideTeaser';
import { US_PACKAGING_FEE_STATUS } from '@/data/designGuideFees';

// Members (design_guide capability) get the live guide: every packaging design obligation, filterable
// by material, format and market, split into general vs. specific (components/design-guide/
// FilterableGuide). Everyone else gets the free teaser deck: the headline imperative per lever with
// three grounded examples and the source bills. The SKU-scoped version is an Exposure Snapshot.

// Deck geometry: cards pin at DECK_TOP + i·HEADER_H so each header stacks below the previous one.
// HEADER_H must equal PrincipleCard's header-bar height for the collapsed strip to be exactly the header.
const DECK_TOP = 8;
const HEADER_H = 52;

// The deck is read as one sequence — the Re-X principles first (highest-value: reuse/repair down
// through recycling and composting), then the material & disclosure rules. Each card carries its
// reading group as an eyebrow so the grouping survives the flat scroll.
const DECK: { lever: string; group: string }[] = [
  { lever: 'reuse_refill', group: 'Keep it in the loop' },
  { lever: 'repairability_durability', group: 'Keep it in the loop' },
  { lever: 'source_reduction', group: 'Keep it in the loop' },
  { lever: 'design_for_recycling', group: 'Keep it in the loop' },
  { lever: 'recycled_content', group: 'Keep it in the loop' },
  { lever: 'compostability', group: 'Keep it in the loop' },
  { lever: 'material_restriction', group: 'Material & disclosure' },
  { lever: 'toxics_elimination', group: 'Material & disclosure' },
  { lever: 'labeling_marking', group: 'Material & disclosure' },
];

// Front-of-card "Design for …" framing for the Re-X principles. The card back keeps the canonical
// lever name so the source bills stay tied to the classified data; levers without an override fall
// back to lever.name on both faces.
const LEVER_DISPLAY_NAME: Record<string, string> = {
  reuse_refill: 'Design for Reuse & Refill',
  repairability_durability: 'Design for Repairability & Durability',
  source_reduction: 'Design for Reduction',
  design_for_recycling: 'Design for Recycling',
  compostability: 'Design for Regeneration',
};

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
    const out = new Map<string, { bills: TeaserBill[]; inScopeCount: number }>();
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
      });
    }
    return out;
  }, [deck, billsById, scope, scopeActive]);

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
    <div className="p-6 space-y-8 max-w-6xl mx-auto">
      <GazetteHeader
        title="Guides"
        subtitle={nonPackaging ? 'Design obligations in circular-economy law' : 'Design obligations in packaging law'}
      />
      {DOORS_LAYOUT && <SiteScopeBar inline />}

      <GuidesTabs />

      {nonPackaging && (
        <section className="space-y-3">
          <div>
            <h2 className="font-serif text-xl text-ink">What the rules ask of {productSummary(scope).toLowerCase()}</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Every law in force in your scope, by what it requires. The design principles below are drawn from
              packaging law; each card counts how many of its source laws fall in your scope.
            </p>
          </div>
          <RulesByInstrument mine={mine} loading={billsLoading} />
        </section>
      )}

      <p className="text-ink-muted text-body">What&apos;s required, and what non-compliance costs.</p>

      {canGuide ? (
        <FilterableGuide getToken={getToken} onOpenBill={setSelectedBillId} />
      ) : (
      <>
      <div className="space-y-1 text-body text-ink-muted">
        <p>
          <span className="text-ink font-medium">{GUIDE_COVERAGE.bills}</span> measures ·{' '}
          <span className="text-ink font-medium">{GUIDE_COVERAGE.states}</span> regions ·{' '}
          enacted and proposed
        </p>
        <p className="text-ink-subtle text-sm">Scroll through each principle. Flip a card (&#8635;) to see its source bills.</p>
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
              />
            </div>
          );
        })}
      </div>

      {/* Sign-in gate — the filterable guide is free with an account */}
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
            Sign in to unlock →
          </button>
        </div>
      </section>
      </>
      )}

      <BillModal bill={selectedBill} onClose={() => setSelectedBillId(null)} />

      {/* Engagement line: the SKU-level version of this guide is an Exposure Snapshot. Opens the same
          inquiry as the home page's SKU door instead of a bare calendar link. */}
      <section className="border-t border-rule pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-ink-muted text-body leading-relaxed max-w-2xl">
          Applied to your SKUs: obligations, fees and design levers for your products, region by
          region.
        </p>
        <button
          type="button"
          onClick={() => {
            track('cta_click', { entry_source: 'design_guide_snapshot' });
            setSnapshotOpen(true);
          }}
          className="shrink-0 font-serif text-action font-medium hover:opacity-90 transition-opacity"
        >
          Get an Exposure Snapshot →
        </button>
      </section>
      {snapshotOpen && (
        <RequestAccessModal
          plan="snapshot"
          planLabel="an Exposure Snapshot"
          heading="Discuss an Exposure Snapshot"
          source="design_guide_snapshot"
          intro="Obligations, fees and design levers for your products in one region, with sources. We reply personally to set up a short scoping call; a written scope comes before any commitment."
          messagePlaceholder="Your products and materials, where you sell, and rough annual volumes."
          submitLabel="Get in touch"
          onClose={() => setSnapshotOpen(false)}
        />
      )}
    </div>
  );
}

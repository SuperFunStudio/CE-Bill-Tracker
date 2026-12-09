'use client';
// /producer-check — the free front door of the consultancy ladder (Producer Check → Exposure
// Exposure Estimate → Priority Markets Outlook), and the citations view for it.
//
// The questions are asked one at a time in the Producer Check modal (components/scope/
// ScopeOnboarding), which saves the answers as the reader's scope. This page shows the answer for the
// saved scope in full: the obligated producer per market, then each rule card with its citation.
// Markets we hold no cited rule for are named as unknown, never left out.
import { useEffect, useMemo, useRef, useState } from 'react';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { RequestAccessModal } from '@/components/access/RequestAccessModal';
import { AttributionCard } from '@/components/compliance/ProducerAttributionPanel';
import { FollowUp, draftEventParams } from '@/components/producer/ProducerQuestions';
import {
  ObligatedByMarket, SNAPSHOT_OFFER, answersSummary, offerFor, type Offer,
} from '@/components/producer/ObligatedByMarket';
import { ruleCardId, useProducerResult } from '@/components/producer/useProducerResult';
import { FeeBills } from '@/components/producer/FeeBills';
import { WhatsComing } from '@/components/producer/WhatsComing';
import { useScope } from '@/components/scope/ScopeContext';
import { SiteScopeBar } from '@/components/scope/SiteScopeBar';
import { BillOpenerContext, FeesForScope, ProducerLawsByMarket, useScopeBills } from '@/components/scope/ScopeLawTables';
import type { Scope } from '@/lib/scope';
import { InlineCheck } from '@/components/producer/InlineCheck';
import { BillModal } from '@/components/ui/BillModal';
import type { BillSummary } from '@/lib/types';
import { DOORS_LAYOUT } from '@/lib/doors';
import { PACKAGING_STREAMS, STREAMS, streamLabel } from '@/lib/producerProfile';
import { track } from '@/lib/analytics';
import { REGIME_LABELS, type AttributionRegime } from '@/lib/producerAttribution';

export default function ProducerCheckPage() {
  const { ready, scope, openEditor, updateScope } = useScope();
  // A follow-up answered inline (franchisees, packaging source, purpose) goes straight into the scope.
  const answer = (patch: Partial<Scope>) => {
    track('producer_check_follow_up', { field: Object.keys(patch)[0] ?? '' });
    updateScope({ ...scope, ...patch });
  };
  const result = useProducerResult(scope);
  const [offer, setOffer] = useState<Offer | null>(null);
  const [modalBill, setModalBill] = useState<BillSummary | null>(null);
  // Doors layout: the questions are part of the page (InlineCheck), shown while there are no markets
  // to answer for, or when the reader edits their answers; never a modal popping up on arrival.
  const [editing, setEditing] = useState(false);
  const [editKey, setEditKey] = useState(0);
  const showQuestions = DOORS_LAYOUT && ready && (editing || !result.hasMarkets);

  // A first visit with no answers goes straight into the questions (the modal, outside the doors layout).
  const autoOpened = useRef(false);
  useEffect(() => {
    if (DOORS_LAYOUT || !ready || autoOpened.current) return;
    autoOpened.current = true;
    if (!result.hasMarkets) openEditor('check');
  }, [ready, result.hasMarkets, openEditor]);

  // One impression per distinct saved answer set, so we can see which answers people get to.
  const lastTracked = useRef('');
  useEffect(() => {
    if (!result.hasMarkets || result.isLoading) return;
    const key = JSON.stringify(draftEventParams(scope));
    if (key === lastTracked.current) return;
    lastTracked.current = key;
    track('producer_check_page', {
      ...draftEventParams(scope), answered: result.matched.length, unknown: result.uncovered.length,
    });
  }, [scope, result.hasMarkets, result.isLoading, result.matched.length, result.uncovered.length]);

  function openOffer(o: Offer) {
    track('producer_check_cta', { plan: o.plan, horizon: scope.horizon ?? '', reason: 'page' });
    setOffer(o);
  }

  const primary = offerFor(scope);
  const startLabel = result.hasMarkets ? 'Change your answers' : 'Start the check';

  // Products outside packaging: the cited producer table doesn't cover them, so the page reads their
  // laws and stated fees from the bill list instead (components/scope/ScopeLawTables).
  const others = scope.streams.filter(s => !PACKAGING_STREAMS.includes(s));
  const othersLabel = others.map(streamLabel).join(', ').toLowerCase();
  const packagingOnly = others.length === 0 && scope.role !== 'recycler';
  // The same laws the dashboard and the onboarding result read (useScopeBills), so all three agree.
  const { mine, loading: billsLoading } = useScopeBills(scope);
  // Alongside packaging, the producer-law table covers only the other products' materials.
  const otherMine = useMemo(() => {
    if (!scope.streams.some(s => PACKAGING_STREAMS.includes(s))) return mine;
    const mats = others.flatMap(s => STREAMS[s].materials as readonly string[]);
    return mine.filter(b => (b.material_categories ?? []).some(c => mats.includes(c)));
  }, [mine, scope.streams, others]);
  const openCheck = () => {
    track('cta_click', { entry_source: 'producer_check_page' });
    if (DOORS_LAYOUT) { setEditKey(k => k + 1); setEditing(true); } else openEditor('check');
  };

  return (
    <BillOpenerContext.Provider value={DOORS_LAYOUT ? setModalBill : null}>
    <div className="page py-4 sm:py-6 space-y-6">
      <GazetteHeader title="Producer Check" subtitle="Who's the obligated producer?" />
      <div className="space-y-3 text-body leading-relaxed max-w-[65ch]">
        {DOORS_LAYOUT ? (
          <p className="text-ink-muted">
            The obligated producer isn&apos;t always the brand: it can be the brand owner, franchisor,
            manufacturer, first seller or importer.{' '}
            {packagingOnly
              ? 'Pick your products and markets to see who it is in each market, with the rule cited.'
              : `Atlas cites producer rules for packaging so far. For ${othersLabel || 'your products'}, this page lists the producer responsibility laws and fees in your markets.`}
          </p>
        ) : (
          <p className="text-ink-muted">
            The obligated producer isn&apos;t always the brand. Depending on the market and product, it can
            be the brand owner, franchisor, manufacturer, first seller or importer. Answer a few questions to
            see who it is in each market, with the rule cited. Rules are cited for packaging in the US states
            and European countries marked below.
          </p>
        )}
        {DOORS_LAYOUT ? (
          !showQuestions && <SiteScopeBar inline onEdit={openCheck} />
        ) : (
          <button
            type="button"
            onClick={openCheck}
            className="inline-flex min-h-[44px] items-center rounded-md bg-action px-5 text-sm font-semibold text-on-action hover:bg-action-hover"
          >
            {startLabel} →
          </button>
        )}
      </div>

      {showQuestions && (
        <InlineCheck
          key={editKey}
          onDone={() => setEditing(false)}
          onCancel={editing && result.hasMarkets ? () => setEditing(false) : undefined}
        />
      )}

      {ready && result.hasMarkets && !showQuestions && (
        <section aria-label="The obligated producer" className="space-y-4">
          {/* Non-packaging products lead with what Atlas knows (laws in force, fees); packaging leads
              with the cited answer. Sections with nothing to show are left out (review, 2026-12-09). */}
          {(!DOORS_LAYOUT || result.packagingInPlay) && (
            <ObligatedByMarket result={result} draft={scope} linkRows onAnswer={DOORS_LAYOUT ? answer : undefined} />
          )}

          {DOORS_LAYOUT && !packagingOnly && (
            <div className="pt-2">
              <ProducerLawsByMarket
                mine={otherMine}
                loading={billsLoading}
                title={<h2 className="font-serif text-lg text-ink">Producer responsibility laws{others.length ? ` for ${othersLabel}` : ''}</h2>}
              />
            </div>
          )}

          {DOORS_LAYOUT ? (
            <div className="pt-2">
              <FeesForScope scope={scope} mine={mine} loading={billsLoading} />
            </div>
          ) : (
            <div className="space-y-2 pt-2">
              <h2 className="font-serif text-lg text-ink">How your fees add up</h2>
              <FeeBills scope={scope} />
            </div>
          )}

          {scope.horizon === 'strategy' && (
            <div className="space-y-2 pt-2">
              <h2 className="font-serif text-lg text-ink">What&apos;s coming in the next 5 years</h2>
              <WhatsComing scope={scope} />
            </div>
          )}

          {/* The engagement that fits the horizon; without one, the option, not a pitch. The purpose
              question sits here, where its answer changes the next step. */}
          <div className="rounded-lg border border-rule bg-surface p-4 space-y-3">
            {DOORS_LAYOUT && <FollowUp k="horizon" value={scope.horizon} onAnswer={answer} />}
            {primary ? (
              <>
                {scope.horizon === 'strategy' && (
                  <p className="text-sm text-ink">That&apos;s the brief. For the full picture, market by market:</p>
                )}
                <p className="text-sm text-ink-muted">{primary.pitch}</p>
                <button
                  type="button"
                  onClick={() => openOffer(primary)}
                  className="rounded-md border border-ink px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bg"
                >
                  {primary.cta} →
                </button>
              </>
            ) : (
              <p className="text-sm text-ink-muted">
                Confirm this for your products, with packaging fee estimates by SKU, in an{' '}
                <button type="button" onClick={() => openOffer(SNAPSHOT_OFFER)} className="text-action hover:underline">
                  Exposure Estimate
                </button>
                .
              </p>
            )}
          </div>

          {result.packagingInPlay && result.matched.length > 0 && (
            <>
              <h2 className="font-serif text-lg text-ink pt-2">Rules and citations</h2>
              {result.matched.map(row => (
                <div key={ruleCardId(row)} id={ruleCardId(row)} className="space-y-1 scroll-mt-20">
                  {row.regime !== 'packaging_epr' && (
                    <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">
                      {REGIME_LABELS[row.regime as AttributionRegime] ?? row.regime}
                    </p>
                  )}
                  <AttributionCard row={row} sourcing={scope.sourcing} />
                </div>
              ))}
            </>
          )}
        </section>
      )}

      {offer && (
        <RequestAccessModal
          plan={offer.plan}
          planLabel={offer.label}
          heading={offer.heading}
          source={`producer_check_${offer.plan}`}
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

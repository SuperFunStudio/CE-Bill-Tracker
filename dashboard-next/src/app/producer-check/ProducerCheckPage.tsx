'use client';
// /producer-check — the free front door of the consultancy ladder (Producer Check → Exposure
// Snapshot → Priority Markets Outlook), and the citations view for it.
//
// The questions are asked one at a time in the Producer Check modal (components/scope/
// ScopeOnboarding), which saves the answers as the reader's scope. This page shows the answer for the
// saved scope in full: the obligated producer per market, then each rule card with its citation.
// Markets we hold no cited rule for are named as unknown, never left out.
import { useEffect, useRef, useState } from 'react';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { RequestAccessModal } from '@/components/access/RequestAccessModal';
import { AttributionCard } from '@/components/compliance/ProducerAttributionPanel';
import { draftEventParams } from '@/components/producer/ProducerQuestions';
import {
  ObligatedByMarket, SNAPSHOT_OFFER, answersSummary, offerFor, type Offer,
} from '@/components/producer/ObligatedByMarket';
import { ruleCardId, useProducerResult } from '@/components/producer/useProducerResult';
import { FeeBills } from '@/components/producer/FeeBills';
import { WhatsComing } from '@/components/producer/WhatsComing';
import { useScope } from '@/components/scope/ScopeContext';
import { track } from '@/lib/analytics';
import { REGIME_LABELS, type AttributionRegime } from '@/lib/producerAttribution';

export default function ProducerCheckPage() {
  const { ready, scope, openEditor } = useScope();
  const result = useProducerResult(scope);
  const [offer, setOffer] = useState<Offer | null>(null);

  // A first visit with no answers goes straight into the questions.
  const autoOpened = useRef(false);
  useEffect(() => {
    if (!ready || autoOpened.current) return;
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

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto space-y-6">
      <GazetteHeader title="Producer Check" subtitle="Who's the obligated producer?" />
      <div className="space-y-3 text-body leading-relaxed max-w-[65ch]">
        <p className="text-ink-muted">
          Packaging EPR laws don&apos;t always name the brand. Depending on the market, it&apos;s the brand
          owner, franchisor, first seller or importer. Cited rules cover packaging, in the US states and
          European countries marked in the questions.
        </p>
        <button
          type="button"
          onClick={() => { track('cta_click', { entry_source: 'producer_check_page' }); openEditor('check'); }}
          className="inline-flex min-h-[44px] items-center rounded-md bg-action px-5 text-sm font-semibold text-on-action hover:bg-action-hover"
        >
          {startLabel} →
        </button>
      </div>

      {ready && result.hasMarkets && (
        <section aria-label="Who owes the obligation" className="space-y-4">
          <ObligatedByMarket result={result} draft={scope} linkRows />

          <div className="space-y-2 pt-2">
            <h2 className="font-serif text-lg text-ink">How your fees add up</h2>
            <FeeBills scope={scope} />
          </div>

          {scope.horizon === 'strategy' && (
            <div className="space-y-2 pt-2">
              <h2 className="font-serif text-lg text-ink">What&apos;s coming in the next 5 years</h2>
              <WhatsComing scope={scope} />
            </div>
          )}

          {/* The engagement that fits the horizon; without one, the option, not a pitch. */}
          <div className="rounded-lg border border-rule bg-surface p-4 space-y-3">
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
                  Exposure Snapshot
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
    </div>
  );
}

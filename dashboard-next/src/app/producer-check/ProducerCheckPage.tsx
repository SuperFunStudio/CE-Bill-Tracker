'use client';
// /producer-check — the free front door of the consultancy ladder (Producer Check → Exposure
// Snapshot → Priority Markets Outlook). The reader answers the same questions the scope editor and
// signup ask; the answer updates as they go, from the cited attribution table
// (app/scoring/producer_attribution.py), and the horizon answer decides which engagement we offer.
//
// Relevance lens: only the markets they named are shown. Markets we hold no cited rule for are named
// as unknown, never left out, because a missing market reads as "nothing applies" and that is the
// one conclusion this page must never invite.
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { RequestAccessModal } from '@/components/access/RequestAccessModal';
import { AttributionCard } from '@/components/compliance/ProducerAttributionPanel';
import { ProducerQuestions, draftEventParams, useProducerDraft } from '@/components/producer/ProducerQuestions';
import { useScope } from '@/components/scope/ScopeContext';
import { regionLabel } from '@/components/insights/RegionFilter';
import { STATE_NAMES } from '@/lib/utils';
import { track } from '@/lib/analytics';
import { attributionInScope, packagingInScope, type Scope } from '@/lib/scope';
import type { PlanInterest } from '@/lib/api';
import {
  fetchProducerAttribution, REGIME_LABELS,
  type AttributionRegime, type ProducerAttributionRow,
} from '@/lib/producerAttribution';
import { HORIZONS, ROLES, SOURCING, streamLabel } from '@/lib/producerProfile';

const REGIMES: AttributionRegime[] = ['packaging_epr', 'plastic_tax'];

/** EU law sets the frame but the producer obligation is national, so "EU" can't be answered as a market. */
const SUPRANATIONAL = new Set(['EU']);

function marketLabel(code: string): string {
  return code.startsWith('US-') ? STATE_NAMES[code.slice(3)] ?? code : regionLabel(code);
}

/** The answers, as a plain-text note to prefill the contact form. */
function answersSummary(draft: Scope): string {
  const markets = [
    ...draft.regions.filter(r => r !== 'US' || draft.states.length === 0).map(regionLabel),
    ...draft.states.map(s => STATE_NAMES[s] ?? s),
  ];
  const lines = [
    draft.streams.length ? `We make/sell: ${draft.streams.map(streamLabel).join(', ')}` : null,
    markets.length ? `We sell in: ${markets.join(', ')}` : null,
    draft.role ? `We are: ${ROLES[draft.role]}` : null,
    draft.franchised !== null ? `Franchisees: ${draft.franchised ? 'yes' : 'no'}` : null,
    draft.sourcing ? `Packaging: ${SOURCING[draft.sourcing]}` : null,
    draft.horizon ? `For: ${HORIZONS[draft.horizon]}` : null,
  ].filter(Boolean);
  return lines.length ? `From the Producer Check:\n${lines.join('\n')}` : '';
}

interface Offer {
  plan: PlanInterest;
  label: string;
  heading: string;
  pitch: string;
  cta: string;
}

const SNAPSHOT: Offer = {
  plan: 'snapshot',
  label: 'an Exposure Snapshot',
  heading: 'Discuss an Exposure Snapshot',
  pitch:
    'Exposure Snapshot: the obligated producer for your products in one region, current obligations, ' +
    'the next deadline and a cost range for your volumes. About two weeks; credited toward an Outlook.',
  cta: 'Discuss a Snapshot',
};
const OUTLOOK: Offer = {
  plan: 'outlook',
  label: 'a Priority Markets Outlook',
  heading: 'Scope a Priority Markets Outlook',
  pitch:
    'Priority Markets Outlook: up to five regions, 3–5 years ahead. Three scenarios per country, ' +
    'exposure ranges by who pays, and the design changes that respond.',
  cta: 'Scope an Outlook',
};

export default function ProducerCheckPage() {
  const { ready, scope, saveAndClose } = useScope();
  const d = useProducerDraft(scope, ready);
  const { draft } = d;
  const [offer, setOffer] = useState<Offer | null>(null);
  const [saved, setSaved] = useState(false);

  // An unanswered franchise question is asked as "no", and the card says so where it mattered.
  const franchised = draft.franchised ?? false;
  const sourcing = draft.sourcing;

  const { data, isLoading, isError } = useQuery({
    queryKey: ['producer-check', franchised, sourcing],
    queryFn: () =>
      Promise.all(REGIMES.map(regime => fetchProducerAttribution({ regime, franchised, sourcing }))),
    staleTime: 30 * 60 * 1000, // curated in-code table; changes only on deploy
  });

  const packagingInPlay = packagingInScope(draft);
  const hasMarkets = draft.regions.length > 0 || draft.states.length > 0;

  const { matched, uncovered } = useMemo(() => {
    const rows: ProducerAttributionRow[] = (data ?? []).flatMap(r => r.rows);
    const matched = rows
      .filter(r => attributionInScope(r.jurisdiction, draft))
      .sort((a, b) => a.jurisdiction_label.localeCompare(b.jurisdiction_label) || a.regime.localeCompare(b.regime));
    const covered = new Set(rows.map(r => r.jurisdiction));
    // Markets the reader named that the table can't answer. A US pick is answered state by state, so
    // it is uncovered only for the named states we don't hold (or entirely, if we hold none).
    const uncovered: string[] = [];
    for (const r of draft.regions) {
      if (r === 'US' || SUPRANATIONAL.has(r)) continue;
      if (!covered.has(r)) uncovered.push(regionLabel(r));
    }
    for (const s of draft.states) if (!covered.has(`US-${s}`)) uncovered.push(STATE_NAMES[s] ?? s);
    return { matched, uncovered };
  }, [data, draft]);

  const usPickedWithoutStates = draft.regions.includes('US') && draft.states.length === 0;
  const coveredUsStates = useMemo(
    () => [...new Set((data ?? []).flatMap(r => r.rows).map(r => r.jurisdiction).filter(j => j.startsWith('US-')))],
    [data],
  );

  // One result impression per distinct set of answers, so we can see which answers people get to.
  const lastTracked = useRef('');
  useEffect(() => {
    if (!hasMarkets || isLoading) return;
    const key = JSON.stringify(draftEventParams(draft));
    if (key === lastTracked.current) return;
    lastTracked.current = key;
    track('producer_check_result', { ...draftEventParams(draft), answered: matched.length, unknown: uncovered.length });
  }, [draft, hasMarkets, isLoading, matched.length, uncovered.length]);

  // Saving makes the answers the reader's scope, so the rest of the site filters to them.
  useEffect(() => setSaved(false), [draft]);
  function save() {
    track('producer_check_saved', draftEventParams(draft));
    saveAndClose(draft);
    setSaved(true);
  }

  function openOffer(o: Offer) {
    track('producer_check_cta', { plan: o.plan, horizon: draft.horizon ?? '' });
    setOffer(o);
  }

  // The horizon routes the offer: this year's compliance is Snapshot-sized, a multi-year view is an
  // Outlook. Exploring (or no answer) gets no hard sell, just the option.
  const primary = draft.horizon === 'strategy' ? OUTLOOK : draft.horizon === 'compliance' ? SNAPSHOT : null;

  const offerBox = hasMarkets && (
    <div className="rounded-xl border border-green-accent/40 bg-green-dark/20 p-4 space-y-3">
      {primary ? (
        <>
          <p className="text-sm text-text-secondary">{primary.pitch}</p>
          <button
            type="button"
            onClick={() => openOffer(primary)}
            className="rounded-lg bg-green-accent text-bg-primary font-semibold px-5 py-2 text-sm hover:opacity-90 transition-opacity"
          >
            {primary.cta} →
          </button>
        </>
      ) : (
        <p className="text-sm text-text-secondary">
          Confirm this for your products with an{' '}
          <button type="button" onClick={() => openOffer(SNAPSHOT)} className="text-green-accent hover:underline">
            Exposure Snapshot
          </button>
          . Answer the last question for a recommended engagement.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm border-t border-border-default pt-3">
        {saved ? (
          <span className="text-text-secondary">
            Saved. Atlas now filters to these answers.{' '}
            <Link href="/" className="text-green-accent hover:underline">Go to Explore →</Link>
          </span>
        ) : (
          <>
            <button type="button" onClick={save} className="text-green-accent hover:underline font-medium">
              Save as my scope
            </button>
            <span className="text-text-muted text-xs">Filters every page to these answers.</span>
          </>
        )}
      </div>
    </div>
  );

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto space-y-6">
      <GazetteHeader title="Producer Check" subtitle="Who's the obligated producer?" />
      <div className="space-y-1 text-body leading-relaxed max-w-[65ch]">
        <p className="text-text-secondary">
          Packaging EPR laws don&apos;t always name the brand. Depending on the region, it&apos;s the brand
          owner, franchisor, first seller or importer.
        </p>
        <p className="text-text-primary">Answer 4 questions → see who owes in each region, with citations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-6 items-start">
        <section
          aria-label="Your answers"
          className="rounded-xl border border-border-default bg-bg-secondary p-4 sm:p-5 space-y-5"
        >
          <ProducerQuestions d={d} regionHint="Select at least one region." />
        </section>

        <section aria-label="Who owes the obligation" className="space-y-4">
          {!hasMarkets ? (
            <EmptyHint>Select where you sell to see the obligated producer in each region.</EmptyHint>
          ) : !packagingInPlay ? (
            <div className="rounded-lg border border-border-default bg-bg-secondary p-4 space-y-2">
              <h2 className="font-serif text-lg text-text-primary">Products not yet covered</h2>
              <p className="text-sm text-text-secondary">
                Cited producer rules cover packaging only. For{' '}
                {draft.role === 'recycler'
                  ? 'recyclers and waste operators'
                  : draft.streams.map(streamLabel).join(', ').toLowerCase()}
                , an Exposure Snapshot determines the obligated producer region by region. Saved answers
                still filter Atlas to the laws that apply.
              </p>
            </div>
          ) : isError ? (
            <EmptyHint>Producer rules failed to load. Try again shortly.</EmptyHint>
          ) : isLoading ? (
            <EmptyHint>Loading the cited rules…</EmptyHint>
          ) : (
            <>
              {/* At a glance: one line per market, so the answer and the offer sit above the fold. */}
              {(matched.length > 0 || uncovered.length > 0) && (
                <div className="rounded-xl border border-border-default bg-bg-secondary p-4">
                  <h2 className="font-serif text-lg text-text-primary mb-2">Obligated producer by region</h2>
                  <ul className="divide-y divide-border-default">
                    {matched.map(row => (
                      <li key={cardId(row)} className="py-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <a href={`#${cardId(row)}`} className="text-sm text-text-secondary hover:text-text-primary">
                          {marketLabel(row.jurisdiction)}
                          {row.regime !== 'packaging_epr' && (
                            <span className="text-text-muted"> · {REGIME_LABELS[row.regime as AttributionRegime] ?? row.regime}</span>
                          )}
                        </a>
                        <span className="text-sm text-text-primary font-medium text-right">
                          {row.liable_party_label ?? 'See rule'}
                          <span className="ml-2 text-meta uppercase tracking-wider text-text-muted">{row.confidence}</span>
                        </span>
                      </li>
                    ))}
                    {uncovered.map(m => (
                      <li key={m} className="py-2 flex flex-wrap items-baseline justify-between gap-x-3">
                        <span className="text-sm text-text-secondary">{m}</span>
                        <span className="text-sm text-urgency-medium font-medium">Unknown: no cited rule</span>
                      </li>
                    ))}
                  </ul>
                  {uncovered.length > 0 && (
                    <p className="text-xs text-text-muted mt-2">
                      Unknown is <em>not</em> exempt. These regions are not yet researched.
                    </p>
                  )}
                  {usPickedWithoutStates && (
                    <p className="text-xs text-text-muted mt-2">
                      US: cited packaging rules for{' '}
                      {coveredUsStates.map(marketLabel).sort().join(', ')}. Select states to narrow.
                      Other states have no cited rule, which does not mean no obligation.
                    </p>
                  )}
                  {draft.regions.some(r => SUPRANATIONAL.has(r)) && (
                    <p className="text-xs text-text-muted mt-2">
                      EU: the Packaging Regulation sets common rules; producer registration and fees are
                      national. Select member states for an answer.
                    </p>
                  )}
                </div>
              )}

              {matched.length === 0 && uncovered.length === 0 && (
                <EmptyHint>Select a country or US state to see the obligated producer.</EmptyHint>
              )}

              {offerBox}

              {matched.length > 0 && (
                <h2 className="font-serif text-lg text-text-primary pt-2">Rules and citations</h2>
              )}
              {matched.map(row => (
                <div key={cardId(row)} id={cardId(row)} className="space-y-1 scroll-mt-20">
                  {row.regime !== 'packaging_epr' && (
                    <p className="text-meta uppercase tracking-wider text-text-muted">
                      {REGIME_LABELS[row.regime as AttributionRegime] ?? row.regime}
                    </p>
                  )}
                  <AttributionCard row={row} sourcing={sourcing} />
                  {draft.franchised === null && row.applied?.franchised != null && (
                    <p className="text-xs text-urgency-medium px-1">
                      Assumes no franchisees. If you have them, answer the franchise question; the result
                      changes.
                    </p>
                  )}
                </div>
              ))}
            </>
          )}

          {/* Every other state (no markets, not packaging, loading, error) still gets the offer and
              the save, after its message. The answered state places it above the detail instead. */}
          {hasMarkets && !(packagingInPlay && data && !isLoading && !isError) && offerBox}
        </section>
      </div>

      {offer && (
        <RequestAccessModal
          plan={offer.plan}
          planLabel={offer.label}
          heading={offer.heading}
          source={`producer_check_${offer.plan}`}
          intro="We reply personally to set up a short scoping call. A written scope comes before any commitment."
          defaultMessage={answersSummary(draft)}
          submitLabel="Get in touch"
          onClose={() => setOffer(null)}
        />
      )}
    </div>
  );
}

const cardId = (row: ProducerAttributionRow) => `rule-${row.jurisdiction}-${row.regime}`;

function EmptyHint({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-border-default p-6 text-center text-sm text-text-muted">
      {children}
    </div>
  );
}

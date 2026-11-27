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
    'This tells you who the law points at. An Exposure Snapshot confirms it for your products in one ' +
    'market, with what binds today, the next hard deadline, and a cost range for your volumes. About ' +
    'two weeks, credited toward an Outlook.',
  cta: 'Discuss a Snapshot',
};
const OUTLOOK: Offer = {
  plan: 'outlook',
  label: 'a Priority Markets Outlook',
  heading: 'Scope a Priority Markets Outlook',
  pitch:
    'This is today’s rule. A Priority Markets Outlook reads up to five of your markets 3–5 years ' +
    'ahead: three scenarios per country, exposure ranges split by who pays, and the design changes ' +
    'that respond to them.',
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
          Need this confirmed for your products?{' '}
          <button type="button" onClick={() => openOffer(SNAPSHOT)} className="text-green-accent hover:underline">
            Talk to us about a Snapshot
          </button>
          . Tell us what it&apos;s for (above) and we&apos;ll suggest the right piece of work.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm border-t border-border-default pt-3">
        {saved ? (
          <span className="text-text-secondary">
            Saved. Atlas now shows you the laws for these answers.{' '}
            <Link href="/" className="text-green-accent hover:underline">Go to your feed →</Link>
          </span>
        ) : (
          <>
            <button type="button" onClick={save} className="text-green-accent hover:underline font-medium">
              Save these answers as my scope
            </button>
            <span className="text-text-muted text-xs">so the rest of the site shows only what applies to you.</span>
          </>
        )}
      </div>
    </div>
  );

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto space-y-6">
      <GazetteHeader
        title="Producer Check"
        subtitle="Are you the one the law points at? Four questions, answered from the statute."
      />
      <p className="text-text-secondary text-body leading-relaxed max-w-[65ch]">
        Packaging laws don&apos;t all make the brand pay. Some name the franchisor, some the first
        seller, some whoever imports the packaging. Tell us what you make, where you sell and how
        you&apos;re set up, and we&apos;ll show who owes the obligation in each of your markets, with
        the citation.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-6 items-start">
        <section
          aria-label="Your answers"
          className="rounded-xl border border-border-default bg-bg-secondary p-4 sm:p-5 space-y-5"
        >
          <ProducerQuestions d={d} regionHint="Pick at least one market to see an answer." />
        </section>

        <section aria-label="Who owes the obligation" className="space-y-4">
          {!hasMarkets ? (
            <EmptyHint>Pick where you sell, and the answer for each market appears here.</EmptyHint>
          ) : !packagingInPlay ? (
            <div className="rounded-lg border border-border-default bg-bg-secondary p-4 space-y-2">
              <h2 className="font-serif text-lg text-text-primary">Not encoded for your products yet</h2>
              <p className="text-sm text-text-secondary">
                Our cited producer rules cover packaging so far. For{' '}
                {draft.role === 'recycler'
                  ? 'recyclers and waste operators'
                  : draft.streams.map(streamLabel).join(', ').toLowerCase()}
                , who counts as the producer is worked out market by market in an Exposure Snapshot.
                Saving your answers still filters the rest of Atlas to the laws that cover you.
              </p>
            </div>
          ) : isError ? (
            <EmptyHint>We couldn&apos;t load the producer rules just now. Try again in a moment.</EmptyHint>
          ) : isLoading ? (
            <EmptyHint>Loading the cited rules…</EmptyHint>
          ) : (
            <>
              {/* At a glance: one line per market, so the answer and the offer sit above the fold. */}
              {(matched.length > 0 || uncovered.length > 0) && (
                <div className="rounded-xl border border-border-default bg-bg-secondary p-4">
                  <h2 className="font-serif text-lg text-text-primary mb-2">Who the law points at</h2>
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
                          {row.liable_party_label ?? 'See the rule'}
                          <span className="ml-2 text-meta uppercase tracking-wider text-text-muted">{row.confidence}</span>
                        </span>
                      </li>
                    ))}
                    {uncovered.map(m => (
                      <li key={m} className="py-2 flex flex-wrap items-baseline justify-between gap-x-3">
                        <span className="text-sm text-text-secondary">{m}</span>
                        <span className="text-sm text-urgency-medium font-medium">Unknown: no cited rule held</span>
                      </li>
                    ))}
                  </ul>
                  {uncovered.length > 0 && (
                    <p className="text-xs text-text-muted mt-2">
                      Unknown is <em>not</em> the same as exempt. We haven&apos;t researched who owes the
                      obligation there, so we won&apos;t guess.
                    </p>
                  )}
                  {usPickedWithoutStates && (
                    <p className="text-xs text-text-muted mt-2">
                      US: we hold cited packaging rules for{' '}
                      {coveredUsStates.map(marketLabel).sort().join(', ')}. Pick your states to narrow
                      this. Other states: no cited rule held, which is not the same as no obligation.
                    </p>
                  )}
                  {draft.regions.some(r => SUPRANATIONAL.has(r)) && (
                    <p className="text-xs text-text-muted mt-2">
                      EU: the Packaging Regulation sets common rules, but producer registration and fees
                      stay national. Pick the member states you sell into for an answer.
                    </p>
                  )}
                </div>
              )}

              {matched.length === 0 && uncovered.length === 0 && (
                <EmptyHint>Pick a country or a US state to see who owes the obligation there.</EmptyHint>
              )}

              {offerBox}

              {matched.length > 0 && (
                <h2 className="font-serif text-lg text-text-primary pt-2">The detail, with citations</h2>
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
                      This assumes you have no franchisees. If you do, the answer here changes. Answer
                      the franchise question to see it.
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
          intro="We'll reply personally to set up a short scoping call. You get a written scope before any commitment."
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

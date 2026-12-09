'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useScope } from './ScopeContext';
import { useAuth } from '@/components/auth/AuthContext';
import { RequestAccessModal } from '@/components/access/RequestAccessModal';
import { track } from '@/lib/analytics';
import { EMPTY_SCOPE, isEmptyScope } from '@/lib/scope';
import { DOORS, DOOR_HOOK, DOORS_LAYOUT } from '@/lib/doors';
import {
  QUESTION_COUNT, QuestionStep, answerLines, draftEventParams, questionNumber, stepAnswered, stepsFor, useProducerDraft,
  type StepKey,
} from '@/components/producer/ProducerQuestions';
import { FeesForScope, IN_FORCE, producerLaws, useScopeBills } from '@/components/scope/ScopeLawTables';
import { deadlinePlace, useScopeDeadlines } from '@/components/scope/QuestionCards';
import { inRegions, productSummary } from '@/components/scope/SiteScopeBar';
import { formatDate } from '@/lib/utils';
import { formatCount } from '@/lib/format';
import type { Scope } from '@/lib/scope';
import { coverageOf, useProducerResult } from '@/components/producer/useProducerResult';
import { FeeBills } from '@/components/producer/FeeBills';
import { WhatsComing } from '@/components/producer/WhatsComing';
import {
  ObligatedByMarket, SNAPSHOT_OFFER, answersSummary, offerFor, type Offer,
} from '@/components/producer/ObligatedByMarket';

// Re-exported so existing importers (ScopeBar, ScopedDeadlineBanner) keep working.
export { formatMaterial } from '@/components/producer/ProducerQuestions';

type Current = StepKey | 'result';

/** The questions a policy or design door asks: what you make and where. The business-shape questions
 *  only change who owes a fee, which is door A's answer. */
const DOOR_STEPS = new Set<StepKey>(['streams', 'regions', 'states', 'eu']);

/** Steps that belong together. Editing from the result walks the whole group, so a newly revealed
 *  follow-up (states after picking the US) is asked before returning to the result. */
const GROUP: Record<StepKey, string> = {
  streams: 'what', regions: 'where', states: 'where', eu: 'where',
  role: 'setup', franchise: 'setup', sourcing: 'setup', horizon: 'for',
};

/**
 * The Producer Check, as one modal that asks a question at a time and ends on the answer. It is also
 * the scope editor and the post-signup profile: the answers become the reader's scope, and every
 * surface filters to it.
 *
 * Opened by the home page's "Check if you're a producer" door, the /producer-check page and the
 * next-step card ('check'); by Explore's "Set scope" and the ScopeBar ('edit'); and once, straight
 * after signup ('signup'). A reader who already has a scope and opens the editor starts on the result,
 * with each answer one "Change" away, instead of re-answering everything.
 */
export function ScopeOnboarding() {
  const { ready, isConfigured, editorOpen, editorReason, editorDoor, scope, saveAndClose, skip, closeEditor } = useScope();
  const { user, openAuth } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const open = ready && editorOpen;
  const reason = editorReason;

  const d = useProducerDraft(scope, open);
  // Opened from a door: A (ops) is the full Producer Check, ending on fees; B and C ask only what you
  // make and where, then land on their door's page.
  const door = reason === 'door' && editorDoor ? DOORS[editorDoor] : null;
  // Doors layout: every way in asks the same two questions and ends on the result (review, 2026-12-09).
  const shortFlow = !DOORS_LAYOUT && !!door && door.id !== 'ops';
  const steps = shortFlow ? stepsFor(d).filter(s => DOOR_STEPS.has(s)) : stepsFor(d);
  const [current, setCurrent] = useState<Current>('streams');
  const [returnToResult, setReturnToResult] = useState(false);
  const [advance, setAdvance] = useState(false);
  const [offer, setOffer] = useState<Offer | null>(null);

  // Fetched only while open: this component is mounted on every page.
  const result = useProducerResult(d.draft, open);
  // Mark the options we hold a cited rule for, but only when packaging is in play: for any other
  // product a mark would promise an answer the check can't give.
  const coverage = useMemo(
    () => (result.packagingInPlay && result.rows ? coverageOf(result.rows) : null),
    [result.packagingInPlay, result.rows],
  );

  // Where a fresh open starts: on the result when there is a scope to show, else on question one.
  useEffect(() => {
    if (!open) return;
    const hasAnswers = isConfigured && !isEmptyScope(scope);
    const resumeOnResult = DOORS_LAYOUT ? reason !== 'signup' : reason === 'door' ? editorDoor === 'ops' : reason !== 'signup';
    setCurrent(resumeOnResult && hasAnswers ? 'result' : 'streams');
    setReturnToResult(false);
    setOffer(null);
    track('producer_check_open', { reason, resumed: String(hasAnswers) });
    // Only on open: the scope changes identity on save, and that must not restart the flow.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const idx = current === 'result' ? steps.length : steps.indexOf(current);

  function go(next: Current) {
    setCurrent(next);
    if (next === 'result') {
      setReturnToResult(false);
      track('producer_check_result', {
        ...draftEventParams(d.draft), reason,
        answered: String(result.matched.length), unknown: String(result.uncovered.length),
      });
    } else {
      track('producer_check_step', { step: next, reason });
    }
  }

  function goNext() {
    if (current === 'result') return;
    const next = steps[steps.indexOf(current) + 1];
    if (!next && shortFlow) { finishDoor(); return; }
    if (!next || (returnToResult && GROUP[next] !== GROUP[current])) go('result');
    else go(next);
  }

  function goBack() {
    if (current === 'result') {
      go(steps[steps.length - 1]);
      return;
    }
    const prev = steps[steps.indexOf(current) - 1];
    if (!prev || (returnToResult && GROUP[prev] !== GROUP[current])) {
      if (returnToResult) go('result');
      return;
    }
    go(prev);
  }

  // A single-select pick advances by itself, after a beat so the tick is seen. The advance runs
  // through an effect so it reads the step list as it is AFTER the pick (picking "Recycler" drops the
  // franchise and sourcing questions).
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  function scheduleAdvance() {
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    advanceTimer.current = setTimeout(() => setAdvance(true), 220);
  }
  useEffect(() => {
    if (!advance) return;
    setAdvance(false);
    goNext();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [advance]);
  useEffect(() => () => { if (advanceTimer.current) clearTimeout(advanceTimer.current); }, []);

  // A step can drop out under the reader (un-picking the US removes "Which US states?"). If the
  // current one has, move to the next one that still applies.
  useEffect(() => {
    if (current !== 'result' && !steps.includes(current)) go(steps[Math.min(idx, steps.length - 1)] ?? 'result');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [steps.join(','), current]);

  // First-run invitation dismissed = "show me everything"; any other close just closes.
  const dismiss = reason === 'edit' && !isConfigured ? skip : closeEditor;

  useEffect(() => {
    if (!open || offer) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') dismiss(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, offer, dismiss]);

  if (!open) return null;

  // The engagement form replaces the stepper while it's open; closing it returns to the result.
  if (offer) {
    return (
      <RequestAccessModal
        plan={offer.plan}
        planLabel={offer.label}
        heading={offer.heading}
        source={`producer_check_${offer.plan}`}
        intro="We reply personally to set up a short scoping call. A written scope comes before any commitment."
        defaultMessage={answersSummary(d.draft)}
        submitLabel="Get in touch"
        onClose={() => setOffer(null)}
      />
    );
  }

  function save(via: string) {
    track('scope_saved', { ...draftEventParams(d.draft), via: `${reason}_${via}` });
    saveAndClose(d.draft);
  }

  /** Save, then land on Explore: in place on the home page, or navigate there from anywhere else. */
  function saveAndExplore() {
    save('explore');
    if ((!DOORS_LAYOUT && pathname === '/') || pathname?.startsWith('/explore')) {
      requestAnimationFrame(() =>
        document.getElementById('atlas')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    } else {
      router.push(DOORS_LAYOUT ? '/explore/' : '/#atlas');
    }
  }

  function saveAndCitations() {
    save('citations');
    if (pathname !== '/producer-check' && pathname !== '/producer-check/') router.push('/producer-check');
  }

  /** B and C: save, then go to the door's page. */
  function finishDoor() {
    if (!door) return;
    save(`door_${door.id}`);
    router.push(door.landing);
  }

  /** A: save, then the fees and obligations page. */
  function saveAndFees() {
    save('door_ops');
    router.push(DOORS.ops.landing);
  }

  function openOffer(o: Offer) {
    track('producer_check_cta', { plan: o.plan, horizon: d.draft.horizon ?? '', reason });
    setOffer(o);
  }

  const eyebrow = DOORS_LAYOUT ? 'Check your products' : door ? door.short : reason === 'check' ? 'Producer Check' : reason === 'signup' ? 'Add products and markets' : 'Your products and markets';
  const total = steps.length;
  const onQuestion = current !== 'result';
  const answered = onQuestion && stepAnswered(current, d);
  const primaryOffer = offerFor(d.draft);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="producer-check-eyebrow"
      onClick={dismiss}
    >
      <div
        className="w-full max-w-xl max-h-[92dvh] flex flex-col rounded-t-2xl sm:rounded-lg bg-raised border border-rule shadow-pop"
        onClick={e => e.stopPropagation()}
      >
        {/* Header: where you are, and a way out. The bar shows progress through the questions. */}
        <div className="shrink-0 px-4 sm:px-6 pt-4">
          <div className="flex items-center justify-between gap-3">
            <p
              id="producer-check-eyebrow"
              className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle"
            >
              {onQuestion ? (
                <><span className="sr-only">{eyebrow}: </span><span className="normal-case tracking-normal">
                  {DOORS_LAYOUT ? `Question ${questionNumber(current)} of ${QUESTION_COUNT}` : `Question ${idx + 1} of ${total}`}
                </span></>
              ) : DOORS_LAYOUT ? 'What applies to you' : eyebrow}
            </p>
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close"
              className="-mr-2 flex h-9 w-9 items-center justify-center rounded-md text-xl text-ink-subtle hover:text-ink"
            >
              ×
            </button>
          </div>
          <div className="mt-2 h-0.5 w-full overflow-hidden rounded bg-rule" aria-hidden>
            <div
              className="h-full bg-action transition-[width] duration-200"
              style={{ width: `${DOORS_LAYOUT
                ? (onQuestion ? Math.round(((questionNumber(current) - 1) / QUESTION_COUNT) * 100) : 100)
                : Math.round((Math.min(idx, total) / total) * 100)}%` }}
            />
          </div>
        </div>

        <div className="overflow-y-auto px-4 sm:px-6 py-5">
          {onQuestion ? (
            <>
              {DOORS_LAYOUT && current === 'streams' && (
                <p className="mb-4 text-sm text-ink-muted">
                  {reason === 'signup' && 'Account created. '}Pick your products and markets to see what applies.
                </p>
              )}
              {!DOORS_LAYOUT && reason === 'signup' && current === 'streams' && (
                <p className="mb-4 text-sm text-ink-muted">
                  Account created. A few questions, one at a time; Atlas then shows only the laws and
                  deadlines that apply to you.
                </p>
              )}
              {!DOORS_LAYOUT && door && current === 'streams' && (
                <p className="mb-4 text-sm text-ink-muted">
                  {DOOR_HOOK}
                  {door.productOptional && ' Following every product? Skip this question.'}
                </p>
              )}
              {!DOORS_LAYOUT && (reason === 'check' || door?.id === 'ops') && current === 'streams' && (
                <p className="mb-4 text-sm text-ink-muted">
                  The obligated producer isn&apos;t always the brand. Depending on the market and product,
                  it can be the brand owner, franchisor, manufacturer, first seller or importer.
                </p>
              )}
              <QuestionStep step={current} d={d} coverage={coverage} onPicked={scheduleAdvance} />
            </>
          ) : DOORS_LAYOUT ? (
            <DoorsResult
              draft={d.draft}
              result={result}
              open={open}
              onChange={step => { setReturnToResult(true); go(step); }}
              onOffer={() => openOffer(SNAPSHOT_OFFER)}
            />
          ) : (
            <div className="space-y-5">
              <h2 className="font-serif text-xl sm:text-2xl leading-snug text-ink">
                {result.packagingInPlay ? 'The obligated producer, market by market' : 'Your answers'}
              </h2>

              <ObligatedByMarket result={result} draft={d.draft} />

              <section aria-label="How your fees add up" className="space-y-2">
                <h3 className="font-serif text-lg text-ink">How your fees add up</h3>
                <FeeBills scope={d.draft} compact enabled={open} />
              </section>

              {/* The answers, each one tap from changing. */}
              <dl className="divide-y divide-rule border-y border-rule text-sm">
                {answerLines(d.draft).map(line => (
                  <div key={line.step} className="flex items-baseline gap-3 py-2">
                    <dt className="w-24 shrink-0 text-ink-subtle">{line.label}</dt>
                    <dd className="min-w-0 flex-1 text-ink">{line.value}</dd>
                    <button
                      type="button"
                      onClick={() => { setReturnToResult(true); go(line.step); }}
                      className="shrink-0 text-action hover:underline"
                    >
                      Change
                    </button>
                  </div>
                ))}
              </dl>

              {/* Planning 2–5 years out: a short dated briefing, then the Outlook that gives the full picture. */}
              {result.hasMarkets && d.draft.horizon === 'strategy' && (
                <section aria-label="What's coming" className="space-y-2">
                  <h3 className="font-serif text-lg text-ink">What&apos;s coming in the next 5 years</h3>
                  <WhatsComing scope={d.draft} enabled={open} />
                </section>
              )}

              {/* The engagement that fits the horizon; without one, the option, not a pitch. */}
              {result.hasMarkets && (
                primaryOffer ? (
                  <div className="rounded-lg border border-rule bg-surface p-4 space-y-3">
                    {d.draft.horizon === 'strategy' && (
                      <p className="text-sm text-ink">That&apos;s the brief. For the full picture, market by market:</p>
                    )}
                    <p className="text-sm leading-relaxed text-ink-muted">{primaryOffer.pitch}</p>
                    <button
                      type="button"
                      onClick={() => openOffer(primaryOffer)}
                      className="rounded-md border border-ink px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bg"
                    >
                      {primaryOffer.cta} →
                    </button>
                  </div>
                ) : (
                  <p className="text-sm text-ink-muted">
                    Confirm this for your products, with packaging fee estimates by SKU, in an{' '}
                    <button type="button" onClick={() => openOffer(SNAPSHOT_OFFER)} className="text-action hover:underline">
                      Exposure Estimate
                    </button>
                    .
                  </p>
                )
              )}

              {!user && (
                <p className="text-xs leading-relaxed text-ink-subtle">
                  Answers are saved on this device.{' '}
                  <button
                    type="button"
                    onClick={() => { track('scope_sync_cta', { feature: 'producer_check' }); openAuth(); }}
                    className="text-action hover:underline font-medium"
                  >
                    Sign up free
                  </button>{' '}
                  to keep them on your other devices and get alerts.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer: Back, then Next (or Skip, when the question is unanswered) — or, on the result,
            the two ways out: the laws in Explore, or the rule cards with citations. */}
        <div className="shrink-0 flex items-center justify-between gap-3 border-t border-rule px-4 sm:px-6 py-3">
          {onQuestion ? (
            <>
              <button
                type="button"
                onClick={goBack}
                disabled={idx === 0 && !returnToResult}
                className="min-h-[44px] text-sm text-ink-muted hover:text-ink disabled:invisible"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={goNext}
                className={
                  answered
                    ? 'min-h-[44px] rounded-md bg-action px-5 text-sm font-semibold text-on-action hover:bg-action-hover'
                    : 'min-h-[44px] px-2 text-sm text-ink-muted hover:text-ink'
                }
              >
                {shortFlow && steps[idx + 1] === undefined
                  ? `See ${door!.landingLabel} →`
                  : !answered
                  ? 'Skip →'
                  : returnToResult && (steps[idx + 1] === undefined || GROUP[steps[idx + 1]] !== GROUP[current])
                    ? 'Done'
                    : 'Next →'}
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-4">
                {reason === 'edit' && isConfigured && (
                  <button
                    type="button"
                    onClick={() => { track('scope_cleared', {}); saveAndClose(EMPTY_SCOPE); }}
                    className="min-h-[44px] text-sm text-ink-subtle hover:text-ink-muted"
                  >
                    Clear
                  </button>
                )}
                {result.packagingInPlay && result.matched.length > 0 && (DOORS_LAYOUT || door?.id !== 'ops') && (
                  <button
                    type="button"
                    onClick={saveAndCitations}
                    className="min-h-[44px] text-sm text-action hover:underline"
                  >
                    Rules and citations
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={DOORS_LAYOUT || door?.id === 'ops' ? saveAndFees : saveAndExplore}
                className="min-h-[44px] rounded-md bg-action px-5 text-sm font-semibold text-on-action hover:bg-action-hover"
              >
                {DOORS_LAYOUT || door?.id === 'ops' ? `See ${DOORS.ops.landingLabel} →` : 'Show my laws →'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * The onboarding's result in the doors layout. It leads with what Atlas knows for these answers, from
 * the same sources the dashboard and Producer Check read (so the three agree): the producer
 * responsibility laws in force, the next deadline, and the fees, published or stated in law. Then who
 * the obligated producer is where Atlas holds a cited rule (packaging), and the Exposure Estimate that
 * confirms it. Sections with nothing to show are left out.
 */
function DoorsResult({
  draft, result, open, onChange, onOffer,
}: {
  draft: Scope;
  result: ReturnType<typeof useProducerResult>;
  open: boolean;
  onChange: (step: StepKey) => void;
  onOffer: () => void;
}) {
  const { bills, mine, loading } = useScopeBills(draft);
  const byId = useMemo(() => new Map(bills.map(b => [b.id, b])), [bills]);
  const dl = useScopeDeadlines(draft);
  const producer = producerLaws(mine);
  const inForce = mine.filter(b => IN_FORCE.has(b.status ?? '')).length;
  const what = productSummary(draft).toLowerCase();
  const where = inRegions(draft);
  const next = dl.next;

  return (
    <div className="space-y-5">
      <h2 className="font-serif text-xl leading-snug text-ink sm:text-2xl">
        {productSummary(draft)} in {where}
      </h2>

      <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-rule bg-rule sm:grid-cols-2">
        <div className="bg-raised p-3">
          <dt className="text-xs text-ink-subtle">Producer responsibility laws in force</dt>
          <dd className="mt-0.5 text-sm text-ink">
            {loading ? '…' : (
              <>
                <span className="font-serif text-2xl font-extralight tabular-nums">{formatCount(producer.length)}</span>
                <span className="ml-2 text-ink-muted">of {formatCount(inForce)} laws in force for {what}</span>
              </>
            )}
          </dd>
        </div>
        <div className="bg-raised p-3">
          <dt className="text-xs text-ink-subtle">Next deadline</dt>
          <dd className="mt-0.5 text-sm text-ink">
            {dl.loading ? '…' : next ? (
              <>
                <span className="font-serif text-2xl font-extralight tabular-nums">{formatDate(next.deadline_date)}</span>
                <span className="mt-0.5 block line-clamp-2 text-ink-muted">
                  {deadlinePlace(next, byId)} · {next.bill_title ?? next.title ?? next.description}
                </span>
              </>
            ) : (
              <span className="text-ink-muted">None in the next 12 months</span>
            )}
          </dd>
        </div>
      </dl>

      <FeesForScope scope={draft} mine={mine} loading={loading} compact enabled={open} heading="h3" />

      {result.packagingInPlay && result.hasMarkets && (
        <ObligatedByMarket result={result} draft={draft} />
      )}

      {result.hasMarkets && (
        <div className="space-y-3 rounded-lg border border-rule bg-surface p-4">
          <p className="text-sm leading-relaxed text-ink-muted">
            {result.packagingInPlay
              ? 'An Exposure Estimate confirms the obligated producer in each market and estimates your fees by SKU.'
              : `Atlas cites producer rules for packaging so far. For ${what}, an Exposure Estimate confirms who the obligated producer is in each market and what it owes.`}
          </p>
          <button
            type="button"
            onClick={onOffer}
            className="rounded-md border border-ink px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bg"
          >
            Discuss an Exposure Estimate →
          </button>
        </div>
      )}

      <dl className="divide-y divide-rule border-y border-rule text-sm">
        {answerLines(draft).map(line => (
          <div key={line.step} className="flex items-baseline gap-3 py-2">
            <dt className="w-24 shrink-0 text-ink-subtle">{line.label}</dt>
            <dd className="min-w-0 flex-1 text-ink">{line.value}</dd>
            <button type="button" onClick={() => onChange(line.step)} className="shrink-0 text-action hover:underline">
              Change
            </button>
          </div>
        ))}
      </dl>
    </div>
  );
}

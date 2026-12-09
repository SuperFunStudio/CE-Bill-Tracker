'use client';
// The Producer Check's questions as part of the /producer-check page, not a modal over it (founder,
// 2026-12-08: arriving from the landing's tablet, a modal popping up was unexpected, and closing it
// left the page blank below the scope line). Same questions as the modal (ProducerQuestions), one at a
// time; the last one saves the answers as the reader's scope, and the page fills in below.
import { useEffect, useMemo, useRef, useState } from 'react';
import { useScope } from '@/components/scope/ScopeContext';
import {
  QUESTION_COUNT, QuestionStep, draftEventParams, questionNumber, stepAnswered, stepsFor, useProducerDraft, type StepKey,
} from '@/components/producer/ProducerQuestions';
import { DOORS_LAYOUT } from '@/lib/doors';
import { coverageOf, useProducerResult } from '@/components/producer/useProducerResult';
import { track } from '@/lib/analytics';

export function InlineCheck({ onDone, onCancel }: { onDone: () => void; onCancel?: () => void }) {
  const { scope, updateScope } = useScope();
  // Seeded once, from the scope as it stands when the questions open.
  const d = useProducerDraft(scope, 'inline-check');
  const steps = stepsFor(d);
  const [current, setCurrent] = useState<StepKey>('streams');
  const result = useProducerResult(d.draft, true);
  const coverage = useMemo(
    () => (result.packagingInPlay && result.rows ? coverageOf(result.rows) : null),
    [result.packagingInPlay, result.rows],
  );
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => { track('producer_check_open', { reason: 'inline', resumed: 'false' }); }, []);

  // A step can drop out under the reader (un-picking the US removes the states question).
  const idx = Math.max(0, steps.indexOf(current));
  useEffect(() => {
    if (!steps.includes(current)) setCurrent(steps[Math.min(idx, steps.length - 1)]);
  }, [steps, current, idx]);

  const last = idx === steps.length - 1;
  const answered = stepAnswered(current, d);

  function finish() {
    track('scope_saved', { ...draftEventParams(d.draft), via: 'inline_check' });
    updateScope(d.draft);
    onDone();
  }
  function goNext() {
    if (last) { finish(); return; }
    const next = steps[idx + 1];
    setCurrent(next);
    track('producer_check_step', { step: next, reason: 'inline' });
    top.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  function goBack() {
    if (idx > 0) setCurrent(steps[idx - 1]);
  }

  // A single-select pick advances by itself, after a beat so the tick is seen; through an effect so
  // it reads the step list as it is after the pick.
  const [advance, setAdvance] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scheduleAdvance = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdvance(true), 220);
  };
  useEffect(() => {
    if (!advance) return;
    setAdvance(false);
    goNext();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [advance]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  return (
    <section ref={top} aria-label="Producer Check questions" className="scroll-mt-20 rounded-lg border border-rule bg-raised">
      <div className="px-4 pt-4 sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">
            {/* Doors layout: the counter is by question (the state and EU-country picks are part of
                question 2), so it never changes its total or goes backwards. */}
            <span className="normal-case tracking-normal">
              {DOORS_LAYOUT ? `Question ${questionNumber(current)} of ${QUESTION_COUNT}` : `Question ${idx + 1} of ${steps.length}`}
            </span>
          </p>
          {onCancel && (
            <button type="button" onClick={onCancel} className="text-sm text-ink-muted hover:text-ink">Cancel</button>
          )}
        </div>
        <div className="mt-2 h-0.5 w-full overflow-hidden rounded bg-rule" aria-hidden>
          <div className="h-full bg-action transition-[width] duration-200" style={{ width: `${DOORS_LAYOUT ? Math.round(((questionNumber(current) - 1) / QUESTION_COUNT) * 100) : Math.round((idx / steps.length) * 100)}%` }} />
        </div>
      </div>
      <div className="px-4 py-5 sm:px-5">
        <QuestionStep step={current} d={d} coverage={coverage} onPicked={scheduleAdvance} />
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-rule px-4 py-3 sm:px-5">
        <button
          type="button"
          onClick={goBack}
          disabled={idx === 0}
          className="min-h-[44px] text-sm text-ink-muted hover:text-ink disabled:invisible"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={goNext}
          className={
            answered || last
              ? 'min-h-[44px] rounded-md bg-action px-5 text-sm font-semibold text-on-action hover:bg-action-hover'
              : 'min-h-[44px] px-2 text-sm text-ink-muted hover:text-ink'
          }
        >
          {last ? (DOORS_LAYOUT ? 'See what applies →' : 'See the obligated producer →') : answered ? 'Next →' : 'Skip →'}
        </button>
      </div>
    </section>
  );
}

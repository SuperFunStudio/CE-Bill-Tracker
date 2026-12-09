'use client';
// The Producer Check questions, in one place: what you make, where you sell, how you're set up, and
// what you need it for. Asked one at a time by the stepper modal (components/scope/ScopeOnboarding),
// which is the scope editor, the Producer Check and the post-signup profile all at once, so every
// entry point asks identical questions and writes the same Scope.
//
// Progressive reveal: a follow-up only appears once its parent answer makes it relevant. US states
// once the US is picked, EU countries once the EU is, franchising only for a brand or retailer, and
// sourcing only for packaging.
import { useEffect, useMemo, useState } from 'react';
import { STATE_NAMES } from '@/lib/utils';
import { EU_MEMBERS } from '@/lib/jurisdictions';
import { CheckIcon } from '@/components/ui/icons';
import { normalizeScope, type Scope } from '@/lib/scope';
import { DOORS_LAYOUT } from '@/lib/doors';
import { REGION_CODES, regionLabel } from '@/components/insights/RegionFilter';
import {
  FRANCHISE_ROLES, HORIZONS, PACKAGING_STREAMS, ROLES, SOURCING, STREAMS, STREAM_KEYS, streamMaterials,
  type Horizon, type Role, type Sourcing, type Stream,
} from '@/lib/producerProfile';

export function formatMaterial(slug: string): string {
  return slug.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

const STATE_ENTRIES = Object.entries(STATE_NAMES).sort((a, b) => a[1].localeCompare(b[1]));
const isEuMember = (code: string) => code in EU_MEMBERS;
/** First-level markets: countries and the two blocs. EU members are asked after the EU is picked. */
const TOP_REGIONS = REGION_CODES.filter(c => !isEuMember(c));
const EU_CODES = REGION_CODES.filter(isEuMember);

const CHIP_ON = 'border-action bg-action-tint text-ink';
const CHIP_OFF = 'border-rule text-ink-muted hover:border-action/40 hover:text-ink';

/** A small mark for an option we hold a cited producer rule for. */
function CitedMark() {
  return (
    <span aria-hidden className="text-action text-[0.625rem] leading-none" title="Cited producer rule">
      ●
    </span>
  );
}

/** One toggle chip. Used for multi-select (streams, regions) and single-select (role, horizon) alike. */
function Chip({
  on, onClick, children, cited = false, wide = false,
}: {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
  cited?: boolean;
  /** Full-width row: single-select answers read as a list of choices, not a tag cloud. */
  wide?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`inline-flex items-center gap-1.5 rounded-md border text-sm transition-colors ${
        wide ? 'w-full min-h-[44px] px-4 py-2.5 text-left text-base' : 'min-h-[36px] px-3 py-1'
      } ${on ? CHIP_ON : CHIP_OFF}`}
    >
      {on && <CheckIcon className="text-xs shrink-0" />}
      <span className={wide ? 'flex-1' : ''}>{children}</span>
      {cited && <CitedMark />}
      {cited && <span className="sr-only">(cited producer rule)</span>}
    </button>
  );
}

const toggleIn = <T,>(list: T[], v: T): T[] => (list.includes(v) ? list.filter(x => x !== v) : [...list, v]);
// Single-select chips: tapping the selected one clears it, so "not answered" stays reachable.
const pickOne = <T,>(current: T | null, v: T): T | null => (current === v ? null : v);

/**
 * Draft state for the questions, seeded from `seed` whenever `seedKey` changes (the editor reseeds
 * each time it opens).
 */
export function useProducerDraft(seed: Scope, seedKey: unknown) {
  const [regions, setRegions] = useState<string[]>([]);
  const [states, setStates] = useState<string[]>([]);
  const [streams, setStreams] = useState<Stream[]>([]);
  // Materials the reader added on top of what their streams imply (Explore's material filter, or an
  // older scope). The stepper doesn't ask for them, but keeps them, so saving never drops one.
  const [extraMaterials, setExtraMaterials] = useState<string[]>([]);
  const [role, setRole] = useState<Role | null>(null);
  const [franchised, setFranchised] = useState<boolean | null>(null);
  const [sourcing, setSourcing] = useState<Sourcing | null>(null);
  const [horizon, setHorizon] = useState<Horizon | null>(null);

  useEffect(() => {
    const implied = streamMaterials(seed.streams);
    setRegions(seed.regions);
    setStates(seed.states);
    setStreams(seed.streams);
    setExtraMaterials(seed.materials.filter(m => !implied.includes(m)));
    setRole(seed.role);
    setFranchised(seed.franchised);
    setSourcing(seed.sourcing);
    setHorizon(seed.horizon);
    // Reseed on the key only: the seed object changes identity on every scope save, and reseeding
    // then would wipe an edit in progress.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seedKey]);

  const impliedMaterials = useMemo(() => streamMaterials(streams), [streams]);
  const materials = useMemo(
    () => [...impliedMaterials, ...extraMaterials.filter(m => !impliedMaterials.includes(m))],
    [impliedMaterials, extraMaterials],
  );

  // A follow-up is only asked where it can change an answer: franchising moves the obligation for a
  // brand or retailer, and the sourcing route matters for packaging. Hidden questions save as
  // "not answered", so a stale answer can't outlive the context that made it meaningful.
  const askFranchise = role === null || FRANCHISE_ROLES.includes(role);
  const askSourcing =
    role !== 'recycler' && (streams.length === 0 || streams.some(s => PACKAGING_STREAMS.includes(s)));

  // The EU counts as picked when any member is (an older scope may hold France without the EU).
  const usOn = regions.includes('US') || states.length > 0;
  const euOn = regions.includes('EU') || regions.some(isEuMember);

  // normalizeScope here rather than at the save call: a reader who ticks only US states has chosen
  // the US, and the draft should say so before it's persisted or summarised anywhere.
  const draft: Scope = useMemo(
    () =>
      normalizeScope({
        regions, states, materials, streams, role, horizon,
        franchised: askFranchise ? franchised : null,
        sourcing: askSourcing ? sourcing : null,
      }),
    [regions, states, materials, streams, role, horizon, franchised, sourcing, askFranchise, askSourcing],
  );

  return {
    draft, askFranchise, askSourcing, usOn, euOn,
    toggleStream: (s: Stream) => setStreams(l => toggleIn(l, s)),
    /** A first-level market. Un-picking the US or the EU also drops the states or countries under it. */
    toggleRegion: (r: string) => {
      if (r === 'US' && usOn) {
        setRegions(l => l.filter(x => x !== 'US'));
        setStates([]);
      } else if (r === 'EU' && euOn) {
        setRegions(l => l.filter(x => x !== 'EU' && !isEuMember(x)));
      } else {
        setRegions(l => toggleIn(l, r));
      }
    },
    toggleEuMember: (r: string) => setRegions(l => toggleIn(l, r)),
    toggleState: (s: string) => setStates(l => toggleIn(l, s)),
    pickRole: (r: Role) => setRole(c => pickOne(c, r)),
    pickFranchised: (v: boolean) => setFranchised(c => pickOne(c, v)),
    pickSourcing: (v: Sourcing) => setSourcing(c => pickOne(c, v)),
    pickHorizon: (h: Horizon) => setHorizon(c => pickOne(c, h)),
  };
}

export type ProducerDraft = ReturnType<typeof useProducerDraft>;

/** Payload for the `scope_saved` / producer-check events: closed vocabularies only, no PII. */
export function draftEventParams(draft: Scope): Record<string, string> {
  return {
    streams: draft.streams.join(','),
    regions: draft.regions.join(','),
    role: draft.role ?? '',
    franchised: draft.franchised === null ? '' : String(draft.franchised),
    sourcing: draft.sourcing ?? '',
    horizon: draft.horizon ?? '',
  };
}

// ── Steps ─────────────────────────────────────────────────────────────────────────────────────────

export type StepKey = 'streams' | 'regions' | 'states' | 'eu' | 'role' | 'franchise' | 'sourcing' | 'horizon';

/** The questions this reader is asked, in order. Recomputed on every answer, so a follow-up appears
 *  (or drops out) as soon as the answer that makes it relevant changes. */
export function stepsFor(d: ProducerDraft, full = !DOORS_LAYOUT): StepKey[] {
  const s: StepKey[] = ['streams', 'regions'];
  if (d.usOn) s.push('states');
  if (d.euOn) s.push('eu');
  // Doors layout: two questions, what you make and where you sell, then the result (review,
  // 2026-12-09). The setup and purpose questions are asked later, inline, where an answer changes a
  // result (FollowUp below).
  if (!full) return s;
  s.push('role');
  if (d.askFranchise) s.push('franchise');
  if (d.askSourcing) s.push('sourcing');
  s.push('horizon');
  return s;
}

/** The two-question flow's counter: the EU-country and US-state sub-steps belong to question 2, so
 *  the label never changes its total or goes backwards as follow-ups appear. */
export const QUESTION_COUNT = 2;
export function questionNumber(step: StepKey): number {
  return step === 'streams' ? 1 : 2;
}

/** Whether a step has an answer, for the Next/Skip label. */
export function stepAnswered(key: StepKey, d: ProducerDraft): boolean {
  const { draft } = d;
  switch (key) {
    case 'streams': return draft.streams.length > 0;
    case 'regions': return draft.regions.some(r => !isEuMember(r)) || draft.states.length > 0;
    case 'states': return draft.states.length > 0;
    case 'eu': return draft.regions.some(isEuMember);
    case 'role': return draft.role !== null;
    case 'franchise': return draft.franchised !== null;
    case 'sourcing': return draft.sourcing !== null;
    case 'horizon': return draft.horizon !== null;
  }
}

export interface Coverage {
  /** First-level markets with a cited rule (US and EU count when any state or member does). */
  top: Set<string>;
  /** US states with a cited rule. */
  states: Set<string>;
  /** Every cited jurisdiction code (EU members appear as their own code). */
  codes: Set<string>;
}

/** The question, its one-line hint, and its options, for one step. */
export function QuestionStep({
  step, d, coverage, onPicked,
}: {
  step: StepKey;
  d: ProducerDraft;
  /** Marks the options we hold a cited producer rule for. Null when packaging isn't in play, where a
   *  mark would promise an answer the check can't give. */
  coverage: Coverage | null;
  /** Called after a single-select pick that set (not cleared) an answer. */
  onPicked: () => void;
}) {
  const { draft } = d;
  const pick = <T,>(fn: (v: T) => void, current: T | null, v: T) => {
    fn(v);
    if (current !== v) onPicked();
  };

  const legend = coverage && (
    <p className="mt-3 flex items-center gap-1.5 text-xs text-ink-subtle">
      <CitedMark /> Cited producer rule for packaging. Unmarked is not exempt; it is not yet researched.
    </p>
  );

  switch (step) {
    case 'streams':
      return (
        <Question
          title="What do you make or sell?"
          hint="Pick all that apply. Producer rules are cited for packaging only so far, but other products still filter Atlas to the laws that apply."
        >
          <div className="flex flex-wrap gap-2">
            {STREAM_KEYS.map(k => (
              <Chip key={k} on={draft.streams.includes(k)} onClick={() => d.toggleStream(k)}>
                {STREAMS[k].label}
              </Chip>
            ))}
          </div>
        </Question>
      );

    case 'regions':
      return (
        <Question
          title="Where do you sell?"
          hint="Pick all that apply. EU countries come next if you pick the European Union; US states, if you pick the United States."
        >
          <div className="flex flex-wrap gap-2">
            {TOP_REGIONS.map(code => (
              <Chip
                key={code}
                on={code === 'US' ? d.usOn : code === 'EU' ? d.euOn : draft.regions.includes(code)}
                onClick={() => d.toggleRegion(code)}
                cited={coverage?.top.has(code)}
              >
                {regionLabel(code)}
              </Chip>
            ))}
          </div>
          {legend}
        </Question>
      );

    case 'states':
      return <StatesStep d={d} coverage={coverage} />;

    case 'eu':
      return (
        <Question
          title="Which EU countries?"
          hint="Producer registration and fees are national. Skip to follow EU-wide law only."
        >
          <div className="flex flex-wrap gap-2">
            {EU_CODES.map(code => (
              <Chip
                key={code}
                on={draft.regions.includes(code)}
                onClick={() => d.toggleEuMember(code)}
                cited={coverage?.codes.has(code)}
              >
                {regionLabel(code)}
              </Chip>
            ))}
          </div>
          {legend}
        </Question>
      );

    case 'role':
      return (
        <Question title="What best describes your business?" hint="Optional. In some regions, this decides who the obligated producer is.">
          <div className="flex flex-col gap-2">
            {(Object.keys(ROLES) as Role[]).map(r => (
              <Chip key={r} wide on={draft.role === r} onClick={() => pick(d.pickRole, draft.role, r)}>
                {ROLES[r]}
              </Chip>
            ))}
          </div>
        </Question>
      );

    case 'franchise':
      return (
        <Question
          title="Do you have franchisees?"
          hint="In some regions the franchisor owes the obligation for every outlet."
        >
          <div className="flex flex-col gap-2">
            <Chip wide on={draft.franchised === true} onClick={() => pick(d.pickFranchised, draft.franchised, true)}>Yes</Chip>
            <Chip wide on={draft.franchised === false} onClick={() => pick(d.pickFranchised, draft.franchised, false)}>No</Chip>
          </div>
        </Question>
      );

    case 'sourcing':
      return (
        <Question
          title="Where does your packaging come from?"
          hint="In some countries the supplier or importer owes the obligation instead of the brand."
        >
          <div className="flex flex-col gap-2">
            {(Object.keys(SOURCING) as Sourcing[]).map(v => (
              <Chip key={v} wide on={draft.sourcing === v} onClick={() => pick(d.pickSourcing, draft.sourcing, v)}>
                {SOURCING[v]}
              </Chip>
            ))}
          </div>
        </Question>
      );

    case 'horizon':
      return (
        <Question title="What do you need this for?">
          <div className="flex flex-col gap-2">
            {(Object.keys(HORIZONS) as Horizon[]).map(h => (
              <Chip key={h} wide on={draft.horizon === h} onClick={() => pick(d.pickHorizon, draft.horizon, h)}>
                {HORIZONS[h]}
              </Chip>
            ))}
          </div>
        </Question>
      );
  }
}

/** US states: the ones with a cited rule first, the rest one tap away, so the step is a short
 *  choice rather than a 51-row scroll. Opens fully when a reader already picked an unmarked state. */
function StatesStep({ d, coverage }: { d: ProducerDraft; coverage: Coverage | null }) {
  const { draft } = d;
  const cited = STATE_ENTRIES.filter(([abbr]) => coverage?.states.has(abbr));
  const rest = STATE_ENTRIES.filter(([abbr]) => !coverage?.states.has(abbr));
  const [showAll, setShowAll] = useState(
    () => cited.length === 0 || draft.states.some(s => !coverage?.states.has(s)),
  );
  const restPicked = draft.states.filter(s => !coverage?.states.has(s)).length;

  const box = (entries: [string, string][]) => (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-1">
      {entries.map(([abbr, name]) => (
        <label key={abbr} className="flex min-h-[32px] items-center gap-2 text-sm text-ink-muted cursor-pointer">
          <input
            type="checkbox"
            checked={draft.states.includes(abbr)}
            onChange={() => d.toggleState(abbr)}
            className="accent-action shrink-0"
          />
          <span className="truncate" title={name}>{name}</span>
        </label>
      ))}
    </div>
  );
  const groupLabel = 'mb-1.5 flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle';

  return (
    <Question title="Which US states?" hint="Skip to include every state.">
      {cited.length > 0 && (
        <div className="mb-4">
          <p className={groupLabel}><CitedMark /> Cited producer rules</p>
          {box(cited)}
        </div>
      )}
      {showAll ? (
        <>
          {cited.length > 0 && <p className={groupLabel}>Other states</p>}
          {box(rest)}
        </>
      ) : (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="min-h-[36px] text-sm text-action hover:underline"
        >
          Show the other {rest.length} states{restPicked ? ` (${restPicked} picked)` : ''}
        </button>
      )}
    </Question>
  );
}

function Question({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="font-serif text-xl sm:text-2xl leading-snug text-ink">{title}</legend>
      {hint && <p className="mt-1 text-sm leading-relaxed text-ink-muted">{hint}</p>}
      <div className="mt-4">{children}</div>
    </fieldset>
  );
}

// ── Follow-ups, asked where they change a result ───────────────────────────────────────────────

export type FollowUpKey = 'franchise' | 'sourcing' | 'horizon';

const FOLLOW_UP: Record<FollowUpKey, { title: string; hint: string; options: { label: string; patch: Partial<Scope> }[] }> = {
  franchise: {
    title: 'Do you have franchisees?',
    hint: 'In some regions the franchisor owes for every outlet.',
    options: [{ label: 'Yes', patch: { franchised: true } }, { label: 'No', patch: { franchised: false } }],
  },
  sourcing: {
    title: 'Where does your packaging come from?',
    hint: 'In some countries the supplier or importer owes instead of the brand.',
    options: (Object.keys(SOURCING) as Sourcing[]).map(v => ({ label: SOURCING[v], patch: { sourcing: v } })),
  },
  horizon: {
    title: 'What is this for?',
    hint: "This year's obligations, or planning the next few years: the next step differs.",
    options: (Object.keys(HORIZONS) as Horizon[]).map(h => ({ label: HORIZONS[h], patch: { horizon: h } })),
  },
};

/**
 * One setup question, inline in a result, asked only where its answer changes that result (the
 * franchise question beside a rule that turns on it, the purpose question beside the offer). The
 * answer is saved straight into the scope by `onAnswer`; the current one shows ticked.
 */
export function FollowUp({ k, value, onAnswer }: { k: FollowUpKey; value: unknown; onAnswer: (patch: Partial<Scope>) => void }) {
  const q = FOLLOW_UP[k];
  return (
    <div className="rounded-md border border-dashed border-rule p-3">
      <p className="text-sm text-ink">
        <span className="font-semibold">{q.title}</span> <span className="text-ink-muted">{q.hint}</span>
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {q.options.map(o => {
          const on = Object.values(o.patch)[0] === value;
          return (
            <Chip key={o.label} on={on} onClick={() => onAnswer(o.patch)}>{o.label}</Chip>
          );
        })}
      </div>
    </div>
  );
}

/** The answers as short display lines, for the result step's "Your answers" summary. */
export function answerLines(draft: Scope): { step: StepKey; label: string; value: string }[] {
  const euMembers = draft.regions.filter(isEuMember).map(regionLabel);
  const markets = [
    ...draft.regions.filter(r => !isEuMember(r)).map(r => {
      if (r === 'US' && draft.states.length) {
        return draft.states.length <= 3
          ? `United States (${draft.states.map(s => STATE_NAMES[s] ?? s).join(', ')})`
          : `United States (${draft.states.length} states)`;
      }
      if (r === 'EU' && euMembers.length) {
        return euMembers.length <= 3 ? `EU (${euMembers.join(', ')})` : `EU (${euMembers.length} countries)`;
      }
      return regionLabel(r);
    }),
    // An older scope may hold EU members without the EU itself.
    ...(!draft.regions.includes('EU') ? euMembers : []),
  ];
  const setup = [
    draft.role ? ROLES[draft.role] : null,
    draft.franchised === true ? 'franchisees' : draft.franchised === false ? 'no franchisees' : null,
    draft.sourcing ? SOURCING[draft.sourcing].toLowerCase() : null,
  ].filter(Boolean) as string[];
  const lines: { step: StepKey; label: string; value: string }[] = [
    { step: 'streams', label: 'Make or sell', value: draft.streams.map(s => STREAMS[s].label).join(', ') || 'Any product' },
    { step: 'regions', label: 'Sell in', value: markets.join(', ') || 'Not answered' },
  ];
  // The doors layout asks only the two; the rest are asked inline where they matter.
  if (DOORS_LAYOUT) return lines;
  return [
    ...lines,
    { step: 'role', label: 'Setup', value: setup.join('; ') || 'Not answered' },
    { step: 'horizon', label: 'For', value: draft.horizon ? HORIZONS[draft.horizon] : 'Not answered' },
  ];
}

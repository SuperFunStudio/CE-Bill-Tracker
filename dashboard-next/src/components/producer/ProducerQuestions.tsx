'use client';
// The Producer Check questions, in one place: what you make, where you sell, how you're set up, and
// what you need it for. Rendered by the scope editor (which also opens after signup) and by
// /producer-check, so the three entry points ask identical questions and write the same Scope.
import { useEffect, useMemo, useState } from 'react';
import { STATE_NAMES } from '@/lib/utils';
import { MATERIAL_CATEGORIES } from '@/components/bills/BillFilters';
import { CheckIcon } from '@/components/ui/icons';
import { normalizeScope, type Scope } from '@/lib/scope';
import { REGION_CODES, regionLabel } from '@/components/insights/RegionFilter';
import {
  FRANCHISE_ROLES, HORIZONS, PACKAGING_STREAMS, ROLES, SOURCING, STREAMS, STREAM_KEYS, streamMaterials,
  type Horizon, type Role, type Sourcing, type Stream,
} from '@/lib/producerProfile';

export function formatMaterial(slug: string): string {
  return slug.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

const STATE_ENTRIES = Object.entries(STATE_NAMES).sort((a, b) => a[1].localeCompare(b[1]));

const CHIP_ON = 'border-green-accent bg-green-dark text-green-accent';
const CHIP_OFF =
  'border-border-default text-text-secondary hover:border-green-accent/40 hover:text-text-primary';
const LEGEND = 'font-serif text-text-muted text-meta uppercase tracking-wider mb-2';

/** One toggle chip. Used for multi-select (streams, regions) and single-select (role, horizon) alike. */
function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors ${on ? CHIP_ON : CHIP_OFF}`}
    >
      {on && <CheckIcon className="text-xs" />}
      {children}
    </button>
  );
}

const toggleIn = <T,>(list: T[], v: T): T[] => (list.includes(v) ? list.filter(x => x !== v) : [...list, v]);
// Single-select chips: tapping the selected one clears it, so "not answered" stays reachable.
const pickOne = <T,>(current: T | null, v: T): T | null => (current === v ? null : v);

/**
 * Draft state for the questions, seeded from `seed` whenever `seedKey` changes (the editor reseeds
 * each time it opens; the page seeds once the saved scope has loaded).
 */
export function useProducerDraft(seed: Scope, seedKey: unknown) {
  const [regions, setRegions] = useState<string[]>([]);
  const [states, setStates] = useState<string[]>([]);
  const [streams, setStreams] = useState<Stream[]>([]);
  // Materials the reader added on top of what their streams imply. Kept apart so un-ticking a stream
  // removes its materials without also removing one the reader picked by hand.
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
    draft, impliedMaterials, askFranchise, askSourcing,
    toggleStream: (s: Stream) => setStreams(l => toggleIn(l, s)),
    toggleRegion: (r: string) => setRegions(l => toggleIn(l, r)),
    toggleState: (s: string) => setStates(l => toggleIn(l, s)),
    toggleMaterial: (m: string) => {
      // A material implied by a stream is on because of the stream; it is changed there, not here.
      if (!impliedMaterials.includes(m)) setExtraMaterials(l => toggleIn(l, m));
    },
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

export function ProducerQuestions({
  d,
  regionHint = 'Leave empty to follow every region worldwide.',
}: {
  d: ProducerDraft;
  /** Shown under the regions when none are picked. The editor reads empty as "everywhere"; the
   *  Producer Check needs at least one market, so it says that instead. */
  regionHint?: string;
}) {
  const { draft, impliedMaterials } = d;
  // The US state list is a sub-filter of the US, so it only earns its space when the US is in play —
  // either explicitly picked, or by nothing being picked at all (which still means "everywhere").
  const showStates = draft.regions.length === 0 || draft.regions.includes('US');

  return (
    <>
      {/* Streams — asked in business terms; each expands to the material categories the feed
          filters on (lib/producerProfile). */}
      <fieldset>
        <legend className={LEGEND}>What do you make or sell?</legend>
        <div className="flex flex-wrap gap-2">
          {STREAM_KEYS.map(k => (
            <Chip key={k} on={draft.streams.includes(k)} onClick={() => d.toggleStream(k)}>
              {STREAMS[k].label}
            </Chip>
          ))}
        </div>
        <details className="mt-2">
          <summary className="cursor-pointer text-xs text-text-muted hover:text-text-secondary">
            Refine by material
            {draft.materials.length > 0 ? ` · ${draft.materials.length} selected` : ' (optional)'}
          </summary>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {MATERIAL_CATEGORIES.map(m => {
              const implied = impliedMaterials.includes(m);
              const on = draft.materials.includes(m);
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => d.toggleMaterial(m)}
                  aria-pressed={on}
                  disabled={implied}
                  title={implied ? 'Included by a product stream you picked' : undefined}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs transition-colors ${
                    on ? CHIP_ON : CHIP_OFF
                  } ${implied ? 'opacity-70 cursor-default' : ''}`}
                >
                  {on && <CheckIcon className="text-[10px]" />}
                  {formatMaterial(m)}
                </button>
              );
            })}
          </div>
        </details>
      </fieldset>

      {/* Regions — the corpus is global, so this is the jurisdiction question. It leads the states
          list because picking the US is what makes that list relevant at all. */}
      <fieldset>
        <legend className={LEGEND}>Where do you sell?</legend>
        <div className="max-h-36 overflow-y-auto flex flex-wrap gap-2">
          {REGION_CODES.map(code => (
            <Chip key={code} on={draft.regions.includes(code)} onClick={() => d.toggleRegion(code)}>
              {regionLabel(code)}
            </Chip>
          ))}
        </div>
        <p className="text-text-muted text-xs mt-1.5">
          {draft.regions.length > 0 ? `${draft.regions.length} selected` : regionHint}
        </p>
      </fieldset>

      {/* States — a sub-filter of the US, hidden when the reader has scoped away from it entirely
          (a list of Californias is noise to someone watching only Japan). */}
      {showStates && (
        <fieldset>
          <legend className={LEGEND}>US States</legend>
          <div className="max-h-44 overflow-y-auto rounded-md border border-border-default bg-bg-primary p-2 grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-1">
            {STATE_ENTRIES.map(([abbr, name]) => (
              <label key={abbr} className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer py-0.5">
                <input
                  type="checkbox"
                  checked={draft.states.includes(abbr)}
                  onChange={() => d.toggleState(abbr)}
                  className="accent-green-accent shrink-0"
                />
                <span className="truncate" title={name}>{name}</span>
              </label>
            ))}
          </div>
          <p className="text-text-muted text-xs mt-1">
            {draft.states.length > 0
              ? `${draft.states.length} selected — narrows the US only, not the other regions you follow.`
              : 'Leave empty to follow every state.'}
          </p>
        </fieldset>
      )}

      {/* Business shape — optional. These don't filter the feed; they decide who owes the
          obligation in some countries (franchisor vs franchisee, brand vs supplier vs importer). */}
      <fieldset className="space-y-3">
        <legend className={LEGEND}>How you&apos;re set up</legend>
        <p className="text-text-muted text-xs -mt-1">
          Optional. In some countries these decide whether the obligation is yours.
        </p>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(ROLES) as Role[]).map(r => (
            <Chip key={r} on={draft.role === r} onClick={() => d.pickRole(r)}>
              {ROLES[r]}
            </Chip>
          ))}
        </div>
        {d.askFranchise && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-text-secondary mr-1">Do you have franchisees?</span>
            <Chip on={draft.franchised === true} onClick={() => d.pickFranchised(true)}>Yes</Chip>
            <Chip on={draft.franchised === false} onClick={() => d.pickFranchised(false)}>No</Chip>
          </div>
        )}
        {d.askSourcing && (
          <div className="space-y-1.5">
            <span className="block text-sm text-text-secondary">Where does your packaging come from?</span>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(SOURCING) as Sourcing[]).map(v => (
                <Chip key={v} on={draft.sourcing === v} onClick={() => d.pickSourcing(v)}>
                  {SOURCING[v]}
                </Chip>
              ))}
            </div>
          </div>
        )}
      </fieldset>

      {/* Horizon — what the answer is for. Also how we know whether a Snapshot or an Outlook fits. */}
      <fieldset>
        <legend className={LEGEND}>What do you need this for?</legend>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(HORIZONS) as Horizon[]).map(h => (
            <Chip key={h} on={draft.horizon === h} onClick={() => d.pickHorizon(h)}>
              {HORIZONS[h]}
            </Chip>
          ))}
        </div>
      </fieldset>
    </>
  );
}

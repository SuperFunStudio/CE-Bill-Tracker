'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { DOORS, DOOR_HOOK, DOOR_IDS, type DoorId } from '@/lib/doors';
import { SITE_COUNTS } from '@/lib/siteCounts';
import { formatCount } from '@/lib/format';
import { track } from '@/lib/analytics';

/**
 * The home page's first screen in the doors layout (lib/doors): three doors, one per reader, each
 * opening the same hook — choose your product and set your scope — and landing on that door's pages.
 *
 * Two variants, to compare on the dev site (founder, 2026-12-07):
 *  - 'grid'   all three doors visible at once (the default);
 *  - 'slides' one door at a time, rotating, with the three audiences as tabs.
 * Pick with ?home=grid | ?home=slides; the choice sticks on this device so a tester can move around.
 */
export type DoorsVariant = 'grid' | 'slides';
const VARIANT_KEY = 'atlas-home-variant';
const ROTATE_MS = 7000;

function useDoorsVariant(): DoorsVariant {
  const [v, setV] = useState<DoorsVariant>('grid');
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('home');
    if (q === 'grid' || q === 'slides') {
      window.localStorage.setItem(VARIANT_KEY, q);
      setV(q);
      return;
    }
    const saved = window.localStorage.getItem(VARIANT_KEY);
    if (saved === 'grid' || saved === 'slides') setV(saved);
  }, []);
  return v;
}

export function DoorsHome({ onOpen, onBrowse }: { onOpen: (door: DoorId) => void; onBrowse: () => void }) {
  const variant = useDoorsVariant();
  useEffect(() => { track('home_doors_view', { variant }); }, [variant]);

  const open = (id: DoorId, where: string) => {
    track('cta_click', { entry_source: `home_door_${id}`, variant, where });
    onOpen(id);
  };

  return (
    <section aria-labelledby="home-headline" className="flex min-h-[calc(100svh-4.5rem)] flex-col justify-center py-10">
      <div className="mx-auto w-full max-w-[1120px]">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">
          {formatCount(SITE_COUNTS.lawsInForce)} circular-economy laws in force · {SITE_COUNTS.regions} regions
        </p>
        {variant === 'grid' ? <Grid open={open} /> : <Slides open={open} />}
        <p className="mt-8 text-sm text-ink-muted">
          Not sure yet?{' '}
          <button
            type="button"
            onClick={() => { track('cta_click', { entry_source: 'home_doors_browse', variant }); onBrowse(); }}
            className="text-action hover:underline"
          >
            Browse every law
          </button>
        </p>
      </div>
    </section>
  );
}

function Grid({ open }: { open: (id: DoorId, where: string) => void }) {
  return (
    <>
      <h1 id="home-headline" className="mt-3 font-serif text-[32px] font-semibold leading-[1.1] tracking-[-0.01em] text-ink sm:text-[40px]">
        {DOOR_HOOK}
      </h1>
      <div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-rule bg-rule md:grid-cols-3">
        {DOOR_IDS.map(id => {
          const d = DOORS[id];
          return (
            <button
              key={id}
              type="button"
              onClick={() => open(id, 'grid')}
              className="group flex flex-col items-start gap-3 bg-raised p-6 text-left transition-colors duration-[160ms] hover:bg-action-tint focus-visible:bg-action-tint"
            >
              {/* Two lines reserved at md+ so the three headlines start level. */}
              <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle md:min-h-[2.5rem]">For {d.audience.toLowerCase()}</span>
              <span className="font-serif text-2xl leading-snug text-ink">{d.headline}</span>
              <span className="text-[15px] leading-snug text-ink-muted">{d.subhead}</span>
              <span className="mt-auto pt-2 text-sm font-semibold text-action">
                Choose your product <span aria-hidden>→</span>
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

function Slides({ open }: { open: (id: DoorId, where: string) => void }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const reduced = useRef(false);
  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced.current) setPaused(true);
  }, []);

  const go = useCallback((n: number, how: string) => {
    setI((n + DOOR_IDS.length) % DOOR_IDS.length);
    if (how !== 'auto') track('home_doors_slide', { to: DOOR_IDS[(n + DOOR_IDS.length) % DOOR_IDS.length], how });
  }, []);

  // Auto-advance, held while the reader hovers or focuses the slide, or after they pause it (WCAG 2.2.2).
  useEffect(() => {
    if (paused || hovering) return;
    const t = setTimeout(() => go(i + 1, 'auto'), ROTATE_MS);
    return () => clearTimeout(t);
  }, [i, paused, hovering, go]);

  const d = DOORS[DOOR_IDS[i]];
  return (
    <div
      className="mt-6"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      <div role="tablist" aria-label="Who it's for" className="flex flex-wrap gap-x-6 gap-y-2 border-b border-rule">
        {DOOR_IDS.map((id, n) => (
          <button
            key={id}
            role="tab"
            aria-selected={n === i}
            aria-controls="door-slide"
            onClick={() => go(n, 'tab')}
            className={`-mb-px border-b-2 py-2 text-sm transition-colors ${
              n === i ? 'border-action text-ink font-semibold' : 'border-transparent text-ink-muted hover:text-ink'
            }`}
          >
            {DOORS[id].short}
          </button>
        ))}
        <button
          type="button"
          onClick={() => { setPaused(p => !p); track('home_doors_slide', { how: paused ? 'play' : 'pause' }); }}
          className="ml-auto py-2 text-xs text-ink-subtle hover:text-ink"
          aria-label={paused ? 'Play the slides' : 'Pause the slides'}
        >
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>

      <div id="door-slide" role="tabpanel" aria-live={paused ? 'polite' : 'off'} className="min-h-[300px] py-8">
        <h1 id="home-headline" key={d.id} className="region-title-in max-w-[22ch] font-serif text-[36px] font-semibold leading-[1.1] tracking-[-0.01em] text-ink sm:text-[48px]">
          {d.headline}
        </h1>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-muted">{d.subhead}</p>
        <p className="mt-6 text-sm text-ink">{DOOR_HOOK}</p>
        <button
          type="button"
          onClick={() => open(d.id, 'slides')}
          className="mt-3 min-h-[44px] rounded-md bg-action px-5 text-sm font-semibold text-on-action hover:bg-action-hover"
        >
          Choose your product →
        </button>
      </div>
    </div>
  );
}

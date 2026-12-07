'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { DOORS, DOOR_HOOK, DOOR_IDS, type DoorId } from '@/lib/doors';
import { SITE_COUNTS } from '@/lib/siteCounts';
import { formatCount } from '@/lib/format';
import { track } from '@/lib/analytics';
import { isEmptyScope } from '@/lib/scope';
import { useScope } from '@/components/scope/ScopeContext';
import { ChevronRightIcon } from '@/components/ui/icons';

/**
 * The home page's first screen in the doors layout (lib/doors): three doors, one per reader, each
 * opening the same hook (set your scope: what you make, where you sell) and landing on that reader's
 * dashboard.
 *
 * Two variants were compared on the dev site; the founder picked the rotating slides (2026-12-07), so
 * they are the default. The all-visible grid stays reachable with ?home=grid, for that visit only.
 */
export type DoorsVariant = 'grid' | 'slides';
const ROTATE_MS = 7000;

function useDoorsVariant(): DoorsVariant {
  const [v, setV] = useState<DoorsVariant>('slides');
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('home') === 'grid') setV('grid');
  }, []);
  return v;
}

export function DoorsHome({ onOpen, onBrowse }: { onOpen: (door: DoorId) => void; onBrowse: () => void }) {
  const variant = useDoorsVariant();
  const { ready, scope } = useScope();
  const returning = ready && !isEmptyScope(scope);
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
          {returning && (
            <>
              <Link href="/dashboard" className="font-semibold text-action hover:underline">
                Go to your dashboard →
              </Link>
              <span className="mx-2 text-rule" aria-hidden>|</span>
            </>
          )}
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
                Set your scope <span aria-hidden>→</span>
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
  // Rotation runs until the reader takes over: any tab or arrow press stops it for good (WCAG 2.2.2:
  // the reader can stop the movement), and hovering or focusing the slide holds it. Reduced motion
  // never starts it.
  const [auto, setAuto] = useState(false);
  const [held, setHeld] = useState(false);
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    setAuto(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const n = DOOR_IDS.length;
  const go = (to: number, how: 'tab' | 'prev' | 'next') => {
    const k = (to + n) % n;
    setI(k);
    setAuto(false);
    track('home_doors_slide', { to: DOOR_IDS[k], how });
  };

  const d = DOORS[DOOR_IDS[i]];
  const arrow = 'flex h-9 w-9 items-center justify-center rounded-full border border-rule text-ink-muted transition-colors hover:border-ink-subtle hover:text-ink';
  return (
    <div
      className="mt-6"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="flex items-end gap-4 border-b border-rule">
        <div role="tablist" aria-label="Who it's for" className="flex flex-wrap gap-x-6 gap-y-2">
          {DOOR_IDS.map((id, k) => (
            <button
              key={id}
              role="tab"
              aria-selected={k === i}
              aria-controls="door-slide"
              onClick={() => go(k, 'tab')}
              className={`relative -mb-px border-b-2 py-2 text-sm transition-colors ${
                k !== i
                  ? 'border-transparent text-ink-muted hover:text-ink'
                  : `font-semibold text-ink ${auto ? 'border-transparent' : 'border-action'}`
              }`}
            >
              {DOORS[id].short}
              {/* While rotating, the active tab's underline fills over the slide's time; the slide
                  advances when it is full. Paused while held, so the line and the timing agree. */}
              {k === i && auto && (
                <span
                  key={i}
                  aria-hidden
                  onAnimationEnd={() => setI(x => (x + 1) % n)}
                  className="absolute inset-x-0 -bottom-[2px] h-[2px] origin-left bg-action"
                  style={{
                    animation: `door-progress ${ROTATE_MS}ms linear forwards`,
                    animationPlayState: held ? 'paused' : 'running',
                  }}
                />
              )}
            </button>
          ))}
        </div>
        <div className="ml-auto flex shrink-0 gap-2 pb-1.5">
          <button type="button" onClick={() => go(i - 1, 'prev')} className={arrow} aria-label="Previous">
            <ChevronRightIcon className="rotate-180 text-base" />
          </button>
          <button type="button" onClick={() => go(i + 1, 'next')} className={arrow} aria-label="Next">
            <ChevronRightIcon className="text-base" />
          </button>
        </div>
      </div>

      <div id="door-slide" role="tabpanel" aria-live={auto ? 'off' : 'polite'} className="min-h-[300px] py-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">For {d.audience.toLowerCase()}</p>
        <h1 id="home-headline" key={d.id} className="region-title-in mt-3 max-w-[22ch] font-serif text-[36px] font-semibold leading-[1.1] tracking-[-0.01em] text-ink sm:text-[48px]">
          {d.headline}
        </h1>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-muted">{d.subhead}</p>
        <p className="mt-6 text-sm text-ink">{DOOR_HOOK}</p>
        <button
          type="button"
          onClick={() => open(d.id, 'slides')}
          className="mt-3 min-h-[44px] rounded-md bg-action px-5 text-sm font-semibold text-on-action hover:bg-action-hover"
        >
          Set your scope →
        </button>
      </div>
    </div>
  );
}

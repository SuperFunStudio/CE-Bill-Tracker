'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { DOORS, DOOR_HOOK, DOOR_IDS, type DoorId } from '@/lib/doors';
import { SITE_COUNTS } from '@/lib/siteCounts';
import { formatCount } from '@/lib/format';
import { track } from '@/lib/analytics';
import { isEmptyScope } from '@/lib/scope';
import { useScope } from '@/components/scope/ScopeContext';
import { PauseIcon, PlayIcon } from '@/components/ui/icons';

/**
 * The home page's first screen in the doors layout (lib/doors): three doors, one per reader, each
 * opening the same hook (set your scope: what you make, where you sell) and landing on that reader's
 * dashboard.
 *
 * Two variants were compared on the dev site; the founder picked the rotating slides (2026-12-07), so
 * they are the default. The all-visible grid stays reachable with ?home=grid, for that visit only.
 */
export type DoorsVariant = 'grid' | 'slides';
// Long enough to read the headline and the line under it (founder, 2026-12-08: 7s was too quick).
const ROTATE_MS = 12000;

const DOOR_IMAGES: Record<DoorId, string> = {
  ops: '/images/doors/ops.webp',
  policy: '/images/doors/policy.webp',
  design: '/images/doors/design.webp',
};
// Per image, because the captures differ in contrast: the butterfly is dark ink on white and reads at a
// whisper; the fee calculator and the principle list are pale UI and need more to show at all.
const DOOR_IMAGE_OPACITY: Record<DoorId, string> = {
  ops: 'opacity-[0.22] sm:opacity-[0.42]',
  policy: 'opacity-[0.10] sm:opacity-[0.16]',
  design: 'opacity-[0.16] sm:opacity-[0.30]',
};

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
  // No tabs or arrows (founder, 2026-12-08): each slide names its reader in its own line, and the one
  // button sets the scope for that reader. The slides loop; a small pause button in the corner stops
  // them (WCAG 2.2.2), hovering or focusing holds a slide, and reduced motion never starts them (the
  // button then reads Play, for a reader who wants them anyway).
  const [auto, setAuto] = useState(false);
  const [held, setHeld] = useState(false);
  const [mounted, setMounted] = useState(false);
  const steps = useRef(0);
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    setMounted(true);
    setAuto(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const n = DOOR_IDS.length;
  const advance = () => {
    steps.current += 1;
    setI(x => (x + 1) % n);
  };
  const toggle = () => {
    setAuto(a => !a);
    track('home_doors_slide', { how: auto ? 'pause' : 'play', at: DOOR_IDS[i] });
  };

  const d = DOORS[DOOR_IDS[i]];
  return (
    <div
      className="relative mt-6"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      {/* Each reader's slide carries a faint crop of the page that serves them: the fee calculator,
          the butterfly, the design principles. Captured from the live pages (public/images/doors),
          faded toward the text; in dark mode inverted with the hue turned back, so it reads as the
          dark UI rather than a light patch. Decorative, so hidden from assistive tech. */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-[-6%] w-full sm:w-[64%]">
        {DOOR_IDS.map(id => (
          <img
            key={id}
            src={DOOR_IMAGES[id]}
            alt=""
            loading={id === DOOR_IDS[0] ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover object-left-top transition-opacity duration-1000 dark:invert dark:hue-rotate-180 ${
              id === d.id ? DOOR_IMAGE_OPACITY[id] : 'opacity-0'
            }`}
            style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 35%, black 80%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 35%, black 80%, transparent 100%)' }}
          />
        ))}
      </div>

      {/* The slide clock, full width: it fills over the slide's time and the slide advances when it's
          full; paused while held, so the line and the timing agree. The pause button sits at its end. */}
      <div className="relative z-10 flex items-center gap-3">
        <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-rule">
          {auto && (
            <span
              key={`clock-${steps.current}`}
              aria-hidden
              onAnimationEnd={advance}
              className="absolute inset-0 origin-left bg-action"
              style={{
                animation: `door-progress ${ROTATE_MS}ms linear forwards`,
                animationPlayState: held ? 'paused' : 'running',
              }}
            />
          )}
        </div>
        {mounted && (
          <button
            type="button"
            onClick={toggle}
            aria-label={auto ? 'Pause slides' : 'Play slides'}
            title={auto ? 'Pause' : 'Play'}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-subtle transition-colors hover:bg-surface hover:text-ink"
          >
            {auto ? <PauseIcon className="text-sm" /> : <PlayIcon className="text-sm" />}
          </button>
        )}
      </div>

      <div aria-live={auto ? 'off' : 'polite'} className="relative z-10 min-h-[300px] py-8">
        <h1 id="home-headline" key={d.id} className="region-title-in !block max-w-[22ch] font-serif text-[36px] font-semibold leading-[1.1] tracking-[-0.01em] text-ink sm:text-[48px]">
          {d.headline}
        </h1>
        <p key={`${d.id}-pitch`} className="region-title-in !block mt-4 max-w-[60ch] text-base leading-relaxed text-ink-muted">
          Atlas Circular tracks{' '}
          <span className="font-semibold tabular-nums text-action">{formatCount(SITE_COUNTS.relevant)}</span>{' '}
          circular-economy measures in {SITE_COUNTS.regions} regions. {d.pitch}
        </p>
        <button
          type="button"
          onClick={() => open(d.id, 'slides')}
          className="mt-6 min-h-[44px] rounded-md bg-action px-5 text-sm font-semibold text-on-action hover:bg-action-hover"
        >
          Set your scope →
        </button>
      </div>
    </div>
  );
}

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
// How each crop fills the 16:10 screen (wide, like a tablet held landscape, and close to the
// butterfly's own shape so it fills the screen and reads at a useful size): the fee calculator and the
// principle list from their top-left corner, the butterfly centered.
const DOOR_IMAGE_FIT: Record<DoorId, string> = {
  ops: 'object-cover object-left-top',
  policy: 'object-cover object-center',
  design: 'object-cover object-left-top',
};
// The tablet opens the page it shows (founder, 2026-12-08).
const DOOR_TARGET: Record<DoorId, { href: string; label: string }> = {
  ops: { href: '/producer-check', label: 'Am I the obligated producer?' },
  policy: { href: '/insights/?tab=butterfly', label: 'Compare countries in Insights' },
  design: { href: '/design-guide', label: 'Open the Design Guide' },
};
// A swipe has to travel this far, and mostly sideways, before it changes the slide; anything less is
// a tap or a scroll.
const SWIPE_PX = 48;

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

  // The two ways in, side by side (founder, 2026-12-08): set a scope, or browse without one. They
  // replace the "Not sure yet?" line under the slide, which cost the first screen a row.
  const actions = (id: DoorId | null, where: string) => (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => open(id ?? DOOR_IDS[0], where)}
        className="min-h-[44px] rounded-md bg-action px-5 text-sm font-semibold text-on-action hover:bg-action-hover"
      >
        Check your products →
      </button>
      <button
        type="button"
        onClick={() => { track('cta_click', { entry_source: 'home_doors_browse', variant }); onBrowse(); }}
        className="min-h-[44px] rounded-md border border-rule bg-raised px-5 text-sm font-semibold text-ink hover:border-ink-subtle"
      >
        Browse all laws and bills
      </button>
      {returning && (
        <Link href="/dashboard" className="px-1 text-sm font-semibold text-action hover:underline">
          Go to your dashboard →
        </Link>
      )}
    </div>
  );

  // Top-aligned (founder, 2026-12-08): the headline sits just under the nav, and the first screen's
  // spare height goes to the tablet; the slide clock closes the section, above Explore. The section
  // takes its own height rather than the whole screen, so the top of Explore shows below it, a cue
  // that the page goes on.
  return (
    <section aria-labelledby="home-headline" className="flex flex-col pb-6 pt-8 sm:pt-12">
      <div className="flex w-full flex-1 flex-col">
        {variant === 'grid' ? (
          <>
            <Grid open={open} />
            <div className="mt-8">{actions(null, 'grid')}</div>
            <CountsLine />
          </>
        ) : (
          <Slides actions={id => actions(id, 'slides')} />
        )}
      </div>
    </section>
  );
}

/** The one counts line every slide shares, under the hero. Each figure is the live (or build-baked)
 *  count, labelled with what it counts and linked to its definition on Methodology. */
function CountsLine() {
  return (
    <p className="mt-5 text-sm text-ink-muted">
      <Link href="/methodology/#counts" className="hover:text-ink">
        <span className="font-semibold tabular-nums text-ink">{formatCount(SITE_COUNTS.relevant)}</span> laws and bills across{' '}
        <span className="font-semibold tabular-nums text-ink">{formatCount(SITE_COUNTS.regions)}</span> regions,{' '}
        <span className="font-semibold tabular-nums text-ink">{formatCount(SITE_COUNTS.lawsInForce)}</span> in force.
      </Link>
    </p>
  );
}

function Grid({ open }: { open: (id: DoorId, where: string) => void }) {
  return (
    <>
      <h1 id="home-headline" className="mt-3 font-serif text-[2rem] font-medium leading-[1.1] tracking-[-0.01em] text-ink sm:text-[2.5rem]">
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
              <span className="text-[0.9375rem] leading-snug text-ink-muted">{d.subhead}</span>
              <span className="mt-auto pt-2 text-sm font-semibold text-action">
                Check your products <span aria-hidden>→</span>
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

function Slides({ actions }: { actions: (id: DoorId) => React.ReactNode }) {
  const [i, setI] = useState(0);
  // Which way the last change went, so the new slide comes in from the side it was swiped from.
  const [dir, setDir] = useState<1 | -1>(1);
  const touch = useRef<{ x: number; y: number } | null>(null);
  // No tabs or arrows (founder, 2026-12-08): each slide names its reader in its own line, and the one
  // button sets the scope for that reader. The slides loop; the pause button at the end of the clock
  // stops them (WCAG 2.2.2), hovering or focusing holds a slide, and reduced motion never starts them
  // (the button then reads Play, for a reader who wants them anyway).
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
  // Every change restarts the clock (its key is the step count), so a swiped-to slide gets its full time.
  const go = (delta: 1 | -1) => {
    steps.current += 1;
    setDir(delta);
    setI(x => (x + delta + n) % n);
  };
  const advance = () => go(1);
  const step = (delta: 1 | -1, how: 'swipe' | 'key') => {
    go(delta);
    track('home_doors_slide', { how, to: DOOR_IDS[(i + delta + n) % n] });
  };
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touch.current = t ? { x: t.clientX, y: t.clientY } : null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    const t = e.changedTouches[0];
    if (!start || !t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    step(dx < 0 ? 1 : -1, 'swipe');
  };
  // Arrow keys do the same for a keyboard reader once focus is inside the slides.
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') step(1, 'key');
    else if (e.key === 'ArrowLeft') step(-1, 'key');
  };
  const toggle = () => {
    setAuto(a => !a);
    track('home_doors_slide', { how: auto ? 'pause' : 'play', at: DOOR_IDS[i] });
  };

  const d = DOORS[DOOR_IDS[i]];
  return (
    <div
      className="flex flex-1 flex-col"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onKeyDown={onKeyDown}
    >
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
        <div aria-live={auto ? 'off' : 'polite'}>
          {/* The new slide's words slide in from the side it came from; the key replays it. */}
          <div key={`${d.id}-${steps.current}`} className="door-slide-in" style={{ '--door-from': `${dir * 28}px` } as React.CSSProperties}>
            <h1 id="home-headline" className="max-w-[22ch] font-serif text-[2.25rem] font-medium leading-[1.1] tracking-[-0.01em] text-ink sm:text-[3rem]">
              {d.headline}
            </h1>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-muted">{d.pitch}</p>
          </div>
          <div className="mt-6">{actions(d.id)}</div>
          <CountsLine />
        </div>
        <Tablet active={d.id} />
      </div>

      <div className="mt-auto pt-12">
        {/* The slide clock, full width, closing the section: it fills over the slide's time and the
            slide advances when it's full; paused while held, so the line and the timing agree. */}
        <div className="flex items-center gap-3">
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
      </div>
    </div>
  );
}

/**
 * The page that serves each reader, on a tablet: the fee calculator, the butterfly, the design
 * principles (crops of the live pages, public/images/doors). Shown whole rather than as a faded
 * backdrop, so it reads as a tool you'll get, and it opens that page. The screen stays light in dark
 * mode, as a device would; the bezel suits both themes. A gentle tilt on wide screens, flat on a phone.
 * Slides change with a crossfade and a slight settle (the incoming crop eases down from 104%).
 */
function Tablet({ active }: { active: DoorId }) {
  const target = DOOR_TARGET[active];
  return (
    <Link
      href={target.href}
      aria-label={target.label}
      onClick={() => track('cta_click', { entry_source: `home_tablet_${active}` })}
      className="group mx-auto block w-full max-w-[600px] rounded-[28px] [perspective:1800px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action"
    >
      <div className="rounded-[28px] bg-[#16181d] p-[10px] shadow-[0_30px_60px_-20px_rgba(15,23,42,0.45)] ring-1 ring-black/10 transition-[transform,box-shadow] duration-700 group-hover:shadow-[0_36px_70px_-20px_rgba(15,23,42,0.55)] lg:[transform:rotateY(-10deg)_rotateX(3deg)] lg:group-hover:[transform:rotateY(-6deg)_rotateX(2deg)] dark:ring-white/10">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-white">
          {DOOR_IDS.map(id => (
            <img
              key={id}
              src={DOOR_IMAGES[id]}
              alt=""
              loading={id === DOOR_IDS[0] ? 'eager' : 'lazy'}
              className={`absolute inset-0 h-full w-full transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${DOOR_IMAGE_FIT[id]} ${
                id === active ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
              }`}
            />
          ))}
          {/* Where the tap goes: on hover with a mouse, always on a touch screen (no hover there). */}
          <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-[#16181d]/85 px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100">
            {target.label} →
          </span>
        </div>
      </div>
    </Link>
  );
}

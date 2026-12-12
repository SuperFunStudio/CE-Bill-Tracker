'use client';
import { Fragment, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { track } from '@/lib/analytics';
import { isEmptyScope } from '@/lib/scope';
import { useScope } from '@/components/scope/ScopeContext';
import { PauseIcon, PlayIcon } from '@/components/ui/icons';

/**
 * The landing's first screen in the doors layout: one fixed headline and line (review, 2026-12-09:
 * the three rotating headline pairs made the page's promise change under the reader), the two ways
 * in, and a tablet that cycles the three things the site shows for your products: fees, deadlines,
 * design levers. Only the tablet moves; it has its own pause control (WCAG 2.2.2), holds while
 * hovered or focused, and never starts under reduced motion.
 */
export const HERO_HEADLINE = 'See what EPR means for your products, today and as the rules change.';
export const HERO_LINE =
  'Pick your products and markets for fees, deadlines and the design changes that lower them, each linked to the law behind it.';

// Long enough to take in a screen; the words beside it no longer change.
const ROTATE_MS = 7000;
// A swipe has to travel this far, and mostly sideways, before it changes the screen.
const SWIPE_PX = 48;

type ScreenId = 'fees' | 'deadlines' | 'design';
interface Screen {
  id: ScreenId;
  label: string;
  img: string;
  /** Where the tap goes, and what the link says. */
  href: string;
  cta: string;
}
// Crops of the live pages (public/images/doors), each opening the page it shows.
const SCREENS: Screen[] = [
  { id: 'fees', label: 'Fees', img: '/images/doors/fees.webp', href: '/producer-check', cta: 'Am I the obligated producer?' },
  { id: 'deadlines', label: 'Deadlines', img: '/images/doors/deadlines.webp', href: '/compliance', cta: 'See the deadlines' },
  { id: 'design', label: 'Design levers', img: '/images/doors/design.webp', href: '/design-guide', cta: 'Open the Design Guide' },
];

export function DoorsHome({ onCheck, onBrowse }: { onCheck: () => void; onBrowse: () => void }) {
  const { ready, scope } = useScope();
  const returning = ready && !isEmptyScope(scope);
  useEffect(() => { track('home_doors_view', { variant: 'hero' }); }, []);

  // Top-aligned: the headline sits just under the nav; the tablet takes the first screen's spare height.
  return (
    <section aria-labelledby="home-headline" className="pb-10 pt-8 sm:pt-12">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
        <div>
          {/* EPR in Regular against the ExtraLight small caps, so the subject stands out (founder,
              2026-12-12). Sized so the balanced wrap never leaves one word on a line. */}
          <h1 id="home-headline" className="max-w-[26ch] atlas-title text-[2rem] leading-[1.12] text-ink sm:text-[2.625rem]">
            {HERO_HEADLINE.split('EPR').map((part, i) => (
              <Fragment key={i}>
                {i > 0 && <span className="font-normal">EPR</span>}
                {part}
              </Fragment>
            ))}
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-muted">{HERO_LINE}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => { track('cta_click', { entry_source: 'home_hero_check' }); onCheck(); }}
              className="min-h-[44px] rounded-md bg-action px-5 text-sm font-semibold text-on-action hover:bg-action-hover"
            >
              Check your products →
            </button>
            <button
              type="button"
              onClick={() => { track('cta_click', { entry_source: 'home_doors_browse' }); onBrowse(); }}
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
        </div>
        <Tablet />
      </div>
    </section>
  );
}

/**
 * The tablet: one screen at a time, crossfading, with the screen names under it as tabs (a filling
 * line under the current one shows the clock) and a pause button. The screen stays light in dark mode,
 * as a device would. A slight tilt on wide screens.
 *
 * On a phone (below 640px) the whole page crop was unreadable, so the screen shows the crop's top-left
 * corner enlarged, and the link sits under the tablet instead of floating over the screen.
 */
function Tablet() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(false);
  const [held, setHeld] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [round, setRound] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    setMounted(true);
    setAuto(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const n = SCREENS.length;
  // Every change restarts the clock (keyed by `round`), so a picked screen gets its full time.
  const show = (to: number) => { setI(((to % n) + n) % n); setRound(r => r + 1); };
  const pick = (to: number, how: string) => {
    show(to);
    track('home_tablet_screen', { how, to: SCREENS[((to % n) + n) % n].id });
  };
  const toggle = () => {
    track('home_tablet_screen', { how: auto ? 'pause' : 'play', at: SCREENS[i].id });
    setAuto(a => !a);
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
    pick(i + (dx < 0 ? 1 : -1), 'swipe');
  };

  const s = SCREENS[i];
  return (
    <div
      className="mx-auto w-full max-w-[600px]"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onKeyDown={e => {
        if (e.key === 'ArrowRight') pick(i + 1, 'key');
        else if (e.key === 'ArrowLeft') pick(i - 1, 'key');
      }}
    >
      <Link
        href={s.href}
        aria-label={s.cta}
        onClick={() => track('cta_click', { entry_source: `home_tablet_${s.id}` })}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="group block rounded-[24px] [perspective:1800px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action sm:rounded-[28px]"
      >
        <div className="rounded-[24px] bg-[#16181d] p-[8px] shadow-[0_30px_60px_-20px_rgba(15,23,42,0.45)] ring-1 ring-black/10 transition-[transform,box-shadow] duration-700 group-hover:shadow-[0_36px_70px_-20px_rgba(15,23,42,0.55)] sm:rounded-[28px] sm:p-[10px] lg:[transform:rotateY(-10deg)_rotateX(3deg)] lg:group-hover:[transform:rotateY(-6deg)_rotateX(2deg)] dark:ring-white/10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-white sm:aspect-[16/10] sm:rounded-[18px]">
            {SCREENS.map((x, k) => (
              <img
                key={x.id}
                src={x.img}
                alt=""
                loading={k === 0 ? 'eager' : 'lazy'}
                className={`absolute left-0 top-0 h-auto w-[210%] max-w-none origin-top-left transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none sm:h-full sm:w-full sm:object-cover sm:object-left-top ${
                  k === i ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
                }`}
              />
            ))}
            {/* Where the tap goes, over the screen from 640px up: on hover with a mouse, always on touch. */}
            <span className="pointer-events-none absolute bottom-3 right-3 hidden rounded-full bg-[#16181d]/85 px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:inline [@media(hover:none)]:opacity-100">
              {s.cta} →
            </span>
          </div>
        </div>
      </Link>

      {/* Phones: the link under the tablet, clear of the screen. */}
      <Link href={s.href} className="mt-3 inline-block text-sm font-semibold text-action hover:underline sm:hidden">
        {s.cta} →
      </Link>

      {/* The screens by name, as tabs. A line fills under the current one over its time; a press picks
          a screen and restarts its clock. */}
      <div className="mt-4 flex items-center gap-2 sm:mt-5">
        <div role="tablist" aria-label="Screens" className="flex flex-1 gap-1">
          {SCREENS.map((x, k) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={k === i}
              onClick={() => pick(k, 'tab')}
              className={`relative flex-1 pb-2 pt-1 text-left text-xs font-medium transition-colors sm:text-sm ${k === i ? 'text-ink' : 'text-ink-subtle hover:text-ink'}`}
            >
              {x.label}
              <span className="absolute inset-x-0 bottom-0 h-[2px] overflow-hidden rounded-full bg-rule">
                {k === i && (
                  auto ? (
                    <span
                      key={`clock-${round}`}
                      aria-hidden
                      onAnimationEnd={() => show(i + 1)}
                      className="absolute inset-0 origin-left bg-action"
                      style={{ animation: `door-progress ${ROTATE_MS}ms linear forwards`, animationPlayState: held ? 'paused' : 'running' }}
                    />
                  ) : (
                    <span aria-hidden className="absolute inset-0 bg-action" />
                  )
                )}
              </span>
            </button>
          ))}
        </div>
        {mounted && (
          <button
            type="button"
            onClick={toggle}
            aria-label={auto ? 'Pause the screens' : 'Play the screens'}
            title={auto ? 'Pause' : 'Play'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink-subtle transition-colors hover:bg-surface hover:text-ink"
          >
            {auto ? <PauseIcon className="text-sm" /> : <PlayIcon className="text-sm" />}
          </button>
        )}
      </div>
    </div>
  );
}

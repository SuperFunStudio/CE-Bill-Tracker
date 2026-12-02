'use client';
import Link from 'next/link';
import { track } from '@/lib/analytics';

/**
 * The homepage's first screen (DESIGN.md §6.2, §8.1): one headline, one subline, the three-door
 * chooser and one primary button — nothing else above the fold, and nothing loads over it. The atlas
 * (Explore) starts below, at #atlas.
 *
 * Doors, in order:
 *  1. Estimate fees by SKU → the Exposure Snapshot inquiry (the SKU fee estimate is delivered as a
 *     Snapshot for now; founder decision 2026-12-01).
 *  2. Check if you're a producer → the free Producer Check.
 *  3. Explore the atlas → the Explore view below.
 */
export function HomeDoors({ onEstimate }: { onEstimate: () => void }) {
  const row =
    'group flex w-full min-h-[44px] items-center justify-between gap-4 px-3 py-4 text-left no-underline ' +
    'transition-colors duration-[160ms] hover:bg-action-tint focus-visible:bg-action-tint';
  const label = 'block font-sans text-[17px] font-semibold leading-snug text-ink';
  const desc = 'mt-0.5 block text-[15px] leading-snug text-ink-muted';
  const arrow = <span aria-hidden className="shrink-0 text-xl text-action">→</span>;

  return (
    <section
      aria-labelledby="home-headline"
      className="flex min-h-[calc(100svh-4.5rem)] flex-col justify-center py-10"
    >
      <div className="mx-auto w-full max-w-[680px]">
        <h1
          id="home-headline"
          className="font-serif text-[36px] font-semibold leading-[1.1] tracking-[-0.01em] text-ink sm:text-[48px]"
        >
          See which EPR rules affect your products.
        </h1>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-muted">
          Packaging and product rules in every region we track: who pays, how much and by when.
          Each measure links to its source.
        </p>

        <nav aria-label="Where to start" className="mt-8 divide-y divide-rule border-y border-rule">
          <button
            type="button"
            className={row}
            onClick={() => { track('cta_click', { entry_source: 'home_door_sku' }); onEstimate(); }}
          >
            <span>
              <span className={label}>Estimate fees by SKU</span>
              <span className={desc}>For producers who know their materials</span>
            </span>
            {arrow}
          </button>
          <Link
            href="/producer-check"
            className={row}
            onClick={() => track('cta_click', { entry_source: 'home_door_producer_check' })}
          >
            <span>
              <span className={label}>Check if you&apos;re a producer</span>
              <span className={desc}>For producers who aren&apos;t sure yet</span>
            </span>
            {arrow}
          </Link>
          <a
            href="#atlas"
            className={row}
            onClick={() => track('cta_click', { entry_source: 'home_door_explore' })}
          >
            <span>
              <span className={label}>Explore the atlas</span>
              <span className={desc}>Rules, fees and deadlines across every region</span>
            </span>
            {arrow}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => { track('cta_click', { entry_source: 'home_primary_snapshot' }); onEstimate(); }}
          className="mt-8 inline-flex min-h-[44px] items-center rounded-md bg-action px-[18px] py-3 font-sans text-[15px] font-semibold text-on-action transition-colors duration-[160ms] hover:bg-action-hover active:bg-action-press"
        >
          Get an Exposure Snapshot
        </button>
      </div>
    </section>
  );
}

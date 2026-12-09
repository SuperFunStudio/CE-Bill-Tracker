'use client';
import { useQuery } from '@tanstack/react-query';
import { track } from '@/lib/analytics';
import { FEE_MARKETS_FALLBACK, fetchChargeCoverage } from '@/lib/producerCharges';

/**
 * The homepage's first screen (DESIGN.md §6.2, §8.1): one headline, one subline, two doors and one
 * primary button — nothing else above the fold. The atlas (Explore) starts below, at #atlas.
 *
 * Doors:
 *  1. Check if you're a producer → the Producer Check modal (questions one at a time, ends on who
 *     owes in each market and how their fees add up, then saves as the reader's scope and lands on
 *     Explore). N is the markets with a current, priced fee line (GET /compliance/producer-charges/coverage).
 *  2. Explore the atlas → the Explore view below.
 *
 * The primary button is the Exposure Estimate, which is also where SKU fee estimates live: Atlas has
 * no public fee calculator (2026-12-02: cited rate tables exist for packaging only, in a handful of
 * markets), so "estimate fees by SKU" is an Exposure Estimate deliverable, said as such, not a separate door
 * that implied a calculator and opened the same form.
 */
export function HomeDoors({ onCheck, onSnapshot }: { onCheck: () => void; onSnapshot: () => void }) {
  const { data: coverage } = useQuery({
    queryKey: ['charge-coverage'],
    queryFn: fetchChargeCoverage,
    staleTime: 60 * 60 * 1000,
  });
  const feeMarkets = coverage?.markets || FEE_MARKETS_FALLBACK;
  const row =
    'group flex w-full min-h-[44px] items-center justify-between gap-4 px-3 py-4 text-left no-underline ' +
    'transition-colors duration-[160ms] hover:bg-action-tint focus-visible:bg-action-tint';
  const label = 'block font-sans text-[1.0625rem] font-semibold leading-snug text-ink';
  const desc = 'mt-0.5 block text-[0.9375rem] leading-snug text-ink-muted';
  const arrow = <span aria-hidden className="shrink-0 text-xl text-action">→</span>;

  return (
    <section
      aria-labelledby="home-headline"
      className="flex min-h-[calc(100svh-4.5rem)] flex-col justify-center py-10"
    >
      <div className="mx-auto w-full max-w-[680px]">
        <h1
          id="home-headline"
          className="font-serif text-[2.25rem] font-medium leading-[1.1] tracking-[-0.01em] text-ink sm:text-[3rem]"
        >
          See the EPR fees and deadlines for your products.
        </h1>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-muted">
          Packaging and product rules in every region we track: who pays, how much and by when.
          Each measure links to its source.
        </p>

        <nav aria-label="Where to start" className="mt-8 divide-y divide-rule border-y border-rule">
          <button
            type="button"
            className={row}
            onClick={() => { track('cta_click', { entry_source: 'home_door_producer_check' }); onCheck(); }}
          >
            <span>
              <span className={label}>Check if you&apos;re a producer</span>
              <span className={desc}>Understand how your EPR fees add up in {feeMarkets} markets</span>
            </span>
            {arrow}
          </button>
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

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <button
            type="button"
            onClick={() => { track('cta_click', { entry_source: 'home_primary_snapshot' }); onSnapshot(); }}
            className="inline-flex min-h-[44px] shrink-0 items-center self-start rounded-md bg-action px-[18px] py-3 font-sans text-[0.9375rem] font-semibold text-on-action transition-colors duration-[160ms] hover:bg-action-hover active:bg-action-press"
          >
            Get an Exposure Estimate →
          </button>
          <p className="text-[0.9375rem] leading-snug text-ink-muted">
            Packaging fee estimates by SKU, from your product specs.
          </p>
        </div>
      </div>
    </section>
  );
}

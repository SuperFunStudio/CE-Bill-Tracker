'use client';

import Link from 'next/link';
import { useBills } from '@/hooks/useBills';
import { ButterflyExplorer } from './ButterflyExplorer';
import { formatCount } from '@/lib/format';

/**
 * The methodology page's opening figure: the whole tracked corpus on the circular-economy butterfly,
 * zoomable into the bills behind each step. It answers "what counts as a circular economy law?" by
 * showing where the law we track sits, and where it doesn't (hatched steps). Every bill, every status,
 * every region; the country view and the two-country comparison live on Insights.
 *
 * Reads the same snapshot-backed bill list as the page's headline counts, so the figure and the
 * numbers above it can't disagree.
 */
export function MethodologyButterfly() {
  const { data: bills } = useBills({ ce_relevant: true, limit: 5000, regions: 'all' });

  return (
    // Spans the page's full width (the measure only narrows paragraphs); the explorer caps the diagram
    // to the viewport's height, so on a desktop it is never taller than the screen. It used to break
    // out with negative margins, which ran it to the window's edge.
    <figure className="space-y-3 rounded-lg border border-rule bg-raised p-4 sm:p-5">
      <ButterflyExplorer bills={bills ?? null} haloColor="var(--bg-secondary)" />
      <figcaption className="text-xs text-ink-subtle leading-relaxed">
        {bills?.length ? `All ${formatCount(bills.length)} tracked laws and bills` : 'Every tracked law and bill'}, mapped to the{' '}
        <a href="https://www.ellenmacarthurfoundation.org/circular-economy-diagram" target="_blank" rel="noopener noreferrer"
          className="text-action hover:underline">Ellen MacArthur Foundation&apos;s butterfly diagram</a>: technical cycle on the
        right, biological cycle on the left. Each stage counts the measures placed there by instrument, materials or
        provisions. One measure can appear in several stages, so stage totals add up to more than the measure count.
        The number on each stage is its count; hatched means none found. Compare countries in{' '}
        <Link href="/insights/" className="text-action hover:underline">Insights</Link>.
      </figcaption>
    </figure>
  );
}

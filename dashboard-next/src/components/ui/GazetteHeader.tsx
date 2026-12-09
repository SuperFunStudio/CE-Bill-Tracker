import type { ReactNode } from 'react';

/**
 * The shared page header (DESIGN.md §2, §4.3): one h1 in Roboto Serif Medium (500), then a plain sentence
 * saying what the visitor is looking at. Left-aligned, sentence case, no rules or masthead styling —
 * the wordmark in the nav is the masthead. (The name is historical: this used to be the centered,
 * uppercase "gazette" title between newspaper rules.)
 */
export function GazetteHeader({ title, subtitle }: { title: ReactNode; subtitle?: string }) {
  return (
    <header className="space-y-2 pb-2 pt-1">
      <h1 className="font-serif text-[1.875rem] font-medium leading-[1.15] tracking-[-0.01em] text-ink sm:text-[2.25rem]">
        {title}
      </h1>
      {subtitle && <p className="max-w-[72ch] text-base leading-relaxed text-ink-muted">{subtitle}</p>}
    </header>
  );
}

'use client';
// The deep dive's section bar: pinned to the top of the page's scroll area while reading. One row of the
// page's sections, with the one in view highlighted; when that section has subsections (the regions), a
// second row to jump between them. Same look as the dashboard's tab bar. It must stay a direct child of
// the tall wrapper around the dive body: that wrapper is its sticky range.

import { useCallback, useEffect, useRef, useState } from 'react';
import { track } from '@/lib/analytics';

export type NavSection = { id: string; text: string; subs: { id: string; text: string }[] };

// Keep a chip in view when the bar scrolls sideways (phones).
function useKeepInView(list: React.RefObject<HTMLDivElement | null>, id: string | null) {
  useEffect(() => {
    const el = list.current;
    const chip = id ? el?.querySelector<HTMLElement>(`[data-target="${id}"]`) : null;
    if (!el || !chip) return;
    const l = chip.offsetLeft - el.offsetLeft;
    if (l < el.scrollLeft || l + chip.offsetWidth > el.scrollLeft + el.clientWidth) {
      el.scrollTo({ left: Math.max(0, l - 16), behavior: 'smooth' });
    }
  }, [list, id]);
}

export function DeepDiveSectionNav({ sections, slug, label = 'Sections of this deep dive' }: { sections: NavSection[]; slug: string; label?: string }) {
  const bar = useRef<HTMLElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const sub = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<string | null>(sections[0]?.id ?? null);
  const [currentSub, setCurrentSub] = useState<string | null>(null);

  // Scroll spy: the section whose heading last passed under the bar. The page scrolls inside <main>, not
  // the window, so listen in the capture phase on the document to hear any scroller.
  useEffect(() => {
    const ids = sections.flatMap(s => [s.id, ...s.subs.map(x => x.id)]);
    const parentOf = new Map(sections.flatMap(s => s.subs.map(x => [x.id, s.id] as const)));
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = (bar.current?.getBoundingClientRect().bottom ?? 0) + 40;
      let hit: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        // skip hidden headings (the dive is hidden until unlocked)
        if (el && el.getClientRects().length && el.getBoundingClientRect().top <= line) hit = id;
      }
      const h2 = hit ? (parentOf.get(hit) ?? hit) : sections[0]?.id ?? null;
      setCurrent(h2);
      setCurrentSub(hit && parentOf.has(hit) ? hit : null);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('resize', onScroll);
    // The bar appears (and changes height) when the dive is unlocked or the region row comes and goes.
    const seen = bar.current ? new ResizeObserver(onScroll) : null;
    if (bar.current) seen?.observe(bar.current);
    return () => {
      seen?.disconnect();
      document.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [sections]);

  useKeepInView(top, current);
  useKeepInView(sub, currentSub);

  // Scroll so the heading sits just under the bar. The bar's height changes (a region row appears under
  // a section with regions), so measure rather than rely on a fixed scroll margin.
  const go = useCallback((id: string, level: 2 | 3) => {
    const el = document.getElementById(id);
    if (!el) return;
    const rowH = (sub.current?.offsetHeight ?? 0);
    const target = sections.find(s => s.id === id);
    const willHaveSubs = level === 3 || Boolean(target?.subs.length);
    const barH = (top.current?.offsetHeight ?? 0) + (willHaveSubs ? rowH || 38 : 0) + 1;
    let box: HTMLElement | null = el.parentElement;
    while (box && !(box.scrollHeight > box.clientHeight && /(auto|scroll)/.test(getComputedStyle(box).overflowY))) box = box.parentElement;
    const viewTop = box ? box.getBoundingClientRect().top : 0;
    const delta = el.getBoundingClientRect().top - viewTop - barH - 12;
    if (box) box.scrollBy({ top: delta, behavior: 'smooth' });
    else window.scrollBy({ top: delta, behavior: 'smooth' });
    // A collapsed section (Sources) opens when its chip is clicked.
    document.querySelector<HTMLDetailsElement>(`details[data-opens-with="${id}"]`)?.setAttribute('open', '');
    history.replaceState(null, '', `#${id}`);
    track('deep_dive_nav', { slug, section: id, level });
  }, [slug, sections]);

  const subs = sections.find(s => s.id === current)?.subs ?? [];
  const chip = (active: boolean, small: boolean) =>
    `inline-flex shrink-0 items-center whitespace-nowrap rounded-full border transition-colors ${
      small ? 'min-h-[30px] px-2.5 text-xs' : 'min-h-[36px] px-3 text-sm'
    } ${active ? 'border-ink bg-ink text-bg' : 'border-rule text-ink-muted hover:bg-surface hover:text-ink'}`;

  return (
    <nav
      ref={bar}
      aria-label={label}
      className="sticky top-0 z-30 -mx-[var(--page-gutter)] border-b border-rule bg-bg px-[var(--page-gutter)]"
    >
      <div ref={top} className="flex gap-1.5 overflow-x-auto py-2 [scrollbar-width:none]">
        {sections.map(s => (
          <a
            key={s.id}
            href={`#${s.id}`}
            data-target={s.id}
            aria-current={current === s.id ? 'location' : undefined}
            onClick={e => { e.preventDefault(); go(s.id, 2); }}
            className={chip(current === s.id, false)}
          >
            {s.text}
          </a>
        ))}
      </div>
      {subs.length > 0 && (
        <div ref={sub} className="flex gap-1 overflow-x-auto pb-2 [scrollbar-width:none]">
          {subs.map(x => (
            <a
              key={x.id}
              href={`#${x.id}`}
              data-target={x.id}
              aria-current={currentSub === x.id ? 'location' : undefined}
              onClick={e => { e.preventDefault(); go(x.id, 3); }}
              className={chip(currentSub === x.id, true)}
            >
              {x.text}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

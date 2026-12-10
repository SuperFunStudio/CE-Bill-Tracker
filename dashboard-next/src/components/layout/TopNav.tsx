'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from './ThemeContext';
import { useRegion } from './RegionContext';
import { AuthButton } from '@/components/auth/AuthButton';
import { useAuth } from '@/components/auth/AuthContext';
import { SITE_NAME, SITE_TAGLINE } from '@/lib/brand';
import { BrandWordmarkMorph } from '@/components/brand/BrandMarks';
import { DOORS_LAYOUT, SITE_PAGES, isArchivedPath } from '@/lib/doors';
import {
  HomeIcon, CalendarIcon, FactoryIcon, InfoIcon, TagIcon, CompassIcon, SunIcon, MoonIcon,
  LabelIcon, ScaleIcon, ChartIcon, CapitolIcon, AskIcon,
} from '@/components/ui/icons';

// `usOnly` items are hidden outside the US (company impact scoring is US-only; Federal Actions, now a
// tab under Upcoming Deadlines, has no EU analog yet). See RegionContext. `altPaths` keeps a nav item
// active on sibling routes it fronts (Upcoming Deadlines → /compliance fronts /federal; Guides →
// /design-guide fronts /studio too). `secondary` items don't earn a slot in the inline bar — the full
// set wrapped to two rows on a wide screen, which reads as clutter — so they live under "More".
// `short` is the label the inline bar uses when the full one is too long to sit in one row.
type NavItem = {
  href: string;
  label: string;
  Icon: typeof HomeIcon;
  short?: string;
  usOnly?: boolean;
  adminOnly?: boolean;
  secondary?: boolean;
  /** Inline only at xl+; below that it sits under "More" so the bar never wraps at laptop widths. */
  wideOnly?: boolean;
  altPaths?: string[];
};

const NAV_ITEMS: NavItem[] = [
  // Explore is the browse surface: the faceted bill table, the globe, and one adaptive bar whose two
  // modes are keyword filtering and asking. Submitting a question routes to /ask.
  { href: '/', label: 'Explore', Icon: HomeIcon },
  // Ask the Atlas is the home for questions — the thread, its follow-ups, and every saved conversation
  // (?session=). Nav entry so the primary AI surface is somewhere you can go, not only somewhere you
  // land after typing. See docs/ASK_SURFACE_SPEC.md.
  { href: '/ask', label: 'Ask the Atlas', Icon: AskIcon },
  // Rankings: the national ticker, outcome headlines and butterfly (+ the US state board when the US is
  // selected) — global, so no usOnly gate.
  { href: '/states', label: 'Rankings', Icon: CapitolIcon, wideOnly: true },
  // Deadlines is a tabbed surface — Federal Actions is folded in as a subpage tab (see
  // DeadlinesTabs), so /federal lights this item up too. Federal has no top-level nav entry anymore.
  { href: '/compliance', label: 'Deadlines', Icon: CalendarIcon, altPaths: ['/federal'] },
  { href: '/library', label: 'My Library', Icon: FactoryIcon, usOnly: true, secondary: true },
  // Insights is the analytics briefing room — shown to everyone; the page itself carries the same
  // Pro membership gate as Federal Actions / Packaging Studio, so it does the selling on click.
  { href: '/insights', label: 'Insights', Icon: ChartIcon, wideOnly: true },
  // The Design Guide (design imperatives from enacted law) and the Packaging Studio (price-a-package
  // walkthrough) each get their own top-level entry — they used to share one "Guides" item, which hid
  // both names from a desktop reader. The in-page GuidesTabs still links the two pages.
  { href: '/design-guide', label: 'Design Guide', Icon: CompassIcon },
  // The free front door of the consultancy ladder (Producer Check → Exposure Estimate → Outlook). wideOnly so
  // the inline bar still fits at laptop widths; below xl it sits under "More".
  { href: '/producer-check', label: 'Producer Check', Icon: ScaleIcon, wideOnly: true },
  // Admin-only until it's ready for release (the route itself stays reachable by URL).
  { href: '/studio', label: 'Packaging Studio', short: 'Studio', Icon: TagIcon, adminOnly: true },
  // Graduated from the admin-only prototype: the page + endpoint gate on isPro / require_pro, so the
  // nav entry does the discovering and the page does the selling.
  { href: '/evaluate', label: 'Evaluate a Bill', Icon: ScaleIcon, secondary: true },
  // Regulation Facts is admin-only for now — still being validated, so it's kept off the public nav
  // (and its route guarded) until it graduates. See the /label page guard.
  { href: '/label', label: 'Regulation Facts', Icon: LabelIcon, adminOnly: true, secondary: true },
  { href: '/work-with-us', label: 'Work with us', Icon: TagIcon, secondary: true },
  { href: '/about', label: 'About', Icon: InfoIcon, secondary: true },
];

// The doors layout (lib/doors): one flat list of the site's pages for everyone (SITE_PAGES). The reader's
// door no longer shapes the nav; it picks the dashboard's view. Pages outside the doors are archived:
// admins still see them, under "More".
const ICON_BY_HREF: Record<string, typeof HomeIcon> = {
  '/dashboard': ChartIcon, '/explore': HomeIcon, '/producer-check': ScaleIcon, '/compliance': CalendarIcon,
  '/insights': ChartIcon, '/design-guide': CompassIcon,
};

function doorNavItems(isAdmin: boolean): NavItem[] {
  const seen = new Set(SITE_PAGES.map(p => p.href));
  const primary: NavItem[] = SITE_PAGES.map(p => ({ ...p, Icon: ICON_BY_HREF[p.href] ?? HomeIcon }));
  const archived = isAdmin
    ? NAV_ITEMS.filter(i => !seen.has(i.href) && isArchivedPath(i.href))
      .map(i => ({ ...i, label: `${i.label} (archived)`, short: undefined, secondary: true, wideOnly: false }))
    : [];
  const footer = NAV_ITEMS.filter(i => i.href === '/work-with-us' || i.href === '/about');
  return [...primary, ...archived, ...footer];
}

/**
 * Top nav: a single slim bar with the "ATLAS CIRCULAR" wordmark on the left and the inline
 * section links on the right, theme + account pinned far right. Below lg the inline links
 * collapse behind the hamburger into a dropdown (the full set only fits one row at lg+).
 *
 * The bar carries only the primary destinations; everything flagged `secondary` sits under a
 * "More" dropdown. The brand is the wordmark alone — the tagline moved to the footer and the
 * page metadata, which also returns its width to the nav.
 *
 * Non-animated by design: the bar has a fixed height and nothing resizes on scroll, so
 * pinning it never reflows the page. (An earlier version shrank a taller pinned header,
 * which shortened the document above the viewport and yanked content upward — the "zoom
 * forward" jolt, worst on mobile.)
 */
export function TopNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const { theme, toggle } = useTheme();
  const { isAdmin } = useAuth();
  const { isUsView } = useRegion();

  // Dismiss the "More" dropdown on an outside click or Escape — it's a menu, not a mode.
  useEffect(() => {
    if (!moreOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!moreRef.current?.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMoreOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [moreOpen]);

  useEffect(() => { setMoreOpen(false); }, [pathname]);

  // The wordmark closes into ΛC once the page scrolls, and opens again at the top or while the
  // pointer or keyboard focus is on it. The page scrolls inside AppShell's <main>, not the window,
  // so listen in the capture phase and only count <main> (or the document) scrolling, not inner
  // scroll boxes such as wide tables.
  const [scrolled, setScrolled] = useState(false);
  const [brandActive, setBrandActive] = useState(false);
  useEffect(() => {
    const onScroll = (e: Event) => {
      const t = e.target;
      const top = t === document || t === document.documentElement
        ? window.scrollY
        : t instanceof HTMLElement && t.tagName === 'MAIN' ? t.scrollTop : null;
      if (top !== null) setScrolled(top > 24);
    };
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    return () => document.removeEventListener('scroll', onScroll, { capture: true });
  }, []);
  useEffect(() => { setScrolled(false); }, [pathname]);

  // Hide US-only destinations outside the US and admin-only tools from non-admins. "Work with us"
  // stays for Pro users too (they are the warmest engagement leads); Account is in the AuthButton menu.
  const navItems = DOORS_LAYOUT
    ? doorNavItems(isAdmin)
    : NAV_ITEMS
      .filter(item => isUsView || !item.usOnly)
      .filter(item => isAdmin || !item.adminOnly);

  // The inline bar shows the primary set; the rest collapse under "More". The dropdown menu below
  // lg keeps showing everything — a stacked list has the room.
  const primaryItems = navItems.filter(i => !i.secondary);
  const secondaryItems = navItems.filter(i => i.secondary);
  // wideOnly items show inline at xl+ and fold into "More" below it.
  const wideItems = primaryItems.filter(i => i.wideOnly);

  const matchPath = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(href));
  // A nav item is active on its own href or any of its altPaths (e.g. Guides → /design-guide, /studio).
  const isActive = (href: string, altPaths?: string[]) =>
    matchPath(href) || (altPaths?.some(matchPath) ?? false);

  // 'bar' = horizontal desktop section strip; 'menu' = stacked dropdown rows (mobile nav + "More").
  // DESIGN.md §6.7: sans 15px in ink-muted; the active item is ink with a 2px action underline.
  // Menu rows are at least 44px tall (§5 touch targets).
  const renderLinks = (variant: 'bar' | 'menu', items: NavItem[] = navItems, extraCls = '') =>
    items.map(({ href, label, short, Icon, altPaths, wideOnly }) => {
      const active = isActive(href, altPaths);
      const cls = variant === 'bar'
        ? `${wideOnly ? 'hidden xl:inline-flex' : 'inline-flex'} items-center gap-1.5 px-1.5 py-1 font-sans text-[0.9375rem] whitespace-nowrap border-b-2 transition-colors ${
            active
              ? 'border-action text-ink'
              : 'border-transparent text-ink-muted hover:text-ink'
          }`
        : `flex items-center gap-3 px-3 min-h-[44px] rounded-md font-sans text-[0.9375rem] transition-colors ${extraCls} ${
            active
              ? 'bg-action-tint text-ink'
              : 'text-ink-muted hover:bg-surface hover:text-ink'
          }`;
      return (
        <Link
          key={href}
          href={href}
          onClick={() => { setMenuOpen(false); setMoreOpen(false); }}
          className={cls}
          title={variant === 'bar' && short ? label : undefined}
        >
          <Icon className={variant === 'bar' ? 'hidden 2xl:inline text-[1rem] shrink-0 opacity-70' : 'text-[1.15rem] shrink-0 opacity-80'} />
          {variant === 'bar' && short ? (
            <>
              <span className="2xl:hidden">{short}</span>
              <span className="hidden 2xl:inline">{label}</span>
            </>
          ) : (
            <span>{label}</span>
          )}
        </Link>
      );
    });

  return (
    // Single slim sticky bar — brand left, inline section links right (frog-style). Fixed
    // height, nothing resizes on scroll, so no reflow/"zoom" jump and the brand shows once.
    <header className="sticky top-0 z-40 bg-bg border-b border-rule">
      <div className="page flex items-center gap-3 min-h-[3.25rem] py-2">
        {/* Brand — left, wordmark only. The slogan used to be stacked beneath it, but at the size the
            bar's fixed height allowed it set thin and grey enough to be hard to read; it lives in the
            page metadata and on the footer brand rail now (see lib/brand.ts). The wordmark is the
            outlined logo (Roboto Serif with the crossbar-less A), not live text; it closes into ΛC on
            scroll (BrandWordmarkMorph). */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          onMouseEnter={() => setBrandActive(true)}
          onMouseLeave={() => setBrandActive(false)}
          onFocus={() => setBrandActive(true)}
          onBlur={() => setBrandActive(false)}
          className="flex items-center shrink-0 leading-none text-action"
        >
          <BrandWordmarkMorph collapsed={scrolled && !brandActive} className="h-[1.375rem] w-auto" title={SITE_NAME} />
        </Link>

        {/* Desktop section links — inline only at lg+. Primary destinations only; the rest sit
            under "More" so the bar never wraps to a second row. */}
        <nav className="hidden lg:flex flex-1 items-center justify-end gap-x-1 xl:gap-x-3">
          {renderLinks('bar', primaryItems)}

          {(secondaryItems.length > 0 || wideItems.length > 0) && (
            <div className="relative" ref={moreRef}>
              <button
                onClick={() => setMoreOpen(o => !o)}
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 px-1.5 py-1 font-sans text-[0.9375rem] border-b-2 transition-colors ${
                  secondaryItems.some(i => isActive(i.href, i.altPaths))
                    ? 'border-action text-ink'
                    : 'border-transparent text-ink-muted hover:text-ink'
                }`}
              >
                <span>More</span>
                <span className={`text-xs transition-transform ${moreOpen ? 'rotate-180' : ''}`}>▼</span>
              </button>
              {moreOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-full mt-2 w-56 rounded-lg border border-rule bg-raised shadow-pop p-2 space-y-1"
                >
                  {renderLinks('menu', wideItems, 'xl:hidden')}
                  {renderLinks('menu', secondaryItems)}
                </div>
              )}
            </div>
          )}
        </nav>

        {/* Desktop right controls — theme + account. In the doors layout the theme follows the device,
            and the override lives on the account page (Appearance), not in the nav (founder, 2026-12-08). */}
        <div className="hidden lg:flex items-center gap-1 shrink-0">
          {!DOORS_LAYOUT && (
            <button
              onClick={toggle}
              className="atlas-theme-toggle inline-flex items-center justify-center w-11 h-11 rounded-md text-lg text-ink-muted hover:text-ink"
              aria-label={theme === 'dark' ? 'Turn off dark mode' : 'Turn on dark mode'}
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
          )}
          <AuthButton />
        </div>

        {/* Compact right controls — theme + hamburger (links live in the dropdown). Shown up
            through the tablet range; the inline bar only takes over at lg+. */}
        <div className="flex items-center gap-1 ml-auto lg:hidden">
          {!DOORS_LAYOUT && (
            <button
              onClick={toggle}
              className="atlas-theme-toggle inline-flex items-center justify-center w-11 h-11 rounded-md text-lg text-ink-muted hover:text-ink"
              aria-label={theme === 'dark' ? 'Turn off dark mode' : 'Turn on dark mode'}
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
          )}
          <button
            onClick={() => setMenuOpen(o => !o)}
            className="inline-flex items-center justify-center w-11 h-11 rounded-md text-ink-muted hover:text-ink"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Dropdown menu (opened by the hamburger) — anchored below the bar; used below lg */}
      {menuOpen && (
        <nav className="lg:hidden absolute left-0 right-0 top-full bg-raised border-b border-rule shadow-pop">
          <div className="page py-3 space-y-1">
            {/* Account first: Sign out used to sit under every link (and an admin's archived pages),
                below the fold on a phone. */}
            <div className="pb-2 border-b border-rule mb-2">
              <AuthButton variant="menu" onNavigate={() => setMenuOpen(false)} />
            </div>
            {renderLinks('menu')}
            <div className="text-ink-subtle text-xs text-center pt-2">
              {SITE_TAGLINE}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

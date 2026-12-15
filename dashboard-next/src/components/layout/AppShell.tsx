'use client';
import { usePathname } from 'next/navigation';
import { TopNav } from './TopNav';
import { GlobalRegionBar } from './GlobalRegionBar';
import { SiteFooter } from './SiteFooter';
import { ScopeOnboarding } from '@/components/scope/ScopeOnboarding';
import { useAuth } from '@/components/auth/AuthContext';
import { DOORS_LAYOUT, isArchivedPath } from '@/lib/doors';
import Link from 'next/link';

/**
 * App chrome wrapper. Embed routes (`/embed/*`) render bare — no top nav and no
 * full-height scroll lock — so they sit cleanly inside a host-site iframe (e.g. a
 * Squarespace Code Block) and let the iframe size itself to the content. Every
 * other route gets the standard masthead + scroll shell.
 */
// Pages where the global jurisdiction bar is redundant or sends mixed signals, so each hosts its own
// scope control instead: '/compliance' now carries its own multi-select Regions filter (deadlines +
// the "does this apply to me" checker read it — it is NOT US-only anymore; the corpus spans 40+
// regions). '/federal' genuinely is US-only (federal actions). Packaging Studio quotes fixed foreign
// fee schedules (UK pEPR, JP JCPRA) that a US-state selector would contradict. Ask the Bills scopes
// geography from the QUESTION TEXT (resolve_facets), so the bar never reached the request. The home
// page ('/') hosts the Regions selector inside its own explorer filter box (BillFilters showRegion).
// '/work-with-us' (formerly '/pricing') has nothing a jurisdiction filter could scope — the coverage figures there are deliberately
// whole-corpus, and a filter above them invites the reader to shrink the thing being priced. '/methodology'
// is the same case: it describes how the whole engine works, and its counts are the whole-corpus totals.
// '/insights' hosts the Regions selector inside its Momentum panel — the only tab whose charts read it.
// Site-wide, it hovered above a dozen visualizations and changed three of them.
// '/estimate' is a client deliverable: a standalone document with its own wordmark header that prints
// cleanly, so it gets none of the site chrome either. ('/circular-economy' was bare too, as a single
// screen; 2026-12-15 it moved into the site chrome, branded like Insights, and has its own region picker.)
const FOCUS_ROUTES = ['/estimate'];
const REGION_BAR_HIDDEN = ['/', '/compliance', '/federal', '/studio', '/ask', '/work-with-us', '/pricing', '/methodology', '/insights', '/circular-economy'];

/** What a non-admin sees on an archived page in the doors layout (lib/doors ARCHIVED_PREFIXES). */
function ArchivedNotice() {
  return (
    <div className="mx-auto max-w-xl px-6 py-20 text-center space-y-4">
      <h1 className="atlas-title text-2xl text-ink">This page has been retired</h1>
      <p className="text-ink-muted">We&apos;ve simplified Atlas Circular around three starting points.</p>
      <Link href="/" className="inline-block rounded-md bg-action px-5 py-2 text-sm font-semibold text-on-action hover:bg-action-hover">
        Choose where to start
      </Link>
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isAdmin, loading: authLoading } = useAuth();
  // Archived pages stay in the build for admins; everyone else gets the notice (never a flash of the
  // page while auth resolves).
  const archived = isArchivedPath(pathname);
  const content = archived && (authLoading || !isAdmin) ? (authLoading ? null : <ArchivedNotice />) : children;
  const isEmbed = pathname?.startsWith('/embed') ?? false;

  // Single-screen experiences (the /circular-economy map) bring their own slim header and fit the
  // viewport, so the nav, footer and onboarding would only push the stage below the fold.
  const isFocus = FOCUS_ROUTES.some(p => pathname === p || pathname?.startsWith(`${p}/`));
  if (isEmbed || isFocus) return <>{content}</>;

  // The doors layout has no bar under the nav: each page that reads the scope shows it inline.
  const showRegionBar = !DOORS_LAYOUT && !REGION_BAR_HIDDEN.some(p => pathname === p || pathname?.startsWith(`${p}/`));

  return (
    <div className="flex flex-col h-[100dvh] overflow-hidden">
      <TopNav />
      {showRegionBar && <GlobalRegionBar />}
      <main className="flex-1 overflow-auto">
        {content}
        {/* The referral offer is the standing end-of-funnel CTA on every page — no longer buried in
            the Upcoming Deadlines lock card. Lives inside the scroll area, at the foot of content. */}
        <SiteFooter />
      </main>
      <ScopeOnboarding />
    </div>
  );
}

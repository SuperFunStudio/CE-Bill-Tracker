'use client';
import { useState, useMemo, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { usePathname, useRouter } from 'next/navigation';
import { useBills, useBillTextSearch, useLawsInForce } from '@/hooks/useBills';
import { SubscribeSection } from '@/components/about/SubscribeSection';
import { AlertBanner } from '@/components/ui/AlertBanner';
import { FreshnessNote } from '@/components/ui/FreshnessNote';
import { BillTable } from '@/components/bills/BillTable';
import { BillFilters, DEFAULT_FILTERS, applyBillFilters, matchesKeywordText, resinOptionsFromBills, type BillFilterState } from '@/components/bills/BillFilters';
import { SkeletonList } from '@/components/ui/SkeletonList';
import { ScopedDeadlineBanner } from '@/components/scope/ScopedDeadlineBanner';
import { ScopeBar } from '@/components/scope/ScopeBar';
import { useScope, useScopeActive } from '@/components/scope/ScopeContext';
import { productSummary } from '@/components/scope/SiteScopeBar';
import { useRegion } from '@/components/layout/RegionContext';
import { regionLabel, REGION_CODES } from '@/components/insights/RegionFilter';
import { highlightIdsFor, enactedCountsByIso } from '@/components/map/RegionInsetMap';
import { EU_MEMBERS, isCityOf, jurisdictionHref } from '@/lib/jurisdictions';
import { EMPTY_SCOPE, inScope, isEmptyScope, type Scope } from '@/lib/scope';
import { streamLabel } from '@/lib/producerProfile';
import { useAuth, useProGate } from '@/components/auth/AuthContext';
import { LockIcon } from '@/components/ui/icons';
import { STATE_NAMES, formatDate, downloadCsv } from '@/lib/utils';
import { resolveFacetTerm, billMatchesFacets } from '@/lib/facetTerms';
import { useFreeAskUsed } from '@/components/research/ResearchThread';
import { RequestAccessModal } from '@/components/access/RequestAccessModal';
import { track } from '@/lib/analytics';
import { useHomeVariant } from '@/components/experiment/useHomeVariant';
import { HomeVariantVote } from '@/components/experiment/HomeVariantVote';
import { BillDotExplorer } from '@/components/explore/BillDotExplorer';
import { isTier } from '@/lib/jurisdictionTier';
import { CorpusJsonLd } from '@/components/seo/CorpusJsonLd';
import { HeadlinesDeadlines } from '@/components/home/HeadlinesDeadlines';
import { HomeDoors } from '@/components/home/HomeDoors';
import { DoorsHome } from '@/components/home/DoorsHome';
import { QuestionCards } from '@/components/scope/QuestionCards';
import { ShortSignup } from '@/components/about/ShortSignup';
import { SAMPLE_DEEP_DIVE, deepDiveHref } from '@/content/deepDives/meta';
import { DOORS, DOORS_LAYOUT } from '@/lib/doors';
import { arrivedByBackForward } from '@/lib/navBack';
import { useDoor } from '@/lib/doorChoice';
import { JurisdictionTopList } from '@/components/home/JurisdictionTopList';
import { RegionSummary } from '@/components/home/RegionSummary';
import { usePathwaysScoped } from '@/hooks/useCompliancePathways';
import { fmtCount } from '@/lib/mapScale';
import { SITE_COUNTS } from '@/lib/siteCounts';
import type { BillSummary } from '@/lib/types';
import Link from 'next/link';

const StateMap = dynamic(
  () => import('@/components/map/StateMap').then(m => ({ default: m.StateMap })),
  { ssr: false, loading: () => <div className="h-[300px] bg-raised rounded-lg animate-pulse" /> }
);

const RegionInsetMap = dynamic(
  () => import('@/components/map/RegionInsetMap').then(m => ({ default: m.RegionInsetMap })),
  { ssr: false, loading: () => <div className="h-[120px] bg-raised rounded-lg animate-pulse" /> }
);

// A slowly-rotating d3-geo globe of laws-in-force by jurisdiction — the "all regions" overview. Canvas
// + window APIs, so client-only (ssr:false).
const CoverageGlobe = dynamic(
  () => import('@/components/map/CoverageGlobe').then(m => ({ default: m.CoverageGlobe })),
  { ssr: false, loading: () => <div className="h-[340px] bg-raised rounded-lg animate-pulse" /> }
);

// Ghost text for the Explore box while it's empty. Most visitors don't know what the corpus answers
// to, so the placeholder shows the range in one line: a product, a material, a place. (Kept as a list
// so the cycling below still works if more lines come back.)
const SEARCH_EXAMPLES = ['mattresses, batteries or Oregon'];

// Rows per page. Five by default — a calm first screen that ends on the pager rather than running on;
// the footer control (or a filter) takes a reader to 10–100 when they're scanning a set.
const ROWS_PER_PAGE_OPTIONS = [5, 10, 25, 50, 100];
const DEFAULT_ROWS = 5;

/** ISO numeric ids a bill's jurisdiction occupies on the globe (EU-central law → every member). */
function globeIdsForBill(b: BillSummary): string[] {
  if (b.region === 'US') return ['840'];
  return b.region ? highlightIdsFor(b.region) : [];
}

/** Runs before the landing paints: a reader with saved products is about to be forwarded to their
 *  dashboard, so hide the landing (globals.css, html[data-home-forward]). Mirrors the forward's own
 *  conditions: not on a #updates link, not on Back/Forward, and a scope that isn't empty. */
const HOME_FORWARD_PREPAINT = `(function(){try{
if(location.pathname!=='/'||location.hash==='#updates')return;
if(/[?&]bill=/.test(location.search)){document.documentElement.setAttribute('data-home-forward','');return;}
var n=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];
if(n&&n.type==='back_forward')return;
var s=JSON.parse(localStorage.getItem('scope:v1')||'null');
if(s&&['regions','states','materials','streams'].some(function(k){return Array.isArray(s[k])&&s[k].length;}))
document.documentElement.setAttribute('data-home-forward','');
}catch(e){}})();`;

export default function HomePage() {
  const [billFilters, setBillFilters] = useState<BillFilterState>(DEFAULT_FILTERS);
  const [rowsPerPage, setRowsPerPage] = useState(DEFAULT_ROWS);
  const { region, regionsParam, regions: selectedRegions, setRegions, isUsView } = useRegion();
  const router = useRouter();

  // Legacy deep links: saved threads used to open on the homepage (?session=). They live at /ask now —
  // forward them rather than 404 the reader's own bookmarks, My Library links, and older emails.
  useEffect(() => {
    const sid = new URLSearchParams(window.location.search).get('session');
    if (sid) router.replace(`/ask/?session=${encodeURIComponent(sid)}`);
  }, [router]);

  // The global region filter (under the nav) drives which jurisdictions the server returns. undefined
  // = "All regions" -> send "all" so the explorer shows every region (not the US-only default).
  // The compliance-dimension filter is applied server-side (compliance_details isn't in the list
  // payload), so it rides the fetch params rather than the client-side applyBillFilters below.
  const dimensionsCsv = billFilters.dimensions.length ? billFilters.dimensions.join(',') : undefined;
  const { data: bills = [], isLoading: billsLoading, isPending: billsPending, error: billsError } = useBills({ ce_relevant: true, limit: 5000, regions: regionsParam ?? 'all', dimensions: dimensionsCsv });
  // Enacted laws in force by region — the SAME source the globe shades from, so the "Top Regions"
  // ticker ranks identically to the map (combined national + sub-national enacted).
  const { data: lawsInForce = [] } = useLawsInForce();

  const { ready: scopeReady, scope, openEditor: openScopeEditor } = useScope();
  const scopeActive = useScopeActive();

  // Doors layout: once a reader has a scope, their dashboard is their home page (founder, 2026-12-08).
  // "/" forwards there; a link carrying a search or filter goes to /explore with it. /explore is this
  // same page without the landing, so Explore stays one click away in the nav.
  // Back/Forward onto "/" shows the landing even with a scope: going back means going back
  // (lib/navBack); its "Go to your dashboard" link is one tap away.
  const pathname = usePathname();
  const [cameBack] = useState(() => DOORS_LAYOUT && arrivedByBackForward());
  // A link to the landing's email signup (/#updates, from About) shows the landing, scope or not.
  // Read after mount (hydration-safe), before the scope is ready, so the forward below never fires first.
  const [toUpdates, setToUpdates] = useState(false);
  useEffect(() => { if (DOORS_LAYOUT && window.location.hash === '#updates') setToUpdates(true); }, []);
  // A ?bill= link (every alert email's "Read the bill") opens that bill on /explore, scope or not: the
  // landing has no bill panel, so a reader without saved products was left on the hero (2026-12-17).
  const [billLink] = useState(() => DOORS_LAYOUT && typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('bill'));
  const exploreOnly = DOORS_LAYOUT && !!pathname?.startsWith('/explore');
  useEffect(() => {
    if (!billLink || exploreOnly) return;
    router.replace(`/explore/${window.location.search}${window.location.hash}`);
  }, [billLink, exploreOnly, router]);
  const forwarding = DOORS_LAYOUT && !exploreOnly && (billLink || (!cameBack && !toUpdates && (!scopeReady || !isEmptyScope(scope))));
  // Staying on the landing (no scope, Back/Forward, #updates): undo the pre-paint hide.
  useEffect(() => {
    if (DOORS_LAYOUT && !exploreOnly && scopeReady && !forwarding) document.documentElement.removeAttribute('data-home-forward');
  }, [exploreOnly, scopeReady, forwarding]);
  useEffect(() => {
    if (!DOORS_LAYOUT || exploreOnly || cameBack || toUpdates || !scopeReady || isEmptyScope(scope)) return;
    const { search, hash } = window.location;
    const p = new URLSearchParams(search);
    // ?bill= is every email's "See the bill" link (app/alerts/applinks.bill_url): /explore opens its
    // detail panel. Dropping it to /dashboard/ landed alert readers on a page without the bill.
    const deep = ['q', 'state', 'region', 'session', 'bill'].some(k => p.has(k)) || hash === '#atlas';
    router.replace(deep ? `/explore/${search}${hash}` : '/dashboard/');
  }, [exploreOnly, cameBack, scopeReady, scope, router]);

  const { isPro, user, openAuth } = useAuth();
  const gatePro = useProGate();

  // Homepage A/B: variant "b" swaps the bill table for the dot-explorer (client-side bucketing, since
  // the site is a static export). Everything else — ticker, globe, Explore bar — is shared.
  const { variant: abVariant, ready } = useHomeVariant();
  // The doors layout archives the dot-explorer A/B arm along with the globe and Headlines & Deadlines.
  const variant = DOORS_LAYOUT ? 'a' : abVariant;
  const door = useDoor();

  // Engagement capture from the home page's next-step card (the bespoke SKU analysis, the one offer since
  // 2026-12-15). Opens the shared request-access form, tagged source="home_engagement".
  const [engageOpen, setEngageOpen] = useState(false);
  // The first screen's primary button opens the SKU analysis inquiry.
  const [doorOpen, setDoorOpen] = useState(false);

  // A visitor who lands with a filter or search in the URL (a shared link, ?state=CA, a session) came
  // for the atlas, not the chooser, so take them straight to it.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const deep = ['q', 'state', 'region', 'regions', 'session'].some(k => p.has(k)) || window.location.hash === '#atlas';
    if (deep) document.getElementById('atlas')?.scrollIntoView();
  }, []);
  useEffect(() => {
    if (toUpdates) requestAnimationFrame(() => document.getElementById('updates')?.scrollIntoView({ block: 'start' }));
  }, [toUpdates, billsPending]);

  // The Explore bar carries both modes INSIDE the field: a Filter | Ask segmented toggle at its left
  // edge. Filter (the default) narrows the table live on every keystroke; Ask sends the question to
  // /ask on Enter, where the thread lives (state that lives only on this page dies on a nav, a reload,
  // or a discarded tab — see docs/ASK_SURFACE_SPEC.md). History: a mode toggle sat ABOVE the bar until
  // 2026-08-13, when an A/B removed it in favour of a helper line under the bar linking to /ask. The
  // helper line is gone now and the mode lives in the field itself, defaulting to Filter, so a reader
  // who never touches it gets exactly the keyword box that won that test.
  const [query, setQuery] = useState('');
  const [searchMode, setSearchMode] = useState<'filter' | 'ask'>('filter');
  const freeAskUsed = useFreeAskUsed();
  const [exampleIdx, setExampleIdx] = useState(0);
  useEffect(() => {
    if (query) return;
    const t = setInterval(() => setExampleIdx(i => (i + 1) % SEARCH_EXAMPLES.length), 2200);
    return () => clearInterval(t);
  }, [query]);
  const onSearchChange = (v: string) => {
    setQuery(v);
    if (searchMode === 'filter') setBillFilters(prev => ({ ...prev, search: v }));
  };
  function switchSearchMode(mode: 'filter' | 'ask') {
    if (mode === searchMode) return;
    track('explore_search_mode', { mode });
    // Ask lives on /ask: pressing the toggle goes there straight away, rather than turning this box
    // into a second, lesser question box. Anything typed rides along as a PREFILL, not a submitted
    // question — a filter keyword ("Batteries") isn't a question, and must not spend a free ask.
    if (mode === 'ask') {
      const q = query.trim();
      track('cta_click', { entry_source: 'explore_ask_toggle' });
      router.push(q ? `/ask/?prefill=${encodeURIComponent(q)}` : '/ask/');
      return;
    }
    setSearchMode(mode);
    // The table follows the box only in Filter mode: entering Ask releases the keyword filter, and
    // coming back applies whatever is typed.
    setBillFilters(prev => ({ ...prev, search: mode === 'filter' ? query : '' }));
  }
  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (searchMode !== 'ask' || q.length < 3) return;
    track('cta_click', { entry_source: 'explore_ask_mode' });
    router.push(`/ask/?q=${encodeURIComponent(q)}`);
  }

  // The table row (or top-list entry) under the pointer — its jurisdiction is outlined on the map.
  const [hoverBill, setHoverBill] = useState<BillSummary | null>(null);
  const [hoverCode, setHoverCode] = useState<string | null>(null);

  // Below lg the map and the table can't sit side by side; the table leads and the map is one tap away.
  const [mobileView, setMobileView] = useState<'list' | 'map'>('list');
  const lawsRef = useRef<HTMLElement>(null);
  // Picking a place on the map / top-10 is a request to SEE its laws. Below lg the map and the list
  // are separate views, so a pick made in Map view would otherwise filter a list the reader can't
  // see — it looked like "selecting the EU just shows a map". Flip to the list and bring it up.
  function showLawsAfterPick() {
    if (window.matchMedia?.('(min-width: 1024px)').matches) return;
    setMobileView('list');
    requestAnimationFrame(() => lawsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }
  const pickRegion = (code: string) => { setRegions([code]); showLawsAfterPick(); };
  const pickState = (abbr: string) => {
    setBillFilters(prev => ({ ...prev, state: prev.state === abbr ? '' : abbr }));
    showLawsAfterPick();
  };

  // ?state=CA deep links (the jurisdiction profile's "Explore California" link, shared URLs) select
  // the state inside the US view; the region half rides ?regions=US, which RegionContext already reads.
  // The URL then follows the selection so the address bar is always shareable.
  // A US state only means something while the US is selected; switching to the EU with California
  // still set filtered the EU list down to nothing.
  useEffect(() => {
    if (billFilters.state && selectedRegions.length > 0 && !selectedRegions.includes('US')) {
      setBillFilters(prev => ({ ...prev, state: '' }));
    }
  }, [selectedRegions, billFilters.state]);

  const stateFromUrl = useRef(false);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const st = p.get('state')?.toUpperCase();
    if (st && st in STATE_NAMES) setBillFilters(prev => ({ ...prev, state: st }));
    const tier = p.get('tier');
    if (isTier(tier)) setBillFilters(prev => ({ ...prev, tier }));
    stateFromUrl.current = true;
  }, []);
  useEffect(() => {
    if (!stateFromUrl.current) return;
    const params = new URLSearchParams(window.location.search);
    if (billFilters.state) params.set('state', billFilters.state);
    else params.delete('state');
    if (billFilters.tier) params.set('tier', billFilters.tier);
    else params.delete('tier');
    const qs = params.toString();
    const next = `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`;
    if (next !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.replaceState(window.history.state, '', next);
    }
  }, [billFilters.state, billFilters.tier]);


  // Resin filter options come from the full bill set, so the choices are stable regardless of the
  // active scope/filters. Empty (and the filter stays hidden) until the polymer scan tags bills.
  const resinOptions = useMemo(() => resinOptionsFromBills(bills), [bills]);

  // When a scope is active, the table defaults to the reader's states + materials. The map applies
  // only the material side of the scope so every state stays visible/clickable (matching the
  // existing "map ignores state filter" behavior).
  const tableSource = useMemo(
    () => (scopeActive ? bills.filter(b => inScope(b, scope)) : bills),
    [bills, scopeActive, scope],
  );
  const mapSource = useMemo(
    () => (scopeActive ? bills.filter(b => inScope(b, { ...EMPTY_SCOPE, materials: scope.materials })) : bills),
    [bills, scopeActive, scope],
  );

  // The state map shades ENACTED laws per state — the one map metric site-wide (lib/mapScale), so it
  // reads on the same scale as the globe. Honors every active filter EXCEPT state, so all states stay
  // visible/clickable. City ordinances ("OR-PORTLAND") don't count toward their state.
  const mapData = useMemo(() => {
    const filtered = applyBillFilters(mapSource, { ...billFilters, state: '', enactedOnly: true });
    const counts: Record<string, number> = {};
    filtered.forEach(b => {
      if (b.region === 'US' && b.state in STATE_NAMES) counts[b.state] = (counts[b.state] ?? 0) + 1;
    });
    return counts;
  }, [mapSource, billFilters]);

  // Per-country enacted counts for the regional inset maps (EU bloc, lone-country locator) — the same
  // numbers the globe shades from.
  const countsByIso = useMemo(() => enactedCountsByIso(lawsInForce), [lawsInForce]);

  // Region-aware, ENACTED-ONLY leaderboard under the masthead. Enacted is the fair common
  // denominator across jurisdictions (the US introduced→enacted funnel has no EU analog). Mode
  // follows the region selection: no filter → umbrella regions (EU members collapse into EU);
  // US in scope → US states; an EU / EU-member selection → EU member states (so France defers to
  // the EU nation-state board); a lone non-EU country → no sub-jurisdiction board (hidden).
  const leaderboard = useMemo(() => {
    const enacted = applyBillFilters(mapSource, { ...billFilters, state: '', enactedOnly: true });
    const tally = (keyOf: (b: (typeof enacted)[number]) => string | null) => {
      const c: Record<string, number> = {};
      for (const b of enacted) { const k = keyOf(b); if (k) c[k] = (c[k] ?? 0) + 1; }
      return c;
    };
    if (selectedRegions.length === 0 && scopeActive && scope.regions.length > 0) {
      // Relevance lens: a reader who told us where they sell gets their own markets ranked, counted
      // from the same scope-filtered laws as the table (so a packaging scope counts packaging laws),
      // rather than a world league table they mostly don't sell into.
      const mine = new Set(scope.regions);
      return { mode: 'regions' as const, label: 'Your markets',
        data: tally(b => (b.region && mine.has(b.region) ? b.region : null)) };
    }
    if (selectedRegions.length === 0) {
      // Top Regions ranks by the SAME laws-in-force totals the globe shades from (enacted, with US
      // states + foreign provinces already rolled into the national region code). EU members collapse
      // into the "EU" umbrella. Filtered to REGION_CODES so the ticker can only surface a region the
      // dropdown can also select.
      const KNOWN = new Set(REGION_CODES);
      const data: Record<string, number> = {};
      for (const p of lawsInForce) {
        const k = p.region in EU_MEMBERS ? 'EU' : p.region;
        if (!KNOWN.has(k)) continue;
        data[k] = (data[k] ?? 0) + p.count;
      }
      return { mode: 'regions' as const, label: 'Top regions', data };
    }
    if (selectedRegions.includes('US')) {
      return { mode: 'us-states' as const, label: 'Top states',
        // STATE_NAMES keys only: city ordinances ("OR-PORTLAND") must not rank as states.
        data: tally(b => (b.region === 'US' && b.state && b.state in STATE_NAMES ? b.state : null)) };
    }
    if (selectedRegions.includes('EU') || selectedRegions.some(r => r in EU_MEMBERS)) {
      return { mode: 'eu-members' as const, label: 'Top member states',
        data: tally(b => (b.region && b.region in EU_MEMBERS ? b.region : null)) };
    }
    return { mode: 'none' as const, label: '', data: {} as Record<string, number> };
  }, [mapSource, billFilters, selectedRegions, lawsInForce, scopeActive, scope]);

  // The map now *shows the selected region* rather than being a control. Exactly one region selected
  // → its cropped map (US states, the EU bloc, or a single-country locator). "All regions" (=[]) or a
  // multi-select → the coverage readout instead. highlightIds is empty for a code we have no geometry
  // for, in which case we fall back to a text focus panel.
  const soleRegion = selectedRegions.length === 1 ? selectedRegions[0] : null;
  const insetHighlightIds = soleRegion && soleRegion !== 'US' ? highlightIdsFor(soleRegion) : [];
  // A drilled-in EU member (e.g. clicked France on the bloc map) gets a "back to the EU bloc" crumb.
  const drilledEuMember = !!soleRegion && soleRegion !== 'EU' && soleRegion in EU_MEMBERS;

  // Full-text search: bills whose statute text matches the term (their title/summary may not). These
  // are merged into the one table below so search is just another filter — no separate results list.
  // Scoped to the SAME regions as the list fetch: applyBillFilters has no region predicate, so an
  // unscoped search would append out-of-region bills and silently break the region filter (e.g. China
  // selected + "textiles" → 50 EU/US hits, since no Chinese bill's text uses the English word).
  const { data: textHits = [] } = useBillTextSearch(billFilters.search, regionsParam ?? 'all');

  const tableBills = useMemo(() => {
    const base = applyBillFilters(tableSource, billFilters);
    const q = (billFilters.search ?? '').trim();
    if (q.length < 2 || textHits.length === 0) return base;
    // Append full-text-only hits: pass the non-search filters, drop any already shown. The region
    // check is a client-side belt to the server's braces — it also covers the moment after a region
    // switch when the previous query's hits are still being kept (keepPreviousData).
    const baseIds = new Set(base.map(b => b.id));
    const allowedRegions = selectedRegions.length ? new Set(selectedRegions) : null;
    const extra = applyBillFilters(textHits, { ...billFilters, search: '' }).filter(
      (b) => !baseIds.has(b.id) && (!allowedRegions || allowedRegions.has(b.region ?? '')),
    );
    return extra.length ? [...base, ...extra] : base;
  }, [tableSource, billFilters, textHits, selectedRegions]);

  // The Explore count before the corpus arrives. The static HTML (all crawlers see) and the first client
  // render have no bills yet, so an unfiltered view prints the corpus size baked at build time
  // (lib/siteCounts, the same ce_relevant + every-region count) instead of "0". Any filter, region or
  // scope means a narrower set the bake can't answer, so those keep counting the loaded rows.
  const unfilteredView = !regionsParam && !scopeActive && JSON.stringify(billFilters) === JSON.stringify(DEFAULT_FILTERS);
  // The list defaults to EPR laws only (eprOnly), a subset of the corpus the hero line counts. Say so,
  // and don't borrow the whole-corpus figure while the EPR list is still loading.
  const eprView = !!billFilters.eprOnly;
  const exploreCount: number | null = billsPending
    ? (unfilteredView && !eprView ? SITE_COUNTS.relevant : null)
    : tableBills.length;

  // When the typed term names a material / instrument / resin, say so — and how many of the results
  // are here on the tag alone rather than on a string match. That count is exactly the set the old
  // keyword search dropped: mostly non-English law (Chinese titles, English-only tsvector) and
  // framework-titled statutes. Offering the facet as a real filter turns the accident into a choice.
  const searchFacets = useMemo(
    () => (billFilters.search.trim().length >= 2 ? resolveFacetTerm(billFilters.search) : null),
    [billFilters.search],
  );
  const facetOnlyCount = useMemo(() => {
    if (!searchFacets) return 0;
    return tableBills.filter(
      b => !matchesKeywordText(b, billFilters.search) && billMatchesFacets(b, searchFacets),
    ).length;
  }, [tableBills, searchFacets, billFilters.search]);

  // Promote the bridged term to the real facet filter: the material dropdown for a material term,
  // the instrument select for an instrument one. Clears the keyword so the filter alone is the query.
  function applyFacetFilter() {
    if (!searchFacets) return;
    // search_term, NOT term: `term` is a reserved GA4 traffic-source parameter (campaign keyword) and
    // would overwrite the visitor's acquisition attribution with whatever they typed into the bill search.
    track('search_facet_promoted', { search_term: billFilters.search.trim(), facets: searchFacets.labels.join(',') });
    setQuery('');
    setBillFilters(prev => ({
      ...prev,
      search: '',
      materialCategories: searchFacets.materials.length ? searchFacets.materials : prev.materialCategories,
      polymers: searchFacets.polymers.length ? searchFacets.polymers : prev.polymers,
      instrumentType: !searchFacets.materials.length && searchFacets.instruments.length
        ? searchFacets.instruments[0]
        : prev.instrumentType,
    }));
  }

  // CSV export is a Pro feature: gatePro routes anon → sign-in, Free → checkout, Pro → the download.
  function handleExport() {
    gatePro(() => downloadCsv('atlascircular_bills.csv', tableBills.map(b => ({
      State: b.state,
      Bill: b.bill_number ?? '',
      Title: b.title ?? '',
      Status: b.status ?? '',
      Urgency: b.urgency ?? '',
      Instrument: b.instrument_type ?? '',
      Materials: (b.material_categories ?? []).join('; '),
      Resins: (b.polymers ?? []).join('; '),
      'Last Action': formatDate(b.last_action_date),
      'Source URL': b.source_url ?? '',
    }))), 'csv_export_bills');
  }

  // ── Focus + copy ────────────────────────────────────────────────────────────────────────────────
  // The jurisdiction the page is filtered to, if exactly one: a US state, else the sole region.
  const focusState = soleRegion === 'US' && billFilters.state ? billFilters.state : null;
  // The page title names what's shown — "Laws and bills", "Laws and bills · Packaging · California" —
  // so the count line under it needs no scope phrase of its own. 'All' = no region in focus.
  const focusTitle = focusState
    ? STATE_NAMES[focusState] ?? focusState
    : soleRegion
      ? regionLabel(soleRegion)
      : selectedRegions.length > 1
        ? `${selectedRegions.length} regions`
        : 'All';
  // The product filter, when the reader's products and markets are applied: the title's middle part.
  const focusProduct = scopeActive && (scope.streams.length > 0 || scope.materials.length > 0) ? productSummary(scope) : null;
  // Profile page for the jurisdiction in focus — the title's region name links there, and the stat
  // card's figures deep-link into its tabs.
  const profileHref = soleRegion ? jurisdictionHref(soleRegion, focusState) : undefined;
  // Pathways only when one jurisdiction is in focus — they feed the card's next step + deadline.
  const { data: focusPathways = [] } = usePathwaysScoped(
    focusState ? { state: focusState } : { region: soleRegion ?? '' },
    { enabled: !!soleRegion },
  );
  const cityCount = useMemo(
    () => (focusState ? bills.filter(b => b.region === 'US' && isCityOf(b.state, focusState)).length : 0),
    [bills, focusState],
  );

  // Map ↔ table sync: the row (or top-list entry) under the pointer is outlined on whichever map shows.
  const hoverGlobeIds = useMemo(() => {
    if (hoverBill) return globeIdsForBill(hoverBill);
    if (hoverCode && leaderboard.mode === 'regions') return hoverCode === 'US' ? ['840'] : highlightIdsFor(hoverCode);
    return [];
  }, [hoverBill, hoverCode, leaderboard.mode]);
  const hoverStateAbbr = hoverBill
    ? (hoverBill.region === 'US' && hoverBill.state in STATE_NAMES ? hoverBill.state : null)
    : leaderboard.mode === 'us-states' ? hoverCode : null;
  const hoverEuIds = useMemo(() => {
    const code = hoverBill?.region ?? (leaderboard.mode === 'eu-members' ? hoverCode : null);
    return code && (code === 'EU' || code in EU_MEMBERS) ? highlightIdsFor(code) : [];
  }, [hoverBill, hoverCode, leaderboard.mode]);

  const topListName = (code: string) =>
    leaderboard.mode === 'us-states' ? STATE_NAMES[code] ?? code : regionLabel(code);

  const crumbSep = <span aria-hidden className="text-ink-subtle">/</span>;
  const crumbBtn = 'link-quiet text-ink-muted';

  // Stat card for the jurisdiction in focus. Rendered twice: above the list below lg (the sketch's
  // "Poland stat card" — the first thing under the title on a phone), and atop the map column at lg.
  const regionSummary = soleRegion ? (
    <RegionSummary
      profileHref={profileHref}
      pathways={focusPathways}
      cityCount={cityCount}
      name={focusState ? STATE_NAMES[focusState] ?? focusState : regionLabel(soleRegion)}
      kind={
        focusState ? 'US state'
          : soleRegion === 'US' ? 'Federal and state law'
            : soleRegion === 'EU' ? 'EU-wide law'
              : drilledEuMember ? 'National law · EU member state'
                : 'National law'
      }
      bills={tableBills}
      crumbs={
        <>
          <button onClick={() => setRegions([])} className={crumbBtn}>All regions</button>
          {drilledEuMember && (
            <>{crumbSep}<button onClick={() => setRegions(['EU'])} className={crumbBtn}>European Union</button></>
          )}
          {focusState && (
            <>{crumbSep}<button onClick={() => setBillFilters(prev => ({ ...prev, state: '' }))} className={crumbBtn}>United States</button></>
          )}
        </>
      }
      locator={
        soleRegion !== 'US' && soleRegion !== 'EU' && insetHighlightIds.length ? (
          <RegionInsetMap
            highlightIds={insetHighlightIds}
            countsByIso={countsByIso}
            selectedIds={insetHighlightIds}
            height={110}
          />
        ) : undefined
      }
    />
  ) : null;

  // Until the scope is read (the static HTML, and the first client paint) the landing renders, so a
  // crawler or AI tool reading the HTML gets the page (founder, 2026-12-12: it got nav and footer only).
  // A returning reader with saved products is forwarded; HOME_FORWARD_PREPAINT hides the landing for
  // them before it paints, so they don't see it flash on the way to their dashboard.
  if (forwarding && (scopeReady || billLink)) return <div className="min-h-[60vh]" aria-busy="true" />;

  // Doors layout: the landing is the hero, three questions, one sample and a short signup (review,
  // 2026-12-09). The laws table, its filters and the five-field form live on /explore and /about.
  if (DOORS_LAYOUT && !exploreOnly) {
    return (
      <div id="home-landing" className="page pb-12 pt-4">
        <script dangerouslySetInnerHTML={{ __html: HOME_FORWARD_PREPAINT }} />
        <CorpusJsonLd />
        <DoorsHome
          onCheck={() => openScopeEditor('door', 'ops')}
          onBrowse={() => router.push('/explore/')}
        />
        <section aria-label="What Atlas answers" className="border-t border-rule pt-8">
          <QuestionCards
            scope={null}
            bills={bills}
            billsLoading={billsPending}
            onPick={q => { track('cta_click', { entry_source: `home_question_${q}` }); openScopeEditor('door', 'ops'); }}
            action={() => 'Check your products'}
          />
        </section>
        <section aria-labelledby="sample-title" className="mt-10">
          <h2 id="sample-title" className="atlas-heading text-2xl text-ink">A sample result</h2>
          <Link
            href={`${deepDiveHref(SAMPLE_DEEP_DIVE)}?from=home`}
            onClick={() => track('cta_click', { entry_source: 'home_sample_deep_dive', slug: SAMPLE_DEEP_DIVE.slug })}
            className="group mt-3 flex flex-col gap-2 rounded-lg border border-rule bg-raised p-5 transition-colors hover:bg-action-tint sm:flex-row sm:items-center sm:justify-between sm:gap-6"
          >
            <span>
              <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">Product deep dive</span>
              <span className="mt-1 block font-serif text-xl leading-snug text-ink">{SAMPLE_DEEP_DIVE.title}</span>
              <span className="mt-1 block max-w-[70ch] text-sm leading-relaxed text-ink-muted">{SAMPLE_DEEP_DIVE.description}</span>
            </span>
            <span className="shrink-0 text-sm font-semibold text-action">
              Read the deep dive <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
            </span>
          </Link>
        </section>
        <ShortSignup id="updates" className="mt-10 border-t border-rule pt-8" />
      </div>
    );
  }

  return (
    <div className="page pb-8 pt-4">
      {/* schema.org Dataset for the corpus. The bills on this page are fetched client-side, so a
          crawler that doesn't run JS sees an empty frame — this is the machine-readable description
          it gets instead. Pre-rendered into the static HTML at build despite living in a client
          component. See components/seo/CorpusJsonLd. */}
      <CorpusJsonLd />

      {!DOORS_LAYOUT && (
        <HomeDoors onCheck={() => openScopeEditor('check')} onSnapshot={() => setDoorOpen(true)} />
      )}
      {doorOpen && (
        <RequestAccessModal
          plan="bespoke"
          planLabel="a SKU analysis"
          heading="Book a scoping call"
          source="home_snapshot"
          intro="Whether you are the obligated producer in each market you sell in, what each SKU costs you in fees today, what gets restricted next, and which material changes lower your bill. We reply personally to set up a short scoping call; a written scope and fixed fee come before any commitment."
          messagePlaceholder="Your packaging SKUs (format, material, weight), where you sell, and rough annual volumes."
          submitLabel="Get in touch"
          onClose={() => setDoorOpen(false)}
        />
      )}

      {/* Value prop + primary CTA — held back until a signed-out visitor has spent their one free
          question and is reaching for a second (useFreeAskUsed reads the marker /ask writes). One slim
          band, not a hero: the title, search and the first laws still land above the fold beneath it. */}
      {!DOORS_LAYOUT && !user && freeAskUsed && (
        <section className="mb-4 flex flex-col gap-3 rounded-lg border border-rule bg-raised px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-muted">
            <span className="font-serif text-base text-ink">Laws filtered to your business.</span>{' '}
            Set what you make and where you sell; every page filters to it. Free account.
          </p>
          <div className="flex shrink-0 items-center gap-4">
            <button
              type="button"
              onClick={() => { track('cta_click', { entry_source: 'home_band_producer_check' }); openScopeEditor('check'); }}
              className="link-arrow text-xs"
            >
              Producer Check
            </button>
            <button
              onClick={openAuth}
              className="rounded-md bg-ink px-4 py-1.5 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
            >
              Sign up
            </button>
          </div>
        </section>
      )}

      {/* ── Top of page: capped at ~25% of the viewport. One line of title + scoped count beside the
          search field, then ONE toolbar row (region · state · filters · scope · export). Nothing else
          stacks above the table. ── */}
      <header id="atlas" className="scroll-mt-20 border-t border-rule pt-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="min-w-0">
            <h2 className="atlas-type flex flex-wrap items-baseline gap-x-3 text-2xl leading-tight text-ink sm:text-[1.75rem]">
              <span className="atlas-heading">Laws and bills</span>
              {focusProduct && (
                <>
                  <span aria-hidden className="font-sans font-extralight text-ink-subtle">·</span>
                  <span className="region-title-in">{focusProduct}</span>
                </>
              )}
              {focusTitle !== 'All' && <span aria-hidden className="font-sans font-extralight text-ink-subtle">·</span>}
              {focusTitle === 'All' ? null : profileHref ? (
                <Link
                  key={focusTitle}
                  href={profileHref}
                  title={`Open the ${focusTitle} profile`}
                  className="region-title-in underline decoration-rule decoration-1 underline-offset-[6px] transition-colors hover:decoration-ink"
                >
                  {focusTitle}
                </Link>
              ) : (
                <span key={focusTitle} className="region-title-in">{focusTitle}</span>
              )}
            </h2>
            {/* The count IS the definition: "laws and bills" links to the methodology that says what counts
                as one (it replaced a separate "See what we track" link). */}
            <p className="mt-1 text-sm text-ink-muted">
              <span className="font-semibold text-ink tabular-nums">{exploreCount == null ? '…' : fmtCount(exploreCount)}</span>{' '}
              <Link
                href="/methodology/#counts"
                onClick={() => track('cta_click', { entry_source: 'explore_methodology' })}
                className="link-quiet text-ink-muted"
              >
                {eprView ? 'EPR laws and bills' : 'laws and bills'}
              </Link>
              <FreshnessNote className="ml-2" />
            </p>
          </div>

          {/* Search, with the mode inside the field: Filter (live keyword filter, the default) | Ask
              (Enter hands the question to /ask). Never narrower than ~27 characters of input. Still a
              <form> so Enter is a submit, not a page navigation. */}
          <form onSubmit={submitSearch} className="w-full lg:max-w-xl" style={{ viewTransitionName: 'ask-bar' }}>
            <div className="flex h-11 items-center gap-1.5 rounded-lg border border-control bg-raised pl-1 pr-1 transition-colors focus-within:border-action focus-within:ring-1 focus-within:ring-action sm:gap-2 sm:pl-1.5 sm:pr-1.5">
              {/* Ask the Atlas is archived in the doors layout, so the field is a plain filter there. */}
              {!DOORS_LAYOUT && <div role="radiogroup" aria-label="Search mode" className="flex shrink-0 rounded-md bg-surface p-0.5 text-xs font-medium">
                {(['filter', 'ask'] as const).map(m => (
                  <button
                    key={m}
                    type="button"
                    role="radio"
                    aria-checked={searchMode === m}
                    onClick={() => switchSearchMode(m)}
                    className={`rounded px-2 py-1 transition-colors sm:px-2.5 ${
                      searchMode === m ? 'bg-raised text-ink' : 'text-ink-subtle hover:text-ink'
                    }`}
                  >
                    {m === 'filter' ? 'Filter' : 'Ask'}
                  </button>
                ))}
              </div>}
              <input
                value={query}
                onChange={e => onSearchChange(e.target.value)}
                placeholder={searchMode === 'filter' ? `Try: ${SEARCH_EXAMPLES[exampleIdx]}` : 'Ask about circular-economy law'}
                aria-label={searchMode === 'filter' ? 'Filter laws by keyword' : 'Ask the Atlas a question'}
                enterKeyHint={searchMode === 'ask' ? 'send' : 'search'}
                // ≥27 characters of input where there's room; on a phone the field takes what's left after
                // the toggle, so Ask never runs off a 320px screen.
                className="min-w-0 flex-1 bg-transparent text-body text-ink placeholder-ink-subtle focus:outline-none sm:min-w-[27ch]"
              />
              {searchMode === 'ask' ? (
                <button
                  type="submit"
                  disabled={query.trim().length < 3}
                  aria-label="Ask"
                  className="shrink-0 rounded-md bg-action px-2.5 py-1.5 text-sm font-semibold text-bg transition-opacity hover:opacity-90 disabled:opacity-40 sm:px-3"
                >
                  <span className="sm:hidden" aria-hidden>→</span>
                  <span className="hidden sm:inline">Ask</span>
                </button>
              ) : query && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="shrink-0 px-2 text-ink-subtle hover:text-ink"
                >
                  ×
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="mt-2 border-b border-rule">
          <BillFilters
            filters={billFilters}
            onChange={setBillFilters}
            hideSearch
            showRegion
            resinOptions={resinOptions}
            trailing={
              <>
                {!DOORS_LAYOUT && <button
                  onClick={() => { track('cta_click', { entry_source: 'explore_scope' }); openScopeEditor(); }}
                  className="h-8 text-sm text-ink-muted transition-colors hover:text-ink hover:underline underline-offset-2"
                >
                  Add products and markets
                </button>}
                <button
                  onClick={handleExport}
                  disabled={tableBills.length === 0}
                  title={isPro ? undefined : 'Sign in to export (free account)'}
                  className="inline-flex h-8 items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink disabled:text-ink-subtle"
                >
                  {!isPro && <LockIcon className="text-xs" />}
                  Export CSV
                </button>
              </>
            }
          />
        </div>
      </header>

      {/* Active-scope strip (renders only when a personalization scope is set). The doors layout's
          scope bar under the nav already is this strip. */}
      {!DOORS_LAYOUT && <ScopeBar />}

      {/* Facet-bridge notice: what the term matched beyond the literal words, and an offer to make
          it a real filter. Only shown when the bridge actually pulled bills in (facetOnlyCount > 0),
          so it explains a visible difference rather than adding noise. */}
      {searchFacets && facetOnlyCount > 0 && (
        <div className="mt-3 text-sm text-ink-subtle">
          <span className="text-ink-muted">&ldquo;{billFilters.search.trim()}&rdquo;</span>
          {' also matches the '}
          <span className="text-ink-muted">{searchFacets.labels.join(' / ')}</span>
          {' tag — including '}
          <span className="font-semibold text-ink">{fmtCount(facetOnlyCount)}</span>
          {facetOnlyCount === 1 ? ' law that never uses' : ' laws that never use'}
          {' the word (non-English statutes, and framework laws that cover it without naming it).'}
          {' '}
          <button type="button" onClick={applyFacetFilter} className="link-quiet">
            Filter by {searchFacets.labels.join(' / ')} instead
          </button>
        </div>
      )}

      {/* Below lg: the table leads; the map is one tap away. (No map in the doors layout.) */}
      {!DOORS_LAYOUT && <div role="tablist" aria-label="View" className="mt-3 inline-flex rounded-md border border-rule p-0.5 text-sm lg:hidden">
        {(['list', 'map'] as const).map(v => (
          <button
            key={v}
            role="tab"
            aria-selected={mobileView === v}
            onClick={() => setMobileView(v)}
            className={`rounded px-4 py-1 transition-colors ${mobileView === v ? 'bg-ink text-bg' : 'text-ink-muted'}`}
          >
            {v === 'list' ? 'List' : 'Map'}
          </button>
        ))}
      </div>}

      {/* ── Split view: map column (38%) | table (62%). The table starts at the top of the content
          area; the map column holds the overview, the focus summary and the top-10. DOM order puts the
          table first (it's the subject), grid placement puts the map on the left at lg. ── */}
      {/* Doors layout: the globe column, the top list and Headlines & Deadlines are archived; the
          table runs full width and regions are picked in the filter row. */}
      <div className={DOORS_LAYOUT ? 'mt-3 lg:mt-4' : 'mt-3 lg:mt-4 lg:grid lg:grid-cols-[minmax(0,38fr)_minmax(0,62fr)] lg:items-start lg:gap-6'}>
        <section
          ref={lawsRef}
          aria-label="Laws"
          className={DOORS_LAYOUT ? 'min-w-0' : `${mobileView === 'list' ? 'block' : 'hidden'} min-w-0 lg:col-start-2 lg:row-start-1 lg:block`}
        >
          {/* Only fires when live AND snapshot/localStorage all came up empty — otherwise
              last-known data shows with a quiet FreshnessNote instead of a scary banner. */}
          {regionSummary && <div className={DOORS_LAYOUT ? 'mb-3' : 'mb-3 lg:hidden'}>{regionSummary}</div>}
          {billsError && <AlertBanner variant="red" message="Bill data failed to load. Refresh to try again." className="mb-3" />}
          {billsLoading ? (
            <SkeletonList rows={8} />
          ) : variant === 'b' ? (
            <BillDotExplorer bills={tableBills} />
          ) : (
            <BillTable
              bills={tableBills}
              autoPageSize={rowsPerPage}
              pageSizeOptions={ROWS_PER_PAGE_OPTIONS}
              onPageSizeChange={setRowsPerPage}
              onRowHover={setHoverBill}
              urlSync
            />
          )}

          {/* Desktop: Headlines & Deadlines fill the column under the table, beside the globe and the
              top list — the space that used to sit empty — so Explore reads as one screen. Below lg
              the copy at the page foot shows instead. */}
          {!DOORS_LAYOUT && (
            <div className="mt-8 hidden lg:block">
              <HeadlinesDeadlines compact id="hd-title-split" deadlines={<ScopedDeadlineBanner />} />
            </div>
          )}
        </section>

        {!DOORS_LAYOUT && <aside
          aria-label="Map"
          className={`${mobileView === 'map' ? 'block' : 'hidden'} space-y-5 lg:sticky lg:top-4 lg:col-start-1 lg:row-start-1 lg:block`}
        >
          {/* Keyed by selection so the zoom-settle animation replays on every drill in/out. */}
          <div key={soleRegion ?? 'all'} className="region-map-in space-y-4">
            {!soleRegion ? (
              <CoverageGlobe onSelect={pickRegion} highlightIds={hoverGlobeIds} height={340} />
            ) : (
              <>
                {/* Filtering is in place: the table beside this is already narrowed. The summary says
                    where you are and what's there, instead of a full-height map of one country. */}
                {regionSummary}
                {soleRegion === 'US' ? (
                  <StateMap
                    data={mapData}
                    selectedState={billFilters.state || null}
                    highlightState={hoverStateAbbr}
                    onStateClick={pickState}
                    height={300}
                  />
                ) : soleRegion === 'EU' ? (
                  <RegionInsetMap
                    highlightIds={insetHighlightIds}
                    countsByIso={countsByIso}
                    previewIds={hoverEuIds}
                    onCountrySelect={pickRegion}
                    height={300}
                  />
                ) : null}
              </>
            )}
          </div>

          {leaderboard.mode !== 'none' && (
            <JurisdictionTopList
              label={leaderboard.label}
              data={leaderboard.data}
              nameOf={topListName}
              selected={leaderboard.mode === 'us-states' ? billFilters.state || null : soleRegion}
              onHover={setHoverCode}
              // The full Standings board (/states adapts to the selection: the US momentum board, the
              // EU board, or the two-column States|Nations leaderboard by default).
              restHref="/states"
              onSelect={code => (leaderboard.mode === 'us-states' ? pickState(code) : pickRegion(code))}
            />
          )}
        </aside>}
      </div>

      <div className="mt-12 space-y-10">
        {/* Headlines & Deadlines — phones only here; at lg they sit in the split view under the table. */}
        {!DOORS_LAYOUT && (
          <div className="lg:hidden">
            <HeadlinesDeadlines deadlines={<ScopedDeadlineBanner />} />
          </div>
        )}

        {/* Next step — the consultancy ladder, pitched from what the reader told us (relevance lens).
            Replaced the tracker walkthrough when Atlas moved from subscription-first to engagements:
            no scope → the free Producer Check; a stated horizon → the engagement that fits it. */}
        <section className="border-t border-rule pt-8">
          {DOORS_LAYOUT ? (
            // One offer (the SKU analysis); its pitch follows the reader's door (lib/doors).
            <DoorOfferCard
              door={door}
              onEngage={() => { track('cta_click', { entry_source: `home_engagement_${door ?? 'none'}` }); setEngageOpen(true); }}
            />
          ) : (
            <NextStepCard
              scope={scope}
              scopeActive={scopeActive}
              onEngage={() => { track('cta_click', { entry_source: 'home_engagement' }); setEngageOpen(true); }}
              onCheck={() => { track('cta_click', { entry_source: 'home_producer_check' }); openScopeEditor('check'); }}
            />
          )}
        </section>

        {/* Get free updates — the anonymous reader's sign-up. A signed-in reader already has alerts
            (Account → notifications), so asking them for an email again is noise. */}
        {!user && <SubscribeSection className="border-t border-rule pt-8" />}

        {engageOpen && DOORS_LAYOUT && (
          <RequestAccessModal
            plan={DOORS[door ?? 'ops'].offer.plan}
            planLabel={DOORS[door ?? 'ops'].offer.label}
            heading="Book a scoping call"
            source={`home_engagement_${door ?? 'none'}`}
            intro="We reply personally to set up a short scoping call. A written scope comes before any commitment."
            messagePlaceholder="What you make, where you sell, and what decision this is for."
            submitLabel="Get in touch"
            onClose={() => setEngageOpen(false)}
          />
        )}
        {engageOpen && !DOORS_LAYOUT && (
          <RequestAccessModal
            plan="bespoke"
            planLabel="a SKU analysis"
            heading="Book a scoping call"
            source="home_engagement"
            intro="We reply personally to set up a short scoping call. A written scope comes before any commitment."
            messagePlaceholder="What you make, where you sell, and what decision this is for."
            submitLabel="Get in touch"
            onClose={() => setEngageOpen(false)}
          />
        )}

        {/* The site footer's About link sits right below, so the doors layout drops this one (founder, 2026-12-08). */}
        {!DOORS_LAYOUT && (
          <footer className="border-t border-rule pt-6 pb-2 text-center">
            <Link href="/about" className="link-arrow">About Atlas Circular</Link>
          </footer>
        )}
      </div>

      {/* A/B: ask Homepage-B visitors what they think of the new look (self-dismissing, once per device). */}
      {ready && !DOORS_LAYOUT && variant === 'b' && <HomeVariantVote />}
    </div>
  );
}

/**
 * The home page's one offer, chosen by the reader's answers. Unearned offers are left out: nobody is
 * pitched an engagement who said they're just exploring, and scenario modeling is never on the menu
 * (founder, 2026-12-15: it is raised in the conversation).
 */
/** The SKU analysis, pitched for the reader's door (lib/doors). With no door chosen, the ops pitch. */
function DoorOfferCard({ door, onEngage }: { door: ReturnType<typeof useDoor>; onEngage: () => void }) {
  const offer = DOORS[door ?? 'ops'].offer;
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="max-w-2xl text-body text-ink-muted">{offer.pitch}</p>
      <button
        type="button"
        onClick={onEngage}
        className="shrink-0 rounded-md border border-ink px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bg"
      >
        {offer.cta} →
      </button>
    </div>
  );
}

function NextStepCard({
  scope,
  scopeActive,
  onEngage,
  onCheck,
}: {
  scope: Scope;
  scopeActive: boolean;
  onEngage: () => void;
  onCheck: () => void;
}) {
  const markets = [
    ...scope.regions.filter(r => r !== 'US' || scope.states.length === 0).map(regionLabel),
    ...scope.states.map(st => STATE_NAMES[st] ?? st),
  ];
  const where = markets.length === 0 ? '' : markets.length <= 3 ? markets.join(', ') : `${markets.length} regions`;
  const what = scope.streams.length ? scope.streams.map(streamLabel).join(', ').toLowerCase() : '';

  let title: string;
  let body: string;
  let action: React.ReactNode;
  const button = 'shrink-0 rounded-md border border-ink px-5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bg';

  // Either stated horizon gets the same offer: the SKU analysis. Strategy readers are not pitched
  // scenarios; those come up on the call.
  if (scopeActive && (scope.horizon === 'strategy' || scope.horizon === 'compliance')) {
    title = 'Know your exposure down to the SKU';
    body = `Producer status${where ? ` in ${where}` : ' by market'}${what ? ` for ${what}` : ''}, fees per SKU at your volumes, the bans and reuse deadlines coming next, and design changes ranked by savings.`;
    action = <button onClick={onEngage} className={button}>Book a scoping call</button>;
  } else {
    title = "Who's the obligated producer?";
    body = where
      ? `The obligated producer isn't always the brand. See who it is in ${where}, with citations.`
      : "The obligated producer isn't always the brand. A few questions, one at a time, show who it is in each market.";
    action = (
      <button type="button" onClick={onCheck} className={button}>
        Run the Producer Check
      </button>
    );
  }

  return (
    <div className="flex flex-col justify-between gap-4 rounded-lg border border-rule bg-raised px-5 py-4 sm:flex-row sm:items-center sm:px-6 sm:py-5">
      <div className="max-w-2xl">
        <h3 className="font-serif text-lg text-ink">{title}</h3>
        <p className="mt-0.5 text-sm leading-relaxed text-ink-muted">{body}</p>
      </div>
      {action}
    </div>
  );
}

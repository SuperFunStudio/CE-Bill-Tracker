// Thin wrapper around GA4 (gtag). The gtag script + config live in app/layout.tsx; components never
// touch `window.gtag` directly — they call `track()` so event names/usage stay greppable in one place.
//
// PII rule: never pass email, name, or free-text into GA params — GA's terms prohibit it and it bloats
// the property. Send counts, flags, and enums instead.
//
// RESERVED-NAME rule: GA4 treats `source`, `medium`, `campaign`, `campaign_id`, `term` and `content` as
// traffic-attribution parameters. Sending one as an ordinary event param does NOT create a custom
// dimension — it OVERWRITES the visitor's acquisition channel for the whole session. We learned this the
// expensive way: passing a UI label as `source` reported ~135 real Direct/LinkedIn sessions under
// invented sources like "region_instrument_matrix" and "pricing", and the damage isn't reprocessable.
// Prefix instead: entry_source, search_term. `utm_*` names are safe (see lib/attribution).

declare global {
  interface Window {
    gtag?: (command: string, ...args: unknown[]) => void;
    // gtag's queue. Present so track() can install the standard stub when the tag hasn't loaded yet.
    dataLayer?: IArguments[];
  }
}

/**
 * Fire a GA4 event. No-op on the server; on the client it can never be too early.
 *
 * This used to `return` when window.gtag was undefined, which silently dropped every event fired
 * before the tag loaded — in practice the first page_view of most sessions, because RouteAnalytics'
 * mount effect races the gtag script. GA showed 419 session_start users against 104 page_view users.
 *
 * Instead we install gtag's own standard stub (push the arguments object onto dataLayer) when it's
 * missing. gtag/js drains that queue when it finishes loading, so an early event is delayed, not lost,
 * and the ordering of the tag scripts stops mattering.
 */
export function track(event: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  ensureGtag()('event', event, params);
}

function ensureGtag(): NonNullable<Window['gtag']> {
  if (typeof window.gtag !== 'function') {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }
  return window.gtag;
}

/** What a gate decided to do with the visitor. Keep in sync with the `outcome` custom dimension in GA. */
export type GateOutcome = 'sign_in' | 'checkout' | 'pricing' | 'allowed' | 'soft_prompt';

/**
 * A wall was RENDERED — a passive impression, the counterpart to trackGateHit's click.
 *
 * Having both is what turns "nobody upgraded" into "N saw the wall, M acted on it". Without the
 * impression, a drop-off is unattributable: you can't tell a wall nobody reached from a wall everyone
 * reached and declined. Fire this from the wall's mount effect.
 */
export function trackGateShown(gate: string, feature: string): void {
  track('gate_shown', { gate, feature });
}

/**
 * A visitor ACTED at a gate and we decided what to do with them. `gate` is the capability being
 * protected ('pro', or a capability key), `outcome` is what we did about it, and `feature` names the
 * specific CTA so two walls guarding the same capability stay distinguishable.
 *
 * Every gate in the app routes through here so the param names can't drift. That matters more than it
 * looks: GA custom dimensions bind to an exact param name and are NOT retroactive, so a param that's
 * misnamed (or never registered) is data lost permanently, not data you can reprocess later.
 */
export function trackGateHit(gate: string, outcome: GateOutcome, feature: string): void {
  track('gate_hit', { gate, outcome, feature });
}

/**
 * Set GA4 user properties — the "who is this" that segments EVERY event (free vs pro behavior, which
 * org, corporate vs personal). Registered as User-scoped custom dimensions in GA (plan_tier,
 * account_domain, org_name). Undefined/empty values are dropped so we never overwrite a real value
 * with blank. Same PII rule as track(): domain and tier only, never the raw email/name.
 */
export function setUserProperties(props: Record<string, string | undefined | null>): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  const clean: Record<string, string> = {};
  for (const [k, v] of Object.entries(props)) if (v) clean[k] = v;
  if (Object.keys(clean).length) window.gtag('set', 'user_properties', clean);
}

/**
 * Bind the GA4 user_id to the signed-in account (the Firebase uid — a pseudonymous, non-PII id, which
 * GA permits). This is what lets GA/BigQuery stitch a person's events across devices and sessions and
 * attribute a funnel to an account — e.g. the referral loop (this user's shares → the signups they
 * produced). Pass null on sign-out to unbind so a shared browser doesn't blend two accounts.
 */
export function setUserId(uid: string | null): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('set', { user_id: uid ?? null });
}

// --- Traffic classification -----------------------------------------------------------------------
//
// A Nov 2026 review of 90 days of GA found only ~29% of sessions were real outside visitors: 59% were
// headless crawlers, 6% the founder's own devices, 7% corporate email link scanners (Safe Links etc.)
// opening every link in an alert email. GA's UI can't segment on the read-time fingerprints we use in
// scripts/ga4_report.py, so these two signals classify traffic at the source instead.

/** localStorage key marking this device as ours. Read by the gtag shim in app/layout.tsx — keep in sync. */
export const INTERNAL_TRAFFIC_KEY = 'ac_internal_traffic';

/**
 * Tag every GA event from this device with traffic_type='internal', which GA4's built-in "Internal
 * traffic" data filter matches. Persisted so the NEXT page load is tagged from its very first event:
 * the shim in layout.tsx reads the flag synchronously, before session_start/first_visit fire — auth
 * resolves asynchronously and would otherwise miss them.
 *
 * Sticky by design: an admin who signs out on their own laptop is still us. Only `?internal=0` clears it.
 */
export function markInternalTraffic(): void {
  if (typeof window === 'undefined') return;
  try { window.localStorage.setItem(INTERNAL_TRAFFIC_KEY, '1'); } catch { /* storage blocked */ }
  ensureGtag()('set', { traffic_type: 'internal' });
}

export function clearInternalTraffic(): void {
  if (typeof window === 'undefined') return;
  try { window.localStorage.removeItem(INTERNAL_TRAFFIC_KEY); } catch { /* storage blocked */ }
  window.gtag?.('set', { traffic_type: undefined });
}

const HUMAN_SESSION_KEY = 'ac_human_interaction_sent';

/**
 * Fire `human_interaction` once per browser session, on the first real pointer, touch or key input.
 *
 * Crawlers and email link scanners render pages (so they emit page_view, scroll, even "engaged"
 * sessions — scanners dwell long enough to pass GA's 10s test) but never move a pointer or press a key.
 * An audience/segment of "sessions with human_interaction" is therefore the bot-free view GA's own
 * reports can't give us. Scroll is deliberately NOT a trigger: headless crawlers scroll programmatically.
 * `isTrusted` drops script-dispatched synthetic events. Returns a cleanup for the listeners.
 */
export function watchForHumanInteraction(): () => void {
  if (typeof window === 'undefined') return () => {};
  try {
    if (window.sessionStorage.getItem(HUMAN_SESSION_KEY)) return () => {};
  } catch { /* storage blocked — fall through, worst case one event per page load */ }
  if (navigator.webdriver) return () => {}; // self-declared automation never counts as human

  const types = ['pointermove', 'pointerdown', 'touchstart', 'keydown'] as const;
  const onInput = (e: Event) => {
    if (!e.isTrusted) return;
    cleanup();
    try { window.sessionStorage.setItem(HUMAN_SESSION_KEY, '1'); } catch { /* ignore */ }
    const input = e.type === 'keydown' ? 'key' : e.type === 'touchstart' ? 'touch'
      : (e as PointerEvent).pointerType || 'pointer';
    track('human_interaction', { input, seconds_to_input: Math.round(performance.now() / 1000) });
  };
  const cleanup = () => types.forEach((t) => window.removeEventListener(t, onInput, true));
  types.forEach((t) => window.addEventListener(t, onInput, { capture: true, passive: true }));
  return cleanup;
}

/**
 * Human-readable page title per route, so GA4's "page title" report distinguishes every route instead
 * of collapsing them all under the static layout title. Keep in sync with the app/ route folders.
 */
const ROUTE_TITLES: Record<string, string> = {
  '/': 'Bills (Home)',
  '/ask': 'Ask the Atlas',
  '/compliance': 'Compliance & Deadlines',
  '/watchlist': 'Watchlist',
  '/design-guide': 'Design Guide',
  '/states': 'States',
  '/federal': 'Federal',
  '/library': 'My Library',
  '/company': 'Company Impact',
  '/bill': 'Bill Detail',
  '/privacy': 'Privacy Policy',
  '/pricing': 'Pricing',
  '/work-with-us': 'Work with us',
  '/account': 'Account',
  '/about': 'About',
  '/methodology': 'Methodology',
  '/insights': 'Insights',
  '/circular-economy': 'Circular Economy Policies',
  '/studio': 'Studio',
  '/label': 'Regulation Label',
  '/evaluate': 'Evaluate a Bill',
  '/developers': 'Developers',
  '/faq': 'FAQ',
  '/terms': 'Terms',
  '/beta': 'Beta',
  '/admin': 'Admin',
};

export function pageTitleFromPath(pathname: string): string {
  // next.config has trailingSlash:true, so usePathname yields '/pricing/' — strip it so the map hits.
  const path = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  if (ROUTE_TITLES[path]) return ROUTE_TITLES[path];
  // Dynamic per-state pages (/states/ca) — group them under a readable, state-stamped title.
  const stateMatch = path.match(/^\/states\/([a-z]{2})$/i);
  if (stateMatch) return `State: ${stateMatch[1].toUpperCase()}`;
  // Unified jurisdiction profiles (/jurisdictions/us/ca, /jurisdictions/jp/jp) — region/code stamped.
  const jxMatch = path.match(/^\/jurisdictions\/([a-z]{2})\/([a-z]{2})$/i);
  if (jxMatch) return `Jurisdiction: ${jxMatch[1].toUpperCase()}/${jxMatch[2].toUpperCase()}`;
  // Shared research threads (/r/<id>) and published articles (/p/<slug>) — collapse to one title each.
  // The id/slug is per-document, so leaving them raw fragments the report into one row per share.
  if (/^\/r\//.test(path)) return 'Shared Research';
  if (/^\/p\//.test(path)) return 'Published Article';
  return path;
}

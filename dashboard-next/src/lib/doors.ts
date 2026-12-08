// The three doors (founder direction, 2026-12-07): the site is organized by who is reading, not by
// what we happen to have built. Each door names its reader, the pages that serve them, and the
// engagement it leads to. One shared hook ("Choose your product and set your scope") opens every door.
//
// Behind a build flag while it's tested on the dev site: NEXT_PUBLIC_SITE_LAYOUT=doors. With the flag
// off (prod today) nothing here changes the site. Plain data, no hooks: the sitemap (server) imports
// it. The reader's door lives in lib/doorChoice (client only).

export const DOORS_LAYOUT = process.env.NEXT_PUBLIC_SITE_LAYOUT === 'doors';

export type DoorId = 'ops' | 'policy' | 'design';
export const DOOR_IDS: DoorId[] = ['ops', 'policy', 'design'];

export interface DoorPage {
  href: string;
  label: string;
  /** Inline-bar label when the full one is long. */
  short?: string;
  /** Sibling routes that keep this item active. */
  altPaths?: string[];
}

export interface Door {
  id: DoorId;
  /** Who it's for, as the reader would say it. */
  audience: string;
  /** Short name for the nav switcher. */
  short: string;
  headline: string;
  subhead: string;
  /** The landing slide's line under the headline, after "Atlas Circular tracks N … in Y regions." */
  pitch: string;
  /** Where the door lands once the scope is set, and that page's name for the last button. */
  landing: string;
  landingLabel: string;
  /** The scope questions the door asks; product is optional where `productOptional`. */
  productOptional: boolean;
  /** The engagement this door leads to. */
  offer: { plan: 'snapshot' | 'outlook'; label: string; pitch: string; cta: string };
}

/** The site's pages, in nav order. One flat list for every reader (founder, 2026-12-07: a per-door nav
 *  was more confusing than helpful). The door now only picks the reading of the dashboard. Rankings is a
 *  tab on Insights and court cases (Federal Actions) a tab on Upcoming Deadlines, so neither is listed. */
export const SITE_PAGES: DoorPage[] = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/explore', label: 'Explore' },
  { href: '/producer-check', label: 'Producer Check' },
  { href: '/compliance', label: 'Upcoming Deadlines', short: 'Deadlines', altPaths: ['/federal'] },
  { href: '/insights', label: 'Insights', altPaths: ['/states'] },
  { href: '/design-guide', label: 'Design Guide' },
];

export const DOORS: Record<DoorId, Door> = {
  ops: {
    id: 'ops',
    audience: 'Operations, supply chain and finance',
    short: 'Ops & finance',
    headline: 'See which EPR rules affect your products.',
    subhead: 'Stay ahead of advancing deadlines: who pays, how much and by when, market by market.',
    pitch: 'For operations and finance teams, see the fees your products have in the markets you sell in.',
    landing: '/dashboard',
    landingLabel: 'my dashboard',
    productOptional: false,
    offer: {
      plan: 'snapshot',
      label: 'an Exposure Snapshot',
      pitch: 'Confirm who owes for your products in one market, with fee estimates for your volumes.',
      cta: 'Get an Exposure Snapshot',
    },
  },
  policy: {
    id: 'policy',
    audience: 'Sustainability, policy and compliance',
    short: 'Policy & compliance',
    headline: 'Understand how regions are enabling a circular economy.',
    subhead: 'Trends, rankings, deadlines and court cases across every region we track, each linked to its source.',
    pitch: 'For sustainability and compliance teams, track deadlines and policy shifts tailored to your products and the markets you sell in.',
    landing: '/dashboard',
    landingLabel: 'my dashboard',
    productOptional: true,
    offer: {
      plan: 'outlook',
      label: 'a country deep dive',
      pitch: 'A country deep dive: where the rules stand today, what is pending, and three scenarios for the next 3–5 years.',
      cta: 'Scope a country deep dive',
    },
  },
  design: {
    id: 'design',
    audience: 'Design and engineering',
    short: 'Design & engineering',
    headline: 'Translate policy into design requirements.',
    subhead: 'What the rules ask of your materials and formats, which design changes lower your fees, and where they bite first.',
    pitch: 'For design and engineering teams, develop products and packaging that take advantage of eco-modulation in the markets you sell in.',
    landing: '/dashboard',
    landingLabel: 'my dashboard',
    productOptional: false,
    offer: {
      plan: 'snapshot',
      label: 'a design Snapshot',
      pitch: 'The design levers for your product in one market, and a product deep dive like our cups review: bans, fees and thresholds by material.',
      cta: 'Get a design Snapshot',
    },
  },
};

/** The line every door shares. */
export const DOOR_HOOK = 'Customize Atlas Circular to your products and the markets you sell in.';

/** Pages whose content follows the reader's scope. Each shows the scope inline, in its own body
 *  (founder, 2026-12-08: the fixed bar under the nav didn't work): Explore merges it into its filter
 *  row; Dashboard, Deadlines, Producer Check and the Design Guide carry it under their headings.
 *  Everywhere else (the landing, Insights, profiles, bill pages) the region selection is the page's
 *  own, so a scope the page doesn't show never filters it. */
const SCOPE_PATHS = ['/explore', '/dashboard', '/compliance', '/producer-check', '/design-guide'];

const trimSlash = (p: string) => (p.length > 1 ? p.replace(/\/$/, '') : p);

export function readsScope(pathname: string | null | undefined): boolean {
  if (!DOORS_LAYOUT || !pathname) return false;
  return SCOPE_PATHS.includes(trimSlash(pathname));
}

/** Pages outside the three doors: admin-only in the doors layout (code kept, so they can come back).
 *  Bill pages, jurisdiction profiles, account, legal and the engagement pages stay public. */
export const ARCHIVED_PREFIXES = ['/ask', '/studio', '/evaluate', '/label', '/company', '/circular-economy', '/beta', '/developers'];

export function isArchivedPath(pathname: string | null | undefined): boolean {
  if (!DOORS_LAYOUT || !pathname) return false;
  return ARCHIVED_PREFIXES.some(p => pathname === p || pathname.startsWith(`${p}/`));
}

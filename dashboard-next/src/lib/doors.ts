// The three doors (founder direction, 2026-12-07): the site is organized by who is reading, not by
// what we happen to have built. Each door names its reader, the pages that serve them, and the
// engagement it leads to. One shared hook ("Choose your product and set your scope") opens every door.
//
// Behind a build flag while it's tested on the dev site: NEXT_PUBLIC_SITE_LAYOUT=doors. With the flag
// off (prod today) nothing here changes the site. No 'use client': the sitemap (server) reads the
// archive list; useDoor is only called from client components.
import { useSyncExternalStore } from 'react';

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
  /** Where the door lands once the scope is set, and that page's name for the last button. */
  landing: string;
  landingLabel: string;
  pages: DoorPage[];
  /** The scope questions the door asks; product is optional where `productOptional`. */
  productOptional: boolean;
  /** The engagement this door leads to. */
  offer: { plan: 'snapshot' | 'outlook'; label: string; pitch: string; cta: string };
}

const EXPLORE: DoorPage = { href: '/', label: 'Explore' };
const DEADLINES: DoorPage = { href: '/compliance', label: 'Upcoming Deadlines', short: 'Deadlines' };

export const DOORS: Record<DoorId, Door> = {
  ops: {
    id: 'ops',
    audience: 'Operations, supply chain and finance',
    short: 'Ops & finance',
    headline: 'See which EPR rules affect your products.',
    subhead: 'Stay ahead of advancing deadlines: who pays, how much and by when, market by market.',
    landing: '/producer-check',
    landingLabel: 'my fees and obligations',
    pages: [EXPLORE, { href: '/producer-check', label: 'Fees & obligations', short: 'Fees' }, DEADLINES],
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
    landing: '/insights',
    landingLabel: 'Insights',
    pages: [
      EXPLORE,
      { href: '/insights', label: 'Insights' },
      { href: '/states', label: 'Rankings' },
      DEADLINES,
      { href: '/federal', label: 'Court cases' },
    ],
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
    landing: '/design-guide',
    landingLabel: 'the Design Guide',
    pages: [EXPLORE, { href: '/design-guide', label: 'Design Guide' }],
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
export const DOOR_HOOK = 'Choose your product and set your scope to get started.';

/** Pages outside the three doors: admin-only in the doors layout (code kept, so they can come back).
 *  Bill pages, jurisdiction profiles, account, legal and the engagement pages stay public. */
export const ARCHIVED_PREFIXES = ['/ask', '/studio', '/evaluate', '/label', '/company', '/circular-economy', '/beta'];

export function isArchivedPath(pathname: string | null | undefined): boolean {
  if (!DOORS_LAYOUT || !pathname) return false;
  return ARCHIVED_PREFIXES.some(p => pathname === p || pathname.startsWith(`${p}/`));
}

// ── The reader's door ─────────────────────────────────────────────────────────────────────────────
// Kept on this device only for the dev test. If the doors stick, it becomes a scope column
// (anon_scope + account settings) like streams and horizon.
const KEY = 'atlas-door';
const EVENT = 'atlas-door-change';

function read(): DoorId | null {
  if (typeof window === 'undefined') return null;
  const v = window.localStorage.getItem(KEY);
  return v === 'ops' || v === 'policy' || v === 'design' ? v : null;
}

export function setDoor(id: DoorId | null) {
  if (typeof window === 'undefined') return;
  if (id) window.localStorage.setItem(KEY, id);
  else window.localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener('storage', cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener('storage', cb);
  };
}

/** The door this reader chose, or null. Server render (and the static HTML) always sees null. */
export function useDoor(): DoorId | null {
  return useSyncExternalStore(subscribe, read, () => null);
}

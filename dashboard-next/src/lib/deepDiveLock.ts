import { SAMPLE_DEEP_DIVE } from '@/content/deepDives/meta';

// Deep-dive password screen (founder, 2026-12-10): a SOFT gate. The site is a static export, so the dive
// text is still in the page source; the screen keeps casual visitors and search engines out, not a
// determined reader. One shared password, kept in Secret Manager (DEEP_DIVE_PASSWORD). next.config.mjs
// hashes it at build time, so only the salted hash ships, never the password. Changing it = update the
// secret and redeploy; anyone who unlocked with the old one is asked again.
//
// The site's own "See a sample" links (sampleDeepDiveHref) add ?sample=1, which opens the SAMPLE dive only,
// for that visit only, without the password: it marks that one <article data-dd-open>, never <html>,
// so client-side navigation to another dive still meets the screen, and nothing is stored.

/** Salted SHA-256 of the password, inlined at build time. Empty in `next dev` without a password = no gate. */
export const DEEP_DIVE_KEY = process.env.NEXT_PUBLIC_DEEP_DIVE_KEY ?? '';

/** localStorage entry holding the key once a visitor has unlocked, so they aren't asked again. */
export const DEEP_DIVE_STORAGE = 'atlas-deep-dive-key';

/** Attribute set on <html> while unlocked; globals.css shows or hides the gated parts from it. */
export const DEEP_DIVE_UNLOCKED_ATTR = 'data-dd-unlocked';

/** Set on one dive's <article> when a sample link opened it. */
export const DEEP_DIVE_OPEN_ATTR = 'data-dd-open';

/** True when this page load came from a "See a sample" link to this (the sample) dive. */
export function isSampleVisit(slug: string, search: string): boolean {
  return slug === SAMPLE_DEEP_DIVE.slug && new URLSearchParams(search).get('sample') === '1';
}

/** Must match deepDiveKey() in next.config.mjs. */
export const DEEP_DIVE_SALT = 'atlas-deep-dive:';

export async function hashDeepDivePassword(password: string): Promise<string> {
  const bytes = new TextEncoder().encode(DEEP_DIVE_SALT + password.trim());
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
}

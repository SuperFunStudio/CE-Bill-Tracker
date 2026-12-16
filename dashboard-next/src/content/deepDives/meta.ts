// Listing details for each deep dive, kept apart from the article bodies so the dashboard and the
// index page don't ship the full text.
import type { DeepDiveMeta } from './types';

export const CUPS_META: DeepDiveMeta = {
 "slug": "cups",
 "title": "Cups, single-use and reusable: product and material deep dive",
 "short": "Cups, single-use and reusable",
 "description": "Which bans, per-cup charges, producer fees and reuse duties reach drink cups, by material (PE- and PLA-coated paper, PP, PET, foam) and market, from reusable-cup offers and own-cup fills to event and dine-in rules, with dates to 2032.",
 "published": "2026-12-10"
};

export const BAGS_META: DeepDiveMeta = {
 "slug": "bags",
 "title": "Carryout bags: product and material deep dive",
 "short": "Carryout bags",
 "description": "Which bans, per-bag charges, levies and producer fees reach takeout bags in 200 jurisdictions, region by region, by material (thin and thick film, kraft paper, non-woven, compostable), with how producers comply, end-of-life rules, and dates to 2030.",
 "published": "2026-12-10"
};

export const TRANSIT_META: DeepDiveMeta = {
 "slug": "transit",
 "title": "Transit packaging: product and material deep dive",
 "short": "Pallets, drums and stretch film",
 "description": "Which reuse mandates, producer fees and taxes reach pallets, drums and stretch film in 200 jurisdictions, region by region, with who businesses join or pay for B2B packaging, end-of-life rules, and dates to 2040.",
 "published": "2026-12-09"
};

export const ELECTRONICS_META: DeepDiveMeta = {
 "slug": "electronics",
 "title": "Electronics: product and material deep dive",
 "short": "Electronics and e-waste",
 "description": "Which take-back laws, recycling fees and hazardous-substance rules reach which electronic products in 189 jurisdictions, from TVs and laptops to phones, appliances, solar panels, vapes and e-bikes, and how each market draws its scope, with dates to 2030.",
 "published": "2026-12-12"
};

export const WRAPS_META: DeepDiveMeta = {
 "slug": "wraps-and-dip-cups",
 "title": "Wraps and dip cups: product and material deep dive",
 "short": "Wraps, dip cups, lids and sachets",
 "description": "How laws define grease-proof food wraps, dip cups, lids and sauce sachets, and which PFAS limits, single-use bans, per-item charges, producer fees and reuse duties reach them in 188 jurisdictions, region by region, with how producers comply, end-of-life rules, and dates to 2032.",
 "published": "2026-12-15"
};

/** Every published product deep dive, newest first. */
export const DEEP_DIVES: DeepDiveMeta[] = [WRAPS_META, ELECTRONICS_META, CUPS_META, TRANSIT_META, BAGS_META];

export const deepDiveHref = (d: Pick<DeepDiveMeta, 'slug'>) => `/deep-dives/${d.slug}/`;

/** The one the dashboard shows as the sample. */
export const SAMPLE_DEEP_DIVE = CUPS_META;

/** The site's "See a sample" links. ?sample=1 opens the sample dive past the password screen for that
 *  visit only (lib/deepDiveLock.ts); a bare link to the same page, like the one Share copies, still asks. */
export const sampleDeepDiveHref = (from: string) =>
  `${deepDiveHref(SAMPLE_DEEP_DIVE)}?sample=1&from=${encodeURIComponent(from)}`;

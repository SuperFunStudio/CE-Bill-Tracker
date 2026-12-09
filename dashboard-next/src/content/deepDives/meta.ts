// Listing details for each deep dive, kept apart from the article bodies so the dashboard and the
// index page don't ship the full text.
import type { DeepDiveMeta } from './types';

export const CUPS_META: DeepDiveMeta = {
 "slug": "cups",
 "title": "Single-use cups: product and material deep dive",
 "short": "Single-use cups",
 "description": "Which bans, per-cup charges and producer fees reach single-use cups, by material (PE- and PLA-coated paper, PP, PET, foam) and market, with dates to 2032.",
 "published": "2026-12-04"
};

export const BAGS_META: DeepDiveMeta = {
 "slug": "bags",
 "title": "Carryout bags: product and material deep dive",
 "short": "Carryout bags",
 "description": "Which bans, per-bag charges and producer fees reach takeout bags, by material (thin and thick film, kraft paper, non-woven, compostable) and market, with dates to 2032.",
 "published": "2026-12-08"
};

/** Every published product deep dive, newest first. */
export const DEEP_DIVES: DeepDiveMeta[] = [BAGS_META, CUPS_META];

export const deepDiveHref = (d: Pick<DeepDiveMeta, 'slug'>) => `/deep-dives/${d.slug}/`;

/** The one the dashboard shows as the sample. */
export const SAMPLE_DEEP_DIVE = CUPS_META;

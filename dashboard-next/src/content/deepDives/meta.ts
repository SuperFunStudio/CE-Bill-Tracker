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

export const PRODUCER_RULES_META: DeepDiveMeta = {
 "slug": "strong-producer-rules",
 "title": "What makes a producer rule strong: a policy briefing on 1,816 enacted laws",
 "short": "What makes a producer rule strong",
 "description": "Which circular-economy laws bind producers with clear duties, numbers, dates, money, proof and penalties, and which leave room to wait or ignore. Scored across 234 jurisdictions, by instrument, region and material, with lessons for drafting new law.",
 "published": "2026-12-21",
 "kind": "briefing",
 "alternate": { "slug": "reglas-fuertes-productores", "label": "Versión en español" }
};

/** The Spanish edition of the briefing, written for officials in Mexico. Linked from the English page, not
 *  listed on the (English) index. */
export const PRODUCER_RULES_ES_META: DeepDiveMeta = {
 "slug": "reglas-fuertes-productores",
 "title": "Qué hace fuerte a una obligación para productores: nota de política pública sobre 1,816 leyes vigentes",
 "short": "Qué hace fuerte a una obligación para productores",
 "description": "Qué leyes de economía circular obligan a los productores con obligaciones claras, cifras, plazos, dinero, evidencia y sanciones, y cuáles dejan margen para esperar o ignorar. Calificadas en 234 jurisdicciones, por instrumento, región y material, con lecciones para redactar nuevas leyes.",
 "published": "2026-12-21",
 "lang": "es",
 "kind": "briefing",
 "alternate": { "slug": "strong-producer-rules", "label": "English version" }
};

export const REUSE_ECON_META: DeepDiveMeta = {
 "slug": "reusable-cup-economics",
 "title": "Reusable takeaway cups in Europe: who pays for the system",
 "short": "Reusable cup systems: who pays",
 "description": "How Europe's reusable takeaway cup systems are paid for: what operators charge restaurants, what customers pay in deposits and late fees, which cities pay restaurants' fees or tax disposables, how French producers fund reuse through EPR, and what a reusable serving costs against single-use. Every figure from a primary source.",
 "published": "2026-12-21",
 "kind": "briefing"
};

/** Every published product deep dive, newest first. */
export const DEEP_DIVES: DeepDiveMeta[] = [REUSE_ECON_META, PRODUCER_RULES_META, WRAPS_META, ELECTRONICS_META, CUPS_META, TRANSIT_META, BAGS_META];

export const deepDiveHref = (d: Pick<DeepDiveMeta, 'slug'>) => `/deep-dives/${d.slug}/`;

/** The one the dashboard shows as the sample. */
export const SAMPLE_DEEP_DIVE = CUPS_META;

/** The site's "See a sample" links. ?sample=1 opens the sample dive past the password screen for that
 *  visit only (lib/deepDiveLock.ts); a bare link to the same page, like the one Share copies, still asks. */
export const sampleDeepDiveHref = (from: string) =>
  `${deepDiveHref(SAMPLE_DEEP_DIVE)}?sample=1&from=${encodeURIComponent(from)}`;

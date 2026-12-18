// Single source of truth for how Atlas Circular is sold (copy only — capabilities live in
// app/api/auth.py PLAN_CAPS, checkout in app/api/billing.py).
//
// Direction (2026-11-26, "Atlas Circular 2.0"): Atlas is an intelligence-led consultancy with
// productised outputs, and the data platform is the engine and shop window rather than the revenue
// line. So the public site no longer quotes prices: /work-with-us ("Work with us"; /pricing redirects
// there) lists the engagements and the data-access options, and every paid path is a conversation.
// Each engagement is priced as a fixed fee in its written scope.
//
// What did NOT change: existing subscribers, Stripe checkout and the in-app Pro gates all still work.
// Only the public price copy is gone.

// First-paint fallback for pages that render the live region count from corpus data.
// 56 = distinct Bill.region values with law in force in the 2026-12-01 snapshot (bills.json).
export const REGION_COUNT_FALLBACK = 56;

// Plan names still used by the account page, the FAQ and the in-app gates.
export const PRO = { name: 'Pro', label: 'Professional' };
export const STUDENT = { label: 'Student' };
export const RESEARCH = { label: 'Researcher' };

export const WORK_HEADER = {
  title: 'Work with us',
  tagline: 'Atlas Circular data, applied to your SKUs.',
  lede:
    'Our public site maps packaging and e-waste laws across 200 jurisdictions. In a custom engagement, we ' +
    'apply those same primary-source statutes, fee schedules and deadlines to your bill of materials, so ' +
    'you know what each SKU costs you today, what gets restricted next, and which material changes lower ' +
    'your bill.',
};

/** The one offer shown to prospects (founder, 2026-12-15). It replaced the Exposure Estimate / Priority
 *  Markets Outlook pair: the Outlook's 3–5 year scenarios are unproven, and scenario modeling is better
 *  raised in a conversation than sold off a menu. What's listed is what we can deliver today. Leads arrive
 *  tagged 'bespoke' (app/api/access.py _VALID_PLANS); the snapshot/outlook/design/retainer slugs stay
 *  valid in the backend for old links and existing leads. */
export interface OfferItem {
  /** Bold lead-in. */
  title: string;
  body: string;
}

export const BESPOKE_OFFER = {
  interest: 'bespoke' as const,
  label: 'Bespoke SKU analysis',
  title: 'Know your exposure down to the SKU',
  intro:
    'Every engagement is scoped around the markets you sell in and the packaging or product decisions on ' +
    'your desk. You get:',
  items: [
    {
      title: 'Producer status by market',
      body: 'Whether you are the legally obligated producer in each jurisdiction, with a link to the exact statute.',
    },
    {
      title: 'SKU-level fee exposure',
      body:
        'Current EPR fees and per-unit taxes calculated for your actual materials, weights and volumes, ' +
        'plus published rate increases already on the calendar.',
    },
    {
      title: 'Bans and reuse deadlines',
      body:
        'Every restriction hitting your portfolio next, from single-use bans to mandatory reuse quotas, ' +
        'with effective dates.',
    },
    {
      title: 'Design levers ranked by savings',
      body:
        'Concrete material or format swaps that move a SKU out of a high-fee tier or restricted category, ' +
        'with sources on every row.',
    },
  ] as OfferItem[],
  proofLabel: 'Proof of method',
  /** Names the sample dive (SAMPLE_DEEP_DIVE in content/deepDives/meta.ts): change both together. */
  proofLink: 'See a sample deep dive: cups across 200 jurisdictions',
  cta: 'Book a scoping call',
};

/** How an engagement starts. Three steps, stated plainly, so "get in touch" has a known next step. */
export const ENGAGEMENT_STEPS = [
  { title: 'A scoping call', body: 'Tell us what you make, where you sell, and the decision you are facing.' },
  {
    title: 'A written scope',
    body: 'Exact markets, SKUs, deliverables, timeline and fixed fee, before you commit to anything.',
  },
  {
    title: 'The work',
    body:
      'Primary-source research built on our 200-jurisdiction corpus, with every figure cited and labeled ' +
      'by how it was derived.',
  },
];

/** Prompt for the request form's message box when the lead came from an engagement CTA: the three
 *  intake questions from the 2.0 plan, so the first reply can already be a scope. */
export const ENGAGEMENT_MESSAGE_PROMPT =
  'What you make, where you sell, and whether this is for this year’s compliance or a multi-year strategy.';

/** No client case studies on the site (founder, 2026-12-08): one needs the client's approval, which comes
 *  only after the project is finished. The anonymized quick-service engagement was removed from /about. */

/** Data licensing: the one data offer left on the page (a different buyer, a platform rather than a
 *  brand). Self-serve tiers are not advertised; existing subscribers keep their plans. */
export const DATA_LICENSING = {
  // CC BY 4.0 since 2026-12-18 (founder): the data is free to reuse with credit, so this strip offers
  // bulk delivery, not a license. See /data-license.
  title: 'Bulk data',
  blurb:
    'The Atlas data (statuses, deadlines, fee schedules and classifications across 200 jurisdictions) ' +
    'is free to reuse under CC BY 4.0. If you need all of it inside your own systems, we can deliver ' +
    'it in bulk.',
  cta: 'Ask for bulk access',
};

// "Fair questions": shown on /methodology. Counts are injected from live corpus data so an answer
// about scale can't quietly go stale.
export const FAIR_QUESTIONS = {
  title: 'Common questions',
  items: ({ measures, regions }: { measures: string; regions: number }) => [
    {
      q: `How does a small team cover ${regions} regions?`,
      a:
        `Regions that publish a legislative API are ingested through it; elsewhere, filings are collected ` +
        `individually. The corpus is ${measures} measures, not a claim of completeness, and each one links ` +
        `to its source document.`,
    },
    {
      q: 'What does the language model do?',
      a:
        'The database computes; the model only writes. Counts, dates and aggregates are exact database ' +
        'queries. The model summarizes passages from measures the search has already matched, and cannot ' +
        'report that nothing exists when the matched set is not empty. Each claim links to its source filing.',
    },
    {
      q: 'How is a client engagement different from the free data?',
      a:
        'The free data shows which rules exist. An engagement applies them to specific products: who the ' +
        "obligated producer is, the cost per SKU at the client's volumes, which restrictions come next and " +
        'which design changes lower the bill. Each figure is labeled sourced, estimated or illustrative.',
    },
    {
      q: "What if a region I need isn't covered?",
      a:
        `Use the region request link under Coverage limits. Coverage grew from the US alone to ${regions} ` +
        `regions in months, and client work sets which regions come next.`,
    },
  ],
};

/** CTA label for unlocking Pro from an in-app gate. Leads to Stripe Checkout (no trial period). */
export function upgradeLabel(): string {
  return 'Get Pro access →';
}

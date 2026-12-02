// Single source of truth for how Atlas Circular is sold (copy only — capabilities live in
// app/api/auth.py PLAN_CAPS, checkout in app/api/billing.py).
//
// Direction (2026-11-26, "Atlas Circular 2.0"): Atlas is an intelligence-led consultancy with
// productised outputs, and the data platform is the engine and shop window rather than the revenue
// line. So the public site no longer quotes prices: /pricing ("Work with Atlas") lists the engagements
// and the data-access options, and every paid path is a conversation. Prices come back once the
// Snapshot/Outlook rates are settled.
//
// What did NOT change: existing subscribers, Stripe checkout and the in-app Pro gates all still work.
// Only the public price copy is gone.

/** A feature bullet. Usually a plain string; the object form marks the one bullet in a list that is the
 *  reason to buy, and renders at full text weight against its muted neighbours. One per list. */
export type Feature = string | { text: string; emphasis: true };
export const featureText = (f: Feature) => (typeof f === 'string' ? f : f.text);
export const featureEmphasis = (f: Feature) => typeof f !== 'string';

// First-paint fallback for pages that render the live region count from corpus data.
// 56 = distinct Bill.region values with law in force in the 2026-12-01 snapshot (bills.json).
export const REGION_COUNT_FALLBACK = 56;

// Plan names still used by the account page, the FAQ and the in-app gates.
export const PRO = { name: 'Pro', label: 'Professional' };
export const STUDENT = { label: 'Student' };
export const RESEARCH = { label: 'Researcher' };

export const WORK_HEADER = {
  title: 'Work with Atlas',
  tagline: 'Regulatory outlooks and design guidance for brands',
  lede:
    'Which rules apply in each region, what they cost and which design changes respond. Built on the ' +
    'same primary-source corpus that is free to explore on this site.',
};

/** The engagement ladder shown to prospects. `interest` is the access-request plan slug
 *  (app/api/access.py _VALID_PLANS), so each lead arrives tagged with the engagement that prompted it.
 *
 *  Only the two first-contact rungs are listed. Design work and the refresh retainer are follow-ons,
 *  raised in the conversation after a Snapshot/Outlook scoping, not advertised to cold visitors: we
 *  don't yet have the trust or pipeline to sell them off a page, and every extra card is noise to a
 *  prospect deciding whether Atlas is relevant to them. (Their plan slugs stay valid in the backend.) */
export type EngagementInterest = 'snapshot' | 'outlook';
export interface Engagement {
  interest: EngagementInterest;
  label: string;
  title: string;
  /** One-line shape of the work: scope, duration, format. */
  shape: string;
  who: string;
  features: Feature[];
  cta: string;
  /** The lead card is drawn with the accent border. */
  lead?: boolean;
}

export const ENGAGEMENTS: Engagement[] = [
  {
    interest: 'snapshot',
    label: 'Exposure Snapshot',
    title: 'One region, applied to your products',
    shape: 'One country or product category · about two weeks · credited toward an Outlook',
    who: 'For teams that need a defensible answer before a wider study.',
    features: [
      { text: 'Whether you are the obligated producer, and why', emphasis: true },
      'Current obligations and the next deadline',
      'Cost basis, with a range for your volumes',
      'Top three risks and one design lever, with sources',
    ],
    cta: 'Discuss a Snapshot',
  },
  {
    interest: 'outlook',
    label: 'Priority Markets Outlook',
    title: 'Rule outlook for the regions you sell in',
    shape: 'Up to five countries · today vs. a 3–5 year view',
    who: 'For strategy, sustainability and packaging leads planning redesigns ahead of the rules.',
    features: [
      'Everything in the Snapshot, for each region',
      { text: 'Three scenarios per country, built from named open decisions', emphasis: true },
      'Exposure ranges today vs. 3–5 years, split by who pays',
      'Design implications for your SKUs, ranked by savings',
      'Dated signals to watch, and what triggers a refresh',
    ],
    cta: 'Scope an Outlook',
    lead: true,
  },
];

/** How an engagement starts. Three steps, stated plainly, so "get in touch" has a known next step. */
export const ENGAGEMENT_STEPS = [
  { title: 'A scoping call', body: 'What you make, where you sell, and the decision you are facing.' },
  { title: 'A written scope', body: 'Regions, deliverables, timeline and fee, before any commitment.' },
  { title: 'The work', body: 'Primary-source research, with every figure labeled by how it was derived.' },
];

/** Prompt for the request form's message box when the lead came from an engagement CTA: the three
 *  intake questions from the 2.0 plan, so the first reply can already be a scope. */
export const ENGAGEMENT_MESSAGE_PROMPT =
  'What you make, where you sell, and whether this is for this year’s compliance or a multi-year strategy.';

/** The one client case study, anonymized (revision plan §12 F). The client is not named anywhere on
 *  the site; the engagement was still running when this was written (2026-12-02), so it describes the
 *  work, not results. Shown on /about and /pricing. */
export const CASE_STUDY = {
  client: 'A major quick-service restaurant group',
  status: 'Engagement in progress',
  body:
    'Atlas research supports deep dives on the client’s priority countries: pending and enacted ' +
    'legislation, party alignment and opposition, and available data on how enacted laws are ' +
    'implemented. The deep dives inform scenarios that show which packaging SKUs carry the most ' +
    'exposure to fees and penalties.',
};

/** Data licensing: the one data offer left on the page (a different buyer, a platform rather than a
 *  brand). Self-serve tiers are not advertised; existing subscribers keep their plans. */
export const DATA_LICENSING = {
  title: 'Data licensing',
  blurb:
    'The full corpus as a licensed feed (bills, statuses, deadlines, fee schedules and classifications) ' +
    'for compliance platforms, ESG tools and research teams that need it inside their own systems.',
  cta: 'Discuss licensing',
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
      q: 'Who is behind Atlas?',
      a:
        'Atlas was developed by Kenny Arnold, a circular economy strategist and product designer. He was ' +
        'previously a Senior Manager at the Ellen MacArthur Foundation and holds an MA in Design Products ' +
        'from the Royal College of Art.',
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
        "obligated producer is, the cost at the client's volumes, where the rules are heading and which " +
        'design changes respond. Each figure is labeled sourced, estimated or illustrative.',
    },
    {
      q: "What if a region I need isn't covered?",
      a:
        `Use the region request link under Coverage limits. Coverage grew from the US alone to ${regions} ` +
        `regions in months; client work sets the order.`,
    },
  ],
};

/** CTA label for unlocking Pro from an in-app gate. Leads to Stripe Checkout (no trial period). */
export function upgradeLabel(): string {
  return 'Get Pro access →';
}

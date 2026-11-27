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
export const REGION_COUNT_FALLBACK = 37;

// Plan names still used by the account page, the FAQ and the in-app gates.
export const PRO = { name: 'Pro', label: 'Professional' };
export const STUDENT = { label: 'Student' };
export const RESEARCH = { label: 'Researcher' };

export const WORK_HEADER = {
  title: 'Work with Atlas',
  tagline: 'Know where the rules are heading, and what to design for',
  lede:
    'Bad design costs more, or soon will, in certain markets. We help brands see which rules will ' +
    'bite where, what they will cost, and which design changes respond to them, built on the same ' +
    'primary-source corpus you can explore free on this site.',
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
    title: 'One market, read for your products',
    shape: 'One country or product category · about two weeks · credited toward an Outlook',
    who: 'For teams that need a fast, defensible answer before committing to a wider study.',
    features: [
      { text: 'Are you the producer there, and why', emphasis: true },
      'What binds today and the next hard deadline',
      'Cost basis, with a range for your volumes',
      'Top three risks and one design lever, with sources',
    ],
    cta: 'Discuss a Snapshot',
  },
  {
    interest: 'outlook',
    label: 'Priority Markets Outlook',
    title: 'Where the rules are heading in the markets you sell in',
    shape: 'Up to five countries · today vs. a 3–5 year view',
    who: 'For strategy, sustainability and packaging leads planning redesigns ahead of the rules.',
    features: [
      'Everything in the Snapshot, for each market',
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
  { title: 'A written scope', body: 'Markets, deliverables, timeline and fee, before any commitment.' },
  { title: 'The work', body: 'Primary-source research, with every figure labelled by how it was derived.' },
];

/** Prompt for the request form's message box when the lead came from an engagement CTA: the three
 *  intake questions from the 2.0 plan, so the first reply can already be a scope. */
export const ENGAGEMENT_MESSAGE_PROMPT =
  'What you make, where you sell, and whether this is for this year’s compliance or a multi-year strategy.';

/** Data licensing: the one data offer left on the page (a different buyer, a platform rather than a
 *  brand). Self-serve tiers are not advertised; existing subscribers keep their plans. */
export const DATA_LICENSING = {
  title: 'Data licensing',
  blurb:
    'The full corpus as a licensed feed (bills, statuses, deadlines, fee schedules and classifications) ' +
    'for compliance platforms, ESG tools and research teams that need it inside their own systems.',
  cta: 'Talk to us about licensing',
};

// "Fair questions": shown on /methodology. Counts are injected from live corpus data so an answer
// about scale can't quietly go stale.
export const FAIR_QUESTIONS = {
  title: "Fair questions we'd ask too",
  lede: 'These are the things people want to know before they rely on Atlas, so here are the answers up front.',
  items: ({ measures, regions }: { measures: string; regions: number }) => [
    {
      q: `Can a team this size really cover ${regions} regions?`,
      a:
        `It's a mix: public legislative APIs where a jurisdiction publishes one, and filings collected ` +
        `individually where it doesn't. That's why the corpus is ${measures} measures rather than a claim ` +
        `of totality — and why every one of them carries a link back to its source document. Check any of ` +
        `them against the record before you trust the rest.`,
    },
    {
      q: 'Is this a language model making things up?',
      a:
        'The database computes; the model only writes. Counts, dates and aggregates come out of the ' +
        'database as exact queries. The model summarises passages from measures the search has already ' +
        "matched, and it can't report that nothing exists when the matched set isn't empty. Every claim " +
        'it makes deep-links to the filing it came from.',
    },
    {
      q: 'How is a client engagement different from the free data?',
      a:
        'The free corpus tells you which rules exist. An engagement reads them for your products: whether ' +
        'you are the producer, what it costs at your volumes, where the rules are heading, and which design ' +
        'changes respond. Every figure is labelled as sourced, estimated or illustrative.',
    },
    {
      q: "What if the jurisdiction I need isn't in there?",
      a:
        `Tell us and it goes in the queue. Coverage went from US-only to ${regions} regions in a matter of ` +
        `months, so the constraint is priority rather than capability, and client work sets the priority. ` +
        `If the gap is a dealbreaker, say so up front and we'll tell you honestly how long it would take.`,
    },
  ],
};

/** CTA label for unlocking Pro from an in-app gate. Leads to Checkout, which starts the 90-day trial. */
export function upgradeLabel(): string {
  return 'Start free — 90-day trial →';
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { PRO, REGION_COUNT_FALLBACK, STUDENT } from '@/lib/tiers';

/**
 * Tier names below are READ FROM lib/tiers.ts, never typed in. Since 2026-11 the site quotes no
 * prices (engagements and Professional access are a conversation; see /pricing, "Work with Atlas"). They were typed in once,
 * and the page drifted into describing a product that no longer existed: a free/Pro binary at
 * $400/month with no Student or Researcher tier, Federal Actions listed as free while the pricing
 * page sold it under Professional. The buyer this product courts — the one the methodology page is
 * written for — reads both pages and prices the contradiction into their trust. One source of truth
 * is the only fix that stays fixed. The capability claims mirror PLAN_CAPS in app/api/auth.py.
 */
export const metadata: Metadata = {
  title: 'FAQ | Atlas Circular',
  description:
    `Common questions about Atlas Circular: coverage across ${REGION_COUNT_FALLBACK} regions, data ` +
    'sources, classification, client engagements, alerts and the API.',
  alternates: { canonical: '/faq/' },
};

interface QA {
  q: string;
  a: React.ReactNode;
}

interface Group {
  title: string;
  items: QA[];
}

const GROUPS: Group[] = [
  {
    title: 'The basics',
    items: [
      {
        q: 'What is Atlas Circular?',
        a: (
          <>
            A tracker for circular-economy law across {REGION_COUNT_FALLBACK} regions: the United States
            (all 50 states and federal), the EU and its member states, and national law from Japan to
            Kenya to Chile. It covers extended producer responsibility (EPR), right to repair, deposit
            return, recycled content, labeling, disposal bans and related laws, filtered to the bills,
            deadlines and obligations that apply to your products.
          </>
        ),
      },
      {
        q: 'Who is it for?',
        a: (
          <>
            Brands and the teams that design, source and handle compliance, plus their advisors. Also
            advocates, policymakers, researchers, journalists and students. Brands typically work with
            Atlas on an engagement: which rules apply in each region, what they cost and what to design
            for.
          </>
        ),
      },
      {
        q: 'What exactly does it track?',
        a: (
          <>
            Bills and enacted laws on the circular economy: EPR and producer-responsibility programs,
            right to repair, recycled-content mandates, deposit return (bottle bills), labeling and
            compostability claims, disposal and packaging bans, and financial incentives. Federal
            preemption and related agency actions come from the{' '}
            <a
              href="https://www.federalregister.gov"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-accent hover:underline"
            >
              Federal Register
            </a>
            .
          </>
        ),
      },
    ],
  },
  {
    title: 'Data and accuracy',
    items: [
      {
        q: 'Where does the data come from?',
        a: (
          <>
            US state bills come from{' '}
            <a
              href="https://openstates.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-accent hover:underline"
            >
              Open States
            </a>{' '}
            (Plural Policy), federal actions from the Federal Register, and EU and national law from each
            region&apos;s official source. Every measure links to its primary source.
          </>
        ),
      },
      {
        q: 'How does the classification work, and how accurate is it?',
        a: (
          <>
            Each bill is screened against fixed circularity criteria, then auto-classified for relevance,
            instrument and material streams, with a confidence score. Compliance details (deadlines,
            covered products, producer obligations) are extracted from the text, and a growing subset is
            reviewed by a person. Each measure shows whether it is auto-classified or reviewed.{' '}
            <strong className="text-text-primary">
              Classifications can contain errors; verify against the primary source before acting.
            </strong>{' '}
            <Link href="/methodology" className="text-green-accent hover:underline">
              Methodology →
            </Link>
          </>
        ),
      },
      {
        q: 'How current is the data?',
        a: (
          <>
            New and updated US bills are pulled from Open States on a regular cycle, with bulk backfills
            for historical sessions. Coverage is most complete from 2017 onward and usable back to about
            2009.
          </>
        ),
      },
      {
        q: 'Can I rely on this for legal compliance?',
        a: (
          <>
            No. Atlas Circular is a research tool, not legal advice. You and your counsel are responsible
            for confirming the law that applies to you. See the{' '}
            <Link href="/terms" className="text-green-accent hover:underline">
              Terms of Service
            </Link>
            .
          </>
        ),
      },
    ],
  },
  {
    title: 'Plans and billing',
    items: [
      {
        q: 'How do I work with Atlas?',
        a: (
          <>
            Most clients start with an <strong>Exposure Snapshot</strong>: one country or product
            category, applied to your products, in about two weeks. A{' '}
            <strong>Priority Markets Outlook</strong> covers up to five countries with 3–5 year
            scenarios, exposure ranges and design implications. Both start with a short scoping call.{' '}
            <Link href="/pricing" className="text-green-accent hover:underline">
              Work with Atlas →
            </Link>
          </>
        ),
      },
      {
        q: 'What do I get without paying?',
        a: (
          <>
            The Bill Explorer and region data: every tracked measure, its status and a link to its source
            document, in every region. Deadlines, alerts, watch lists, the full Design Guide, the Packaging
            Studio and Federal Actions require {PRO.label} access. Students get most of the research tools
            free.
          </>
        ),
      },
      {
        q: 'How much does it cost?',
        a: (
          <>
            Engagements are scoped to the regions and products involved, with a written scope and fee
            before any commitment. Data licensing is priced per use. The explorer, region data and email
            updates are free.{' '}
            <Link href="/pricing" className="text-green-accent hover:underline">
              Get in touch →
            </Link>
          </>
        ),
      },
      {
        q: 'How do I cancel or manage my plan?',
        a: (
          <>
            In <Link href="/account" className="text-green-accent hover:underline">your account</Link>,
            open <em>Manage plan</em> to reach the billing portal. Update payment details or cancel there.
            Cancellation stops future renewals; access continues through the end of the paid period.
          </>
        ),
      },
    ],
  },
  {
    title: 'Features',
    items: [
      {
        q: 'What are watch lists and alerts?',
        a: (
          <>
            Watch lists ({PRO.label}) follow specific bills and notify you and your team when their status
            or deadlines change. Alerts ({PRO.label}) email you about new and changing legislation, with
            custom filters. Free email updates are open to anyone: select regions, materials and topics,
            confirm the address, and updates arrive when matching legislation moves. Every email has an
            unsubscribe link.
          </>
        ),
      },
      {
        q: 'What is the Design Guide?',
        a: (
          <>
            Packaging design obligations from enacted EPR and circular-economy law, each citing its source
            clause. Signed-out visitors see the headline principles; the full guide requires{' '}
            {STUDENT.label} access or above.
          </>
        ),
      },
      {
        q: 'Can you estimate our exposure?',
        a: (
          <>
            Yes, through an Exposure Snapshot or Priority Markets Outlook: how the rules in each region
            apply to your materials, formats and volumes, today and in 3–5 years. Every figure is labeled
            sourced, estimated from public data or illustrative. Figures are ranges for prioritizing
            decisions, not precise liability.{' '}
            <Link href="/pricing" className="text-green-accent hover:underline">
              Work with Atlas →
            </Link>
          </>
        ),
      },
      {
        q: 'Is there an API?',
        a: (
          <>
            Yes. Bills, statuses, deadlines and classifications for every tracked region are available by
            API, with a rate-limited free developer tier and usage-based paid plans. See the{' '}
            <Link href="/developers" className="text-green-accent hover:underline">
              developer docs
            </Link>
            , or ask about data licensing on{' '}
            <Link href="/pricing" className="text-green-accent hover:underline">
              Work with Atlas
            </Link>
            .
          </>
        ),
      },
    ],
  },
  {
    title: 'Account and contact',
    items: [
      {
        q: 'Do I need an account?',
        a: (
          <>
            No account is needed to browse the Bill Explorer and map or to subscribe to free email updates.
            An account carries a plan: {STUDENT.label} for the research tools, {PRO.label} for the deadline
            calendar, watch lists, alerts and export. Sign in with email or Google.
          </>
        ),
      },
      {
        q: 'Who builds Atlas Circular?',
        a: (
          <>
            <a
              href="https://www.kennyarnold.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-accent hover:underline"
            >
              Kenny Arnold Design
            </a>
            , with data from Open States.{' '}
            <Link href="/about" className="text-green-accent hover:underline">
              About Atlas Circular →
            </Link>
          </>
        ),
      },
      {
        q: 'How do I get in touch?',
        a: (
          <>
            <a href="mailto:kenny@atlascircular.com" className="text-green-accent hover:underline">
              Email us
            </a>{' '}
            with questions, classification corrections or partnership inquiries.
          </>
        ),
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-10 space-y-10">
      <GazetteHeader
        title="FAQ"
        subtitle="Common questions about Atlas Circular"
      />

      {GROUPS.map(group => (
        <section key={group.title}>
          <h2 className="font-serif text-text-primary text-xl sm:text-2xl mb-4 border-b border-border-default pb-2">
            {group.title}
          </h2>
          <div className="space-y-6">
            {group.items.map(item => (
              <div key={item.q}>
                <h3 className="font-medium text-text-primary mb-1.5">{item.q}</h3>
                <p className="text-text-secondary leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      ))}

      <footer className="border-t border-border-default pt-8 text-sm text-text-muted">
        Other questions:{' '}
        <a href="mailto:kenny@atlascircular.com" className="text-green-accent hover:underline">
          email us
        </a>
        . See also the{' '}
        <Link href="/terms" className="text-green-accent hover:underline">
          Terms of Service
        </Link>{' '}
        and{' '}
        <Link href="/methodology" className="text-green-accent hover:underline">
          methodology
        </Link>
        .
      </footer>
    </div>
  );
}

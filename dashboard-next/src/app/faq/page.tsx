import type { Metadata } from 'next';
import Link from 'next/link';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { SITE_COUNTS, countriesAndEu } from '@/lib/siteCounts';

/**
 * Tier names below are READ FROM lib/tiers.ts, never typed in. Since 2026-11 the site quotes no
 * prices (engagements and Professional access are a conversation; see /work-with-us, "Work with us"). They were typed in once,
 * and the page drifted into describing a product that no longer existed: a free/Pro binary at
 * $400/month with no Student or Researcher tier, Federal Actions listed as free while the pricing
 * page sold it under Professional. The buyer this product courts — the one the methodology page is
 * written for — reads both pages and prices the contradiction into their trust. One source of truth
 * is the only fix that stays fixed. The capability claims mirror PLAN_CAPS in app/api/auth.py.
 */
export const metadata: Metadata = {
  title: 'FAQ | Atlas Circular',
  description:
    `Common questions about Atlas Circular: coverage across ${countriesAndEu(SITE_COUNTS.regions)}, data ` +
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
            A tracker for circular-economy law across {countriesAndEu(SITE_COUNTS.regions)}: the United
            States (all 50 states and federal), the EU and its member states, and national law from Japan
            to Kenya to Chile. It covers extended producer responsibility (EPR), right to repair, deposit
            return, recycled content, labeling, disposal bans and related laws, filtered to the bills,
            deadlines and obligations that apply to your products.
          </>
        ),
      },
      {
        q: 'Who is it for?',
        a: (
          <>
            Producers: the operations, procurement, finance and design teams who need to know what these
            laws cost them, plus sustainability and compliance leads and their advisors. Researchers,
            policymakers, journalists and students use it too.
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
              className="text-action hover:underline"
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
              className="text-action hover:underline"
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
            <strong className="text-ink">
              Classifications can contain errors; verify against the primary source before acting.
            </strong>{' '}
            <Link href="/methodology" className="text-action hover:underline">
              Methodology →
            </Link>
          </>
        ),
      },
      {
        q: 'How current is the data?',
        a: (
          <>
            New and updated US state bills are pulled from Open States on a regular cycle, with bulk
            backfills for historical sessions. US state coverage is most complete from 2017 onward and
            usable back to about 2009. EU and national law is updated from each region&apos;s official
            source.
          </>
        ),
      },
      {
        q: 'Can I rely on this for legal compliance?',
        a: (
          <>
            No. Atlas Circular is a research tool, not legal advice. You and your counsel are responsible
            for confirming the law that applies to you. See the{' '}
            <Link href="/terms" className="text-action hover:underline">
              Terms of Service
            </Link>
            .
          </>
        ),
      },
    ],
  },
  {
    title: 'Engagements and access',
    items: [
      {
        q: 'How do I work with Atlas?',
        a: (
          <>
            Through a <strong>bespoke SKU analysis</strong>, scoped to the markets you sell in and the
            packaging or product decisions on your desk. You get producer status by market, SKU-level fee
            exposure, the bans and reuse deadlines coming next, and design changes ranked by savings. It
            starts with a short scoping call.{' '}
            <Link href="/work-with-us" className="text-action hover:underline">
              Work with us →
            </Link>
          </>
        ),
      },
      {
        q: 'What do I get without paying?',
        a: (
          <>
            {/* The Packaging Studio is archived (no nav entry), so this answer doesn't name it. */}
            All the data on the site is free. Explore and region pages need no account, and a free account
            adds the deadline calendar, watch lists, alerts and the full Design Guide. Sign
            in with email, Google or Microsoft.
          </>
        ),
      },
      {
        q: 'How much does it cost?',
        a: (
          <>
            Engagements are scoped to the markets and SKUs involved, with a written scope and fixed fee
            before any commitment. Explore, region pages, email updates and the data itself are free.{' '}
            <Link href="/work-with-us" className="text-action hover:underline">
              Get in touch →
            </Link>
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
            Watch lists follow specific bills and notify you and your team when their status or deadlines
            change. Alerts email you about new and changing legislation, with custom filters. Both come
            with a free account. Free email updates are open to anyone: select regions, materials and topics,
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
            clause. Signed-out visitors see the headline principles; the full guide comes with a free
            account.
          </>
        ),
      },
      {
        q: 'Can you estimate our exposure?',
        a: (
          <>
            Yes, down to the SKU: current EPR fees and per-unit taxes for your actual materials, weights
            and volumes, plus published rate increases already on the calendar. Every figure is cited and
            labeled sourced, estimated from public data or illustrative. Figures are for prioritizing
            decisions, not precise liability.{' '}
            <Link href="/work-with-us" className="text-action hover:underline">
              Work with us →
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
            <Link href="/developers" className="text-action hover:underline">
              developer docs
            </Link>
            . The data is licensed under CC BY 4.0: reuse it, commercially too, with credit. See the{' '}
            <Link href="/data-license" className="text-action hover:underline">
              data license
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
        q: 'Who builds Atlas Circular?',
        a: (
          <>
            <a
              href="https://kennyarnold.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-action hover:underline"
            >
              Kenny Arnold
            </a>
            , a circular-economy strategist and product designer.{' '}
            <Link href="/about" className="text-action hover:underline">
              About →
            </Link>
          </>
        ),
      },
      {
        q: 'How do I get in touch?',
        a: (
          <>
            <a href="mailto:kenny@atlascircular.com" className="text-action hover:underline">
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
    <div className="page measure py-10 space-y-10">
      <GazetteHeader
        title="FAQ"
        subtitle="Common questions about Atlas Circular"
      />

      {GROUPS.map(group => (
        <section key={group.title}>
          <h2 className="font-serif text-ink text-xl sm:text-2xl mb-4 border-b border-rule pb-2">
            {group.title}
          </h2>
          <div className="space-y-6">
            {group.items.map(item => (
              <div key={item.q}>
                <h3 className="font-medium text-ink mb-1.5">{item.q}</h3>
                <p className="text-ink-muted leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      ))}

      <footer className="border-t border-rule pt-8 text-sm text-ink-subtle">
        Other questions:{' '}
        <a href="mailto:kenny@atlascircular.com" className="text-action hover:underline">
          email us
        </a>
        . See also the{' '}
        <Link href="/terms" className="text-action hover:underline">
          Terms of Service
        </Link>{' '}
        and{' '}
        <Link href="/methodology" className="text-action hover:underline">
          methodology
        </Link>
        .
      </footer>
    </div>
  );
}

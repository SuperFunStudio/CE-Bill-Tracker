import type { Metadata } from 'next';
import Link from 'next/link';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { SubscribeSection } from '@/components/about/SubscribeSection';
// The same jurisdiction count /pricing shows. This page is static prose and can't read the live
// corpus the way the pricing ledger does, so it shares pricing's fallback constant instead of
// carrying its own number — the last thing this page needs is a third figure to keep in sync.
import { REGION_COUNT_FALLBACK } from '@/lib/tiers';

export const metadata: Metadata = {
  title: 'About | Atlas Circular',
  description:
    `Atlas Circular tracks circular-economy law across ${REGION_COUNT_FALLBACK} regions: all 50 US ` +
    'states, the EU and national law worldwide. EPR, right to repair, deposit return, recycled ' +
    'content and labeling, in one place.',
  alternates: { canonical: '/about/' },
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-serif text-text-primary text-xl sm:text-2xl mb-3">{children}</h2>
  );
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-10 space-y-10">
      <GazetteHeader
        title="About"
        subtitle="The project, its data and its makers"
      />

      {/* Mission — product voice */}
      <section>
        <SectionTitle>What Atlas Circular does</SectionTitle>
        <p className="text-text-secondary leading-relaxed">
          Atlas Circular tracks <span className="text-text-primary font-medium">circular-economy</span>{' '}
          law across {REGION_COUNT_FALLBACK} regions: the United States (all 50 states and federal), the
          EU and its member states, and national law from Japan and India to Kenya, Chile and Australia.
          It covers extended producer responsibility, right to repair, deposit return, recycled content,
          labeling and related laws in one place. It shows where policy is building, and filters it to
          the bills and deadlines that apply to your products.
        </p>
      </section>

      {/* Transparency */}
      <section>
        <SectionTitle>How it works</SectionTitle>
        <p className="text-text-secondary leading-relaxed">
          Each bill is screened against fixed circularity criteria, then auto-classified for relevance,
          instrument and material streams, with a confidence score. Compliance details (deadlines,
          covered products, producer obligations) are extracted from the bill text, and a growing subset
          is reviewed by a person. Each measure shows whether it is auto-classified or reviewed.
        </p>
        <p className="text-text-secondary leading-relaxed mt-3">
          US state bills come from{' '}
          <a
            href="https://openstates.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-accent hover:underline"
          >
            Open States
          </a>{' '}
          (Plural Policy); EU and national law comes from each region&apos;s official source.
          Classifications can contain errors; verify against the primary source before acting.{' '}
          <Link href="/methodology" className="text-green-accent hover:underline">
            Methodology →
          </Link>
        </p>
      </section>

      {/* Free updates sign-up */}
      <SubscribeSection className="border-t border-border-default pt-8" />

      {/* Plans — replaces the old donation ask now that pricing exists */}
      <section className="border-t border-border-default pt-8">
        <SectionTitle>Plans</SectionTitle>
        <p className="text-text-secondary leading-relaxed mb-4">
          The bill explorer and region data are free, with no account required: every measure, its
          status and a link to its source document. Students with a verified .edu address get the
          research tools free. Paid access (the deadline calendar, watch lists and alerts, the full
          Design Guide, exposure work and the API) funds the project.
        </p>
        <Link
          href="/pricing"
          className="inline-flex items-center gap-2 rounded-lg border border-green-accent bg-green-dark px-5 py-2.5 text-green-accent font-medium hover:opacity-90 transition-opacity"
        >
          Work with us →
        </Link>
      </section>

      {/* Footer byline */}
      <footer className="border-t border-border-default pt-8 text-center text-sm text-text-muted">
        <p className="mb-3 space-x-3">
          <Link href="/faq" className="text-green-accent hover:underline">FAQ</Link>
          <span>·</span>
          <Link href="/terms" className="text-green-accent hover:underline">Terms of Service</Link>
          <span>·</span>
          <Link href="/methodology" className="text-green-accent hover:underline">Methodology</Link>
        </p>
        Developed by{' '}
        <a
          href="https://www.kennyarnold.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-accent hover:underline"
        >
          Kenny Arnold Design
        </a>{' '}
        and made possible by{' '}
        <a
          href="https://openstates.org"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-accent hover:underline"
        >
          Open States
        </a>
        .
      </footer>
    </div>
  );
}

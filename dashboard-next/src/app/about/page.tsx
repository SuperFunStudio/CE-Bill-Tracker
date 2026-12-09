import type { Metadata } from 'next';
import Link from 'next/link';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
// The same region count /faq and /methodology show, baked at build time (lib/siteCounts), so this
// static page states the current figure without reading the live corpus.
import { SITE_COUNTS, countriesAndEu } from '@/lib/siteCounts';

export const metadata: Metadata = {
  title: 'About | Atlas Circular',
  description:
    `Atlas Circular is a research platform tracking circular economy legislation across ` +
    `${countriesAndEu(SITE_COUNTS.regions)}, with a focus on what the rules mean for product and packaging ` +
    'design. Developed by Kenny Arnold, formerly of the Ellen MacArthur Foundation.',
  alternates: { canonical: '/about/' },
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-serif text-ink text-xl sm:text-2xl mb-3">{children}</h2>
  );
}

export default function AboutPage() {
  return (
    <div className="page measure py-10 space-y-10">
      <GazetteHeader
        title="About"
        subtitle="Who builds Atlas, and how"
      />

      {/* Mission. The founder's own wording (2026-12-02); keep it as written. */}
      <section>
        <SectionTitle>What Atlas Circular does</SectionTitle>
        <p className="text-ink-muted leading-relaxed">
          Atlas Circular is a research platform tracking circular economy legislation across{' '}
          <Link href="/methodology/#counts" className="hover:text-ink">{countriesAndEu(SITE_COUNTS.regions)}</Link>, with a focus on what the rules mean for product and packaging design. As extended
          producer responsibility expands, producer fees increasingly reflect design choices.
        </p>
        <p className="text-ink-muted leading-relaxed mt-3">
          Coverage spans the United States (all 50 states and federal), the EU and its member states,
          and national law from Japan and India to Kenya, Chile and Australia: extended producer
          responsibility, right to repair, deposit return, recycled content and labeling.
        </p>
      </section>

      {/* Founder. Revision plan §12 F: compliance buyers want to know who is behind the data. */}
      <section>
        <SectionTitle>Founder</SectionTitle>
        <p className="text-ink-muted leading-relaxed">
          Atlas was developed by{' '}
          <a
            href="https://kennyarnold.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-action hover:underline"
          >
            Kenny Arnold
          </a>
          , a circular economy strategist and product designer. He was previously a Senior Manager at
          the Ellen MacArthur Foundation and holds an MA in Design Products from the Royal College of
          Art. Through advisory engagements, Kenny applies Atlas research to help companies design
          packaging and products.
        </p>
      </section>

      {/* No client work or case studies on the site until the client approves, after the project ends
          (founder, 2026-12-08). */}

      {/* Transparency */}
      <section>
        <SectionTitle>How it works</SectionTitle>
        <p className="text-ink-muted leading-relaxed">
          Each law is screened, classified and checked against its source. The database computes; the
          model only writes.{' '}
          <Link href="/methodology" className="text-action hover:underline">
            Methodology →
          </Link>
        </p>
      </section>

      {/* Free updates: one link to the short signup on the landing (review, 2026-12-09), not a
          second copy of the full form. */}
      <section className="border-t border-rule pt-8">
        <SectionTitle>Email updates</SectionTitle>
        <p className="text-ink-muted leading-relaxed">
          New laws, status changes and deadlines for your products, by email.{' '}
          <a href="/#updates" className="text-action hover:underline">Sign up for email updates →</a>
        </p>
      </section>

      {/* Access and engagements. Engagement-led per the 2.0 plan; self-serve tiers are not advertised. */}
      <section className="border-t border-rule pt-8">
        <SectionTitle>Free data and engagements</SectionTitle>
        <p className="text-ink-muted leading-relaxed mb-4">
          Explore and region pages are free, with no account required: every law and bill, its status
          and a link to its source document. Engagements apply the research to specific products: an Exposure Estimate covers
          one country or product category, and a Priority Markets Outlook covers up to
          five countries.
        </p>
        <Link
          href="/work-with-us"
          className="inline-flex items-center gap-2 rounded-lg border border-action bg-action-tint px-5 py-2.5 text-action font-medium hover:opacity-90 transition-opacity"
        >
          Work with us →
        </Link>
      </section>

      {/* Footer links. The developer credit moved up into the Founder section. */}
      <footer className="border-t border-rule pt-8 text-center text-sm text-ink-subtle">
        <p className="mb-3 space-x-3">
          <Link href="/faq" className="text-action hover:underline">FAQ</Link>
          <span>·</span>
          <Link href="/terms" className="text-action hover:underline">Terms of Service</Link>
          <span>·</span>
          <Link href="/methodology" className="text-action hover:underline">Methodology</Link>
        </p>
        US state bill data made possible by{' '}
        <a
          href="https://openstates.org"
          target="_blank"
          rel="noopener noreferrer"
          className="text-action hover:underline"
        >
          Open States
        </a>
        .
      </footer>
    </div>
  );
}

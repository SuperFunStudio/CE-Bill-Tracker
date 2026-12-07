import type { Metadata } from 'next';
import Link from 'next/link';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { SubscribeSection } from '@/components/about/SubscribeSection';
import { CASE_STUDY } from '@/lib/tiers';
// The same region count /faq and /methodology show, baked at build time (lib/siteCounts), so this
// static page states the current figure without reading the live corpus.
import { SITE_COUNTS } from '@/lib/siteCounts';

export const metadata: Metadata = {
  title: 'About | Atlas Circular',
  description:
    `Atlas Circular is a research platform tracking circular economy legislation across ` +
    `${SITE_COUNTS.regions} regions, with a focus on what the rules mean for product and packaging ` +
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
    <div className="mx-auto max-w-3xl px-6 py-10 space-y-10">
      <GazetteHeader
        title="About"
        subtitle="The project, its data and its makers"
      />

      {/* Mission. The founder's own wording (2026-12-02); keep it as written. */}
      <section>
        <SectionTitle>What Atlas Circular does</SectionTitle>
        <p className="text-ink-muted leading-relaxed">
          Atlas Circular is a research platform tracking circular economy legislation across more than
          50 regions, with a focus on what the rules mean for product and packaging design. As extended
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
            href="https://www.kennyarnold.com"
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

      {/* Client work — the one anonymized case study (shared with /pricing via CASE_STUDY). */}
      <section>
        <SectionTitle>Client work</SectionTitle>
        <p className="text-ink font-medium">
          {CASE_STUDY.client}
          <span className="ml-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">
            {CASE_STUDY.status}
          </span>
        </p>
        <p className="text-ink-muted leading-relaxed mt-1">{CASE_STUDY.body}</p>
      </section>

      {/* Transparency */}
      <section>
        <SectionTitle>How it works</SectionTitle>
        <p className="text-ink-muted leading-relaxed">
          Each bill is screened against fixed circularity criteria, then auto-classified for relevance,
          instrument and material streams, with a confidence score. Compliance details (deadlines,
          covered products, producer obligations) are extracted from the bill text, and a growing subset
          is reviewed by a person. Each measure shows whether it is auto-classified or reviewed.
        </p>
        <p className="text-ink-muted leading-relaxed mt-3">
          US state bills come from{' '}
          <a
            href="https://openstates.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-action hover:underline"
          >
            Open States
          </a>{' '}
          (Plural Policy); EU and national law comes from each region&apos;s official source.
          Classifications can contain errors; verify against the primary source before acting.{' '}
          <Link href="/methodology" className="text-action hover:underline">
            Methodology →
          </Link>
        </p>
      </section>

      {/* Free updates sign-up */}
      <SubscribeSection className="border-t border-rule pt-8" />

      {/* Access and engagements. Engagement-led per the 2.0 plan; self-serve tiers are not advertised. */}
      <section className="border-t border-rule pt-8">
        <SectionTitle>Free data and engagements</SectionTitle>
        <p className="text-ink-muted leading-relaxed mb-4">
          The bill explorer and region data are free, with no account required: every measure, its
          status and a link to its source document. Students with a verified .edu address get the
          research tools free. Engagements apply the research to specific products: an Exposure
          Snapshot covers one country or product category, and a Priority Markets Outlook covers up to
          five countries.
        </p>
        <Link
          href="/pricing"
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

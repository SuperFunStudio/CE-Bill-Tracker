import type { Metadata } from 'next';
import Link from 'next/link';
import { GazetteHeader } from '@/components/ui/GazetteHeader';

export const metadata: Metadata = {
  title: 'Terms of Service | Atlas Circular',
  description:
    'The terms governing use of Atlas Circular — the circularity-legislation intelligence ' +
    'service: accounts, fees and engagements, acceptable use, data, disclaimers, and liability.',
};

// NOTE FOR REVIEW (Kenny): have counsel review before treating this as final, but the entity,
// governing-law state, and effective year below are confirmed.
const EFFECTIVE_DATE = '2024';
// Section 7 now grants CC BY 4.0 on our data layer (founder, 2026-12-18).
const LAST_UPDATED = 'December 18, 2026';
const ENTITY = 'SUPERFUN STUDIO LLC ("we," "us," or "the Company")';
const GOVERNING_STATE = 'New York';

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-serif text-ink text-lg sm:text-xl mb-2">
        {n}. {title}
      </h2>
      <div className="space-y-3 text-ink-muted leading-relaxed">{children}</div>
    </section>
  );
}

export default function TermsPage() {
  return (
    <div className="page measure py-10 space-y-8">
      <GazetteHeader
        title="Terms of Service"
        subtitle="The agreement between you and Atlas Circular."
      />

      <p className="text-ink-subtle text-sm">Effective date: {EFFECTIVE_DATE}. Last updated: {LAST_UPDATED}.</p>

      <p className="text-ink-muted leading-relaxed">
        These Terms of Service (the &quot;Terms&quot;) govern your access to and use of Atlas
        Circular, including the website,
        dashboards, alerts, and API (collectively, the &quot;Service&quot;), operated by {ENTITY}. By
        accessing or using the Service, or by creating an account, you agree to be bound by these
        Terms. If you do not agree, do not use the Service.
      </p>

      <Section n={1} title="The Service">
        <p>
          Atlas Circular is an intelligence and research tool that aggregates, classifies, and
          summarizes legislation and regulatory actions related to the circular economy — including
          Extended Producer Responsibility, reuse and single-use rules, right-to-repair,
          recycled-content, deposit-return and labeling — worldwide, at the international, national,
          state or provincial, and city level. We may add, change, or remove coverage and features at
          any time.
        </p>
      </Section>

      <Section n={2} title="Not legal advice; no reliance">
        <p>
          The Service does not provide legal, regulatory, financial, or professional advice, and no
          attorney-client or advisory relationship is created by your use of it. Content — including
          relevance classifications, deadlines, covered-product determinations, producer
          obligations, exposure estimates, design guidance, and English titles and summaries of laws
          published in other languages — is generated in part by automated
          systems (including large language models) and may be incomplete, out of date, or
          incorrect.
        </p>
        <p className="text-ink font-medium">
          You must independently verify any information against the official primary source before
          relying on it, and you should consult qualified counsel regarding your specific compliance
          obligations. You are solely responsible for your compliance decisions.
        </p>
      </Section>

      <Section n={3} title="Eligibility & accounts">
        <p>
          You must be at least 18 years old and able to form a binding contract to use the Service.
          When you create an account you agree to provide accurate information and to keep your
          credentials secure. You are responsible for all activity under your account. We may suspend
          or terminate accounts that violate these Terms.
        </p>
      </Section>

      <Section n={4} title="Fees & engagements">
        <p>
          The data on the Service is free to use. Paid engagements, such as a bespoke SKU analysis,
          are agreed in writing before work begins, and that written agreement governs their scope,
          fees, payment and deliverables. If it conflicts with these Terms, the written agreement
          controls.
        </p>
        <p>
          A subscription bought before these terms changed continues under the terms presented at
          purchase until it is cancelled. You may cancel it at any time from your account; you keep
          access through the end of the period already paid for.
        </p>
      </Section>

      <Section n={5} title="Acceptable use">
        <p>You agree not to:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>
            scrape or bulk-download the Service other than through the API within its documented
            limits (for the full dataset, ask us; see section 7);
          </li>
          <li>circumvent access controls or rate limits, or share account credentials;</li>
          <li>
            interfere with, overload, or attempt to gain unauthorized access to the Service or its
            infrastructure;
          </li>
          <li>use the Service for any unlawful purpose or in violation of any third-party rights.</li>
        </ul>
      </Section>

      <Section n={6} title="API terms">
        <p>
          If you access the API, you agree to stay within its documented rate limits, to keep any
          token or key we issue you confidential, and to credit data as section 7 requires.
          We may revoke API access for abuse or to protect the Service. API access is provided
          &quot;as is&quot; under the same disclaimers and limitations in these Terms.
        </p>
      </Section>

      <Section n={7} title="Data license, intellectual property & sources">
        <p>
          The data we add to the law (classifications, structured compliance data, summaries,
          translated titles and coverage data) is licensed to you under the{' '}
          <a
            href="https://creativecommons.org/licenses/by/4.0/"
            target="_blank"
            rel="noopener noreferrer license"
            className="text-action hover:underline"
          >
            Creative Commons Attribution 4.0 International license
          </a>
          , including for commercial use, provided you credit Atlas Circular as our{' '}
          <Link href="/data-license" className="text-action hover:underline">
            data license page
          </Link>{' '}
          describes. That license applies however you obtain the data, through the site or the API.
        </p>
        <p>
          The license does not cover the underlying legislative and regulatory records (bill and
          statute text, official titles, quoted excerpts and source metadata). We do not claim
          ownership of those records; they remain subject to the terms of the official publishers we
          draw them from, which are listed on the data license page. Where a publisher&apos;s terms
          do not allow republishing, we may withhold its text and link to the official source
          instead. The license also does not cover
          deliverables from paid engagements, which are governed by the written agreement for that
          work.
        </p>
        <p>
          The Service&apos;s software, design, and the Atlas Circular name and logo are owned by the
          Company and are not licensed to you beyond your use of the Service.
        </p>
      </Section>

      <Section n={8} title="Third-party services">
        <p>
          The Service relies on third-party providers for authentication, payments, email, hosting,
          and data (for example, identity and payment processors and the data sources above). Your
          use of those features may be subject to the third party&apos;s terms, and we are not
          responsible for their acts or omissions.
        </p>
      </Section>

      <Section n={9} title="Your content & feedback">
        <p>
          Watch lists, alert settings, and the files or details you share with us remain yours. You
          grant us the right to store and process them to run the Service for you; we do not publish
          them or add them to the licensed data. If you send us feedback or suggestions, we may use them
          without obligation to you.
        </p>
      </Section>

      <Section n={10} title="Privacy">
        <p>
          We collect and process account and usage information to operate the Service, including email
          for authentication and alerts. We do not sell your personal information. You may unsubscribe
          from non-essential emails at any time. Our{' '}
          <Link href="/privacy" className="text-action hover:underline">
            Privacy Policy
          </Link>{' '}
          explains what we collect and your choices. For questions about data handling,{' '}
          <a href="mailto:kenny@atlascircular.com" className="text-action hover:underline">
            contact us
          </a>
          .
        </p>
      </Section>

      <Section n={11} title="Disclaimer of warranties">
        <p className="uppercase text-sm tracking-wide">
          The Service is provided &quot;as is&quot; and &quot;as available,&quot; without warranties
          of any kind, whether express, implied, or statutory, including any implied warranties of
          merchantability, fitness for a particular purpose, accuracy, or non-infringement. We do not
          warrant that the Service will be uninterrupted, error-free, or that any classification,
          deadline, or other output is complete or correct.
        </p>
      </Section>

      <Section n={12} title="Limitation of liability">
        <p className="uppercase text-sm tracking-wide">
          To the maximum extent permitted by law, the Company and its contributors will not be liable
          for any indirect, incidental, special, consequential, or punitive damages, or for any loss
          of profits, data, goodwill, or for any compliance penalties, fines, or missed deadlines,
          arising out of or relating to your use of the Service. Our total aggregate liability for any
          claim relating to the Service will not exceed the greater of the amounts you paid us in the
          twelve months before the claim, or USD $100.
        </p>
      </Section>

      <Section n={13} title="Indemnification">
        <p>
          You agree to indemnify and hold harmless the Company from any claims, damages, liabilities,
          and expenses (including reasonable legal fees) arising from your use of the Service, your
          violation of these Terms, or your violation of any law or third-party right.
        </p>
      </Section>

      <Section n={14} title="Changes & termination">
        <p>
          We may modify these Terms from time to time; the updated version takes effect when posted,
          and your continued use constitutes acceptance. We may suspend or terminate the Service or
          your access at any time, with or without cause. You may stop using the Service and close
          your account at any time.
        </p>
      </Section>

      <Section n={15} title="Governing law">
        <p>
          These Terms are governed by the laws of the State of {GOVERNING_STATE}, without regard to
          its conflict-of-laws rules. Any dispute will be brought exclusively in the state or federal
          courts located in {GOVERNING_STATE}, and you consent to their jurisdiction.
        </p>
      </Section>

      <Section n={16} title="Contact">
        <p>
          For questions about these Terms,{' '}
          <a href="mailto:kenny@atlascircular.com" className="text-action hover:underline">
            contact us
          </a>
          .
        </p>
      </Section>

      <footer className="border-t border-rule pt-8 text-sm text-ink-subtle">
        See also our{' '}
        <Link href="/faq" className="text-action hover:underline">
          FAQ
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

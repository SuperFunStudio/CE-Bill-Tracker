'use client';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { useBills, useLawsInForce } from '@/hooks/useBills';
import { MATERIAL_CATEGORIES } from '@/components/bills/BillFilters';
import { FAIR_QUESTIONS } from '@/lib/tiers';
import { MethodologyButterfly } from '@/components/insights/MethodologyButterfly';
import { formatCount } from '@/lib/format';

// Public engine snapshot. Only observable facts live here — the numbers a reader could verify
// from the site itself (corpus scale, jurisdiction breadth, the live relevant count). The engine
// internals that make distillation possible — the exact pre-screen lexicon, its weighting/tiering,
// the model and prompts, confidence thresholds — are deliberately NOT surfaced. Keep it that way:
// describe the method, not the recipe.
// `relevant` and `inForce` are pulled live from the bill engine below; the values here are only a
// fallback for first paint / offline. `universe` is the OpenStates bulk corpus the engine screens
// wholesale — verified at 1,490,425 state/D.C./territory bills (1,560,420 incl. federal) in the
// 2026-06 monthly Postgres dump. `jurisdictions` is the global reach: U.S. states, the EU, and
// national governments now ingested from official sources — 37 distinct region codes carry relevant
// law as of 2026-08 (the EU plus 35 national governments across six continents), so 37 is the
// honest, still-growing count.
const ENGINE = {
  universe: '1.5 million',   // bills in the U.S. legislative corpus screened wholesale
  jurisdictions: '37',       // EU + national governments ingested worldwide (37 region codes live, 2026-08)
  relevant: '2,544',         // fallback only — live count comes from useBills() (~2,544 on 2026-08)
  // Fallback only — live count comes from useLawsInForce(). DISTINCT LAWS: the endpoint stopped
  // counting acts that merely amend another law (migration 050), which moved this from ~1,156 to
  // ~1,064 on 2026-08-14. Not a corpus shrink — the amending acts are all still tracked; they just no
  // longer count twice alongside the law they edit.
  inForce: '1,064',
};

const INSTRUMENTS = [
  'Extended producer responsibility (EPR), including shared-responsibility and reverse-logistics regimes',
  'Deposit return (bottle bills)',
  'Right to repair',
  'Recycled-content mandates',
  'Financial incentives: grants, tax credits, procurement',
  'Disposal and landfill bans',
  'Organics diversion and composting',
  'Labeling and disclosure',
  'Preemption (tracked as a countervailing signal)',
];

const CONTACT = 'kenny@atlascircular.com';

// The tracked material & product streams, derived from the SAME canonical list the Materials filter
// and the scope onboarding offer (MATERIAL_CATEGORIES) rather than hand-maintained here. This page
// used to carry a curated subset of 23, which understated the engine and left ten streams a reader
// could filter by but never see claimed — lighting, thermostats, mercury, pesticides, microplastics,
// marine debris, critical minerals among them. Deriving it means the count in the lede, the count in
// the section heading, and the dropdown can't drift apart. "other" is the classifier's catch-all, not
// a stream, so it's excluded — hence 33.
const STREAM_LABELS: Record<string, string> = {
  biobased: 'bio-based materials',
  nickel_cadmium: 'nickel-cadmium batteries',
};
const MATERIALS = MATERIAL_CATEGORIES
  .filter(c => c !== 'other')
  .map(c => STREAM_LABELS[c] ?? c.replace(/_/g, ' '));

/** A jurisdiction named in the lede, linked to its profile page (/jurisdictions/[region]/[code]). */
function J({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="text-green-accent hover:underline">{children}</Link>;
}

export default function MethodologyPage() {
  // regions:'all' — the SAME query the homepage explorer headlines with ("Explore · N bills"), so the
  // relevance count here is the whole corpus rather than the US-only default (which read ~900 low and
  // silently contradicted every other surface). Snapshot-backed, so it's never 0.
  const { data: bills } = useBills({ ce_relevant: true, limit: 5000, regions: 'all' });
  const relevant = bills?.length ? formatCount(bills.length) : ENGINE.relevant;
  // The globe's headline: enacted laws currently in force, from the same endpoint it shades from.
  // Shown alongside the tracked total so the two figures read as one story, not two conflicting ones.
  const { data: lawsInForce } = useLawsInForce();
  const inForce = lawsInForce?.length
    ? formatCount(lawsInForce.reduce((s, p) => s + p.count, 0))
    : ENGINE.inForce;
  // Distinct regions carrying relevant law — the same derivation the pricing page uses, so the FAQ's
  // breadth answer and ENGINE.jurisdictions can't tell two different stories.
  const regionCount = lawsInForce?.length
    ? new Set(lawsInForce.map(p => p.region)).size
    : Number(ENGINE.jurisdictions);

  return (
    <div className="p-6 space-y-8 max-w-3xl mx-auto">
      <GazetteHeader title="Methodology" subtitle="How we find, classify and verify circular-economy laws" />

      {/* The lede states the method, not the product: what is screened, against what, and what comes
          out. The A-to-Z region pairs are the coverage claim, so each links to its profile — a reader
          can check the claim instead of taking it. */}
      <p className="text-text-secondary leading-relaxed">
        Atlas screens legislation against{' '}
        <a href="#what-we-screen-for" className="text-green-accent hover:underline">fixed circular-economy criteria</a>,
        classifies each relevant measure and extracts what it requires. Coverage runs from{' '}
        <J href="/jurisdictions/au/au/">Australia</J> to <J href="/jurisdictions/at/at/">Austria</J>,{' '}
        <J href="/jurisdictions/cn/cn/">China</J> to <J href="/jurisdictions/cl/cl/">Chile</J>, and{' '}
        <J href="/jurisdictions/us/ky/">Kentucky</J> to <J href="/jurisdictions/ke/ke/">Kenya</J>.
      </p>

      {/* ── Scope ── Four live (or snapshot-backed) figures. regionCount is the same derivation the
          pricing page uses; it counts Bill.region, so the United States and the EU are one region each.
          The Design Guide counts jurisdiction codes instead (each US state separately), which is why its
          region figure differs — the footnote says so rather than leaving two numbers to disagree. */}
      <section aria-label="Scope" className="space-y-2">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-lg border border-border-default bg-border-default">
          <div className="bg-bg-card p-4 text-center">
            <div className="font-serif text-2xl text-text-primary">{ENGINE.universe}</div>
            <div className="mt-1 text-xs text-text-muted leading-snug">US bills screened</div>
          </div>
          <div className="bg-bg-card p-4 text-center">
            <div className="font-serif text-2xl text-text-primary">{regionCount}</div>
            <div className="mt-1 text-xs text-text-muted leading-snug">regions with laws in force</div>
          </div>
          <div className="bg-bg-card p-4 text-center">
            <div className="font-serif text-2xl text-ink">{relevant}</div>
            <div className="mt-1 text-xs text-text-muted leading-snug">measures tracked</div>
          </div>
          <div className="bg-bg-card p-4 text-center">
            <div className="font-serif text-2xl text-text-primary">{inForce}</div>
            <div className="mt-1 text-xs text-text-muted leading-snug">laws in force</div>
          </div>
        </div>
        <ul className="space-y-0.5 text-xs text-text-muted leading-relaxed">
          <li>US bills: all 50 states, D.C. and federal. Figures update as bills move.</li>
          <li>Regions: countries and the EU. The United States counts once; the Design Guide counts each US state.</li>
          <li>
            Measures: every tracked item, including pending, failed and superseded bills. Laws in force count
            each enacted law once, the figure the <Link href="/" className="text-green-accent hover:underline">homepage globe</Link> shades by.
          </li>
        </ul>
      </section>

      {/* ── What we screen for ── Anchor target for the lede's criteria link. scroll-mt clears the
          sticky nav so the heading isn't parked under it on arrival. */}
      <section id="what-we-screen-for" className="scroll-mt-20 space-y-3">
        <h2 className="font-serif text-xl text-text-primary">What we screen for</h2>
        <p className="text-text-secondary text-body">
          <span className="text-text-primary font-medium">{INSTRUMENTS.length} legal instruments × {MATERIALS.length} material streams</span>,
          mapped to the technical and biological cycles. Select a category to see its bills.
        </p>
        <MethodologyButterfly />
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <div className="text-text-muted text-xs uppercase tracking-wide mb-1">Instruments ({INSTRUMENTS.length})</div>
            <ul className="space-y-1 text-sm text-text-secondary">
              {INSTRUMENTS.map(i => <li key={i}>· {i}</li>)}
            </ul>
          </div>
          <div>
            <div className="text-text-muted text-xs uppercase tracking-wide mb-1">Material and product streams ({MATERIALS.length})</div>
            <p className="text-body text-text-secondary leading-relaxed">
              {MATERIALS.join(', ')}.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-xl text-text-primary">How bills are classified</h2>
        <ol className="space-y-3 text-body text-text-secondary">
          <li>
            <span className="text-text-primary font-medium">1. Ingest.</span> Bills from all 50 states and
            D.C. come from Open States and refresh as they move. Law from the EU and national governments
            comes from each region&apos;s official source.
          </li>
          <li>
            <span className="text-text-primary font-medium">2. Pre-screen.</span> A weighted
            circular-economy lexicon narrows the full corpus to plausible candidates. The terms and weights
            are proprietary.
          </li>
          <li>
            <span className="text-text-primary font-medium">3. Classify.</span> Each candidate is tested
            against the criteria above. Relevant measures get a confidence score, an instrument type and
            material tags; the rest are set aside.
          </li>
          <li>
            <span className="text-text-primary font-medium">4. Extract.</span> Compliance details are pulled
            from each relevant measure&apos;s text: deadlines, covered products, producer obligations, fees
            and preemption signals.
          </li>
          <li>
            <span className="text-text-primary font-medium">5. Review.</span> A person checks a growing
            subset, which sets the measure&apos;s <span className="text-ink-muted">reviewed</span> marker.
          </li>
          <li>
            <span className="text-text-primary font-medium">6. Re-screen.</span> When a bill advances or its
            text changes, it is classified again.
          </li>
        </ol>
      </section>

      {/* ── Accuracy and review ── moved up from below the extraction list: what a marker means is the
          question a reader has as soon as they've read the pipeline. */}
      <section className="space-y-3">
        <h2 className="font-serif text-xl text-text-primary">Accuracy and review</h2>
        <dl className="space-y-2 text-body text-text-secondary">
          <div>
            <dt className="inline text-text-primary font-medium">Auto-classified: </dt>
            <dd className="inline">
              a language model reads the title, summary and text, decides whether the measure uses a tracked
              instrument, and assigns a confidence score and material streams.
            </dd>
          </div>
          <div>
            <dt className="inline text-ink-muted font-medium">Reviewed: </dt>
            <dd className="inline">a person has checked the classification.</dd>
          </div>
        </dl>
        <p className="text-text-secondary text-body leading-relaxed">
          Each measure shows which applies. Automated classifications can contain errors, so verify against the
          primary source before acting.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-xl text-text-primary">What we extract from each law</h2>
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-body text-text-secondary">
          <li>
            <span className="text-text-primary font-medium">Compliance details:</span> deadlines, covered
            products, producer obligations, fees and penalties, shown in{' '}
            <Link href="/compliance" className="text-green-accent hover:underline">Upcoming Deadlines</Link>.
          </li>
          <li>
            <span className="text-text-primary font-medium">Structured dimensions:</span> eco-modulation,
            recycled-content and collection targets, comparable across laws and cited.
          </li>
          <li>
            <span className="text-text-primary font-medium">Full-text search:</span> statute text is indexed,
            so search reaches inside the law, not only its title.
          </li>
          <li>
            <span className="text-text-primary font-medium">Region profiles:</span> activity by state and
            country in <Link href="/states" className="text-green-accent hover:underline">Rankings</Link>, with
            cross-border comparison in <Link href="/insights" className="text-green-accent hover:underline">Insights</Link>.
          </li>
          <li>
            <span className="text-text-primary font-medium">Litigation:</span> preemption and related cases,
            linked to the bills they affect, in{' '}
            <Link href="/federal" className="text-green-accent hover:underline">Federal Actions</Link>.
          </li>
          <li>
            <span className="text-text-primary font-medium">Research:</span> natural-language questions
            answered from the corpus with citations, in{' '}
            <Link href="/ask" className="text-green-accent hover:underline">Ask the Atlas</Link>.
          </li>
        </ul>
        <p className="text-text-muted text-xs leading-relaxed">
          Each item links to the classified measure and its primary source.
        </p>
      </section>

      {/* ── Coverage limits ── what the totals leave out, and why. Moved here from the caption under the
          stat row, where it was three ideas in one paragraph. */}
      <section className="space-y-3">
        <h2 className="font-serif text-xl text-text-primary">Coverage limits</h2>
        <ul className="space-y-2 text-body text-text-secondary leading-relaxed">
          <li>
            · US state bills are screened in full. Other regions are collected law by law from official
            sources, so a missing law is not proof that none exists.
          </li>
          <li>
            · Acts that only amend another law are tracked and searchable but not counted as separate laws.
            Counting them would report one regime as two and inflate regions that legislate by amendment.
          </li>
          <li>· City ordinances appear on state pages but are excluded from region totals.</li>
          <li>
            ·{' '}
            <a href={`mailto:${CONTACT}?subject=Atlas%20Circular%20region%20request`} className="text-green-accent hover:underline">Request a region →</a>
          </li>
        </ul>
      </section>

      {/* ── Common questions ── copy lives in lib/tiers FAIR_QUESTIONS; the counts are the live ones above. */}
      <section className="border-t border-border-default pt-6 space-y-4">
        <h2 className="font-serif text-xl text-text-primary">{FAIR_QUESTIONS.title}</h2>
        <div className="space-y-5">
          {FAIR_QUESTIONS.items({ measures: relevant, regions: regionCount }).map(item => (
            <div key={item.q}>
              <h3 className="font-serif text-base text-text-primary leading-snug">{item.q}</h3>
              <p className="text-text-secondary text-body leading-relaxed mt-1">{item.a}</p>
            </div>
          ))}
        </div>
        <p className="text-meta text-text-muted">
          Plans, alerts and the API: see the <Link href="/faq" className="text-green-accent hover:underline">full FAQ</Link>.
        </p>
      </section>

      <section className="border-t border-border-default pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl text-text-primary">Report an error</h2>
          <p className="text-text-secondary text-body">Send the bill number and what looks wrong.</p>
        </div>
        <a
          href={`mailto:${CONTACT}?subject=Atlas%20Circular%20classification%20flag&body=Bill%20(state%20%2B%20number):%0AWhat%20looks%20wrong:%0A`}
          className="shrink-0 rounded-lg border border-green-accent bg-green-dark px-5 py-2.5 font-serif text-green-accent font-medium hover:opacity-90 transition-opacity text-center"
        >
          Report an error →
        </a>
      </section>

      <footer className="border-t border-border-default pt-6 text-center">
        <Link href="/about" className="text-sm text-green-accent hover:underline">
          About Atlas Circular →
        </Link>
      </footer>
    </div>
  );
}

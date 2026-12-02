'use client';
import { useState } from 'react';
import Link from 'next/link';
import { CheckIcon } from '@/components/ui/icons';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { RequestAccessModal } from '@/components/access/RequestAccessModal';
import {
  WORK_HEADER, ENGAGEMENTS, ENGAGEMENT_STEPS, ENGAGEMENT_MESSAGE_PROMPT, DATA_LICENSING, CASE_STUDY,
  featureText, featureEmphasis, type Feature,
} from '@/lib/tiers';
import { track } from '@/lib/analytics';
import type { PlanInterest } from '@/lib/api';

// "Work with Atlas" (still served at /pricing so every existing link and the nav keep working).
// Since the 2026-11-26 move away from subscription-first, this page sells engagements, not seats, and
// quotes no prices. Relevance lens: it shows a cold prospect only what they can act on today, i.e.
// the two first-contact engagements (Snapshot, Outlook) plus data licensing for platform buyers.
// Design work and retainers come up in the scoping conversation; self-serve tiers are not advertised
// (existing subscribers keep their plans and reach them from /account).
interface ModalState {
  plan: PlanInterest;
  label: string;
  heading: string;
  source: string;
  engagement: boolean;
}

export default function PricingPage() {
  const [modal, setModal] = useState<ModalState | null>(null);

  function open(m: ModalState) {
    track('pricing_cta', { plan: m.plan, plan_label: m.label });
    setModal(m);
  }

  const chip = 'font-mono text-xs uppercase tracking-[0.08em] text-ink-muted border border-rule rounded px-2 py-0.5';
  const primaryBtn = 'w-full rounded-md bg-action text-on-action px-[18px] py-3 font-semibold text-[15px] transition-colors hover:bg-action-hover active:bg-action-press';
  const secondaryBtn = 'block w-full text-center rounded-md border border-action bg-transparent px-[18px] py-3 font-semibold text-[15px] text-action no-underline transition-colors hover:border-action-hover hover:text-action-hover';
  const feat = (f: Feature) => {
    const text = featureText(f);
    return (
      <li
        key={text}
        className={`flex items-start gap-2 text-sm ${
          featureEmphasis(f) ? 'text-ink font-medium' : 'text-ink-muted'
        }`}
      >
        <CheckIcon className="text-ink-muted text-xs mt-1 shrink-0" /><span>{text}</span>
      </li>
    );
  };

  return (
    <div className="p-6 space-y-8 max-w-5xl mx-auto">
      <GazetteHeader title={WORK_HEADER.title} subtitle={WORK_HEADER.tagline} />

      <section aria-label="What Atlas does" className="space-y-4">
        <p className="text-xl leading-snug text-ink max-w-[58ch]">{WORK_HEADER.lede}</p>
        <button
          onClick={() => open({
            plan: 'bespoke', label: 'a scoping call', heading: 'Book a scoping call',
            source: 'pricing_scoping_call', engagement: true,
          })}
          className="rounded-lg bg-action text-bg font-semibold px-6 py-2.5 text-sm hover:opacity-90 transition-opacity"
        >
          Book a scoping call →
        </button>
        <p className="text-sm text-ink-subtle">
          Or{' '}
          <Link href="/producer-check" className="text-action hover:underline">
            run the free Producer Check
          </Link>{' '}
          to see the obligated producer in each region.
        </p>
      </section>

      {/* ── Engagements ── */}
      <section aria-label="Engagements" className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        {ENGAGEMENTS.map(e => (
          <div
            key={e.interest}
            className={`flex flex-col rounded-xl border p-5 ${
              e.lead ? 'border-ink bg-raised' : 'border-rule bg-raised'
            }`}
          >
            <span className={`self-start mb-3 ${chip}`}>{e.label}</span>
            <h2 className="font-serif text-lg leading-snug text-ink">{e.title}</h2>
            <p className="text-meta text-ink-subtle mt-1 mb-3">{e.shape}</p>
            <p className="text-sm text-ink-muted mb-4">{e.who}</p>
            <ul className="space-y-2 mb-5 flex-1">{e.features.map(feat)}</ul>
            <button
              onClick={() => open({
                plan: e.interest, label: e.label, heading: e.cta,
                source: `pricing_${e.interest}`, engagement: true,
              })}
              className={e.lead ? primaryBtn : secondaryBtn}
            >
              {e.cta} →
            </button>
          </div>
        ))}
      </section>

      {/* ── How it starts ── */}
      <section aria-label="How an engagement starts" className="border-t border-rule pt-6">
        <h2 className="font-serif text-lg text-ink mb-4">How an engagement starts</h2>
        <ol className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {ENGAGEMENT_STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-3">
              <span className="font-mono text-ink-muted text-sm mt-0.5">{i + 1}</span>
              <div>
                <p className="text-sm font-medium text-ink">{s.title}</p>
                <p className="text-sm text-ink-muted leading-relaxed">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Client work — the one anonymized case study ── */}
      <section aria-label="Client work" className="border-t border-rule pt-6">
        <h2 className="font-serif text-lg text-ink mb-3">Client work</h2>
        <p className="text-sm font-medium text-ink">
          {CASE_STUDY.client}
          <span className="ml-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">
            {CASE_STUDY.status}
          </span>
        </p>
        <p className="text-sm text-ink-muted leading-relaxed mt-1 max-w-[65ch]">{CASE_STUDY.body}</p>
      </section>

      {/* ── Data licensing — a different buyer (a platform, not a brand), so a quiet strip at the foot ── */}
      <section
        aria-label="Data licensing"
        className="border-t border-rule pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="max-w-2xl">
          <h2 className="font-serif text-lg text-ink mb-1">{DATA_LICENSING.title}</h2>
          <p className="text-ink-muted text-sm leading-relaxed">{DATA_LICENSING.blurb}</p>
        </div>
        <button
          onClick={() => open({
            plan: 'api', label: 'Data licensing', heading: 'License the Atlas corpus',
            source: 'pricing_data', engagement: false,
          })}
          className="shrink-0 rounded-lg border border-action bg-action-tint px-5 py-2.5 text-sm font-medium text-action hover:opacity-90 transition-opacity"
        >
          {DATA_LICENSING.cta} →
        </button>
      </section>

      {modal && (
        <RequestAccessModal
          plan={modal.plan}
          planLabel={modal.label}
          heading={modal.heading}
          source={modal.source}
          intro={
            modal.engagement
              ? 'Share your contact details and the work in question. We reply personally to set up a scoping call.'
              : 'Share your contact details and what you would build on the data. We reply personally.'
          }
          messagePlaceholder={modal.engagement ? ENGAGEMENT_MESSAGE_PROMPT : undefined}
          submitLabel="Get in touch"
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}

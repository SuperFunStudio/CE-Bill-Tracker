'use client';
import { useState } from 'react';
import Link from 'next/link';
import { CheckIcon } from '@/components/ui/icons';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { RequestAccessModal } from '@/components/access/RequestAccessModal';
import {
  WORK_HEADER, BESPOKE_OFFER, ENGAGEMENT_STEPS, ENGAGEMENT_MESSAGE_PROMPT, DATA_LICENSING,
} from '@/lib/tiers';
import { track } from '@/lib/analytics';
import type { PlanInterest } from '@/lib/api';
import { SAMPLE_DEEP_DIVE, sampleDeepDiveHref } from '@/content/deepDives/meta';

// Who you'd be talking to, named beside the call button (review, 2026-12-09). No photo (founder).
// A title, not one former role (founder, 2026-12-12); no clients named (they haven't approved it).
// The About page carries the full background.
function FounderNote() {
  return (
    <span className="text-sm leading-tight">
      with <Link href="/about" className="font-semibold text-ink hover:underline">Kenny Arnold</Link>
      <span className="block text-xs text-ink-subtle">
        Circular economy strategist ·{' '}
        <Link href="/about" className="text-action hover:underline">About</Link>
      </span>
    </span>
  );
}

interface ModalState {
  plan: PlanInterest;
  label: string;
  heading: string;
  source: string;
  engagement: boolean;
}

export default function WorkWithUsPage() {
  const [modal, setModal] = useState<ModalState | null>(null);

  function open(m: ModalState) {
    track('pricing_cta', { plan: m.plan, plan_label: m.label });
    setModal(m);
  }

  const chip = 'font-mono text-xs uppercase tracking-[0.08em] text-ink-muted border border-rule rounded px-2 py-0.5';
  const primaryBtn = 'w-full rounded-md bg-action text-on-action px-[18px] py-3 font-semibold text-[0.9375rem] transition-colors hover:bg-action-hover active:bg-action-press';
  const offer = BESPOKE_OFFER;

  return (
    <div className="page py-6 space-y-8">
      <GazetteHeader title={WORK_HEADER.title} subtitle={WORK_HEADER.tagline} />

      <section aria-label="What Atlas does" className="space-y-4">
        <p className="text-xl leading-snug text-ink max-w-[58ch]">{WORK_HEADER.lede}</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <button
            onClick={() => open({
              plan: 'bespoke', label: 'a scoping call', heading: 'Book a scoping call',
              source: 'pricing_scoping_call', engagement: true,
            })}
            className="rounded-lg bg-action text-bg font-semibold px-6 py-2.5 text-sm hover:opacity-90 transition-opacity"
          >
            Book a scoping call →
          </button>
          <FounderNote />
        </div>
        <p className="text-sm text-ink-subtle">
          Not ready for a call?{' '}
          <Link href="/producer-check" className="text-action hover:underline">
            Run the free Producer Check
          </Link>{' '}
          to see where you are the obligated producer.
        </p>
      </section>

      {/* ── The offer: one card, deliverables left, proof + CTA right (founder, 2026-12-15). Scenario
          modeling is not listed; it is raised in the conversation, not sold off the page. ── */}
      <section
        aria-label={offer.label}
        className="rounded-xl border border-ink bg-raised p-5 md:p-6 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_16rem] gap-6 md:gap-8"
      >
        <div>
          <span className={`inline-block mb-3 ${chip}`}>{offer.label}</span>
          <h2 className="font-serif text-xl leading-snug text-ink">{offer.title}</h2>
          <p className="text-sm text-ink-muted mt-2 mb-4 max-w-[60ch]">{offer.intro}</p>
          <ul className="space-y-3">
            {offer.items.map(item => (
              <li key={item.title} className="flex items-start gap-2 text-sm">
                <CheckIcon className="text-ink-muted text-xs mt-1 shrink-0" />
                <span className="text-ink-muted">
                  <span className="font-medium text-ink">{item.title}:</span> {item.body}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-end gap-4 md:border-l md:border-rule md:pl-8">
          {/* Proof of method: the published cups deep dive. */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-ink-subtle mb-1">{offer.proofLabel}</p>
            <Link
              href={sampleDeepDiveHref('work_with_us')}
              onClick={() => track('cta_click', { entry_source: 'work_sample_bespoke', slug: SAMPLE_DEEP_DIVE.slug })}
              className="text-sm text-action hover:underline"
            >
              {offer.proofLink} →
            </Link>
          </div>
          <button
            onClick={() => open({
              plan: offer.interest, label: offer.label, heading: offer.cta,
              source: 'pricing_bespoke', engagement: true,
            })}
            className={primaryBtn}
          >
            {offer.cta} →
          </button>
        </div>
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

      {/* No client work or case studies until the client approves, after the project ends
          (founder, 2026-12-08); a new framing for the kinds of projects comes later. */}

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

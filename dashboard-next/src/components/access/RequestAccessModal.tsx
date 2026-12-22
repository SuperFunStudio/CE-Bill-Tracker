'use client';
import { useState } from 'react';
import { requestAccess, type PlanInterest } from '@/lib/api';
import { track } from '@/lib/analytics';
import { getAttribution, attributionParams } from '@/lib/attribution';
import { CheckIcon } from '@/components/ui/icons';
import { DEEP_DIVE_UI, type FormUi } from '@/content/deepDives/i18n';

/**
 * The willingness-to-pay capture. Every paid-tier CTA and the Company Impact gate opens this; the
 * click + org + tier is the field experiment that sets pricing before any Stripe plumbing exists.
 */
export function RequestAccessModal({
  plan,
  planLabel,
  source,
  heading,
  intro,
  messagePlaceholder,
  submitLabel,
  defaultMessage,
  ui = DEEP_DIVE_UI.en.form,
  onClose,
}: {
  plan: PlanInterest;
  planLabel: string;
  source: string;
  /** Override the modal heading. Defaults to "Request {planLabel} access" — a walkthrough CTA passes
   *  "Book a walkthrough" so the form reads as a demo request, not a tier purchase. */
  heading?: string;
  /** Override the line under the heading. The default reads as early access to a tool; the
   *  engagement CTAs on /pricing pass a scoping-call line instead. */
  intro?: string;
  messagePlaceholder?: string;
  submitLabel?: string;
  /** Prefill the message, e.g. the Producer Check answers, so the reader needn't retype them. */
  defaultMessage?: string;
  /** The form's own labels, for a page in another language (a Spanish deep dive). English by default. */
  ui?: FormUi;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState(defaultMessage ?? '');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('submitting');
    setError('');
    try {
      // getAttribution() carries UTM + referrer; sent to our own backend so the lead-notification email
      // names the campaign that drove this request (e.g. "Campaign: linkedin / launch-post-3"). Empty
      // object when there's no marketing signal — the backend treats it as optional.
      const attribution = getAttribution();
      await requestAccess({
        email: email.trim(),
        name: name.trim() || undefined,
        organization: organization.trim() || undefined,
        plan_interest: plan,
        message: message.trim() || undefined,
        source,
        attribution: Object.keys(attribution).length ? attribution : undefined,
      });
      // Willingness-to-pay conversion. No PII — plan/source/utm enums only (see lib/analytics PII rule).
      // Mark as a Key Event in GA Admin to track it as a conversion.
      // entry_source, NOT source: `source` is a reserved GA4 event parameter that overrides session
      // attribution, so sending the CTA label here rewrote the visitor's acquisition channel (real
      // Direct/LinkedIn sessions were reported as sessionSource "pricing" / "home_walkthrough").
      // The API payload above still sends `source` — that's our own access_requests column, unrelated.
      track('request_access', {
        plan,
        entry_source: source,
        has_organization: organization.trim().length > 0,
        has_message: message.trim().length > 0,
        ...attributionParams(),
      });
      setStatus('done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('error');
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg bg-raised border border-rule shadow-pop p-6"
        onClick={e => e.stopPropagation()}
      >
        {status === 'done' ? (
          <div className="text-center space-y-3 py-2">
            <CheckIcon className="text-3xl mx-auto text-ink-muted" />
            <div className="text-ink font-semibold">{ui.received}</div>
            <p className="text-ink-subtle text-sm">
              {ui.reply}{' '}
              <span className="text-ink-muted">{email}</span> shortly.
            </p>
            <button onClick={onClose} className="text-ink-subtle text-xs underline hover:text-ink-muted">
              {ui.close}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <h2 className="font-serif text-xl text-ink">{heading ?? `Request ${planLabel} access`}</h2>
              <p className="text-ink-subtle text-sm mt-1">
                {intro ?? 'Share your contact details and how you would use Atlas. We reply personally.'}
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-ink-subtle text-xs uppercase">{ui.email}</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder={ui.emailPlaceholder}
                className="bg-bg border border-rule rounded px-3 py-2 text-sm text-ink placeholder-ink-subtle focus:outline-none focus:border-action"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-ink-subtle text-xs uppercase">{ui.name}</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder={ui.namePlaceholder}
                  className="bg-bg border border-rule rounded px-3 py-2 text-sm text-ink placeholder-ink-subtle focus:outline-none focus:border-action"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-ink-subtle text-xs uppercase">{ui.organization}</label>
                <input
                  type="text"
                  value={organization}
                  onChange={e => setOrganization(e.target.value)}
                  placeholder={ui.organizationPlaceholder}
                  className="bg-bg border border-rule rounded px-3 py-2 text-sm text-ink placeholder-ink-subtle focus:outline-none focus:border-action"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-ink-subtle text-xs uppercase">
                {ui.anything} <span className="normal-case">{ui.optional}</span>
              </label>
              <textarea
                value={message}
                onChange={e => setMessage(e.target.value)}
                rows={defaultMessage ? 4 : messagePlaceholder ? 3 : 2}
                placeholder={messagePlaceholder ?? 'Team size, use case, must-have features…'}
                className="bg-bg border border-rule rounded px-3 py-2 text-sm text-ink placeholder-ink-subtle focus:outline-none focus:border-action resize-none"
              />
            </div>
            {status === 'error' && <p className="text-urgency-high text-sm">{error}</p>}
            <div className="flex items-center justify-between gap-3">
              <button type="button" onClick={onClose} className="text-ink-subtle text-sm hover:text-ink-muted">
                {ui.cancel}
              </button>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="bg-action text-bg font-semibold px-5 py-2 rounded-lg text-sm hover:opacity-90 transition-opacity disabled:opacity-60"
              >
                {status === 'submitting' ? ui.sending : submitLabel ?? 'Request access'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

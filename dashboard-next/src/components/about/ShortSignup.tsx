'use client';
// The landing's signup: email and products only (review, 2026-12-09: the five-field form asked too much
// before it gave anything). Same double opt-in subscription as the full form (/subscriptions), every
// region; the products narrow the emails to their materials.
import { useState } from 'react';
import { subscribe } from '@/lib/api';
import { track } from '@/lib/analytics';
import { STREAMS, STREAM_KEYS, streamMaterials, type Stream } from '@/lib/producerProfile';
import { CheckIcon } from '@/components/ui/icons';

export function ShortSignup({ id, className = '' }: { id?: string; className?: string }) {
  const [email, setEmail] = useState('');
  const [streams, setStreams] = useState<Stream[]>([]);
  const [status, setStatus] = useState<'idle' | 'sending' | 'pending' | 'error'>('idle');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    const materials = streamMaterials(streams);
    try {
      const r = await subscribe({
        email: email.trim(),
        region_scope: {},
        instrument_types: ['ALL'],
        material_categories: materials.length ? materials : ['ALL'],
      });
      track('subscribe', { where: 'landing_short', streams_count: streams.length, pending_confirmation: r.pending_confirmation });
      setStatus('pending');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id={id} aria-labelledby="short-signup-title" className={`scroll-mt-20 ${className}`}>
      <h2 id="short-signup-title" className="font-serif text-2xl text-ink">Email updates</h2>
      <p className="mt-1 max-w-[60ch] text-sm text-ink-muted">
        New laws, status changes and deadlines for the products you pick. Every region; unsubscribe in one click.
      </p>
      {status === 'pending' ? (
        <p className="mt-4 text-sm text-ink-muted">
          Check your inbox: we sent a confirmation link to <span className="text-ink">{email.trim()}</span>. Updates start once you click it.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-4 space-y-3">
          <fieldset>
            <legend className="text-xs text-ink-subtle">Products (optional; none means every product)</legend>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {STREAM_KEYS.map(k => {
                const on = streams.includes(k);
                return (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setStreams(l => (on ? l.filter(x => x !== k) : [...l, k]))}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md border px-3 py-1 text-sm transition-colors ${
                      on ? 'border-action bg-action-tint text-ink' : 'border-rule text-ink-muted hover:border-action/40 hover:text-ink'
                    }`}
                  >
                    {on && <CheckIcon className="text-xs" />}
                    {STREAMS[k].label}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <div className="flex flex-wrap items-end gap-3">
            <label className="flex min-w-[16rem] flex-1 flex-col gap-1 text-xs text-ink-subtle sm:max-w-sm">
              Email
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-11 rounded-md border border-rule bg-bg px-3 text-sm text-ink placeholder-ink-subtle focus:border-action focus:outline-none"
              />
            </label>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="h-11 rounded-md bg-action px-5 text-sm font-semibold text-on-action hover:bg-action-hover disabled:opacity-60"
            >
              {status === 'sending' ? 'Signing up…' : 'Sign up'}
            </button>
          </div>
          {status === 'error' && <p className="text-sm text-urgency-high">That didn&apos;t go through. Try again shortly.</p>}
          <p className="text-xs text-ink-subtle">
            We email a link to confirm the address first. See our <a href="/privacy" className="underline hover:text-ink-muted">Privacy Policy</a>.
          </p>
        </form>
      )}
    </section>
  );
}

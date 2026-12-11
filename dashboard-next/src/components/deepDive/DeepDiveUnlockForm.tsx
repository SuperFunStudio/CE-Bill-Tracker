'use client';
// The password form on a locked deep dive (see lib/deepDiveLock.ts: a soft gate, one shared password).
// A correct password stores the key and sets <html data-dd-unlocked>, which globals.css uses to swap
// this form for the dive. No reload: the dive is already in the page, only hidden.

import { useEffect, useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import { RequestAccessModal } from '@/components/access/RequestAccessModal';
import {
  DEEP_DIVE_KEY, DEEP_DIVE_OPEN_ATTR, DEEP_DIVE_STORAGE, DEEP_DIVE_UNLOCKED_ATTR, hashDeepDivePassword, isSampleVisit,
} from '@/lib/deepDiveLock';

function unlock() {
  document.documentElement.setAttribute(DEEP_DIVE_UNLOCKED_ATTR, '');
}

export function DeepDiveUnlockForm({ slug }: { slug: string }) {
  const [password, setPassword] = useState('');
  const [wrong, setWrong] = useState(false);
  const [busy, setBusy] = useState(false);
  const [asking, setAsking] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // The inline pre-paint script only runs on a full page load. After a client-side navigation (from
  // the /deep-dives index or a "See a sample" link, say) this catches a visitor who has already
  // unlocked, or a sample visit, which opens only this dive's <article>.
  useEffect(() => {
    if (isSampleVisit(slug, window.location.search)) {
      root.current?.closest('article')?.setAttribute(DEEP_DIVE_OPEN_ATTR, '');
      track('deep_dive_unlock', { slug, method: 'sample' });
    }
    try {
      if (localStorage.getItem(DEEP_DIVE_STORAGE) === DEEP_DIVE_KEY) unlock();
    } catch { /* storage blocked: they'll be asked */ }
  }, [slug]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!password.trim() || busy) return;
    setBusy(true);
    const key = await hashDeepDivePassword(password);
    setBusy(false);
    if (key !== DEEP_DIVE_KEY) {
      setWrong(true);
      track('deep_dive_unlock_failed', { slug });
      return;
    }
    try { localStorage.setItem(DEEP_DIVE_STORAGE, key); } catch { /* unlocks for this visit only */ }
    track('deep_dive_unlock', { slug, method: 'password' });
    unlock();
  }

  return (
    <div ref={root} className="max-w-[34rem] space-y-4 rounded-lg border border-rule bg-raised p-5">
      <p className="text-base leading-relaxed text-ink">
        This deep dive is shared with clients. Enter the password to read it.
      </p>
      <form onSubmit={submit} className="space-y-3">
        <label htmlFor="deep-dive-password" className="field-label block">Password</label>
        <div className="flex flex-wrap gap-2">
          <input
            id="deep-dive-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={e => { setPassword(e.target.value); setWrong(false); }}
            aria-invalid={wrong}
            aria-describedby={wrong ? 'deep-dive-password-error' : undefined}
            className="min-w-0 flex-1 rounded-md border border-[var(--atlas-border-control)] bg-bg px-3 py-2 text-base text-ink"
          />
          <button
            type="submit"
            disabled={busy}
            className="rounded-md bg-action px-4 py-2 text-sm font-medium text-on-action transition-colors hover:bg-action-hover disabled:opacity-60"
          >
            Open the deep dive
          </button>
        </div>
        {wrong && (
          <p id="deep-dive-password-error" role="alert" className="text-sm text-[var(--atlas-status-deadline)]">
            That password isn&apos;t right. Check it and try again.
          </p>
        )}
      </form>
      <p className="text-sm text-ink-muted">
        Need the password?{' '}
        <button
          type="button"
          onClick={() => { track('cta_click', { entry_source: 'deep_dive_password_request', slug }); setAsking(true); }}
          className="text-action underline underline-offset-2 hover:text-action-hover"
        >
          Get in touch
        </button>
      </p>
      {asking && (
        <RequestAccessModal
          plan="design"
          planLabel="a deep dive"
          heading="Request access to this deep dive"
          source={`deep_dive_password_${slug}`}
          intro="Tell us who you are and what you're working on, and we'll send you the password."
          messagePlaceholder="Your company, and the products or markets you're looking at"
          submitLabel="Request access"
          onClose={() => setAsking(false)}
        />
      )}
    </div>
  );
}

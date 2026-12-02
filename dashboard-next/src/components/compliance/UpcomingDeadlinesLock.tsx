'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/components/auth/AuthContext';
import { track, trackGateShown, trackGateHit } from '@/lib/analytics';
import { LockIcon } from '@/components/ui/icons';

/** GA `feature` label for every gate event this card emits — keep in sync with the useProGate callers. */
const FEATURE = 'upcoming_deadlines';

/**
 * The sign-in card shown below the teaser rows (the soonest few deadlines an anonymous visitor sees;
 * the full calendar is served to any signed-in account, server-side). Only anonymous visitors reach
 * it: no paid tier gates the calendar any more, so the one way through is a free account.
 */
export function UpcomingDeadlinesLock({ lockedCount }: { lockedCount?: number }) {
  const { openAuth } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true); // triggers the fade-in transition
    // Impression. deadlines_lock_shown is kept alongside the generic gate_shown purely to preserve the
    // existing time series — new analysis should use gate_shown, which every wall now emits.
    track('deadlines_lock_shown', { feature: FEATURE });
    trackGateShown('account', FEATURE);
  }, []);

  function signIn() {
    trackGateHit('account', 'sign_in', FEATURE);
    track('deadlines_lock_cta', { action: 'sign_in' });
    openAuth();
  }

  return (
    <div
      className={`mx-auto w-full max-w-md rounded-panel border border-rule bg-raised p-7 text-center space-y-5 shadow-pop transition-opacity duration-700 ${
        mounted ? 'opacity-100' : 'opacity-0'
      }`}
    >
        <LockIcon className="text-3xl text-ink-muted mx-auto" />
        <div>
          <h2 className="font-serif text-xl text-ink mb-1">
            {lockedCount && lockedCount > 0
              ? `${lockedCount} more deadline${lockedCount === 1 ? '' : 's'}`
              : 'Every upcoming deadline'}
          </h2>
          <p className="text-ink-muted text-sm leading-relaxed">
            Every compliance deadline on one timeline, filtered to your scope. Free with an account.
          </p>
        </div>

        <button
          onClick={signIn}
          className="w-full rounded-lg bg-action text-bg px-4 py-2.5 font-medium text-sm hover:opacity-90 transition-opacity"
        >
          Sign in to see all
        </button>

        <Link
          href="/"
          className="block text-xs text-ink-subtle hover:text-ink transition-colors pt-1"
        >
          ← Back to the Bill Explorer
        </Link>
    </div>
  );
}

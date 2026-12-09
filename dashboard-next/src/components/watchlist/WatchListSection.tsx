'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { BillTable } from '@/components/bills/BillTable';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SkeletonList } from '@/components/ui/SkeletonList';
import { StarIcon } from '@/components/ui/icons';
import { GateCard } from '@/components/ui/GateCard';
import { useAuth } from '@/components/auth/AuthContext';
import { useWatchlist } from '@/components/watchlist/WatchlistContext';
import { useBills } from '@/hooks/useBills';
import {
  getWatchlistPrefs,
  saveWatchlistPrefs,
  type WatchlistAlertEvent,
  type WatchlistPrefs,
} from '@/lib/userSettings';

/** The user's watch list — their starred bills + per-account alert preferences. Self-gating:
 *  routes anon→sign-in; a signed-in account sees its bills. Lives at the top of /library ("My Library"); the
 *  old standalone /watchlist route now redirects here. */
export function WatchListSection() {
  const { user, loading, openAuth } = useAuth();
  const { watched, ready } = useWatchlist();
  // regions: 'all' — without it /bills answers US-only, and a starred French or EU law never showed.
  const { data: bills = [] } = useBills({ ce_relevant: true, limit: 5000, regions: 'all' });

  const watchedBills = useMemo(
    () => bills.filter(b => watched.has(b.id)),
    [bills, watched],
  );

  return (
    <div className="space-y-4">
      <SectionHeader title="Your Watch List" subtitle="Bills you're following — starred from anywhere in the explorer." />

      {loading ? (
        <SkeletonList rows={4} />
      ) : !user ? (
        <GateCard
          gate="account"
          feature="watchlist"
          outcome="sign_in"
          icon={<StarIcon className="text-2xl text-ink-muted" />}
          title="Sign in to use watch lists"
          body="Star any bill to follow it, and it'll show up here across all your devices."
          cta="Sign in"
          onClick={openAuth}
        />
      ) : !ready ? (
        <p className="text-ink-subtle text-sm">Loading your watchlist…</p>
      ) : watched.size === 0 ? (
        <div className="rounded-lg border border-rule bg-raised p-8 text-center space-y-2">
          <StarIcon className="text-2xl text-ink-subtle mx-auto" />
          <p className="text-ink font-medium">No bills yet</p>
          <p className="text-ink-muted text-sm">
            Open <Link href="/explore" className="text-action hover:underline">Explore</Link> and tap the ☆ on any
            bill to start following it.
          </p>
        </div>
      ) : (
        <>
          <NotifyPrefs />
          <BillTable bills={watchedBills} />
        </>
      )}
    </div>
  );
}

// The last two are opt-in extras: off unless the user checks them, and the backend never defaults
// them on — so unchecked here really means "no extra email".
// When each one sends, from app/scheduler/jobs.py and settings.deadline_reminder_days: bill changes are
// checked every 30 minutes (08:00–18:00 UTC), deadline reminders once a day (one email per deadline,
// when it's 30 days out), the weekly digest Mondays instead of the monthly one on the 1st.
const ALERT_OPTIONS: { event: WatchlistAlertEvent; label: string; hint: string }[] = [
  { event: 'status_change', label: 'Status changes', hint: 'When a bill you follow is introduced, passes, is signed or vetoed. Checked every 30 minutes.' },
  {
    event: 'deadline',
    label: 'Deadline reminders',
    hint: 'One email when a deadline on a bill you follow is 30 days away.',
  },
  {
    event: 'weekly_digest',
    label: 'Weekly digest',
    hint: 'A Monday roundup of what moved, instead of the monthly one on the 1st.',
  },
];

/** Pro per-account control for which events email the user about their watched bills. */
function NotifyPrefs() {
  const { getToken } = useAuth();
  const [prefs, setPrefs] = useState<WatchlistPrefs | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      const p = await getWatchlistPrefs(await getToken());
      if (active) setPrefs(p);
    })();
    return () => {
      active = false;
    };
  }, [getToken]);

  const [saveError, setSaveError] = useState(false);
  const persist = useCallback(
    async (next: WatchlistPrefs) => {
      const prev = prefs;
      setPrefs(next); // optimistic
      setSaveError(false);
      try {
        await saveWatchlistPrefs(await getToken(), next);
      } catch {
        setPrefs(prev); // reconcile on failure, and say so: a silent revert reads as a dead checkbox
        setSaveError(true);
      }
    },
    [prefs, getToken],
  );

  if (!prefs) return null;

  const toggle = (event: WatchlistAlertEvent) => {
    const on = prefs.alert_on.includes(event);
    const alert_on = on
      ? prefs.alert_on.filter(e => e !== event)
      : [...prefs.alert_on, event];
    persist({ ...prefs, alert_on });
  };

  return (
    <div className="rounded-lg border border-rule bg-raised p-4 space-y-3">
      <div>
        <p className="text-ink text-sm font-medium">Email me about these bills</p>
        <p className="text-ink-subtle text-xs">Choose what we send and when.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {ALERT_OPTIONS.map(({ event, label, hint }) => (
          <label key={event} className="flex min-h-[44px] cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              checked={prefs.alert_on.includes(event)}
              onChange={() => toggle(event)}
              className="accent-green-accent mt-0.5 h-5 w-5 shrink-0"
            />
            <span>
              <span className="block text-sm font-medium text-ink">{label}</span>
              <span className="block text-xs leading-snug text-ink-subtle">{hint}</span>
            </span>
          </label>
        ))}
      </div>
      {saveError && <p className="text-xs text-urgency-high">That didn&apos;t save. Try again in a moment.</p>}
    </div>
  );
}

'use client';
import { useQuery } from '@tanstack/react-query';
import { fetchDeadlines, fetchDeadlineStats } from '@/lib/api';
import { resilient, getSnapshot } from '@/lib/snapshot';
import { useAuth } from '@/components/auth/AuthContext';
import type { DeadlineParams, DeadlineSummary, DeadlineStats } from '@/lib/types';

const STALE = 5 * 60 * 1000;

/**
 * The Upcoming Deadlines list. The server gates this: a Pro seat (token attached) gets the full merged
 * calendar, everyone else gets the soonest few rows as a teaser. We key the query on `pro` and DON'T
 * route it through the CDN-snapshot cache — that store is auth-agnostic, so caching a Pro user's full
 * list there could leak it into a later free session on the same browser. Counts come from the
 * ungated useDeadlineStats instead.
 */
export function useDeadlines(params?: DeadlineParams) {
  const { isPro, isAdmin, getToken } = useAuth();
  const pro = isPro || isAdmin;
  return useQuery({
    queryKey: ['deadlines', params, pro],
    queryFn: async () => fetchDeadlines(params, pro ? await getToken() : null),
    staleTime: STALE,
  });
}

/** Whether these parameters ask for exactly what the baked snapshot holds: the API's default region
 *  (no region sent), no product or state filter, three years ahead (scripts/build-snapshot.mjs,
 *  deadlines-summary?days_ahead=1095). */
function isSnapshotQuery(params?: DeadlineParams): boolean {
  if (!params) return false;
  const p = params as Record<string, unknown>;
  const filtered = ['region', 'regions', 'materials', 'states', 'state'].some(k => p[k] != null && p[k] !== '');
  return !filtered && p.days_ahead === 1095;
}

/**
 * Ungated aggregate counts. The snapshot (one stored summary, keyed by name only) is used for first
 * paint and offline ONLY when the parameters match it. A scoped query used to read and overwrite that
 * same entry, so a reload first painted the previous scope's figures ("8 deadlines, next Dec 31") and
 * then swapped in this scope's ("0, none scheduled").
 */
export function useDeadlineStats(params?: DeadlineParams) {
  const snap = isSnapshotQuery(params);
  return useQuery({
    queryKey: ['deadlineStats', params],
    queryFn: () => (snap ? resilient('deadlines-summary', () => fetchDeadlineStats(params)) : fetchDeadlineStats(params)),
    placeholderData: snap ? () => getSnapshot<DeadlineStats>('deadlines-summary') ?? undefined : undefined,
    staleTime: STALE,
  });
}

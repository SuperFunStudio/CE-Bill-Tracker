'use client';
import { useEffect } from 'react';
import { useAuth } from '@/components/auth/AuthContext';
import { markInternalTraffic, clearInternalTraffic, watchForHumanInteraction } from '@/lib/analytics';

/**
 * Classifies this visitor for GA so reports can separate real people from noise (see the traffic
 * classification notes in lib/analytics.ts). Renders nothing.
 *
 * - Internal: any device that signs in as an admin is tagged traffic_type='internal' from then on.
 *   Devices that never sign in (a phone used to spot-check the site) can be tagged by visiting any
 *   page with `?internal=1`; `?internal=0` untags. Both stick in localStorage.
 * - Human: one `human_interaction` event per session on first real input.
 */
export function AnalyticsSignals() {
  const { isAdmin } = useAuth();

  useEffect(() => {
    if (isAdmin) markInternalTraffic();
  }, [isAdmin]);

  useEffect(() => {
    const flag = new URLSearchParams(window.location.search).get('internal');
    if (flag === '1') markInternalTraffic();
    else if (flag === '0') clearInternalTraffic(); // takes full effect on the next page load
    return watchForHumanInteraction();
  }, []);

  return null;
}

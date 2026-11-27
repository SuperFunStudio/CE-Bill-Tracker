'use client';
import { useEffect } from 'react';
import { billHref } from '@/lib/utils';

/**
 * Rendered on the 404 page. A bill page's URL carries a slug built from its number and title
 * (/bill/<id>/<slug>/), and the static export only serves the current slug — so when a title is
 * corrected (scripts/normalize_titles.py), every earlier link to that bill would 404. The id is stable,
 * so look it up in the baked corpus snapshot and replace the URL with the bill's current one.
 * Renders nothing; does nothing on any other path.
 */
export function StaleBillRedirect() {
  useEffect(() => {
    const m = window.location.pathname.match(/^\/bill\/(\d+)(?:\/|$)/);
    if (!m) return;
    const id = Number(m[1]);
    let alive = true;
    fetch('/data/bills.json')
      .then(r => (r.ok ? r.json() : []))
      .then((bills: { id: number; bill_number?: string | null; title?: string | null }[]) => {
        if (!alive || !Array.isArray(bills)) return;
        const bill = bills.find(b => b.id === id);
        if (!bill) return;
        const href = billHref(bill);
        if (href !== window.location.pathname) window.location.replace(href + window.location.hash);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return null;
}

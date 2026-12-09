'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/** "Work with us" moved from /pricing to /work-with-us (2026-12-08). Firebase Hosting answers /pricing
 *  with a 301 (firebase.json "redirects"), so this stub only runs where those rules don't: `next dev`
 *  and any other static host. It keeps old links, bookmarks and emails landing on the page, query and
 *  hash included. Mirrors the /company and /watchlist stubs. */
export default function PricingRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace(`/work-with-us/${window.location.search}${window.location.hash}`);
  }, [router]);

  return <p className="p-6 text-ink-subtle text-sm">Redirecting to Work with us…</p>;
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { GazetteHeader } from '@/components/ui/GazetteHeader';

/**
 * /bill/ — the fallback for bill URLs that no longer match a page.
 *
 * A bill's URL carries a slug built from its number and title (/bill/<id>/<slug>/), and the static
 * export serves only the CURRENT slug. When titles are corrected (the 2026-12-18 English-title repair
 * changed 629 of them), every earlier URL for those bills 404'd: Search Console counted 207 of them.
 * The 404 page already tried to fix this in JavaScript (StaleBillRedirect), but a crawler doesn't run
 * JavaScript on a page that answers 404, so the redirect never reached Google.
 *
 * firebase.json now rewrites any /bill/** path with no file of its own to this page, which answers 200.
 * The inline script below looks the id up in /bill/paths.json and replaces the location with the
 * bill's current URL — Google treats that as a redirect. Firebase serves exact files before rewrites,
 * so current bill pages are never touched. noindex: if the id is unknown (a bill that left the
 * corpus), this page must not be indexed in its place.
 */
export const metadata: Metadata = {
  title: 'Finding this bill | Atlas Circular',
  robots: { index: false, follow: true },
};

const REDIRECT_SCRIPT = `(function(){
  var m = location.pathname.match(/^\\/bill\\/(\\d+)(?:\\/|$)/);
  if (!m) return;
  fetch('/bill/paths.json').then(function(r){ return r.ok ? r.json() : {}; }).then(function(paths){
    var slug = paths[m[1]];
    var href = slug ? '/bill/' + m[1] + '/' + slug + '/' : null;
    if (href && href !== location.pathname) { location.replace(href + location.hash); return; }
    var el = document.getElementById('bill-lookup-status');
    if (el) el.textContent = "We couldn't find this bill. It may have been removed from the Atlas.";
  }).catch(function(){});
})();`;

export default function BillFallbackPage() {
  return (
    <div className="page measure py-10 space-y-8">
      <script dangerouslySetInnerHTML={{ __html: REDIRECT_SCRIPT }} />
      <GazetteHeader title="Finding this bill" subtitle="This bill's address has changed." />
      <p id="bill-lookup-status" className="text-ink-muted text-body leading-relaxed">
        Taking you to its current page…
      </p>
      <p className="text-body">
        <Link href="/" className="text-action hover:underline">
          Explore every tracked measure →
        </Link>
      </p>
    </div>
  );
}

'use client';
// The deep dive page's interactive pieces. The article itself is server-rendered (indexable, no
// content in the JS bundle); these islands add measurement, sharing and the request form.
//
// GA events (all carry slug):
//   deep_dive_view          on load; from = ?from= (e.g. dashboard) or the referrer's host
//   deep_dive_read          scroll depth 50 and 100 (once each)
//   deep_dive_source_click  a link out of the article; host = the source's domain
//   deep_dive_share         method = native | copy
//   cta_click               entry_source = deep_dive_request_<where>, then the request modal's own
//                           request_access events (lead source deep_dive_<slug>)
import { useEffect, useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import { RequestAccessModal } from '@/components/access/RequestAccessModal';
import { CheckIcon } from '@/components/ui/icons';

const SITE_URL = 'https://www.atlascircular.com';

// One view per arrival: React's dev double-mount (and any remount within a second) mustn't count twice.
let lastView = { slug: '', at: 0 };

export function DeepDiveTracker({ slug }: { slug: string }) {
  const sent = useRef(new Set<number>());
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    let from = params.get('from') ?? '';
    if (!from && document.referrer) {
      try {
        const host = new URL(document.referrer).host;
        from = host === window.location.host ? 'internal' : host;
      } catch { /* unreadable referrer */ }
    }
    const now = Date.now();
    if (lastView.slug !== slug || now - lastView.at > 1000) track('deep_dive_view', { slug, from: from || 'direct' });
    lastView = { slug, at: now };

    const onScroll = () => {
      const el = document.getElementById('deep-dive-body');
      if (!el) return;
      const r = el.getBoundingClientRect();
      const seen = (window.innerHeight - r.top) / r.height;
      for (const depth of [50, 100]) {
        if (seen * 100 >= depth && !sent.current.has(depth)) {
          sent.current.add(depth);
          track('deep_dive_read', { slug, depth });
        }
      }
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest('a');
      if (!a || !a.closest('#deep-dive-body')) return;
      try {
        const u = new URL(a.href);
        if (u.host !== window.location.host) track('deep_dive_source_click', { slug, host: u.host });
      } catch { /* not a URL */ }
    };
    // The site scrolls inside its layout container, not the window, and scroll events don't bubble:
    // listen in the capture phase on the document to hear whichever element scrolls.
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    document.addEventListener('click', onClick);
    onScroll();
    return () => {
      document.removeEventListener('scroll', onScroll, { capture: true });
      document.removeEventListener('click', onClick);
    };
  }, [slug]);
  return null;
}

export function ShareDeepDive({ slug, title }: { slug: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const url = `${SITE_URL}/deep-dives/${slug}/`;
  async function onShare() {
    const mobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
    if (mobile && navigator.share) {
      try {
        await navigator.share({ title, url });
        track('deep_dive_share', { slug, method: 'native' });
        return;
      } catch { /* dismissed: fall through to copy */ }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      track('deep_dive_share', { slug, method: 'copy' });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt('Copy this link:', url);
    }
  }
  return (
    <button
      type="button"
      onClick={onShare}
      className={`inline-flex items-center gap-1.5 rounded-md border border-rule bg-raised px-3 py-1.5 text-sm transition-colors ${copied ? 'text-action' : 'text-ink-muted hover:text-ink'}`}
    >
      {copied ? <CheckIcon /> : null}
      {copied ? 'Link copied' : 'Share'}
    </button>
  );
}

/** The request button, with its own form. `where` names the spot for the cta_click event. */
export function RequestDeepDive({ slug, where, className, label = 'Request a deep dive' }: {
  slug: string;
  where: string;
  className?: string;
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => { track('cta_click', { entry_source: `deep_dive_request_${where}`, slug }); setOpen(true); }}
        className={className ?? 'rounded-md bg-action px-4 py-2 text-sm font-semibold text-on-action transition-colors hover:bg-action-hover'}
      >
        {label}
      </button>
      {open && (
        <RequestAccessModal
          plan="design"
          planLabel="a product deep dive"
          heading="Request a deep dive"
          source={`deep_dive_${slug}`}
          intro="Tell us the product and the markets. We reply personally to scope it, and a written scope comes before any commitment."
          messagePlaceholder="The product (for example, takeaway containers), its materials, and where you sell it"
          submitLabel="Send request"
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

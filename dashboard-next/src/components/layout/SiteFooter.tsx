import Link from 'next/link';
import { SITE_NAME, SITE_TAGLINE } from '@/lib/brand';

/**
 * Global site footer — rendered at the bottom of every (non-embed) page by AppShell: the link/brand rail.
 *
 * The "free month of Pro" referral band that used to sit above the rail was pulled on 2026-12-01, along
 * with its email-footer twin (app/alerts/email_shell.py). /pricing now sells engagements and no longer
 * advertises self-serve tiers, so a sitewide Pro offer pointed readers at something we've stopped
 * selling. It stays out until there's a sharing incentive that fits the engagement model; the old band
 * (id="refer", useReferralShare('footer')) is in git history if it's useful as a starting point.
 */
export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border-default bg-bg-secondary">
      {/* Link + brand rail. */}
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="text-text-muted">
          <p className="font-serif text-base text-text-primary">{SITE_NAME}</p>
          {/* The brand tagline lives here (and in the page metadata) rather than under the nav
              wordmark, where the bar's fixed height forced it too small to read. */}
          <p className="text-meta">{SITE_TAGLINE} · Beta</p>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-text-secondary">
          <Link href="/about" className="transition-colors hover:text-text-primary">About</Link>
          <Link href="/pricing" className="transition-colors hover:text-text-primary">Work with us</Link>
          <Link href="/faq" className="transition-colors hover:text-text-primary">FAQ</Link>
          <Link href="/methodology" className="transition-colors hover:text-text-primary">Methodology</Link>
          <Link href="/terms" className="transition-colors hover:text-text-primary">Terms</Link>
          <Link href="/privacy" className="transition-colors hover:text-text-primary">Privacy</Link>
        </nav>
      </div>
    </footer>
  );
}

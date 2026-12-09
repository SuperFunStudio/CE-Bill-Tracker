'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { DOORS_LAYOUT } from '@/lib/doors';
import { useAuth } from './AuthContext';
import { openBillingPortal } from '@/lib/billing';

/**
 * Top-nav auth control. Two variants:
 *  - `bar` (default): compact pill for the desktop section bar; logged-in state opens a nested
 *    absolute-positioned dropdown.
 *  - `menu`: flat, full-width rows for the mobile hamburger menu. The nested dropdown doesn't work
 *    there (it gets clipped at the screen edge, and the menu's own close-on-tap would dismiss it
 *    before it opens), so we inline every action as its own row instead. `onNavigate` lets the
 *    parent close the mobile menu after a row is tapped.
 */
// Doors layout: the library (starred bills, saved packages) lives on the dashboard.
const LIBRARY_HREF = DOORS_LAYOUT ? '/dashboard/#library' : '/watchlist';
const LIBRARY_LABEL = DOORS_LAYOUT ? 'My library' : 'My watchlist';

export function AuthButton({
  variant = 'bar',
  onNavigate,
}: {
  variant?: 'bar' | 'menu';
  onNavigate?: () => void;
} = {}) {
  const { user, loading, entitlement, openAuth, signOut, getToken } = useAuth();
  // Only a legacy paid subscriber has a Stripe plan to manage; no new subscriptions are sold.
  const hasBilling = !!entitlement && entitlement.plan !== 'free';
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  if (loading) return <span className="text-ink-subtle text-xs">…</span>;

  // ── Mobile menu variant: flat rows, no nested dropdown ──────────────────────────────
  if (variant === 'menu') {
    const rowCls =
      'flex w-full items-center gap-3 px-3 py-2 rounded-lg text-sm text-ink-muted hover:bg-bg hover:text-ink transition-colors text-left';
    if (!user) {
      return (
        <button
          onClick={() => { onNavigate?.(); openAuth(); }}
          className="flex w-full items-center justify-center rounded-lg border border-action bg-action-tint px-3 py-2 text-sm font-medium text-action hover:opacity-90 transition-opacity"
        >
          Sign in / Sign up
        </button>
      );
    }
    return (
      <div className="space-y-1">
        <div className="flex items-center gap-2 px-3 py-1">
          <span className="text-xs text-ink-subtle truncate">{user.email ?? 'Account'}</span>
        </div>
        <Link href="/account" onClick={onNavigate} className={rowCls}>Account settings</Link>
        <Link href={LIBRARY_HREF} onClick={onNavigate} className={rowCls}>{LIBRARY_LABEL}</Link>
        {hasBilling && (
          <button
            onClick={async () => { onNavigate?.(); try { await openBillingPortal(getToken); } catch {} }}
            className={rowCls}
          >
            Manage plan
          </button>
        )}
        <button
          onClick={async () => { onNavigate?.(); await signOut(); }}
          className={rowCls}
        >
          Sign out
        </button>
      </div>
    );
  }

  // ── Desktop bar variant (default) ───────────────────────────────────────────────────
  if (!user) {
    return (
      <button
        onClick={openAuth}
        className="inline-flex items-center rounded-lg border border-action bg-action px-3 py-1 text-xs font-medium text-bg hover:opacity-90 transition-opacity"
      >
        Sign up
      </button>
    );
  }

  const label = user.email ?? 'Account';
  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Account menu for ${label}`}
        className="inline-flex items-center gap-1.5 rounded-lg border border-rule bg-bg px-3 py-1 text-xs text-ink-muted hover:text-ink transition-colors"
      >
        <span className="max-w-[12ch] truncate">{label}</span>
        <span aria-hidden className={`text-[0.625rem] transition-transform ${open ? 'rotate-180' : ''}`}>▼</span>
      </button>
      {open && (
        <div className="absolute right-0 mt-1 w-48 rounded-lg border border-rule bg-raised shadow-pop p-1 z-50">
          <Link
            href="/account"
            onClick={() => setOpen(false)}
            className="block w-full text-left px-3 py-2 text-sm text-ink-muted hover:bg-bg rounded"
          >
            Account settings
          </Link>
          <Link
            href={LIBRARY_HREF}
            onClick={() => setOpen(false)}
            className="block w-full text-left px-3 py-2 text-sm text-ink-muted hover:bg-bg rounded"
          >
            {LIBRARY_LABEL}
          </Link>
          {hasBilling && (
            <button
              onClick={async () => { setOpen(false); try { await openBillingPortal(getToken); } catch {} }}
              className="block w-full text-left px-3 py-2 text-sm text-ink-muted hover:bg-bg rounded"
            >
              Manage plan
            </button>
          )}
          <button
            onClick={async () => { setOpen(false); await signOut(); }}
            className="block w-full text-left px-3 py-2 text-sm text-ink-muted hover:bg-bg rounded"
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}

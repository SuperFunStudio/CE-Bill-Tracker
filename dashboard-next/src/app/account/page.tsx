'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { LockIcon, StarIcon } from '@/components/ui/icons';
import { useAuth } from '@/components/auth/AuthContext';
import { useBeta } from '@/components/settings/BetaContext';
import { useTheme, type ThemePreference } from '@/components/layout/ThemeContext';
import { openBillingPortal, portalErrorMessage, deleteAccount } from '@/lib/billing';
import { PRO } from '@/lib/tiers';
import { track } from '@/lib/analytics';

/** Friendly label for a Firebase provider id (the first linked sign-in method). */
function providerLabel(id: string | undefined): string {
  if (id === 'google.com') return 'Google';
  if (id === 'password') return 'Email & password';
  return id ?? '—';
}

function formatDate(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? '—'
    : d.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function AccountPage() {
  const { user, loading, entitlement, openAuth, signOut, getToken } = useAuth();

  return (
    <div className="page py-6 space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <GazetteHeader title="Account" subtitle="Profile, plan and data" />
        {/* Sign out sits where people look for it. It also lives in the nav's account menu, but on a
            phone that's the bottom of the hamburger list, and readers missed it (founder, 2026-12-08). */}
        {user && (
          <button
            type="button"
            onClick={() => { void signOut(); }}
            className="min-h-[44px] rounded-md border border-rule px-4 text-sm font-medium text-ink hover:border-ink-subtle"
          >
            Sign out
          </button>
        )}
      </div>

      {loading ? (
        <p className="text-ink-subtle text-sm">Loading…</p>
      ) : !user ? (
        <div className="rounded-lg border border-rule bg-surface p-8 text-center space-y-3 max-w-xl mx-auto">
          <LockIcon className="text-2xl text-ink-muted mx-auto" />
          <h2 className="font-serif text-xl text-ink">Sign in to manage your account</h2>
          <p className="text-ink-muted text-sm leading-relaxed">
            Sign in to view your profile, change your plan, or delete your account.
          </p>
          <button
            onClick={openAuth}
            className="inline-flex items-center gap-2 rounded-lg bg-action text-bg px-5 py-2.5 font-medium text-sm hover:opacity-90 transition-opacity"
          >
            Sign in
          </button>
        </div>
      ) : (
        <>
          <ProfileCard
            email={user.email ?? '—'}
            created={formatDate(user.metadata?.creationTime)}
            provider={providerLabel(user.providerData?.[0]?.providerId)}
          />
          {/* Billing only for a legacy paid subscriber: no plans are sold, and every account has
              full access, so a free account has nothing to manage here. */}
          {entitlement && entitlement.plan !== 'free' && <PlanCard
            plan={entitlement?.plan ?? 'free'}
            status={entitlement?.status ?? null}
            periodEnd={entitlement?.current_period_end ?? null}
            founding={!!entitlement?.is_founding}
            getToken={getToken}
          />}
          <DataCard />
          <AppearanceCard />
          <BetaCard />
          <DangerZone
            email={user.email ?? ''}
            getToken={getToken}
            signOut={signOut}
          />
        </>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-rule bg-raised p-5 space-y-4">
      <h2 className="font-serif text-lg text-ink">{title}</h2>
      {children}
    </section>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 text-sm">
      <span className="text-ink-subtle">{label}</span>
      <span className="text-ink text-right">{value}</span>
    </div>
  );
}

function ProfileCard({ email, created, provider }: { email: string; created: string; provider: string }) {
  return (
    <Section title="Profile">
      <Row label="Email" value={email} />
      <Row label="Member since" value={created} />
      <Row label="Sign-in method" value={provider} />
    </Section>
  );
}

function PlanCard({
  plan,
  status,
  periodEnd,
  founding,
  getToken,
}: {
  plan: string;
  status: string | null;
  periodEnd: string | null;
  founding: boolean;
  getToken: () => Promise<string | null>;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isPaid = plan === 'pro';

  // "canceled" subscriptions stay active until the period ends — frame the date accordingly.
  const dateLabel = status === 'canceled' ? 'Access ends' : 'Renews';

  async function manage() {
    setError(null);
    setBusy(true);
    track('account_manage_plan');
    try {
      await openBillingPortal(getToken);
    } catch (e) {
      setError(portalErrorMessage(e));
      setBusy(false);
    }
  }

  return (
    <Section title="Plan & billing">
      <Row
        label="Current plan"
        value={
          isPaid ? (
            <span className="inline-flex items-center gap-1.5">
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted border border-rule rounded px-1.5 py-0.5">
                {PRO.name}
              </span>
              {founding && (
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted border border-rule rounded px-1.5 py-0.5">
                  Founding Member
                </span>
              )}
            </span>
          ) : (
            'Free'
          )
        }
      />
      {isPaid && <Row label="Status" value={status ?? 'active'} />}
      {isPaid && periodEnd && <Row label={dateLabel} value={formatDate(periodEnd)} />}

      <div className="pt-1">
        {isPaid ? (
          <button
            onClick={manage}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-lg border border-action bg-action-tint px-4 py-2 text-sm font-medium text-action hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {busy ? 'Opening…' : 'Manage plan'}
          </button>
        ) : null}
        {isPaid && (
          <p className="text-ink-subtle text-xs mt-2">
            Opens the Stripe portal to update payment, view invoices, or cancel.
          </p>
        )}
      </div>
      {error && <p className="text-deadline text-xs">{error}</p>}
    </Section>
  );
}

function DataCard() {
  return (
    <Section title="Your data">
      <p className="text-ink-muted text-sm leading-relaxed">
        Manage the bills you follow and which updates we email you about from My Library.
      </p>
      <Link
        href="/library"
        className="inline-flex items-center gap-2 rounded-lg border border-rule bg-bg px-4 py-2 text-sm text-ink-muted hover:text-ink transition-colors"
      >
        <StarIcon className="text-ink-muted" />
        My watch list &amp; alert preferences
      </Link>
    </Section>
  );
}

const APPEARANCE: { id: ThemePreference; label: string }[] = [
  { id: 'system', label: 'Match device' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
];

/** Light or dark. The site follows the device's setting unless the reader picks one here; the sun/moon
 *  button left the nav in the doors layout (founder, 2026-12-08). Stored per browser. */
function AppearanceCard() {
  const { preference, setPreference } = useTheme();
  return (
    <Section title="Appearance">
      <div role="radiogroup" aria-label="Appearance" className="inline-flex rounded-md border border-rule p-0.5">
        {APPEARANCE.map(o => {
          const on = preference === o.id;
          return (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => {
                setPreference(o.id);
                track('theme_preference', { preference: o.id });
              }}
              className={`min-h-[40px] rounded px-4 text-sm font-medium transition-colors ${
                on ? 'bg-action text-on-action' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      <p className="text-ink-subtle text-xs">
        {preference === 'system'
          ? 'Light or dark follows your device’s setting.'
          : `Always ${preference} in this browser.`}
      </p>
    </Section>
  );
}

/** Beta-features opt-in. Off by default; reveals still-in-testing tools (e.g. the Packaging Studio's
 *  CI export). Stored per-browser via BetaContext. */
function BetaCard() {
  const { betaEnabled, setBetaEnabled } = useBeta();
  return (
    <Section title="Beta features">
      <div className="flex items-start justify-between gap-4">
        <p className="text-ink-muted text-sm leading-relaxed max-w-xl">
          Turn on early, still-in-testing features before they graduate — like the Packaging Studio&rsquo;s
          engineering-team CI export. They may change or break; off by default.
        </p>
        <button
          type="button"
          role="switch"
          aria-checked={betaEnabled}
          onClick={() => {
            setBetaEnabled(!betaEnabled);
            track('beta_optin_toggle', { enabled: !betaEnabled });
          }}
          className={`relative shrink-0 mt-0.5 inline-flex h-6 w-11 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-accent/60 ${
            betaEnabled ? 'bg-action' : 'bg-surface border border-rule'
          }`}
        >
          <span className="sr-only">Toggle beta features</span>
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-bg shadow transition-transform ${
              betaEnabled ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
      <p className="text-ink-subtle text-xs">Beta features are {betaEnabled ? 'on' : 'off'} for this browser.</p>
    </Section>
  );
}

function DangerZone({
  email,
  getToken,
  signOut,
}: {
  email: string;
  getToken: () => Promise<string | null>;
  signOut: () => Promise<void>;
}) {
  const router = useRouter();
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Type-to-confirm: the delete button only arms once the typed text matches the account email.
  const armed = confirm.trim().toLowerCase() === email.trim().toLowerCase() && email.length > 0;

  async function remove() {
    if (!armed || busy) return;
    setError(null);
    setBusy(true);
    track('account_delete');
    try {
      await deleteAccount(getToken);
      await signOut();
      router.push('/');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not delete your account.');
      setBusy(false);
    }
  }

  return (
    <section className="rounded-lg border border-deadline bg-surface p-5 space-y-4">
      <h2 className="font-serif text-lg text-deadline">Delete account</h2>
      <p className="text-ink-muted text-sm leading-relaxed">
        This permanently cancels your subscription, erases your watchlist and preferences, and
        removes your sign-in. <span className="text-ink font-medium">This cannot be undone.</span>
      </p>
      <div className="space-y-2">
        <label htmlFor="confirm-email" className="block text-ink-subtle text-xs">
          Type your email <span className="text-ink">{email}</span> to confirm:
        </label>
        <input
          id="confirm-email"
          type="email"
          autoComplete="off"
          value={confirm}
          onChange={e => setConfirm(e.target.value)}
          placeholder={email}
          className="w-full max-w-sm rounded-lg border border-rule bg-bg px-3 py-2 text-sm text-ink placeholder:text-ink-subtle focus:border-deadline focus:outline-none"
        />
      </div>
      <button
        onClick={remove}
        disabled={!armed || busy}
        className="inline-flex items-center gap-2 rounded-lg bg-deadline text-on-action px-4 py-2 text-sm font-medium hover:opacity-90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {busy ? 'Deleting…' : 'Delete account'}
      </button>
      {error && <p className="text-deadline text-xs">{error}</p>}
    </section>
  );
}

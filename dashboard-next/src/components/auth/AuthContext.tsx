'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  onIdTokenChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  getAdditionalUserInfo,
  sendEmailVerification,
  sendPasswordResetEmail,
  signOut as fbSignOut,
  type User,
} from 'firebase/auth';
import { auth, googleProvider, microsoftProvider } from '@/lib/firebase';
import { track, trackGateHit, setUserProperties, setUserId } from '@/lib/analytics';
import { captureAttribution, attributionParams } from '@/lib/attribution';
import { startProCheckout, startSignupTrial, billingErrorMessage } from '@/lib/billing';
import { attributeReferral, PENDING_REF_KEY } from '@/lib/referrals';
import { sendBrandedPasswordReset, sendBrandedVerification } from '@/lib/authEmails';

const API = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8000';

/** Domain half of an email (for the account_domain user property + account_created event) — never the
 *  full address, per the GA PII rule. */
function emailDomain(email?: string | null): string | undefined {
  return email?.split('@')[1]?.toLowerCase() || undefined;
}

/** Whether a share-to-unlock referral code is pending (captured from ?ref=), so account_created can be
 *  tagged referred vs organic. */
function hasPendingReferral(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return !!localStorage.getItem(PENDING_REF_KEY);
  } catch {
    return false;
  }
}

export interface Entitlement {
  plan: string; // resolved tier: "free" | "student" | "research" | "pro" | "enterprise"
  status: string | null;
  is_pro: boolean; // Pro-level access (Pro/Enterprise or an active temporary Pro preview)
  capabilities?: string[]; // the per-feature gate — mirrors app/api/auth.py PLAN_CAPS (+ any preview)
  is_trial?: boolean; // mid-trial (founding 90-day Stripe trial or a comp grant); shows a trial badge
  is_founding?: boolean; // founding member (founding coupon applied at checkout); shows a badge
  current_period_end: string | null;
}

// Capability constants — keep in sync with app/api/auth.py PLAN_CAPS keys.
export const CAP = {
  EXPLORE: 'explore',
  ASK: 'ask',
  DESIGN_GUIDE: 'design_guide',
  INSIGHTS_IMPACT: 'insights_impact',
  DEADLINES: 'deadlines',
  ALERTS: 'alerts',
  STUDIO: 'studio',
  FEDERAL: 'federal',
} as const;

interface AuthState {
  user: User | null;
  loading: boolean;
  entitlement: Entitlement | null;
  isPro: boolean;
  /** True if the signed-in account's plan carries `capability` (admins always true). Drives
   *  conditional rendering of tier-gated UI. See app/api/auth.py PLAN_CAPS. */
  hasCapability: (capability: string) => boolean;
  isAdmin: boolean;
  authModalOpen: boolean;
  /** Bumps each time this browser creates an account (email, Google or Microsoft). ScopeProvider
   *  watches it to ask the Producer Check questions as the last step of signup. */
  signupCount: number;
  openAuth: () => void;
  closeAuth: () => void;
  signInEmail: (email: string, password: string) => Promise<void>;
  signUpEmail: (email: string, password: string) => Promise<void>;
  signInGoogle: () => Promise<void>;
  signInMicrosoft: () => Promise<void>;
  signOut: () => Promise<void>;
  getToken: () => Promise<string | null>;
  refreshEntitlement: () => Promise<void>;
  /** True once Firebase considers the email verified (Google sign-ins are always verified). The
   *  no-card trial + referral credit only land after this flips true — see H-2. */
  emailVerified: boolean;
  /** Re-send the verification email to a signed-in but unverified account. */
  resendVerification: () => Promise<void>;
  /** Send a Firebase password-reset email to the given address (no-op feedback handled by caller). */
  resetPassword: (email: string) => Promise<void>;
  /** Shown after sign-out (and account deletion, which signs out too): a parting "impact fact"
   *  so leaving the product ends on a positive, shareable note rather than a blank screen. */
  farewellOpen: boolean;
  closeFarewell: () => void;
  /** Ephemeral page-level confirmation message (e.g. just-signed-up), or null. Auto-dismisses.
   *  ReactNode so a toast can carry a link (e.g. "Saved to your portfolio"). */
  toast: React.ReactNode | null;
  /** Show a toast for a few seconds. */
  showToast: (message: React.ReactNode) => void;
  /** Dismiss the current toast immediately. */
  dismissToast: () => void;
}

const AuthCtx = createContext<AuthState | null>(null);

/** How long the entitlement lookup may hold the UI before we render as un-entitled. */
const ENTITLEMENT_TIMEOUT_MS = 8000;

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [entitlement, setEntitlement] = useState<Entitlement | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [signupCount, setSignupCount] = useState(0);
  const [farewellOpen, setFarewellOpen] = useState(false);
  const [toast, setToast] = useState<React.ReactNode | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismissToast = useCallback(() => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast(null);
  }, []);
  const showToast = useCallback((message: React.ReactNode) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = setTimeout(() => setToast(null), 8000);
  }, []);

  const fetchEntitlement = useCallback(async (u: User | null) => {
    if (!u) {
      setEntitlement(null);
      setIsAdmin(false);
      return;
    }
    try {
      const token = await u.getIdToken();
      // Bounded: `loading` now waits on this call (see onIdTokenChanged), so a hung request would
      // otherwise pin every gated page on its skeleton. On abort we fall through to the catch and
      // resolve as un-entitled — the old behaviour — rather than freezing.
      const signal = AbortSignal.timeout(ENTITLEMENT_TIMEOUT_MS);
      const [entRes, adminRes] = await Promise.all([
        fetch(`${API}/billing/me`, { headers: { Authorization: `Bearer ${token}` }, signal }),
        // Returns 200 {is_admin: bool} for any signed-in user (no 403 console noise); the flag reveals
        // the hidden console. See admin_me().
        fetch(`${API}/admin/me`, { headers: { Authorization: `Bearer ${token}` }, signal }),
      ]);
      setEntitlement(entRes.ok ? await entRes.json() : null);
      const adminData = adminRes.ok ? await adminRes.json().catch(() => null) : null;
      setIsAdmin(adminData?.is_admin === true);
    } catch {
      setEntitlement(null);
      setIsAdmin(false);
    }
  }, []);

  const getToken = useCallback(async () => {
    return auth.currentUser ? auth.currentUser.getIdToken() : null;
  }, []);

  // Credit any pending share-to-unlock referral. The backend now requires the *referred* account to be
  // email-verified (H-2), so on an unverified account the grant is deferred — we keep the pending code
  // and let the post-verification provision retry it. Cleared only on a terminal outcome.
  const attributePendingReferral = useCallback(async () => {
    if (typeof window === 'undefined') return;
    let code: string | null = null;
    try {
      code = localStorage.getItem(PENDING_REF_KEY);
    } catch {
      return;
    }
    if (!code) return;
    const token = auth.currentUser ? await auth.currentUser.getIdToken() : null;
    const res = await attributeReferral(token, code);
    // Close the referral loop in GA: the grant is the conversion (mark it a Key Event); a terminal
    // non-grant records WHY (feeds the `reason` dimension). email_unverified is a deferral, not a
    // failure — it's retried after verification — so it isn't reported here.
    if (res.granted) {
      track('referral_reward_granted');
    } else if (res.reason && ['invalid_code', 'self', 'already_referred'].includes(res.reason)) {
      track('referral_attribute_failed', { reason: res.reason });
    }
    const terminal =
      res.granted || ['invalid_code', 'self', 'already_referred', 'no_code'].includes(res.reason ?? '');
    if (terminal) {
      try { localStorage.removeItem(PENDING_REF_KEY); } catch { /* ignore */ }
    }
  }, []);

  // Everything a verified free account gets: credit any pending referral (rewards the referrer), claim
  // its own one-time 7-day signup trial, then refresh entitlement so Pro reflects immediately. Gated on
  // a verified email server-side, so this no-ops cleanly for an unverified account.
  const provisionNewAccount = useCallback(async () => {
    await attributePendingReferral();
    const { granted } = await startSignupTrial(getToken);
    await fetchEntitlement(auth.currentUser);
    // granted is true only on the genuine first grant for this account — so this fires once, right
    // when a brand-new signup completes, not on every later sign-in. Nudges them to the email (which
    // can land in spam) so the welcome isn't missed.
    if (granted) {
      showToast("🎉 You're all signed up! Check your inbox for a welcome email — and your spam folder just in case.");
    }
  }, [attributePendingReferral, getToken, fetchEntitlement, showToast]);

  // Provision a given uid at most once per session (the verified-poll below can fire repeatedly).
  const provisionedUids = useRef<Set<string>>(new Set());
  const provisionOnce = useCallback(async (uid: string) => {
    if (provisionedUids.current.has(uid)) return;
    provisionedUids.current.add(uid);
    await provisionNewAccount();
  }, [provisionNewAccount]);

  // onIdTokenChanged covers sign-in, sign-out, and silent token refreshes (incl. the forced refresh the
  // verified-poll triggers). Comp grants only land once the email is verified — see H-2.
  useEffect(() => {
    const unsub = onIdTokenChanged(auth, async u => {
      setUser(u);
      // `loading` drops only once the TIER is known, not merely the identity. It used to flip the
      // moment Firebase resolved the user, while entitlement and isAdmin were still two fetches
      // away — so every gated surface (/federal, /label, /beta, /compliance, /evaluate, /library,
      // /admin) rendered its locked answer first and swapped it for the real one a beat later. A
      // paying member saw the paywall flash; a reader arriving on a litigation alert's ?case= link
      // saw the case appear and vanish. `finally` so a failed lookup still releases the UI.
      try {
        await fetchEntitlement(u);
      } finally {
        setLoading(false);
      }
      if (u && u.emailVerified) await provisionOnce(u.uid);
    });
    return unsub;
  }, [fetchEntitlement, provisionOnce]);

  // GA4 user properties — the "who is this" that segments EVERY event (free vs pro, which org domain).
  // plan_tier from the resolved entitlement (→ "free" once signed in, "anonymous" when logged out);
  // account_domain from the email domain (never the full address). org_name is reserved until
  // /billing/me returns it. See setUserProperties (undefined values are dropped, so blanks never clobber).
  useEffect(() => {
    // user_id keys every event to the account (cross-device/session) so per-user funnels — notably the
    // referral loop's shares→signups — are attributable. The uid is pseudonymous (GA-permitted); null
    // on sign-out unbinds it.
    setUserId(user?.uid ?? null);
    setUserProperties({
      plan_tier: entitlement?.plan ?? (user ? 'free' : 'anonymous'),
      account_domain: emailDomain(user?.email),
    });
  }, [user, entitlement]);

  // Capture a ?ref= code on first landing and stash it until signup, when it's attributed. Alongside
  // it, capture marketing attribution (?utm_source=linkedin&utm_campaign=…) so a later account_created /
  // request_access can be credited to the campaign that brought the visitor.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    captureAttribution();
    const ref = new URLSearchParams(window.location.search).get('ref');
    if (ref) {
      // Top of the referral funnel: someone arrived on a share link. (The conversion — a granted free
      // month — fires later from attributePendingReferral.)
      track('referral_link_landed');
      try {
        localStorage.setItem(PENDING_REF_KEY, ref.trim());
      } catch {
        /* private mode / storage disabled — referral just won't attribute */
      }
    }
  }, []);

  // While signed in but unverified, watch for the user clicking the verification link (often in another
  // tab): reload on focus + a bounded interval, and force a token refresh the moment it flips so
  // onIdTokenChanged provisions the trial/referral. Stops after 10 min to avoid an endless poll.
  useEffect(() => {
    if (!user || user.emailVerified) return;
    let cancelled = false;
    const check = async () => {
      try {
        await user.reload();
        if (!cancelled && auth.currentUser?.emailVerified) {
          await auth.currentUser.getIdToken(true); // fire onIdTokenChanged → provision
        }
      } catch {
        /* transient — try again on the next tick/focus */
      }
    };
    const onFocus = () => { void check(); };
    window.addEventListener('focus', onFocus);
    const interval = setInterval(() => { void check(); }, 15000);
    const stop = setTimeout(() => clearInterval(interval), 10 * 60 * 1000);
    return () => {
      cancelled = true;
      window.removeEventListener('focus', onFocus);
      clearInterval(interval);
      clearTimeout(stop);
    };
  }, [user]);

  // Both of these prefer our own branded, domain-authenticated send (see lib/authEmails) and fall back
  // to the Firebase SDK's `noreply@…firebaseapp.com` mailer only if that didn't go out. The fallback is
  // the point: an email-provider outage or a flipped flag should cost us the masthead, not the user's ability
  // to verify an address or recover an account.
  const resendVerification = useCallback(async () => {
    if (!auth.currentUser || auth.currentUser.emailVerified) return;
    const sent = await sendBrandedVerification(await auth.currentUser.getIdToken());
    if (!sent) await sendEmailVerification(auth.currentUser);
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    const sent = await sendBrandedPasswordReset(email);
    // On fallback, let the SDK's errors propagate as before — the caller's copy is deliberately the
    // same whether or not the address exists, so this still can't be used to enumerate accounts.
    if (!sent) await sendPasswordResetEmail(auth, email);
    track('password_reset_requested', { method: 'email' });
  }, []);

  const signInEmail = useCallback(async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
    track('login', { method: 'email' });
  }, []);

  const signUpEmail = useCallback(async (email: string, password: string) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    setSignupCount(n => n + 1);
    track('account_created', {
      method: 'email',
      domain: emailDomain(email),
      plan: 'free',
      referred: hasPendingReferral(),
      ...attributionParams(),
    });
    // Start email verification; the trial + referral provision once they verify (H-2). Google sign-ins
    // skip this — their email is already verified, so onIdTokenChanged provisions them immediately.
    // Branded send first, Firebase's own mailer as the fallback (see resendVerification).
    try {
      const sent = await sendBrandedVerification(await cred.user.getIdToken());
      if (!sent) await sendEmailVerification(cred.user);
    } catch { /* best-effort */ }
  }, []);

  const signInGoogle = useCallback(async () => {
    const result = await signInWithPopup(auth, googleProvider);
    const isNew = getAdditionalUserInfo(result)?.isNewUser;
    if (isNew) setSignupCount(n => n + 1);
    track(isNew ? 'account_created' : 'login', {
      method: 'google',
      ...(isNew
        ? { domain: emailDomain(result.user.email), plan: 'free', referred: hasPendingReferral(), ...attributionParams() }
        : {}),
    });
    // Provisioning runs via onIdTokenChanged (Google emails are verified).
  }, []);

  const signInMicrosoft = useCallback(async () => {
    const result = await signInWithPopup(auth, microsoftProvider);
    const isNew = getAdditionalUserInfo(result)?.isNewUser;
    if (isNew) setSignupCount(n => n + 1);
    track(isNew ? 'account_created' : 'login', {
      method: 'microsoft',
      ...(isNew
        ? { domain: emailDomain(result.user.email), plan: 'free', referred: hasPendingReferral(), ...attributionParams() }
        : {}),
    });
    // Provisioning runs via onIdTokenChanged (Microsoft emails are verified).
  }, []);

  const signOut = useCallback(async () => {
    await fbSignOut(auth);
    // Leave on a positive note — surface a parting impact fact.
    setFarewellOpen(true);
  }, []);

  const value: AuthState = {
    user,
    loading,
    entitlement,
    isPro: !!entitlement?.is_pro,
    // Admins see everything; otherwise read the plan's capability list from /billing/me.
    hasCapability: (capability: string) =>
      isAdmin || !!entitlement?.capabilities?.includes(capability),
    isAdmin,
    authModalOpen,
    signupCount,
    openAuth: () => setAuthModalOpen(true),
    closeAuth: () => setAuthModalOpen(false),
    signInEmail,
    signUpEmail,
    signInGoogle,
    signInMicrosoft,
    signOut,
    getToken,
    refreshEntitlement: () => fetchEntitlement(auth.currentUser),
    emailVerified: !!user?.emailVerified,
    resendVerification,
    resetPassword,
    farewellOpen,
    closeFarewell: () => setFarewellOpen(false),
    toast,
    showToast,
    dismissToast,
  };

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

/**
 * Routes a Pro-only action through the right conversion step: an anonymous visitor is sent to
 * sign-in (a free account is the first gate), a signed-in Free user to Stripe Checkout, and a Pro
 * subscriber runs the action. Returns true only when the action actually ran.
 */
export function useProGate(): (action: () => void, feature?: string) => boolean {
  const { user, isPro, openAuth, getToken, showToast } = useAuth();
  return useCallback(
    (action: () => void, feature?: string) => {
      // gate_hit captures the conversion decision at every gated feature: did it wall the visitor at
      // sign-in, send a Free user to checkout, or pass a subscriber through? `feature` says which CTA.
      if (!user) {
        trackGateHit('pro', 'sign_in', feature ?? 'unlabeled');
        openAuth();
        return false;
      }
      if (!isPro) {
        trackGateHit('pro', 'checkout', feature ?? 'unlabeled');
        // startProCheckout redirects to Stripe on success; on failure it rejects. Catch it so a
        // failed checkout gives the user feedback instead of a dead click + unhandled rejection.
        startProCheckout(getToken).catch(e => showToast(billingErrorMessage(e)));
        return false;
      }
      trackGateHit('pro', 'allowed', feature ?? 'unlabeled');
      action();
      return true;
    },
    [user, isPro, openAuth, getToken, showToast],
  );
}

/**
 * Generalized gate for any capability (Student/Research tiers, not just Pro). Routes an anonymous
 * visitor to sign-in, a signed-in account whose plan lacks the capability to the pricing page (where
 * they pick the right tier — Student edu-PWYW, Research, or Pro), and a holder runs the action.
 * Returns true only when the action ran. For strictly-Pro features, useProGate is the more direct path
 * (it opens Pro Checkout inline); use this for features a lower tier can also unlock.
 */
export function useCapabilityGate(
  capability: string,
): (action: () => void, feature?: string) => boolean {
  const { user, hasCapability, openAuth } = useAuth();
  return useCallback(
    (action: () => void, feature?: string) => {
      if (!user) {
        trackGateHit(capability, 'sign_in', feature ?? 'unlabeled');
        openAuth();
        return false;
      }
      if (!hasCapability(capability)) {
        trackGateHit(capability, 'pricing', feature ?? 'unlabeled');
        if (typeof window !== 'undefined') window.location.href = '/pricing';
        return false;
      }
      trackGateHit(capability, 'allowed', feature ?? 'unlabeled');
      action();
      return true;
    },
    [user, hasCapability, capability, openAuth],
  );
}

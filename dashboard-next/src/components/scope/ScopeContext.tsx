'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Scope, EMPTY_SCOPE, isEmptyScope, loadScope, saveScope, clearScope, normalizeScope, coerceScope, hasProfile } from '@/lib/scope';
import { useAuth } from '@/components/auth/AuthContext';
import { fetchSettings, patchSettings } from '@/lib/userSettings';
import { clearAnonId, postAnonScope } from '@/lib/anonScope';
import type { DoorId } from '@/lib/doors';
import { setDoor } from '@/lib/doorChoice';

interface ScopeContextValue {
  /** True once we've read localStorage — guards against SSR/first-paint flash. */
  ready: boolean;
  /** The reader's saved scope (EMPTY_SCOPE if they skipped or never set one). */
  scope: Scope;
  /** Whether the reader has been through onboarding at all (incl. an explicit skip). */
  isConfigured: boolean;
  /** Whether surfaces should currently filter to the scope (the "Show everything" toggle). */
  scoped: boolean;
  /** Whether the onboarding/edit modal should render. */
  editorOpen: boolean;
  /** Why it opened: 'signup' frames it as the last step of creating an account. */
  editorReason: EditorReason;
  /** The door the editor was opened from (reason 'door'), which decides its questions and landing. */
  editorDoor: DoorId | null;
  /** Save a scope and close the modal. A non-empty scope turns scoping on. */
  saveAndClose: (s: Scope) => void;
  /** Change the scope in place (the scope bar's product and region pickers), without the editor. */
  updateScope: (s: Scope) => void;
  /** First-run "skip — show everything": records configuration without a scope. */
  skip: () => void;
  setScoped: (v: boolean) => void;
  openEditor: (reason?: EditorReason, door?: DoorId) => void;
  closeEditor: () => void;
  reset: () => void;
}

/** Why the editor opened. 'edit' = the scope editor (Explore's "Set scope", the ScopeBar); 'signup' =
 *  the last step of creating an account; 'check' = the Producer Check (home door, nav page, next-step
 *  card). All three ask the same questions; they differ in framing and in where they start. */
export type EditorReason = 'edit' | 'signup' | 'check' | 'door';

const ScopeContext = createContext<ScopeContextValue>({
  ready: false,
  scope: EMPTY_SCOPE,
  isConfigured: false,
  scoped: false,
  editorOpen: false,
  editorReason: 'edit',
  editorDoor: null,
  saveAndClose: () => {},
  updateScope: () => {},
  skip: () => {},
  setScoped: () => {},
  openEditor: () => {},
  closeEditor: () => {},
  reset: () => {},
});

export function ScopeProvider({ children }: { children: React.ReactNode }) {
  const { user, getToken, signupCount, authModalOpen } = useAuth();
  const [ready, setReady] = useState(false);
  const [scope, setScope] = useState<Scope>(EMPTY_SCOPE);
  const [isConfigured, setIsConfigured] = useState(false);
  const [scoped, setScoped] = useState(true);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorReason, setEditorReason] = useState<EditorReason>('edit');
  const [editorDoor, setEditorDoor] = useState<DoorId | null>(null);
  // Set when an account is created; consumed once the auth modal has closed, so the two modals
  // never stack. Cleared without opening if the reader has already told us what they make.
  const [askAfterSignup, setAskAfterSignup] = useState(false);

  // localStorage is the immediate / anonymous / offline source — read it first for instant paint.
  useEffect(() => {
    const saved = loadScope();
    if (saved) {
      setScope(saved);
      setIsConfigured(true);
      setScoped(!isEmptyScope(saved));
    }
    setReady(true);
  }, []);

  // Best-effort push of scope state to the backend. Two destinations, same call site:
  //   signed in  → /me/settings, keyed by uid (cross-device truth)
  //   signed out → /anon-scope, keyed by a browser-minted UUID (no account, no PII)
  // The anonymous branch exists because signed-out returning visitors are the largest and most
  // engaged cohort on the site, and gating personalization behind an account meant they told us
  // nothing about what they came for. See lib/anonScope.
  const persist = useCallback(
    async (next: { scope: Scope; isConfigured: boolean; scoped: boolean }) => {
      if (!user) {
        await postAnonScope({
          regions: next.scope.regions,
          states: next.scope.states,
          material_categories: next.scope.materials,
          streams: next.scope.streams,
          role: next.scope.role,
          franchised: next.scope.franchised,
          sourcing: next.scope.sourcing,
          horizon: next.scope.horizon,
          configured: next.isConfigured,
          scoped: next.scoped,
        });
        return;
      }
      try {
        // PATCH merges server-side — only scope keys are touched, other features' keys survive.
        await patchSettings(await getToken(), {
          scope: next.scope,
          scopeConfigured: next.isConfigured,
          scoped: next.scoped,
        });
      } catch {
        /* personalization is best-effort */
      }
    },
    [user, getToken],
  );

  // On sign-in: adopt the account's saved scope (cross-device truth). If the account has none yet
  // but this device has a local scope, push the local one up so it follows the user.
  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    (async () => {
      const prefs = await fetchSettings(await getToken());
      if (cancelled) return;
      // Fields that post-date the stored blob (regions, streams, business shape) are adopted as "not
      // answered" rather than rejecting the blob, and normalizeScope reads a states-only scope as
      // US-only, exactly as the localStorage path does. Signing in must not silently widen a scope.
      const adopted = coerceScope(prefs.scope);
      if (adopted) {
        setScope(adopted);
        setIsConfigured(Boolean(prefs.scopeConfigured));
        setScoped(prefs.scoped === undefined ? !isEmptyScope(adopted) : Boolean(prefs.scoped));
        saveScope(adopted);
      } else if (isConfigured) {
        persist({ scope, isConfigured, scoped });
      }
    })();
    return () => {
      cancelled = true;
    };
    // Only re-run when the signed-in user changes — we intentionally snapshot local state at sign-in.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const saveAndClose = useCallback(
    (raw: Scope) => {
      // Normalize on the way in, so the stored scope and the live one can never disagree about
      // whether a states-only selection implies the US.
      const s = normalizeScope(raw);
      saveScope(s);
      setScope(s);
      setIsConfigured(true);
      setScoped(!isEmptyScope(s));
      setEditorOpen(false);
      persist({ scope: s, isConfigured: true, scoped: !isEmptyScope(s) });
    },
    [persist],
  );

  const updateScope = useCallback(
    (raw: Scope) => {
      const s = normalizeScope(raw);
      saveScope(s);
      setScope(s);
      setIsConfigured(true);
      setScoped(!isEmptyScope(s));
      persist({ scope: s, isConfigured: true, scoped: !isEmptyScope(s) });
    },
    [persist],
  );

  const skip = useCallback(() => {
    saveScope(EMPTY_SCOPE);
    setScope(EMPTY_SCOPE);
    setIsConfigured(true);
    setScoped(false);
    setEditorOpen(false);
    persist({ scope: EMPTY_SCOPE, isConfigured: true, scoped: false });
  }, [persist]);

  const reset = useCallback(() => {
    clearScope();
    setScope(EMPTY_SCOPE);
    setIsConfigured(false);
    setScoped(true);
    setEditorOpen(false);
    // Push the cleared state BEFORE dropping the anonymous id, so the existing row reads as
    // "reset" rather than being orphaned — then start a genuinely new identity. "Reset" has to
    // mean reset; leaving the id in place would quietly re-link the next scope to the old one.
    persist({ scope: EMPTY_SCOPE, isConfigured: false, scoped: true });
    if (!user) clearAnonId();
  }, [persist, user]);

  const setScopedPersist = useCallback(
    (v: boolean) => {
      setScoped(v);
      persist({ scope, isConfigured, scoped: v });
    },
    [persist, scope, isConfigured],
  );

  // Personalization is open to everyone. It used to prompt sign-in first, on the reasoning that a
  // scope should follow the reader across devices — but that gate was hit 3 times by 1 user in 28
  // days while 62 returning visitors browsed anonymously, so it converted nobody and cost us the one
  // signal those visitors were willing to give. Anonymous scope persists via /anon-scope; signing in
  // is now an upgrade (cross-device sync), not a toll gate.
  // A door (home page, doors layout) also records the reader's door, so the nav follows it.
  const openEditor = useCallback((reason: EditorReason = 'edit', door?: DoorId) => {
    setEditorReason(reason);
    setEditorDoor(door ?? null);
    if (door) setDoor(door);
    setEditorOpen(true);
  }, []);

  // Signup asks the Producer Check questions. Someone who already answered them (on /producer-check
  // or in the editor, before signing up) isn't asked again: their local scope is pushed to the new
  // account by the sign-in effect above.
  useEffect(() => {
    if (signupCount > 0) setAskAfterSignup(true);
  }, [signupCount]);
  useEffect(() => {
    if (!askAfterSignup || authModalOpen || !ready) return;
    setAskAfterSignup(false);
    if (scope.streams.length === 0 && !hasProfile(scope)) openEditor('signup');
  }, [askAfterSignup, authModalOpen, ready, scope, openEditor]);

  const value = useMemo<ScopeContextValue>(
    () => ({
      ready,
      scope,
      isConfigured,
      scoped,
      editorOpen,
      editorReason,
      editorDoor,
      saveAndClose,
      updateScope,
      skip,
      setScoped: setScopedPersist,
      openEditor,
      closeEditor: () => setEditorOpen(false),
      reset,
    }),
    [ready, scope, isConfigured, scoped, editorOpen, editorReason, editorDoor, saveAndClose, updateScope, skip, setScopedPersist, openEditor, reset],
  );

  return <ScopeContext.Provider value={value}>{children}</ScopeContext.Provider>;
}

export function useScope() {
  return useContext(ScopeContext);
}

/** Convenience: the scope is "active" only when on AND non-empty. */
export function useScopeActive(): boolean {
  const { scoped, scope } = useScope();
  return scoped && !isEmptyScope(scope);
}

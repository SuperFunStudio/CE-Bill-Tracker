'use client';
import { useEffect } from 'react';
import { useScope } from './ScopeContext';
import { useAuth } from '@/components/auth/AuthContext';
import { track } from '@/lib/analytics';
import { EMPTY_SCOPE } from '@/lib/scope';
import { ProducerQuestions, draftEventParams, useProducerDraft } from '@/components/producer/ProducerQuestions';

// Re-exported so existing importers (ScopeBar, ScopedDeadlineBanner) keep working.
export { formatMaterial } from '@/components/producer/ProducerQuestions';

/**
 * The scope editor. It asks the Producer Check questions (components/producer/ProducerQuestions):
 * what you make, where you sell, how you're set up and what it's for. Saving defaults every surface
 * to that scope. It never auto-opens for a visitor: readers reach it from the ScopeBar's
 * "Personalize your feed" / "Edit". The one exception is straight after signup (editorReason
 * 'signup'), when the same questions are asked as the last step of creating an account.
 */
export function ScopeOnboarding() {
  const { ready, isConfigured, editorOpen, editorReason, scope, saveAndClose, skip, closeEditor } = useScope();
  const { user, openAuth } = useAuth();
  const open = ready && editorOpen;
  const signup = editorReason === 'signup';
  const editing = isConfigured && !signup; // opened via "Edit" rather than an invitation
  // The account pitch, for signed-out readers only: the account is an UPGRADE (this scope, on your
  // other devices) rather than a toll.
  const showSyncPitch = open && !user;

  const d = useProducerDraft(scope, open);

  // Impression for the pitch, so we can tell whether the account ask lands.
  useEffect(() => {
    if (showSyncPitch) track('scope_sync_shown', { feature: 'scope_editor' });
  }, [showSyncPitch]);
  useEffect(() => {
    if (open && signup) track('signup_profile_shown', {});
  }, [open, signup]);

  if (!open) return null;

  const dismiss = editing ? closeEditor : signup ? closeEditor : skip;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scope-onboarding-title"
      onClick={dismiss}
    >
      <div
        className="w-full max-w-lg max-h-[90dvh] flex flex-col rounded-t-2xl sm:rounded-xl bg-bg-secondary border border-border-default shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Scrollable body — keeps the footer CTA pinned and visible on short screens. */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-5">
          <div className="space-y-1">
            <h2 id="scope-onboarding-title" className="font-serif text-xl sm:text-2xl text-text-primary">
              {signup ? 'One last step: what do you make?' : 'See what’s coming for you.'}
            </h2>
            <p className="text-text-secondary text-body leading-relaxed">
              {signup
                ? 'Your account is set up. Tell us what you make and where you sell, and Atlas will show you the laws and deadlines that apply to you instead of all of them.'
                : 'Tell us what you make and where you sell. We’ll show the laws and deadlines that apply to you, and skip the ones that don’t.'}
            </p>
          </div>
          <ProducerQuestions d={d} />
        </div>

        {/* Cross-device upsell — signed-out only. Sits above the actions so it can't be scrolled
            past, and reads AFTER the selections, so it lands as "keep this", not "sign in first". */}
        {showSyncPitch && (
          <div className="shrink-0 border-t border-border-default px-4 sm:px-6 py-3">
            <p className="text-text-muted text-xs leading-relaxed">
              Saved on this device.{' '}
              <button
                type="button"
                onClick={() => {
                  track('scope_sync_cta', { feature: 'scope_editor' });
                  openAuth();
                }}
                className="text-green-accent hover:underline font-medium"
              >
                Create a free account
              </button>{' '}
              to keep this scope on your other devices — and to watch individual bills.
            </p>
          </div>
        )}

        <div className="shrink-0 flex items-center justify-between gap-3 border-t border-border-default p-4 sm:px-6">
          <button type="button" onClick={dismiss} className="text-sm text-text-muted hover:text-text-secondary">
            {editing ? 'Cancel' : signup ? 'Skip for now' : 'Prefer the full view? Skip →'}
          </button>
          <div className="flex items-center gap-3">
            {editing && (
              <button
                type="button"
                onClick={() => saveAndClose(EMPTY_SCOPE)}
                className="text-sm text-text-muted hover:text-text-secondary"
              >
                Clear scope
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                track('scope_saved', { ...draftEventParams(d.draft), via: signup ? 'signup' : 'editor' });
                saveAndClose(d.draft);
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-green-accent bg-green-dark px-5 py-2 font-serif text-green-accent font-medium hover:opacity-90 transition-opacity"
            >
              Show my exposure →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { SubscribeForm } from './SubscribeForm';

/**
 * "Get free updates" block — heading, blurb, and the subscribe form. Shared by the
 * About page and the home page so the two never drift.
 */
export function SubscribeSection({ className = '' }: { className?: string }) {
  return (
    <section id="get-updates" className={`scroll-mt-6 ${className}`}>
      <h2 className="font-serif text-ink text-xl mb-1">
        Free email updates
      </h2>
      <p className="text-ink-muted text-sm leading-relaxed mb-4 max-w-2xl">
        Tell us what you make and where you sell. Updates arrive when matching legislation is
        introduced, advances or reaches a deadline.
      </p>
      <SubscribeForm />
    </section>
  );
}

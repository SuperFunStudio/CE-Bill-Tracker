import { SubscribeForm } from './SubscribeForm';

/**
 * "Get free updates" block — heading, blurb, and the subscribe form. Shared by the
 * About page and the home page so the two never drift.
 */
export function SubscribeSection({ className = '' }: { className?: string }) {
  return (
    <section id="get-updates" className={`scroll-mt-6 ${className}`}>
      <h2 className="font-serif text-text-primary text-xl mb-1">
        Free email updates
      </h2>
      <p className="text-text-secondary text-sm leading-relaxed mb-4 max-w-2xl">
        Select materials and regions. Updates arrive when matching legislation is introduced, advances
        or reaches a deadline.
      </p>
      <SubscribeForm />
    </section>
  );
}

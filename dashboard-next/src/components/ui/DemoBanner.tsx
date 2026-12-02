export function DemoBanner() {
  if (process.env.NEXT_PUBLIC_DEMO_MODE !== 'true') return null;
  return (
    <div className="bg-surface border border-rule rounded-lg p-3 mb-4 text-ink text-sm">
      <strong>Demo Mode</strong> — Showing Oregon focus. Data reflects OR SB 582 and NAW trial scenario.
    </div>
  );
}

import type { DeadlineSummary } from '@/lib/types';

/**
 * A deadline's headline: the API's "{Place}: {action}" title when it sends one (app/api/bills.py
 * _merge_deadlines), else the extracted description, then the bill, then the type. The title is new,
 * so an API that predates it (the prod API before its next deploy) falls straight through.
 */
export function deadlineHeadline(d: DeadlineSummary): string {
  return d.title || d.description || d.bill_title || `${d.deadline_type} deadline`.replace(/_/g, ' ');
}

/** Who the date binds ("Producers" or "Government"), as a small mono chip. Renders nothing when the
 *  API doesn't say. */
export function BindsTag({ binds, className = '' }: { binds?: DeadlineSummary['binds']; className?: string }) {
  if (!binds) return null;
  return (
    <span
      className={`inline-block shrink-0 rounded border border-rule px-1.5 py-px font-mono text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-ink-muted ${className}`}
    >
      {binds}
    </span>
  );
}

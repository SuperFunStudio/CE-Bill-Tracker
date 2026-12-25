'use client';
import { useEffect, useState } from 'react';
import type { BillSummary, LawFacts } from '@/lib/types';
import { lawStatus, todayIso, type LawStatus } from '@/lib/lawStatus';

/**
 * "● Enacted, not yet in force. Takes effect January 1, 2027." The status label is always written out
 * beside its color, never a color alone. Rendered at build time from the build date, then recomputed in
 * the browser from today's date, so a law reads "In force" from its effective date on even before the
 * daily rebuild reaches the page.
 */
export function LawStatusLine({
  bill,
  facts,
  buildDate,
}: {
  bill: Pick<BillSummary, 'status' | 'effective_date' | 'last_action_date' | 'status_date'>;
  facts: LawFacts | null | undefined;
  buildDate: string;
}) {
  const [status, setStatus] = useState<LawStatus>(() => lawStatus(bill, facts, buildDate));
  useEffect(() => {
    const today = todayIso();
    if (today !== buildDate) setStatus(lawStatus(bill, facts, today));
  }, [bill, facts, buildDate]);

  return (
    <p className="law-body">
      <span className={`inline-flex items-center gap-1.5 font-medium ${status.colorClass}`}>
        <span aria-hidden className="inline-block h-2 w-2 shrink-0 rounded-full bg-current" />
        {status.label}.
      </span>
      {status.sentence && <span className="text-ink-muted"> {status.sentence}</span>}
    </p>
  );
}

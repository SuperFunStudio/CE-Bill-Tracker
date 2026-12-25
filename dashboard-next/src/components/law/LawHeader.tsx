import type { ElementType } from 'react';
import type { BillSummary, LawFacts } from '@/lib/types';
import { fixEncoding } from '@/lib/utils';
import { LawStatusLine } from '@/components/law/LawStatusLine';

/** The title the law is shown under: the validated plain title, else its common name, else the official title. */
export function lawDisplayTitle(bill: Pick<BillSummary, 'title' | 'short_title'>, facts: LawFacts | null | undefined): string {
  return facts?.plain_title || fixEncoding(bill.short_title) || fixEncoding(bill.title) || 'Untitled';
}

/** The number to show: the official one the text states, else ours. */
export function lawNumber(bill: Pick<BillSummary, 'bill_number'>, facts: LawFacts | null | undefined): string | null {
  const n = facts?.official_number || bill.bill_number || null;
  // Some texts print the number in capitals ("HOUSE BILL NO. 6576"); show it in title case. Short
  // all-capital codes ("NFS", "COM", "PL") stay as they are.
  if (n && /[A-Z]{5,}/.test(n) && n === n.toUpperCase()) {
    return n.toLowerCase().replace(/\b([a-z])([a-z]+)/g, (_, a: string, b: string) => a.toUpperCase() + b);
  }
  return n;
}

/**
 * Plain title, official title (and the original-language one), then the status line. Shared by the law
 * page (as the h1) and the Explore preview (as the dialog title), so both read the same.
 */
export function LawHeader({
  bill,
  facts,
  buildDate,
  as: Heading = 'h1',
  headingId,
}: {
  bill: BillSummary;
  facts: LawFacts | null | undefined;
  buildDate: string;
  as?: ElementType;
  headingId?: string;
}) {
  const title = lawDisplayTitle(bill, facts);
  const official = fixEncoding(bill.title);
  const native = bill.title_native && bill.title_native !== bill.title ? fixEncoding(bill.title_native) : null;
  const shortName = fixEncoding(bill.short_title);
  return (
    <header className="space-y-3">
      <div>
        <Heading id={headingId} lang="en" className="law-title text-ink">{title}</Heading>
        {official && official !== title && (
          <p lang="en" className="law-small text-ink-muted mt-2 max-w-prose">
            {shortName && shortName !== title && !official.includes(shortName) ? `${shortName}. ` : ''}
            {official}
          </p>
        )}
        {native && (
          <p lang={bill.title_native_lang || undefined} dir="auto" className="law-small text-ink-muted mt-1 max-w-prose">
            {native}
          </p>
        )}
      </div>
      <LawStatusLine bill={bill} facts={facts} buildDate={buildDate} />
    </header>
  );
}

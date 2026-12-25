'use client';
import Link from 'next/link';
import type { BillSummary } from '@/lib/types';
import { billHref, resolveSourceLink } from '@/lib/utils';
import { placeName } from '@/lib/billCopy';
import { todayIso } from '@/lib/lawStatus';
import { sourcePublisher } from '@/lib/sourcePublisher';
import { useBill } from '@/hooks/useBills';
import { FactsBlock } from '@/components/law/FactsBlock';
import { LawHeader, lawNumber } from '@/components/law/LawHeader';
import { ShareBillButton } from '@/components/bills/ShareBillButton';
import { WatchStar } from '@/components/watchlist/WatchStar';
import { CloseIcon } from '@/components/ui/icons';

/**
 * The Explore preview of a law (atlas-law-page-spec v0.2 §4): the plain title, status and facts block,
 * from the same components as the law page, so the preview and the page always show identical facts.
 * One primary action, View full law; Official source, Save and Share beside it.
 */
export function LawPreview({ bill, onClose, titleId }: { bill: BillSummary; onClose: () => void; titleId: string }) {
  // The list row carries no facts; the per-law detail does.
  const { data: detail, isLoading, isError, refetch } = useBill(bill.id);
  const today = todayIso();
  const merged = detail ?? bill;
  const facts = detail?.facts ?? null;
  const number = lawNumber(merged, facts);
  const link = resolveSourceLink(merged);

  return (
    <div className="flex min-h-full flex-col bg-raised">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-rule bg-raised px-5 py-3">
        <p className="law-small text-ink-muted min-w-0 truncate">
          {placeName(bill.region, bill.state)}
          {number && <> <span aria-hidden>›</span> <span className="law-number">{number}</span></>}
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <ShareBillButton bill={bill} />
          <WatchStar billId={bill.id} className="text-lg" />
          <button type="button" onClick={onClose} aria-label="Close preview" className="text-ink-subtle hover:text-ink text-lg p-1">
            <CloseIcon />
          </button>
        </div>
      </div>

      <div className="flex-1 space-y-6 px-5 py-5">
        <LawHeader bill={merged} facts={facts} buildDate={today} as="h2" headingId={titleId} />

        {isLoading && !detail ? (
          <div className="space-y-2 rounded-lg bg-surface p-4" aria-live="polite">
            <div className="h-3 w-40 animate-pulse rounded bg-rule" />
            <div className="h-3 w-full animate-pulse rounded bg-rule" />
            <div className="h-3 w-2/3 animate-pulse rounded bg-rule" />
            <span className="sr-only">Loading the facts…</span>
          </div>
        ) : isError ? (
          <p className="law-body text-ink-muted">
            Couldn&apos;t load the facts.{' '}
            <button type="button" onClick={() => refetch()} className="text-action hover:underline">Try again</button>
          </p>
        ) : (
          <FactsBlock bill={merged} facts={facts} today={today} />
        )}
      </div>

      <div className="sticky bottom-0 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-rule bg-raised px-5 py-3">
        <Link
          href={billHref(bill)}
          className="law-body inline-flex items-center rounded-md bg-action px-4 py-2 font-medium text-on-action hover:bg-action-hover active:bg-action-press"
        >
          View full law
        </Link>
        {link && (
          <a href={link.href} target="_blank" rel="noopener noreferrer" className="law-body text-action hover:underline">
            Official source{sourcePublisher(link.href) ? `: ${sourcePublisher(link.href)}` : ''}
            <span aria-hidden> ↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>
    </div>
  );
}

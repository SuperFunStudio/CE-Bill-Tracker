'use client';
import Link from 'next/link';
import type { BillSummary, DeadlineSummary } from '@/lib/types';
import { fixEncoding, formatDate, formatInstrumentType, isWeakening, resolveSourceLink, billHref } from '@/lib/utils';
import { billStage, placeName, splitSummary, stageNote } from '@/lib/billCopy';
import { useBill, useBillLitigationCases } from '@/hooks/useBills';
import { useBillPathway } from '@/hooks/useCompliancePathways';
import { BillComplianceLayers } from '@/components/bills/BillComplianceLayers';
import { NextSteps } from '@/components/compliance/NextSteps';
import { ShareBillButton } from '@/components/bills/ShareBillButton';
import { ClassificationBadge } from '@/components/bills/ClassificationBadge';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { RiskScore } from '@/components/ui/RiskScore';
import { WatchStar } from '@/components/watchlist/WatchStar';
import { CloseIcon } from '@/components/ui/icons';

interface BillDetailPanelProps {
  bill: BillSummary;
  onClose?: () => void;
  /** When the panel was opened FROM a deadline, the step block is framed by that date ("register by
   *  Aug 12") rather than by the law as a whole. See NextSteps / lib/nextSteps.ts. */
  deadline?: DeadlineSummary | null;
}

export function BillDetailPanel({ bill, onClose, deadline }: BillDetailPanelProps) {
  // compliance_details no longer rides along on the bulk list (it's the paid extraction) — fetch the
  // per-bill detail to populate the compliance layers. Free per-bill detail is intended; the gate is
  // on the *bulk* harvest, not single-bill views.
  const { data: detail, isLoading, isError, refetch } = useBill(bill.id);
  const cd = detail?.compliance_details;
  // The law's compliance pathway — the concrete counterparty + registration link behind the step
  // block. Public endpoint (unlike compliance_details), so the step renders for free visitors too.
  const { data: pathway } = useBillPathway(bill.id);
  const { data: litigationCases = [] } = useBillLitigationCases(
    bill.litigation_case_count > 0 ? bill.id : null
  );
  const isLaw = billStage(bill.status) === 'law';
  const note = stageNote(bill.status);
  const { summary, reasoning } = splitSummary(fixEncoding(bill.ai_summary));
  const instruments = (bill.instrument_types && bill.instrument_types.length
    ? bill.instrument_types
    : (bill.instrument_type ? [bill.instrument_type] : [])
  ).map(formatInstrumentType).join(' · ');

  return (
    <div className="bg-raised border border-rule rounded-lg p-5 space-y-4">

      {/* ── Layer 1: Identity ── the title, then one metadata line: region, number, status, last
          action, type (Copy Principles, "Bill modals"). Full region name, never the bare code. */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-ink text-lg font-bold leading-snug">
            {fixEncoding(bill.short_title || bill.title) || 'Untitled'}
          </h3>
          {/* With a common name as the heading, the official title follows it. */}
          {bill.short_title && bill.title && (
            <p className="mt-0.5 text-ink-muted text-sm leading-snug">{fixEncoding(bill.title)}</p>
          )}
          <div className="mt-1.5 flex items-center gap-x-2 gap-y-1 flex-wrap text-xs text-ink-subtle">
            <span className="text-ink font-semibold">{placeName(bill.region, bill.state)}</span>
            {bill.bill_number && <><span aria-hidden>·</span><span className="font-mono">{bill.bill_number}</span></>}
            <StatusBadge status={bill.status} weakening={isWeakening(bill)} showCaption dashWhenEmpty={false} />
            {bill.last_action_date && <span>Last action {formatDate(bill.last_action_date)}</span>}
            {instruments && <><span aria-hidden>·</span><span className="text-ink-muted">{instruments}</span></>}
          </div>
        </div>
        {/* Follow + close — the star matches every table row, so the deepest bill view can be tracked
            from here too (the affordance was previously missing in the modal). */}
        <div className="flex items-center gap-2 shrink-0">
          <ShareBillButton bill={bill} />
          <WatchStar billId={bill.id} className="text-lg" />
          {onClose && (
            <button
              onClick={onClose}
              aria-label="Close"
              className="text-ink-subtle hover:text-ink text-lg mt-0.5"
            >
              <CloseIcon />
            </button>
          )}
        </div>
      </div>

      {/* ── The action layer ── enacted law only: a pending bill has no obligations in force, so it gets
          the status note instead of "next steps". Waits on the detail fetch so it can use the extracted
          obligations rather than flashing a pathway-only version first. Hides itself when nothing is
          sourced. Without a deadline, the key-value list below carries "Applies to" and the obligations,
          so the block leaves them out. */}
      {isLaw ? (
        !isLoading && <NextSteps pathway={pathway} deadline={deadline} details={cd} showDetails={Boolean(deadline)} />
      ) : (
        note && <p className="rounded-lg border border-rule bg-bg px-3 py-2 text-sm text-ink-muted">{note}</p>
      )}

      {/* Material category pills */}
      {bill.material_categories && bill.material_categories.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {bill.material_categories.map(cat => (
            <span key={cat} className="bg-bg border border-rule rounded px-2 py-0.5 text-xs text-ink">
              {cat.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
            </span>
          ))}
        </div>
      )}

      {/* Summary, then the classification call behind it, one layer down. */}
      {summary && (
        <p className="bg-bg rounded p-3 text-body text-ink-muted leading-relaxed">{summary}</p>
      )}
      <details className="text-xs text-ink-subtle">
        <summary className="cursor-pointer hover:text-ink-muted">Classification details</summary>
        <div className="mt-1.5 space-y-1 pl-3 border-l-2 border-rule">
          <ClassificationBadge bill={bill} showLink />
          {reasoning && <p className="text-ink-muted leading-relaxed">{reasoning}</p>}
        </div>
      </details>

      {/* Compliance fetch status — the paid layers below render blank until this resolves, so
          signal loading/error rather than letting the panel look complete-but-empty. */}
      {isLoading && !detail && (
        <div className="border-l-2 border-rule pl-3 space-y-2" aria-live="polite">
          <div className="h-2.5 w-32 animate-pulse rounded bg-surface" />
          <div className="h-2.5 w-full animate-pulse rounded bg-surface" />
          <div className="h-2.5 w-2/3 animate-pulse rounded bg-surface" />
          <span className="sr-only">Loading compliance details…</span>
        </div>
      )}
      {isError && (
        <p className="text-meta text-ink-subtle">
          Couldn&apos;t load compliance details.{' '}
          <button onClick={() => refetch()} className="text-action hover:underline">
            Retry
          </button>
        </p>
      )}

      {/* ── Compliance content (primary + secondary + structured dimensions) — shared with the
          statically-exported bill page so both render identically. See BillComplianceLayers. ── */}
      <BillComplianceLayers cd={cd} status={bill.status} />

      {/* ── Litigation: risk-accented ── */}
      {litigationCases.length > 0 && (
        <div className="border-l-2 border-moving pl-3 space-y-2">
          <div className="text-ink-muted font-mono text-xs font-medium uppercase tracking-[0.08em]">
            Related litigation
          </div>
          {litigationCases.map(c => (
            <div key={c.id} className="bg-bg rounded p-3 text-sm space-y-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-ink font-medium">{c.case_name}</span>
                  {c.court_name && (
                    <span className="text-ink-subtle text-xs ml-2">{c.court_name}</span>
                  )}
                </div>
                {c.preemption_risk !== null && (
                  <RiskScore score={c.preemption_risk} label="preemption" className="shrink-0" />
                )}
              </div>
              <div className="flex flex-wrap gap-3 text-xs text-ink-subtle">
                {c.challenge_type && <span>{c.challenge_type.replace(/_/g, ' ')}</span>}
                {c.case_status && <span>{c.case_status}</span>}
                <span>{c.event_count} docket events</span>
              </div>
              {c.cl_url && (
                <a href={c.cl_url} target="_blank" rel="noopener noreferrer"
                   className="text-action text-xs hover:underline">
                  CourtListener ↗
                </a>
              )}
            </div>
          ))}
          <div className="text-xs text-ink-subtle">
            <Link href="/federal" className="text-action hover:underline">
              All litigation in Federal Actions →
            </Link>
          </div>
        </div>
      )}

      {/* Actions — the modal is the quick look; the full statute text (and, over time, sponsors and
          related bills) lives on the bill's own page, the deep view. "Read full bill text" deep-links
          there; the source link goes to the official page. See resolveSourceLink + the bill route. */}
      {(() => {
        const link = resolveSourceLink(bill);
        return (
          <div className="border-t border-rule pt-3 space-y-1">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <Link
                href={`${billHref(bill)}#full-text`}
                className="inline-flex items-center gap-1 text-action text-sm hover:underline"
              >
                Full text in Atlas →
              </Link>
              {link && (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-action text-sm hover:underline"
                >
                  {link.label}
                </a>
              )}
            </div>
            {link?.note && <p className="text-xs text-ink-subtle">{link.note}</p>}
          </div>
        );
      })()}
    </div>
  );
}

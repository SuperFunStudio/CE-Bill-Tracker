'use client';
import { useState } from 'react';
import type { TeaserBill, TeaserLever } from '@/data/designGuideTeaser';
import { FEE_MAGNITUDE, isRetiredCurrency } from '@/data/designGuideFees';
import { PrincipleIcon } from './leverVisuals';
import { track } from '@/lib/analytics';
import { jurisdictionLabel } from '@/lib/designGuide';

interface PrincipleCardProps {
  lever: TeaserLever;
  /** Front-face title override (the "Design for …" framing). Falls back to lever.name. */
  displayName?: string;
  /** 1-based position in the deck, shown as "N / total". */
  index?: number;
  total?: number;
  /** Open the shared bill modal for a given bill id. */
  onOpenBill: (billId: number) => void;
  /** Scroll this card into its pinned position — the header bar acts as a table-of-contents link. */
  onFocusCard?: () => void;
  /** 0..1 activity level (this lever's bill count / the deck max) — drives the card's accent depth. */
  activity?: number;
  /** Fixed header-bar height in px; MUST match the deck's cascade offset so headers stack cleanly. */
  headerHeight?: number;
  /** lever.bills ranked most relevant first (the visitor's regions, then enacted, then newest).
   *  The back shows the first TOP_N with a "See all" toggle. Falls back to lever.bills. */
  rankedBills?: TeaserBill[];
  /** How many of rankedBills fall inside the visitor's saved scope (0 when no scope is set). */
  inScopeCount?: number;
  /** How many of the lever's bills are enacted (from the live list), for the back's list label. */
  enactedCount?: number;
  /** "{Country}: {short title}" for a source whose number is a raw corpus ID; null keeps the code chip. */
  sourceTitle?: (billId: number, state: string, billNumber: string) => string | null;
}

/** Source bills shown on the card back before "See all". */
const TOP_N = 5;

// The card has a flush, fixed-height HEADER BAR and a padded BODY. In the deck the header pins at a
// cascading offset, so scrolling leaves a stack of headers (each a link back to its card). The body
// holds the principle: three cited examples + fee direction on the front; the full source-bill list
// on the back. Accent reuses the maps' activity gradient — brand green at an alpha scaled by how
// much law backs the principle — as a colored top edge, a header wash, and the icon tile.
export function PrincipleCard({
  lever,
  displayName,
  index,
  total,
  onOpenBill,
  onFocusCard,
  activity = 0,
  headerHeight = 52,
  rankedBills,
  inScopeCount = 0,
  enactedCount,
  sourceTitle,
}: PrincipleCardProps) {
  const [flipped, setFlipped] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const billCount = lever.bills.length;
  const ordered = rankedBills ?? lever.bills;
  const shownBills = showAll ? ordered : ordered.slice(0, TOP_N);
  const orderNote = inScopeCount > 0 ? 'your regions first' : 'enacted, newest first';
  // The back's list label. With no scope the top TOP_N are the newest enacted laws, so it says that.
  const plural = (n: number) => (n === 1 ? 'law or bill' : 'laws and bills');
  const listLabel =
    showAll || billCount <= TOP_N
      ? `${billCount} ${plural(billCount)} · ${orderNote}`
      : inScopeCount === 0 && enactedCount != null && enactedCount >= TOP_N
        ? `${TOP_N} newest of ${enactedCount} enacted laws`
        : `${TOP_N} of ${billCount} laws and bills · ${orderNote}`;
  const sourceText = (billId: number, state: string, billNumber: string) => {
    const t = sourceTitle?.(billId, state, billNumber);
    return t ? <span>{t}</span> : <><span className="font-mono">{state}</span> {billNumber}</>;
  };
  const title = displayName ?? lever.name;
  // Fee effect, with a size where a program publishes one (designGuideFees), else where it's set.
  const fee = lever.feeImpact;
  const feeFact = FEE_MAGNITUDE[lever.lever];
  const feeDir = fee ? (fee.malus && fee.bonus ? 'Raises or lowers fees' : fee.malus ? 'Raises fees' : fee.bonus ? 'Lowers fees' : null) : null;
  const feeWhere = fee?.setJurisdictions ?? [];
  const feeAmounts = (fee?.examples ?? []).filter(e => !isRetiredCurrency(e.amount));
  const applies = lever.appliesTo;
  const examples =
    lever.examples.length > 0
      ? lever.examples
      : [{ action: lever.direction, state: lever.evidence?.state ?? '', billNumber: lever.evidence?.bill ?? '', billId: 0, quote: '' }];

  const a01 = Math.max(0, Math.min(1, activity));
  const accentA = 0.25 + 0.7 * Math.sqrt(a01);
  // Activity intensity is data, so it is rose (DESIGN.md §3.2), never the action blue.
  const acc = (a: number) => `color-mix(in srgb, var(--atlas-rose-4) ${(a * 100).toFixed(1)}%, transparent)`;
  const faceAccent = { borderTopColor: acc(accentA), borderTopWidth: 3 } as const;
  const headerStyle = { height: headerHeight, background: acc(accentA * 0.16) } as const;
  const iconTile = { background: acc(accentA * 0.24) } as const;

  const faceCls =
    '[grid-area:1/1] flex flex-col overflow-hidden rounded-lg border bg-raised shadow-pop [backface-visibility:hidden]';

  return (
    <div className="[perspective:1400px]">
      {/* Both faces share one grid cell so the card auto-sizes to the taller face and the height
          stays stable across the flip (no jump). */}
      <div
        className="grid min-h-[360px] transition-transform duration-500 [transform-style:preserve-3d]"
        style={{ transform: flipped ? 'rotateY(180deg)' : undefined }}
      >
        {/* ---- FRONT ---- */}
        <div
          className={`${faceCls} border-rule ${flipped ? 'pointer-events-none' : ''}`}
          style={faceAccent}
          aria-hidden={flipped}
        >
          {/* Header bar — flush, fixed height; pins & stacks in the deck and links back to this card. */}
          <button
            type="button"
            onClick={onFocusCard}
            style={headerStyle}
            className="group shrink-0 w-full flex items-center gap-3 px-5 sm:px-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-green-accent/50"
            aria-label={`Scroll to ${title}`}
          >
            <span className="shrink-0 grid place-items-center h-8 w-8 rounded-lg text-ink-muted text-lg" style={iconTile}>
              <PrincipleIcon lever={lever.lever} />
            </span>
            <h3 className="flex-1 min-w-0 font-serif text-base sm:text-lg text-ink leading-tight truncate group-hover:text-action transition-colors">
              {title}
            </h3>
            {index && total && (
              <span className="shrink-0 text-meta text-ink-subtle tabular-nums">{index} / {total}</span>
            )}
          </button>

          {/* Body */}
          <div className="flex-1 flex flex-col px-5 sm:px-6 pb-5 sm:pb-6 pt-1">
            <p className="text-ink text-sm font-medium mb-3">{lever.headline}</p>

            {/* Three concrete examples — the heart of the card. Each cites the bill it came from. */}
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle mb-2">In practice</p>
            <ol className="space-y-2.5 mb-4">
              {examples.map((ex, i) => (
                <li key={`${ex.billId}-${i}`} className="flex gap-2.5">
                  <span className="mt-0.5 shrink-0 grid place-items-center h-5 w-5 rounded-full border border-rule text-ink-muted text-xs font-medium tabular-nums">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <span className="text-ink-muted text-sm leading-relaxed">{ex.action}</span>{' '}
                    {ex.billId > 0 && ex.billNumber && (
                      <button
                        type="button"
                        onClick={() => {
                          track('design_source_bill_open', { lever: lever.lever, bill_id: ex.billId, state: ex.state });
                          onOpenBill(ex.billId);
                        }}
                        className="inline-flex items-center gap-1 align-baseline text-xs rounded border border-rule bg-surface px-1.5 py-0.5 text-ink-subtle hover:border-action hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-green-accent/50 transition-colors"
                        aria-label={`Open ${ex.state} ${ex.billNumber}`}
                      >
                        {sourceText(ex.billId, ex.state, ex.billNumber)}
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-auto space-y-3">
              {(feeFact || feeDir) && (
                <div>
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle mb-1">Fees</p>
                  {feeFact ? (
                    <p className="text-sm text-ink-muted leading-snug">
                      {feeFact.fact}{' '}
                      <a
                        href={feeFact.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => track('design_fee_source_open', { lever: lever.lever })}
                        className="text-action text-xs hover:underline"
                      >
                        Source
                      </a>
                    </p>
                  ) : (
                    <p className="text-sm text-ink-muted leading-snug">
                      {feeDir}
                      {feeWhere.length > 0
                        ? <> in {feeWhere.slice(0, 4).map(jurisdictionLabel).join(', ')}{feeWhere.length > 4 ? ` and ${feeWhere.length - 4} more` : ''}</>
                        : ' under some packaging programs'}
                      . The amount varies by program.
                    </p>
                  )}
                </div>
              )}

              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle mb-1.5">Applies to</p>
                {applies && applies.specific.length > 0 ? (
                  // From the obligations' own material and format tags: what this lever singles out,
                  // beyond the packaging every law covers.
                  <>
                    {applies.generalLaws > 0 && (
                      <p className="text-xs text-ink-subtle mb-1.5">
                        All covered packaging in {applies.generalLaws} law{applies.generalLaws === 1 ? '' : 's'}, and specifically:
                      </p>
                    )}
                    <div className="flex flex-wrap gap-1.5">
                      {applies.specific.slice(0, 5).map(s => (
                        <span key={s.label} className="text-xs rounded border border-rule bg-surface px-2 py-0.5 text-ink-muted">
                          {s.label} <span className="font-mono text-ink-subtle">{s.laws}</span>
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {lever.focus.slice(0, 5).map(f => (
                      <span
                        key={f}
                        className="text-xs rounded border border-rule bg-surface px-2 py-0.5 text-ink-muted"
                      >
                        {f}
                      </span>
                    ))}
                    {lever.focus.length > 5 && (
                      <span className="text-xs text-ink-subtle px-1 py-0.5">+{lever.focus.length - 5}</span>
                    )}
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                track('design_card_flip', { lever: lever.lever, name: lever.name, bill_count: billCount });
                setFlipped(true);
              }}
              className="mt-4 pt-3 border-t border-rule flex items-center justify-between gap-2 text-left text-action text-xs font-medium hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-accent/50 rounded-sm transition-opacity"
              aria-label={`Show the ${billCount} laws and bills behind ${title}`}
            >
              <span>Sourced from {billCount} {plural(billCount)}</span>
              <span aria-hidden className="text-sm">↻</span>
            </button>
          </div>
        </div>

        {/* ---- BACK ---- */}
        <div
          className={`${faceCls} border-rule [transform:rotateY(180deg)] ${flipped ? '' : 'pointer-events-none'}`}
          style={faceAccent}
          aria-hidden={!flipped}
        >
          <div style={headerStyle} className="shrink-0 w-full flex items-center gap-3 px-5 sm:px-6">
            <span className="shrink-0 grid place-items-center h-8 w-8 rounded-lg text-ink-muted text-lg" style={iconTile}>
              <PrincipleIcon lever={lever.lever} />
            </span>
            <button
              type="button"
              onClick={onFocusCard}
              className="flex-1 min-w-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-green-accent/50 rounded-sm"
              aria-label={`Scroll to ${title}`}
            >
              <h3 className="font-serif text-base text-ink leading-tight truncate">Sources: {title}</h3>
            </button>
            <button
              type="button"
              onClick={() => setFlipped(false)}
              className="shrink-0 flex items-center gap-1 text-ink-subtle text-xs hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-green-accent/50 rounded-sm"
              aria-label="Back to principle"
            >
              <span aria-hidden>↩</span> Back
            </button>
          </div>

          <div className="flex-1 flex flex-col min-h-0 px-5 sm:px-6 pb-5 sm:pb-6 pt-2">
            {lever.evidence && lever.evidence.quote && (
              <blockquote className="border-l-2 border-rule pl-3 text-ink-subtle text-xs italic leading-relaxed mb-3">
                “{lever.evidence.quote}”
              </blockquote>
            )}

            {/* The fee effect's markets and any amounts the laws themselves state. The blanket
                "US: rate TBD (CAA)" is gone: US fees are in force in some states, so the page says
                where they stand once (US_PACKAGING_FEE_STATUS) instead of the same wrong line per card. */}
            {(feeWhere.length > 0 || feeAmounts.length > 0) && (
              <p className="text-meta text-ink-subtle mb-3">
                {feeAmounts.length > 0 && (
                  <span className="text-ink-muted">
                    {feeAmounts.map(e => `${e.jurisdiction} ${e.amount}`).join(' · ')}
                    {feeWhere.length > 0 ? ' · ' : ''}
                  </span>
                )}
                {feeWhere.length > 0 && (
                  <>Fees adjusted in: {feeWhere.slice(0, 6).map(jurisdictionLabel).join(', ')}
                    {feeWhere.length > 6 ? ` and ${feeWhere.length - 6} more` : ''}</>
                )}
              </p>
            )}

            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle mb-1.5">
              {listLabel}
            </p>
            {/* Top TOP_N by default; "See all" expands into a capped, scrollable list so a lever with
                200+ cited bills doesn't stretch the shared card cell (which would push the front's flip
                button below the fold and open a blank gap). */}
            <div className={`flex flex-wrap content-start gap-1.5 ${showAll ? 'max-h-[190px] overflow-y-auto -mr-1 pr-1' : ''}`}>
              {shownBills.map(b => (
                <button
                  key={b.billId}
                  type="button"
                  onClick={() => {
                    track('design_source_bill_open', { lever: lever.lever, bill_id: b.billId, state: b.state });
                    onOpenBill(b.billId);
                  }}
                  className="text-xs rounded border border-rule bg-surface px-2 py-0.5 text-ink-muted hover:border-action hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-green-accent/50 transition-colors"
                >
                  {sourceTitle?.(b.billId, b.state, b.billNumber) ?? (
                    <><span className="font-mono text-meta text-ink-subtle">{b.state}</span> {b.billNumber}</>
                  )}
                </button>
              ))}
            </div>
            {billCount > TOP_N && (
              <button
                type="button"
                onClick={() => {
                  if (!showAll) track('design_sources_see_all', { lever: lever.lever, bill_count: billCount });
                  setShowAll(v => !v);
                }}
                className="mt-2 self-start text-action text-xs font-medium hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-accent/50 rounded-sm"
              >
                {showAll ? `Show ${TOP_N}` : `See all ${billCount} →`}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

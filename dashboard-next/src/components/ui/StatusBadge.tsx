import { statusBadge, formatStatusLabel } from '@/lib/utils';

interface StatusBadgeProps {
  status: string | null;
  /** When the bill weakens the circular economy, flips the badge red. */
  weakening?: boolean;
  /**
   * Show the "weakens circular economy" caption beneath the badge (used in the
   * detail panel). In dense tables leave this off — the caption rides as the
   * badge's title tooltip instead.
   */
  showCaption?: boolean;
  /** Render an em-dash when status is null (tables) vs. nothing (panels). */
  dashWhenEmpty?: boolean;
}

/**
 * Single shared status badge. Previously duplicated in BillTable and
 * BillDetailPanel, both of which rendered the raw status (so `passed_chamber`
 * showed an underscore). Now formats the label via formatStatusLabel().
 */
export function StatusBadge({
  status,
  weakening,
  showCaption = false,
  dashWhenEmpty = true,
}: StatusBadgeProps) {
  if (!status) {
    return dashWhenEmpty ? <span className="text-ink-subtle text-meta">—</span> : null;
  }
  const { cls, label } = statusBadge(status, weakening);
  return (
    <span className="inline-flex flex-col gap-0.5">
      <StatusTag cls={cls} title={label || undefined}>{formatStatusLabel(status)}</StatusTag>
      {showCaption && label && (
        <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-failed">
          {label}
        </span>
      )}
    </span>
  );
}

/**
 * DESIGN.md §6.3 status tag: `● IN FORCE`, a 7px dot plus a mono 12px uppercase label, both in the
 * status color, no fill. Always the word with the dot, never the dot alone.
 */
export function StatusTag({ cls, title, children }: { cls: string; title?: string; children: React.ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.08em] whitespace-nowrap ${cls}`}
      title={title}
    >
      <span aria-hidden className="inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-current" />
      {children}
    </span>
  );
}

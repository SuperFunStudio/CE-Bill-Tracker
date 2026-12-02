// Deadline styling (DESIGN.md §3.1): upcoming compliance dates use the status-deadline color.
// Nearness is shown by color only within the next year; anything further out, or undated, steps
// back to neutral ink so a date-sorted list still reads urgent → distant. The date text itself is
// always shown, so color never carries the meaning alone.
//
// Each value is a complete Tailwind class string (not interpolated) so the JIT compiler can see it.

export function deadlineAccentText(days: number | null): string {
  if (days === null) return 'text-ink-subtle';
  if (days <= 365) return 'text-deadline';
  return 'text-ink-muted';
}

export function deadlineAccentDot(days: number | null): string {
  if (days === null) return 'bg-control';
  if (days <= 365) return 'bg-deadline';
  return 'bg-control';
}

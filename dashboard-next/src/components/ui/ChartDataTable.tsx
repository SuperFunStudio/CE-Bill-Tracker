'use client';
import { formatCount } from '@/lib/format';

export interface ChartDataColumn {
  key: string;
  label: string;
  /** Right-aligned, tabular, formatted as a count. */
  numeric?: boolean;
}

/**
 * The text equivalent every chart carries (DESIGN.md §7.1, §11 accessibility): the same numbers as a
 * real table, behind a disclosure so it doesn't compete with the chart. Screen-reader and keyboard
 * users get the data directly; everyone else can check an exact value.
 */
export function ChartDataTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: ChartDataColumn[];
  rows: Record<string, string | number | null | undefined>[];
}) {
  if (rows.length === 0) return null;
  return (
    <details className="text-sm">
      <summary className="inline-flex min-h-[44px] cursor-pointer items-center text-action hover:text-action-hover">
        Show the data as a table
      </summary>
      <div className="mt-2 max-h-[420px] overflow-auto rounded-lg border border-rule">
        <table className="w-full border-collapse">
          <caption className="sr-only">{caption}</caption>
          <thead className="sticky top-0 bg-surface">
            <tr>
              {columns.map(c => (
                <th
                  key={c.key}
                  scope="col"
                  className={`px-3 py-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted ${c.numeric ? 'text-right' : 'text-left'}`}
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-rule">
                {columns.map((c, j) => {
                  const v = r[c.key];
                  const text = v == null || v === '' ? '—' : c.numeric && typeof v === 'number' ? formatCount(v) : String(v);
                  const Cell = j === 0 ? 'th' : 'td';
                  return (
                    <Cell
                      key={c.key}
                      {...(j === 0 ? { scope: 'row' } : {})}
                      className={`px-3 py-1.5 ${j === 0 ? 'text-left font-normal text-ink' : 'text-ink'} ${c.numeric ? 'text-right tabular-nums' : ''}`}
                    >
                      {text}
                    </Cell>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

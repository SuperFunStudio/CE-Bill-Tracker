'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  annual,
  fetchEstimate,
  fmtFeeRange,
  fmtUsdRange,
  isInternalViewer,
  longDate,
  recordEstimateEvent,
  shareEstimate,
  type Estimate,
} from '@/lib/estimates';

/**
 * The Exposure Estimate page (DESIGN.md §8.5): always light, prints cleanly on US Letter in grayscale.
 * Cover block → estimate table (§6.6) → method → sources. The page reports opens, PDF downloads and
 * shares back to the admin (see app/api/estimates.py); our own devices and admin previews (&preview=1)
 * are never counted.
 */
export function EstimatePage() {
  const [token, setToken] = useState<string | null>(null);
  const [via, setVia] = useState<string | null>(null);
  const [est, setEst] = useState<Estimate | null | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [tracking, setTracking] = useState(false);

  // §8.5: the estimate is always light mode, whatever the visitor's theme. Restore theirs on the way out.
  useEffect(() => {
    const root = document.documentElement;
    const prev = root.dataset.theme;
    root.dataset.theme = 'light';
    return () => { if (prev) root.dataset.theme = prev; };
  }, []);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const t = p.get('t');
    setToken(t);
    setVia(p.get('via'));
    setTracking(!!t && p.get('preview') !== '1' && !isInternalViewer());
    if (!t) { setEst(null); return; }
    fetchEstimate(t).then(setEst).catch(e => setError(e instanceof Error ? e.message : String(e)));
  }, []);

  useEffect(() => {
    if (est && token && tracking) recordEstimateEvent(token, 'open', via);
  }, [est, token, tracking, via]);

  const totals = useMemo(() => {
    if (!est) return null;
    let lo = 0, hi = 0, any = false;
    for (const r of est.rows) {
      const a = annual(r);
      if (a) { lo += a.lo; hi += a.hi; any = true; }
    }
    return any ? { lo, hi } : null;
  }, [est]);

  const sources = useMemo(() => {
    if (!est) return [];
    const seen = new Map<string, string>();
    for (const r of est.rows) if (r.source_url && !seen.has(r.source_url)) seen.set(r.source_url, r.source_label || r.source_url);
    return [...seen.entries()];
  }, [est]);

  const onPrint = () => {
    if (token && tracking) recordEstimateEvent(token, 'print', via);
    window.print();
  };

  const onShare = async () => {
    if (!token) return;
    try {
      const url = tracking ? await shareEstimate(token) : window.location.href.replace(/&preview=1/, '');
      setShareUrl(url);
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="estimate-doc min-h-screen bg-bg text-ink">
      <style>{`
        @media print {
          @page { size: Letter; margin: 0.75in; }
          .estimate-doc { font-size: 11pt; }
          .estimate-doc .no-print { display: none !important; }
          .estimate-doc table { page-break-inside: auto; min-width: 0 !important; font-size: 9.5pt; }
          .estimate-doc .estimate-scroll { overflow: visible !important; border: 0; }
          .estimate-doc th, .estimate-doc td { padding: 6px 5px !important; }
          .estimate-doc tr { page-break-inside: avoid; }
        }
      `}</style>

      <header className="border-b-2 border-ink">
        <div className="mx-auto flex max-w-[1000px] items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="font-serif text-[18px] font-semibold uppercase tracking-[0.04em] text-ink no-underline">
            Atlas Circular
          </Link>
          {est && (
            <div className="no-print flex items-center gap-3">
              <button
                type="button"
                onClick={onShare}
                className="inline-flex min-h-[44px] items-center rounded-md border border-action px-[18px] text-[15px] font-semibold text-action transition-colors hover:border-action-hover hover:text-action-hover"
              >
                {copied ? 'Link copied' : 'Share this estimate'}
              </button>
              <button
                type="button"
                onClick={onPrint}
                className="inline-flex min-h-[44px] items-center rounded-md bg-action px-[18px] text-[15px] font-semibold text-on-action transition-colors hover:bg-action-hover"
              >
                Download PDF
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-[1000px] px-6 py-10">
        {est === undefined && !error && <p className="text-ink-muted">Loading the estimate…</p>}
        {error && <p className="text-deadline">This estimate couldn&apos;t load. Try again in a moment.</p>}
        {est === null && (
          <div className="max-w-[680px] space-y-3">
            <h1 className="font-serif text-[36px] font-semibold leading-tight">This estimate isn&apos;t available</h1>
            <p className="text-ink-muted">
              The link may be incomplete, or the estimate may have been withdrawn. Ask the person who sent it for a new link.
            </p>
          </div>
        )}

        {est && (
          <article className="space-y-10">
            {/* Cover block (§8.5): company, date, regions covered, and a "you are here" sentence. */}
            <section className="max-w-[680px] space-y-3">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                Exposure Estimate · as of {longDate(est.as_of)}
              </p>
              <h1 className="font-serif text-[30px] font-semibold leading-[1.15] tracking-[-0.01em] sm:text-[36px]">
                {est.company_name}
              </h1>
              {est.regions.length > 0 && (
                <p className="text-ink-muted">Regions covered: {est.regions.join(', ')}</p>
              )}
              {est.summary && <p className="text-[18px] leading-relaxed text-ink">{est.summary}</p>}
              {shareUrl && (
                <p className="no-print break-all font-mono text-xs text-ink-muted">Share link: {shareUrl}</p>
              )}
            </section>

            <EstimateTable est={est} totals={totals} />

            <section className="max-w-[680px] space-y-3">
              <h2 className="font-serif text-[28px] font-semibold leading-tight">Method</h2>
              {est.method_note && est.method_note.split(/\n{2,}/).map((para, i) => (
                <p key={i} className="leading-relaxed text-ink">{para}</p>
              ))}
              <p className="text-sm leading-relaxed text-ink-muted">
                Estimated as of {longDate(est.as_of)}, based on published fee schedules. Fees change as programs
                set and revise their rates. This is an estimate, not legal advice.
              </p>
            </section>

            {sources.length > 0 && (
              <section className="max-w-[680px] space-y-3">
                <h2 className="font-serif text-[28px] font-semibold leading-tight">Sources</h2>
                <ol className="list-decimal space-y-1 pl-5 text-sm">
                  {sources.map(([url, label]) => (
                    <li key={url}>
                      <a href={url} target="_blank" rel="noopener noreferrer" className="break-all">{label}</a>
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </article>
        )}
      </main>
    </div>
  );
}

/** DESIGN.md §6.6: surface header, mono labels, right-aligned tabular figures, a rose share-of-total bar
 *  per row (bordered, so it survives grayscale printing) and an ink-ruled totals row. */
function EstimateTable({ est, totals }: { est: Estimate; totals: { lo: number; hi: number } | null }) {
  const th = 'px-3 py-2 text-left font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted';
  const totalMid = totals ? (totals.lo + totals.hi) / 2 : 0;
  return (
    <section className="space-y-3">
      <div className="estimate-scroll overflow-x-auto rounded-lg border border-rule">
        <table className="w-full min-w-[760px] border-collapse text-sm">
          <thead className="bg-surface">
            <tr className="border-b border-rule">
              <th scope="col" className={th}>SKU</th>
              <th scope="col" className={th}>Material</th>
              <th scope="col" className={th}>Region</th>
              <th scope="col" className={th}>Fee basis</th>
              <th scope="col" className={`${th} text-right`}>Est. fee / unit</th>
              <th scope="col" className={`${th} text-right`}>Annual est.</th>
              <th scope="col" className={th}>Source</th>
            </tr>
          </thead>
          <tbody>
            {est.rows.map((r, i) => {
              const a = annual(r);
              const share = a && totalMid > 0 ? ((a.lo + a.hi) / 2) / totalMid : 0;
              return (
                <tr key={i} className="border-b border-rule align-top">
                  <th scope="row" className="px-3 py-3 text-left font-semibold text-ink">{r.sku}</th>
                  <td className="px-3 py-3 font-mono text-xs text-ink-muted">{r.material || '—'}</td>
                  <td className="px-3 py-3 text-ink">{r.region}</td>
                  <td className="max-w-[260px] px-3 py-3 text-ink-muted">
                    {r.fee_basis || '—'}
                    <span className="mt-1 block text-xs text-ink-subtle">
                      Published fee schedule{r.basis_date ? `, ${longDate(r.basis_date)}` : ''}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-right tabular-nums text-ink">{fmtFeeRange(r.fee_low, r.fee_high)}</td>
                  <td className="whitespace-nowrap px-3 py-3 text-right tabular-nums text-ink">
                    {a ? fmtUsdRange(a.lo, a.hi) : <span className="text-ink-subtle">No volume</span>}
                    {a && share > 0 && (
                      <span className="mt-1.5 block h-1.5 w-full rounded-sm bg-surface" aria-hidden>
                        <span
                          className="block h-full rounded-sm border border-rose-ink bg-rose"
                          style={{ width: `${Math.max(2, Math.round(share * 100))}%` }}
                        />
                      </span>
                    )}
                    {a && share > 0 && <span className="sr-only">{Math.round(share * 100)}% of the total</span>}
                  </td>
                  <td className="px-3 py-3">
                    {r.source_url ? (
                      <a href={r.source_url} target="_blank" rel="noopener noreferrer" className="font-mono text-xs">Source</a>
                    ) : <span className="text-ink-subtle">—</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
          {totals && (
            <tfoot>
              <tr className="border-t border-ink">
                <th scope="row" colSpan={5} className="px-3 py-3 text-left font-semibold text-ink">Total, all SKUs with a volume</th>
                <td className="whitespace-nowrap px-3 py-3 text-right font-semibold tabular-nums text-ink">{fmtUsdRange(totals.lo, totals.hi)}</td>
                <td />
              </tr>
            </tfoot>
          )}
        </table>
      </div>
      <p className="text-xs text-ink-muted">
        USD. Annual estimates multiply the per-unit fee by the volumes you supplied. Ranges show the spread of
        published rates; a single figure means one rate applies.
      </p>
    </section>
  );
}

import type { ReactNode } from 'react';
import type { ComplianceDetails } from '@/lib/types';
import { formatDate } from '@/lib/utils';
import { presentDimensions } from '@/lib/dimensions';
import { billStage, cleanValue, deadlineTypeLabel, pairText } from '@/lib/billCopy';

/**
 * The extracted compliance content for a bill, as one key-value list (Applies to · Products ·
 * Obligations · Exemptions · Deadlines · Reporting · Fees · Enforcement · Preemption), then the structured
 * compliance dimensions. Pure/props-only and hook-free, so it renders identically in the client-side
 * BillDetailPanel and in the statically-exported /bill/[id]/[slug] page.
 *
 * Wording follows the bill's status: a pending bill's obligations and dates are "proposed" (Copy
 * Principles, "Bill modals"). Empty extractor values ("Not specified") are hidden, not printed.
 */
export function BillComplianceLayers({
  cd,
  status,
}: {
  cd: ComplianceDetails | null | undefined;
  /** The bill's status. Omit only where it's unknown; the labels then read as for an enacted law. */
  status?: string | null;
}) {
  if (!cd) return null;
  const proposed = status != null && billStage(status) !== 'law';

  const list = (xs: string[] | null | undefined) => (xs ?? []).map(x => cleanValue(x)).filter((x): x is string => Boolean(x));
  const products = list(cd.covered_products);
  const obligations = list(cd.producer_obligations);
  const exemptions = list(cd.exemptions);
  const deadlines = (cd.deadlines ?? []).filter(d => cleanValue(d.description) || d.date);
  const appliesTo = cleanValue(cd.producer_definition);
  const fees = cd.fees ? pairText(cd.fees.structure?.replace(/_/g, ' '), cd.fees.details) : null;
  const enforcement = cd.enforcement ? pairText(cd.enforcement.agency, cd.enforcement.penalties) : null;
  const preemption = cleanValue(cd.preemption_notes);
  const reporting = reportingText(cd);
  const dimensions = presentDimensions(cd);

  const rows: { label: string; body: ReactNode }[] = [];
  if (appliesTo) rows.push({ label: 'Applies to', body: appliesTo });
  if (products.length) rows.push({ label: 'Products', body: <Bullets items={products} /> });
  if (obligations.length) rows.push({ label: proposed ? 'Proposed obligations' : 'Obligations', body: <Bullets items={obligations} /> });
  if (exemptions.length) rows.push({ label: 'Exemptions', body: <Bullets items={exemptions} /> });
  if (deadlines.length) {
    rows.push({
      label: proposed ? 'Proposed deadlines' : 'Deadlines',
      body: (
        <div className="space-y-1">
          {deadlines.map((d, i) => {
            const type = deadlineTypeLabel(d.type);
            const desc = cleanValue(d.description);
            return (
              <div key={i} className="flex gap-3">
                <span className="text-deadline font-mono text-xs shrink-0 pt-0.5">{formatDate(d.date)}</span>
                <span className="text-ink text-body">
                  {type && desc ? `${type}: ${desc}` : desc ?? type}
                </span>
              </div>
            );
          })}
        </div>
      ),
    });
  }
  if (reporting) rows.push({ label: proposed ? 'Proposed reporting' : 'Reporting', body: reporting });
  if (fees) rows.push({ label: 'Fees', body: <Pair p={fees} capitalize /> });
  if (enforcement) rows.push({ label: 'Enforcement', body: <Pair p={enforcement} /> });
  if (preemption) rows.push({ label: 'Preemption', body: preemption });

  if (rows.length === 0 && dimensions.length === 0) return null;

  return (
    <>
      {rows.length > 0 && (
        <dl className="space-y-3">
          {rows.map(r => (
            <div key={r.label} className="border-l-2 border-rule pl-3">
              <dt className="text-ink-muted font-mono text-xs font-medium uppercase tracking-[0.08em] mb-1">{r.label}</dt>
              <dd className="text-ink text-body">{r.body}</dd>
            </div>
          ))}
        </dl>
      )}

      {/* ── Structured compliance dimensions — each with a verbatim citation (see lib/dimensions.ts) ── */}
      {dimensions.length > 0 && (
        <div className="border-t border-rule pt-3 space-y-2.5">
          <div className="text-ink-muted font-mono text-xs font-medium uppercase tracking-[0.08em]">
            Compliance dimensions
          </div>
          {dimensions.map(d => (
            <div key={d.key} className="border-l-2 border-rule pl-3">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-ink-muted text-xs font-medium">{d.label}</span>
                <span className="text-ink text-body">{d.summary}</span>
              </div>
              {d.excerpt && (
                <p className="text-xs text-ink-subtle italic mt-0.5 leading-snug">“{d.excerpt}”</p>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

/**
 * The reporting duty, or null when the measure sets none. The extractor writes absence as a sentence
 * ("Not specified in this measure.", "No periodic reporting obligations specified"), which the generic
 * cleanValue doesn't catch, and the backfill's reporting.what tag says so outright.
 */
const NO_REPORTING = /^\s*(not (specified|stated|explicitly|addressed|detailed)|none specified|no (periodic |specific |explicit )?reporting)/i;
function reportingText(cd: ComplianceDetails): string | null {
  if (cd.reporting?.what === 'none') return null;
  const t = cleanValue(cd.reporting_requirements);
  return t && !NO_REPORTING.test(t) ? t : null;
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-0.5">
      {items.map((x, i) => (
        <li key={i} className="flex gap-2">
          <span className="text-ink-subtle shrink-0 select-none">·</span>
          {x}
        </li>
      ))}
    </ul>
  );
}

/** "Agency: penalties" with either half alone when the other is empty — never "Not specified: …". */
function Pair({ p, capitalize = false }: { p: { label: string | null; detail: string | null }; capitalize?: boolean }) {
  const label = p.label && capitalize ? p.label.charAt(0).toUpperCase() + p.label.slice(1) : p.label;
  if (label && p.detail) {
    return (
      <span className="text-ink-muted">
        <span className="font-medium text-ink">{label}: </span>
        {p.detail}
      </span>
    );
  }
  return <span className="text-ink-muted">{label ?? p.detail}</span>;
}

import type { ReactNode } from 'react';
import type { BillDetail, BillSummary, LawFacts } from '@/lib/types';
import { billHref, fixEncoding, resolveSourceLink } from '@/lib/utils';
import { formatLongDate, todayIso } from '@/lib/lawStatus';
import { sourcePublisher } from '@/lib/sourcePublisher';
import { CHANGES_SHOWN, DATES_SHOWN, PRODUCTS_SHOWN, DATE_LABELS, RELATION_LABELS, categoryLabel } from '@/components/law/factsCopy';

/**
 * The facts block (atlas-law-page-spec v0.2 §5): what the law is, who and what it touches, what changes
 * and when, related laws, and the official source, as one semantic definition list. The same component
 * renders on the law page and in the Explore preview, so the two always show identical facts.
 *
 * Hook-free and server-renderable: the whole block is in the static HTML and reads without JavaScript
 * ("Show all" is a native <details>). Empty fields are left out, never shown as a dash or a placeholder.
 */
export function FactsBlock({
  bill,
  facts,
  today = todayIso(),
}: {
  bill: BillSummary & Partial<Pick<BillDetail, 'description' | 'transposes' | 'proposed_as'>>;
  facts: LawFacts | null | undefined;
  today?: string;
}) {
  const rows: { label: string; body: ReactNode }[] = [];
  const link = resolveSourceLink(bill);

  if (facts) {
    if (facts.what_it_does) rows.push({ label: 'What it does', body: facts.what_it_does });
    if (facts.affected) rows.push({ label: 'Who it affects', body: facts.affected.text });
    // The main products first; products in scope only for a narrower purpose (public procurement, export
    // limits) follow under that purpose, so they never read as covered by the law's main duties.
    const products = facts.products.filter(p => !p.context).map(p => p.name);
    const narrower = new Map<string, string[]>();
    for (const p of facts.products.filter(p => p.context)) {
      narrower.set(p.context!, [...(narrower.get(p.context!) ?? []), p.name]);
    }
    const categories = (bill.material_categories ?? []).map(categoryLabel);
    if (products.length || narrower.size || categories.length) {
      rows.push({ label: 'Products covered', body: <Products names={products} narrower={narrower} categories={categories} /> });
    }
    if (facts.changes.length) {
      rows.push({
        label: 'What changes',
        body: (
          <ul className="space-y-1.5">
            {facts.changes.slice(0, CHANGES_SHOWN).map((c, i) => (
              <li key={i} className="flex gap-2">
                <span aria-hidden className="text-ink-subtle select-none">•</span>
                <span>{c.text}<Section s={c.evidence.section} /></span>
              </li>
            ))}
          </ul>
        ),
      });
    }
    const dates = orderDates(facts.dates, today).slice(0, DATES_SHOWN);
    if (dates.length) {
      rows.push({
        label: 'Key dates',
        body: (
          <ul className="space-y-1">
            {dates.map((d, i) => (
              <li key={i}>
                <span className="font-medium">{DATE_LABELS[d.type] ?? d.type}</span>{' '}
                {d.date ? <time dateTime={d.date}>{formatLongDate(d.date)}</time> : d.relative_rule}
                {d.scope === 'some_provisions' && d.description && (
                  <span className="text-ink-muted">: {d.description}</span>
                )}
              </li>
            ))}
          </ul>
        ),
      });
    }
  } else {
    // No facts extracted yet: the summary we hold, labeled as such, so the block is never empty.
    const summary = fixEncoding(bill.ai_summary);
    if (summary) rows.push({ label: 'Summary', body: summary.replace(/[;,.]\s*(?:and\s+)?(?:it\s+is\s+)?classified as\b[\s\S]*$/i, '.') });
  }

  const related = relatedLaws(bill, facts);
  if (related.length) {
    rows.push({
      label: 'Related laws',
      body: (
        <ul className="space-y-1">
          {related.map((r, i) => <li key={i}>{r}</li>)}
        </ul>
      ),
    });
  }

  if (link) {
    const publisher = sourcePublisher(link.href);
    rows.push({
      label: 'Official source',
      body: (
        <span>
          <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-action hover:underline">
            {publisher ?? link.label}
            <span aria-hidden> ↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          {link.note && <span className="block law-small text-ink-muted">{link.note}</span>}
        </span>
      ),
    });
  }

  if (rows.length === 0) return null;
  const review = facts?.review;

  return (
    <section aria-labelledby={`facts-${bill.id}`} className="rounded-lg bg-surface px-4 py-4 sm:px-5">
      <h2 id={`facts-${bill.id}`} className="sr-only">Key facts</h2>
      <dl className="law-body grid gap-x-6 gap-y-3 sm:grid-cols-[minmax(8rem,11rem)_1fr]">
        {rows.map(r => (
          <div key={r.label} className="contents">
            <dt className="font-medium text-ink-muted">{r.label}</dt>
            <dd className="text-ink mb-1 sm:mb-0 max-w-prose">{r.body}</dd>
          </div>
        ))}
      </dl>
      <p className="law-small text-ink-muted mt-3">
        {review?.state === 'reviewed' && review.reviewer
          ? `Reviewed by ${review.reviewer}${review.reviewed_at ? `, ${formatLongDate(review.reviewed_at)}` : ''}`
          : 'Automated summary, not yet reviewed'}
      </p>
    </section>
  );
}

/** Soonest upcoming first, then past dates from the most recent back (spec §5). */
function orderDates(dates: LawFacts['dates'], today: string): LawFacts['dates'] {
  const upcoming = dates.filter(d => d.date && d.date >= today).sort((a, b) => a.date!.localeCompare(b.date!));
  const relative = dates.filter(d => !d.date && d.relative_rule);
  const past = dates.filter(d => d.date && d.date < today).sort((a, b) => b.date!.localeCompare(a.date!));
  return [...upcoming, ...relative, ...past];
}

function Section({ s }: { s: string | null }) {
  return s ? <span className="law-small text-ink-subtle"> ({s})</span> : null;
}

function Products({ names, narrower, categories }: { names: string[]; narrower: Map<string, string[]>; categories: string[] }) {
  const shown = names.slice(0, PRODUCTS_SHOWN);
  const rest = names.slice(PRODUCTS_SHOWN);
  return (
    <div className="space-y-1">
      {shown.length > 0 && <p>{joinList(shown)}{rest.length > 0 ? ', and more:' : '.'}</p>}
      {rest.length > 0 && (
        <details>
          <summary className="cursor-pointer text-action hover:underline">Show all {names.length}</summary>
          <p className="mt-1">{joinList(rest, false)}.</p>
        </details>
      )}
      {Array.from(narrower.entries()).map(([context, items]) => (
        <p key={context}><span className="text-ink-muted">{sentenceCase(context).replace(/\.$/, '')}:</span> {joinList(items).replace(/^./, c => c.toLowerCase())}.</p>
      ))}
      {categories.length > 0 && (
        <p className="law-small text-ink-muted">Atlas categories: {categories.join(', ')}</p>
      )}
    </div>
  );
}

/** "Cup lids, flexible wrappers, wet wipes": sentence case, with acronyms and proper nouns left alone. */
function joinList(xs: string[], capitalizeFirst = true): string {
  const lowerFirst = (x: string) => (/^[A-Z][a-z]/.test(x) ? x.charAt(0).toLowerCase() + x.slice(1) : x);
  return xs
    .map((x, i) => (i === 0 && capitalizeFirst ? x.charAt(0).toUpperCase() + x.slice(1) : lowerFirst(x)))
    .join(', ');
}

/** Related laws: the extracted relations, then the EU links the database already holds. */
function relatedLaws(
  bill: Partial<Pick<BillDetail, 'transposes' | 'proposed_as'>>,
  facts: LawFacts | null | undefined,
): ReactNode[] {
  const out: ReactNode[] = [];
  const seen = new Set<number>();
  for (const r of facts?.relations ?? []) {
    if (r.target_law_id) seen.add(r.target_law_id);
    const name = r.target_law_id
      ? <a href={billHref({ id: r.target_law_id, bill_number: r.target_number ?? null, title: r.target_title ?? null })} className="text-action hover:underline">{r.target_citation}</a>
      : r.target_citation;
    out.push(<>{RELATION_LABELS[r.type] ?? r.type} {name}{r.note ? <span className="text-ink-muted">. {sentenceCase(r.note)}</span> : null}</>);
  }
  for (const t of bill.transposes ?? []) {
    if (seen.has(t.bill_id)) continue;
    out.push(<>Implements <a href={billHref({ id: t.bill_id, bill_number: t.bill_number, title: t.title })} className="text-action hover:underline">{t.bill_number ?? t.celex}</a></>);
  }
  for (const p of bill.proposed_as ?? []) {
    out.push(<>Proposed by the Commission as {p.source_url
      ? <a href={p.source_url} target="_blank" rel="noopener noreferrer" className="text-action hover:underline">{p.bill_number}</a>
      : p.bill_number}</>);
  }
  return out;
}

function sentenceCase(s: string): string {
  const t = s.trim().replace(/\.$/, '');
  return t.charAt(0).toUpperCase() + t.slice(1) + '.';
}

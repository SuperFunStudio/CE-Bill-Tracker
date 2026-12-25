import type { LawFacts } from '@/lib/types';

/**
 * The Details section of the law page (atlas-law-page-spec v0.2 §4): Obligations · Fees · Grants and payments ·
 * Exemptions · Reporting · Enforcement · Fines, each only when the law has content for it. Every item is a validated fact
 * with its article number. Spacing and headings separate the parts; no boxes.
 */
export function LawDetails({ facts, proposed }: { facts: LawFacts | null | undefined; proposed: boolean }) {
  if (!facts) return null;
  const lists: { title: string; items: { text: string; evidence: { section: string | null } }[] }[] = [
    { title: proposed ? 'Proposed obligations' : 'Obligations', items: facts.obligations },
    { title: 'Exemptions', items: facts.exemptions },
    { title: 'Reporting', items: facts.reporting },
    { title: 'Enforcement', items: facts.enforcement },
  ];
  const hasFees = facts.fees.length > 0;
  const fines = facts.fines ?? [];
  const payments = facts.payments ?? [];
  if (!hasFees && fines.length === 0 && payments.length === 0 && lists.every(l => l.items.length === 0)) return null;

  return (
    <section aria-labelledby="details-heading" className="space-y-6">
      <h2 id="details-heading" className="law-heading text-ink">Details</h2>
      {lists[0].items.length > 0 && <Part title={lists[0].title} items={lists[0].items} />}
      {hasFees && <Fees fees={facts.fees} title={proposed ? 'Proposed fees' : 'Fees'} column="Fee" />}
      {payments.length > 0 && <Fees fees={payments} title={proposed ? 'Proposed grants and payments' : 'Grants and payments'} column="Amount" />}
      {lists.slice(1).map(l => l.items.length > 0 && <Part key={l.title} title={l.title} items={l.items} />)}
      {fines.length > 0 && <Fees fees={fines} title={proposed ? 'Proposed fines for not complying' : 'Fines for not complying'} column="Fine" />}
    </section>
  );
}

function Part({ title, items }: { title: string; items: { text: string; evidence: { section: string | null } }[] }) {
  return (
    <div>
      <h3 className="law-body font-serif font-semibold text-ink mb-1.5">{title}</h3>
      <ul className="law-body space-y-1.5 max-w-prose">
        {items.map((it, i) => (
          <li key={i} className="flex gap-2">
            <span aria-hidden className="text-ink-subtle select-none">•</span>
            <span className="text-ink">
              {it.text}
              {it.evidence.section && <span className="law-small text-ink-subtle"> ({it.evidence.section})</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Fee rates (or fines) as a table: numbers right-aligned, the currency and unit in the header when every row shares them. */
function Fees({ fees, title, column }: { fees: LawFacts['fees']; title: string; column: string }) {
  const currencies = new Set(fees.map(f => f.currency));
  // "per lid", "per wrapper", "per cup" are all one unit: per item. Weight, volume and flat fees stay as written.
  const unitOf = (u: string) => (/^per\s+(?!.*\b(kg|kilo|gram|g|tonne|ton|lb|pound|liter|litre|l|m3|cubic)\b)[a-z -]+$/i.test(u.trim()) ? 'per item' : u.trim());
  const units = new Set(fees.map(f => unitOf(f.unit)));
  const shared = currencies.size === 1 && units.size === 1;
  const unitHeader = shared ? ` (${fees[0].currency} ${unitOf(fees[0].unit)})` : '';
  const sections = Array.from(new Set(fees.map(f => f.evidence.section).filter(Boolean)));
  return (
    <div>
      <h3 className="law-body font-serif font-semibold text-ink mb-1.5">{title}</h3>
      <div className="overflow-x-auto">
        <table className="law-body w-full max-w-prose border-collapse">
          <thead>
            <tr className="border-b border-rule text-left">
              <th scope="col" className="py-1.5 pr-4 font-medium text-ink-muted">Item</th>
              <th scope="col" className="py-1.5 pl-4 text-right font-medium text-ink-muted whitespace-nowrap">{column}{unitHeader}</th>
              {!shared && <th scope="col" className="py-1.5 pl-4 text-left font-medium text-ink-muted">Per</th>}
            </tr>
          </thead>
          <tbody>
            {fees.map((f, i) => (
              <tr key={i} className="border-b border-rule last:border-0">
                <td className="py-1.5 pr-4 text-ink">{f.item}</td>
                <td className="py-1.5 pl-4 text-right text-ink tabular-nums whitespace-nowrap">
                  {shared ? formatAmount(f.amount) : `${f.currency} ${formatAmount(f.amount)}`}
                </td>
                {!shared && <td className="py-1.5 pl-4 text-ink-muted">{f.unit}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sections.length > 0 && <p className="law-small text-ink-subtle mt-1">Source: {sections.join(', ')}</p>}
    </div>
  );
}

/** As the law states it: no rounding, so 0.000374 stays 0.000374. */
function formatAmount(n: number): string {
  const s = String(n);
  if (/e/i.test(s)) return n.toFixed(10).replace(/0+$/, '').replace(/\.$/, '');
  const [int, dec] = s.split('.');
  return Number(int).toLocaleString('en-US') + (dec ? `.${dec}` : '');
}

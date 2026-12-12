// Server component, rendered into each jurisdiction page's static HTML at build: the jurisdiction's laws
// in force and pending bills from the corpus snapshot, each linked to its bill page. The profile above it
// renders client-side, so without this a crawler or AI tool reading the HTML found only a title
// (founder, 2026-12-12). It also gives every bill page an internal link from its jurisdiction.
import Link from 'next/link';
import { jurisdictionFacts } from '@/lib/jurisdictionIndex';
import { billHref, formatInstrumentType, formatStatusLabel } from '@/lib/utils';
import { formatCount } from '@/lib/format';
import type { BillSummary } from '@/lib/types';

const SITE_URL = 'https://www.atlascircular.com';
const PENDING_SHOWN = 30;

/** "the European Union", "the Netherlands"; "France". */
export const placeWithArticle = (name: string) =>
  /^(United |European |Netherlands|Philippines|Czech |Dominican |Gambia|Bahamas|Maldives|Comoros|Central African|Democratic )/.test(name) ? `the ${name}` : name;

const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const titleOf = (b: BillSummary) => {
  const t = (b.title ?? b.bill_number ?? 'Untitled law').trim();
  return t.length > 150 ? `${t.slice(0, 147)}…` : t;
};
const yearOf = (b: BillSummary) => (b.status_date ?? b.last_action_date ?? b.effective_date ?? '').slice(0, 4);

function LawItem({ b, us }: { b: BillSummary; us: boolean }) {
  const meta = [
    us && b.bill_number ? b.bill_number : null,
    formatInstrumentType(b.instrument_type),
    formatStatusLabel(b.status),
    yearOf(b) || null,
  ].filter(Boolean).join(' · ');
  return (
    <li className="py-1.5">
      <Link href={billHref(b)} className="text-action hover:underline">{titleOf(b)}</Link>
      <span className="block text-xs text-ink-subtle">{meta}</span>
    </li>
  );
}

export async function JurisdictionIndex({ region, code, name }: { region: string; code: string; name: string }) {
  const f = await jurisdictionFacts(region, code);
  const total = f.inForce.length + f.pending.length;
  if (total === 0) return null;
  const us = region.toUpperCase() === 'US';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Circular-economy laws in force in ${placeWithArticle(name)}`,
    numberOfItems: f.inForce.length,
    itemListElement: f.inForce.slice(0, 100).map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}${billHref(b)}`,
      name: titleOf(b),
    })),
  };
  return (
    <section aria-labelledby="jx-index" className="page space-y-4 pb-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h2 id="jx-index" className="atlas-heading text-2xl text-ink">{name} at a glance</h2>
      <p className="max-w-[72ch] text-body text-ink-muted">
        Atlas Circular tracks {formatCount(total)} circular-economy {total === 1 ? 'law or bill' : 'laws and bills'} in {placeWithArticle(name)}:{' '}
        {f.pending.length > 0
          ? `${formatCount(f.inForce.length)} in force and ${formatCount(f.pending.length)} pending.`
          : `all ${formatCount(f.inForce.length)} in force.`}
        {f.inForce.length > 0 && (
          <>
            {' '}{formatCount(f.producer)} of the laws in force set up producer responsibility (EPR or a deposit).
            {f.products.length > 0 && <> They cover {list(f.products.slice(0, 5).map(p => p.label))}.</>}
          </>
        )}
      </p>
      {f.requirements.length > 0 && (
        <p className="max-w-[72ch] text-sm text-ink-muted">
          Main requirement of each law in force:{' '}
          {f.requirements.slice(0, 6).map(r => `${formatInstrumentType(r.key)} ${formatCount(r.n)}`).join(' · ')}.
        </p>
      )}
      {f.inForce.length > 0 && (
        <details className="rounded-lg border border-rule bg-raised px-4 py-3">
          <summary className="cursor-pointer text-sm font-semibold text-ink">
            All {formatCount(f.inForce.length)} {f.inForce.length === 1 ? 'law' : 'laws'} in force in {placeWithArticle(name)}
          </summary>
          <ul className="mt-2 divide-y divide-rule text-sm">
            {f.inForce.map(b => <LawItem key={b.id} b={b} us={us} />)}
          </ul>
        </details>
      )}
      {f.pending.length > 0 && (
        <details className="rounded-lg border border-rule bg-raised px-4 py-3">
          <summary className="cursor-pointer text-sm font-semibold text-ink">
            {f.pending.length > PENDING_SHOWN ? `The ${PENDING_SHOWN} most recent` : `All ${formatCount(f.pending.length)}`}{' '}
            pending {f.pending.length === 1 ? 'bill' : 'bills'} in {placeWithArticle(name)}
          </summary>
          <ul className="mt-2 divide-y divide-rule text-sm">
            {f.pending.slice(0, PENDING_SHOWN).map(b => <LawItem key={b.id} b={b} us={us} />)}
          </ul>
        </details>
      )}
    </section>
  );
}

/** The meta description for a jurisdiction page, from the same facts. */
export async function jurisdictionDescription(region: string, code: string, name: string): Promise<string> {
  const f = await jurisdictionFacts(region, code);
  if (f.inForce.length + f.pending.length === 0) {
    return `Circular-economy and EPR laws in ${placeWithArticle(name)}: none tracked yet. Atlas Circular covers producer responsibility, deadlines and fees by region.`;
  }
  const products = f.products.slice(0, 4).map(p => p.label);
  const counts = [
    `${formatCount(f.inForce.length)} circular-economy ${f.inForce.length === 1 ? 'law' : 'laws'} in force`,
    f.pending.length ? `${formatCount(f.pending.length)} pending ${f.pending.length === 1 ? 'bill' : 'bills'}` : null,
  ].filter(Boolean).join(' and ');
  return `${name}: ${counts}`
    + (products.length ? `, covering ${list(products)}` : '')
    + (f.inForce.length ? `. ${formatCount(f.producer)} set up producer responsibility (EPR or a deposit)` : '')
    + '. Each law links to its source.';
}

import type { Metadata } from 'next';
import { OG_IMAGE } from '@/lib/og';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { fetchBillOutcomeIndex } from '@/lib/api';
import { loadBuildBill, loadBuildBillText } from '@/lib/buildBillData';
import { loadBuildCorpus } from '@/lib/buildCorpus';
import type { BillDetail, BillFullText, BillOutcome, BillSummary } from '@/lib/types';
import {
  billSlug,
  billHref,
  fixEncoding,
  formatInstrumentType,
  resolveSourceLink,
} from '@/lib/utils';
import { placeName } from '@/lib/billCopy';
import { outcomeMetricText } from '@/lib/outcomeMetric';
import { BillImpact } from '@/components/bills/BillImpact';
import { billStage, splitSummary } from '@/lib/billCopy';
import { ShareBillButton } from '@/components/bills/ShareBillButton';
import { WatchStar } from '@/components/watchlist/WatchStar';
import { FactsBlock } from '@/components/law/FactsBlock';
import { LawDetails } from '@/components/law/LawDetails';
import { LawHeader, lawDisplayTitle, lawNumber } from '@/components/law/LawHeader';
import { lawStatus, todayIso } from '@/lib/lawStatus';

const SITE_URL = 'https://www.atlascircular.com';

// Only pre-rendered bill paths exist (this is a static export). A URL with the wrong slug simply 404s;
// internal links and the sitemap always use the canonical slug, and the canonical tag dedupes anyway.
export const dynamicParams = false;

/** One bill's detail, deduped so generateMetadata and the page body don't double-read it at build.
 *  Read from the build's baked data, else live with retries. null only for a real API 404; any other
 *  failure throws and fails the build, so a blip can't publish the page as "not found". */
const getBill = cache(async (id: number): Promise<BillDetail | null> => loadBuildBill(id));

/** The full ce_relevant corpus, read once for generateStaticParams — from the build's baked snapshot
 *  when it exists, else live. See lib/buildCorpus. */
const getAllBills = cache(async (): Promise<BillSummary[]> => {
  return loadBuildCorpus();
});

/** One bill's ingested full statute text — server-rendered into the page (the reason to visit the
 *  page vs. the quick-look modal, and unique content for search). null when not yet ingested. */
const getBillText = cache(async (id: number): Promise<BillFullText | null> => loadBuildBillText(id));

/**
 * Every documented outcome, indexed by bill id — fetched ONCE for the whole static build, like the
 * pathway index above and for the same reason (2,450 per-page requests otherwise). Feeds the
 * "What this law has produced" block. A failure degrades to no impact block, never a failed build.
 * Module-level for the same reason as the pathway index: React cache() lasts one render.
 */
let outcomeIndex: Promise<Record<string, BillOutcome[]>> | null = null;
const getOutcomeIndex = (): Promise<Record<string, BillOutcome[]>> =>
  (outcomeIndex ??= fetchBillOutcomeIndex().catch(() => ({} as Record<string, BillOutcome[]>)));

export async function generateStaticParams(): Promise<{ id: string; slug: string }[]> {
  const bills = await getAllBills();
  return bills.map(b => ({ id: String(b.id), slug: billSlug(b) }));
}

/**
 * Human-readable jurisdiction ("California", "Italy", "United States (federal)"). Reuses the shared
 * jurisdiction registry so foreign codes resolve to country names and US "DE" (Delaware) never
 * collides with Germany. Federal gets the "(federal)" qualifier for clarity in the page title.
 */
function jurisdictionLabel(bill: { region: string; state: string }): string {
  return placeName(bill.region, bill.state);
}

/** Collapse whitespace and clip to a meta-description-friendly length on a word boundary. */
function clip(text: string | null | undefined, max = 160): string {
  if (!text) return '';
  const s = fixEncoding(text).replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  return s.slice(0, s.lastIndexOf(' ', max - 1)).trimEnd() + '…';
}

export async function generateMetadata({
  params,
}: {
  params: { id: string; slug: string };
}): Promise<Metadata> {
  const bill = await getBill(Number(params.id));
  if (!bill) return { title: 'Bill not found — Atlas Circular' };

  const jur = jurisdictionLabel(bill);
  const facts = bill.facts ?? null;
  const shown = lawDisplayTitle(bill, facts);
  const number = lawNumber(bill, facts);
  // Spec §9: "[Plain title] ([law number]) | Atlas Circular"; the place is in the plain title when the
  // facts wrote it, and is added when only the official title is available.
  const title = `${facts?.plain_title ? shown : `${shown} — ${jur}`}${number ? ` (${number})` : ''} | Atlas Circular`;
  // Meta description: the status, then what the law does. Unique to each page.
  const status = lawStatus(bill, facts, todayIso());
  const what = facts?.what_it_does || clip(bill.ai_summary || bill.description, 200)
    || `${fixEncoding(bill.title) || 'This law'}, tracked in ${jur} on Atlas Circular.`;
  const summary = clip(`${status.label}${status.sentence ? `. ${status.sentence}` : '.'} ${what}`);
  // A documented figure LEADS the description, so the preview card a shared link expands into says
  // the result rather than restating the bill title next to it.
  const figure = (await getOutcomeIndex())[params.id]
    ?.map(o => {
      const m = outcomeMetricText(o);
      return m ? `${m}${o.metric_label ? ` ${o.metric_label}` : ''}` : null;
    })
    .find(Boolean);
  const description = figure ? clip(`${figure} — ${summary}`) : summary;
  const canonical = billHref(bill);
  const cleanTitle = shown;
  const num = number ? `${number} · ` : '';

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'article',
      url: canonical,
      siteName: 'Atlas Circular',
      title: `${num}${cleanTitle} · ${jur}`,
      description,
      // A page that sets its own openGraph does NOT inherit the root layout's image, so a bill share
      // would be imageless — fall back to the branded site card. (A per-bill generated card is a
      // future enhancement.) metadataBase in layout.tsx resolves this to an absolute URL.
      images: [OG_IMAGE],
    },
    twitter: { card: 'summary_large_image', title: `${num}${cleanTitle}`, description, images: [OG_IMAGE.url] },
  };
}

/** schema.org Legislation record matching the visible page. Unknown properties are left out (spec §9). */
function billJsonLd(bill: BillDetail) {
  const canonical = `${SITE_URL}${billHref(bill)}`;
  const facts = bill.facts ?? null;
  const instruments = (bill.instrument_types?.length ? bill.instrument_types : bill.instrument_type ? [bill.instrument_type] : [])
    .map(formatInstrumentType);
  const alternates = [facts?.plain_title, bill.short_title ? fixEncoding(bill.short_title) : null, ...(facts?.common_names ?? [])]
    .filter((x, i, a): x is string => Boolean(x) && a.indexOf(x) === i);
  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Legislation',
    name: fixEncoding(bill.title) || 'Untitled bill',
    url: canonical,
    inLanguage: 'en',
    legislationJurisdiction: jurisdictionLabel(bill),
  };
  if (alternates.length) jsonLd.alternateName = alternates.length === 1 ? alternates[0] : alternates;
  if (bill.source_url) { jsonLd.isBasedOn = bill.source_url; jsonLd.sameAs = bill.source_url; }
  const number = lawNumber(bill, facts);
  if (number) jsonLd.legislationIdentifier = number;
  if (instruments.length) jsonLd.legislationType = instruments.join(', ');
  const status = lawStatus(bill, facts, todayIso());
  const force = status.key === 'in_force' ? 'InForce'
    : status.key === 'partly_in_force' ? 'PartiallyInForce'
    : ['enacted_pending', 'repealed', 'failed', 'proposed'].includes(status.key) ? 'NotInForce' : null;
  if (force) jsonLd.legislationLegalForce = force;
  const adopted = facts?.dates.find(d => d.type === 'adopted' && d.date)?.date;
  const legDate = adopted || bill.status_date || bill.last_action_date;
  if (legDate) jsonLd.legislationDate = legDate;
  if (bill.updated_at) jsonLd.dateModified = bill.updated_at.slice(0, 10);
  const desc = facts?.what_it_does || clip(bill.ai_summary || bill.description, 300);
  if (desc) jsonLd.description = desc;
  return jsonLd;
}

const LEGAL_FORM_LABELS: Record<string, string> = {
  statute: 'Statute', regulation: 'Regulation', ordinance: 'City ordinance', directive: 'EU directive',
  decision: 'EU decision', court_order: 'Court order',
};

const LANGUAGE_BY_REGION: Record<string, string> = { US: 'en', UK: 'en', EU: 'en', IE: 'en', AU: 'en', CA: 'en', NZ: 'en' };

/** The full text's language, named in English ("Swedish"), when we know it. */
function textLanguage(bill: BillDetail): string | null {
  const code = bill.title_native_lang || LANGUAGE_BY_REGION[bill.region];
  if (!code) return null;
  try {
    return new Intl.DisplayNames(['en'], { type: 'language' }).of(code) ?? null;
  } catch {
    return null;
  }
}

export default async function BillPage({ params }: { params: { id: string; slug: string } }) {
  const bill = await getBill(Number(params.id));
  if (!bill) notFound();

  const buildDate = todayIso();
  const jur = jurisdictionLabel(bill);
  const facts = bill.facts ?? null;
  const number = lawNumber(bill, facts);
  const instruments = (bill.instrument_types?.length ? bill.instrument_types : bill.instrument_type ? [bill.instrument_type] : [])
    .map(formatInstrumentType);
  const link = resolveSourceLink(bill);
  const proposed = billStage(bill.status) !== 'law';
  const { reasoning } = splitSummary(fixEncoding(bill.ai_summary));
  const fullText = await getBillText(bill.id);
  const outcomes = (await getOutcomeIndex())[String(bill.id)] ?? [];
  const language = textLanguage(bill);
  // Explore filtered to this bill's region (and US state), the same link a region profile uses.
  const exploreRegionHref = bill.region === 'US' && bill.state && bill.state !== 'US'
    ? `/explore/?regions=US&state=${encodeURIComponent(bill.state)}`
    : `/explore/?regions=${encodeURIComponent(bill.region || 'US')}`;

  return (
    <main className="page measure py-8">
      {/* JSON-LD so a crawler reads the page AS the legislation it describes */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(billJsonLd(bill)) }}
      />

      <article className="space-y-8">
        <div className="space-y-4">
          {/* Region › Law number, with Share and Save on the same line */}
          <div className="flex items-center justify-between gap-4">
            <nav aria-label="Breadcrumb" className="law-small text-ink-muted min-w-0">
              <ol className="flex flex-wrap items-center gap-x-1.5">
                <li><Link href={exploreRegionHref} className="text-action hover:underline">{jur}</Link></li>
                {number && (
                  <>
                    <li aria-hidden>›</li>
                    <li aria-current="page" className="law-number text-ink-muted">{number}</li>
                  </>
                )}
              </ol>
            </nav>
            <div className="flex items-center gap-3 shrink-0">
              <ShareBillButton bill={bill} />
              <WatchStar billId={bill.id} className="text-lg" />
            </div>
          </div>

          <LawHeader bill={bill} facts={facts} buildDate={buildDate} />
        </div>

        {/* The facts block: the same component the Explore preview shows. In the static HTML. */}
        <FactsBlock bill={bill} facts={facts} today={buildDate} />

        {/* EU acts: the member-state laws that transpose them can run to dozens, so they stay folded. */}
        {(bill.transposed_by?.length ?? 0) > 0 && (
          <details className="law-small text-ink-muted -mt-4">
            <summary className="cursor-pointer text-action hover:underline">
              Transposed by {bill.transposed_by!.length} national law{bill.transposed_by!.length === 1 ? '' : 's'} in Atlas
            </summary>
            <ul className="mt-2 space-y-1">
              {bill.transposed_by!.map(t => (
                <li key={t.bill_id}>
                  {jurisdictionLabel({ region: t.region, state: t.region })}:{' '}
                  <a href={billHref({ id: t.bill_id, bill_number: t.bill_number, title: t.title })} className="text-action hover:underline">{t.title ?? t.bill_number}</a>
                </li>
              ))}
            </ul>
          </details>
        )}

        <LawDetails facts={facts} proposed={proposed} />

        {/* What the law has been documented to DO. Renders nothing for laws with no researched outcome. */}
        <BillImpact outcomes={outcomes} />

        {/* Full text, folded by default; keeps the source's paragraph breaks and names its language. The
            anchor sits inside the fold, so a link to #full-text opens it. */}
        <details className="group border-t border-rule pt-6">
          <summary className="cursor-pointer list-none">
            <h2 className="law-heading text-ink inline">Full text</h2>
            {language && <span className="law-small text-ink-muted"> ({language})</span>}
            <span className="law-small text-action ml-2 group-open:hidden">Show</span>
            <span className="law-small text-action ml-2 hidden group-open:inline">Hide</span>
          </summary>
          <div id="full-text" className="scroll-mt-24 mt-3">
            {fullText?.text ? (
              <>
                <div lang={bill.title_native_lang || undefined} className="whitespace-pre-wrap break-words law-body text-ink max-w-prose">
                  {fullText.text}
                </div>
                <p className="law-small text-ink-muted mt-3">
                  Full text as ingested{fullText.source ? ` via ${fullText.source}` : ''}. Check it against the official source.
                </p>
              </>
            ) : fullText?.withheld_by ? (
              <p className="law-body text-ink-muted">
                {fullText.withheld_by}&apos;s terms don&apos;t allow the text to be republished here.
                {link ? ' Read it at the official source.' : ''}
              </p>
            ) : (
              <p className="law-body text-ink-muted">
                Full text not yet in Atlas.{link ? ' Read it at the official source.' : ''}
              </p>
            )}
          </div>
        </details>

        {/* How Atlas classified the law, folded. */}
        <details className="border-t border-rule pt-6">
          <summary className="cursor-pointer list-none">
            <h2 className="law-heading text-ink inline">Classification details</h2>
          </summary>
          <dl className="law-body mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-[minmax(8rem,11rem)_1fr]">
            {instruments.length > 0 && (<><dt className="text-ink-muted">Type</dt><dd className="text-ink">{instruments.join(', ')}</dd></>)}
            {bill.legal_form && (<><dt className="text-ink-muted">Form</dt><dd className="text-ink">{bill.legal_form === 'policy' ? 'Policy, not law' : LEGAL_FORM_LABELS[bill.legal_form] ?? bill.legal_form}</dd></>)}
            {bill.eu_procedure && (<><dt className="text-ink-muted">EU procedure</dt><dd className="text-ink">{bill.eu_procedure}</dd></>)}
            <dt className="text-ink-muted">Source stage</dt><dd className="text-ink">{(bill.status ?? 'unknown').replace(/_/g, ' ')}</dd>
            {reasoning && (<><dt className="text-ink-muted">Why it is in Atlas</dt><dd className="text-ink max-w-prose">{reasoning}</dd></>)}
          </dl>
        </details>
      </article>

      <p className="mt-10 law-small">
        <Link href={exploreRegionHref} className="text-action hover:underline">
          See all {jur} laws and bills →
        </Link>
      </p>
    </main>
  );
}

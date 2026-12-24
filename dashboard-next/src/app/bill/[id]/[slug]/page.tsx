import type { Metadata } from 'next';
import { OG_IMAGE } from '@/lib/og';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { fetchBillOutcomeIndex, fetchCompliancePathways } from '@/lib/api';
import { loadBuildBill, loadBuildBillText } from '@/lib/buildBillData';
import { loadBuildCorpus } from '@/lib/buildCorpus';
import type { BillDetail, BillFullText, BillOutcome, BillSummary, CompliancePathway } from '@/lib/types';
import {
  billSlug,
  billHref,
  fixEncoding,
  formatInstrumentType,
  resolveSourceLink,
} from '@/lib/utils';
import { placeName } from '@/lib/billCopy';
import { outcomeMetricText } from '@/lib/outcomeMetric';
import { BillComplianceLayers } from '@/components/bills/BillComplianceLayers';
import { BillImpact } from '@/components/bills/BillImpact';
import { billStage, splitSummary, stageNote } from '@/lib/billCopy';
import { NextSteps } from '@/components/compliance/NextSteps';
import { ShareBillButton } from '@/components/bills/ShareBillButton';
import { LiveLastAction, LiveStatusBadge } from '@/components/bills/LiveBillStatus';
import { WatchStar } from '@/components/watchlist/WatchStar';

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
 * Every compliance pathway, indexed by bill id — fetched ONCE per build worker, not per page. Feeds the
 * page's "What you must do" block. A failure degrades to no step block, never a failed build.
 *
 * A module-level promise, not React cache(): cache() lasts one render, so during static generation it
 * re-fetched the whole 1.7 MB pathway list for every page — ~2 s x 4,222 pages, which ran the
 * 2026-12-17 deploy past its 45-minute build timeout.
 */
let pathwayIndex: Promise<Map<number, CompliancePathway>> | null = null;
const getPathwayIndex = (): Promise<Map<number, CompliancePathway>> =>
  (pathwayIndex ??= fetchCompliancePathways({ region: 'all' })
    .then(rows => new Map(rows.map(p => [p.bill_id, p] as [number, CompliancePathway])))
    .catch(() => new Map<number, CompliancePathway>()));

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
  const num = bill.bill_number ? `${bill.bill_number} · ` : '';
  const cleanTitle = fixEncoding(bill.title) || 'Untitled bill';
  // Lead with the common name when there is one: it's what people search for.
  const shown = bill.short_title ? fixEncoding(bill.short_title) : cleanTitle;
  const title = `${num}${shown} — ${jur} | Atlas Circular`;
  const summary =
    clip(bill.ai_summary || bill.description) ||
    `${cleanTitle} — circular-economy legislation tracked in ${jur} on Atlas Circular.`;
  // A documented figure LEADS the description, so the preview card a shared link expands into says
  // the result rather than restating the bill title next to it. This is the same figure the share
  // came from; putting it in the card is what lets the message body be nothing but the link.
  const figure = (await getOutcomeIndex())[params.id]
    ?.map(o => {
      const m = outcomeMetricText(o);
      return m ? `${m}${o.metric_label ? ` ${o.metric_label}` : ''}` : null;
    })
    .find(Boolean);
  const description = figure ? clip(`${figure} — ${summary}`) : summary;
  const canonical = billHref(bill);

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

/** schema.org Legislation record so search engines can treat the page as the legislation it describes. */
function billJsonLd(bill: BillDetail) {
  const canonical = `${SITE_URL}${billHref(bill)}`;
  const instruments = (bill.instrument_types?.length ? bill.instrument_types : bill.instrument_type ? [bill.instrument_type] : [])
    .map(formatInstrumentType);
  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Legislation',
    name: fixEncoding(bill.title) || 'Untitled bill',
    alternateName: bill.short_title ? fixEncoding(bill.short_title) : undefined,
    url: canonical,
    inLanguage: 'en',
    legislationJurisdiction: jurisdictionLabel(bill),
    isBasedOn: bill.source_url || undefined,
    sameAs: bill.source_url || undefined,
  };
  if (bill.bill_number) jsonLd.legislationIdentifier = bill.bill_number;
  if (instruments.length) jsonLd.legislationType = instruments.join(', ');
  if (bill.status) jsonLd.legislationLegalForce = bill.status.toLowerCase() === 'enacted' ? 'InForce' : 'NotInForce';
  const legDate = bill.last_action_date || bill.status_date;
  if (legDate) jsonLd.legislationDate = legDate;
  if (bill.updated_at) jsonLd.dateModified = bill.updated_at.slice(0, 10);
  const desc = clip(bill.ai_summary || bill.description, 300);
  if (desc) jsonLd.description = desc;
  return jsonLd;
}

const LEGAL_FORM_LABELS: Record<string, string> = {
  statute: 'Statute', regulation: 'Regulation', ordinance: 'City ordinance', directive: 'EU directive',
  decision: 'EU decision', court_order: 'Court order',
};

export default async function BillPage({ params }: { params: { id: string; slug: string } }) {
  const bill = await getBill(Number(params.id));
  if (!bill) notFound();

  const jur = jurisdictionLabel(bill);
  const cleanTitle = fixEncoding(bill.title) || 'Untitled bill';
  const nativeTitle = bill.title_native && bill.title_native !== bill.title ? fixEncoding(bill.title_native) : null;
  const instruments = (bill.instrument_types?.length ? bill.instrument_types : bill.instrument_type ? [bill.instrument_type] : [])
    .map(formatInstrumentType);
  const link = resolveSourceLink(bill);
  const isLaw = billStage(bill.status) === 'law';
  const note = stageNote(bill.status);
  const { summary, reasoning } = splitSummary(fixEncoding(bill.ai_summary));
  const fullText = await getBillText(bill.id);
  const pathway = (await getPathwayIndex()).get(bill.id) ?? null;
  const outcomes = (await getOutcomeIndex())[String(bill.id)] ?? [];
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

      {/* Breadcrumb / back into the app */}
      <nav className="mb-6 text-sm text-ink-subtle" aria-label="Breadcrumb">
        <Link href="/explore/" className="text-action hover:underline">
          Explore
        </Link>
        <span className="mx-1.5">/</span>
        <Link href={exploreRegionHref} className="text-action hover:underline">{jur}</Link>
      </nav>

      <article className="bg-raised border border-rule rounded-lg p-5 sm:p-6 space-y-4">
        {/* ── Identity ── */}
        <header>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <span className="text-ink font-semibold text-sm">{jur}</span>
              {bill.bill_number && (
                <span className="text-ink-subtle font-mono text-sm">{bill.bill_number}</span>
              )}
              <LiveStatusBadge billId={bill.id} status={bill.status} lastAction={bill.last_action_date || bill.status_date} />
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <ShareBillButton bill={bill} />
              <WatchStar billId={bill.id} className="text-lg" />
            </div>
          </div>
          <h1 lang="en" className="font-serif text-ink text-xl sm:text-2xl font-medium leading-snug">
            {bill.short_title ? fixEncoding(bill.short_title) : cleanTitle}
          </h1>
          {/* The common name heads the page; the official title follows it. */}
          {bill.short_title && (
            <p lang="en" className="mt-1 text-ink-muted text-base leading-snug">{cleanTitle}</p>
          )}
          {/* Original-language title alongside the English one, with the correct lang/dir so screen
              readers and search engines treat it as the native title it is. Hidden until populated. */}
          {nativeTitle && (
            <p
              lang={bill.title_native_lang || undefined}
              dir="auto"
              className="mt-1 text-ink-muted text-base leading-snug"
            >
              {nativeTitle}
            </p>
          )}
        </header>

        {/* Metadata row */}
        <dl className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-ink-subtle border-t border-rule pt-3">
          <div>
            <dt className="inline">Type: </dt>
            <dd className="inline text-ink-muted">{instruments.join(' · ') || '—'}</dd>
          </div>
          <div>
            <dt className="inline">Last action: </dt>
            <dd className="inline text-ink-muted"><LiveLastAction billId={bill.id} status={bill.status} lastAction={bill.last_action_date || bill.status_date} /></dd>
          </div>
          {/* EU: the Commission proposal this act adopted (the proposal row itself is hidden once linked). */}
          {bill.proposed_as?.map(p => (
            <div key={p.celex_id ?? p.bill_number}>
              <dt className="inline">Proposed by the Commission: </dt>
              <dd className="inline text-ink-muted">
                {p.source_url
                  ? <a href={p.source_url} className="text-action hover:underline" rel="noopener noreferrer">{p.bill_number}</a>
                  : p.bill_number}
                {p.status_date && `, ${new Date(`${p.status_date}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`}
              </dd>
            </div>
          ))}
          {bill.eu_procedure && (
            <div>
              <dt className="inline">EU procedure: </dt>
              <dd className="inline text-ink-muted">{bill.eu_procedure}</dd>
            </div>
          )}
          {bill.legal_form && (
            <div>
              <dt className="inline">Form: </dt>
              <dd className="inline text-ink-muted">
                {bill.legal_form === 'policy' ? 'Policy, not law' : LEGAL_FORM_LABELS[bill.legal_form] ?? bill.legal_form}
              </dd>
            </div>
          )}
        </dl>

        {/* EU transposition, from EUR-Lex's national implementing measures: which EU act(s) this national
            law implements, or which member-state laws implement this EU act. */}
        {(bill.transposes?.length ?? 0) > 0 && (
          <p className="text-sm text-ink-muted">
            Implements EU law:{' '}
            {bill.transposes!.map((t, i) => (
              <span key={t.bill_id}>{i > 0 && ', '}
                <a href={billHref({ id: t.bill_id, bill_number: t.bill_number, title: t.title })} className="text-action hover:underline">{t.bill_number ?? t.celex}</a>
              </span>
            ))}
          </p>
        )}
        {(bill.transposed_by?.length ?? 0) > 0 && (
          <details className="text-sm text-ink-muted">
            <summary className="cursor-pointer">
              Transposed by {bill.transposed_by!.length} national law{bill.transposed_by!.length === 1 ? '' : 's'} we hold
            </summary>
            <ul className="mt-1 space-y-0.5">
              {bill.transposed_by!.map(t => (
                <li key={t.bill_id}>
                  <span className="font-mono text-xs text-ink-subtle">{t.region}</span>{' '}
                  <a href={billHref({ id: t.bill_id, bill_number: t.bill_number, title: t.title })} className="text-action hover:underline">{t.title ?? t.bill_number}</a>
                </li>
              ))}
            </ul>
          </details>
        )}

        {/* Material category pills */}
        {bill.material_categories && bill.material_categories.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {bill.material_categories.map(cat => (
              <span key={cat} className="bg-bg border border-rule rounded px-2 py-0.5 text-xs text-ink">
                {cat.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
              </span>
            ))}
          </div>
        )}

        {/* What the law has been documented to DO, above what it requires — see BillImpact. Renders
            nothing for the (many) bills with no researched outcome yet. */}
        <BillImpact outcomes={outcomes} />

        {/* The action layer — what a producer actually does under this law. Server-rendered from the
            public pathway endpoint, so it's in the HTML for crawlers too. See NextSteps. */}
        {isLaw ? (
          <NextSteps pathway={pathway} details={bill.compliance_details} showDetails={false} />
        ) : (
          note && <p className="rounded-lg border border-rule bg-bg px-3 py-2 text-sm text-ink-muted">{note}</p>
        )}

        {/* Summary, with the classification call one layer down. */}
        {summary && (
          <p className="bg-bg rounded p-3 text-body text-ink-muted leading-relaxed">{summary}</p>
        )}
        {reasoning && (
          <details className="text-xs text-ink-subtle">
            <summary className="cursor-pointer">Classification details</summary>
            <p className="mt-1.5 pl-3 border-l-2 border-rule text-ink-muted leading-relaxed">{reasoning}</p>
          </details>
        )}

        {/* Compliance content — shared with the in-app detail panel. The full extraction, for everyone:
            this page is built anonymously and GET /bills/{id} is deliberately not entitlement-gated.
            See the breadth-not-depth note in app/api/bills.py. */}
        <BillComplianceLayers cd={bill.compliance_details} status={bill.status} />

        {/* The record is complete; what Pro adds is the cross-bill view, so the CTA points at that
            rather than implying something is withheld here. */}
        {(bill.compliance_details?.deadlines?.length ?? 0) > 0 && (
          <p className="border-t border-rule pt-3 text-xs text-ink-subtle leading-relaxed">
            Deadlines across all regions:{' '}
            <Link href="/compliance" className="text-action hover:underline">
              Deadlines →
            </Link>
          </p>
        )}

        {/* Source link */}
        {link && (
          <div className="border-t border-rule pt-3 space-y-1">
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-action text-sm hover:underline"
            >
              {link.label}
            </a>
            {link.note && <p className="text-xs text-ink-subtle">{link.note}</p>}
          </div>
        )}

        {/* ── Full bill text ── the deep view's reason to exist (and unique, indexable content).
            Server-rendered so it's in the HTML for search engines; the `#full-text` anchor is what the
            modal's "Read full bill text" link jumps to (scroll-mt clears the sticky masthead). */}
        <section id="full-text" className="border-t border-rule pt-4 scroll-mt-24">
          <h2 className="text-ink font-serif text-lg mb-2">Full bill text</h2>
          {fullText?.text ? (
            <>
              <div className="max-h-[70vh] overflow-y-auto rounded-lg border border-rule bg-bg p-4">
                <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-ink-muted">
                  {fullText.text}
                </pre>
              </div>
              <p className="text-xs text-ink-subtle mt-1">
                Full text as ingested{fullText.source ? ` · via ${fullText.source}` : ''}. Verify against the official source above.
              </p>
            </>
          ) : fullText?.withheld_by ? (
            <p className="text-sm text-ink-subtle">
              {fullText.withheld_by}&apos;s terms don&apos;t allow the text to be republished
              here.{link ? ' Read it at the official source above.' : ''} Our summary and data for this
              law are on this page.
            </p>
          ) : (
            <p className="text-sm text-ink-subtle">
              Full text not yet in Atlas.{link ? ' Read it at the official source above.' : ''}
            </p>
          )}
        </section>
      </article>

      <p className="mt-6 text-sm text-ink-subtle">
        <Link href={exploreRegionHref} className="text-action hover:underline">
          See all {jur} laws and bills →
        </Link>
      </p>
    </main>
  );
}

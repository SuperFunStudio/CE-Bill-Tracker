import { isArchivedPath } from '@/lib/doors';
import type { MetadataRoute } from 'next';
import { loadBuildCorpus } from '@/lib/buildCorpus';
import { billHref } from '@/lib/utils';
import { allJurisdictionParams } from '@/lib/jurisdictions';

const SITE_URL = 'https://www.atlascircular.com';

// Public, indexable marketing/product pages. Gated or utility routes (/account, /library, /admin,
// /embed, /beta, redirects) are deliberately omitted — see robots.ts, which disallows them.
const STATIC_PATHS = [
  '/',
  '/about/',
  '/work-with-us/',
  '/producer-check/',
  '/deep-dives/', // the dives themselves sit behind a password screen and are noindex
  '/faq/',
  '/methodology/',
  '/compliance/',
  '/insights/',
  '/circular-economy/',
  '/federal/',
  '/states/',
  '/jurisdictions/',
  '/developers/',
  '/evaluate/',
  '/studio/',
  '/label/',
  '/ask/',
  '/terms/',
  '/data-license/',
  '/privacy/',
];

/**
 * The date the bill pages' rendered CONTENT last materially changed. Bump it by hand whenever we change
 * what these pages actually say — not for styling, and not on every deploy.
 *
 * 2026-08-06: the full compliance record (deadlines, fees, enforcement, dimensions) and the "What you
 * must do" step block started rendering on every bill page.
 *
 * Why this exists: `lastmod` used to be the bill's own status_date — a LEGISLATIVE date. A bill last
 * acted on in 2022 kept lastmod=2022 however much the page's content changed, so a crawler diffing
 * lastmod had no reason to recrawl and a sitemap resubmit signalled nothing. Taking the later of the
 * two makes lastmod mean "when this PAGE last changed", which is what the sitemap spec asks of it.
 */
const CONTENT_REVISION = '2026-08-08';

/** Later of the bill's own date and the page-content revision, as YYYY-MM-DD. Bills with no date at
 *  all (82 of them) now get a lastmod too, where they previously emitted none. */
function pageLastModified(billDate: string | null | undefined): string {
  const d = (billDate ?? '').slice(0, 10);
  return d > CONTENT_REVISION ? d : CONTENT_REVISION;
}

/**
 * The sitemap is the PRIMARY discovery channel for the ~2,450 bill pages — every ce_relevant bill gets
 * its canonical /bill/[id]/[slug]/ URL here so search engines can crawl the long tail directly, not
 * only via in-app links. Generated at build time (static export), so it hits the prod API once.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // Doors layout: archived pages are admin-only, so they leave the sitemap too.
  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.filter(path => !isArchivedPath(path)).map(path => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: path === '/' ? 1 : 0.7,
  }));

  let billEntries: MetadataRoute.Sitemap = [];
  // Jurisdiction pages that have laws to describe (their static "at a glance" section; founder,
  // 2026-12-12). Same matching as the page itself (lib/jurisdictionIndex).
  let jurisdictionEntries: MetadataRoute.Sitemap = [];
  try {
    const bills = await loadBuildCorpus();
    const has = new Set<string>();
    for (const b of bills) {
      if (b.region === 'US') has.add(`us/${(b.state ?? '').toLowerCase()}`);
      else if (b.region === 'EU') has.add('eu/eu');
      else has.add(`${b.region.toLowerCase()}/${b.region.toLowerCase()}`);
    }
    jurisdictionEntries = allJurisdictionParams()
      .filter(p => has.has(`${p.region}/${p.code}`))
      .map(p => ({
        url: `${SITE_URL}/jurisdictions/${p.region}/${p.code}/`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.7,
      }));
    billEntries = bills.map(b => ({
      url: `${SITE_URL}${billHref(b)}`,
      lastModified: pageLastModified(b.status_date || b.last_action_date),
      changeFrequency: 'monthly',
      priority: 0.6,
    }));
  } catch {
    // If the API is unreachable at build time, still emit a valid sitemap of the static pages rather
    // than failing the whole build.
    billEntries = [];
  }

  return [...staticEntries, ...jurisdictionEntries, ...billEntries];
}

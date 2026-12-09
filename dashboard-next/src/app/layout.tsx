import type { Metadata, Viewport } from 'next';
import { OG_IMAGE } from '@/lib/og';
import { Roboto_Serif, Roboto_Flex, Source_Code_Pro } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { Providers } from '@/components/layout/Providers';
import { AppShell } from '@/components/layout/AppShell';
import { RouteAnalytics } from '@/components/layout/RouteAnalytics';
import { AnalyticsSignals } from '@/components/layout/AnalyticsSignals';
import { SITE_NAME, SITE_TAGLINE } from '@/lib/brand';
import { SITE_COUNTS } from '@/lib/siteCounts';
import { formatCount } from '@/lib/format';

// Atlas Circular type (DESIGN.md §4): Roboto Serif for headings and hero figures, Roboto Flex for
// everything you read or click, Source Code Pro for IDs, counts and eyebrow labels. Both Robotos are
// variable with an optical-size axis, so big headings get the display cut and small text the sturdy
// one. The logo is Roboto Serif outlines with a custom crossbar-less A (scripts/brand/build_logo.py),
// never live text. tokens.css points --atlas-font-* at these variables; emails use the Georgia /
// system-sans fallbacks instead.
const serif = Roboto_Serif({ subsets: ['latin'], axes: ['opsz'], variable: '--font-roboto-serif', display: 'swap' });
const sans = Roboto_Flex({ subsets: ['latin'], axes: ['opsz'], variable: '--font-roboto-flex', display: 'swap' });
const mono = Source_Code_Pro({ subsets: ['latin'], variable: '--font-source-code', display: 'swap' });

const SITE_URL = 'https://www.atlascircular.com';
const TITLE = 'Atlas Circular — EPR and circular-economy laws by region';
// The brand tagline is metadata + footer copy now (it was set too small to read under the nav
// wordmark), so it leads the description that search and share cards show.
// The counts are baked at build time (lib/siteCounts), so search and AI summaries quote current figures.
const DESCRIPTION =
  `${SITE_TAGLINE}. ${formatCount(SITE_COUNTS.relevant)} laws and bills across ${SITE_COUNTS.regions} regions, ` +
  `${formatCount(SITE_COUNTS.lawsInForce)} in force: deadlines, producer rules and analysis by region.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Atlas Circular',
    title: TITLE,
    description: DESCRIPTION,
    // Share card: dark globe (US + Western Europe lit) + wordmark + coverage legend. Regenerate with
    // scripts/gen-og-globe.mjs then scripts/render-og-preview.mjs. ?v cache-busts social scrapers.
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

// theme-color renders <meta name="theme-color"> so the mobile browser chrome (status bar / URL bar)
// matches the app surface instead of defaulting to white. Starts at the light surface; the pre-paint
// script below and the theme toggle rewrite it to the dark surface when dark mode is active.
// color-scheme tells the UA to render native controls + scrollbars for both themes.
export const viewport: Viewport = {
  themeColor: '#ffffff',
  colorScheme: 'light dark',
};

// Sitewide structured data. Bill pages already emit schema.org `Legislation`; this is the publisher
// and search-action layer that identifies WHO stands behind those records — the thing a search engine
// or an assistant uses to decide whether a legislative claim is attributable. Rendered as a literal
// script tag in the server layout so it's in the HTML for clients that never run JavaScript, which is
// most crawlers and every AI crawler worth reaching.
const ORG_JSONLD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      slogan: SITE_TAGLINE,
      description: DESCRIPTION,
      logo: `${SITE_URL}/og-image.png`,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: DESCRIPTION,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en',
      // Declares that the corpus is searchable, and how — so an assistant can construct a query URL
      // instead of guessing or scraping the homepage.
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${SITE_URL}/?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        {/* Anti-FOUC: set <html data-theme> synchronously, before first paint, so a dark visit never
            flashes the light surface (DESIGN.md §8.2). An explicit choice in localStorage 'atlas-theme'
            wins; otherwise the OS preference applies. The pre-2026-12 key 'theme' is carried over once,
            so visitors who had picked a theme keep it. Mirrors ThemeContext. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage,t=s.getItem('atlas-theme');if(!t){var o=s.getItem('theme');if(o==='dark'||o==='light'){t=o;s.setItem('atlas-theme',o);}s.removeItem('theme');}if(t!=='dark'&&t!=='light'){t=(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';}document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute('content',t==='dark'?'#0F1622':'#FFFFFF');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="bg-bg text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }}
        />
        {/* gtag SHIM — must run during HTML parse, before React hydrates. `window.gtag` only queues
            into dataLayer; the remote gtag/js script below drains that queue when it finishes loading,
            so nothing fired before load is lost.

            This used to be an afterInteractive <Script>, which raced RouteAnalytics: its mount effect
            runs at hydration, and lib/analytics track() silently no-ops when window.gtag is undefined.
            The initial page_view lost that race on most loads — GA recorded 419 session_start users
            against only 104 page_view users, and 74% of sessions had landingPage "(not set)". Defining
            the shim synchronously is what makes the first page_view of a session reliable.

            It also reads the internal-traffic flag (INTERNAL_TRAFFIC_KEY in lib/analytics, set by
            AnalyticsSignals) so our own devices are tagged traffic_type='internal' from the very first
            event of a session — session_start/first_visit fire long before auth resolves. Local dev and
            the dev site share the prod GA property, so their hostnames are always tagged internal too. */}
        <Script id="gtag-shim" strategy="beforeInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());var c={send_page_view:false};try{if(/^(localhost|127\\.0\\.0\\.1|ce-bill-tracker-dev\\.)/.test(location.hostname)||localStorage.getItem('ac_internal_traffic')==='1'){c.traffic_type='internal';gtag('set',{traffic_type:'internal'});}}catch(e){}gtag('config','G-S858LD2MMN',c);`}
        </Script>
        <Providers>
          <AppShell>{children}</AppShell>
          <RouteAnalytics />
          <AnalyticsSignals />
        </Providers>
        {/* send_page_view:false is set in the shim above — RouteAnalytics owns page_view so SPA route
            changes are tracked and the initial load isn't double-counted. */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-S858LD2MMN"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// The production build is a STATIC EXPORT (output: 'export'), which cannot proxy/rewrite. In local
// `next dev` we drop the export and add a same-origin proxy so the browser talks to localhost instead
// of the prod Cloud Run API cross-origin (that API sends no CORS headers for localhost, so direct
// fetches load but are blocked from being read → an empty board). Set NEXT_PUBLIC_API_BASE_URL to
// `http://localhost:<port>/proxy-api` in .env.local to route through it. PROD IS UNAFFECTED.
const isDev = process.env.NODE_ENV === 'development';
const DEV_PROXY_TARGET = 'https://signalscout-api-36712717703.us-central1.run.app';

// Headline counts baked by scripts/build-snapshot.mjs (.build-data/site-counts.json), inlined as
// NEXT_PUBLIC_SITE_COUNTS so the static HTML carries real numbers before JavaScript runs. Read by
// src/lib/siteCounts.ts. Same trust rule as the baked bill pages (src/lib/buildBillData.ts): used only
// if it came from the API this build points at and is under 12 hours old; otherwise "{}" and every
// page keeps its hand-set fallback.
function bakedSiteCounts() {
  try {
    const file = resolve(dirname(fileURLToPath(import.meta.url)), '.build-data', 'site-counts.json');
    const baked = JSON.parse(readFileSync(file, 'utf8'));
    const api = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8000';
    const age = Date.now() - Date.parse(baked.generated_at);
    if (baked.api !== api || !(age >= 0 && age <= 12 * 60 * 60 * 1000)) return '{}';
    return JSON.stringify(baked.counts ?? {});
  } catch {
    return '{}';
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(isDev ? {} : { output: 'export' }),
  env: { NEXT_PUBLIC_SITE_COUNTS: bakedSiteCounts() },
  trailingSlash: true,
  images: { unoptimized: true },
  ...(isDev && {
    async rewrites() {
      return [{ source: '/proxy-api/:path*', destination: `${DEV_PROXY_TARGET}/:path*` }];
    },
  }),
};

export default nextConfig;

// The site's share card (public/og-image.png, rendered by scripts/render-og-preview.mjs). Every page that
// sets its own `openGraph` must include it: in the App Router a page's openGraph object replaces the
// root layout's, so leaving `images` out ships a share card with no picture. Bump ?v when the image
// changes so social scrapers refetch it.
export const OG_IMAGE = {
  url: '/og-image.png?v=4',
  width: 1200,
  height: 630,
  alt: 'Atlas Circular: EPR fees, deadlines and producer rules for your products, in the markets you sell in',
};

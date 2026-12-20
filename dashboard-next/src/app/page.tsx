import type { Metadata } from 'next';
import HomePage from './HomePage';

// "/" — server wrapper so the home page can carry metadata (HomePage itself is a client component).
// The canonical is the point: the quick-look modal writes ?bill=<id> into the address bar, and Google
// found ~50 of those URLs and filed them as "Duplicate without user-selected canonical". Every
// /?bill=, /?q=, /?state= variant now names "/" as the one page to index; the bill itself has its own
// canonical page at /bill/<id>/<slug>/.
export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Page() {
  return <HomePage />;
}

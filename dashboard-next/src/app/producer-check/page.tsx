import type { Metadata } from 'next';
import ProducerCheckPage from './ProducerCheckPage';

// Server wrapper — see the note in methodology/page.tsx.
export const metadata: Metadata = {
  title: 'Producer Check — who owes the packaging EPR obligation? | Atlas Circular',
  description:
    'Franchisor, brand owner, first seller or importer: see who the packaging EPR law points at in ' +
    'each market you sell in, for your business shape, with the statutory citation.',
  alternates: { canonical: '/producer-check/' },
  openGraph: {
    title: 'Producer Check — Atlas Circular',
    description: 'Are you the one the law points at? Four questions, answered from the statute.',
    url: '/producer-check/',
  },
};

export default function Page() {
  return <ProducerCheckPage />;
}

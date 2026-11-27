import type { Metadata } from 'next';
import ProducerCheckPage from './ProducerCheckPage';

// Server wrapper — see the note in methodology/page.tsx.
export const metadata: Metadata = {
  title: 'Producer Check | Atlas Circular',
  description:
    'Brand owner, franchisor, first seller or importer: the obligated producer under packaging EPR ' +
    'law in each region, with citations.',
  alternates: { canonical: '/producer-check/' },
  openGraph: {
    title: 'Producer Check | Atlas Circular',
    description: 'Answer 4 questions to see who owes the packaging EPR obligation in each region, with citations.',
    url: '/producer-check/',
  },
};

export default function Page() {
  return <ProducerCheckPage />;
}

import type { Metadata } from 'next';
import { OG_IMAGE } from '@/lib/og';
import ProducerCheckPage from './ProducerCheckPage';

// Server wrapper — see the note in methodology/page.tsx.
export const metadata: Metadata = {
  title: 'Producer Check | Atlas Circular',
  description:
    'Brand owner, franchisor, first seller or importer: the obligated producer under packaging EPR ' +
    'law in each region, with citations.',
  alternates: { canonical: '/producer-check/' },
  openGraph: { images: [OG_IMAGE],
    title: 'Producer Check | Atlas Circular',
    description: 'Answer a few questions to see who the obligated producer is under packaging EPR in each region, with citations.',
    url: '/producer-check/',
  },
};

export default function Page() {
  return <ProducerCheckPage />;
}

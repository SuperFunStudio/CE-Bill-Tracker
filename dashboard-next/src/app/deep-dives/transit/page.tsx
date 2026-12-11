import type { Metadata } from 'next';
import { OG_IMAGE } from '@/lib/og';
import { DeepDiveArticle } from '@/components/deepDive/DeepDiveArticle';
import { TRANSIT } from '@/content/deepDives/transit';

export const metadata: Metadata = {
  title: `${TRANSIT.title} | Atlas Circular`,
  description: TRANSIT.description,
  alternates: { canonical: '/deep-dives/transit/' },
  robots: { index: false, follow: false }, // behind the client password screen (lib/deepDiveLock.ts)
  openGraph: { images: [OG_IMAGE], title: TRANSIT.title, description: TRANSIT.description, url: '/deep-dives/transit/', type: 'article' },
};

export default function TransitDeepDivePage() {
  return <DeepDiveArticle dive={TRANSIT} />;
}

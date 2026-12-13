import type { Metadata } from 'next';
import { OG_IMAGE } from '@/lib/og';
import { DeepDiveArticle } from '@/components/deepDive/DeepDiveArticle';
import { ELECTRONICS } from '@/content/deepDives/electronics';

export const metadata: Metadata = {
  title: `${ELECTRONICS.title} | Atlas Circular`,
  description: ELECTRONICS.description,
  alternates: { canonical: '/deep-dives/electronics/' },
  robots: { index: false, follow: false }, // behind the client password screen (lib/deepDiveLock.ts)
  openGraph: { images: [OG_IMAGE], title: ELECTRONICS.title, description: ELECTRONICS.description, url: '/deep-dives/electronics/', type: 'article' },
};

export default function ElectronicsDeepDivePage() {
  return <DeepDiveArticle dive={ELECTRONICS} />;
}

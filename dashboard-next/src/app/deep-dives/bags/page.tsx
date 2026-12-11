import type { Metadata } from 'next';
import { OG_IMAGE } from '@/lib/og';
import { DeepDiveArticle } from '@/components/deepDive/DeepDiveArticle';
import { BAGS } from '@/content/deepDives/bags';

export const metadata: Metadata = {
  title: `${BAGS.title} | Atlas Circular`,
  description: BAGS.description,
  alternates: { canonical: '/deep-dives/bags/' },
  robots: { index: false, follow: false }, // behind the client password screen (lib/deepDiveLock.ts)
  openGraph: { images: [OG_IMAGE], title: BAGS.title, description: BAGS.description, url: '/deep-dives/bags/', type: 'article' },
};

export default function BagsDeepDivePage() {
  return <DeepDiveArticle dive={BAGS} />;
}

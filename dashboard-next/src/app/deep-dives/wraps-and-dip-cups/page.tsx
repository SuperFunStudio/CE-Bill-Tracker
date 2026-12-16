import type { Metadata } from 'next';
import { OG_IMAGE } from '@/lib/og';
import { DeepDiveArticle } from '@/components/deepDive/DeepDiveArticle';
import { WRAPS } from '@/content/deepDives/wraps';

export const metadata: Metadata = {
  title: `${WRAPS.title} | Atlas Circular`,
  description: WRAPS.description,
  alternates: { canonical: '/deep-dives/wraps-and-dip-cups/' },
  robots: { index: false, follow: false }, // behind the client password screen (lib/deepDiveLock.ts)
  openGraph: { images: [OG_IMAGE], title: WRAPS.title, description: WRAPS.description, url: '/deep-dives/wraps-and-dip-cups/', type: 'article' },
};

export default function WrapsDeepDivePage() {
  return <DeepDiveArticle dive={WRAPS} />;
}

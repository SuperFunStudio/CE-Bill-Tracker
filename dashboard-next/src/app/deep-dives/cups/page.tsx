import type { Metadata } from 'next';
import { OG_IMAGE } from '@/lib/og';
import { DeepDiveArticle } from '@/components/deepDive/DeepDiveArticle';
import { CUPS } from '@/content/deepDives/cups';

export const metadata: Metadata = {
  title: `${CUPS.title} | Atlas Circular`,
  description: CUPS.description,
  alternates: { canonical: '/deep-dives/cups/' },
  robots: { index: false, follow: false }, // behind the client password screen (lib/deepDiveLock.ts)
  openGraph: { images: [OG_IMAGE], title: CUPS.title, description: CUPS.description, url: '/deep-dives/cups/', type: 'article' },
};

export default function CupsDeepDivePage() {
  return <DeepDiveArticle dive={CUPS} />;
}

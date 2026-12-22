import type { Metadata } from 'next';
import { OG_IMAGE } from '@/lib/og';
import { DeepDiveArticle } from '@/components/deepDive/DeepDiveArticle';
import { REUSE_ECON } from '@/content/deepDives/reuseEcon';

export const metadata: Metadata = {
  title: `${REUSE_ECON.title} | Atlas Circular`,
  description: REUSE_ECON.description,
  alternates: { canonical: '/deep-dives/reusable-cup-economics/' },
  robots: { index: false, follow: false }, // behind the client password screen (lib/deepDiveLock.ts)
  openGraph: { images: [OG_IMAGE], title: REUSE_ECON.title, description: REUSE_ECON.description, url: '/deep-dives/reusable-cup-economics/', type: 'article' },
};

export default function ReusableCupEconomicsPage() {
  return <DeepDiveArticle dive={REUSE_ECON} />;
}

import type { Metadata } from 'next';
import { OG_IMAGE } from '@/lib/og';
import { DeepDiveArticle } from '@/components/deepDive/DeepDiveArticle';
import { PRODUCER_RULES } from '@/content/deepDives/strongProducerRules';

export const metadata: Metadata = {
  title: `${PRODUCER_RULES.title} | Atlas Circular`,
  description: PRODUCER_RULES.description,
  alternates: { canonical: '/deep-dives/strong-producer-rules/' },
  robots: { index: false, follow: false }, // behind the client password screen (lib/deepDiveLock.ts)
  openGraph: { images: [OG_IMAGE], title: PRODUCER_RULES.title, description: PRODUCER_RULES.description, url: '/deep-dives/strong-producer-rules/', type: 'article' },
};

export default function StrongProducerRulesPage() {
  return <DeepDiveArticle dive={PRODUCER_RULES} />;
}

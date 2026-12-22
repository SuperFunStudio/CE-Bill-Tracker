import type { Metadata } from 'next';
import { OG_IMAGE } from '@/lib/og';
import { DeepDiveArticle } from '@/components/deepDive/DeepDiveArticle';
import { PRODUCER_RULES_ES } from '@/content/deepDives/strongProducerRulesEs';

export const metadata: Metadata = {
  title: `${PRODUCER_RULES_ES.title} | Atlas Circular`,
  description: PRODUCER_RULES_ES.description,
  alternates: { canonical: '/deep-dives/reglas-fuertes-productores/' },
  robots: { index: false, follow: false }, // behind the client password screen (lib/deepDiveLock.ts)
  openGraph: { images: [OG_IMAGE], title: PRODUCER_RULES_ES.title, description: PRODUCER_RULES_ES.description, url: '/deep-dives/reglas-fuertes-productores/', type: 'article', locale: 'es_MX' },
};

export default function StrongProducerRulesEsPage() {
  return <DeepDiveArticle dive={PRODUCER_RULES_ES} />;
}

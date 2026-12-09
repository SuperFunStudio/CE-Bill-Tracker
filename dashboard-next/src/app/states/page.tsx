import type { Metadata } from 'next';
import { OG_IMAGE } from '@/lib/og';
import StatesPage from './StatesPage';

// Server wrapper — see the note in methodology/page.tsx.
export const metadata: Metadata = {
  title: 'Rankings | Atlas Circular',
  description:
    'Countries ranked by circular-economy law in force, with documented outcomes and what each ' +
    'region’s laws cover. Enacted counts keep the comparison consistent across borders.',
  alternates: { canonical: '/states/' },
  openGraph: { images: [OG_IMAGE],
    title: 'Rankings: regions by circular-economy law',
    description: 'Countries ranked by enacted circular-economy law, with the outcomes it has produced.',
    url: '/states/',
  },
};

export default function Page() {
  return <StatesPage />;
}

import type { Metadata } from 'next';
import { OG_IMAGE } from '@/lib/og';
import WorkWithUsPage from './WorkWithUsPage';

// Server wrapper — see the note in methodology/page.tsx.
export const metadata: Metadata = {
  title: 'Work with us | Atlas Circular',
  description:
    'Know where circular-economy and EPR rules are heading, and what to design for. Exposure ' +
    'Estimates and Priority Markets Outlooks with 3–5 year scenarios, built on a primary-source ' +
    'corpus you can explore free.',
  alternates: { canonical: '/work-with-us/' },
  openGraph: { images: [OG_IMAGE],
    title: 'Work with us | Atlas Circular',
    description:
      'Which rules apply in each market, what they cost you, and which design changes lower that cost.',
    url: '/work-with-us/',
  },
};

export default function Page() {
  return <WorkWithUsPage />;
}

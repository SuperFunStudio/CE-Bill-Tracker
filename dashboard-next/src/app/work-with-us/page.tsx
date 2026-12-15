import type { Metadata } from 'next';
import { OG_IMAGE } from '@/lib/og';
import WorkWithUsPage from './WorkWithUsPage';

// Server wrapper — see the note in methodology/page.tsx.
export const metadata: Metadata = {
  title: 'Work with us | Atlas Circular',
  description:
    'Atlas Circular data, applied to your SKUs: producer status by market, SKU-level EPR fee ' +
    'exposure, upcoming bans and reuse deadlines, and design changes ranked by savings. Built on ' +
    'primary-source law across 200 jurisdictions.',
  alternates: { canonical: '/work-with-us/' },
  openGraph: { images: [OG_IMAGE],
    title: 'Work with us | Atlas Circular',
    description:
      'What each SKU costs you today, what gets restricted next, and which material changes lower your bill.',
    url: '/work-with-us/',
  },
};

export default function Page() {
  return <WorkWithUsPage />;
}

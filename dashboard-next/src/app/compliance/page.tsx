import type { Metadata } from 'next';
import { OG_IMAGE } from '@/lib/og';
import CompliancePage from './CompliancePage';

// Server wrapper — see the note in methodology/page.tsx.
export const metadata: Metadata = {
  title: 'Deadlines | Atlas Circular',
  description:
    'The obligation dates extracted from enacted circular-economy law: producer registration, ' +
    'reporting, fee and program deadlines by region and material, so a date lands on your ' +
    'calendar before it lands on you.',
  alternates: { canonical: '/compliance/' },
  openGraph: { images: [OG_IMAGE],
    title: 'Deadlines | Atlas Circular',
    description:
      'Registration, reporting and fee deadlines extracted from enacted EPR law, by region.',
    url: '/compliance/',
  },
};

export default function Page() {
  return <CompliancePage />;
}

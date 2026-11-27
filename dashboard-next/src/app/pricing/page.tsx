import type { Metadata } from 'next';
import PricingPage from './PricingPage';

// Server wrapper — see the note in methodology/page.tsx.
export const metadata: Metadata = {
  title: 'Work with Atlas — Exposure Snapshots and Priority Markets Outlooks | Atlas Circular',
  description:
    'Know where circular-economy and EPR rules are heading, and what to design for. Exposure ' +
    'Snapshots and Priority Markets Outlooks with 3–5 year scenarios, built on a primary-source ' +
    'corpus you can explore free.',
  alternates: { canonical: '/pricing/' },
  openGraph: {
    title: 'Work with Atlas — Atlas Circular',
    description:
      'Which rules will bite where, what they will cost, and which design changes respond to them.',
    url: '/pricing/',
  },
};

export default function Page() {
  return <PricingPage />;
}

import type { Metadata } from 'next';
import DashboardPage from './DashboardPage';

// Server wrapper — see the note in methodology/page.tsx. Personal to the reader's scope, so not indexed.
export const metadata: Metadata = {
  title: 'Your dashboard | Atlas Circular',
  robots: { index: false, follow: true },
  alternates: { canonical: '/dashboard/' },
};

export default function Page() {
  return <DashboardPage />;
}

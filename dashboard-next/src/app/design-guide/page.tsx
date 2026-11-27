import type { Metadata } from 'next';
import DesignGuidePage from './DesignGuidePage';

// Server wrapper — see the note in methodology/page.tsx. This is the richest statically-rendered
// page on the site (the full lever set ships in the export), so it has the most to gain from a
// title and description that actually describe it.
export const metadata: Metadata = {
  title: 'Design obligations in packaging law | Atlas Circular',
  description:
    'Packaging design obligations from enacted EPR and circular-economy law: material, labeling, ' +
    'recyclability and recycled-content requirements, each citing its source clause.',
  alternates: { canonical: '/design-guide/' },
  openGraph: {
    title: 'Design obligations in packaging law',
    description: "What's required, and what non-compliance costs. Every obligation cites its source clause.",
    url: '/design-guide/',
  },
};

export default function Page() {
  return <DesignGuidePage />;
}

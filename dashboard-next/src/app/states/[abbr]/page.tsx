import type { Metadata } from 'next';
import { STATE_NAMES } from '@/lib/utils';
import { StateProfile } from '@/components/states/StateProfile';

// Static export: pre-render one page per state (lowercase slug, e.g. /states/nm/).
export function generateStaticParams() {
  return Object.keys(STATE_NAMES).map(abbr => ({ abbr: abbr.toLowerCase() }));
}

// The site links to /jurisdictions/us/{abbr}/ for a state; this older address points search engines
// there so the two don't compete.
export function generateMetadata({ params }: { params: { abbr: string } }): Metadata {
  const name = STATE_NAMES[params.abbr.toUpperCase()] ?? params.abbr.toUpperCase();
  return {
    title: `${name}: EPR and circular-economy laws | Atlas Circular`,
    alternates: { canonical: `/jurisdictions/us/${params.abbr.toLowerCase()}/` },
  };
}

export default function StateProfilePage({ params }: { params: { abbr: string } }) {
  return <StateProfile abbr={params.abbr.toUpperCase()} />;
}

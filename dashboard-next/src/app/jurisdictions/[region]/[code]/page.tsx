import type { Metadata } from 'next';
import { allJurisdictionParams, jurisdictionDisplayName } from '@/lib/jurisdictions';
import { JurisdictionProfile } from '@/components/jurisdictions/JurisdictionProfile';

// Static export: pre-render one page per jurisdiction leaf (lowercase slugs, e.g. /jurisdictions/us/ca/,
// /jurisdictions/eu/eu/, /jurisdictions/jp/jp/). See allJurisdictionParams for the full set.
export function generateStaticParams() {
  return allJurisdictionParams();
}

// Each region page names its region in the title rather than inheriting the generic site title.
export function generateMetadata({ params }: { params: { region: string; code: string } }): Metadata {
  const name = jurisdictionDisplayName(params.region.toUpperCase(), params.code.toUpperCase());
  return { title: `${name}: EPR and circular-economy laws | Atlas Circular` };
}

export default function JurisdictionPage({ params }: { params: { region: string; code: string } }) {
  return <JurisdictionProfile region={params.region.toUpperCase()} code={params.code.toUpperCase()} />;
}

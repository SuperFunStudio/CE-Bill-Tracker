import type { Metadata } from 'next';
import { allJurisdictionParams, jurisdictionDisplayName } from '@/lib/jurisdictions';
import { JurisdictionProfile } from '@/components/jurisdictions/JurisdictionProfile';
import { JurisdictionIndex, jurisdictionDescription } from '@/components/jurisdictions/JurisdictionIndex';

// Static export: pre-render one page per jurisdiction leaf (lowercase slugs, e.g. /jurisdictions/us/ca/,
// /jurisdictions/eu/eu/, /jurisdictions/jp/jp/). See allJurisdictionParams for the full set.
export function generateStaticParams() {
  return allJurisdictionParams();
}

// Each region page names its region in the title, and describes its laws from the build's corpus.
export async function generateMetadata({ params }: { params: { region: string; code: string } }): Promise<Metadata> {
  const region = params.region.toUpperCase();
  const code = params.code.toUpperCase();
  const name = jurisdictionDisplayName(region, code);
  const path = `/jurisdictions/${params.region}/${params.code}/`;
  return {
    title: `${name}: EPR and circular-economy laws | Atlas Circular`,
    description: await jurisdictionDescription(region, code, name),
    alternates: { canonical: path },
  };
}

// The profile renders client-side; JurisdictionIndex is in the static HTML, so the page reads the same
// to a person, a search engine and an AI tool that doesn't run scripts.
export default function JurisdictionPage({ params }: { params: { region: string; code: string } }) {
  const region = params.region.toUpperCase();
  const code = params.code.toUpperCase();
  return (
    <>
      <JurisdictionProfile region={region} code={code} />
      <JurisdictionIndex region={region} code={code} name={jurisdictionDisplayName(region, code)} />
    </>
  );
}

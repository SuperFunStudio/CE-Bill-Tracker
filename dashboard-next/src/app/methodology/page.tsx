import type { Metadata } from 'next';
import { OG_IMAGE } from '@/lib/og';
import MethodologyPage from './MethodologyPage';

/**
 * Server wrapper around the client page, which exists ONLY so this file can export `metadata`.
 * A 'use client' module cannot: Next drops any metadata export from one silently, which is why nine
 * pages — including the three strongest trust artifacts on the site — all shipped with the root
 * layout's generic title. The pattern is the same for each: page.tsx owns the head, the sibling
 * component owns the render.
 */
export const metadata: Metadata = {
  title: 'Methodology | Atlas Circular',
  description:
    'How Atlas Circular finds, classifies and verifies circular-economy laws: sources, the ' +
    'classification pipeline, confidence scores, human review and coverage limits.',
  alternates: { canonical: '/methodology/' },
  openGraph: { images: [OG_IMAGE],
    title: 'Methodology | Atlas Circular',
    description: 'How we find, classify and verify circular-economy laws.',
    url: '/methodology/',
  },
};

export default function Page() {
  return <MethodologyPage />;
}

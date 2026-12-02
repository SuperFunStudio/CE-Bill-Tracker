import type { Metadata } from 'next';
import { Suspense } from 'react';
import { EstimatePage } from './EstimatePage';

// A private client page: never indexed, never listed. The token in the URL is the only way in.
export const metadata: Metadata = {
  title: 'Exposure Estimate · Atlas Circular',
  robots: { index: false, follow: false, nocache: true },
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <EstimatePage />
    </Suspense>
  );
}

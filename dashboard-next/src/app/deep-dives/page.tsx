import type { Metadata } from 'next';
import Link from 'next/link';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { RequestDeepDive } from '@/components/deepDive/DeepDiveClient';
import { DEEP_DIVES, deepDiveHref } from '@/content/deepDives/meta';

export const metadata: Metadata = {
  title: 'Product deep dives | Atlas Circular',
  description: 'Every rule on one product side by side: bans, per-item charges and producer fees, by material and market.',
  alternates: { canonical: '/deep-dives/' },
};

export default function DeepDivesPage() {
  return (
    <div className="page measure space-y-8 py-10">
      <GazetteHeader
        title="Product deep dives"
        subtitle="Every rule on one product side by side: bans, per-item charges and producer fees, by material and market, each checked against the law text."
      />
      <ul className="divide-y divide-rule rounded-lg border border-rule bg-raised">
        {DEEP_DIVES.map(d => (
          <li key={d.slug}>
            <Link href={deepDiveHref(d)} className="block space-y-1 p-4 hover:bg-surface">
              <span className="font-serif text-lg text-ink">{d.title}</span>
              <span className="block text-sm text-ink-muted">{d.description}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-sm text-ink-muted">Want one for your product?</p>
        <RequestDeepDive slug="index" where="index" />
      </div>
    </div>
  );
}

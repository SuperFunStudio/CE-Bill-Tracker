'use client';
import { useEffect, useMemo, useState } from 'react';
import { usePathwaysScoped } from '@/hooks/useCompliancePathways';
import { MATERIAL_CATEGORIES } from '@/components/bills/BillFilters';
import { PathwayCard } from './PathwayCard';
import { SkeletonList } from '@/components/ui/SkeletonList';

const matLabel = (m: string) => m.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

// Actionable next-steps first (register/join/file/report), passive ones (monitor/none) last.
const ACTION_ORDER: Record<string, number> = {
  register_with_state: 0, join_pro: 0, file_individual_plan: 0, pay_into_program: 0,
  arrange_collection: 1, report_to_program: 1, monitor: 2, none: 3,
};

/**
 * Self-serve "which laws apply to me?" view. The producer picks what they make; we show the enacted
 * laws in the selected regions whose covered materials overlap, each with its concrete next step +
 * deadline. Region scope comes from the page's Region filter (regionParams) — NOT the top-nav
 * RegionContext, which is hidden on /compliance and collapses to a US/EU primary that can't reach the
 * foreign-country pathways. Default (empty selection) is region="all", spanning every jurisdiction.
 */
export function ComplianceChecker({ regionParams, initialMaterials = [] }: {
  regionParams: { region?: string; regions?: string };
  /** The reader's scope materials: the list starts filtered to their products (review, 2026-12-09:
   *  electronics in the US listed paint, carpet and mattress laws, ~245 cards). */
  initialMaterials?: string[];
}) {
  const [materials, setMaterials] = useState<string[]>(initialMaterials);
  const seed = initialMaterials.join(',');
  useEffect(() => { setMaterials(seed ? seed.split(',') : []); }, [seed]);
  const { data: pathways = [], isLoading } = usePathwaysScoped(regionParams);

  const toggle = (m: string) =>
    setMaterials(prev => (prev.includes(m) ? prev.filter(x => x !== m) : [...prev, m]));

  const matches = useMemo(() => {
    const filtered = materials.length
      ? pathways.filter(p => (p.material_categories ?? []).some(m => materials.includes(m)))
      : pathways;
    return [...filtered].sort((a, b) => {
      const ord = (ACTION_ORDER[a.action_type ?? 'none'] ?? 3) - (ACTION_ORDER[b.action_type ?? 'none'] ?? 3);
      if (ord !== 0) return ord;
      // soonest real deadline first within an action tier
      const da = a.next_deadline_date ?? '9999';
      const db = b.next_deadline_date ?? '9999';
      return da < db ? -1 : da > db ? 1 : 0;
    });
  }, [pathways, materials]);

  return (
    <section className="rounded-lg border border-rule bg-surface p-5">
      <h2 className="font-serif text-2xl text-ink">Laws covering your products</h2>
      <p className="text-ink-muted text-sm mt-1">
        Select what you make to see the enacted EPR laws that cover it. Change regions with the{' '}
        <span className="text-ink">Regions</span> filter above.
      </p>

      {/* Material picker */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {MATERIAL_CATEGORIES.map(m => {
          const on = materials.includes(m);
          return (
            <button
              key={m}
              type="button"
              onClick={() => toggle(m)}
              className={`rounded-full border px-2.5 py-1 text-meta transition-colors ${
                on
                  ? 'border-action bg-action-tint text-action'
                  : 'border-rule text-ink-muted hover:border-ink hover:text-ink'
              }`}
            >
              {matLabel(m)}
            </button>
          );
        })}
        {materials.length > 0 && (
          <button
            type="button"
            onClick={() => setMaterials([])}
            className="rounded px-2.5 py-1 text-meta text-ink-subtle hover:text-ink underline"
          >
            clear
          </button>
        )}
      </div>

      {/* Results */}
      <div className="mt-4">
        {isLoading ? (
          <SkeletonList rows={3} />
        ) : matches.length === 0 ? (
          <p className="text-ink-subtle text-sm py-6 text-center">
            {pathways.length === 0
              ? 'No enacted laws with a mapped compliance pathway in the selected regions yet.'
              : 'No laws match those materials. Broaden the selection.'}
          </p>
        ) : (
          <>
            <div className="text-ink-subtle font-mono text-xs font-medium uppercase tracking-[0.08em] mb-2">
              {matches.length} {matches.length === 1 ? 'law applies' : 'laws apply'}
              {materials.length > 0 && ` to ${materials.map(matLabel).join(', ')}`}
            </div>
            <ul className="space-y-2.5">
              {matches.map(p => (
                <PathwayCard key={p.bill_id} p={p} />
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}

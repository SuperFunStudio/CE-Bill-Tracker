'use client';
import { useCallback, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { RegionOverride } from '@/components/layout/RegionContext';
import { DOORS_LAYOUT, readsScope } from '@/lib/doors';
import { withRegions } from '@/lib/scope';
import { useScope } from './ScopeContext';

/**
 * Doors layout: one filter for the whole site. The region selection every page reads (useRegion) is
 * the reader's scope, so a region picked in the scope bar carries from Explore to Insights to the
 * deadlines, and "Show everything" lifts it everywhere at once. Picking a region in any region
 * control writes it back to the scope.
 *
 * Before this the site had two region filters that disagreed: the global region bar and the scope,
 * which Explore intersected and the deadlines page ignored. Outside the doors layout nothing changes.
 */
export function ScopeRegionBridge({ children }: { children: React.ReactNode }) {
  if (!DOORS_LAYOUT) return <>{children}</>;
  return <Bridge>{children}</Bridge>;
}

function Bridge({ children }: { children: React.ReactNode }) {
  const { ready, scope, scoped, updateScope } = useScope();

  // A shared link (?regions=FR,DE) still opens on those regions: it sets the scope once on arrival.
  useEffect(() => {
    if (!ready) return;
    const raw = new URLSearchParams(window.location.search).get('regions');
    if (!raw) return;
    const codes = raw.split(',').map(s => s.trim().toUpperCase()).filter(Boolean);
    if (codes.length) updateScope(withRegions(scope, codes));
    // Once, when the stored scope has loaded.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const setRegions = useCallback((r: string[]) => updateScope(withRegions(scope, r)), [scope, updateScope]);
  // Pages that don't follow the scope (lib/doors readsScope: Insights, profiles) get a selection of
  // their own, starting from every region, so a filter the page doesn't show never narrows it.
  const pathname = usePathname();
  const [local, setLocal] = useState<string[]>([]);
  if (!readsScope(pathname)) {
    return <RegionOverride regions={local} setRegions={setLocal}>{children}</RegionOverride>;
  }
  return (
    <RegionOverride regions={scoped ? scope.regions : []} setRegions={setRegions}>
      {children}
    </RegionOverride>
  );
}

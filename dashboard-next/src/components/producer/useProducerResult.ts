'use client';
// The Producer Check's answer for a set of answers: which of the reader's markets have a cited
// producer rule, and which don't. Shared by the stepper's result step (ScopeOnboarding) and the
// /producer-check citations page, so both say the same thing.
//
// Markets we hold no cited rule for are named as unknown, never left out: a missing market reads as
// "nothing applies", and that is the one conclusion the check must never invite.
import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { regionLabel } from '@/components/insights/RegionFilter';
import { EU_MEMBERS } from '@/lib/jurisdictions';
import { STATE_NAMES } from '@/lib/utils';
import { attributionInScope, packagingInScope, type Scope } from '@/lib/scope';
import {
  fetchProducerAttribution,
  type AttributionRegime, type AttributionSourcing, type ProducerAttributionRow,
} from '@/lib/producerAttribution';

const REGIMES: AttributionRegime[] = ['packaging_epr', 'plastic_tax'];

/** EU law sets the frame but the producer obligation is national, so "EU" can't be answered as a market. */
export const SUPRANATIONAL = new Set(['EU']);

export function marketLabel(code: string): string {
  return code.startsWith('US-') ? STATE_NAMES[code.slice(3)] ?? code : regionLabel(code);
}

/** Every cited attribution row. The table is curated in code and changes only on deploy. */
export function useAttributionRows(franchised: boolean, sourcing: AttributionSourcing | null, enabled = true) {
  return useQuery({
    queryKey: ['producer-check', franchised, sourcing],
    enabled,
    queryFn: () =>
      Promise.all(REGIMES.map(regime => fetchProducerAttribution({ regime, franchised, sourcing }))),
    staleTime: 30 * 60 * 1000,
    select: res => res.flatMap(r => r.rows),
  });
}

/** Which markets have a cited rule, in the shape the stepper marks its options with. */
export function coverageOf(rows: ProducerAttributionRow[] | undefined) {
  const codes = new Set((rows ?? []).map(r => r.jurisdiction));
  const states = new Set([...codes].filter(c => c.startsWith('US-')).map(c => c.slice(3)));
  // A parent is "covered" when any of its children is: the reader picks the parent first.
  const top = new Set([...codes].filter(c => !c.startsWith('US-') && !(c in EU_MEMBERS)));
  if (states.size) top.add('US');
  if ([...codes].some(c => c in EU_MEMBERS)) top.add('EU');
  return { codes, states, top };
}

export function useProducerResult(draft: Scope, enabled = true) {
  // An unanswered franchise question is asked as "no", and the result says so where it mattered.
  const franchised = draft.franchised ?? false;
  const { data: rows, isLoading, isError } = useAttributionRows(franchised, draft.sourcing, enabled);

  const packagingInPlay = packagingInScope(draft);
  const hasMarkets = draft.regions.length > 0 || draft.states.length > 0;

  const { matched, uncovered, coveredUsStates } = useMemo(() => {
    const all = rows ?? [];
    const matched = all
      .filter(r => attributionInScope(r.jurisdiction, draft))
      .sort((a, b) => a.jurisdiction_label.localeCompare(b.jurisdiction_label) || a.regime.localeCompare(b.regime));
    const covered = new Set(all.map(r => r.jurisdiction));
    // Markets the reader named that the table can't answer. A US pick is answered state by state, so
    // it is uncovered only for the named states we don't hold.
    const uncovered: string[] = [];
    for (const r of draft.regions) {
      if (r === 'US' || SUPRANATIONAL.has(r)) continue;
      if (!covered.has(r)) uncovered.push(regionLabel(r));
    }
    for (const s of draft.states) if (!covered.has(`US-${s}`)) uncovered.push(STATE_NAMES[s] ?? s);
    const coveredUsStates = [...covered].filter(j => j.startsWith('US-')).map(marketLabel).sort();
    return { matched, uncovered, coveredUsStates };
  }, [rows, draft]);

  return {
    rows,
    matched,
    uncovered,
    coveredUsStates,
    isLoading,
    isError,
    packagingInPlay,
    hasMarkets,
    usPickedWithoutStates: draft.regions.includes('US') && draft.states.length === 0,
    euPickedWithoutMembers: draft.regions.includes('EU') && !draft.regions.some(r => r in EU_MEMBERS),
  };
}

export const ruleCardId = (row: ProducerAttributionRow) => `rule-${row.jurisdiction}-${row.regime}`;

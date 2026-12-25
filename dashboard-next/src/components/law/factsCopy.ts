import type { FactDateType, LawFacts } from '@/lib/types';

/** Display limits (atlas-law-page-spec v0.2 §5); app/facts/schema.py holds the same numbers. */
export const CHANGES_SHOWN = 3;
export const DATES_SHOWN = 4;
export const PRODUCTS_SHOWN = 6;

export const DATE_LABELS: Record<FactDateType, string> = {
  published: 'Published',
  adopted: 'Adopted',
  takes_effect: 'Takes effect',
  registration_due: 'Registration due',
  report_due: 'Report due',
  fee_due: 'Fee due',
  requirement_starts: 'Requirement starts',
  evaluation: 'Evaluation',
};

export const RELATION_LABELS: Record<LawFacts['relations'][number]['type'], string> = {
  repeals: 'Repeals',
  amends: 'Amends',
  replaces: 'Replaces',
  implements: 'Implements',
  made_under: 'Made under',
};

export function categoryLabel(cat: string): string {
  const s = cat.replace(/_/g, ' ');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

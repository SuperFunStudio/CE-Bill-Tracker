// Hand-curated, sourced fee magnitudes for the Design Guide cards (the free teaser deck).
//
// Why this exists: the cards said "Fees ↑ Raises / ↓ Lowers" with no size, and every card ended in
// "US: rate TBD (CAA)" (website review, Nov 2026). The extracted signals rarely carry an amount, so each
// figure here is a published rate copied from scripts/producer_charges_curated.py, with the same source.
// A lever with no published amount falls back to the markets where its fee effect is set.
//
// When a rate is refreshed in producer_charges_curated.py, refresh it here too.

export interface FeeMagnitude {
  /** One sentence, with the numbers, the market and the year. */
  fact: string;
  sourceLabel: string;
  sourceUrl: string;
}

export const FEE_MAGNITUDE: Record<string, FeeMagnitude> = {
  design_for_recycling: {
    fact: 'Finland, 2026: plastic packaging costs €0.21/kg in the easiest-to-recycle class and €0.36/kg in the hardest.',
    sourceLabel: 'Rinki price list 2026, via eprrates.com',
    sourceUrl: 'https://eprrates.com/finland/2026/',
  },
  recycled_content: {
    fact: 'Spain taxes non-recycled plastic in packaging at €0.45/kg; recycled plastic is not taxed.',
    sourceLabel: 'Ley 7/2022, arts. 67–83',
    sourceUrl: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-22690',
  },
  source_reduction: {
    fact: 'Fees are charged by weight. In France, every kilogram of rigid PET cut saves €0.84 (Citeo, 2026).',
    sourceLabel: 'Citeo 2026 rates',
    sourceUrl: 'https://www.citeo.com/le-mag/economie-circulaire-et-rep-ce-qui-change-en-2026/',
  },
  material_restriction: {
    fact: 'France, 2026: PVC packaging costs €2.10/kg, almost three times rigid PE or PP at €0.77/kg.',
    sourceLabel: 'Citeo 2026 rates',
    sourceUrl: 'https://www.citeo.com/le-mag/economie-circulaire-et-rep-ce-qui-change-en-2026/',
  },
};

/** Where US packaging fees stand, said once on the page instead of "rate TBD" on every card.
 *  From scripts/fee_programs_curated.py (US-OR, US-CO, US-WA, US-CA packaging rows). */
export const US_PACKAGING_FEE_STATUS =
  'Circular Action Alliance packaging fees are in force in Oregon (since July 2025) and Colorado (since January 2026). ' +
  'Washington’s 2027 rates are published, and California’s await CalRecycle’s approval of the program plan.';

/** Currencies retired before the guide's laws are paid in: an amount in one is a pre-euro statute figure. */
const RETIRED = /\b(EEK|DEM|FRF|ITL|ESP|NLG|BEF|ATS|PTE|FIM|GRD|IEP|LUF|SIT|SKK|LVL|LTL|CYP|MTL|HRK)\b/i;
export const isRetiredCurrency = (amount: string) => RETIRED.test(amount.replace(/_/g, ' '));

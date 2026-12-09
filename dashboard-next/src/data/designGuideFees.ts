// Hand-curated, sourced fee magnitudes for the Design Guide cards (the free teaser deck). Each links to
// the producer organization's own fee schedule or to the law, never a third-party summary.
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

// Citeo's own rates page, where its 2027 rate guide is downloaded (weight-based contribution table,
// p. 27; figures read from the guide 2026-12-09). The earlier citeo.com "ce qui change en 2026" article
// carried no rates.
const CITEO_RATES = 'https://www.citeo.com/en/citeo-rates-for-household-packaging-and-paper/';

export const FEE_MAGNITUDE: Record<string, FeeMagnitude> = {
  design_for_recycling: {
    fact: 'Finland, 2026: consumer plastic packaging costs €0.21/kg in the easiest-to-recycle class and €0.36/kg in the hardest.',
    // The producer organization's own price list (Suomen Pakkaustuottajat, invoiced by Rinki), not a
    // third-party summary (founder, 2026-12-09). Checked against the PDF's plastic table, 2026-12-09.
    sourceLabel: 'Suomen Pakkaustuottajat 2026 price list',
    sourceUrl: 'https://rinkiin.fi/app/uploads/2026/09/2026-Hinnasto-SPT.pdf',
  },
  recycled_content: {
    fact: 'Spain taxes non-recycled plastic in packaging at €0.45/kg; recycled plastic is not taxed.',
    sourceLabel: 'Ley 7/2022, arts. 67–83',
    sourceUrl: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-22690',
  },
  source_reduction: {
    fact: 'Fees are charged by weight. In France, from 2027, every kilogram of rigid PET cut saves €0.82 in Citeo weight fees.',
    sourceLabel: 'Citeo 2027 rate guide for household packaging, p. 27',
    sourceUrl: CITEO_RATES,
  },
  material_restriction: {
    fact: 'France, 2027: PVC packaging pays Citeo €2.48/kg in weight fees, more than three times rigid PE or PP at €0.78/kg.',
    sourceLabel: 'Citeo 2027 rate guide for household packaging, p. 27',
    sourceUrl: CITEO_RATES,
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

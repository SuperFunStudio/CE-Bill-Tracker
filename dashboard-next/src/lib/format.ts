// Number formatting (DESIGN.md §4.4). One formatter for every count on the site, always en-US, so a
// visitor's browser locale can't turn 1,411 into "1 411" or "1.411" beside figures written in prose.

const COUNT = new Intl.NumberFormat('en-US');

/** 1411 → "1,411". Keeps up to three decimals for non-integers, like toLocaleString's default. */
export function formatCount(n: number): string {
  return COUNT.format(n);
}

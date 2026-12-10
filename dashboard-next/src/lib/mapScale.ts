// One choropleth scale for every map on the site — the globe, the US state map and the regional inset
// maps all shade by the same metric (ENACTED laws) through the same fixed bins, so drilling from the
// globe into a country reads as zooming in rather than switching to a different chart. Fixed absolute
// bins (not "relative to the busiest unit") are what make that true: a state with 20 enacted laws is
// the same shade as a country with 20.
//
// Calibrated against prod (2026-10): countries top out near 300 once EU-central law is counted for
// members (FR ≈ 294, US ≈ 286); US states top out at 45 (CA). The bins are roughly log-spaced so both
// levels spread across the ramp.
//
// Encoding rules (see the Explore redesign notes):
//  - Colour means "more enacted laws" and nothing else. Selection (ink) and hover (action) are an
//    OUTLINE, never a fill change.
//  - "Not tracked" (we ingest nothing there) is hatched, with its own legend swatch, so it can't be
//    mistaken for the lightest data bin. Tracked-but-zero is the plain land fill.

/** Lower bound of each bin, ascending. A count below the first bound (i.e. 0) is "none". */
export const ENACTED_BINS = [1, 5, 15, 50, 150] as const;

/** The metric name the map colour encodes — used verbatim in every heading, legend and readout. */
export const MAP_METRIC = 'enacted laws';

/** Bin index 0..4 for a count, or -1 for zero/negative. */
export function binOf(n: number): number {
  let b = -1;
  for (let i = 0; i < ENACTED_BINS.length; i++) if (n >= ENACTED_BINS[i]) b = i;
  return b;
}

/** "1–4", "5–14", … "150+" */
export function binLabel(i: number): string {
  const lo = ENACTED_BINS[i];
  const next = ENACTED_BINS[i + 1];
  return next === undefined ? `${lo}+` : `${lo}–${next - 1}`;
}

// DESIGN.md §7.4: the five-class sequential rose ramp (--atlas-rose-1…5), 1px rule outlines on every
// unit, hatched "not tracked". Selection is a 2px ink outline and hover a 2px action outline: colour
// only ever means count. Concrete hex (mirroring tokens.css) because the globe paints to a canvas,
// which can't resolve CSS variables.
const LIGHT = {
  land: '#E1E4E9',      // --atlas-nodata
  ocean: '#F6F7F9',     // --atlas-surface
  stroke: '#E1E4E9',    // --atlas-rule
  hatch: '#848D9A',     // --atlas-border-control
  outline: '#141A23',   // --atlas-ink
  hover: '#3D5AFE',     // --atlas-action
  bins: ['#FBE7EB', '#F6CDD5', '#F0B3BE', '#D9738A', '#A3304E'],
};
const DARK = {
  land: '#2C3A50',
  ocean: '#172131',
  stroke: '#2C3A50',
  hatch: '#6B7CA3',
  outline: '#EEF2F7',
  hover: '#8C9EFF',
  bins: ['#3A2830', '#6B3D4A', '#A35A6E', '#D98A9C', '#F3BCC3'],
};

export interface MapPalette {
  /** Land with no enacted laws (tracked, zero): --atlas-nodata. */
  land: string;
  /** Sea / the panel behind the map: --atlas-surface. */
  ocean: string;
  /** 1px outline on every unit: --atlas-rule. */
  stroke: string;
  /** Hatch line colour for "not tracked". */
  hatch: string;
  /** Selected-unit outline (2px): ink. */
  outline: string;
  /** Hovered-unit outline (2px): action — the unit is clickable. */
  hover: string;
  /** The five rose-ramp fills, lightest → darkest in light mode (darkest → palest in dark). */
  bins: string[];
}

export function mapPalette(isDark: boolean): MapPalette {
  const t = isDark ? DARK : LIGHT;
  return { ...t, bins: [...t.bins] };
}

/** Fill for a count: a bin colour, or the land base for zero. */
export function fillFor(n: number, p: MapPalette): string {
  const b = binOf(n);
  return b < 0 ? p.land : p.bins[b];
}

/** CSS background for a hatched "not tracked" swatch (legend chips, HTML overlays). */
export function hatchBackground(p: MapPalette): string {
  return `repeating-linear-gradient(135deg, ${p.hatch} 0 1px, ${p.land} 1px 4px)`;
}

/** Thousands separators everywhere a count is shown — the shared en-US formatter (lib/format). */
export { formatCount as fmtCount } from './format';

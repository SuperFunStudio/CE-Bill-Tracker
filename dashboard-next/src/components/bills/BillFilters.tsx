'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { STATE_NAMES, formatInstrumentType } from '@/lib/utils';
import { CheckIcon, CloseIcon, CalendarIcon, ChevronDownIcon } from '@/components/ui/icons';
import { useRegion } from '@/components/layout/RegionContext';
import { RegionFilter, regionLabel } from '@/components/insights/RegionFilter';
import { DOORS_LAYOUT } from '@/lib/doors';
import { ScopeControls } from '@/components/scope/SiteScopeBar';
import { TIER_OPTIONS, tierOf, type TierFilter } from '@/lib/jurisdictionTier';

export interface BillFilterState {
  state: string;
  status: string;
  instrumentType: string;
  materialCategories: string[];
  polymers: string[];
  /** Compliance-dimension keys that must be `present` (filtered server-side; see _DIMENSION_KEYS). */
  dimensions: string[];
  urgency: string;
  search: string;
  /** "search by date" (§9). '' = no date filter. 'effective' ranges the extracted compliance date;
   *  'activity' ranges the most-recent-action date (coalesce last_action_date, status_date). */
  dateType: '' | 'effective' | 'activity';
  /** Inclusive ISO (YYYY-MM-DD) bounds; '' = unbounded on that end. */
  dateFrom: string;
  dateTo: string;
  eprOnly: boolean;
  enactedOnly: boolean;
  hasLitigation: boolean;
  /** Jurisdiction tier ('' = all): regional bloc, national, state/province or city. See lib/jurisdictionTier. */
  tier?: TierFilter;
}

export const DEFAULT_FILTERS: BillFilterState = {
  state: '',
  status: '',
  instrumentType: '',
  materialCategories: [],
  polymers: [],
  dimensions: [],
  urgency: '',
  search: '',
  dateType: '',
  dateFrom: '',
  dateTo: '',
  eprOnly: true,
  enactedOnly: false,
  hasLitigation: false,
  tier: '',
};

// The eight extracted compliance dimensions, filterable from the bills list. Keys mirror the envelope
// keys in compliance_details (app/classification/sonnet_extractor.py) + the backend _DIMENSION_KEYS.
export const COMPLIANCE_DIMENSIONS: { value: string; label: string }[] = [
  { value: 'collection_targets', label: 'Collection / recovery targets' },
  { value: 'recycled_content', label: 'Recycled-content minimums' },
  { value: 'eco_modulation', label: 'Eco-modulation' },
  { value: 'fee_amounts', label: 'Producer fees' },
  { value: 'penalties', label: 'Penalties' },
  { value: 'bans_restrictions', label: 'Bans and restrictions' },
  { value: 'pro_structure', label: 'PRO structure' },
  { value: 'labeling', label: 'Labeling' },
];

// Example search terms cycled through the placeholder — one bill number, one material, one topic.
// Search matches bill_number, title and ai_summary, plus any material / instrument / resin facet the
// term names (see applyBillFilters below and lib/facetTerms).
const SEARCH_EXAMPLES = ['SB 707', 'HDPE', 'solar'];

// Values must match the canonical statuses stored on bills (see app/ingestion/coordinator.py).
const STATUSES = [
  { value: 'introduced',     label: 'Introduced' },
  { value: 'in_committee',   label: 'In Committee' },
  { value: 'passed_chamber', label: 'Passed Chamber' },
  { value: 'passed',         label: 'Passed' },
  { value: 'enacted',        label: 'Enacted' },
  { value: 'vetoed',         label: 'Vetoed' },
  { value: 'failed',         label: 'Failed' },
];
// Values must match the classifier instrument_type enum (see app/classification/haiku_classifier.py).
// chemical_restriction and budget are omitted: neither is a tracked circular-economy instrument
// (see TRACKED_INSTRUMENTS); budget is generic appropriations and pulls in tangential bills.
// `incentives` IS surfaced: it's the financial lever (tax credits, grants, funding) for in-scope
// circular-economy outcomes, and supersedes the in-scope use of budget.
// `waste_shipment` = transboundary / cross-border movement & import-export of waste, scrap, and
// recyclable materials (Basel-family controls, e-scrap / scrap-metal trade). A tracked instrument
// (see TRACKED_INSTRUMENTS) surfaced for the e-scrap recovery customer; its rows also carry
// adjacency='transboundary' for provenance.
const INSTRUMENT_TYPES = ['epr', 'deposit_return', 'right_to_repair', 'recycled_content',
  'incentives', 'labeling', 'preemption', 'product_ban', 'disposal_ban', 'organics_diversion', 'waste_shipment', 'sharing', 'other'];
// Values must match the material categories in data/seed/epr_keywords.json.
// biobased / agriculture are the biological cycle of the circular economy (bio-based materials,
// regenerative ag & soil health); composting/organics-recycling bills tag "organics". These live
// on the material axis, not as policy instruments.
// This list is now the COMPLETE set of category values the classifier has written to
// bills.material_categories — every tagged bill is reachable by some option. It previously held 19 of
// them, so several hundred bills (hazardous_materials alone is the 9th-largest category in the corpus)
// had no filter that could select them. Grouped by stream, roughly by corpus size within each group,
// catch-all last. Some tail options are genuinely tiny (medical_sharps and nickel_cadmium are one bill
// each) — kept because a narrow EPR stream is exactly what a specialist comes here to find.
// Exported so the personalization onboarding (src/components/scope) shares one canonical list.
export const MATERIAL_CATEGORIES = [
  'plastic_packaging', 'paper_packaging', 'glass', 'metals',
  'electronics', 'batteries', 'nickel_cadmium', 'vehicles', 'auto_switches', 'construction',
  'furniture', 'paint', 'carpet', 'mattresses', 'tires', 'textiles', 'lighting', 'thermostats',
  'pharmaceuticals', 'medical_sharps', 'solar_panels',
  'used_oil', 'hazardous_materials', 'mercury', 'pesticides',
  'microplastics', 'marine_debris', 'critical_minerals',
  'organics', 'biobased', 'agriculture', 'water', 'biodiversity', 'other'];

// The classifier's vocabulary has drifted: a handful of bills carry near-duplicate or vaguer values
// that never became canonical categories. Rather than offer them as their own (confusing) options,
// each folds into the canonical category whose filter should find it, so no tagged bill is orphaned.
// "all" means the law covers every material — it lands in Other rather than acting as a wildcard,
// since silently adding broad framework laws to a "Carpet" filter would misrepresent the result.
// The real fix is normalizing these at the data layer; until then this keeps them reachable.
const CATEGORY_ALIASES: Record<string, string[]> = {
  plastic_packaging: ['plastics', 'plastic_products'],
  paper_packaging: ['paper'],
  // "packaging" (unqualified) could be either stream, so both filters claim it.
  hazardous_materials: ['hazardous_waste'],
  other: ['all', 'solid_waste', 'recovered_content'],
};
const PACKAGING_ALIAS = 'packaging';

/** Every stored value a given category's filter should match: itself plus its drifted synonyms. */
export function categoryMatchValues(category: string): string[] {
  const extra = CATEGORY_ALIASES[category] ?? [];
  const packaging = category.endsWith('_packaging') ? [PACKAGING_ALIAS] : [];
  return [category, ...extra, ...packaging];
}
const URGENCY_LEVELS = ['high', 'medium', 'low'];
// Resin code → display name. Mirrors the controlled vocabulary in app/classification/polymers.py;
// codes are written to bills.polymers by scripts/scan_bill_polymers.py. The filter only offers the
// resins actually present in the loaded bills (passed via resinOptions), so this is just for labels.
const RESIN_NAMES: Record<string, string> = {
  PET: 'PET — Polyethylene terephthalate',
  HDPE: 'HDPE — High-density polyethylene',
  PVC: 'PVC — Polyvinyl chloride',
  LDPE: 'LDPE — Low-density polyethylene',
  PP: 'PP — Polypropylene',
  PS: 'PS — Polystyrene',
  PLA: 'PLA — Polylactic acid',
  PC: 'PC — Polycarbonate',
  ABS: 'ABS — Acrylonitrile butadiene styrene',
  EVA: 'EVA — Ethylene-vinyl acetate',
  PUR: 'PUR — Polyurethane',
  PA: 'PA — Polyamide / nylon',
  PE: 'PE — Polyethylene',
};

interface BillFiltersProps {
  filters: BillFilterState;
  onChange: (f: BillFilterState) => void;
  /** Omit the State select — for contexts where the state is already fixed (e.g. a state profile). */
  hideState?: boolean;
  /** Omit the Search input — for the unified Explore surface, which owns a prominent adaptive
   *  search/ask bar above the facets and drives `filters.search` itself. */
  hideSearch?: boolean;
  /** Render the jurisdiction (Regions) selector centered at the top of the filter box. On the home
   *  page this folds the old site-wide GlobalRegionBar into the explorer's own filter set, so the
   *  region control sits with the facets it governs instead of floating under the nav. */
  showRegion?: boolean;
  /** Resin codes present in the current bill set. When non-empty, a "Resin / polymer" filter appears;
      derive with `resinOptionsFromBills(bills)`. Omitted/empty → the filter is hidden (e.g. before the
      polymer scan has populated any data), so no surface shows a dead control. */
  resinOptions?: string[];
  /** Start the home-explorer's "Filters" panel expanded (`showRegion` layouts only). Set on
   *  surfaces where nothing else occupies the row under the search bar — with the AI Analysis
   *  toggle + Ask hidden, the facets are the only thing left to do there, so collapsing them just
   *  buries the controls. Honored on sm+ only: see the effect in the component. */
  expandFiltersByDefault?: boolean;
  /** `showRegion` toolbar only: controls rendered at the right end of the same row (scope, export). */
  trailing?: ReactNode;
}

function Select({
  label, value, onChange, options, placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="field-label">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full appearance-none cursor-pointer rounded-none border-0 border-b border-ink bg-transparent pl-0 pr-5 py-1 text-sm text-ink focus:outline-none focus:border-ink [&>option]:bg-raised [&>option]:text-ink"
        >
          <option value="">{placeholder}</option>
          {options.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-ink-subtle text-sm" />
      </div>
    </div>
  );
}

/** Checkbox popover styled to match the underline Selects — for filters that take several values.
 *  Exported so other surfaces (e.g. the subscribe form) get the same tickable-dropdown affordance. */
export function MultiSelect({
  label, values, onChange, options, placeholder,
}: {
  label: string;
  values: string[];
  onChange: (v: string[]) => void;
  options: { value: string; label: string }[];
  placeholder: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click so the popover behaves like a native dropdown.
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    // Escape closes the popover, matching the native <select> it mimics.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const toggle = (v: string) =>
    onChange(values.includes(v) ? values.filter(x => x !== v) : [...values, v]);

  const summary =
    values.length === 0
      ? placeholder
      : values.length === 1
        ? options.find(o => o.value === values[0])?.label ?? '1 selected'
        : `${values.length} selected`;

  return (
    <div className="flex flex-col gap-1" ref={ref}>
      <label className="field-label">{label}</label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen(o => !o)}
          aria-haspopup="listbox"
          aria-expanded={open}
          className="w-full flex items-center cursor-pointer rounded-none border-0 border-b border-ink bg-transparent pl-0 pr-5 py-1 text-sm text-left focus:border-ink"
        >
          <span className={`truncate ${values.length ? 'text-ink' : 'text-ink-subtle'}`}>{summary}</span>
        </button>
        <ChevronDownIcon className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-ink-subtle text-sm" />
        {open && (
          <div className="absolute left-0 z-30 mt-1 w-max min-w-full max-h-60 overflow-y-auto rounded-md border border-rule bg-raised shadow-pop p-1">
            {options.map(o => {
              const on = values.includes(o.value);
              return (
                <button
                  key={o.value}
                  type="button"
                  onClick={() => toggle(o.value)}
                  className={`w-full flex items-center gap-2 rounded px-2 py-1.5 text-sm text-left whitespace-nowrap hover:bg-bg ${
                    on ? 'text-ink font-medium' : 'text-ink-muted'
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      on ? 'border-ink bg-ink text-bg' : 'border-rule'
                    }`}
                  >
                    {on && <CheckIcon className="text-meta" />}
                  </span>
                  {o.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/** A single date bound, styled to match the underline Selects. Native date picker for zero deps.
 *  The native `::-webkit-calendar-picker-indicator` is hidden and replaced with our own CalendarIcon
 *  button: `appearance-none` collapses that indicator to a near-invisible thin line on mobile WebKit/
 *  Blink (fine on desktop), so the tap affordance disappeared on phones. Our overlaid button is visible
 *  identically on both and opens the native picker via showPicker() (Chrome/Edge 99+, Safari 16+), with
 *  a focus() fallback where that's unavailable. */
function DateInput({
  label, value, onChange,
}: { label: string; value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const openPicker = () => {
    const el = ref.current as (HTMLInputElement & { showPicker?: () => void }) | null;
    if (!el) return;
    try { el.showPicker ? el.showPicker() : el.focus(); } catch { el.focus(); }
  };
  return (
    <div className="flex flex-col gap-1">
      <label className="field-label">{label}</label>
      <div className="relative">
        <input
          ref={ref}
          type="date"
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full appearance-none cursor-pointer rounded-none border-0 border-b border-ink bg-transparent px-0 py-1 pr-6 text-sm text-ink focus:outline-none focus:border-ink [color-scheme:light] dark:[color-scheme:dark] [&::-webkit-calendar-picker-indicator]:hidden"
        />
        <button
          type="button"
          aria-label={`Open ${label.toLowerCase()} date picker`}
          onClick={openPicker}
          className="absolute inset-y-0 right-0 flex items-center pl-2 text-ink-subtle transition-colors hover:text-ink"
        >
          <CalendarIcon className="text-base" />
        </button>
      </div>
    </div>
  );
}

/** "Search by date" (§9): a date-type select + from/to bounds, revealed once a type is chosen. Occupies
 *  its own row (col-span-full) so it doesn't disturb the surrounding filter grid's column math. */
function DateFilter({
  dateType, dateFrom, dateTo, onChange,
}: {
  dateType: BillFilterState['dateType'];
  dateFrom: string;
  dateTo: string;
  onChange: (patch: Partial<BillFilterState>) => void;
}) {
  return (
    <div className="col-span-full flex flex-wrap items-end gap-x-4 gap-y-2">
      <div className="min-w-[12rem]">
        <Select
          label="Date filter"
          value={dateType}
          onChange={v =>
            // Clearing the type clears the bounds too, so an empty date filter can't linger.
            onChange(v ? { dateType: v as BillFilterState['dateType'] } : { dateType: '', dateFrom: '', dateTo: '' })
          }
          options={[
            { value: 'effective', label: 'Effective / compliance date' },
            { value: 'activity', label: 'Legislative activity date' },
          ]}
          placeholder="No date filter"
        />
      </div>
      {dateType && (
        <>
          <DateInput label="From" value={dateFrom} onChange={v => onChange({ dateFrom: v })} />
          <DateInput label="To" value={dateTo} onChange={v => onChange({ dateTo: v })} />
        </>
      )}
    </div>
  );
}

export function BillFilters({ filters, onChange, hideState, hideSearch, showRegion, resinOptions, expandFiltersByDefault, trailing }: BillFiltersProps) {
  const set = (partial: Partial<BillFilterState>) => onChange({ ...filters, ...partial });

  // EU-central law is EU-wide (no sub-jurisdiction yet), so the State select is hidden in EU mode —
  // it returns with member-state national law (Phase B). Region itself is the global nav selector,
  // but when `showRegion` is set the selector is hosted here (regions/setRegions come from the same
  // RegionContext, so it stays in sync with the rest of the site).
  const { isUsView, regions, setRegions } = useRegion();
  const showState = !hideState && isUsView;

  // Rotate example terms through the placeholder to hint what's searchable (bill #, material, topic).
  const [exampleIdx, setExampleIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setExampleIdx(i => (i + 1) % SEARCH_EXAMPLES.length), 2500);
    return () => clearInterval(id);
  }, []);

  // Home-explorer (showRegion) toolbar: Region + State up front, everything else in a "Filters"
  // popover so the whole set fits ONE row. The popover opens on demand; a filtered arrival shows its
  // count on the button instead of auto-expanding a second row of controls above the table.
  const secondaryActiveCount = [
    filters.status,
    filters.tier,
    filters.instrumentType,
    filters.materialCategories.length > 0,
    filters.dimensions.length > 0,
    filters.polymers.length > 0,
    filters.dateType,
  ].filter(Boolean).length;
  const [showMore, setShowMore] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!showMore) return;
    const onDoc = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setShowMore(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setShowMore(false); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [showMore]);
  void expandFiltersByDefault; // kept for API compatibility; the toolbar popover never auto-expands
  // On a fixed-state context, reset preserves the locked state instead of clearing it.
  const reset = () => onChange(hideState ? { ...DEFAULT_FILTERS, state: filters.state } : DEFAULT_FILTERS);

  // The resin filter only appears once the polymer scan has tagged bills (resinOptions non-empty),
  // so no surface shows a control that can only return nothing.
  const showResin = (resinOptions?.length ?? 0) > 0;

  // Count active filters so Reset signals there's something to undo (and disables when clean).
  const activeCount = [
    showState && filters.state,
    filters.status,
    filters.tier,
    filters.instrumentType,
    filters.materialCategories.length > 0,
    filters.polymers.length > 0,
    filters.dimensions.length > 0,
    filters.dateType,
    filters.search,
  ].filter(Boolean).length;

  const stateOptions = Object.entries(STATE_NAMES).map(([abbr, name]) => ({
    value: abbr,
    label: `${abbr} — ${name}`,
  }));

  // The Status / Instrument / Materials / Compliance / Resin controls — shared between the default
  // grid and the collapsible "Filters" panel of the home-explorer layout.
  const secondaryFields = (
    <>
      <Select
        label="Status"
        value={filters.status}
        onChange={v => set({ status: v })}
        options={STATUSES}
        placeholder="All statuses"
      />
      <Select
        label="Level"
        value={filters.tier ?? ''}
        onChange={v => set({ tier: v as TierFilter })}
        options={TIER_OPTIONS.filter(([v]) => v).map(([value, label]) => ({ value, label }))}
        placeholder="All levels"
      />
      <Select
        label="Instrument"
        value={filters.instrumentType}
        onChange={v => set({ instrumentType: v })}
        options={INSTRUMENT_TYPES.map(t => ({ value: t, label: formatInstrumentType(t) }))}
        placeholder="All types"
      />
      <MultiSelect
        label="Materials and products"
        values={filters.materialCategories}
        onChange={v => set({ materialCategories: v })}
        options={MATERIAL_CATEGORIES.map(m => ({
          value: m,
          label: m.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
        }))}
        placeholder="All"
      />
      <MultiSelect
        label="Compliance"
        values={filters.dimensions}
        onChange={v => set({ dimensions: v })}
        options={COMPLIANCE_DIMENSIONS}
        placeholder="Any"
      />
      {showResin && (
        <MultiSelect
          label="Resin / polymer"
          values={filters.polymers}
          onChange={v => set({ polymers: v })}
          options={resinOptions!.map(code => ({ value: code, label: RESIN_NAMES[code] ?? code }))}
          placeholder="Any"
        />
      )}
      <DateFilter
        dateType={filters.dateType}
        dateFrom={filters.dateFrom}
        dateTo={filters.dateTo}
        onChange={patch => set(patch)}
      />
    </>
  );

  // Home-explorer toolbar: one 48px row — Regions · State (only when the US is the selected region) ·
  // Filters popover · Reset, with the host's trailing controls (scope, export) at the right end.
  if (showRegion) {
    const showToolbarState = !hideState && regions.includes('US');
    const pill = 'inline-flex h-8 items-center gap-1.5 rounded-md border border-rule bg-raised px-2.5 text-sm text-ink transition-colors hover:border-ink-subtle';
    return (
      <div className="flex min-h-12 flex-wrap items-center gap-2 py-2">
        {/* Doors layout: the reader's scope is the default filter (product + regions), with Show
            everything in the same row (founder, 2026-12-08). */}
        {DOORS_LAYOUT ? <ScopeControls /> : <RegionFilter selected={regions} onChange={setRegions} variant="toolbar" />}
        {showToolbarState && (
          <div className="relative">
            <select
              value={filters.state}
              onChange={e => set({ state: e.target.value })}
              aria-label="State"
              className={`${pill} appearance-none cursor-pointer pr-7 focus:outline-none focus-visible:ring-2 focus-visible:ring-action [&>option]:bg-raised`}
            >
              <option value="">All states</option>
              {stateOptions.map(o => <option key={o.value} value={o.value}>{STATE_NAMES[o.value]}</option>)}
            </select>
            <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-ink-subtle text-sm" />
          </div>
        )}
        <div className="relative" ref={moreRef}>
          <button
            type="button"
            onClick={() => setShowMore(v => !v)}
            aria-expanded={showMore}
            aria-haspopup="dialog"
            className={pill}
          >
            Filters
            {secondaryActiveCount > 0 && (
              <span className="rounded-md bg-ink text-bg text-xs leading-none px-1.5 py-0.5 tabular-nums">{secondaryActiveCount}</span>
            )}
            <ChevronDownIcon className={`text-ink-subtle text-sm transition-transform ${showMore ? 'rotate-180' : ''}`} />
          </button>
          {showMore && (
            <div
              role="dialog"
              aria-label="Filters"
              className="surface-panel absolute left-0 top-full z-30 mt-1.5 w-[min(40rem,calc(100vw-2rem))] p-4"
            >
              <div className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
                {secondaryFields}
              </div>
              {/* On a phone the toolbar is just Regions · Filters; the trailing actions live here. */}
              {trailing && (
                <div className="mt-4 flex items-center gap-4 border-t border-rule pt-3 sm:hidden">{trailing}</div>
              )}
            </div>
          )}
        </div>
        {(activeCount > 0 || regions.length > 0) && (
          <button
            // Reset clears the facets AND the region selection — the region lives here now, so its
            // reset belongs on this bar too (there's no global region bar on the home page).
            onClick={() => { reset(); if (regions.length) setRegions([]); }}
            className="h-8 px-2 text-sm text-ink-subtle underline-offset-2 transition-colors hover:text-ink hover:underline"
          >
            Reset ({activeCount + (regions.length > 0 ? 1 : 0)})
          </button>
        )}
        {trailing && <div className="ml-auto hidden items-center gap-3 sm:flex">{trailing}</div>}
      </div>
    );
  }

  return (
    <div className="space-y-4 border-y border-ink py-4">
      {/* Search — omitted on the unified Explore surface, which hosts the adaptive search/ask bar. */}
      {!hideSearch && (
        <div className="flex flex-col gap-1">
          <label className="field-label">Search</label>
          <div className="relative">
            <input
              type="text"
              value={filters.search}
              onChange={e => set({ search: e.target.value })}
              placeholder={`Search e.g. ${SEARCH_EXAMPLES[exampleIdx]}`}
              className="w-full rounded-none border-0 border-b border-ink bg-transparent px-0 py-1 text-sm text-ink placeholder-ink-subtle focus:outline-none focus:border-ink pr-8"
            />
            {filters.search && (
              <button
                onClick={() => set({ search: '' })}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-ink-subtle hover:text-ink text-sm leading-none"
                aria-label="Clear search"
              >
                <CloseIcon />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Filter row. Column count tracks how many controls render: State (US only) + Status + Level +
          Instrument + Materials, plus Resin when the polymer scan has data. */}
      <div className={`grid grid-cols-2 gap-3 ${
        { 5: 'md:grid-cols-5', 6: 'md:grid-cols-6', 7: 'md:grid-cols-7' }[
          (showState ? 6 : 5) + (showResin ? 1 : 0)
        ]
      }`}>
        {showState && (
          <Select
            label="State"
            value={filters.state}
            onChange={v => set({ state: v })}
            options={stateOptions}
            placeholder="All states"
          />
        )}
        {secondaryFields}
      </div>

      {/* Reset. (eprOnly — circular-economy relevance — is the product's fixed editorial scope, applied
          by applyBillFilters but not surfaced as a control. enactedOnly/hasLitigation/urgency are also
          enforced if set, but have no UI yet: enacted-only is redundant with the Status select, and the
          litigation filter is held back until active-litigation tracking is wired up.) */}
      <div className="flex justify-end">
        <button
          onClick={reset}
          disabled={activeCount === 0}
          className="rounded border border-rule px-3 py-1 text-meta text-ink-muted transition-colors hover:border-ink hover:text-ink disabled:opacity-40 disabled:hover:border-rule disabled:hover:text-ink-muted"
        >
          Reset{activeCount ? ` (${activeCount})` : ''}
        </button>
      </div>
    </div>
  );
}

/** Apply BillFilterState to a bill list client-side */
import type { BillSummary } from '@/lib/types';
import { fixEncoding } from '@/lib/utils';
import { resolveFacetTerm, billMatchesFacets } from '@/lib/facetTerms';

/** Granularity of a bill's activity date. Prefers the server's date_precision; falls back to deriving
 *  it (older/snapshot rows may lack the field): a Jan-1 status_date with no last_action_date is the
 *  year-only foreign placeholder. Exported so a row renderer can qualify such dates as "YYYY (year)". */
export function billDatePrecision(b: BillSummary): 'day' | 'year' {
  if (b.date_precision === 'day' || b.date_precision === 'year') return b.date_precision;
  if (b.last_action_date) return 'day';
  const sd = b.status_date ?? '';
  return sd.slice(5) === '01-01' ? 'year' : 'day';
}

/** Lowercase and drop everything but letters+digits — for comparing bill numbers whose separators
 *  vary by source ("SB-707" / "SB 707" / "sb707" all squash to "sb707"). */
const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Bill numbers are stored inconsistently across adapters ("SB-349" but "HB6053"), so match them with
 *  separators stripped from both sides — otherwise the "SB 707" the search placeholder advertises finds
 *  nothing and only the exact hyphenated spelling works. Needs 2+ significant chars so a query of pure
 *  punctuation can't squash to "" and match every numbered bill. */
function matchesBillNumber(b: BillSummary, query: string): boolean {
  if (!b.bill_number) return false;
  const q = squash(query);
  if (q.length < 2) return false;
  // "NY A3058C" — how alerts and citations print a bill — must find it too, so also try the number
  // with its jurisdiction code in front.
  return squash(b.bill_number).includes(q) || squash(`${b.state ?? ''}${b.bill_number}`).includes(q);
}

/** Does a bill match the keyword on its literal text (title / summary / bill number)? The facet bridge
 *  in applyBillFilters is the separate, tag-based path — callers that need to tell the two apart (e.g.
 *  the homepage's "N laws matched on the tag alone" notice) use this for the literal half. */
export function matchesKeywordText(b: BillSummary, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return fixEncoding(b.title).toLowerCase().includes(q)
    || fixEncoding(b.short_title).toLowerCase().includes(q)
    || fixEncoding(b.ai_summary).toLowerCase().includes(q)
    || matchesBillNumber(b, q)
    || matchesJurisdictionName(b, q);
}

// A place name typed into the box ("France", "United States", "California") means that jurisdiction's
// laws, not laws whose title happens to mention it. Prefix match on the name only, from 3 characters,
// so "can" doesn't pull in every Canadian statute while someone types "cans".
function matchesJurisdictionName(b: BillSummary, q: string): boolean {
  if (q.length < 3) return false;
  const names = [b.region ? regionLabel(b.region) : '', b.region === 'US' ? STATE_NAMES[b.state] ?? '' : ''];
  return names.some(n => n && n.toLowerCase().startsWith(q) && q.length >= Math.min(n.length, 4));
}

export function applyBillFilters(bills: BillSummary[], f: BillFilterState): BillSummary[] {
  // Resolved once per call, not per bill — the box re-filters on every keystroke over the whole
  // loaded corpus. null when the term names no facet (the common case).
  const searchFacets = f.search ? resolveFacetTerm(f.search) : null;
  // Selected categories expanded to include their drifted synonyms (see CATEGORY_ALIASES), also once
  // per call. null when no material filter is active.
  const materialValues = f.materialCategories.length
    ? new Set(f.materialCategories.flatMap(categoryMatchValues))
    : null;
  return bills.filter(b => {
    if (f.eprOnly && !b.ce_relevant) return false;
    if (f.enactedOnly && b.status?.toLowerCase() !== 'enacted') return false;
    if (f.state && b.state !== f.state) return false;
    // The state select lists US states only. Albania's rows carry state "AL" and Canada's "CA", the same
    // letters as Alabama and California, so a state filter keeps US rows.
    if (f.state && f.state in STATE_NAMES && b.region !== 'US') return false;
    if (f.status && b.status?.toLowerCase() !== f.status.toLowerCase()) return false;
    if (f.tier && tierOf(b.region, b.state) !== f.tier) return false;
    // Match the instrument anywhere in the law's set (primary + secondary), not just the primary.
    if (f.instrumentType && !(b.instrument_types ?? (b.instrument_type ? [b.instrument_type] : [])).includes(f.instrumentType)) return false;
    if (f.urgency && b.urgency?.toLowerCase() !== f.urgency.toLowerCase()) return false;
    if (materialValues && !(b.material_categories ?? []).some(m => materialValues.has(m))) return false;
    // Resin filter: keep bills naming ANY of the selected resins (OR), mirroring material categories.
    if (f.polymers.length &&
        !f.polymers.some(p => (b.polymers ?? []).includes(p))) return false;
    // Search by date (§9). ISO YYYY-MM-DD strings compare lexicographically, so string < / > is a
    // correct date comparison. Mirrors the server-side §9b semantics for parity.
    if (f.dateType && (f.dateFrom || f.dateTo)) {
      if (f.dateType === 'effective') {
        const d = b.effective_date;                 // day-precise, or null when not extracted
        if (!d) return false;
        if (f.dateFrom && d < f.dateFrom) return false;
        if (f.dateTo && d > f.dateTo) return false;
      } else {
        // Activity date: coalesce(last_action_date, status_date). Year-only rows match on year overlap
        // so a mid-year range still includes a bill dated only to that year.
        const activity = b.last_action_date ?? b.status_date ?? null;
        if (!activity) return false;
        if (billDatePrecision(b) === 'year') {
          const y = (b.status_date ?? '').slice(0, 4);
          if (f.dateFrom && y < f.dateFrom.slice(0, 4)) return false;
          if (f.dateTo && y > f.dateTo.slice(0, 4)) return false;
        } else {
          if (f.dateFrom && activity < f.dateFrom) return false;
          if (f.dateTo && activity > f.dateTo) return false;
        }
      }
    }
    if (f.search) {
      const textual = matchesKeywordText(b, f.search);
      // Keyword → facet bridge: when the term names a material / instrument / resin, bills tagged with
      // it count as matches even though the English string never appears in their title or summary.
      // Without this, non-English law is unfindable by the obvious word (China's textile-covering
      // circular-economy statutes have Chinese titles), and framework-titled English law hides too.
      // Union only — this widens the result set, never narrows it. See lib/facetTerms.
      if (!textual && !(searchFacets && billMatchesFacets(b, searchFacets))) return false;
    }
    return true;
  });
}

/** Distinct resin codes present across a bill set, ordered by the canonical RESIN_NAMES list, for
 *  feeding BillFilters' `resinOptions`. Empty when no bill carries polymers (pre-scan) → filter hidden. */
export function resinOptionsFromBills(bills: BillSummary[]): string[] {
  const present = new Set<string>();
  for (const b of bills) for (const code of b.polymers ?? []) present.add(code);
  return Object.keys(RESIN_NAMES).filter(code => present.has(code));
}

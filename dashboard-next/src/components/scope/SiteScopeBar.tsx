'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { RegionFilter, regionLabel } from '@/components/insights/RegionFilter';
import { ChevronDownIcon } from '@/components/ui/icons';
import { STATE_NAMES } from '@/lib/utils';
import { isEmptyScope, withRegions, type Scope } from '@/lib/scope';
import { STREAMS, STREAM_KEYS, streamLabel, streamMaterials, type Stream } from '@/lib/producerProfile';
import { useDoor } from '@/lib/doorChoice';
import { track } from '@/lib/analytics';
import { useScope } from './ScopeContext';
import { formatMaterial } from './ScopeOnboarding';

/**
 * The doors layout's one filter, shown inline on every page that reads the scope (lib/doors
 * readsScope): what you make and where you sell it, each editable in place, plus the full editor and
 * the "Show everything" opt-out. Explore puts the same controls in its filter row (ScopeControls). It replaces both the global region bar and the old scope strip; the
 * region picker here IS the site's region filter (ScopeRegionBridge).
 */
export function SiteScopeBar({ inline = false, onEdit }: { inline?: boolean; onEdit?: () => void } = {}) {
  const { ready, scope, scoped, setScoped, updateScope, openEditor } = useScope();
  const Strip = inline ? InlineStrip : BarStrip;
  const door = useDoor();
  const pathname = usePathname();
  if (!ready) return null;

  const empty = isEmptyScope(scope);
  // The home page's doors are the invitation for a first visit; the bar there would be a second one.
  if (empty && (pathname === '/' || pathname === '')) return null;

  const edit = () => {
    track('cta_click', { entry_source: inline ? 'scope_inline_edit' : 'scope_bar_edit' });
    if (onEdit) onEdit();
    else openEditor(door ? 'door' : 'edit', door ?? undefined);
  };

  // Scope set but switched off: say so, with the way back.
  if (!scoped && !empty) {
    return (
      <Strip>
        <span className="text-ink-subtle">
          Showing everything. Your products and markets: <span className="font-medium text-ink">{scopeSummary(scope)}</span>
        </span>
        <button onClick={() => setScoped(true)} className="text-action hover:underline">
          Show my products and markets
        </button>
      </Strip>
    );
  }

  const sole = scope.regions.length === 1 ? scope.regions[0] : null;
  const states = scope.states.length
    ? scope.states.length <= 3
      ? scope.states.map(s => STATE_NAMES[s] ?? s).join(', ')
      : `${scope.states.length} US states`
    : '';

  return (
    <Strip>
      <span className="text-xs text-ink-subtle">{empty ? 'Filter by' : 'Your products and markets'}</span>
      <ProductFilter
        scope={scope}
        onChange={streams => {
          track('scope_bar_change', { field: 'product', count: streams.length });
          updateScope(withStreams(scope, streams));
        }}
      />
      <RegionFilter
        variant="toolbar"
        selected={scope.regions}
        onChange={r => {
          track('scope_bar_change', { field: 'regions', count: r.length });
          updateScope(withRegions(scope, r));
        }}
      />
      {states && <span className="text-xs text-ink-muted">{states}</span>}
      <span className="flex items-center gap-2 text-xs">
        <button onClick={edit} className="text-action hover:underline">
          {empty ? 'Add products and markets' : 'Edit'}
        </button>
        {!empty && (
          <>
            <span className="text-rule" aria-hidden>|</span>
            <button onClick={() => setScoped(false)} className="text-ink-subtle hover:text-ink-muted">
              Show everything
            </button>
          </>
        )}
      </span>
      {sole && sole !== 'US' && (
        <Link href={profileHref(sole)} className="text-sm text-action hover:underline sm:ml-auto">
          {regionLabel(sole)} profile →
        </Link>
      )}
    </Strip>
  );
}

/**
 * The scope as filter controls, for a page's own filter row (Explore): the product and region pickers
 * set to the scope as the default filters, and Show everything / Show my scope in the same row.
 * Changing a picker updates the saved scope, as in the inline bar.
 */
export function ScopeControls() {
  const { ready, scope, scoped, setScoped, updateScope } = useScope();
  if (!ready) return null;
  const empty = isEmptyScope(scope);
  const off = !scoped && !empty;
  return (
    <>
      <ProductFilter
        scope={off ? { ...scope, streams: [], materials: [] } : scope}
        onChange={streams => {
          track('scope_bar_change', { field: 'product', count: streams.length, where: 'explore' });
          updateScope(withStreams(scope, streams));
        }}
      />
      <RegionFilter
        variant="toolbar"
        selected={off ? [] : scope.regions}
        onChange={r => {
          track('scope_bar_change', { field: 'regions', count: r.length, where: 'explore' });
          updateScope(withRegions(scope, r));
        }}
      />
      {!empty && (
        scoped ? (
          <button type="button" onClick={() => setScoped(false)} className="text-sm text-ink-subtle hover:text-ink-muted">
            Show everything
          </button>
        ) : (
          <button type="button" onClick={() => setScoped(true)} className="text-sm text-action hover:underline">
            Show my products and markets
          </button>
        )
      )}
    </>
  );
}

function BarStrip({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-b border-rule bg-raised">
      <div className="w-full flex flex-wrap items-center gap-x-3 gap-y-1.5 py-2 text-sm">
        {children}
      </div>
    </div>
  );
}

/** The same controls in the page body (Producer Check, Design Guide), where the scope is the page's
 *  own question rather than a site-wide filter. */
function InlineStrip({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-lg border border-rule bg-raised px-3 py-2 text-sm">
      {children}
    </div>
  );
}

function profileHref(code: string): string {
  const c = code.toLowerCase();
  return `/jurisdictions/${c}/${c}/`;
}

/** Streams replaced, keeping any single materials the reader added on top in the full editor. */
function withStreams(scope: Scope, streams: Stream[]): Scope {
  const oldImplied = streamMaterials(scope.streams);
  const extras = scope.materials.filter(m => !oldImplied.includes(m));
  const implied = streamMaterials(streams);
  return { ...scope, streams, materials: [...implied, ...extras.filter(m => !implied.includes(m))] };
}

export function productSummary(scope: Scope): string {
  const implied = streamMaterials(scope.streams);
  const names = [...scope.streams.map(streamLabel), ...scope.materials.filter(m => !implied.includes(m)).map(formatMaterial)];
  if (names.length === 0) return 'All products';
  if (names.length <= 2) return names.join(', ');
  return `${names[0]} +${names.length - 1}`;
}

export function regionSummary(scope: Scope): string {
  const names = [
    ...scope.regions.filter(r => r !== 'US' || scope.states.length === 0).map(regionLabel),
    ...scope.states.map(s => STATE_NAMES[s] ?? s),
  ];
  if (names.length === 0) return 'every region';
  if (names.length <= 3) return names.join(', ');
  return `${names.slice(0, 2).join(', ')} +${names.length - 2}`;
}

/** regionSummary for use after "in": "in the United States", "in the EU", "in France". */
export function inRegions(scope: Scope): string {
  const r = regionSummary(scope);
  return /^(United States|European Union|United Kingdom|Netherlands|Philippines)\b/.test(r) ? `the ${r}` : r;
}

function scopeSummary(scope: Scope): string {
  return `${productSummary(scope)} · ${regionSummary(scope)}`;
}

/** The product picker: the Producer Check's streams, multi-select, styled like the region pill. */
function ProductFilter({ scope, onChange }: { scope: Scope; onChange: (s: Stream[]) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const selected = scope.streams;
  const toggle = (s: Stream) => onChange(selected.includes(s) ? selected.filter(x => x !== s) : [...selected, s]);
  const summary = productSummary(scope);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Product: ${summary}`}
        className="inline-flex h-8 min-w-[9rem] max-w-[20rem] items-center rounded-md border border-rule bg-raised pl-2.5 pr-7 text-left text-sm text-ink transition-colors hover:border-ink-subtle"
      >
        <span className="truncate">{summary}</span>
      </button>
      <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-sm text-ink-subtle" />
      {open && (
        <div role="listbox" aria-multiselectable className="absolute left-0 z-30 mt-1 max-h-80 w-max min-w-full overflow-y-auto rounded-md border border-rule bg-raised p-1 shadow-pop">
          <Option on={selected.length === 0} round onClick={() => onChange([])}>All products</Option>
          <div className="my-1 border-t border-rule" />
          {STREAM_KEYS.map(s => (
            <Option key={s} on={selected.includes(s)} onClick={() => toggle(s)}>{STREAMS[s].label}</Option>
          ))}
        </div>
      )}
    </div>
  );
}

function Option({ on, round, onClick, children }: { on: boolean; round?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      role="option"
      aria-selected={on}
      onClick={onClick}
      className={`flex w-full items-center gap-2 whitespace-nowrap rounded px-2 py-1.5 text-left text-sm hover:bg-bg ${on ? 'font-medium text-ink' : 'text-ink-muted'}`}
    >
      <span className={`flex h-4 w-4 shrink-0 items-center justify-center border text-xs ${round ? 'rounded-full' : 'rounded'} ${on ? 'border-ink bg-ink text-bg' : 'border-rule'}`}>
        {on ? '✓' : ''}
      </span>
      {children}
    </button>
  );
}

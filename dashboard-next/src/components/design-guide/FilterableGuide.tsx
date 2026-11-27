'use client';
/**
 * The members' Design Guide: packaging design obligations from law, filterable by material, format
 * and market. Each principle splits into GENERAL obligations (apply to all packaging the law covers)
 * and SPECIFIC ones (limited to the materials or formats you picked, or to some material or format
 * when nothing is picked). Replaces the static HTML guide, retired 2026-11.
 *
 * Filters live in the URL query (?m=plastic&f=cup&j=US-CA,FR) so a filtered view is a shareable
 * link. Printing expands every list so a saved PDF holds the whole selection.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { PrincipleIcon } from './leverVisuals';
import { CostPanel, CostStats } from './CostPanel';
import { lawName } from './lawName';
import { track } from '@/lib/analytics';
import {
  fetchGuide,
  jurisdictionLabel,
  GuideAccessError,
  type GuideFilters,
  type GuideLever,
  type GuideResponse,
  type GuideSignal,
} from '@/lib/designGuide';

type GetToken = () => Promise<string | null>;

// Same reading order and names as the teaser deck.
const LEVER_ORDER = [
  'reuse_refill', 'source_reduction', 'design_for_recycling', 'recycled_content', 'compostability',
  'material_restriction', 'toxics_elimination', 'labeling_marking', 'repairability_durability',
];
const LEVER_NAME: Record<string, string> = {
  reuse_refill: 'Design for Reuse & Refill',
  repairability_durability: 'Design for Repairability & Durability',
  source_reduction: 'Design for Reduction',
  design_for_recycling: 'Design for Recycling',
  recycled_content: 'Recycled Content',
  compostability: 'Design for Regeneration',
  material_restriction: 'Material Restrictions',
  toxics_elimination: 'Toxics Elimination',
  labeling_marking: 'Labeling & Marking',
};
const OBLIGATION: Record<string, { label: string; cls: string }> = {
  banned: { label: 'Prohibited', cls: 'text-urgency-high border-urgency-high/40' },
  required: { label: 'Required', cls: 'text-text-primary border-border-default' },
  penalized: { label: 'Fee-penalized', cls: 'text-urgency-medium border-urgency-medium/40' },
  rewarded: { label: 'Fee-advantaged', cls: 'text-green-accent border-green-accent/40' },
  exempted: { label: 'Exemption available', cls: 'text-text-secondary border-border-default' },
  named: { label: 'Referenced', cls: 'text-text-muted border-border-default' },
};
const PREVIEW = 4;

const EMPTY: GuideFilters = { materials: [], forms: [], markets: [], lawStatus: 'enacted', reviewedOnly: false };

function readUrl(): GuideFilters {
  if (typeof window === 'undefined') return EMPTY;
  const q = new URLSearchParams(window.location.search);
  const list = (k: string) => (q.get(k) || '').split(',').filter(Boolean);
  return {
    materials: list('m'),
    forms: list('f'),
    markets: list('j'),
    lawStatus: q.get('law') === 'all' ? 'all' : 'enacted',
    reviewedOnly: q.get('reviewed') === '1',
  };
}

function writeUrl(f: GuideFilters) {
  const q = new URLSearchParams(window.location.search);
  const set = (k: string, v: string) => (v ? q.set(k, v) : q.delete(k));
  set('m', f.materials.join(','));
  set('f', f.forms.join(','));
  set('j', f.markets.join(','));
  set('law', f.lawStatus === 'all' ? 'all' : '');
  set('reviewed', f.reviewedOnly ? '1' : '');
  q.delete('checkout');
  const s = q.toString();
  window.history.replaceState(null, '', `${window.location.pathname}${s ? `?${s}` : ''}`);
}

function formatThreshold(value: number, unit: string | null): string {
  const u = (unit || '').replace(/_/g, ' ').trim();
  if (/year|date|deadline/i.test(u) || (Number.isInteger(value) && value >= 1990 && value <= 2100)) {
    return `by ${value}`;
  }
  return `${value.toLocaleString()}${u ? ` ${u}` : ''}`;
}

const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

/** True when the obligation text already states the threshold ("minimum two trips" + threshold 2), so
 *  the parenthetical would only repeat it (Copy Principles #9). */
function statesThreshold(action: string | null, value: number): boolean {
  if (!action) return false;
  const a = action.toLowerCase();
  const forms = [String(value), value.toLocaleString('en')].map(x => x.replace(/[.,]/g, '\\$&'));
  if (new RegExp(`(^|[^\\d.,])(${forms.join('|')})(?!\\d)`).test(a)) return true;
  const word = Number.isInteger(value) ? NUMBER_WORDS[value] : undefined;
  return word ? new RegExp(`\\b${word}\\b`).test(a) : false;
}

/** The reviewed split under the coverage row. Templated so every case reads true: none reviewed, all
 *  reviewed, or a mix (the old "N reviewed; the rest are…" broke when N was the total). */
function reviewedLine(reviewed: number, total: number): string {
  if (total === 0) return '';
  if (reviewed >= total) return total === 1 ? 'Reviewed.' : `All ${total.toLocaleString()} reviewed.`;
  if (reviewed === 0) return 'All auto-classified; none reviewed yet.';
  return `${reviewed.toLocaleString()} reviewed · ${(total - reviewed).toLocaleString()} auto-classified.`;
}

const plural = (n: number, one: string, many: string) => `${n.toLocaleString()} ${n === 1 ? one : many}`;

function toggle(list: string[], v: string) {
  return list.includes(v) ? list.filter(x => x !== v) : [...list, v];
}

export function FilterableGuide({ getToken, onOpenBill }: { getToken: GetToken; onOpenBill: (id: number) => void }) {
  const [filters, setFilters] = useState<GuideFilters>(EMPTY);
  const [ready, setReady] = useState(false);
  const [data, setData] = useState<GuideResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [printing, setPrinting] = useState(false);

  useEffect(() => {
    setFilters(readUrl());
    setReady(true);
  }, []);

  useEffect(() => {
    const before = () => setPrinting(true);
    const after = () => setPrinting(false);
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    writeUrl(filters);
    let alive = true;
    setLoading(true);
    setError('');
    fetchGuide(getToken, filters)
      .then(d => alive && setData(d))
      .catch(e => alive && setError(e instanceof GuideAccessError ? e.message : 'Could not load the guide.'))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [filters, ready, getToken]);

  const update = useCallback((patch: Partial<GuideFilters>, event?: string) => {
    setFilters(f => ({ ...f, ...patch }));
    if (event) track('design_guide_filter', { filter: event });
  }, []);

  const levers = useMemo(() => {
    const byKey = new Map((data?.levers ?? []).map(l => [l.lever, l]));
    return LEVER_ORDER.map(k => byKey.get(k)).filter((l): l is GuideLever => Boolean(l));
  }, [data]);

  const matLabel = useMemo(() => new Map((data?.facets.materials ?? []).map(f => [f.key, f.label])), [data]);
  const formLabel = useMemo(() => new Map((data?.facets.forms ?? []).map(f => [f.key, f.label])), [data]);
  const selectionLabel = [...filters.materials.map(m => matLabel.get(m) ?? m), ...filters.forms.map(f => formLabel.get(f) ?? f)]
    .join(', ');
  const anyFilter = filters.materials.length + filters.forms.length + filters.markets.length > 0;

  return (
    <div className="space-y-6">
      {/* ── Coverage ── stat row first (it answers "how much is here"), then the filters that move it. */}
      {data && (
        <div className="space-y-1">
          <p className="text-body text-text-secondary">
            <span className="text-text-primary font-semibold">{data.coverage.signals.toLocaleString()}</span>{' '}
            {data.coverage.signals === 1 ? 'obligation' : 'obligations'} ·{' '}
            <span className="text-text-primary font-semibold">{data.coverage.laws.toLocaleString()}</span>{' '}
            {filters.lawStatus === 'enacted'
              ? (data.coverage.laws === 1 ? 'law' : 'laws')
              : (data.coverage.laws === 1 ? 'measure' : 'measures')} ·{' '}
            <span className="text-text-primary font-semibold">{data.coverage.jurisdictions}</span>{' '}
            {data.coverage.jurisdictions === 1 ? 'region' : 'regions'}
            {loading && <span className="text-text-muted"> · Updating…</span>}
          </p>
          <p className="text-meta text-text-muted">
            Every obligation cites its source clause. {reviewedLine(data.coverage.reviewed, data.coverage.signals)}
          </p>
          {(filters.markets.length > 0 || selectionLabel) && (
            <p className="text-meta text-text-muted">
              Filtered to: {[...filters.markets.map(jurisdictionLabel), selectionLabel].filter(Boolean).join(' · ')}
            </p>
          )}
        </div>
      )}

      {/* ── Filters ── */}
      <section className="rounded-xl border border-border-default bg-bg-secondary p-4 sm:p-5 space-y-4 print:hidden">
        <div className="space-y-1 text-xs text-text-secondary">
          <p className="text-text-primary text-sm">Filter by material, format and region.</p>
          <p><span className="font-semibold text-text-primary">General:</span> applies to all covered packaging</p>
          <p><span className="font-semibold text-text-primary">Specific:</span> applies only to your selection</p>
        </div>
        <ChipRow
          label="Material"
          options={(data?.facets.materials ?? []).filter(f => f.count > 0 || filters.materials.includes(f.key))}
          selected={filters.materials}
          onToggle={k => update({ materials: toggle(filters.materials, k) }, 'material')}
        />
        <ChipRow
          label="Format"
          options={(data?.facets.forms ?? []).filter(f => f.count > 0 || filters.forms.includes(f.key))}
          selected={filters.forms}
          onToggle={k => update({ forms: toggle(filters.forms, k) }, 'form')}
        />
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-meta uppercase tracking-wider text-text-muted w-20 shrink-0">Regions</span>
          {filters.markets.map(m => (
            <button
              key={m}
              onClick={() => update({ markets: filters.markets.filter(x => x !== m) }, 'market')}
              className="rounded-full border border-green-accent bg-green-dark/20 px-3 py-1 text-xs text-text-primary"
              aria-label={`Remove ${jurisdictionLabel(m)}`}
            >
              {jurisdictionLabel(m)} ×
            </button>
          ))}
          <select
            value=""
            onChange={e => e.target.value && update({ markets: [...filters.markets, e.target.value] }, 'market')}
            className="rounded-lg border border-border-default bg-bg-primary px-2 py-1 text-xs text-text-secondary"
            aria-label="Add a region"
          >
            <option value="">{filters.markets.length ? '+ Add region' : 'All regions'}</option>
            {(data?.facets.jurisdictions ?? [])
              .filter(j => !filters.markets.includes(j.code))
              .sort((a, b) => jurisdictionLabel(a.code).localeCompare(jurisdictionLabel(b.code)))
              .map(j => (
                <option key={j.code} value={j.code}>
                  {jurisdictionLabel(j.code)} ({j.count})
                </option>
              ))}
          </select>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border-default pt-3 text-xs text-text-secondary">
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={filters.lawStatus === 'enacted'}
              onChange={e => update({ lawStatus: e.target.checked ? 'enacted' : 'all' }, 'law_status')}
            />
            Enacted laws only
          </label>
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={filters.reviewedOnly}
              onChange={e => update({ reviewedOnly: e.target.checked }, 'reviewed_only')}
            />
            Reviewed only
          </label>
          <span className="flex-1" />
          {anyFilter && (
            <button onClick={() => update({ materials: [], forms: [], markets: [] }, 'clear')} className="hover:text-text-primary">
              Clear filters
            </button>
          )}
          <button onClick={() => window.print()} className="text-green-accent hover:opacity-80">
            Print / save PDF
          </button>
        </div>
      </section>

      {data?.costs && data.costs.markets.length > 0 && (
        <p className="text-text-secondary text-sm print:hidden">
          <CostStats costs={data.costs} />
          <a href="#costs" className="ml-2 text-green-accent hover:opacity-80">
            See costs ↓
          </a>
        </p>
      )}
      {!data && loading && <p className="text-text-muted text-body">Loading the guide…</p>}
      {error && <p className="text-urgency-high text-body">{error}</p>}
      {data && levers.length === 0 && !loading && (
        <p className="text-text-secondary text-body">No obligations match this selection. Remove a filter to widen it.</p>
      )}

      {/* ── Principles ── */}
      {levers.map(l => (
        <LeverSection
          key={l.lever}
          lever={l}
          selectionLabel={selectionLabel}
          matLabel={matLabel}
          formLabel={formLabel}
          expandAll={printing}
          onOpenBill={onOpenBill}
        />
      ))}

      {/* ── Cost exposure ── */}
      {data?.costs && levers.length > 0 && (
        <CostPanel costs={data.costs} marketsSelected={filters.markets.length > 0} expandAll={printing} onOpenBill={onOpenBill} />
      )}
    </div>
  );
}

/** Which markets' fees this principle moves: `penalized` obligations raise a producer's EPR fee
 *  (malus), `rewarded` ones lower it (bonus). */
function FeeEffect({ lever }: { lever: GuideLever }) {
  const all = [...lever.general, ...lever.specific];
  const label = (code: string) => (code === 'EU' ? 'EU' : jurisdictionLabel(code));
  const where = (t: string) => [...new Set(all.filter(s => s.obligation_type === t).map(s => label(s.jurisdiction)))].sort();
  const up = where('penalized');
  const down = where('rewarded');
  if (!up.length && !down.length) return null;
  const list = (xs: string[]) => (xs.length > 5 ? `${xs.slice(0, 5).join(', ')} +${xs.length - 5}` : xs.join(', '));
  return (
    <div className="text-xs text-text-secondary mt-1 space-y-0.5">
      {up.length > 0 && (
        <p><span className="text-urgency-medium">Higher fees</span> for non-compliance in: {list(up)}</p>
      )}
      {down.length > 0 && (
        <p><span className="text-green-accent">Lower fees</span> in: {list(down)}</p>
      )}
    </div>
  );
}

function ChipRow({
  label,
  options,
  selected,
  onToggle,
}: {
  label: string;
  options: { key: string; label: string; count: number }[];
  selected: string[];
  onToggle: (k: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-meta uppercase tracking-wider text-text-muted w-20 shrink-0">{label}</span>
      {options.map(o => {
        const on = selected.includes(o.key);
        return (
          <button
            key={o.key}
            onClick={() => onToggle(o.key)}
            aria-pressed={on}
            className={`rounded-full border px-3 py-1 text-xs transition-colors ${
              on
                ? 'border-green-accent bg-green-dark/20 text-text-primary'
                : 'border-border-default text-text-secondary hover:border-text-muted'
            }`}
          >
            {o.label} <span className="text-text-muted">{o.count}</span>
          </button>
        );
      })}
    </div>
  );
}

function LeverSection({
  lever,
  selectionLabel,
  matLabel,
  formLabel,
  expandAll,
  onOpenBill,
}: {
  lever: GuideLever;
  selectionLabel: string;
  matLabel: Map<string, string>;
  formLabel: Map<string, string>;
  expandAll: boolean;
  onOpenBill: (id: number) => void;
}) {
  return (
    <section className="rounded-2xl border border-border-default bg-bg-secondary overflow-hidden break-inside-avoid-page">
      <header className="flex items-start gap-3 border-b border-border-default bg-green-dark/10 px-5 py-4">
        <span className="mt-0.5 rounded-lg bg-green-dark/30 p-2 text-green-accent">
          <PrincipleIcon lever={lever.lever} className="text-lg" />
        </span>
        <div className="min-w-0">
          <h3 className="font-serif text-xl text-text-primary">{LEVER_NAME[lever.lever] ?? lever.lever}</h3>
          <p className="text-text-secondary text-sm">
            {lever.statement} · {plural(lever.laws, 'law', 'laws')} · {plural(lever.jurisdictions.length, 'region', 'regions')}
          </p>
          <FeeEffect lever={lever} />
        </div>
      </header>
      <div className="grid gap-px bg-border-default md:grid-cols-2">
        <SignalBlock
          title="General"
          caption="Applies to all covered packaging"
          signals={lever.general}
          showTags={false}
          matLabel={matLabel}
          formLabel={formLabel}
          expandAll={expandAll}
          onOpenBill={onOpenBill}
        />
        <SignalBlock
          title={selectionLabel ? `Specific to ${selectionLabel}` : 'Specific to a material or format'}
          caption={selectionLabel ? 'Applies only to your selection' : 'Applies only to the tagged materials or formats'}
          signals={lever.specific}
          showTags
          matLabel={matLabel}
          formLabel={formLabel}
          expandAll={expandAll}
          onOpenBill={onOpenBill}
        />
      </div>
    </section>
  );
}

function SignalBlock({
  title,
  caption,
  signals,
  showTags,
  matLabel,
  formLabel,
  expandAll,
  onOpenBill,
}: {
  title: string;
  caption: string;
  signals: GuideSignal[];
  showTags: boolean;
  matLabel: Map<string, string>;
  formLabel: Map<string, string>;
  expandAll: boolean;
  onOpenBill: (id: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const shown = open || expandAll ? signals : signals.slice(0, PREVIEW);
  return (
    <div className="bg-bg-secondary p-5 space-y-3">
      <div>
        <h4 className="text-sm font-semibold text-text-primary">
          {title} <span className="text-text-muted font-normal">({signals.length})</span>
        </h4>
        <p className="text-meta text-text-muted">{caption}</p>
      </div>
      {signals.length === 0 ? (
        <p className="text-sm text-text-muted">None for this selection.</p>
      ) : (
        <ul className="space-y-3">
          {shown.map(s => (
            <SignalRow key={s.id} s={s} showTags={showTags} matLabel={matLabel} formLabel={formLabel} expandAll={expandAll} onOpenBill={onOpenBill} />
          ))}
        </ul>
      )}
      {signals.length > PREVIEW && !expandAll && (
        <button onClick={() => setOpen(o => !o)} className="text-xs text-green-accent hover:opacity-80 print:hidden">
          {open ? 'Show fewer' : `Show all ${signals.length}`}
        </button>
      )}
    </div>
  );
}

function SignalRow({
  s,
  showTags,
  matLabel,
  formLabel,
  expandAll,
  onOpenBill,
}: {
  s: GuideSignal;
  showTags: boolean;
  matLabel: Map<string, string>;
  formLabel: Map<string, string>;
  expandAll: boolean;
  onOpenBill: (id: number) => void;
}) {
  const ob = OBLIGATION[s.obligation_type] ?? OBLIGATION.named;
  const tags = showTags ? [...s.materials.map(m => matLabel.get(m) ?? m), ...s.forms.map(f => formLabel.get(f) ?? f)] : [];
  const enacted = s.law_status === 'enacted' || s.law_status === 'signed';
  return (
    <li className="text-sm leading-relaxed">
      <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
        <span className={`rounded-full border px-2 py-px text-[11px] ${ob.cls}`}>{ob.label}</span>
        {tags.map(t => (
          <span key={t} className="rounded-full bg-bg-primary px-2 py-px text-[11px] text-text-secondary">
            {t}
          </span>
        ))}
        {s.review_status !== 'unreviewed' && (
          <span className="text-[11px] text-green-accent" title="Reviewed against the law text">
            ✓ reviewed
          </span>
        )}
      </div>
      <p className="text-text-primary">
        {s.action}
        {s.threshold_value != null && !statesThreshold(s.action, s.threshold_value) && (
          <span className="text-text-muted"> ({formatThreshold(s.threshold_value, s.threshold_unit)})</span>
        )}
      </p>
      <div className="text-xs text-text-muted">
        {jurisdictionLabel(s.jurisdiction)} ·{' '}
        <button
          onClick={() => onOpenBill(s.bill_id)}
          title={s.bill_title ?? undefined}
          className="underline decoration-dotted hover:text-text-primary text-left"
        >
          {lawName(s)}
        </button>
        {!enacted && s.law_status && <> · {s.law_status}</>}
      </div>
      {s.excerpt && (
        <details open={expandAll} className="mt-1 text-xs text-text-secondary">
          <summary className="cursor-pointer text-text-muted print:hidden">Source text</summary>
          <blockquote className="mt-1 border-l-2 border-border-default pl-2 italic">“{s.excerpt}”</blockquote>
        </details>
      )}
    </li>
  );
}

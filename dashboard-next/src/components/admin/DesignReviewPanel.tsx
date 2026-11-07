'use client';
/**
 * Admin queue for the Design Guide (bill_design_signal). Approve, correct or reject each design
 * obligation against its quoted source, fix its packaging tags, or approve everything on the page.
 * Reviews survive re-synthesis (rows are upserted on a stable signal_key) and show as "reviewed" in
 * the members' guide. Backend: app/api/admin_design.py.
 */
import { useCallback, useEffect, useState } from 'react';
import {
  bulkReviewDesignSignals,
  fetchDesignSignals,
  jurisdictionLabel,
  patchDesignSignal,
  type AdminDesignPage,
  type AdminDesignQuery,
  type AdminDesignSignal,
  type DesignSignalPatch,
} from '@/lib/designGuide';

type GetToken = () => Promise<string | null>;

const LEVERS = [
  'design_for_recycling', 'recycled_content', 'reuse_refill', 'source_reduction', 'compostability',
  'material_restriction', 'toxics_elimination', 'labeling_marking', 'repairability_durability',
];
const PAGE = 50;

const inputCls = 'rounded-lg border border-border-default bg-bg-primary px-2 py-1 text-xs text-text-primary';

export function DesignReviewPanel({ getToken }: { getToken: GetToken }) {
  const [query, setQuery] = useState<AdminDesignQuery>({
    review_status: 'unreviewed', domain: 'packaging', law_status: 'enacted', offset: 0, limit: PAGE,
  });
  const [page, setPage] = useState<AdminDesignPage | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setError('');
    try {
      setPage(await fetchDesignSignals(getToken, query));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load signals.');
    }
  }, [getToken, query]);

  useEffect(() => {
    load();
  }, [load]);

  const set = (patch: Partial<AdminDesignQuery>) => setQuery(q => ({ ...q, offset: 0, ...patch }));

  const replace = (row: AdminDesignSignal) =>
    setPage(p => (p ? { ...p, items: p.items.map(i => (i.id === row.id ? row : i)) } : p));

  async function bulk(status: 'approved' | 'rejected') {
    if (!page?.items.length) return;
    if (!window.confirm(`Mark all ${page.items.length} signals on this page as ${status}?`)) return;
    setBusy(true);
    try {
      await bulkReviewDesignSignals(getToken, page.items.map(i => i.id), status);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Bulk update failed.');
    } finally {
      setBusy(false);
    }
  }

  const offset = query.offset ?? 0;
  return (
    <section className="rounded-xl border border-border-default bg-bg-secondary p-5 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-serif text-lg text-text-primary">Design guide review</h2>
        {page && (
          <p className="text-xs text-text-muted">
            {page.counts.approved} approved · {page.counts.corrected} corrected · {page.counts.rejected} rejected ·{' '}
            {page.counts.unreviewed} unreviewed (all domains)
          </p>
        )}
      </div>
      <p className="text-text-secondary text-sm">
        Check each obligation against its quoted source. Approve if the wording and tags are right, correct the
        wording if not, reject if it isn&apos;t a design obligation (e.g. a collection target). Rejected rows leave
        the guide; reviewed rows show a ✓ there.
      </p>

      <div className="flex flex-wrap gap-2 items-center">
        <select className={inputCls} value={query.review_status ?? ''} onChange={e => set({ review_status: e.target.value })}>
          <option value="">Any review status</option>
          <option value="unreviewed">Unreviewed</option>
          <option value="approved">Approved</option>
          <option value="corrected">Corrected</option>
          <option value="rejected">Rejected</option>
        </select>
        <select className={inputCls} value={query.domain ?? ''} onChange={e => set({ domain: e.target.value })}>
          <option value="packaging">Packaging (+both)</option>
          <option value="product">Products</option>
          <option value="untagged">Untagged</option>
          <option value="">All domains</option>
        </select>
        <select className={inputCls} value={query.lever ?? ''} onChange={e => set({ lever: e.target.value })}>
          <option value="">All levers</option>
          {LEVERS.map(l => (
            <option key={l} value={l}>
              {l.replace(/_/g, ' ')}
            </option>
          ))}
        </select>
        <select className={inputCls} value={query.law_status ?? ''} onChange={e => set({ law_status: e.target.value })}>
          <option value="enacted">Enacted law</option>
          <option value="">Any status</option>
        </select>
        <input
          className={`${inputCls} w-28`}
          placeholder="US-CA, FR…"
          defaultValue={query.jurisdiction}
          onKeyDown={e => e.key === 'Enter' && set({ jurisdiction: (e.target as HTMLInputElement).value.trim() })}
          aria-label="Jurisdiction (press Enter)"
        />
        <input
          className={`${inputCls} w-40`}
          placeholder="Search text…"
          defaultValue={query.q}
          onKeyDown={e => e.key === 'Enter' && set({ q: (e.target as HTMLInputElement).value.trim() })}
          aria-label="Search (press Enter)"
        />
        <span className="flex-1" />
        <button disabled={busy || !page?.items.length} onClick={() => bulk('approved')} className="rounded-lg bg-green-accent px-3 py-1 text-xs font-medium text-bg-primary disabled:opacity-50">
          Approve page
        </button>
      </div>

      {error && <p className="text-urgency-high text-sm">{error}</p>}
      {page && (
        <p className="text-xs text-text-muted">
          {page.total === 0 ? 'Nothing matches.' : `${offset + 1}–${Math.min(offset + PAGE, page.total)} of ${page.total}`}
        </p>
      )}

      <ul className="space-y-3">
        {page?.items.map(s => (
          <ReviewRow key={s.id} s={s} vocab={page.vocab} getToken={getToken} onSaved={replace} onError={setError} />
        ))}
      </ul>

      {page && page.total > PAGE && (
        <div className="flex gap-3 text-xs">
          <button disabled={offset === 0} onClick={() => setQuery(q => ({ ...q, offset: Math.max(0, offset - PAGE) }))} className="text-green-accent disabled:text-text-muted">
            ← Previous
          </button>
          <button disabled={offset + PAGE >= page.total} onClick={() => setQuery(q => ({ ...q, offset: offset + PAGE }))} className="text-green-accent disabled:text-text-muted">
            Next →
          </button>
        </div>
      )}
    </section>
  );
}

function ReviewRow({
  s,
  vocab,
  getToken,
  onSaved,
  onError,
}: {
  s: AdminDesignSignal;
  vocab: AdminDesignPage['vocab'];
  getToken: GetToken;
  onSaved: (row: AdminDesignSignal) => void;
  onError: (msg: string) => void;
}) {
  const [wording, setWording] = useState(s.corrected_action ?? s.design_action ?? '');
  const [saving, setSaving] = useState(false);

  async function save(patch: DesignSignalPatch) {
    setSaving(true);
    try {
      onSaved(await patchDesignSignal(getToken, s.id, patch));
    } catch (e) {
      onError(e instanceof Error ? e.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  }

  const edited = wording.trim() !== (s.design_action ?? '').trim();
  const statusCls =
    s.review_status === 'approved' || s.review_status === 'corrected'
      ? 'text-green-accent'
      : s.review_status === 'rejected'
        ? 'text-urgency-high'
        : 'text-text-muted';

  return (
    <li className="rounded-lg border border-border-default bg-bg-primary p-3 space-y-2 text-sm">
      <div className="flex flex-wrap items-center gap-2 text-xs text-text-muted">
        <span className="text-text-primary font-medium">
          {jurisdictionLabel(s.jurisdiction)} {s.bill_number}
        </span>
        <span>{s.law_status}</span>
        <span>· {s.lever.replace(/_/g, ' ')} / {s.obligation_type}</span>
        {s.threshold_value != null && <span>· {s.threshold_value} {s.threshold_unit}</span>}
        <span className={`ml-auto ${statusCls}`}>
          {s.review_status}
          {s.reviewed_by ? ` · ${s.reviewed_by}` : ''}
        </span>
      </div>
      <blockquote className="border-l-2 border-border-default pl-2 text-xs italic text-text-secondary">“{s.source_excerpt}”</blockquote>
      <textarea
        value={wording}
        onChange={e => setWording(e.target.value)}
        rows={2}
        className="w-full rounded-lg border border-border-default bg-bg-secondary px-2 py-1 text-sm text-text-primary"
        aria-label="Design obligation wording"
      />
      <div className="flex flex-wrap items-center gap-1.5">
        <select className={inputCls} value={s.lever} onChange={e => save({ lever: e.target.value })} aria-label="Principle">
          {LEVERS.map(l => (
            <option key={l} value={l}>
              {l.replace(/_/g, ' ')}
            </option>
          ))}
        </select>
        <select
          className={inputCls}
          value={s.domain ?? ''}
          onChange={e => save({ domain: e.target.value as 'packaging' | 'product' | 'both' })}
          aria-label="Domain"
        >
          {!s.domain && <option value="">untagged</option>}
          {vocab.domains.map(d => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
        {s.domain !== 'product' && (
          <>
            {Object.entries(vocab.materials).map(([k, label]) => (
              <TagChip key={k} on={s.materials.includes(k)} label={label}
                onClick={() => save({ materials: s.materials.includes(k) ? s.materials.filter(x => x !== k) : [...s.materials, k] })} />
            ))}
            <span className="w-full" />
            {Object.entries(vocab.forms).map(([k, label]) => (
              <TagChip key={k} on={s.forms.includes(k)} label={label}
                onClick={() => save({ forms: s.forms.includes(k) ? s.forms.filter(x => x !== k) : [...s.forms, k] })} />
            ))}
          </>
        )}
      </div>
      <div className="flex flex-wrap gap-2 pt-1">
        {edited ? (
          <button disabled={saving} onClick={() => save({ review_status: 'corrected', corrected_action: wording.trim() })} className="rounded-lg bg-green-accent px-3 py-1 text-xs font-medium text-bg-primary disabled:opacity-50">
            Save correction
          </button>
        ) : (
          <button disabled={saving} onClick={() => save({ review_status: 'approved' })} className="rounded-lg bg-green-accent px-3 py-1 text-xs font-medium text-bg-primary disabled:opacity-50">
            Approve
          </button>
        )}
        <button disabled={saving} onClick={() => save({ review_status: 'rejected' })} className="rounded-lg border border-urgency-high/50 px-3 py-1 text-xs text-urgency-high disabled:opacity-50">
          Reject
        </button>
        {s.review_status !== 'unreviewed' && (
          <button disabled={saving} onClick={() => { setWording(s.design_action ?? ''); save({ review_status: 'unreviewed' }); }} className="px-3 py-1 text-xs text-text-muted hover:text-text-primary">
            Reset
          </button>
        )}
      </div>
    </li>
  );
}

function TagChip({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      className={`rounded-full border px-2 py-px text-[11px] ${on ? 'border-green-accent bg-green-dark/20 text-text-primary' : 'border-border-default text-text-muted'}`}
    >
      {label}
    </button>
  );
}

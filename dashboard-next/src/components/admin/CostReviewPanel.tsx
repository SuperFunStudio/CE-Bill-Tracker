'use client';
/**
 * Admin queue for the Design Guide's cost panel: each law's penalty, fees and fee-modulation facts,
 * auto-extracted from its compliance details. Approve, correct or reject each fact against its quoted
 * source, or add one the extractor missed. Reviews live in law_cost_review, so compliance
 * re-extraction can't wipe them; an approval lapses ("changed since review") if re-extraction changes
 * the figures. Backend: app/api/admin_costs.py.
 */
import { useCallback, useEffect, useState } from 'react';
import {
  bulkReviewCostFacts,
  fetchCostQueue,
  jurisdictionLabel,
  reviewCostFact,
  type CostFact,
  type CostField,
  type CostQueueItem,
  type CostQueuePage,
  type CostQueueQuery,
  type CostState,
} from '@/lib/designGuide';
import { PER, feeText, money } from '@/components/design-guide/CostPanel';
import { lawName } from '@/components/design-guide/lawName';

type GetToken = () => Promise<string | null>;

const PAGE = 25;
const FIELDS: CostField[] = ['penalty', 'fees', 'eco_modulation'];
const FIELD_LABEL: Record<CostField, string> = { penalty: 'Penalty', fees: 'Fees', eco_modulation: 'Fees vary by' };
const STATE_LABEL: Record<CostState, string> = {
  unreviewed: 'unreviewed',
  stale: 'changed since review',
  approved: 'approved',
  corrected: 'corrected',
  rejected: 'rejected',
};
const BASIS_LABEL: Record<string, string> = {
  per_ton: 'per tonne',
  per_unit: 'per unit',
  flat: 'flat',
  percent_revenue: '% of revenue',
  per_violation: 'per violation',
  per_capita: 'per capita',
};

const inputCls = 'rounded-lg border border-border-default bg-bg-primary px-2 py-1 text-xs text-text-primary';
const btnPrimary = 'rounded-lg bg-green-accent px-3 py-1 text-xs font-medium text-bg-primary disabled:opacity-50';
const btnReject = 'rounded-lg border border-urgency-high/50 px-3 py-1 text-xs text-urgency-high disabled:opacity-50';
const btnQuiet = 'px-2 py-1 text-xs text-text-muted hover:text-text-primary disabled:opacity-50';

export function CostReviewPanel({ getToken }: { getToken: GetToken }) {
  const [query, setQuery] = useState<CostQueueQuery>({ state: 'unreviewed', offset: 0, limit: PAGE });
  const [page, setPage] = useState<CostQueuePage | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setError('');
    try {
      setPage(await fetchCostQueue(getToken, query));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load the queue.');
    }
  }, [getToken, query]);

  useEffect(() => {
    load();
  }, [load]);

  const set = (patch: Partial<CostQueueQuery>) => setQuery(q => ({ ...q, offset: 0, ...patch }));

  const replaceFact = (billId: number, field: CostField, fact: CostFact) =>
    setPage(p =>
      p ? { ...p, items: p.items.map(i => (i.bill_id === billId ? { ...i, facts: { ...i.facts, [field]: fact } } : i)) } : p,
    );

  async function approveOpen() {
    if (!page) return;
    const items = page.items.flatMap(i =>
      FIELDS.filter(f => i.facts[f].extracted && (i.facts[f].state === 'unreviewed' || i.facts[f].state === 'stale')).map(f => ({
        bill_id: i.bill_id,
        field: f,
      })),
    );
    if (!items.length) return;
    if (!window.confirm(`Approve all ${items.length} open figures on this page as extracted?`)) return;
    setBusy(true);
    try {
      await bulkReviewCostFacts(getToken, items, 'approved');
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
        <h2 className="font-serif text-lg text-text-primary">Cost review</h2>
        {page && (
          <p className="text-xs text-text-muted">
            {page.counts.approved} approved · {page.counts.corrected} corrected · {page.counts.rejected} rejected ·{' '}
            {page.counts.unreviewed} unreviewed{page.counts.stale ? ` · ${page.counts.stale} changed since review` : ''}
          </p>
        )}
      </div>
      <p className="text-text-secondary text-sm">
        The penalties, fees and fee modulation shown in the Design Guide&apos;s &ldquo;What it can cost&rdquo; panel, for every
        enacted law the guide cites. Check each figure against the quoted clause: approve it, fix the figures, or reject it if
        the clause doesn&apos;t support it. Rejected figures leave the guide; reviewed ones show a ✓ there.
      </p>

      <div className="flex flex-wrap gap-2 items-center">
        <select className={inputCls} value={query.state ?? ''} onChange={e => set({ state: e.target.value })} aria-label="Review status">
          <option value="unreviewed">Unreviewed</option>
          <option value="stale">Changed since review</option>
          <option value="approved">Approved</option>
          <option value="corrected">Corrected</option>
          <option value="rejected">Rejected</option>
          <option value="">Any status</option>
        </select>
        <select className={inputCls} value={query.field ?? ''} onChange={e => set({ field: e.target.value || undefined })} aria-label="Figure">
          <option value="">Penalties, fees and modulation</option>
          {FIELDS.map(f => (
            <option key={f} value={f}>
              {FIELD_LABEL[f]}
            </option>
          ))}
        </select>
        <input
          className={`${inputCls} w-28`}
          placeholder="US-CA, FR…"
          defaultValue={query.jurisdiction}
          onKeyDown={e => e.key === 'Enter' && set({ jurisdiction: (e.target as HTMLInputElement).value.trim() || undefined })}
          aria-label="Jurisdiction (press Enter)"
        />
        <input
          className={`${inputCls} w-40`}
          placeholder="Search law…"
          defaultValue={query.q}
          onKeyDown={e => e.key === 'Enter' && set({ q: (e.target as HTMLInputElement).value.trim() || undefined })}
          aria-label="Search (press Enter)"
        />
        <span className="flex-1" />
        <button disabled={busy || !page?.items.length} onClick={approveOpen} className={btnPrimary}>
          Approve open figures on page
        </button>
      </div>

      {error && <p className="text-urgency-high text-sm">{error}</p>}
      {page && (
        <p className="text-xs text-text-muted">
          {page.total === 0 ? 'Nothing matches.' : `Laws ${offset + 1}–${Math.min(offset + PAGE, page.total)} of ${page.total}`}
        </p>
      )}

      <ul className="space-y-3">
        {page?.items.map(item => (
          <LawCard key={item.bill_id} item={item} vocab={page.vocab} getToken={getToken} onSaved={replaceFact} onError={setError} />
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

function LawCard({
  item,
  vocab,
  getToken,
  onSaved,
  onError,
}: {
  item: CostQueueItem;
  vocab: CostQueuePage['vocab'];
  getToken: GetToken;
  onSaved: (billId: number, field: CostField, fact: CostFact) => void;
  onError: (msg: string) => void;
}) {
  return (
    <li className="rounded-lg border border-border-default bg-bg-primary p-3 space-y-3 text-sm">
      <div className="flex flex-wrap items-baseline gap-2">
        <span className="font-medium text-text-primary">
          {jurisdictionLabel(item.jurisdiction)} · {lawName(item)}
        </span>
        {item.bill_title && lawName(item) !== item.bill_title && (
          <span className="text-xs text-text-muted truncate max-w-xl">{item.bill_title}</span>
        )}
      </div>
      {FIELDS.map(f => (
        <FactRow
          key={f}
          billId={item.bill_id}
          field={f}
          fact={item.facts[f]}
          vocab={vocab}
          getToken={getToken}
          onSaved={fact => onSaved(item.bill_id, f, fact)}
          onError={onError}
        />
      ))}
    </li>
  );
}

function shown(field: CostField, fact: CostFact): React.ReactNode {
  const v = (fact.review?.review_status === 'corrected' ? fact.review.corrected : fact.extracted) as CostFact['extracted'];
  if (!v) return <span className="text-text-muted">none extracted</span>;
  if (field === 'penalty') {
    return v.max_amount ? (
      <>
        up to <strong className="text-text-primary">{money(v.max_amount, v.currency ?? null)}</strong>
        {v.per && <> {PER[v.per] ?? `per ${v.per}`}</>}
      </>
    ) : (
      <span className="text-text-secondary">penalties apply; no amount stated</span>
    );
  }
  if (field === 'fees') {
    if (!v.rates?.length) return <span className="text-text-secondary">fee set elsewhere (no amount in the law)</span>;
    return (
      <ul className="space-y-0.5">
        {v.rates.map((r, i) => (
          <li key={i}>
            <strong className="text-text-primary">{feeText(r)}</strong>
            {r.material && <span className="text-text-secondary"> · {r.material}</span>}
          </li>
        ))}
        {(v.more ?? 0) > 0 && <li className="text-xs text-text-muted">…and {v.more} more rates (not shown in the guide)</li>}
      </ul>
    );
  }
  return <span className="text-text-secondary">{(v.criteria ?? []).join('; ') || 'no criteria listed'}</span>;
}

function FactRow({
  billId,
  field,
  fact,
  vocab,
  getToken,
  onSaved,
  onError,
}: {
  billId: number;
  field: CostField;
  fact: CostFact;
  vocab: CostQueuePage['vocab'];
  getToken: GetToken;
  onSaved: (fact: CostFact) => void;
  onError: (msg: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  async function save(review_status: 'approved' | 'corrected' | 'rejected' | 'unreviewed', corrected?: unknown) {
    setSaving(true);
    try {
      const r = await reviewCostFact(getToken, billId, field, { review_status, corrected });
      onSaved({ extracted: r.extracted, review: r.review, state: r.state });
      setEditing(false);
    } catch (e) {
      onError(e instanceof Error ? e.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  }

  const stateCls =
    fact.state === 'approved' || fact.state === 'corrected'
      ? 'text-green-accent'
      : fact.state === 'rejected'
        ? 'text-urgency-high'
        : fact.state === 'stale'
          ? 'text-urgency-medium'
          : 'text-text-muted';
  const hasAny = Boolean(fact.extracted || fact.review);

  return (
    <div className={`border-t border-border-default pt-2 space-y-1.5 ${hasAny ? '' : 'opacity-70'}`}>
      <div className="flex flex-wrap items-start gap-2">
        <span className="text-meta uppercase tracking-wider text-text-muted w-24 shrink-0 pt-0.5">{FIELD_LABEL[field]}</span>
        <div className={`flex-1 min-w-0 ${fact.state === 'rejected' ? 'line-through opacity-60' : ''}`}>{shown(field, fact)}</div>
        {hasAny && (
          <span className={`text-xs ${stateCls}`}>
            {STATE_LABEL[fact.state]}
            {fact.review?.reviewed_by ? ` · ${fact.review.reviewed_by}` : ''}
          </span>
        )}
      </div>
      {fact.extracted?.excerpt && (
        <blockquote className="border-l-2 border-border-default pl-2 text-xs italic text-text-secondary sm:ml-[6.5rem]">
          “{fact.extracted.excerpt}”
        </blockquote>
      )}
      {editing ? (
        <Editor field={field} fact={fact} vocab={vocab} saving={saving} onCancel={() => setEditing(false)} onSave={c => save('corrected', c)} />
      ) : (
        <div className="flex flex-wrap gap-2 sm:ml-[6.5rem]">
          {fact.extracted && fact.state !== 'approved' && (
            <button disabled={saving} onClick={() => save('approved')} className={btnPrimary}>
              Approve
            </button>
          )}
          <button disabled={saving} onClick={() => setEditing(true)} className="rounded-lg border border-border-default px-3 py-1 text-xs text-text-primary disabled:opacity-50">
            {fact.extracted || fact.review?.review_status === 'corrected' ? 'Correct figures' : 'Add figures'}
          </button>
          {fact.extracted && fact.state !== 'rejected' && (
            <button disabled={saving} onClick={() => save('rejected')} className={btnReject}>
              Reject
            </button>
          )}
          {fact.review && (
            <button disabled={saving} onClick={() => save('unreviewed')} className={btnQuiet}>
              Reset
            </button>
          )}
        </div>
      )}
    </div>
  );
}

type Rate = { amount: string; currency: string; basis: string; material: string };

function Editor({
  field,
  fact,
  vocab,
  saving,
  onCancel,
  onSave,
}: {
  field: CostField;
  fact: CostFact;
  vocab: CostQueuePage['vocab'];
  saving: boolean;
  onCancel: () => void;
  onSave: (corrected: unknown) => void;
}) {
  const start = (fact.review?.review_status === 'corrected' ? fact.review.corrected : fact.extracted) as CostFact['extracted'];
  const [amount, setAmount] = useState(start?.max_amount != null ? String(start.max_amount) : '');
  const [currency, setCurrency] = useState(start?.currency ?? '');
  const [per, setPer] = useState(start?.per ?? '');
  const [rates, setRates] = useState<Rate[]>(
    (start?.rates ?? []).map(r => ({ amount: String(r.amount), currency: r.currency ?? '', basis: r.basis ?? '', material: r.material ?? '' })),
  );
  const [criteria, setCriteria] = useState((start?.criteria ?? []).join('\n'));

  const setRate = (i: number, patch: Partial<Rate>) => setRates(rs => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  function submit() {
    if (field === 'penalty') {
      onSave({ max_amount: amount.trim() ? Number(amount) : null, currency: currency.trim() || null, per: per || null });
    } else if (field === 'fees') {
      onSave({
        rates: rates
          .filter(r => r.amount.trim())
          .map(r => ({ amount: Number(r.amount), currency: r.currency.trim() || null, basis: r.basis || null, material: r.material.trim() || null })),
      });
    } else {
      onSave({ criteria: criteria.split('\n').map(c => c.trim()).filter(Boolean) });
    }
  }

  return (
    <div className="space-y-2 rounded-lg border border-green-accent/40 bg-bg-secondary p-2 sm:ml-[6.5rem]">
      {field === 'penalty' && (
        <div className="flex flex-wrap items-center gap-2 text-xs text-text-secondary">
          Up to
          <input className={`${inputCls} w-32`} inputMode="decimal" placeholder="amount (blank = none stated)" value={amount} onChange={e => setAmount(e.target.value)} aria-label="Maximum amount" />
          <input className={`${inputCls} w-16 uppercase`} maxLength={3} placeholder="USD" value={currency} onChange={e => setCurrency(e.target.value)} aria-label="Currency" />
          <select className={inputCls} value={per} onChange={e => setPer(e.target.value)} aria-label="Per">
            <option value="">—</option>
            {vocab.penalty_per.map(p => (
              <option key={p} value={p}>
                {PER[p] ?? p}
              </option>
            ))}
          </select>
        </div>
      )}
      {field === 'fees' && (
        <div className="space-y-1.5">
          {rates.map((r, i) => (
            <div key={i} className="flex flex-wrap items-center gap-1.5">
              <input className={`${inputCls} w-24`} inputMode="decimal" placeholder="amount" value={r.amount} onChange={e => setRate(i, { amount: e.target.value })} aria-label="Amount" />
              <input className={`${inputCls} w-16 uppercase`} maxLength={3} placeholder="EUR" value={r.currency} onChange={e => setRate(i, { currency: e.target.value })} aria-label="Currency" />
              <select className={inputCls} value={r.basis} onChange={e => setRate(i, { basis: e.target.value })} aria-label="Basis">
                <option value="">basis…</option>
                {vocab.fee_bases.map(b => (
                  <option key={b} value={b}>
                    {BASIS_LABEL[b] ?? b}
                  </option>
                ))}
              </select>
              <input className={`${inputCls} flex-1 min-w-40`} placeholder="what it applies to" value={r.material} onChange={e => setRate(i, { material: e.target.value })} aria-label="Applies to" />
              <button onClick={() => setRates(rs => rs.filter((_, j) => j !== i))} className={btnQuiet} aria-label="Remove rate">
                ✕
              </button>
            </div>
          ))}
          <button onClick={() => setRates(rs => [...rs, { amount: '', currency: '', basis: '', material: '' }])} className="text-xs text-green-accent">
            + Add rate
          </button>
          {rates.length === 0 && <p className="text-xs text-text-muted">No rates = the law sets a fee but leaves the amount to a regulator or PRO.</p>}
        </div>
      )}
      {field === 'eco_modulation' && (
        <textarea
          rows={3}
          value={criteria}
          onChange={e => setCriteria(e.target.value)}
          placeholder="One criterion per line"
          className="w-full rounded-lg border border-border-default bg-bg-primary px-2 py-1 text-xs text-text-primary"
          aria-label="Fee modulation criteria"
        />
      )}
      <div className="flex gap-2">
        <button disabled={saving} onClick={submit} className={btnPrimary}>
          Save correction
        </button>
        <button disabled={saving} onClick={onCancel} className={btnQuiet}>
          Cancel
        </button>
      </div>
    </div>
  );
}

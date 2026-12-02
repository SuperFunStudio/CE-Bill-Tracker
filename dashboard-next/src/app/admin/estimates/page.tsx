'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from '@/components/auth/AuthContext';
import { formatCount } from '@/lib/format';
import {
  createEstimate,
  fetchEstimateDetail,
  fmtFeeRange,
  listEstimates,
  longDate,
  revokeEstimate,
  rowsFromCsv,
  type AdminEstimate,
  type AdminEstimateDetail,
} from '@/lib/estimates';

/**
 * Admin: create Exposure Estimates and see who opened, forwarded and shared them.
 * The client page is /estimate/?t=<token> (app/estimate). Definitions, from app/api/estimates.py:
 *   - Recipient: the first viewer to open the original link.
 *   - Likely forward: any other viewer on the original link (could also be the recipient on a
 *     second device, hence "likely").
 *   - Share opens: viewers who came through a share link someone else made with "Share".
 * Our own devices and previews (&preview=1) are never counted.
 */

const today = () => new Date().toISOString().slice(0, 10);
const DEFAULT_METHOD =
  'Per-unit fees come from the program’s published fee schedule for each material. Packaging weights come ' +
  'from supplier specifications where available and are marked as assumptions otherwise. Annual figures ' +
  'multiply the per-unit fee by the volumes you supplied.';

const label = 'block font-sans text-sm font-semibold text-ink';
const input =
  'mt-1 block w-full min-h-[44px] rounded-md border border-control bg-bg px-3 text-base text-ink ' +
  'focus:border-action focus:outline-none focus:ring-1 focus:ring-action';
const quietBtn =
  'inline-flex min-h-[44px] items-center rounded-md border border-control px-3 text-sm text-ink transition-colors hover:bg-surface';
const primaryBtn =
  'inline-flex min-h-[44px] items-center rounded-md bg-action px-[18px] text-[15px] font-semibold text-on-action ' +
  'transition-colors hover:bg-action-hover disabled:cursor-not-allowed disabled:opacity-40';

function fmtWhen(iso: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export default function AdminEstimatesPage() {
  const { isAdmin, loading, getToken } = useAuth();
  const [list, setList] = useState<AdminEstimate[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  const reload = useCallback(() => {
    listEstimates(getToken).then(setList).catch(e => setError(e instanceof Error ? e.message : String(e)));
  }, [getToken]);

  useEffect(() => { if (isAdmin) reload(); }, [isAdmin, reload]);

  if (loading) return <Frame><p className="text-ink-muted">Checking access…</p></Frame>;
  if (!isAdmin) return <Frame><p className="text-ink-muted">This page is for Atlas Circular admins.</p></Frame>;

  return (
    <Frame>
      <CreateForm onCreated={id => { reload(); setOpenId(id); }} />

      <section className="space-y-3">
        <h2 className="font-serif text-[28px] font-semibold leading-tight">Sent estimates</h2>
        {error && <p className="text-deadline">{error}</p>}
        {list === null && !error && <p className="text-ink-muted">Loading…</p>}
        {list && list.length === 0 && <p className="text-ink-muted">No estimates yet.</p>}
        {list && list.length > 0 && (
          <div className="overflow-x-auto rounded-lg border border-rule">
            <table className="w-full min-w-[820px] border-collapse text-sm">
              <thead className="bg-surface">
                <tr className="border-b border-rule">
                  {['Company', 'Sent to', 'Opens', 'Viewers', 'Likely forwards', 'Shares', 'Share opens', 'Last opened', ''].map((h, i) => (
                    <th key={h || i} scope="col" className={`px-3 py-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted ${i >= 2 && i <= 6 ? 'text-right' : 'text-left'}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {list.map(e => (
                  <tr key={e.id} className="border-b border-rule">
                    <th scope="row" className="px-3 py-3 text-left font-semibold text-ink">
                      {e.company_name}
                      {e.status === 'revoked' && (
                        <span className="ml-2 font-mono text-xs uppercase tracking-[0.08em] text-failed">● Revoked</span>
                      )}
                    </th>
                    <td className="px-3 py-3 text-ink-muted">{e.recipient_label || '—'}</td>
                    {[e.stats.opens, e.stats.viewers, e.stats.forwards, e.stats.shares, e.stats.share_opens].map((n, i) => (
                      <td key={i} className="px-3 py-3 text-right tabular-nums text-ink">{formatCount(n)}</td>
                    ))}
                    <td className="px-3 py-3 text-ink-muted">{fmtWhen(e.stats.last_open_at)}</td>
                    <td className="px-3 py-3 text-right">
                      <button type="button" className={quietBtn} onClick={() => setOpenId(e.id)}>Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {openId && <Detail id={openId} onClose={() => setOpenId(null)} onChanged={reload} />}
    </Frame>
  );
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-[1200px] space-y-10 px-6 py-10">
      <header className="max-w-[680px] space-y-2">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">Admin</p>
        <h1 className="font-serif text-[36px] font-semibold leading-tight">Exposure Estimates</h1>
        <p className="text-ink-muted">
          Create a private estimate page for a client and see who opens, forwards and shares it. Our own devices
          and previews are never counted.
        </p>
      </header>
      {children}
    </div>
  );
}

function CreateForm({ onCreated }: { onCreated: (id: string) => void }) {
  const { getToken } = useAuth();
  const [company, setCompany] = useState('');
  const [recipient, setRecipient] = useState('');
  const [regions, setRegions] = useState('California');
  const [asOf, setAsOf] = useState(today());
  const [summary, setSummary] = useState('');
  const [method, setMethod] = useState(DEFAULT_METHOD);
  const [csv, setCsv] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [created, setCreated] = useState<string | null>(null);

  const parsed = useMemo(() => rowsFromCsv(csv, regions.split(',')[0]?.trim() || 'California'), [csv, regions]);

  const submit = async () => {
    setErr(null);
    setBusy(true);
    try {
      const res = await createEstimate(getToken, {
        company_name: company.trim(),
        recipient_label: recipient.trim() || null,
        regions: regions.split(',').map(s => s.trim()).filter(Boolean),
        as_of: asOf,
        summary: summary.trim() || null,
        method_note: method.trim() || null,
        rows: parsed.rows,
      });
      setCreated(res.url.replace(/^https:\/\/www\.atlascircular\.com/, window.location.origin));
      setCsv('');
      onCreated(res.id);
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="space-y-5 rounded-lg border border-rule bg-surface p-6">
      <h2 className="font-serif text-[28px] font-semibold leading-tight">New estimate</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>Company name
          <input className={input} value={company} onChange={e => setCompany(e.target.value)} placeholder="Bitchin’ Sauce" />
        </label>
        <label className={label}>Sent to <span className="font-normal text-ink-muted">(admin only, never shown on the page)</span>
          <input className={input} value={recipient} onChange={e => setRecipient(e.target.value)} placeholder="Name, title" />
        </label>
        <label className={label}>Regions covered <span className="font-normal text-ink-muted">(comma-separated)</span>
          <input className={input} value={regions} onChange={e => setRegions(e.target.value)} />
        </label>
        <label className={label}>As of
          <input type="date" className={input} value={asOf} onChange={e => setAsOf(e.target.value)} />
        </label>
      </div>
      <label className={label}>Summary <span className="font-normal text-ink-muted">(one sentence: where they stand)</span>
        <input className={input} value={summary} onChange={e => setSummary(e.target.value)}
          placeholder="Your 4 SKUs owe an estimated $41,000–58,000 a year in California." />
      </label>
      <label className={label}>Method
        <textarea className={`${input} min-h-[110px] py-2`} value={method} onChange={e => setMethod(e.target.value)} />
      </label>
      <label className={label}>Rows
        <span className="mt-1 block text-sm font-normal text-ink-muted">
          Paste from the Category map (with its header row), or use the columns sku, material, region, fee_basis,
          fee_low, fee_high, units_per_year, source_url, source_label, basis_date. Add a units_per_year column for
          annual figures. Columns not listed here, including prospects, are ignored.
        </span>
        <textarea className={`${input} min-h-[140px] py-2 font-mono text-sm`} value={csv} onChange={e => setCsv(e.target.value)} />
      </label>

      {parsed.rows.length > 0 && (
        <div className="space-y-1 text-sm">
          <p className="text-ink">
            {formatCount(parsed.rows.length)} row{parsed.rows.length === 1 ? '' : 's'} ready
            {parsed.skipped > 0 && <span className="text-ink-muted"> · {parsed.skipped} skipped (no SKU or fee)</span>}
            {parsed.rows.some(r => r.units_per_year == null) && (
              <span className="text-moving"> · some rows have no units_per_year, so they show no annual figure</span>
            )}
          </p>
          <ul className="list-disc pl-5 text-ink-muted">
            {parsed.rows.slice(0, 5).map((r, i) => (
              <li key={i}>{r.sku} · {r.region} · {fmtFeeRange(r.fee_low, r.fee_high)}/unit{r.units_per_year != null ? ` × ${formatCount(r.units_per_year)}` : ''}</li>
            ))}
          </ul>
        </div>
      )}

      {err && <p className="text-deadline">{err}</p>}
      {created && (
        <p className="break-all text-sm text-ink">
          Created. Client link: <a href={created} target="_blank" rel="noopener noreferrer">{created}</a>
        </p>
      )}
      <button type="button" className={primaryBtn} disabled={busy || !company.trim() || parsed.rows.length === 0} onClick={submit}>
        {busy ? 'Creating…' : 'Create estimate'}
      </button>
    </section>
  );
}

function Detail({ id, onClose, onChanged }: { id: string; onClose: () => void; onChanged: () => void }) {
  const { getToken } = useAuth();
  const [d, setD] = useState<AdminEstimateDetail | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setD(null);
    fetchEstimateDetail(getToken, id).then(setD).catch(e => setErr(e instanceof Error ? e.message : String(e)));
  }, [getToken, id]);

  const link = d ? d.url.replace(/^https:\/\/www\.atlascircular\.com/, window.location.origin) : '';

  const revoke = async () => {
    if (!d || !window.confirm(`Withdraw the estimate for ${d.company_name}? The link will stop working.`)) return;
    await revokeEstimate(getToken, d.id);
    onChanged();
    onClose();
  };

  return (
    <section className="space-y-5 rounded-lg border border-rule p-6" aria-label="Estimate details">
      {err && <p className="text-deadline">{err}</p>}
      {!d && !err && <p className="text-ink-muted">Loading…</p>}
      {d && (
        <>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                As of {longDate(d.as_of)} · {formatCount(d.row_count)} rows
              </p>
              <h2 className="font-serif text-[28px] font-semibold leading-tight">{d.company_name}</h2>
              {d.recipient_label && <p className="text-ink-muted">Sent to {d.recipient_label}</p>}
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={quietBtn} onClick={() => { navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
                {copied ? 'Copied' : 'Copy client link'}
              </button>
              <a className={`${quietBtn} no-underline`} href={`${link}&preview=1`} target="_blank" rel="noopener noreferrer">Preview</a>
              {d.status === 'active' && <button type="button" className={quietBtn} onClick={revoke}>Withdraw</button>}
              <button type="button" className={quietBtn} onClick={onClose}>Close</button>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-6">
            {([
              ['Opens', d.stats.opens], ['Viewers', d.stats.viewers], ['Likely forwards', d.stats.forwards],
              ['Shares', d.stats.shares], ['Share opens', d.stats.share_opens], ['PDF downloads', d.stats.prints],
            ] as const).map(([k, v]) => (
              <div key={k} className="rounded-lg border border-rule p-3">
                <dt className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">{k}</dt>
                <dd className="mt-1 font-serif text-[28px] font-semibold leading-none">{formatCount(v)}</dd>
              </div>
            ))}
          </dl>

          <div className="space-y-2">
            <h3 className="text-[20px] font-semibold">Activity</h3>
            {d.timeline.length === 0 ? (
              <p className="text-ink-muted">Not opened yet.</p>
            ) : (
              <ol className="divide-y divide-rule border-y border-rule text-sm">
                {d.timeline.map((t, i) => (
                  <li key={i} className="flex flex-wrap items-baseline gap-x-3 py-2">
                    <span className="w-32 shrink-0 font-mono text-xs text-ink-muted">{fmtWhen(t.at)}</span>
                    <span className="font-semibold text-ink">{t.viewer}</span>
                    <span className="text-ink">
                      {t.event === 'open' ? 'opened it' : t.event === 'print' ? 'downloaded the PDF' : 'made a share link'}
                    </span>
                    {t.via && <span className="text-ink-muted">via {t.via}</span>}
                    {t.referrer_host && <span className="font-mono text-xs text-ink-subtle">from {t.referrer_host}</span>}
                  </li>
                ))}
              </ol>
            )}
            <p className="text-xs text-ink-muted">
              A likely forward is a new viewer on the original link; it can also be the recipient on another device.
            </p>
          </div>
        </>
      )}
    </section>
  );
}

'use client';
// "What's coming": the short briefing a reader planning 2–5 years ahead sees above the Outlook offer.
// Built from the same receipts as the fee bills: each program's next dated step, the EU-wide deadlines
// (with which of the reader's EU markets already charge and which don't), fees scheduled to start, and
// the bills moving. Dated items first, soonest first, within five years. It is a brief by design: the
// full picture (scenarios, exposure ranges, design responses) is what an Outlook scopes.
import type { Scope } from '@/lib/scope';
import { CATEGORY_LABEL, type FeeProgram, type Receipt } from '@/lib/producerCharges';
import { useFeeBills } from './FeeBills';
import { marketLabel } from './useProducerResult';

const HORIZON_YEARS = 5;
const MAX_ITEMS = 8;

interface Item { date: string | null; where: string; text: string }

export function WhatsComing({ scope, enabled = true }: { scope: Scope; enabled?: boolean }) {
  const { pairs, results } = useFeeBills(scope, enabled);
  const loading = results.some(r => r.isLoading);
  const bills = pairs
    .map((p, i) => ({ ...p, r: results[i]?.data }))
    .filter((b): b is { market: string; category: string; r: Receipt } => !!b.r);
  const items = briefing(bills);

  if (loading && !items.length) return <p className="text-sm text-ink-subtle">Reading what&apos;s ahead…</p>;
  if (!items.length) {
    return (
      <p className="text-sm text-ink-muted">
        No dated changes on record in your markets for the next {HORIZON_YEARS} years. That can change quickly;
        an Outlook tracks the proposals that haven&apos;t been dated yet.
      </p>
    );
  }
  return (
    <ol className="space-y-2">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3 text-sm">
          <span className="w-24 shrink-0 font-mono text-xs text-ink-subtle pt-0.5 tabular-nums">
            {it.date ? fmtDate(it.date) : 'Moving now'}
          </span>
          <span className="min-w-0 text-ink-muted">
            <span className="text-ink">{it.where}:</span> {it.text}
          </span>
        </li>
      ))}
    </ol>
  );
}

function briefing(bills: { market: string; category: string; r: Receipt }[]): Item[] {
  const today = new Date().toISOString().slice(0, 10);
  const limit = new Date();
  limit.setFullYear(limit.getFullYear() + HORIZON_YEARS);
  const until = limit.toISOString().slice(0, 10);
  const ahead = (d: string | null | undefined) => !!d && d > today && d <= until;
  const cat = (c: string) => (CATEGORY_LABEL[c] ?? c).toLowerCase();
  const out: Item[] = [];

  // EU-wide deadlines, once per category, naming which of the reader's EU markets are ready.
  const frames = new Map<string, { frame: FeeProgram; ready: string[]; notYet: string[] }>();
  for (const b of bills) {
    const f = b.r.frame;
    if (!f || !ahead(f.next_date)) continue;
    const e = frames.get(b.category) ?? { frame: f, ready: [], notYet: [] };
    (b.r.program?.stage === 'fees_in_force' ? e.ready : e.notYet).push(marketLabel(b.market));
    frames.set(b.category, e);
  }
  for (const [c, { frame, ready, notYet }] of frames) {
    const where = [
      ready.length ? `${list(ready)} already charge${ready.length === 1 ? 's' : ''} fees` : null,
      notYet.length ? `${list(notYet)} ha${notYet.length === 1 ? 's' : 've'} no scheme charging yet` : null,
    ].filter(Boolean).join('; ');
    out.push({
      date: frame.next_date,
      where: `EU ${cat(c)}`,
      text: `${frame.summary.replace(/\.$/, '')}. That changes how ${cat(c)} are managed across your EU markets${where ? `: ${where}` : ''}.`,
    });
  }

  for (const b of bills) {
    const where = `${marketLabel(b.market)} ${cat(b.category)}`;
    const p = b.r.program;
    if (p && ahead(p.next_date)) {
      out.push({ date: p.next_date, where, text: p.next_step ?? p.summary });
    }
    // Fees scheduled to start: one line per market, earliest date, count.
    const starting = b.r.sections.upcoming.filter(l => ahead(l.effective_from));
    if (starting.length) {
      const first = starting.map(l => l.effective_from!).sort()[0];
      if (!(p && p.next_date === first)) {
        const payees = [...new Set(starting.map(l => l.payee_name).filter(Boolean))];
        const illustrative = starting.every(l => l.status === 'illustrative');
        const year = first.slice(0, 4);
        const n = `${starting.length} fee${starting.length === 1 ? '' : 's'}`;
        out.push({
          date: first,
          where,
          text: starting.length === 1
            ? `${starting[0].label}${illustrative ? ' is planned to start (illustrative, not final).' : ' starts.'}`
            : payees.length === 1
              ? `${payees[0]}'s ${year} rates ${illustrative ? 'are planned to take effect (illustrative, not final)' : 'take effect'}: ${n}.`
              : `${n} ${illustrative ? 'are planned to start (illustrative, not final)' : 'start or change'}.`,
        });
      }
    }
    if (b.r.laws.pending > 0) {
      out.push({
        date: null,
        where,
        text: `${b.r.laws.pending} bill${b.r.laws.pending === 1 ? '' : 's'} moved in the past year and could change the rules.`,
      });
    }
  }
  return out
    .sort((a, b) => (a.date ?? '9999').localeCompare(b.date ?? '9999'))
    .slice(0, MAX_ITEMS);
}

const list = (xs: string[]) =>
  xs.length <= 2 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;
const fmtDate = (iso: string) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

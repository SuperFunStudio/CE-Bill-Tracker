'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { BillSummary } from '@/lib/types';
import { billHref, formatInstrumentType } from '@/lib/utils';
import { allJurisdictionParams } from '@/lib/jurisdictions';
import { formatCount } from '@/lib/format';
import { track } from '@/lib/analytics';
import { RequestAccessModal } from '@/components/access/RequestAccessModal';
import { regionLabel } from './RegionFilter';

/**
 * The free country summary under the Insights butterfly (website revision D, Nov 2026): when one
 * country is picked, a few figures from the corpus, a link to its full profile, and the SKU analysis
 * offer ("Want this applied to your SKUs?"). Everything here is computed from the public bill list the
 * butterfly already loads, so it adds no request and nothing gated.
 *
 * "In force" matches the butterfly's own definition (enacted or active), so the two numbers agree.
 */

const IN_FORCE = new Set(['enacted', 'active']);
const ENDED = new Set(['failed', 'vetoed', 'repealed', 'dead', 'tabled', 'withdrawn', 'expired']);

const PROFILE_CODES = new Set(allJurisdictionParams().map(p => `${p.region}/${p.code}`));

function profileHref(code: string): string | null {
  if (code === 'US') return '/states/';   // the US country view is the state index, not the federal node
  const c = code.toLowerCase();
  return PROFILE_CODES.has(`${c}/${c}`) ? `/jurisdictions/${c}/${c}/` : null;
}

const fmtDate = (iso: string) =>
  new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export function CountrySummary({ code, bills }: { code: string; bills: BillSummary[] | null }) {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const name = regionLabel(code);

  const s = useMemo(() => {
    if (!bills) return null;
    const mine = bills.filter(b => b.region === code);
    const inForce = mine.filter(b => IN_FORCE.has(b.status ?? ''));
    const pending = mine.filter(b => !IN_FORCE.has(b.status ?? '') && !ENDED.has(b.status ?? ''));
    const inst = new Map<string, number>();
    for (const b of inForce) {
      const t = b.instrument_type;
      if (t && t !== 'other') inst.set(t, (inst.get(t) ?? 0) + 1);
    }
    const topInstruments = [...inst.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
    const today = new Date().toISOString().slice(0, 10);
    const next = inForce
      .filter(b => b.effective_date && b.effective_date.slice(0, 10) > today)
      .sort((a, b) => (a.effective_date! < b.effective_date! ? -1 : 1))[0] ?? null;
    return { inForce: inForce.length, pending: pending.length, topInstruments, next };
  }, [bills, code]);

  const href = profileHref(code);

  return (
    <section className="rounded-lg border border-rule bg-bg p-4 sm:p-5 space-y-4" aria-label={`${name} summary`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">Country summary</p>
          <h3 className="font-serif text-xl text-ink">{name}</h3>
        </div>
        {href && (
          <Link
            href={href}
            onClick={() => track('insights_country_profile_open', { region: code })}
            className="text-sm text-action hover:underline"
          >
            {code === 'US' ? 'State profiles →' : 'Full profile →'}
          </Link>
        )}
      </div>

      {!s ? (
        <div className="h-16 animate-pulse rounded-md bg-surface" />
      ) : (
        <dl className="grid gap-3 sm:grid-cols-3">
          <div>
            <dt className="text-xs text-ink-subtle">Laws in force</dt>
            <dd className="font-serif text-2xl text-ink">{formatCount(s.inForce)}</dd>
          </div>
          <div>
            <dt className="text-xs text-ink-subtle">Bills and drafts pending</dt>
            <dd className="font-serif text-2xl text-ink">{formatCount(s.pending)}</dd>
          </div>
          <div>
            <dt className="text-xs text-ink-subtle">Main instruments</dt>
            <dd className="text-sm text-ink-muted mt-1">
              {s.topInstruments.length
                ? s.topInstruments.map(([t, n]) => `${formatInstrumentType(t)} (${n})`).join(', ')
                : 'None classified yet'}
            </dd>
          </div>
          {s.next && (
            <div className="sm:col-span-3 border-t border-rule pt-3 text-sm text-ink-muted">
              <span className="text-ink font-medium">Next to take effect:</span>{' '}
              <Link href={billHref(s.next)} className="text-action hover:underline">
                {s.next.bill_number ?? s.next.title}
              </Link>{' '}
              on {fmtDate(s.next.effective_date!)}
            </div>
          )}
        </dl>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
        <p className="text-sm text-ink-muted max-w-xl">
          <span className="text-ink font-medium">Want this applied to your SKUs?</span> A bespoke SKU analysis
          shows what each SKU costs you in {name} and your other markets today, what gets restricted next,
          and which material changes lower your bill.
        </p>
        <button
          type="button"
          onClick={() => {
            track('cta_click', { entry_source: 'insights_country_outlook', region: code });
            setInquiryOpen(true);
          }}
          className="rounded-md bg-action px-4 py-2 text-sm font-medium text-bg hover:opacity-90"
        >
          Book a scoping call
        </button>
      </div>

      {inquiryOpen && (
        <RequestAccessModal
          plan="bespoke"
          planLabel="a SKU analysis"
          heading="Book a scoping call"
          source="insights_country_outlook"
          intro="Producer status, fees per SKU, upcoming bans and reuse deadlines, and design levers, for the countries you sell in. We reply personally to set up a short scoping call; a written scope and fixed fee come before any commitment."
          messagePlaceholder="Your products and materials, and the countries you sell in."
          defaultMessage={`Markets: ${name}, `}
          submitLabel="Get in touch"
          onClose={() => setInquiryOpen(false)}
        />
      )}
    </section>
  );
}

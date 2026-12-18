'use client';
// The fee estimate's two cards, above the market bills (components/producer/FeeBills):
//
//   FeeTotal     the yearly total, first and large, per currency (no FX), with what makes it up: each
//                market's bill and each product's share, plus the flat and minimum fees counted once.
//   ProductList  what the reader sells or ships: packaging items (by format, or any other by material),
//                textiles, with units a year and grams each. Saved to the account or this device.
//
// Founder, 2026-12-18: the total was one small line inside the input box, and the estimate took one item
// per category, so a business entering only cups saw a fraction of a bill that's charged on everything it
// places on the market, by weight and material.
import Link from 'next/link';
import { useAuth } from '@/components/auth/AuthContext';
import { CATEGORY_LABEL, ESTIMATE_ITEMS, formatRange } from '@/lib/producerCharges';
import { track } from '@/lib/analytics';
import { marketLabel } from './useProducerResult';
import { MAX_PRODUCTS, productLine, productTitle, type FeeProduct, type useFeeProducts } from './useFeeProducts';

export interface Money { low: number; high: number; currency: string }

/** Add `m` to the same-currency entry of a list of per-currency amounts. */
export function addTo(list: Money[], m: Money) {
  const t = list.find(x => x.currency === m.currency);
  if (t) { t.low += m.low; t.high += m.high; } else list.push({ low: m.low, high: m.high, currency: m.currency });
}
export function addMoney(map: Map<string, Money[]>, key: string, m: Money) {
  const list = map.get(key) ?? [];
  addTo(list, m);
  map.set(key, list);
}

const moneyText = (list: Money[]) => list.map(formatRange).join(' + ');
const biggest = (list: Money[]) => Math.max(0, ...list.map(m => m.high));

// ── The total ─────────────────────────────────────────────────────────────────────────────────────────

export function FeeTotal({ totals, byMarket, byProduct, flatPart, products, estimating, compact, leftOut = [] }: {
  totals: Money[];
  byMarket: Map<string, Money[]>;
  byProduct: Map<string, Money[]>;
  flatPart: Money[];
  products: FeeProduct[];
  estimating: boolean;
  compact: boolean;
  /** Markets with a bill that wasn't fetched (too many at once): not in the total. */
  leftOut?: string[];
}) {
  if (!totals.length) {
    return (
      <div className="rounded-lg border border-rule bg-raised p-4">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">Your fees a year</p>
        <p className="mt-1 text-sm text-ink-muted">
          {estimating
            ? 'None of the markets below publishes a rate for these products yet, so there is no total to show.'
            : 'Add what you sell and ship below, with how many a year, to see your total across every market.'}
        </p>
      </div>
    );
  }
  const markets = [...byMarket.entries()].sort((a, b) => biggest(b[1]) - biggest(a[1]));
  const priced = products.filter(p => byProduct.has(p.id)).sort((a, b) => biggest(byProduct.get(b.id)!) - biggest(byProduct.get(a.id)!));
  const unpriced = products.filter(p => (productLine(p)?.units ?? 0) > 0 && !byProduct.has(p.id));
  return (
    <div className="rounded-lg border border-rule bg-raised p-4 sm:p-5">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">Your fees a year: baseline estimate</p>
      <div className="mt-1 space-y-0.5">
        {totals.map(t => (
          <p key={t.currency} className="font-mono text-3xl text-ink tabular-nums sm:text-4xl">{formatRange(t)}</p>
        ))}
      </div>
      <p className="mt-1 text-sm text-ink-muted">
        Across {markets.length} market{markets.length === 1 ? '' : 's'} and {priced.length} product{priced.length === 1 ? '' : 's'}
        {totals.length > 1 && '. Each market bills in its own currency; amounts aren’t converted'}.
      </p>
      <p className="mt-2 text-sm text-ink">
        This is a baseline, not your bill. An accurate calculation needs each SKU&apos;s details: its material
        breakdown by component, the weight of each component, colors, coatings and labels, and how many you place
        on each market.
      </p>

      {!compact && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Breakdown title="By market" rows={markets.map(([m, v]) => ({ key: m, label: marketLabel(m), value: v }))} />
          <Breakdown
            title="By product"
            rows={[
              ...priced.map(p => ({ key: p.id, label: productTitle(p), value: byProduct.get(p.id)! })),
              ...(flatPart.length ? [{ key: 'flat', label: 'Flat and minimum fees', value: flatPart, muted: true }] : []),
            ]}
          />
        </div>
      )}
      {leftOut.length > 0 && (
        <p className="mt-3 text-xs text-ink-subtle">
          Not in the total: {leftOut.join(', ')}. Narrow your markets to include them.
        </p>
      )}
      {unpriced.length > 0 && (
        <p className="mt-3 text-xs text-ink-subtle">
          No rate on record yet for {unpriced.map(productTitle).join(', ')} in these markets; not in the total.
        </p>
      )}
      <p className="mt-3 text-xs text-ink-subtle">
        From published tariffs and schedules, treating each item as one material at the weight you entered (or a
        typical weight). Fees in force today only; rates read from law text, city taxes and fees you collect from
        customers aren&apos;t included. A SKU analysis does this for every SKU, from your actual specs and volumes.
      </p>
    </div>
  );
}

function Breakdown({ title, rows }: { title: string; rows: { key: string; label: string; value: Money[]; muted?: boolean }[] }) {
  return (
    <div>
      <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">{title}</p>
      <ul className="mt-1 divide-y divide-rule">
        {rows.map(r => (
          <li key={r.key} className="flex items-baseline justify-between gap-3 py-1.5">
            <span className={`min-w-0 truncate text-sm ${r.muted ? 'text-ink-muted' : 'text-ink'}`}>{r.label}</span>
            <span className="shrink-0 font-mono text-sm text-ink tabular-nums">{moneyText(r.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── The product list ──────────────────────────────────────────────────────────────────────────────────

/** One-click starters: common items, the reader's categories first. */
const QUICK: Record<string, string[]> = {
  packaging: ['paper_cup', 'plastic_bag', 'box', 'film'],
  textiles: ['tshirt', 'jeans'],
};

const input = 'mt-0.5 block w-full rounded-md border border-rule bg-surface px-2 py-1.5 text-sm text-ink';

export function ProductList({ fp, scopeCategories, compact }: {
  fp: ReturnType<typeof useFeeProducts>;
  scopeCategories: string[];
  compact: boolean;
}) {
  const { user, openAuth } = useAuth();
  const cats = Object.keys(ESTIMATE_ITEMS);
  const ordered = [...cats.filter(c => scopeCategories.includes(c)), ...cats.filter(c => !scopeCategories.includes(c))];
  const full = fp.products.length >= MAX_PRODUCTS;
  const add = (category: string, itemId?: string, from = 'button') => {
    fp.add(category, itemId);
    track('fee_product_add', { category, item: itemId ?? ESTIMATE_ITEMS[category][0].id, from });
  };
  // Products already listed aren't offered again as starters.
  const listed = new Set(fp.products.map(p => `${p.category}:${p.itemId}`));
  const quick = ordered.flatMap(c => (QUICK[c] ?? []).map(id => ({ c, id }))).filter(q => !listed.has(`${q.c}:${q.id}`)).slice(0, compact ? 3 : 6);

  return (
    <div className="rounded-lg border border-rule bg-surface p-3 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="text-sm font-medium text-ink">Your products and packaging</p>
        {fp.ready && fp.products.length > 0 && (
          <p className="text-xs text-ink-subtle">
            {fp.where === 'account' ? 'Saved to your account' : (
              <>
                Saved on this device.{' '}
                {!user && (
                  <button type="button" onClick={openAuth} className="text-action hover:underline">Sign in to keep them everywhere</button>
                )}
              </>
            )}
          </p>
        )}
      </div>
      <p className="text-xs text-ink-muted">
        Most producer fees are charged by weight and material across everything you sell, so list it all: the
        products, and the cups, bags, boxes and wrap they go out in.
      </p>

      {fp.products.length > 0 && (
        <ul className="space-y-2">
          {fp.products.map(p => {
            const item = ESTIMATE_ITEMS[p.category]?.find(i => i.id === p.itemId);
            return (
              <li key={p.id} className="grid grid-cols-2 gap-2 border-t border-rule pt-2 first:border-0 first:pt-0 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_7rem_5.5rem_auto] sm:items-end">
                <label className="col-span-2 text-xs text-ink-subtle sm:col-span-1">
                  Type
                  <select
                    value={`${p.category}:${p.itemId}`}
                    onChange={e => {
                      const [category, itemId] = e.target.value.split(':');
                      fp.update(p.id, { category, itemId, grams: '' });
                    }}
                    className={input}
                  >
                    {ordered.map(c => (
                      <optgroup key={c} label={CATEGORY_LABEL[c] ?? c}>
                        {ESTIMATE_ITEMS[c].map(i => <option key={i.id} value={`${c}:${i.id}`}>{i.label}</option>)}
                      </optgroup>
                    ))}
                  </select>
                </label>
                <label className="col-span-2 text-xs text-ink-subtle sm:col-span-1">
                  Name <span className="text-ink-subtle/70">(optional)</span>
                  <input
                    value={p.name}
                    maxLength={60}
                    onChange={e => fp.update(p.id, { name: e.target.value })}
                    placeholder={item?.label}
                    className={input}
                  />
                </label>
                <label className="text-xs text-ink-subtle">
                  Units a year
                  <input
                    inputMode="numeric"
                    value={p.units}
                    onChange={e => fp.update(p.id, { units: e.target.value.replace(/[^\d,]/g, '') })}
                    placeholder="e.g. 1,000,000"
                    className={`${input} tabular-nums`}
                  />
                </label>
                <label className="text-xs text-ink-subtle">
                  Grams each
                  <input
                    inputMode="decimal"
                    value={p.grams}
                    onChange={e => fp.update(p.id, { grams: e.target.value.replace(/[^\d.]/g, '') })}
                    placeholder={item ? `${item.grams} typical` : ''}
                    className={`${input} tabular-nums`}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => fp.remove(p.id)}
                  aria-label={`Remove ${productTitle(p)}`}
                  className="col-span-2 justify-self-end rounded-md px-2 py-1.5 text-xs text-ink-subtle hover:bg-action-tint hover:text-ink sm:col-span-1"
                >
                  Remove
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={full}
          onClick={() => add(ordered[0])}
          className="rounded-md border border-action px-3 py-1.5 text-sm text-action hover:bg-action-tint disabled:opacity-50"
        >
          + Add a product
        </button>
        {!full && quick.map(q => {
          const it = ESTIMATE_ITEMS[q.c].find(i => i.id === q.id)!;
          return (
            <button
              key={`${q.c}:${q.id}`}
              type="button"
              onClick={() => add(q.c, q.id, 'quick')}
              className="rounded-full border border-rule px-2.5 py-1 text-xs text-ink-muted hover:bg-action-tint hover:text-ink"
            >
              + {it.label}
            </button>
          );
        })}
      </div>
      {full && <p className="text-xs text-ink-subtle">That&apos;s the most this list holds. For a full catalog, <Link href="/work-with-us" className="text-action hover:underline">a SKU analysis</Link> covers every SKU.</p>}
    </div>
  );
}

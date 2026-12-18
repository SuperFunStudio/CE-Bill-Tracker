'use client';
// The reader's products for the fee estimate: each item they sell or ship (cups, carrier bags, shipping
// boxes, T-shirts...), how many a year and what each weighs. EPR fees are mostly charged by weight and
// material across everything a producer places on the market, so one item alone undercounts the bill
// (founder, 2026-12-18: "if they only enter cups then it's not the full picture").
//
// One list per reader, shared by every fee view on the page (a module store, not per-component state).
// Signed in, it lives in the account prefs under `feeProducts` (PATCH /me/settings merges, so the scope
// and saved packages are untouched) and follows the reader across devices. Signed out, it's kept on this
// device; signing in adopts it into an account that has none yet.
import { useEffect, useSyncExternalStore } from 'react';
import { useAuth } from '@/components/auth/AuthContext';
import { fetchSettings, patchSettings } from '@/lib/userSettings';
import { ESTIMATE_ITEMS, type EstimateItem } from '@/lib/producerCharges';

export interface FeeProduct {
  id: string;
  /** Fee category (packaging, textiles): which bills the product is priced on. */
  category: string;
  /** An ESTIMATE_ITEMS id within the category. */
  itemId: string;
  /** The reader's own name for it ("Large cup", "Logo tee"); optional. */
  name: string;
  /** Units a year, digits only ('' when not entered). */
  units: string;
  /** Grams each ('' means the item's typical weight). */
  grams: string;
}

const PREFS_KEY = 'feeProducts';
const LOCAL_KEY = 'atlas.feeProducts';
export const MAX_PRODUCTS = 40;

const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `f${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

function parse(raw: unknown): FeeProduct[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((p): p is FeeProduct =>
      !!p && typeof p.id === 'string' && typeof p.category === 'string' && typeof p.itemId === 'string'
      && ESTIMATE_ITEMS[p.category]?.some(i => i.id === p.itemId) === true)
    .map(p => ({ ...p, name: typeof p.name === 'string' ? p.name : '', units: String(p.units ?? ''), grams: String(p.grams ?? '') }))
    .slice(0, MAX_PRODUCTS);
}

// ── The store ─────────────────────────────────────────────────────────────────────────────────────────

type Where = 'account' | 'device';
interface State { products: FeeProduct[]; where: Where; ready: boolean }
let state: State = { products: [], where: 'device', ready: false };
const listeners = new Set<() => void>();
const emit = () => listeners.forEach(l => l());
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
const SERVER_STATE: State = { products: [], where: 'device', ready: false };

let loadedFor: string | null | undefined; // uid the store holds; null = signed out; undefined = not loaded
let saveTimer: ReturnType<typeof setTimeout> | null = null;
let tokenFn: (() => Promise<string | null>) | null = null;
let onSyncError: (() => void) | null = null;

function readLocal(): FeeProduct[] {
  try { return parse(JSON.parse(localStorage.getItem(LOCAL_KEY) ?? '[]')); } catch { return []; }
}

function persist(products: FeeProduct[]) {
  if (state.where === 'device') {
    try { localStorage.setItem(LOCAL_KEY, JSON.stringify(products)); } catch { /* private mode: keep in memory */ }
    return;
  }
  // Typing a volume shouldn't write the account on every keystroke.
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    saveTimer = null;
    try {
      await patchSettings(await (tokenFn?.() ?? Promise.resolve(null)), { [PREFS_KEY]: state.products });
    } catch {
      onSyncError?.();
    }
  }, 800);
}

function set(products: FeeProduct[]) {
  state = { ...state, products: products.slice(0, MAX_PRODUCTS) };
  emit();
  persist(state.products);
}

async function load(uid: string | null, getToken: () => Promise<string | null>) {
  loadedFor = uid;
  if (!uid) {
    state = { products: readLocal(), where: 'device', ready: true };
    emit();
    return;
  }
  const prefs = await fetchSettings(await getToken());
  if (loadedFor !== uid) return; // signed out or switched while loading
  let products = parse(prefs[PREFS_KEY]);
  const local = readLocal();
  // First sign-in after building a list on this device: bring it into the account.
  if (!products.length && local.length) {
    products = local;
    state = { products, where: 'account', ready: true };
    persist(products);
    try { localStorage.removeItem(LOCAL_KEY); } catch { /* ignore */ }
  } else {
    state = { products, where: 'account', ready: true };
  }
  emit();
}

// ── The hook ──────────────────────────────────────────────────────────────────────────────────────────

export function useFeeProducts() {
  const { user, getToken, showToast } = useAuth();
  const uid = user?.uid ?? null;
  const s = useSyncExternalStore(subscribe, () => state, () => SERVER_STATE);
  useEffect(() => {
    tokenFn = getToken;
    onSyncError = () => showToast("Couldn't save your products to your account. Try again shortly.");
    if (loadedFor !== uid) void load(uid, getToken);
  }, [uid, getToken, showToast]);

  return {
    products: s.products,
    where: s.where,
    ready: s.ready,
    add(category: string, itemId?: string) {
      const items = ESTIMATE_ITEMS[category];
      if (!items || state.products.length >= MAX_PRODUCTS) return;
      set([...state.products, { id: newId(), category, itemId: itemId ?? items[0].id, name: '', units: '', grams: '' }]);
    },
    update(id: string, patch: Partial<Omit<FeeProduct, 'id'>>) {
      set(state.products.map(p => (p.id === id ? { ...p, ...patch } : p)));
    },
    remove(id: string) {
      set(state.products.filter(p => p.id !== id));
    },
  };
}

/** The product's item, its yearly units and its weight in grams (the typical weight when not entered). */
export function productLine(p: FeeProduct): { item: EstimateItem; units: number; grams: number } | null {
  const item = ESTIMATE_ITEMS[p.category]?.find(i => i.id === p.itemId);
  if (!item) return null;
  const units = Number(p.units.replace(/,/g, ''));
  const grams = p.grams === '' ? item.grams : Number(p.grams);
  return { item, units: Number.isFinite(units) ? units : 0, grams: Number.isFinite(grams) ? grams : item.grams };
}

/** What to call a product: the reader's name, else the item's label. */
export function productTitle(p: FeeProduct): string {
  return p.name.trim() || ESTIMATE_ITEMS[p.category]?.find(i => i.id === p.itemId)?.label || 'Product';
}

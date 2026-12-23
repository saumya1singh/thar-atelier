import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { CODES, CURRENCIES, RATES_TTL, RATES_URL, suggestCurrency, type Currency } from '../config/currencies';
import { PRODUCTS, type Product } from '../config/products';
import { DESTINATIONS, type SizeRegion } from '../config/duties';
import { SIZES, type Size } from '../config/sizes';
import { BRAND } from '../config/brand';

const KEY = 'thar:';
export function readLocal<T>(k: string, init: T): T { try { const v = localStorage.getItem(KEY + k); return v ? (JSON.parse(v) as T) : init; } catch { return init; } }
export function usePersist<T>(k: string, init: T) {
  const [v, set] = useState<T>(() => readLocal(k, init));
  useEffect(() => { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch { /* private mode: keep in memory */ } }, [k, v]);
  useEffect(() => { const h = (e: StorageEvent) => { if (e.key === KEY + k && e.newValue) try { set(JSON.parse(e.newValue)); } catch { /* ignore */ } }; addEventListener('storage', h); return () => removeEventListener('storage', h); }, [k]);
  return [v, set] as const;
}
export interface CartLine { id: string; size: Size; qty: number }
export interface Order { id: string; at: number; name: string; email: string; address: string; city: string; postcode: string; country: string; payment: string; currency: Currency; lines: (CartLine & { unit: number })[]; subtotal: number; duty: number; tax: number; shipping: number; total: number; preorder: boolean }
export interface Signup { email: string; at: number }
export interface Message { name: string; email: string; topic: string; body: string; at: number }
type Overrides = Record<string, { price?: number; stock?: Partial<Record<Size, number>> }>;
/** The /live/ copy of the site always shows the shop as it looks after the drop. */
const LIVE_PREVIEW = /\/live(\/|$)/.test(location.pathname);
export type DropMode = 'auto' | 'soon' | 'live';

function useStoreValue() {
  const [cart, setCart] = usePersist<CartLine[]>('cart', []);
  const [wishlist, setWishlist] = usePersist<string[]>('wishlist', []);
  const [orders, setOrders] = usePersist<Order[]>('orders', []);
  const [signups, setSignups] = usePersist<Signup[]>('signups', []);
  const [messages, setMessages] = usePersist<Message[]>('messages', []);
  const [overrides, setOverrides] = usePersist<Overrides>('overrides', {});
  const [mode, setMode] = usePersist<DropMode>('mode', 'auto');
  const [currency, setCurrency] = usePersist<Currency>('currency', suggestCurrency());
  const guess = DESTINATIONS.find(d => d.currency === suggestCurrency()) ?? DESTINATIONS[0];
  const [country, setCountry] = usePersist<string>('country', guess.code);
  const [region, setRegion] = usePersist<SizeRegion>('region', guess.region);
  const [unit, setUnit] = usePersist<'cm' | 'in'>('unit', guess.region === 'US' ? 'in' : 'cm');
  const [mySize, setMySize] = usePersist<Size | ''>('mySize', '');
  const [rates, setRates] = usePersist<{ at: number; r: Partial<Record<Currency, number>> }>('rates', { at: 0, r: {} });
  const [toast, setToast] = useState<{ text: string; link?: [string, string]; n: number } | null>(null);
  const [passed, setPassed] = useState(Date.now() >= BRAND.dropAt);

  useEffect(() => { if (passed) return; const t = setInterval(() => Date.now() >= BRAND.dropAt && setPassed(true), 1000); return () => clearInterval(t); }, [passed]);
  useEffect(() => {
    let off = false;
    const load = () => {
      if (Date.now() - readLocal('rates', { at: 0 }).at < RATES_TTL) return;
      fetch(RATES_URL).then(r => r.json()).then(j => { if (off || j?.result !== 'success') return; const r: Partial<Record<Currency, number>> = {}; for (const c of CODES) if (j.rates?.[c] > 0) r[c] = j.rates[c]; setRates({ at: Date.now(), r }); }).catch(() => { /* built-in rates stay in use */ });
    };
    load(); const t = setInterval(load, 5 * 60 * 1000); return () => { off = true; clearInterval(t); };
  }, [setRates]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 4200); return () => clearTimeout(t); }, [toast]);

  const products = useMemo<Product[]>(() => PRODUCTS.map(p => { const o = overrides[p.id]; return o ? { ...p, price: o.price ?? p.price, stock: { ...p.stock, ...o.stock } } : p; }), [overrides]);
  const product = useCallback((id: string) => products.find(p => p.id === id)!, [products]);
  const convert = useCallback((inr: number, c: Currency = currency) => { const { fallback, step } = CURRENCIES[c]; return Math.round((inr * (c === 'INR' ? 1 : rates.r[c] ?? fallback)) / step) * step; }, [currency, rates]);
  const fmt = useCallback((n: number, c: Currency = currency) => new Intl.NumberFormat(CURRENCIES[c].locale, { style: 'currency', currency: c, currencyDisplay: c === 'AED' ? 'code' : 'narrowSymbol', maximumFractionDigits: 0, minimumFractionDigits: 0 }).format(n).replace(/\u00a0/g, ' ').replace('\uffe5', '\u00a5'), [currency]);
  const money = useCallback((inr: number) => fmt(convert(inr)), [fmt, convert]);
  const say = useCallback((text: string, link?: [string, string]) => setToast({ text, link, n: Date.now() }), []);

  const add = useCallback((id: string, size: Size, qty = 1, quiet = false) => {
    const max = product(id).stock[size]; if (max < 1) { say(`${product(id).name} is sold out in ${size}`); return false; }
    setCart(c => { const i = c.findIndex(l => l.id === id && l.size === size); return i < 0 ? [...c, { id, size, qty: Math.min(qty, max) }] : c.map((l, j) => (j === i ? { ...l, qty: Math.min(l.qty + qty, max) } : l)); });
    if (!quiet) say(`${product(id).name}, size ${size}, is in your bag`, ['View bag', '/cart']); return true;
  }, [product, say, setCart]);
  const setQty = useCallback((id: string, size: Size, qty: number) => setCart(c => qty < 1 ? c.filter(l => !(l.id === id && l.size === size)) : c.map(l => l.id === id && l.size === size ? { ...l, qty: Math.min(qty, Math.max(1, product(id).stock[size])) } : l)), [product, setCart]);
  const toggleWish = useCallback((id: string) => { const has = wishlist.includes(id); setWishlist(has ? wishlist.filter(x => x !== id) : [...wishlist, id]); say(has ? 'Removed from your wishlist' : 'Saved to your wishlist', has ? undefined : ['View wishlist', '/wishlist']); }, [wishlist, setWishlist, say]);
  const bestSize = useCallback((id: string): Size | null => { const s = product(id).stock; if (mySize && s[mySize] > 0) return mySize; if (s.M > 0) return 'M'; return SIZES.find(z => s[z] > 0) ?? null; }, [product, mySize]);
  const live = LIVE_PREVIEW || mode === 'live' || (mode === 'auto' && passed);
  const lines = useMemo(() => cart.filter(l => PRODUCTS.some(p => p.id === l.id)), [cart]);
  const subtotal = lines.reduce((s, l) => s + product(l.id).price * l.qty, 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const placeOrder = (o: Order) => {
    setOrders(x => [o, ...x]); setCart([]);
    setOverrides(v => { const n = { ...v }; for (const l of o.lines) n[l.id] = { ...n[l.id], stock: { ...n[l.id]?.stock, [l.size]: Math.max(0, product(l.id).stock[l.size] - l.qty) } }; return n; });
  };
  return { cart: lines, count, subtotal, add, setQty, wishlist, toggleWish, orders, placeOrder, signups, setSignups, messages, setMessages, overrides, setOverrides, mode, setMode, live, currency, setCurrency, country, setCountry, region, setRegion, unit, setUnit, mySize, setMySize, products, product, convert, fmt, money, rates, toast, setToast, say, bestSize };
}
type Store = ReturnType<typeof useStoreValue>;
const Ctx = createContext<Store | null>(null);
export const StoreProvider = ({ children }: { children: ReactNode }) => <Ctx.Provider value={useStoreValue()}>{children}</Ctx.Provider>;
export const useStore = () => useContext(Ctx)!;
/** Landed cost with each line rounded in the display currency, so the lines always add up to the total. */
export function useLanded(l: { subtotal: number; shipping: number; duty: number; tax: number }) { const { convert } = useStore(); const items = convert(l.subtotal), shipping = convert(l.shipping), duty = convert(l.duty), tax = convert(l.tax); return { items, shipping, duty, tax, total: items + shipping + duty + tax }; }
export const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim());

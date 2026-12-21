import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CODES, CURRENCIES, type Currency } from '../config/currencies';
import { useStore } from '../lib/store';
import { Icon, Lotus, Newsletter, useCountdown } from './Ui';

const NAV = [['/shop', 'Shop'], ['/lookbook', 'Lookbook'], ['/craft', 'Our Craft'], ['/stylist', 'Stylist'], ['/size-guide', 'Size Guide']];
function CurrencySelect({ className = '' }: { className?: string }) { const { currency, setCurrency } = useStore(); return <label className={`relative ${className}`}><span className="sr-only">Currency</span><select value={currency} onChange={e => setCurrency(e.target.value as Currency)} className="bg-transparent min-h-[44px] sm:pr-1 sm:pl-2 cursor-pointer text-[15px]">{CODES.map(c => <option key={c} value={c} aria-label={CURRENCIES[c].label}>{c}</option>)}</select></label>; }
function Bar() { const { live } = useStore(); const c = useCountdown(); return <div className="bg-ink text-sand-100 text-center text-sm py-2 px-4">{live ? <Link to="/shop">The Spring/Summer '27 capsule is live. <span className="underline underline-offset-4">Shop now</span></Link> : <>Dropping 1 January 2027, 00:00 IST<span className="hidden sm:inline">. Pre-orders are open</span> <span className="tabular-nums text-gold-light ml-2 whitespace-nowrap">{c.d}d {c.h}h {c.m}m</span></>}</div>; }
export function Header() {
  const { count, wishlist } = useStore(); const [open, setOpen] = useState(false); const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false); addEventListener('keydown', k); return () => { document.body.style.overflow = ''; removeEventListener('keydown', k); }; }, [open]);
  return <><Bar /><header className="sticky top-0 z-40 bg-sand-50 border-b border-sand-200">
    <div className="wrap h-16 md:h-20 grid grid-cols-[1fr_auto_1fr] items-center">
      <div className="flex items-center"><button className="lg:hidden -ml-2.5 w-11 h-11 grid place-items-center" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}><Icon n={open ? 'x' : 'menu'} /></button>
        <nav aria-label="Main" className="hidden lg:flex gap-6 text-[15px]">{NAV.map(([to, l]) => <NavLink key={to} to={to} className={({ isActive }) => `py-2 whitespace-nowrap underline-offset-8 decoration-gold hover:underline ${isActive ? 'underline' : ''}`}>{l}</NavLink>)}</nav></div>
      <Link to="/" className="font-serif text-[1.12rem] sm:text-[1.7rem] tracking-[.09em] sm:tracking-[.14em] font-medium whitespace-nowrap px-1 sm:px-2" aria-label="THAR ATELIER home">THAR ATELIER</Link>
      <div className="flex items-center justify-end -mr-2.5"><CurrencySelect /><Link to="/orders" aria-label="My orders" className="hidden sm:grid w-11 h-11 place-items-center"><Icon n="user" /></Link><Link to="/wishlist" aria-label={`Wishlist, ${wishlist.length} saved`} className="hidden sm:grid w-11 h-11 place-items-center relative"><Icon n="heart" fill={wishlist.length > 0} /></Link>
        <Link to="/cart" aria-label={`Bag, ${count} ${count === 1 ? 'item' : 'items'}`} className="w-11 h-11 grid place-items-center relative"><Icon n="bag" />{count > 0 && <span className="absolute top-0.5 right-0 bg-gold-deep text-white text-xs min-w-[18px] h-[18px] rounded-full grid place-items-center px-1 tabular-nums">{count}</span>}</Link></div>
    </div></header>
    {open && <div className="lg:hidden fixed inset-0 z-[60] bg-sand-50 overflow-y-auto" role="dialog" aria-modal="true" aria-label="Menu"><div className="h-16 px-3 flex items-center"><button autoFocus className="w-11 h-11 grid place-items-center" aria-label="Close menu" onClick={() => setOpen(false)}><Icon n="x" /></button></div>
      <nav className="px-6 pb-10">{[...NAV, ['/wishlist', 'Wishlist'], ['/orders', 'My Orders'], ['/contact', 'Contact']].map(([to, l]) => <Link key={to} to={to} onClick={() => setOpen(false)} className="block font-serif text-[1.9rem] py-2.5 border-b border-sand-200">{l}</Link>)}</nav></div>}
  </>;
}
export function Footer() {
  const cols: [string, [string, string][]][] = [['Shop', [['/shop', 'All pieces'], ['/lookbook', 'Lookbook'], ['/wishlist', 'Wishlist'], ['/orders', 'My orders']]], ['Help', [['/shipping', 'Shipping & returns'], ['/size-guide', 'Size guide'], ['/faq', 'FAQ'], ['/contact', 'Contact']]], ['The house', [['/craft', 'Our craft'], ['/stylist', 'Stylist'], ['/privacy', 'Privacy'], ['/terms', 'Terms']]]];
  return <footer className="bg-ink text-sand-100 mt-24"><div className="wrap py-16 md:py-20 grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24"><div><Lotus className="w-20 text-gold-light mb-6 -ml-1" /><h2 className="text-3xl md:text-4xl mb-6 max-w-md">Hear about the next drop first</h2><div className="max-w-md"><Newsletter dark /></div></div>
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">{cols.map(([t, ls]) => <nav key={t} aria-label={t}><h3 className="font-sans text-[15px] font-medium text-gold-light mb-3">{t}</h3><ul>{ls.map(([to, l]) => <li key={to}><Link to={to} className="inline-block py-1.5 text-[15px] hover:text-gold-light">{l}</Link></li>)}</ul></nav>)}</div></div>
    <div className="wrap py-6 border-t border-sand-50/15 text-sm text-sand-300 flex flex-wrap gap-x-8 gap-y-1"><span>© 2026 THAR ATELIER</span><span>Demonstration store. No real payments are taken.</span></div></footer>;
}
export function Toast() { const { toast, setToast } = useStore(); return <div aria-live="polite" className="fixed z-[70] inset-x-4 top-20 sm:left-auto sm:right-6 sm:top-28 pointer-events-none flex justify-center">{toast && <div key={toast.n} className="rise pointer-events-auto bg-ink text-sand-50 px-5 py-3.5 shadow-xl flex items-center gap-5 max-w-md"><span>{toast.text}</span>{toast.link && <Link to={toast.link[1]} onClick={() => setToast(null)} className="underline underline-offset-4 decoration-gold-light whitespace-nowrap">{toast.link[0]}</Link>}</div>}</div>; }

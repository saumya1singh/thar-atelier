import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { img, BRAND } from '../config/brand';
import type { Product } from '../config/products';
import { SIZES } from '../config/sizes';
import { useStore, validEmail } from '../lib/store';

export function useTitle(t: string) { useEffect(() => { document.title = t ? `${t} | THAR ATELIER` : "THAR ATELIER | Spring/Summer '27 Global Capsule"; }, [t]); }
const P: Record<string, ReactNode> = {
  bag: <path d="M5 8h14l1 13H4L5 8Zm4 0V6a3 3 0 0 1 6 0v2" />, heart: <path d="M12 20S4 15 4 9.3A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.3C20 15 12 20 12 20Z" />, menu: <path d="M3 7h18M3 12h18M3 17h18" />, x: <path d="M5 5l14 14M19 5L5 19" />,
  chat: <path d="M4 5h16v11H11l-5 4v-4H4V5Zm4 4h8M8 12h5" />, plus: <path d="M12 5v14M5 12h14" />, minus: <path d="M5 12h14" />, send: <path d="M4 12h15M13 6l6 6-6 6" />, spin: <path d="M20 12a8 3.4 0 1 1-4-3M16 5l.4 4L12.6 10" />, check: <path d="M5 12.5l4.5 4.5L19 7.5" />, zoom: <path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Zm5-1.5L21 21M10.5 8v5M8 10.500h5" />, user: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" />,
};
export const Icon = ({ n, size = 22, fill = false }: { n: string; size?: number; fill?: boolean }) => <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{P[n]}</svg>;

export function Img({ src, alt, className = '', eager = false, w = 1000, h = 1250, style }: { src: string; alt: string; className?: string; eager?: boolean; w?: number; h?: number; style?: React.CSSProperties }) {
  return <img src={img(src)} alt={alt} width={w} height={h} loading={eager ? 'eager' : 'lazy'} decoding="async" className={className} style={style} />;
}
export function Heart({ id, className = '' }: { id: string; className?: string }) {
  const { wishlist, toggleWish, product } = useStore(); const on = wishlist.includes(id);
  return <button onClick={() => toggleWish(id)} aria-pressed={on} aria-label={`${on ? 'Remove' : 'Save'} ${product(id).name} ${on ? 'from' : 'to'} wishlist`} className={`grid place-items-center w-11 h-11 transition-colors ${on ? 'text-madder' : 'hover:text-madder'} ${className}`}><Icon n="heart" fill={on} /></button>;
}
export function ProductCard({ p, eager }: { p: Product; eager?: boolean }) {
  const { money } = useStore(); const left = SIZES.reduce((s, z) => s + p.stock[z], 0);
  return <article className="group relative">
    <Link to={`/product/${p.slug}`} className="block">
      <div className="relative overflow-hidden bg-sand-200 aspect-[4/5]">
        <Img src={`products/${p.id}-front.webp`} alt={`${p.name}, front view`} eager={eager} className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 group-hover:opacity-0" />
        <Img src={`products/${p.id}-back.webp`} alt="" className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        {left === 0 && <span className="absolute left-3 top-3 bg-ink text-sand-50 text-sm px-3 py-1">Sold out</span>}
        {left > 0 && left < 30 && <span className="absolute left-3 top-3 bg-sand-50 text-sm px-3 py-1">Only {left} left</span>}
      </div>
      <h3 className="mt-4 text-[1.45rem] leading-tight pr-8">{p.name}</h3>
      <p className="mt-1 text-ink-mute text-[15px]">{p.colour}</p>
      <p className="mt-1 tabular-nums">{money(p.price)}</p>
    </Link>
    <Heart id={p.id} className="absolute right-1 top-1" />
  </article>;
}
export function Newsletter({ dark = false }: { dark?: boolean }) {
  const { signups, setSignups, live } = useStore(); const [e, setE] = useState(''), [err, setErr] = useState(''), [ok, setOk] = useState(false);
  if (ok) return <p role="status" className="flex items-center gap-3 text-lg"><Icon n="check" /> You are on the list. We will write before {live ? 'the next' : 'the'} drop.</p>;
  return <form noValidate onSubmit={ev => { ev.preventDefault(); if (!validEmail(e)) { setErr('Enter an email address like name@example.com.'); return; } const m = e.trim().toLowerCase(); if (!signups.some(s => s.email === m)) setSignups([{ email: m, at: Date.now() }, ...signups]); setOk(true); }}>
    <div className="flex flex-col sm:flex-row gap-3"><label className="flex-1"><span className="sr-only">Email address</span><input type="email" autoComplete="email" value={e} onChange={x => { setE(x.target.value); setErr(''); }} aria-invalid={!!err} placeholder="Email address" className={`field ${dark ? 'border-sand-300/50 text-sand-50 placeholder:text-sand-300 focus:border-gold-light focus:ring-gold-light' : ''}`} /></label>
      <button className={`btn ${dark ? 'bg-gold-light text-ink hover:bg-sand-50' : 'bg-ink text-sand-50 hover:bg-gold-deep'}`}>Join the list</button></div>
    {err && <p role="alert" className={`mt-2 text-[15px] ${dark ? 'text-gold-light' : 'text-madder'}`}>{err}</p>}
  </form>;
}
export function useCountdown() { const [n, set] = useState(Date.now()); useEffect(() => { const t = setInterval(() => set(Date.now()), 1000); return () => clearInterval(t); }, []); const d = Math.max(0, BRAND.dropAt - n); return { d: Math.floor(d / 864e5), h: Math.floor(d / 36e5) % 24, m: Math.floor(d / 6e4) % 60, s: Math.floor(d / 1e3) % 60 }; }
export function Countdown() {
  const c = useCountdown();
  return <div role="timer" aria-label={`${c.d} days, ${c.h} hours and ${c.m} minutes until the drop`} className="flex gap-5 sm:gap-8" >{([['Days', c.d], ['Hours', c.h], ['Minutes', c.m], ['Seconds', c.s]] as const).map(([l, v]) => <div key={l} aria-hidden><div className="font-serif text-[2.6rem] sm:text-6xl leading-none tabular-nums lining-nums">{String(v).padStart(2, '0')}</div><div className="text-sm mt-1.5">{l}</div></div>)}</div>;
}
export const Lotus = ({ className = '' }: { className?: string }) => <svg viewBox="0 0 120 60" className={className} fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden><path d="M60 52C50 40 50 22 60 8c10 14 10 32 0 44Z" /><path d="M60 52C44 46 36 32 38 16c12 6 20 18 22 36ZM60 52c16-6 24-20 22-36-12 6-20 18-22 36Z" /><path d="M60 52C42 54 26 46 20 30c16-1 32 7 40 22ZM60 52c18 2 34-6 40-22-16-1-32 7-40 22Z" /><path d="M60 52C44 60 22 58 8 46c14-6 36-4 52 6ZM60 52c16 8 38 6 52-6-14-6-36-4-52 6Z" /></svg>;
export const PageHead = ({ title, children }: { title: string; children?: ReactNode }) => <header className="wrap pt-14 md:pt-24 pb-10 md:pb-14"><h1 className="text-5xl md:text-7xl rise">{title}</h1>{children && <div className="mt-5 text-lg text-ink-soft max-w-[58ch] rise" style={{ animationDelay: '.1s' }}>{children}</div>}</header>;
export function Empty({ title, text, to = '/shop', cta = 'Browse the capsule' }: { title: string; text: string; to?: string; cta?: string }) { return <div className="wrap py-24 md:py-32 text-center"><Lotus className="w-28 mx-auto text-gold mb-8" /><h1 className="text-4xl md:text-5xl mb-4">{title}</h1><p className="text-ink-soft mb-8 max-w-md mx-auto">{text}</p><Link to={to} className="btn-dark">{cta}</Link></div>; }
export function Rich({ text }: { text: string }) { return <>{text.split(/\n{2,}/).map((para, i) => <p key={i} className="mb-3 last:mb-0">{para.split('\n').map((ln, j) => <span key={j}>{j > 0 && <br />}{ln.replace(/^#+\s*/, '').split(/(\*\*[^*]+\*\*)/).map((s, k) => s.startsWith('**') && s.endsWith('**') ? <strong key={k} className="font-medium text-ink">{s.slice(2, -2)}</strong> : s.replace(/\*\*/g, ''))}</span>)}</p>)}</>; }

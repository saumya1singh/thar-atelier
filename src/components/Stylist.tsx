import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { askStylist, type Ctx, type Reply } from '../lib/stylist';
import { usePersist, useStore } from '../lib/store';
import { SIZES } from '../config/sizes';
import { Icon, Img, Rich } from './Ui';
interface Msg { role: 'user' | 'assistant'; content: string; reply?: Reply }
const HELLO: Msg = { role: 'assistant', content: 'Namaste. Tell me where you are going, the city and the weather, and I will build the look and tell you the story behind it.' };
const IDEAS = ['Pair the Indigo Pichwai Bomber for a chilly gallery opening in Soho, London', 'Dress me for a black-tie dinner in Dubai', 'What size am I at 170 cm and 62 kg?', 'What will the trench cost delivered to Paris?'];
function Look({ reply }: { reply: Reply }) {
  const { product, money, add, bestSize, say } = useStore(); const [done, setDone] = useState(false);
  const items = reply.items.map(i => product(i)).filter(Boolean); if (!items.length) return null;
  const size = (id: string) => (reply.size && product(id).stock[reply.size] > 0 ? reply.size : bestSize(id)), ok = items.filter(p => size(p.id));
  return <div className="mt-4 border-t border-sand-300 pt-4"><ul className="space-y-3">{items.map(p => <li key={p.id}><Link to={`/product/${p.slug}`} className="flex gap-3 items-center"><Img src={`products/${p.id}-front.webp`} alt="" className="w-14 h-[70px] object-cover" /><span className="flex-1 leading-snug">{p.name}<br /><span className="text-ink-mute text-[15px] tabular-nums">{money(p.price)}{size(p.id) ? `, size ${size(p.id)}` : ', sold out'}</span></span></Link></li>)}</ul>
    {ok.length > 0 && (done ? <Link to="/cart" className="btn-line w-full mt-4">Added. View bag</Link> : <button className="btn-dark w-full mt-4 !px-3" onClick={() => { ok.forEach(p => add(p.id, size(p.id)!, 1, true)); setDone(true); say(ok.length > 1 ? 'The look is in your bag' : `${ok[0].name} is in your bag`, ['View bag', '/cart']); }}>{ok.length > 1 ? 'Add this look to cart' : 'Add to cart'}</button>)}</div>;
}
export function Chat({ tall = false }: { tall?: boolean }) {
  const s = useStore(); const [msgs, setMsgs] = usePersist<Msg[]>('chat', [HELLO]); const [q, setQ] = useState(''), [busy, setBusy] = useState(false), [reveal, setReveal] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null), alive = useRef(true); useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight }); }, [msgs.length, busy]);
  useEffect(() => { if (reveal === null) return; const full = msgs[msgs.length - 1].content.length; if (reveal >= full) { setReveal(null); setTimeout(() => { const b = box.current; if (b && b.scrollHeight - b.scrollTop - b.clientHeight < 700) b.scrollTo({ top: b.scrollHeight, behavior: 'smooth' }); }, 60); return; } const t = setTimeout(() => { setReveal(r => (r === null ? null : r + 9)); const b = box.current; if (b && b.scrollHeight - b.scrollTop - b.clientHeight < 90) b.scrollTop = b.scrollHeight; }, 16); return () => clearTimeout(t); }, [reveal, msgs]);
  const send = async (text: string) => {
    text = text.trim().slice(0, 600); if (!text || busy) return; const hist = msgs.slice(1).map(({ role, content }) => ({ role, content })); setMsgs(m => [...m, { role: 'user', content: text }]); setQ(''); setBusy(true);
    const ctx: Ctx = { products: s.products, money: s.money, currency: s.currency, region: s.region, mySize: s.mySize, country: s.country }; const reply = await askStylist(text, ctx, hist);
    if (reply.size && SIZES.includes(reply.size) && !s.mySize) s.setMySize(reply.size);
    setMsgs(m => [...m, { role: 'assistant' as const, content: reply.text, reply }].slice(-40)); if (alive.current) { setBusy(false); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setReveal(0); }
  };
  return <div className={`flex flex-col ${tall ? 'h-[72vh] min-h-[480px]' : 'h-full'} bg-sand-50`}>
    <div ref={box} className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5 space-y-4" aria-live="polite" aria-busy={busy}>
      {msgs.map((m, i) => { const typing = reveal !== null && i === msgs.length - 1; return <div key={i} className={m.role === 'user' ? 'ml-auto max-w-[85%] bg-ink text-sand-50 px-4 py-3 w-fit' : 'max-w-[94%] bg-sand-200 px-4 py-4 text-ink-soft'}>{m.role === 'user' ? m.content : <Rich text={typing ? m.content.slice(0, reveal!) : m.content} />}{m.reply && !typing && <Look reply={m.reply} />}</div>; })}
      {busy && <div className="bg-sand-200 px-4 py-3 w-fit dots" role="status"><span className="sr-only">The stylist is thinking</span>{[0, 1, 2].map(i => <i key={i} className="inline-block w-1.5 h-1.5 bg-ink rounded-full mx-0.5" />)}</div>}
      {msgs.length === 1 && !busy && <div className="space-y-2">{IDEAS.map(t => <button key={t} onClick={() => send(t)} className="block w-full text-left border border-sand-500 px-4 py-3 hover:border-ink transition-colors">{t}</button>)}</div>}
    </div>
    <form onSubmit={e => { e.preventDefault(); send(q); }} className="border-t border-sand-300 p-3 flex gap-2"><label className="flex-1"><span className="sr-only">Message the stylist</span><input value={q} onChange={e => setQ(e.target.value)} maxLength={600} placeholder="Occasion, city, weather…" className="field" /></label><button aria-label="Send" disabled={!q.trim() || busy} className="btn-dark !px-4"><Icon n="send" /></button></form>
    <p className="px-4 pb-3 text-[13px] text-ink-mute leading-snug flex justify-between gap-3"><span>Messages may be sent to a free AI service. Please leave out personal details.</span>{msgs.length > 1 && <button className="link shrink-0" onClick={() => { setMsgs([HELLO]); setReveal(null); }}>Start over</button>}</p>
  </div>;
}
export function ChatWidget({ lift }: { lift?: boolean }) {
  const [open, setOpen] = useState(false); const { pathname } = useLocation(); const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [pathname]); useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } }; addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [open]);
  return <>{open && <section role="dialog" aria-label="Cultural Stylist and Fit Concierge" className="fixed z-50 inset-0 sm:inset-auto sm:right-6 sm:bottom-24 sm:w-[410px] sm:h-[min(640px,calc(100dvh-140px))] bg-sand-50 shadow-2xl flex flex-col rise"><header className="bg-ink text-sand-50 pl-5 pr-2 py-2 flex items-center justify-between"><h2 className="text-xl">Cultural Stylist</h2><div className="flex items-center"><Link to="/stylist" className="px-3 py-2 text-[15px] underline underline-offset-4 decoration-gold-light">Full page</Link><button autoFocus aria-label="Close stylist" onClick={() => { setOpen(false); }} className="w-11 h-11 grid place-items-center"><Icon n="x" /></button></div></header><div className="flex-1 min-h-0"><Chat /></div></section>}
    <button ref={btn} onClick={() => setOpen(!open)} aria-expanded={open} className={`fixed z-[45] right-4 sm:right-6 ${lift ? 'bottom-[96px] md:bottom-6' : 'bottom-5 sm:bottom-6'} bg-ink text-sand-50 h-[52px] w-[52px] sm:w-auto sm:px-5 flex items-center justify-center gap-2.5 shadow-lg hover:bg-gold-deep transition-colors`}><Icon n={open ? 'x' : 'chat'} /><span className="sr-only sm:not-sr-only">{open ? 'Close' : 'Ask the stylist'}</span></button></>;
}

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Product } from '../config/products';
import { img } from '../config/brand';
import { Icon } from './Ui';
const N = 36, T = Math.tan((18 * Math.PI) / 360);
/** Projects a garment-space point into the pre-rendered frame (same camera as art/jobs.js). */
function project(p: [number, number, number], deg: number, v: { cy: number; d: number }) {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), x = c * p[0] - s * p[2], z = s * p[0] + c * p[2], y = p[1];
  const fl = Math.hypot(0.16, v.d), fy = -0.16 / fl, fz = -v.d / fl, dy = y - v.cy - 0.16, dz = z - v.d;
  const depth = dy * fy + dz * fz, up = dy * -fz + dz * fy;
  return { left: 50 + (x / (depth * 2 * T)) * 125, top: 50 - (up / (depth * 2 * T)) * 100, seen: z / Math.hypot(x, z) > 0.3 };
}
export default function Orbit({ p }: { p: Product }) {
  const [deg, setDeg] = useState(0), [loaded, setLoaded] = useState(0), [spot, setSpot] = useState<number | null>(null);
  const drag = useRef<{ x: number; d: number } | null>(null), touched = useRef(false), raf = useRef(0), cur = useRef(0); cur.current = deg;
  const src = (i: number) => img(`spin/${p.id}/${String(i).padStart(2, '0')}.webp`);
  useEffect(() => { let off = false; setLoaded(0); const keep = Array.from({ length: N }, (_, i) => { const m = new Image(); m.onload = m.onerror = () => !off && setLoaded(n => n + 1); m.src = src(i); return m; }); return () => { off = true; keep.length = 0; }; /* eslint-disable-next-line */ }, [p.id]);
  const ready = loaded >= N;
  const to = useCallback((target: number, ms = 900) => { cancelAnimationFrame(raf.current); const from = cur.current, diff = ((((target - from) % 360) + 540) % 360) - 180, t0 = performance.now(); const step = (t: number) => { const k = Math.min(1, (t - t0) / ms), e = 1 - (1 - k) ** 3; setDeg(from + diff * e); if (k < 1) raf.current = requestAnimationFrame(step); }; raf.current = requestAnimationFrame(step); }, []);
  useEffect(() => { if (!ready || touched.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return; const t0 = performance.now(); const step = (t: number) => { if (touched.current) return; const k = Math.min(1, (t - t0) / 3600); setDeg(360 * (k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2)); if (k < 1) raf.current = requestAnimationFrame(step); }; raf.current = requestAnimationFrame(step); return () => cancelAnimationFrame(raf.current); }, [ready]);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const frame = ((Math.round(deg / 10) % N) + N) % N, shown = frame * 10;
  const open = (i: number) => { touched.current = true; const [x, , z] = p.hotspots[i].p; setSpot(i); to((Math.atan2(x, z) * 180) / Math.PI); };
  return <div>
    <div role="slider" tabIndex={0} aria-label={`Rotate the ${p.name}`} aria-valuemin={0} aria-valuemax={359} aria-valuenow={shown} aria-valuetext={`${shown} degrees`}
      className="relative aspect-[4/5] bg-sand-200 overflow-hidden select-none cursor-grab active:cursor-grabbing touch-pan-y"
      onKeyDown={e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); touched.current = true; cancelAnimationFrame(raf.current); setDeg(d => Math.round(d / 10) * 10 + (e.key === 'ArrowRight' ? 10 : -10)); } }}
      onPointerDown={e => { if ((e.target as HTMLElement).closest('button')) return; touched.current = true; cancelAnimationFrame(raf.current); drag.current = { x: e.clientX, d: cur.current }; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={e => { if (drag.current) setDeg(drag.current.d - ((e.clientX - drag.current.x) / e.currentTarget.clientWidth) * 300); }}
      onPointerUp={() => (drag.current = null)} onPointerCancel={() => (drag.current = null)}>
      <img src={src(ready ? frame : 0)} alt={`${p.name} at ${shown} degrees`} draggable={false} className="w-full h-full object-cover pointer-events-none" width={640} height={800} />
      {!ready && <div className="absolute inset-x-0 bottom-0 p-5 text-center text-[15px]"><div className="h-px bg-sand-500/40 mb-3"><div className="h-px bg-ink transition-all" style={{ width: `${(loaded / N) * 100}%` }} /></div>Preparing the 360° view</div>}
      {ready && p.hotspots.map((h, i) => { const o = project(h.p, shown, p.view); return <button key={h.title} aria-label={`Craft story: ${h.title}`} tabIndex={o.seen ? 0 : -1} onClick={() => open(i)} style={{ left: `${o.left}%`, top: `${o.top}%`, opacity: o.seen ? 1 : 0, pointerEvents: o.seen ? 'auto' : 'none' }} className="absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 grid place-items-center transition-opacity duration-300"><span className={`grid place-items-center w-7 h-7 rounded-full border border-white shadow-md text-[13px] ${spot === i ? 'bg-gold-deep text-white' : 'bg-ink text-white'}`}>{i + 1}</span></button>; })}
      {ready && <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-sand-50/90 px-4 py-2 text-sm flex items-center gap-2 pointer-events-none whitespace-nowrap"><Icon n="spin" size={18} />Drag to rotate</div>}
    </div>
    <div className="mt-5"><h2 className="text-2xl mb-3">Craft Story</h2><div className="flex flex-wrap gap-2">{p.hotspots.map((h, i) => <button key={h.title} onClick={() => (spot === i ? setSpot(null) : open(i))} aria-expanded={spot === i} className={`min-h-[44px] px-4 border text-[15px] transition-colors ${spot === i ? 'bg-ink text-sand-50 border-ink' : 'border-sand-500 hover:border-ink'}`}>{i + 1}. {h.title}</button>)}</div>
      <p aria-live="polite" className="mt-4 min-h-[5rem] text-ink-soft max-w-[60ch]">{spot === null ? 'Choose a point on the garment to read how that detail came to be.' : p.hotspots[spot].body}</p></div>
  </div>;
}

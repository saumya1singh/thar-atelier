// Camera + output list. `cy` / `d` are mirrored in src/config/products.ts for hotspot projection.
export const FRAME = { bomber: [1.225, 3.55], trench: [.98, 4.7], overshirt: [1.19, 3.55], trousers: [.56, 4.2], hoodie: [1.36, 3.85], silk: [1.20, 3.55] };
const P = ['bomber', 'trench', 'overshirt', 'trousers', 'hoodie', 'silk'];
const base = k => ({ figs: [k === 'trousers' ? { trousers: true } : { top: k }], look: [0, FRAME[k][0], 0], cam: [0, FRAME[k][0] + .16, FRAME[k][1]], fov: 18 });
const DET = { bomber: [[-.09, 1.40, .1], 1.25], trench: [[.04, 1.36, .1], 1.45], overshirt: [[.08, 1.33, .1], 1.25], trousers: [[.03, .22, .05], 1.9], hoodie: [[0, 1.48, .08], 1.7], silk: [[0, 1.36, .1], 1.25] };
export const JOBS = [];
for (const k of P) {
  JOBS.push({ ...base(k), name: `products/${k}-front.webp`, w: 1000, h: 1250, rot: 0 }, { ...base(k), name: `products/${k}-side.webp`, w: 1000, h: 1250, rot: 38 }, { ...base(k), name: `products/${k}-back.webp`, w: 1000, h: 1250, rot: 180 });
  const [c, d] = DET[k]; JOBS.push({ ...base(k), name: `products/${k}-detail.webp`, w: 1000, h: 1250, rot: k === 'trousers' ? -40 : -14, look: c, cam: [c[0] - .1, c[1] + .10, c[2] + d], fov: 18 });
  for (let i = 0; i < 36; i++) JOBS.push({ ...base(k), name: `spin/${k}/${String(i).padStart(2, '0')}.webp`, w: 640, h: 800, rot: i * 10, q: .72 });
}
const look = (n, top, set, rot, extra = {}) => JOBS.push({ name: `looks/${n}.webp`, w: 1080, h: 1350, figs: [{ top, trousers: true, mann: top !== 'x', rot }], set, cam: [.25, 1.25, 5.4], look: [0, 1.12, 0], fov: 25, q: .82, ...extra });
look('look-1', 'bomber', 0, .28); look('look-2', 'silk', 2, -.32); look('look-3', 'trench', 3, .30, { cam: [-.5, 1.1, 5.4] }); look('look-4', 'overshirt', 1, -.25, { cam: [.6, 1.2, 5.5] });
look('look-5', 'hoodie', 4, .35, { cam: [0, 1.35, 3.6], look: [.05, 1.32, 0], fov: 25 }); look('look-6', 'bomber', 1, Math.PI + .25, { cam: [.4, 1.35, 3.8], look: [0, 1.25, 0] }); look('look-7', 'silk', 3, .5, { cam: [-.35, 1.4, 3.3], look: [0, 1.38, 0] }); look('look-8', 'trench', 0, Math.PI - .3, { cam: [.7, 1.0, 5.6] });
const trio = [{ top: 'trench', trousers: true, mann: true, pos: [-1.0, 0, -.25], rot: .32 }, { top: 'bomber', trousers: true, mann: true, pos: [0, 0, .28], rot: -.08 }, { top: 'silk', trousers: true, mann: true, pos: [1.0, 0, -.25], rot: -.36 }];
JOBS.push({ name: 'looks/hero.webp', w: 2000, h: 1125, figs: trio, set: 0, ss: 1.6, cam: [-.45, 1.2, 7.1], look: [-.80, 1.22, 0], fov: 24, sun: [.30, .17], q: .82 }, { name: 'looks/hero-m.webp', w: 900, h: 1500, figs: trio.map(f => ({ ...f, pos: [f.pos[0] * .62, 0, f.pos[2] * 1.6] })), set: 0, cam: [0, 1.2, 6.6], look: [0, 1.40, 0], fov: 28, sun: [.02, .20], q: .8 }, { name: 'og.jpg', w: 1200, h: 630, figs: trio, set: 0, cam: [0, 1.15, 6.2], look: [0, 1.25, 0], fov: 22, q: .86 });

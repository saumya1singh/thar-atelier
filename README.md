# THAR ATELIER

Demonstration luxury storefront for the Spring/Summer '27 Global Capsule. Static site: no backend, no keys, no setup for visitors.

**Live:** https://saumya1singh.github.io/thar-atelier/

- Vite, React, TypeScript, Tailwind, HashRouter. Deployed by `.github/workflows/deploy.yml` on every push to `main`.
- `src/config/` holds products, currencies, sizes, duties and looks.
- `src/lib/stylist.ts` is the concierge: a keyless online model with an 8 second limit, and a built-in rule-based stylist behind it.
- Cart, orders, signups and admin edits live in the visitor's own `localStorage`. The admin passcode is a convenience, not security.
- Product and 360° images come from the ray-marched garment renderer in `art/`: `node art/run.mjs` (macOS, Google Chrome).
- Campaign, lookbook and share images (`public/img/looks`, `public/img/og.jpg`) are photographs supplied by the brand. The renderer skips them by default; passing `'.'` would overwrite them with renders.

```bash
npm install
npm run dev
```

## Two links

- `/thar-atelier/` counts down, then goes live by itself at 00:00 IST on 1 January 2027.
- `/thar-atelier/live/` always shows the shop as it looks after the drop. `scripts/live-page.mjs` creates it during the build.

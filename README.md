# THAR ATELIER

Demonstration luxury storefront for the Spring/Summer '27 Global Capsule. Static site: no backend, no keys, no setup for visitors.

**Live:** https://saumya1singh.github.io/thar-atelier/

- Vite, React, TypeScript, Tailwind, HashRouter. Deployed by `.github/workflows/deploy.yml` on every push to `main`.
- `src/config/` holds products, currencies, sizes, duties and looks.
- `src/lib/stylist.ts` is the concierge: a keyless online model with an 8 second limit, and a built-in rule-based stylist behind it.
- Cart, orders, signups and admin edits live in the visitor's own `localStorage`. The admin passcode is a convenience, not security.
- All imagery is original. `art/` contains the motifs and the ray-marched garment renderer: `node art/run.mjs '.' public/img` (macOS, Google Chrome).

```bash
npm install
npm run dev
```

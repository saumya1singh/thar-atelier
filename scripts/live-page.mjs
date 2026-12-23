// Writes dist/live/index.html: the same app, always shown as it looks after the drop.
import fs from 'node:fs';
let html = fs.readFileSync('dist/index.html', 'utf8');
for (const [from, to] of [
  ['Global Capsule drops on 1 January 2027.', 'Global Capsule is live now.'],
  ['Six pieces, dropping 1 January 2027.', 'Six pieces, available now.'],
  ['property="og:url" content="https://saumya1singh.github.io/thar-atelier/"', 'property="og:url" content="https://saumya1singh.github.io/thar-atelier/live/"'],
]) {
  if (!html.includes(from)) throw new Error(`live page: "${from}" not found in index.html`);
  html = html.replace(from, to);
}
fs.mkdirSync('dist/live', { recursive: true });
fs.writeFileSync('dist/live/index.html', html);

// Usage: node art/run.mjs '<regex of output names>' [outDir]   (renders in headless Chrome, writes to public/img)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { spawn } from 'node:child_process';
const [filter = '^(?!looks/|og)', out = 'public/img'] = process.argv.slice(2); const dir = path.dirname(new URL(import.meta.url).pathname.replace(/%20/g, ' '));
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'thar-')); let chrome;
const end = c => { chrome?.kill(); srv.close(); setTimeout(() => { fs.rmSync(prof, { recursive: true, force: true }); process.exit(c); }, 300); };
const srv = http.createServer((q, r) => { const u = new URL(q.url, 'http://x'); if (q.method === 'POST') { const b = []; q.on('data', d => b.push(d)); q.on('end', () => { const buf = Buffer.concat(b); if (u.pathname === '/log') console.log(buf.toString()); else { const f = path.join(out, u.searchParams.get('name')); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, buf); } r.end(); }); return; }
  if (u.pathname === '/done') { r.end(); return end(0); } const f = path.join(dir, u.pathname === '/' ? 'index.html' : u.pathname); if (!fs.existsSync(f)) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', f.endsWith('.js') ? 'text/javascript' : 'text/html'); r.end(fs.readFileSync(f)); });
srv.listen(0, '127.0.0.1', () => { chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--use-angle=metal', '--enable-gpu', '--no-first-run', `--user-data-dir=${prof}`, `http://127.0.0.1:${srv.address().port}/?f=${encodeURIComponent(filter)}`], { stdio: 'ignore' }); });
setTimeout(() => { console.log('TIMEOUT'); end(1); }, 280000);

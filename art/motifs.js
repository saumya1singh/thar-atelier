// Original vector motifs inspired by Pichwai, Bagru dabu, Shekhawati fresco and Mughal-Rajput miniatures.
export const g = (x, y, s, inner, r = 0, fx = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s * fx} ${s})">${inner}</g>`;
let seed = 7; export const reseed = n => (seed = n);
export const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const petal = (w, h) => `M0 0C${-w} ${-h * .35} ${-w * .75} ${-h * .8} 0 ${-h}C${w * .75} ${-h * .8} ${w} ${-h * .35} 0 0Z`;

export function lotus(c1 = '#e9a7a6', c2 = '#f7e3d6', line = '#d8b15a') {
  let o = '';
  const ring = (n, spread, w, h, fill, op = 1) => { for (let i = 0; i < n; i++) { const k = n === 1 ? 0 : (i / (n - 1)) * 2 - 1; const ord = k * spread; o += `<path d="${petal(w, h * (1 - Math.abs(k) * .22))}" transform="rotate(${ord})" fill="${fill}" stroke="${line}" stroke-width="1.6" opacity="${op}"/>`; } };
  ring(9, 98, 15, 62, c1); ring(6, 62, 16, 68, c2); ring(5, 46, 14, 62, c1); ring(3, 22, 15, 66, c2); ring(1, 0, 15, 60, c1);
  for (let i = -3; i <= 3; i++) o += `<path d="M0 -6L${i * 4} -30" stroke="${line}" stroke-width="1" opacity=".7"/>`;
  return o + `<path d="M-22 2Q0 14 22 2Q0 -8 -22 2Z" fill="#54704a" stroke="${line}" stroke-width="1.2"/>`;
}
export const bud = (c1 = '#e9a7a6', line = '#d8b15a') => `<path d="${petal(15, 50)}" fill="${c1}" stroke="${line}" stroke-width="1.5"/><path d="${petal(8, 46)}" fill="#f7e3d6" stroke="${line}" stroke-width="1"/><path d="M-11 -4Q0 8 11 -4L7 -18L0 -6L-7 -18Z" fill="#54704a"/>`;
export function pad(c = '#3f6a55', line = '#a9b87a') {
  let o = `<ellipse rx="44" ry="25" fill="${c}" stroke="${line}" stroke-width="1.6"/>`;
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; o += `<path d="M0 0L${Math.cos(a) * 40} ${Math.sin(a) * 22}" stroke="${line}" stroke-width=".9" opacity=".75"/>`; }
  return o + `<path d="M0 0L-10 -25L10 -25Z" fill="#0000001f"/>`;
}
export const stem = (h, bend = 14, c = '#6f8d5e') => `<path d="M0 0C${bend} ${h * .3} ${-bend} ${h * .7} 0 ${h}" fill="none" stroke="${c}" stroke-width="3.2"/>`;
export function cow(body = '#f3e8d2', line = '#c99a45', hand = '#c4512d') {
  let dots = '';
  for (const [x, y] of [[-62, -52], [-30, -42], [2, -54], [-48, -22], [-12, -20], [26, -34]]) dots += `<g transform="translate(${x} ${y}) scale(.85) rotate(${(x % 7) * 4})" fill="${hand}" stroke="${hand}" stroke-linecap="round" stroke-width="2.5"><ellipse rx="4" ry="4.6" stroke="none"/><path d="M-3 -3L-5.4 -10M-1 -4L-1.7 -12.5M1.2 -4L1.9 -12M3 -3L5.2 -9.4M3.4 1L8 -2.6"/></g>`;
  const leg = (x, b, op) => `<path d="M${x} -8C${x - 3} 12 ${x + b} 28 ${x + b - 1} 58L${x + b + 11} 58C${x + b + 10} 30 ${x + 20} 14 ${x + 20} -8Z" fill="${op}" stroke="${line}" stroke-width="1.6"/><path d="M${x + b - 2} 58h14l1 8h-16z" fill="#3a2a22"/>`;
  return `${leg(-74, -3, '#dccdae')}${leg(30, 4, '#dccdae')}
  <path d="M-86 -44C-102 -26 -94 6 -100 34C-104 44 -108 48 -106 58C-98 54 -96 44 -94 34C-88 8 -92 -12 -80 -34Z" fill="${body}" stroke="${line}" stroke-width="1.4"/>
  <path d="M-88 -40C-84 -74 -48 -76 -20 -72C0 -70 8 -78 18 -92C30 -100 40 -90 44 -80C54 -96 62 -114 76 -126C84 -134 98 -134 106 -126C116 -118 128 -108 132 -98C134 -90 126 -86 116 -88C106 -90 98 -90 94 -84C88 -66 82 -40 70 -20C62 -6 44 0 24 -2C-10 4 -50 4 -76 -4C-90 -10 -92 -24 -88 -40Z" fill="${body}" stroke="${line}" stroke-width="2.2"/>
  ${leg(-88, 2, body)}${leg(42, -4, body)}
  <path d="M84 -128C76 -146 84 -162 98 -166C90 -154 92 -142 98 -131Z" fill="#c4512d" stroke="${line}" stroke-width="1.4"/><path d="M98 -131C104 -146 116 -152 126 -150C116 -144 112 -136 108 -126Z" fill="#c4512d" stroke="${line}" stroke-width="1.4"/>
  <path d="M80 -122C66 -126 58 -120 54 -112C66 -108 76 -110 82 -116Z" fill="#e3a69a" stroke="${line}" stroke-width="1.3"/>
  <path d="M96 -116Q104 -122 111 -115Q103 -110 96 -116Z" fill="#fff" stroke="#2a1b16" stroke-width="1.3"/><circle cx="103.5" cy="-115.6" r="2.7" fill="#2a1b16"/><circle cx="126" cy="-97" r="1.8" fill="#2a1b16"/>
  <path d="M60 -96Q76 -76 92 -84" fill="none" stroke="${line}" stroke-width="5"/><path d="M50 -84Q66 -58 86 -64" fill="none" stroke="${hand}" stroke-width="4" stroke-dasharray="5 3"/><circle cx="72" cy="-60" r="5.5" fill="${line}"/>
  ${dots}<path d="M-40 -2Q-30 8 -18 0" fill="#e3a69a" stroke="${line}"/>`;
}
export function peacock(b = '#24557a', line = '#d8b15a', tail = '#2f6b5b') {
  let o = '';
  for (let i = 0; i < 9; i++) { const a = 96 + i * 8.5, L = 150 - Math.abs(i - 4) * 7; o += `<g transform="translate(-14 -30) rotate(${a})"><path d="M0 0C-9 ${-L * .4} -8 ${-L * .8} 0 ${-L}C8 ${-L * .8} 9 ${-L * .4} 0 0Z" fill="${tail}" stroke="${line}" stroke-width="1" transform="scale(1 -1) rotate(180)"/><g transform="translate(0 ${-L + 14})"><ellipse rx="7.5" ry="11" fill="${line}"/><ellipse rx="5" ry="7.5" fill="${b}"/><circle r="2.4" fill="#c4512d"/></g></g>`; }
  return `<g transform="scale(-1 1) rotate(-14)">${o}</g>
  <path d="M-22 -20C-26 -46 2 -52 14 -66C24 -78 20 -98 28 -108C36 -118 50 -114 52 -104L64 -99L52 -96C46 -86 48 -70 42 -48C36 -22 16 -6 -4 -8C-14 -8 -20 -12 -22 -20Z" fill="${b}" stroke="${line}" stroke-width="2"/>
  <path d="M-16 -22C-6 -40 12 -40 20 -30C12 -16 -4 -12 -16 -22Z" fill="${line}" opacity=".8"/><circle cx="42" cy="-105" r="2.6" fill="#fff"/><circle cx="42.5" cy="-105" r="1.3" fill="#1a1512"/>
  <path d="M36 -114L30 -132M38 -115L38 -135M41 -115L46 -133" stroke="${line}" stroke-width="1.5"/><circle cx="30" cy="-133" r="2.4" fill="${b}"/><circle cx="38" cy="-136" r="2.4" fill="${b}"/><circle cx="46" cy="-134" r="2.4" fill="${b}"/>
  <path d="M2 -8L0 16M10 -9L12 16M-6 17H6M6 17H18" stroke="${line}" stroke-width="2.2" fill="none"/>`;
}
export function booti(a = '#1f1a17', b = '#8e2f22') {
  let o = `<path d="M0 44C2 20 -2 6 0 -10" stroke="${a}" stroke-width="3" fill="none"/>`;
  for (const s of [-1, 1]) o += `<path d="M0 30C${s * 10} 26 ${s * 24} 24 ${s * 26} 8C${s * 14} 8 ${s * 4} 16 0 30Z" fill="${a}"/><path d="M0 14C${s * 8} 10 ${s * 17} 6 ${s * 18} -5C${s * 8} -4 ${s * 2} 3 0 14Z" fill="${a}"/>`;
  for (let i = 0; i < 8; i++) o += `<path d="M0 -20C-7 -28 -6 -40 0 -44C6 -40 7 -28 0 -20Z" transform="rotate(${i * 45} 0 -20)" fill="${b}"/>`;
  return o + `<circle cy="-20" r="6" fill="${a}"/><circle cy="-20" r="2.6" fill="#f0e2c4"/>`;
}
export const paisley = (a = '#8e2f22', b = '#1f1a17', c = '#f0e2c4') => `<path d="M0 46C-34 40 -38 4 -16 -16C0 -30 18 -36 14 -52C34 -36 36 -6 28 16C22 34 14 46 0 46Z" fill="${a}"/><path d="M0 36C-24 31 -26 6 -10 -8C2 -18 16 -24 18 -34C27 -20 26 0 20 14C16 26 10 36 0 36Z" fill="none" stroke="${c}" stroke-width="2.4" stroke-dasharray="4 3"/><path d="M0 26C-14 22 -13 8 -4 1C6 -6 14 -8 15 -14C20 -2 17 8 13 15C10 22 6 26 0 26Z" fill="${b}"/><circle cx="3" cy="11" r="4.4" fill="${c}"/>`;
export function rosette(a, b, c, n = 12, r = 40) { let o = `<circle r="${r}" fill="${b}"/>`; for (let i = 0; i < n; i++) o += `<path d="${petal(r * .2, r * .92)}" transform="rotate(${i * 360 / n})" fill="${a}" stroke="${c}" stroke-width="1.2"/>`; for (let i = 0; i < n; i++) o += `<circle cx="${Math.cos(i * 6.2832 / n) * r * 1.16}" cy="${Math.sin(i * 6.2832 / n) * r * 1.16}" r="${r * .07}" fill="${a}"/>`; return o + `<circle r="${r * .26}" fill="${c}"/><circle r="${r * .13}" fill="${b}"/>`; }
export const arch = (w, h, fill, line, sw = 4) => { const n = 7; let d = `M${-w} 0V${-h * .55}`; for (let i = 0; i < n; i++) { const a0 = Math.PI - (i + 1) * Math.PI / n, x = Math.cos(a0) * w, y = -h * .55 - Math.sin(a0) * h * .4 - (i === 3 ? 0 : 0); d += `A${w * .24} ${w * .26} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`; } return `<path d="${d}V0Z" fill="${fill}" stroke="${line}" stroke-width="${sw}"/>`; };
export function cypress(c = '#2c4a37', line = '#d8b15a') { let o = `<path d="M-3 0h6v-20h-6z" fill="#5a3a24"/><path d="M0 -140C16 -100 24 -50 0 -14C-24 -50 -16 -100 0 -140Z" fill="${c}" stroke="${line}" stroke-width="1.5"/>`; for (let i = 0; i < 8; i++) o += `<path d="M-${4 + i * 1.5} ${-112 + i * 11}q${4 + i * 1.5} 7 ${8 + i * 3} 0" stroke="${line}" stroke-width="1" fill="none" opacity=".7"/>`; return o; }
export const deer = (c = '#d9a45c', line = '#5a2c16') => `<path d="M-44 -34C-30 -46 6 -44 20 -44C28 -56 30 -70 38 -78C46 -84 60 -76 64 -70C58 -66 50 -66 46 -62C44 -48 38 -32 28 -24C8 -16 -24 -16 -40 -22C-48 -26 -50 -30 -44 -34Z" fill="${c}" stroke="${line}" stroke-width="1.6"/><path d="M-40 -26C-44 -10 -36 4 -42 22M-30 -22C-28 -6 -26 6 -30 22M18 -22C22 -8 18 6 20 22M27 -26C36 -14 32 6 34 22" stroke="${c}" stroke-width="5" fill="none"/><path d="M42 -80C36 -96 44 -106 40 -118M42 -96l-9 -7M48 -80C50 -94 58 -102 56 -114M52 -96l9 -5" stroke="${line}" stroke-width="2.4" fill="none"/><circle cx="51" cy="-73" r="1.8" fill="${line}"/><g fill="#fff3dc"><circle cx="-24" cy="-34" r="2.4"/><circle cx="-10" cy="-37" r="2.4"/><circle cx="4" cy="-34" r="2.4"/><circle cx="-16" cy="-27" r="2.4"/><circle cx="0" cy="-26" r="2.4"/></g><path d="M-46 -34q-9 -2 -10 6" stroke="${c}" stroke-width="4" fill="none"/>`;
export function elephant(c = '#6f7f86', line = '#2c2a28') {
  return `<path d="M-70 40V-10C-72 -60 -30 -72 10 -68C24 -84 58 -84 72 -64C84 -48 82 -20 88 4C92 20 104 24 112 16L116 22C104 38 82 34 74 14C70 2 66 -8 58 -12C50 -2 44 2 40 4V40H18V12C2 18 -26 18 -42 10V40Z" fill="${c}" stroke="${line}" stroke-width="2.4"/>
  <path d="M26 -62C10 -52 10 -20 28 -10C42 -16 46 -44 26 -62Z" fill="#8c9a9d" stroke="${line}" stroke-width="2"/><circle cx="58" cy="-46" r="2.6" fill="${line}"/><path d="M62 -14Q78 -8 86 -20" stroke="#f3e8d2" stroke-width="6" fill="none"/>
  <path d="M-50 -58C-30 -70 -4 -70 6 -66L4 -8C-14 0 -36 -2 -48 -8Z" fill="#b8402a" stroke="#d8b15a" stroke-width="3"/>${g(-22, -34, .42, rosette('#f0d9a0', '#24557a', '#d8b15a'))}<path d="M-46 -8q6 9 12 0q6 9 12 0q6 9 12 0q6 9 12 0" fill="none" stroke="#d8b15a" stroke-width="2.6"/>
  <path d="M-44 -66V-92H0V-68M-50 -92L-22 -118L6 -92Z" fill="#d8b15a" stroke="${line}" stroke-width="2"/><path d="M-72 -24Q-84 0 -78 18" stroke="${line}" stroke-width="3" fill="none"/>`;
}
export const band = (y, h, w, a, b, c, step = 60) => { let o = `<rect y="${y}" width="${w}" height="${h}" fill="${a}"/><path d="M0 ${y + 3}H${w}M0 ${y + h - 3}H${w}" stroke="${b}" stroke-width="4"/>`; for (let x = step / 2; x < w; x += step) o += g(x, y + h / 2, h / 130, rosette(b, a, c, 8, 38)) + `<path d="M${x + step / 2} ${y + h * .25}l${h * .12} ${h * .25}l${-h * .12} ${h * .25}l${-h * .12} ${-h * .25}z" fill="${c}"/>`; return o; };
const svg = (w, h, inner, bg) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${bg}"/>${inner}</svg>`;
const wrap = (x, W, f) => f(x) + (x < 200 ? f(x + W) : '') + (x > W - 200 ? f(x - W) : '');

/* ---- textures: torso maps are unwrapped (back seam at both edges, front centre in the middle) ---- */
function pichwai(W, H, hero) {
  reseed(11); let o = '';
  for (let i = 0; i < 26; i++) { const y = H * .1 + i * H * .036; o += `<path d="M0 ${y}${Array.from({ length: Math.ceil(W / 80) }, () => 'q20 -8 40 0t40 0').join('')}" stroke="#4a63a0" stroke-width="1.6" fill="none" opacity=".5"/>`; }
  if (hero) for (const x of [0, W]) o += `<circle cx="${x}" cy="${H * .34}" r="190" fill="#ecd9a8" opacity=".95"/><circle cx="${x}" cy="${H * .34}" r="206" fill="none" stroke="#d8b15a" stroke-width="4" stroke-dasharray="3 12"/>`;
  const N = Math.round(W / 185);
  for (let r = 0; r < Math.round(H / 200) + 1; r++) for (let i = 0; i < N; i++) {
    const x = (i + (r % 2 ? .5 : 0) + (rnd() - .5) * .16) * W / N, y = r * 205 + 110 + (rnd() - .5) * 26, k = rnd(), backd = Math.min(x, W - x);
    if (hero && backd < 330 && y > H * .12 && y < H * .66) continue;
    o += wrap(x, W, x => g(x, y + 6, 1, stem(150, 12 * (k > .5 ? 1 : -1))) + g(x + 66, y + 66, .92, pad(k > .5 ? '#3f6a55' : '#4f7a52')) + (k < .72 ? g(x, y, 1.12 + k * .2, lotus(k < .36 ? '#e39a9c' : '#f1c9b8', k < .36 ? '#f8e6da' : '#fff4e6')) : g(x, y, 1.15, bud('#e39a9c'))));
  }
  if (hero) { for (const x of [0, W]) o += g(x - 168, H * .54, 1.2, cow()) + g(x + 168, H * .54, 1.2, cow('#e9d3b0'), 0, -1) + g(x, H * .63, 1.5, lotus()); }
  return svg(W, H, o, '#1b2852');
}
function bagru(W, H, border) {
  let o = ''; const s = W / Math.round(W / 118); let r = 0;
  for (let y = 40; y < H + 60; y += 102, r++) for (let x = r % 2 ? s / 2 : 0; x <= W; x += s) o += g(x, y, .74, (r % 2) ? paisley('#8e2f22', '#231c18', '#e9d6b0') : booti());
  for (let y = 91, q = 0; y < H; y += 102, q++) for (let x = s / 4; x < W; x += s / 2) o += `<circle cx="${x}" cy="${y}" r="2.8" fill="#f3e6cb"/>`;
  if (border) { o += `<rect y="${H - 330}" width="${W}" height="330" fill="#2a221d"/>` + band(H - 330, 62, W, '#8e2f22', '#e9d6b0', '#2a221d', 64); const n = Math.round(W / 190); for (let i = 0; i <= n; i++) o += g(i * W / n, H - 140, 2, paisley('#c9a873', '#8e2f22', '#2a221d')) + g((i + .5) * W / n, H - 136, 1.7, booti('#e9d6b0', '#b4442f')); o += band(H - 50, 50, W, '#c9a873', '#8e2f22', '#2a221d', 50); }
  return svg(W, H, o, '#c6a672');
}
function fresco(W, H, hero) {
  reseed(5); let o = '';
  const n = Math.round(W / 256), cw = W / n, rows = Math.max(1, Math.round((H - 120) / 330)), rh = (H - 100) / rows, fills = ['#2f6f86', '#b9502f', '#d79a3a', '#7b8f5a'];
  for (let r = 0; r < rows; r++) for (let i = 0; i <= n; i++) { const x = i * cw + (r % 2 ? cw / 2 : 0), y = 50 + (r + 1) * rh - 52, k = ((i % n) + r * 2) % 4, inner = k === 0 ? g(-14, -30, .84, elephant()) : k === 1 ? g(-6, -34, .98, peacock('#24557a', '#e7c777', '#3b7a63')) : k === 2 ? g(0, -26, 1.1, cypress('#2f5a43', '#e7c777')) + g(-52, -14, .72, deer(), 0, 1) + g(56, -14, .6, cypress('#476b45', '#e7c777')) : g(-6, -44, .82, cow('#fbf1dc', '#6b3a22')); o += g(x, y, 1, arch(cw * .42, rh * .8, fills[k], '#6b2f1c', 6) + `<path d="M${-cw * .4} -22H${cw * .4}" stroke="#e7c777" stroke-width="5"/>` + inner); o += g(x + cw / 2, y - rh * .56, .7, rosette('#b9502f', '#f3e3c3', '#2f6f86')) + g(x + cw / 2, y - 8, .6, booti('#2f6f86', '#b9502f')); }
  for (let r = 0; r <= rows; r++) o += band(20 + r * rh, 34, W, '#b9502f', '#f3e3c3', '#e0aa49', 44);
  for (let i = 0; i < 120; i++) o += `<circle cx="${rnd() * W}" cy="${rnd() * H}" r="${2 + rnd() * 9}" fill="#efe0c4" opacity="${.25 + rnd() * .4}"/>`;
  return svg(W, H, o, '#ecdcbc');
}
function zari(W, H) {
  let o = ''; for (let x = 0; x < W; x += 16) o += `<path d="M${x} 0V${H}" stroke="#1d1916" stroke-width="5"/>`;
  // outer side seam sits at u = .75
  const c = W * .75; o += `<rect x="${c - 40}" width="80" height="${H}" fill="#b58a3c"/><path d="M${c - 34} 0V${H}M${c + 34} 0V${H}" stroke="#f1d48b" stroke-width="5"/>`;
  for (let y = 40; y < H; y += 74) o += g(c, y, .5, rosette('#f4dc9b', '#7a2419', '#f4dc9b', 8, 40)) + `<path d="M${c} ${y + 26}l9 11l-9 11l-9 -11z" fill="#1a1613"/>`;
  o += `<rect y="${H - 190}" width="${W}" height="190" fill="#a97d33"/>` + band(H - 190, 50, W, '#5e1c14', '#f1d48b', '#f1d48b', 51.2); const n = 8; for (let i = 0; i <= n; i++) o += g(i * W / n, H - 74, .95, paisley('#f4dc9b', '#7a2419', '#a97d33')); o += `<path d="M0 ${H - 14}H${W}" stroke="#f4dc9b" stroke-width="10"/>`;
  return svg(W, H, o, '#171412');
}
function block(W, H, hero) {
  let o = ''; const n = Math.round(W / 170), s = W / n; let r = 0;
  for (let y = 60; y < H + 80; y += 148, r++) for (let i = 0; i <= n; i++) { const x = i * s + (r % 2 ? s / 2 : 0); o += g(x, y, .92, rosette('#eadcbd', '#46523f', '#c98d45', 10, 46)) + g(x + s / 2, y, .62, booti('#eadcbd', '#d9a45c')); }
  if (hero) for (const x of [0, W]) { o += `<circle cx="${x}" cy="${H * .42}" r="270" fill="#46523f"/>` + g(x, H * .42, 5.2, rosette('#eadcbd', '#33402f', '#c98d45', 16, 40)); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; o += g(x + Math.cos(a) * 238, H * .42 + Math.sin(a) * 238, .5, booti('#eadcbd', '#d9a45c'), i * 22.5 + 90); } }
  return svg(W, H, o, '#46523f');
}
function miniature(W, H, hero) {
  reseed(21); let o = ''; const n = Math.round(W / 270), s = W / n;
  for (let r = 0; r < Math.round(H / 235); r++) for (let i = 0; i <= n; i++) {
    const x = i * s + (r % 2 ? s / 2 : 0), y = 215 + r * 232, k = (i % n + r) % 3; if (hero && Math.min(x, W - x) < 260 && y < H * .72) continue;
    o += k === 0 ? g(x, y, 1.05, peacock('#1f4f73', '#ecc66b', '#2f6b5b')) : k === 1 ? g(x, y, .98, cypress()) + g(x - 62, y, .66, cypress('#3d6044')) + g(x + 58, y - 14, .72, deer()) : g(x, y - 60, 1.1, lotus('#f3c4a0', '#fff0d8', '#ecc66b')) + g(x, y - 54, .5, stem(110));
    o += `<path d="M${x + s / 2 - 46} ${y - 120}c10 -22 34 -20 38 -4c16 -12 34 0 28 14c14 4 8 18 -4 16h-60c-14 2 -16 -20 -2 -26z" fill="#f7e4c4" stroke="#ecc66b" stroke-width="2.4" opacity=".92"/>`;
  }
  if (hero) for (const x of [0, W]) o += `<circle cx="${x}" cy="${H * .36}" r="215" fill="#ecc66b"/><circle cx="${x}" cy="${H * .36}" r="196" fill="#1d3b4f"/><circle cx="${x + 70}" cy="${H * .24}" r="34" fill="#f7e4c4"/>` + g(x - 30, H * .5, 1.75, peacock('#2b6e9c', '#ecc66b', '#3a8a70')) + g(x, H * .36, 5.35, `<g fill="none" stroke="#ecc66b" stroke-width=".8"><circle r="42" stroke-dasharray="1 2.5"/></g>`);
  o += `<rect y="${H - 150}" width="${W}" height="150" fill="#1d3b4f"/>` + band(H - 160, 50, W, '#ecc66b', '#8d1f14', '#1d3b4f', 50); for (let i = 0, m = Math.round(W / 96); i <= m; i++) o += g(i * W / m, H - 26, .95, i % 2 ? bud('#f3c4a0', '#ecc66b') : lotus('#f3c4a0', '#fff0d8', '#ecc66b'));
  return svg(W, H, o, '#b02c1a');
}
export const textures = {
  bomber: [pichwai(2816, 1216, true), pichwai(1110, 1230, false)],
  trench: [bagru(2832, 2048, true), bagru(1062, 1224, false)],
  overshirt: [fresco(2816, 1420, true), fresco(1024, 1090, false)],
  trousers: [zari(1024, 2048), zari(1024, 2048)],
  hoodie: [block(2720, 1300, true), block(1020, 1184, false)],
  silk: [miniature(2700, 1330, true), miniature(1080, 1120, false)],
};
export const panels = { pichwai: pichwai(1480, 1850, false).replace('</svg>', g(520, 1150, 3, cow()) + g(1010, 1420, 2.2, cow('#e9d3b0'), 0, -1) + '</svg>'), bagru: bagru(1416, 1770, true), fresco: fresco(1280, 1600, true), zari: miniature(1350, 1688, false) };

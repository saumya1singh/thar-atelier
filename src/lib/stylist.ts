import type { Product } from '../config/products';
import type { Size } from '../config/sizes';
import { SIZE_CHART, recommendSize, regionLabel } from '../config/sizes';
import { DESTINATIONS, landedCost, type SizeRegion } from '../config/duties';

export interface Reply { text: string; items: string[]; size?: Size; source: 'online' | 'atelier' }
export interface Ctx { products: Product[]; money: (inr: number) => string; currency: string; region: SizeRegion; mySize: Size | ''; country: string }
export interface Turn { role: 'user' | 'assistant'; content: string }

/* ---------- knowledge ---------- */
const NAMES: [string, RegExp][] = [
  ['bomber', /bomber|pichwai|indigo|lotus|cow/i], ['trench', /trench|dabu|bagru|\bcoat\b/i], ['overshirt', /overshirt|fresco|shekhawati|haveli/i],
  ['trousers', /trouser|pants|zari|bottoms?\b/i], ['hoodie', /hoodie|block.?print|sweatshirt|neem/i], ['silk', /silk|vermil|miniature|red jacket|peacock/i],
];
/** Typical daytime °C for January, April, July and October. */
const CITIES: { re: RegExp; name: string; t: [number, number, number, number]; wet?: boolean; vibe: string }[] = [
  { re: /new york|nyc|manhattan|brooklyn|tribeca|chelsea/i, name: 'New York', t: [3, 16, 29, 18], vibe: 'New York dresses in black, so one patterned piece is enough to own the room' },
  { re: /london|soho|mayfair|shoreditch|notting/i, name: 'London', t: [8, 14, 23, 15], wet: true, vibe: 'London likes a story worn lightly, with good tailoring underneath' },
  { re: /paris|marais|saint.germain/i, name: 'Paris', t: [7, 16, 26, 16], wet: true, vibe: 'Paris rewards restraint: one strong garment and everything else quiet' },
  { re: /tokyo|shibuya|ginza|harajuku|aoyama/i, name: 'Tokyo', t: [10, 19, 30, 22], vibe: 'Tokyo notices fabric and construction before anything else' },
  { re: /dubai|abu dhabi/i, name: 'Dubai', t: [24, 33, 41, 36], vibe: 'Dubai moves between desert heat and cold interiors, so a light layer earns its place' },
  { re: /milan|rome|florence/i, name: 'Milan', t: [6, 18, 30, 18], vibe: 'Milan looks at the cut first and the colour second' },
  { re: /delhi|gurgaon|noida/i, name: 'Delhi', t: [19, 36, 35, 33], vibe: 'Delhi loves occasion dressing and will know the craft by name' },
  { re: /mumbai|goa|bangalore|bengaluru/i, name: 'Mumbai', t: [30, 33, 30, 33], vibe: 'the west coast is warm all year, so breathable cloth comes first' },
  { re: /jaipur|udaipur|rajasthan|jodhpur/i, name: 'Jaipur', t: [22, 37, 34, 34], vibe: 'you will be wearing these motifs where they were born' },
  { re: /singapore|bangkok|bali/i, name: 'Singapore', t: [30, 32, 31, 31], wet: true, vibe: 'humidity outside and strong air conditioning inside call for one light layer' },
  { re: /berlin|amsterdam|copenhagen|stockholm/i, name: 'northern Europe', t: [3, 13, 23, 13], wet: true, vibe: 'practical layers matter more than polish' },
  { re: /los angeles|\bla\b|san francisco|california/i, name: 'California', t: [18, 20, 26, 24], vibe: 'California keeps it easy, so let the print be the only effort' },
];
type Occ = { re: RegExp; name: string; f: 1 | 2 | 3; tip: string };
const OCCASIONS: Occ[] = [
  { re: /wedding|sangeet|reception|gala|black.?tie|red carpet|ceremony/i, name: 'a formal celebration', f: 3, tip: 'Add a plain black silk shirt and polished black shoes, and leave the jewellery at home.' },
  { re: /gallery|opening|exhibition|vernissage|museum|art fair|private view/i, name: 'a gallery opening', f: 2, tip: 'Wear a fine black knit underneath and simple leather boots, so the artwork stays on your shoulders.' },
  { re: /dinner|date|restaurant|cocktail|drinks|bar\b|anniversary/i, name: 'dinner', f: 3, tip: 'Keep the layer underneath plain and dark, and choose slim leather loafers.' },
  { re: /office|work|meeting|interview|conference|business/i, name: 'work', f: 3, tip: 'A crisp white shirt keeps the print professional.' },
  { re: /airport|travel|flight|plane|train|trip|holiday|vacation/i, name: 'travel', f: 1, tip: 'Clean trainers and a soft tee will take you from the gate to lunch.' },
  { re: /party|club|birthday|new year|concert|festival|diwali|night out/i, name: 'a party', f: 2, tip: 'Go black underneath and let the colour catch the light.' },
  { re: /coffee|weekend|brunch|casual|street|everyday|daily|walk/i, name: 'an easy day', f: 1, tip: 'A white T-shirt and low trainers are all it needs.' },
];
const HERITAGE: Record<string, string> = {
  bomber: 'The lotus pond comes from the summer Pichwai cloths of Nathdwara. The moon and two cows on the back belong to Sharad Purnima, the autumn full moon.',
  trench: 'Bagru printers near Jaipur press a paste of clay, lime and gum onto cloth to hold back the dye. Red comes from madder, and black from iron fermented with jaggery.',
  overshirt: 'The painted arches recall the merchant havelis of Shekhawati, where artists worked pigment into wet lime plaster and polished it until it shone.',
  trousers: 'Zari is thread wrapped in fine metal. Rajasthan has long used it to edge turbans and odhnis; here it takes the place of a tuxedo stripe.',
  hoodie: 'The flower repeat follows the rhythm of hand-block printing in Bagru and Sanganer, where a printer lines up every impression by eye.',
  silk: 'The flat vermilion ground is borrowed from Rajput miniature painting, where it pushes each small figure forward like an actor on a stage.',
};
const WHY: Record<string, string> = {
  bomber: 'structured enough to look deliberate, with indigo that reads almost as navy in low light', trench: 'the warmest piece in the capsule, and its belt gives a clean line over everything else', overshirt: 'light, breathable and full of colour',
  trousers: 'an obsidian base that lets the print speak, with a gold side stripe that shows as you walk', hoodie: 'heavy cotton that keeps the look relaxed', silk: 'the dressiest piece we make, with silk that catches evening light',
};
const find = (ps: Product[], id: string) => ps.find(p => p.id === id)!;

export function parseBody(q: string) {
  let h = 0, w = 0; const cm = q.match(/(1[3-9]\d|2[01]\d)\s*(?:cm|centi)/i), ft = q.match(/([4-6])\s*(?:'|’|ft|feet|foot)\s*(\d{1,2})?/i), kg = q.match(/(\d{2,3}(?:\.\d)?)\s*(?:kg|kilo)/i), lb = q.match(/(\d{2,3})\s*(?:lbs?|pounds)/i);
  if (cm) h = +cm[1]; else if (ft) h = Math.round((+ft[1] * 12 + +(ft[2] || 0)) * 2.54);
  if (kg) w = +kg[1]; else if (lb) w = +lb[1] * 0.4536;
  return h && w ? { h, w } : null;
}
function sizeTip(ps: Product[], ids: string[], q: string, c: Ctx): { text: string; size?: Size } {
  const b = parseBody(q), top = ids.find(i => i !== 'trousers') ?? ids[0], p = find(ps, top);
  if (b) { const r = recommendSize(b.h, b.w, /slim|fitted|tight/i.test(q) ? 'slim' : /relax|loose|baggy|oversiz/i.test(q) ? 'relaxed' : 'regular'); return { size: r.size, text: `At ${b.h} cm and ${Math.round(b.w)} kg I would start you in **${r.size}** (${regionLabel(r.size, c.region)}). ${p.fit}` }; }
  if (c.mySize) return { size: c.mySize, text: `Your saved size is **${c.mySize}** (${regionLabel(c.mySize, c.region)}). ${p.fit}` };
  return { text: `${p.fit} Tell me your height and weight and I will name your size.` };
}

/** Rule-based stylist. Always returns a useful answer without any network access. */
export function atelierReply(q: string, c: Ctx, history: Turn[] = []): Reply {
  const ps = c.products, src = 'atelier' as const, hit = (s: string) => NAMES.filter(([, re]) => re.test(s)).map(([id]) => id);
  let named = hit(q);
  if (!named.length && /\b(it|this|that|them|these|those)\b/i.test(q)) { const last = [...history].reverse().find(t => t.role === 'assistant'); if (last) named = hit(last.content).slice(0, 2); }
  const occ = OCCASIONS.find(o => o.re.test(q)), city = CITIES.find(x => x.re.test(q)), body = parseBody(q);
  const styling = !!occ || /pair|wear|outfit|look\b|style|match|dress|goes? with|suggest|recommend|gift/i.test(q);

  if (/^\s*(hi|hello|hey|namaste|good (morning|evening|afternoon))\b/i.test(q) && q.length < 30) return { source: src, items: [], text: 'Namaste, and welcome to THAR ATELIER. Tell me where you are going, the city and the weather, and I will build the look. I can also help with sizing, delivery costs, care and the craft behind each piece.' };
  if (/^\s*(thanks?|thank you|great|perfect|lovely|ok(ay)?)\b/i.test(q) && q.length < 40) return { source: src, items: [], text: 'My pleasure. If you would like to try the look from another angle, tell me what you already own and I will work around it.' };
  if (!styling && /duty|duties|tax|vat|customs|landed|\bship|deliver|how long|arrive/i.test(q)) {
    const d = DESTINATIONS.find(x => new RegExp(`${x.name}${x.code === 'US' ? '|\\busa?\\b|america' : x.code === 'GB' ? '|\\buk\\b|britain|england' : x.code === 'AE' ? '|\\buae\\b' : ''}`, 'i').test(q)) ?? (city && DESTINATIONS.find(x => x.code === ({ 'New York': 'US', California: 'US', London: 'GB', Paris: 'FR', Tokyo: 'JP', Dubai: 'AE', Milan: 'IT', Singapore: 'SG', Delhi: 'IN', Mumbai: 'IN', Jaipur: 'IN' } as Record<string, string>)[city.name])) ?? DESTINATIONS.find(x => x.code === c.country)!;
    const p = find(ps, named[0] ?? 'bomber'), l = landedCost(p.price, d.code);
    return { source: src, items: [], text: `**Delivery to ${d.name}** takes ${d.days} working days by express courier.\n\nFor the ${p.name} at ${c.money(p.price)}, expect about ${c.money(l.shipping)} shipping, ${c.money(l.duty)} import duty and ${c.money(l.tax)} ${d.taxName}. That makes roughly **${c.money(l.total)}** in total.\n\n${d.note} Your bag shows the full breakdown for any country before you order.` };
  }
  if (!styling && /return|refund|exchange/i.test(q)) return { source: src, items: [], text: 'You can return unworn pieces within **14 days** of delivery, with tags attached. Exchanges for another size are free while stock lasts. The Shipping & Returns page has the steps.' };
  if (!styling && /wash|care|clean|iron|stain/i.test(q)) { const p = find(ps, named[0] ?? 'bomber'); return { source: src, items: [], text: `**Caring for the ${p.name}**\n\n${p.care.map(x => `${x}.`).join(' ')}\n\nIf you spill something, blot it with a dry white cloth and take it to a specialist cleaner.` }; }
  if (body && !styling || !occ && !city && /\bsiz(e|ing)\b|\bfit\b|measure/i.test(q)) { const ids = named.length ? named : ['bomber']; const t = sizeTip(ps, ids, q, c); const row = t.size && SIZE_CHART.find(r => r.size === t.size); return { source: src, items: t.size ? ids : [], size: t.size, text: `**Your size**\n\n${t.text}${row ? `\n\nThat is cut for a chest of ${row.chest.join('–')} cm and a waist of ${row.waist.join('–')} cm.` : '\n\nFor example: "I am 170 cm and 62 kg, relaxed fit."'}` }; }
  if (!styling && !city && (/\bstor(y|ies)|craft|heritage|histor|motif|tradition|rajasthan/i.test(q) || named.length > 0 && /mean|tell me|what is|made|about/i.test(q))) { const id = named[0]; if (id) { const p = find(ps, id); return { source: src, items: [id], text: `**${p.name}**\n\n${HERITAGE[id]}\n\n${p.story[2]}\n\nIt is ${c.money(p.price)}, in an edition of ${p.edition}.` }; } return { source: src, items: [], text: 'The capsule draws on four Rajasthani traditions: **Pichwai** temple cloths from Nathdwara, **Bagru** block printing near Jaipur, **fresco** walls in Shekhawati and **miniature** painting from the Rajput courts.\n\nName a piece and I will tell you its story.' }; }
  if (!styling && !city && /price|cost|how much|cheap|afford|budget/i.test(q) && !/under|below|less than/i.test(q)) { const list = (named.length ? named.map(i => find(ps, i)) : [...ps].sort((a, b) => a.price - b.price)); return { source: src, items: named, text: `**Prices in ${c.currency}**\n\n${list.map(p => `${p.name}: ${c.money(p.price)}`).join('\n')}\n\nDuties and shipping are shown in your bag for each country.` }; }

  if (!styling && !city && !named.length && !/cold|chill|warm|hot|rain|winter|summer|snow|under|below|budget/i.test(q)) return { source: src, items: [], text: 'I am at my best with clothes. Tell me an occasion, a city or the weather and I will build a look. You can also ask about sizes, delivery costs, care, or the craft behind any piece.' };

  /* ---- styling ---- */
  const month = Math.floor(((new Date().getMonth() + 1) % 12) / 3);
  let temp: number | null = city ? city.t[month] : null, wx = '';
  if (/chilly|cool|crisp|breez|autumn|fall\b/i.test(q)) { temp = 11; wx = 'chilly'; } if (/cold|freez|winter|snow|icy/i.test(q)) { temp = 3; wx = 'cold'; } if (/warm|spring|mild/i.test(q)) { temp = 21; wx = 'mild'; } if (/\bhot|summer|humid|heat/i.test(q)) { temp = 31; wx = 'hot'; }
  const rain = /rain|wet|drizzl|monsoon/i.test(q), t = temp ?? 17, form = occ?.f ?? 2;
  if (!wx) wx = t < 6 ? 'cold' : t < 14 ? 'chilly' : t < 25 ? 'mild' : 'hot';
  const tops = ps.filter(p => p.id !== 'trousers' && Object.values(p.stock).some(n => n > 0));
  const score = (p: Product) => -Math.abs(p.warmth - (t < 8 ? 3 : t < 20 ? 2 : 1)) * 2 - Math.abs(p.formality - form) * 1.6 + (rain && p.id === 'silk' ? -4 : 0) + (rain && p.id === 'trench' ? 3 : 0);
  let anchor = named.find(i => i !== 'trousers') ?? [...tops].sort((a, b) => score(b) - score(a))[0]?.id ?? 'bomber';
  if (/(don.?t|not|no|without)\s+(like\s+|want\s+|the\s+)*(print|pattern|red|colou?r)/i.test(q) && !named.length) anchor = 'hoodie';
  const items = [anchor, 'trousers']; let layer = '';
  if (t < 8 && anchor !== 'trench') { items.push('trench'); layer = `It will be cold, so put the ${find(ps, 'trench').name} over the top for the journey.`; }
  else if (t < 8) { items.push('hoodie'); layer = `Under the coat, the ${find(ps, 'hoodie').name} adds real warmth.`; }
  else if (t < 14 && anchor === 'overshirt') { items.push('bomber'); layer = `Layer the ${find(ps, 'bomber').name} on top once the sun goes down.`; }
  else if (t >= 25 && anchor !== 'overshirt') layer = 'Carry it on your shoulders outdoors and wear it properly once you reach the air conditioning.';
  if (rain) layer += `${layer ? ' ' : ''}Take an umbrella; ${anchor === 'silk' ? 'silk marks when it gets wet' : 'the print keeps its colour best when dry'}.`;
  const budget = q.match(/(?:under|below|less than|max(?:imum)?|budget(?: of)?)\s*(?:₹|\$|£|€|¥|aed|usd|gbp|inr|eur)?\s*([\d,]+)\s*(k)?/i); let bnote = '';
  if (budget) { const cap = +budget[1].replace(/,/g, '') * (budget[2] ? 1000 : 1), val = (i: string) => +c.money(find(ps, i).price).replace(/[^\d]/g, ''); let sum = 0; const keep = [...items].filter(i => (sum + val(i) <= cap ? ((sum += val(i)), true) : false)); if (!keep.length) { const best = ps.filter(p => val(p.id) <= cap).sort((a, b) => b.price - a.price)[0]; if (best) keep.push(best.id); } if (keep.length) items.splice(0, items.length, ...keep); bnote = keep.length ? '\n\nI kept this within your budget, before duties and shipping.' : `\n\nThis goes past your budget. Our lowest price is the ${[...ps].sort((a, b) => a.price - b.price)[0].name} at ${c.money(Math.min(...ps.map(p => p.price)))}.`; }
  const a = find(ps, items[0]), rest = items.slice(1).map(i => find(ps, i)), st = sizeTip(ps, items, q, c), total = items.reduce((s, i) => s + find(ps, i).price, 0);
  const where = [occ?.name, city && `in ${city.name}`].filter(Boolean).join(' ') || 'the day ahead';
  return { source: src, items, size: st.size, text: `**The pairing**\nFor ${where}, wear the **${a.name}**${rest.length ? ` with the **${rest[0].name}**` : ''}. ${occ?.tip ?? 'Keep the layer underneath plain, in black or white, with simple leather shoes.'}${layer && (items.length > 2 || t >= 25 || rain) ? ` ${layer}` : ''}\n\n**Why it works**\nThe ${a.name.split(' ').slice(-1)[0].toLowerCase()} is ${WHY[a.id]}.${rest[0]?.id === 'trousers' ? ` The trousers are ${WHY.trousers}.` : ''}${city ? ` And ${city.vibe}.` : ''}${temp !== null ? ` I have dressed you for ${wx} weather, around ${t}°C.` : ''}\n\n**The heritage**\n${HERITAGE[a.id]}\n\n**Size tip**\n${st.text}\n\nThe look comes to ${c.money(total)}.${bnote}` };
}

/* ---------- optional online model ---------- */
export const AI_TIMEOUT = 8000;
const ENDPOINT = 'https://text.pollinations.ai/openai';
let pausedUntil = 0;
export function systemPrompt(c: Ctx) {
  return `You are the Cultural Stylist and Fit Concierge of THAR ATELIER, a luxury label making Western silhouettes with Rajasthani art. Reply in warm, precise British English, 110-170 words, plain text with short **bold** headings: The pairing, Why it works, The heritage, Size tip. Always use exact product names. Only recommend catalogue pieces. Never invent prices, discounts or stock. Customer currency: ${c.currency}. Size region: ${c.region}.${c.mySize ? ` Saved size: ${c.mySize}.` : ''}\nCATALOGUE\n${c.products.map(p => `- ${p.name} (${p.category}, ${p.colour}) ${c.money(p.price)}. ${p.lines.join(' ')} Fit: ${p.fit} In stock: ${Object.entries(p.stock).filter(([, n]) => n > 0).map(([s]) => s).join('/') || 'sold out'}. Craft: ${HERITAGE[p.id]}`).join('\n')}\nSIZES (chest cm): ${SIZE_CHART.map(r => `${r.size} ${r.chest.join('-')} = ${regionLabel(r.size, c.region)}`).join('; ')}.`;
}
/** Tries the free online model within 8 seconds; any problem at all falls back to the built-in stylist. */
export async function askStylist(q: string, c: Ctx, history: Turn[]): Promise<Reply> {
  const local = atelierReply(q, c, history);
  if (Date.now() < pausedUntil || !navigator.onLine) { await new Promise(r => setTimeout(r, 450)); return local; }
  const ac = new AbortController(), timer = setTimeout(() => ac.abort(), AI_TIMEOUT);
  try {
    const r = await fetch(ENDPOINT, { method: 'POST', signal: ac.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'openai-fast', messages: [{ role: 'system', content: systemPrompt(c) }, ...history.slice(-6), { role: 'user', content: q }] }) });
    if (!r.ok) throw new Error('unavailable');
    const text: string = (await r.json())?.choices?.[0]?.message?.content?.trim() ?? '';
    if (text.length < 60 || /pollinations|rate limit|api key|free limit/i.test(text)) throw new Error('unusable');
    const items = c.products.filter(p => text.toLowerCase().includes(p.name.toLowerCase())).map(p => p.id);
    return { text, items: items.length ? items : local.items, size: local.size, source: 'online' };
  } catch { pausedUntil = Date.now() + 5 * 60 * 1000; return local; } finally { clearTimeout(timer); }
}

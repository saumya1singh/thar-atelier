import type { SizeRegion } from './duties';
export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const;
export type Size = (typeof SIZES)[number];
export const REGIONS: SizeRegion[] = ['IN', 'US', 'UK', 'EU', 'JP'];
/** Unisex top sizing by chest, trousers by waist. Body measurements in centimetres. */
export interface SizeRow { size: Size; chest: [number, number]; waist: [number, number]; hip: [number, number]; sleeve: number; inseam: number; top: Record<SizeRegion, string>; bottom: Record<SizeRegion, string> }
export const SIZE_CHART: SizeRow[] = [
  { size: 'XS', chest: [82, 87], waist: [68, 73], hip: [86, 91], sleeve: 60, inseam: 76, top: { IN: '34', US: '34', UK: '34', EU: '44', JP: 'S' }, bottom: { IN: '28', US: '28', UK: '28', EU: '44', JP: '71' } },
  { size: 'S', chest: [88, 93], waist: [74, 79], hip: [92, 97], sleeve: 61.5, inseam: 78, top: { IN: '36', US: '36', UK: '36', EU: '46', JP: 'M' }, bottom: { IN: '30', US: '30', UK: '30', EU: '46', JP: '76' } },
  { size: 'M', chest: [94, 99], waist: [80, 85], hip: [98, 103], sleeve: 63, inseam: 80, top: { IN: '38', US: '38', UK: '38', EU: '48', JP: 'L' }, bottom: { IN: '32', US: '32', UK: '32', EU: '48', JP: '81' } },
  { size: 'L', chest: [100, 106], waist: [86, 91], hip: [104, 109], sleeve: 64.5, inseam: 81, top: { IN: '40', US: '40', UK: '40', EU: '50', JP: 'LL' }, bottom: { IN: '34', US: '34', UK: '34', EU: '50', JP: '86' } },
  { size: 'XL', chest: [107, 113], waist: [92, 98], hip: [110, 115], sleeve: 66, inseam: 82, top: { IN: '42', US: '42', UK: '42', EU: '52', JP: '3L' }, bottom: { IN: '36', US: '36', UK: '36', EU: '52', JP: '91' } },
  { size: 'XXL', chest: [114, 121], waist: [99, 106], hip: [116, 122], sleeve: 67, inseam: 83, top: { IN: '44', US: '44', UK: '44', EU: '54', JP: '4L' }, bottom: { IN: '38', US: '38', UK: '38', EU: '54', JP: '96' } },
];
export const regionLabel = (s: Size, r: SizeRegion, bottom = false) => { const row = SIZE_CHART.find(x => x.size === s)!; return `${r} ${row[bottom ? 'bottom' : 'top'][r]}`; };
export type Fit = 'slim' | 'regular' | 'relaxed';
/** Estimates chest from height and weight, then shifts by fit preference. */
export function recommendSize(heightCm: number, weightKg: number, fit: Fit) {
  const bmi = weightKg / (heightCm / 100) ** 2;
  const chest = 96 + (bmi - 22.5) * 2.35 + (heightCm - 172) * 0.24;
  let i = SIZE_CHART.findIndex(r => chest <= r.chest[1] + 0.5);
  if (i < 0) i = SIZE_CHART.length - 1;
  const row = SIZE_CHART[i], pos = (chest - row.chest[0]) / (row.chest[1] - row.chest[0]);
  if (fit === 'slim' && pos < 0.4) i -= 1;
  if (fit === 'relaxed' && pos > 0.35) i += 1;
  i = Math.max(0, Math.min(SIZE_CHART.length - 1, i));
  const alt = fit === 'relaxed' ? Math.max(0, i - 1) : Math.min(SIZE_CHART.length - 1, i + 1);
  return { size: SIZE_CHART[i].size, alt: SIZE_CHART[alt].size, chest: Math.round(chest), outOfRange: chest > 123 || chest < 78 };
}

export type Currency = 'INR' | 'USD' | 'GBP' | 'EUR' | 'JPY' | 'AED';
/** `fallback` = units per 1 INR, used only when live rates cannot be fetched. `step` = tidy rounding. */
export const CURRENCIES: Record<Currency, { label: string; locale: string; fallback: number; step: number; decimals: number }> = {
  INR: { label: 'Indian Rupee', locale: 'en-IN', fallback: 1, step: 1, decimals: 0 },
  USD: { label: 'US Dollar', locale: 'en-US', fallback: 0.0108, step: 1, decimals: 0 },
  GBP: { label: 'British Pound', locale: 'en-GB', fallback: 0.0081, step: 1, decimals: 0 },
  EUR: { label: 'Euro', locale: 'en-IE', fallback: 0.0093, step: 1, decimals: 0 },
  JPY: { label: 'Japanese Yen', locale: 'ja-JP', fallback: 1.68, step: 100, decimals: 0 },
  AED: { label: 'UAE Dirham', locale: 'en-AE', fallback: 0.0397, step: 1, decimals: 0 },
};
export const CODES = Object.keys(CURRENCIES) as Currency[];
export const RATES_URL = 'https://open.er-api.com/v6/latest/INR';
export const RATES_TTL = 60 * 60 * 1000;
const EURO_TZ = /Paris|Berlin|Madrid|Rome|Amsterdam|Brussels|Vienna|Dublin|Lisbon|Helsinki|Athens|Luxembourg|Monaco|Malta|Bratislava|Ljubljana|Tallinn|Riga|Vilnius|Zagreb/;
export function suggestCurrency(): Currency {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (/Kolkata|Calcutta/.test(tz)) return 'INR';
    if (/London|Belfast|Jersey|Guernsey|Isle_of_Man/.test(tz)) return 'GBP';
    if (/Tokyo/.test(tz)) return 'JPY';
    if (/Dubai/.test(tz)) return 'AED';
    if (EURO_TZ.test(tz)) return 'EUR';
    const region = (navigator.language.split('-')[1] || '').toUpperCase();
    const byRegion: Record<string, Currency> = { IN: 'INR', GB: 'GBP', JP: 'JPY', AE: 'AED', FR: 'EUR', DE: 'EUR', IT: 'EUR', ES: 'EUR', NL: 'EUR', IE: 'EUR' };
    if (!/^America|^US/.test(tz) && byRegion[region]) return byRegion[region];
  } catch { /* fall through */ }
  return 'USD';
}

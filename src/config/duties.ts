import type { Currency } from './currencies';
/** Indicative landed-cost rates for apparel (HS 61/62). Duty applies to goods; tax to goods + duty + shipping. */
export interface Destination { code: string; name: string; currency: Currency; region: SizeRegion; duty: number; tax: number; taxName: string; shipping: number; days: string; threshold?: number; note: string }
export type SizeRegion = 'IN' | 'US' | 'UK' | 'EU' | 'JP';
export const DESTINATIONS: Destination[] = [
  { code: 'US', name: 'United States', currency: 'USD', region: 'US', duty: .165, tax: 0, taxName: 'Sales tax', shipping: 2900, days: '4–6', note: 'US import duty is prepaid. No federal VAT applies; state sales tax is not collected on this demo.' },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP', region: 'UK', duty: .12, tax: .20, taxName: 'UK VAT', shipping: 2500, days: '3–5', threshold: 16500, note: 'Duty applies to consignments over £135. UK VAT at 20%.' },
  { code: 'FR', name: 'France', currency: 'EUR', region: 'EU', duty: .12, tax: .20, taxName: 'TVA', shipping: 2600, days: '3–5', threshold: 16000, note: 'EU duty applies to consignments over €150. French TVA at 20%.' },
  { code: 'DE', name: 'Germany', currency: 'EUR', region: 'EU', duty: .12, tax: .19, taxName: 'MwSt', shipping: 2600, days: '3–5', threshold: 16000, note: 'EU duty applies to consignments over €150. German VAT at 19%.' },
  { code: 'IT', name: 'Italy', currency: 'EUR', region: 'EU', duty: .12, tax: .22, taxName: 'IVA', shipping: 2700, days: '4–6', threshold: 16000, note: 'EU duty applies to consignments over €150. Italian IVA at 22%.' },
  { code: 'JP', name: 'Japan', currency: 'JPY', region: 'JP', duty: .109, tax: .10, taxName: 'consumption tax', shipping: 2700, days: '4–6', note: 'Average apparel tariff with 10% consumption tax.' },
  { code: 'AE', name: 'United Arab Emirates', currency: 'AED', region: 'UK', duty: .05, tax: .05, taxName: 'UAE VAT', shipping: 1900, days: '2–4', note: 'GCC customs duty at 5% with 5% VAT.' },
  { code: 'SG', name: 'Singapore', currency: 'USD', region: 'UK', duty: 0, tax: .09, taxName: 'GST', shipping: 2100, days: '3–5', note: 'Apparel enters Singapore duty-free; GST at 9%.' },
  { code: 'AU', name: 'Australia', currency: 'USD', region: 'UK', duty: .05, tax: .10, taxName: 'GST', shipping: 3100, days: '5–7', note: 'Standard 5% duty with 10% GST.' },
  { code: 'CA', name: 'Canada', currency: 'USD', region: 'US', duty: .18, tax: .05, taxName: 'GST', shipping: 3000, days: '5–7', note: 'Apparel tariff with 5% federal GST; provincial tax not included.' },
  { code: 'IN', name: 'India', currency: 'INR', region: 'IN', duty: 0, tax: 0, taxName: 'GST', shipping: 0, days: '2–4', note: 'Domestic orders ship free. GST is already included in the price.' },
];
export const destination = (c: string) => DESTINATIONS.find(d => d.code === c) ?? DESTINATIONS[0];
export function landedCost(subtotal: number, code: string) {
  const d = destination(code);
  const shipping = subtotal > 0 ? d.shipping : 0;
  const duty = d.threshold && subtotal <= d.threshold ? 0 : Math.round(subtotal * d.duty);
  const tax = Math.round((subtotal + duty + shipping) * d.tax);
  return { subtotal, shipping, duty, tax, total: subtotal + shipping + duty + tax, dest: d };
}

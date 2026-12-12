import { resolveCopyLocale, type Locale } from '@/lib/i18n/config';

/** Precios en USD de App Store EE. UU. Única fuente de verdad de los precios de la web. */
export const PRICING_USD = {
  month: 5.99,
  threeMonths: 14.99,
  year: 49.99,
} as const;

export function formatUsdPrice(amount: number, locale: Locale = 'es'): string {
  return new Intl.NumberFormat(resolveCopyLocale(locale) === 'en' ? 'en-US' : resolveCopyLocale(locale) === 'pt' ? 'pt-BR' : 'es-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/** Etiqueta corta en prosa: `US$5.99`. */
export function usdLabel(amount: number): string {
  return `US$${amount.toFixed(2)}`;
}

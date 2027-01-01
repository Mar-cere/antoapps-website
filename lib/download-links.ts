/**
 * Enlaces a tiendas (App Store y Google Play).
 */
import type { Locale } from '@/lib/i18n/config';
export const FALLBACK_DOWNLOAD_HREF = '/bienvenida';

/** Ficha App Store sin país. Español. */
export const DEFAULT_APP_STORE_URL_ES = 'https://apps.apple.com/app/anto/id6756631911';
/** Ficha App Store sin país. Inglés. */
export const DEFAULT_APP_STORE_URL_EN = 'https://apps.apple.com/app/anto/id6756631911';
/** Ficha App Store sin país. Portugués de Brasil. */
export const DEFAULT_APP_STORE_URL_PT = 'https://apps.apple.com/app/anto/id6756631911';
/** Ficha App Store sin país. Francés (mismo id; badge FR pendiente). */
export const DEFAULT_APP_STORE_URL_FR = 'https://apps.apple.com/app/anto/id6756631911';
/** @deprecated Prefer appStoreHref(locale). Alias de la ficha en español. */
export const DEFAULT_APP_STORE_URL = DEFAULT_APP_STORE_URL_ES;

/** Ficha oficial en Google Play (ES LatAm). Sobreescribible con NEXT_PUBLIC_GOOGLE_PLAY_URL. */
export const DEFAULT_GOOGLE_PLAY_URL_ES =
  'https://play.google.com/store/apps/details?id=com.anto.app&hl=es_419';
/** Ficha oficial en Google Play (EN US). */
export const DEFAULT_GOOGLE_PLAY_URL_EN =
  'https://play.google.com/store/apps/details?id=com.anto.app&hl=en_us';
/** Ficha oficial en Google Play (pt-BR). */
export const DEFAULT_GOOGLE_PLAY_URL_PT =
  'https://play.google.com/store/apps/details?id=com.anto.app&hl=pt_br';
/** Ficha oficial en Google Play (FR). */
export const DEFAULT_GOOGLE_PLAY_URL_FR =
  'https://play.google.com/store/apps/details?id=com.anto.app&hl=fr';
/** @deprecated Prefer DEFAULT_GOOGLE_PLAY_URL_ES / _EN según locale. */
export const DEFAULT_GOOGLE_PLAY_URL = DEFAULT_GOOGLE_PLAY_URL_ES;

/** Badge oficial Apple (ES, negro) — Marketing / App Store Connect. */
export const APP_STORE_BADGE_ES_PATH = '/assets/badges/download-on-the-app-store-es.svg';
/** Badge oficial Apple (EN, negro) — US-UK RGB. */
export const APP_STORE_BADGE_EN_PATH = '/assets/badges/download-on-the-app-store-en.png';
/** Badge oficial Apple (FR, negro) — Marketing Tools FR RGB. */
export const APP_STORE_BADGE_FR_PATH = '/assets/badges/download-on-the-app-store-fr.svg';
/** @deprecated Use appStoreBadgePath(locale) */
export const APP_STORE_BADGE_SVG_PATH = APP_STORE_BADGE_ES_PATH;
export const GOOGLE_PLAY_BADGE_ES_PATH = '/assets/badges/get-it-on-google-play-es.svg';
export const GOOGLE_PLAY_BADGE_EN_PATH = '/assets/badges/get-it-on-google-play-en.svg';
export const GOOGLE_PLAY_BADGE_PT_PATH = '/assets/badges/get-it-on-google-play-pt.svg';
export const GOOGLE_PLAY_BADGE_FR_PATH = '/assets/badges/get-it-on-google-play-fr.svg';
/** @deprecated Use googlePlayBadgePath(locale) */
export const GOOGLE_PLAY_BADGE_SVG_PATH = GOOGLE_PLAY_BADGE_ES_PATH;

/**
 * Ficha de App Store según idioma.
 * ES, EN, PT y FR usan la ficha sin país (mismo id).
 * NEXT_PUBLIC_APP_STORE_URL, si está definida, sustituye la ficha en todos los idiomas.
 */
export function appStoreHref(locale: Locale = 'es'): string {
  const u = process.env.NEXT_PUBLIC_APP_STORE_URL?.trim();
  if (u && u.length > 0) return u;
  if (locale === 'en') return DEFAULT_APP_STORE_URL_EN;
  if (locale === 'pt') return DEFAULT_APP_STORE_URL_PT;
  if (locale === 'fr') return DEFAULT_APP_STORE_URL_FR;
  return DEFAULT_APP_STORE_URL_ES;
}

export function googlePlayHref(locale: Locale = 'es'): string {
  const u = process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL?.trim();
  if (u && u.length > 0) return u;
  if (locale === 'en') return DEFAULT_GOOGLE_PLAY_URL_EN;
  if (locale === 'pt') return DEFAULT_GOOGLE_PLAY_URL_PT;
  if (locale === 'fr') return DEFAULT_GOOGLE_PLAY_URL_FR;
  return DEFAULT_GOOGLE_PLAY_URL_ES;
}

export function isExternalStoreUrl(href: string): boolean {
  return href.startsWith('http://') || href.startsWith('https://');
}

export function isAppStoreUrl(href: string): boolean {
  if (!isExternalStoreUrl(href)) return false;
  try {
    const host = new URL(href).hostname.toLowerCase();
    return host === 'apps.apple.com' || host === 'itunes.apple.com';
  } catch {
    return false;
  }
}

export function isGooglePlayUrl(href: string): boolean {
  if (!isExternalStoreUrl(href)) return false;
  try {
    const host = new URL(href).hostname.toLowerCase();
    return host === 'play.google.com';
  } catch {
    return false;
  }
}

/**
 * Convierte una URL https de App Store a esquema itms-apps://.
 * En navegadores in-app de iOS (Instagram/Facebook), abre la app App Store
 * en lugar de quedar atrapado en un WebView con target=_blank.
 * Si la URL no es App Store, devuelve el href original.
 */
export function appStoreNativeHref(href: string): string {
  if (!isAppStoreUrl(href)) return href;
  try {
    const url = new URL(href);
    return `itms-apps://${url.host}${url.pathname}${url.search}`;
  } catch {
    return href;
  }
}

/**
 * Badge App Store según idioma (ES/FR: SVG oficial Apple; EN: PNG oficial Apple).
 */
export function appStoreBadgePath(locale: Locale = 'es'): string {
  if (locale === 'en') return APP_STORE_BADGE_EN_PATH;
  if (locale === 'fr') return APP_STORE_BADGE_FR_PATH;
  return APP_STORE_BADGE_ES_PATH;
}

/**
 * Badge Google Play según idioma (ES/EN/PT/FR).
 */
export function googlePlayBadgePath(locale: Locale = 'es'): string {
  if (locale === 'en') return GOOGLE_PLAY_BADGE_EN_PATH;
  if (locale === 'pt') return GOOGLE_PLAY_BADGE_PT_PATH;
  if (locale === 'fr') return GOOGLE_PLAY_BADGE_FR_PATH;
  return GOOGLE_PLAY_BADGE_ES_PATH;
}

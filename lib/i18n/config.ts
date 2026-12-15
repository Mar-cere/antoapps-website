export type Locale = 'es' | 'en' | 'pt' | 'fr';

/**
 * Locales del Record tipado legado. `fr` tiene copy propio en getters
 * (`locale === 'fr'`) para home, legales, producto, recursos y guías;
 * `resolveCopyLocale` aún mapea fr→en donde quede fallback residual.
 * Usar en `Record<CopyLocale, …>` y en getters vía `resolveCopyLocale`.
 */
export type CopyLocale = 'es' | 'en' | 'pt';

/** El sitio completo vive en es, en, pt y fr. `pt` es portugués de Brasil en la URL corta. */
export type LegalLocale = Locale;

export const DEFAULT_LOCALE: Locale = 'es';

export const LOCALES: Locale[] = ['es', 'en', 'pt', 'fr'];

/** Locales que entran en sitemap y hreflang (sin depender de copy fr). */
export const INDEXABLE_LOCALES: Locale[] = ['es', 'en', 'pt'];

/**
 * Cuando es true, `/fr` entra en hreflang/sitemap y el selector muestra FR.
 * Copy fr de home, legales, producto, recursos y guías ya publicado.
 */
export const FR_PUBLISHED = true;

const LOCALE_PREFIX: Record<Exclude<Locale, 'es'>, string> = {
  en: '/en',
  pt: '/pt',
  fr: '/fr',
};

export function isLocale(value: string): value is Locale {
  return value === 'es' || value === 'en' || value === 'pt' || value === 'fr';
}

export function isLegalLocale(value: string): value is LegalLocale {
  return isLocale(value);
}

/**
 * Copy tipado en `CopyLocale` para `locale`.
 * Preferir `locale === 'fr'` + copy fr propio en superficies ya traducidas.
 */
export function resolveCopyLocale(locale: Locale): CopyLocale {
  return locale === 'fr' ? 'en' : locale;
}

/**
 * Tras el fallback de copy `fr`→`en`, reescribe hrefs `/en` → `/fr`
 * para que la navegación siga en el árbol francés. F2–F4 lo retiran
 * al publicar copy `fr` con `localePath('fr', …)`.
 */
export function withFrenchUrlFallback<T>(locale: Locale, copy: T): T {
  if (locale !== 'fr') return copy;
  return remapEnPathsToFr(copy);
}

function remapEnPathsToFr<T>(value: T): T {
  if (typeof value === 'string') {
    if (value === '/en') return '/fr' as T;
    if (value.startsWith('/en/')) return `/fr${value.slice(3)}` as T;
    if (value === 'https://antoapps.com/en') return 'https://antoapps.com/fr' as T;
    if (value.startsWith('https://antoapps.com/en/')) {
      return `https://antoapps.com/fr${value.slice('https://antoapps.com/en'.length)}` as T;
    }
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => remapEnPathsToFr(item)) as T;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
      out[key] = remapEnPathsToFr(nested);
    }
    return out as T;
  }
  return value;
}

export function htmlLanguage(locale: Locale): 'es' | 'en' | 'pt-BR' | 'fr' {
  if (locale === 'en') return 'en';
  if (locale === 'pt') return 'pt-BR';
  if (locale === 'fr') return 'fr';
  return 'es';
}

/** Locales que aparecen en sitemap / hreflang según `FR_PUBLISHED`. */
export function sitemapLocales(): Locale[] {
  return FR_PUBLISHED ? [...INDEXABLE_LOCALES, 'fr'] : [...INDEXABLE_LOCALES];
}

export function localePath(locale: Locale, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) {
    return normalized;
  }
  const prefix = LOCALE_PREFIX[locale as Exclude<Locale, 'es'>];
  return normalized === '/' ? prefix : `${prefix}${normalized}`;
}

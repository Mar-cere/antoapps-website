import type { MetadataRoute } from 'next';
import { localePath, sitemapLocales, type Locale } from '@/lib/i18n/config';
import { INDEXABLE_ROUTES } from '@/lib/seo/indexable-routes';
import { PSYCHOEDUCATION_INDEXABLE_ROUTES } from '@/lib/seo/psychoeducation-routes';
import { SITE_ORIGIN } from '@/lib/seo/site';

const ALL_INDEXABLE_ROUTES = [...INDEXABLE_ROUTES, ...PSYCHOEDUCATION_INDEXABLE_ROUTES];

function absoluteUrl(locale: Locale, logicalPath: string): string {
  return `${SITE_ORIGIN}${localePath(locale, logicalPath)}`;
}

function buildLanguageAlternates(logicalPath: string): Record<string, string> {
  const languages: Record<string, string> = {
    es: absoluteUrl('es', logicalPath),
    en: absoluteUrl('en', logicalPath),
    'pt-BR': absoluteUrl('pt', logicalPath),
    'x-default': absoluteUrl('es', logicalPath),
  };
  if (sitemapLocales().includes('fr')) {
    languages.fr = absoluteUrl('fr', logicalPath);
  }
  return languages;
}

/**
 * Genera entradas del sitemap con hreflang (alternates.languages).
 * Cada ruta lógica aparece en los locales indexables (es, en, pt; fr si FR_PUBLISHED).
 */
export function buildSitemapEntries(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const locales = sitemapLocales();

  for (const route of ALL_INDEXABLE_ROUTES) {
    const languages = buildLanguageAlternates(route.path);
    const lastModified = new Date(route.lastModified);

    for (const locale of locales) {
      entries.push({
        url: absoluteUrl(locale, route.path),
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: locale === 'es' ? route.priorityEs : route.priorityEn,
        alternates: { languages },
      });
    }
  }

  return entries;
}

/** Número esperado de URLs en el sitemap según locales indexables. */
export function expectedSitemapUrlCount(): number {
  return (
    (INDEXABLE_ROUTES.length + PSYCHOEDUCATION_INDEXABLE_ROUTES.length) * sitemapLocales().length
  );
}

/** Todas las URLs absolutas que debe contener el sitemap. */
export function allSitemapAbsoluteUrls(): string[] {
  return buildSitemapEntries().map((entry) => entry.url);
}

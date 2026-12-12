import type { Metadata } from 'next';
import { FR_PUBLISHED, localePath, type Locale } from '@/lib/i18n/config';
import { SITE_ORIGIN } from '@/lib/seo/site';

export function siteUrl(locale: Locale, path: string): string {
  return `${SITE_ORIGIN}${localePath(locale, path)}`;
}

/** Mapa hreflang canónico. `fr` solo si `FR_PUBLISHED`. x-default → es. */
export function hreflangLanguages(path: string): Record<string, string> {
  const languages: Record<string, string> = {
    es: siteUrl('es', path),
    en: siteUrl('en', path),
    'pt-BR': siteUrl('pt', path),
    'x-default': siteUrl('es', path),
  };
  if (FR_PUBLISHED) {
    languages.fr = siteUrl('fr', path);
  }
  return languages;
}

function openGraphLocale(locale: Locale): 'es_CL' | 'en_US' | 'pt_BR' | 'fr_FR' {
  if (locale === 'en') return 'en_US';
  if (locale === 'pt') return 'pt_BR';
  if (locale === 'fr') return 'fr_FR';
  return 'es_CL';
}

type LocalizedMetaInput = {
  title: string;
  description: string;
  keywords?: string;
  openGraph: {
    title: string;
    description: string;
    type?: 'website' | 'article';
    images?: readonly {
      url: string;
      width?: number;
      height?: number;
      alt?: string;
    }[];
  };
};

export function buildLocalizedPageMetadata(
  locale: Locale,
  path: string,
  meta: LocalizedMetaInput
): Metadata {
  const canonical = siteUrl(locale, path);
  const ogImages = meta.openGraph.images?.map((image) => ({
    url: image.url.startsWith('http') ? image.url : `${SITE_ORIGIN}${image.url}`,
    ...(image.width ? { width: image.width } : {}),
    ...(image.height ? { height: image.height } : {}),
    ...(image.alt ? { alt: image.alt } : {}),
  }));
  const languages = hreflangLanguages(path);
  const unpublishedFr = locale === 'fr' && !FR_PUBLISHED;

  return {
    title: meta.title,
    description: meta.description,
    ...(meta.keywords ? { keywords: meta.keywords } : {}),
    alternates: {
      canonical,
      languages,
    },
    ...(unpublishedFr ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: meta.openGraph.title,
      description: meta.openGraph.description,
      url: canonical,
      type: meta.openGraph.type ?? 'website',
      siteName: 'Anto',
      locale: openGraphLocale(locale),
      ...(ogImages?.length ? { images: ogImages } : {}),
    },
    ...(ogImages?.length
      ? {
          twitter: {
            card: 'summary_large_image' as const,
            title: meta.openGraph.title,
            description: meta.openGraph.description,
            images: [ogImages[0].url],
          },
        }
      : {}),
  };
}

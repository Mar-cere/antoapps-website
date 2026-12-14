import type { Metadata } from 'next';
import { FR_PUBLISHED, type Locale } from '@/lib/i18n/config';
import { getTrialCopy } from '@/lib/i18n/copy/trial';
import { hreflangLanguages, siteUrl } from '@/lib/i18n/metadata';

/**
 * Metadata de la home publicada (voz editorial home-v2).
 * El title pone la marca primero («Anto app») para desambiguar la búsqueda «anto».
 * El H1 sigue siendo la frase editorial.
 *
 * La imagen social no se declara aquí. Vive en `app/(site)/opengraph-image.tsx`
 * (y en `app/(site)/en/opengraph-image.tsx`). Como el archivo está dentro del
 * route group `(site)`, Next la publica en `/opengraph-image-<sufijo>`, no en
 * `/opengraph-image`. Fijar `images` sustituye esa URL y el HTML anuncia un 404.
 */
export function homePageMetadata(locale: Locale): Metadata {
  const trial = getTrialCopy(locale);
  const canonical = siteUrl(locale, '/');
  const unpublishedFr = locale === 'fr' && !FR_PUBLISHED;

  const alternates = {
    canonical,
    languages: hreflangLanguages('/'),
  };

  const robots = unpublishedFr ? { robots: { index: false, follow: true } } : {};

  if (locale === 'fr') {
    return {
      title: 'anto : app d’accompagnement émotionnel',
      description:
        'anto est une app pour écrire ce qui tourne en boucle et repartir avec un pas concret. iPhone/Android. Ne remplace pas un suivi professionnel. Essai 1 jour.',
      keywords:
        'anto, qu’est-ce qu’anto, accompagnement émotionnel, pas concret, iPhone, Android, essai gratuit',
      alternates,
      ...robots,
      openGraph: {
        type: 'website',
        url: canonical,
        title: 'anto — Quand tout coûte un peu plus',
        description: `anto est une app d’accompagnement émotionnel. Tu écris ce qui tourne en boucle et tu repars avec un pas concret. Sur iPhone et Android. Ne remplace pas un suivi professionnel. ${trial.pricingNote}`,
        siteName: 'anto',
        locale: 'fr_FR',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'anto — Quand tout coûte un peu plus',
        description: `anto est une app d’accompagnement émotionnel. Tu écris ce qui tourne en boucle et tu repars avec un pas concret. Sur iPhone et Android. Ne remplace pas un suivi professionnel. ${trial.short}.`,
      },
    };
  }

  if (locale === 'pt') {
    return {
      title: 'O que é a Anto: app de acompanhamento emocional',
      description:
        'A Anto é um app para escrever o que fica em loop e sair com um passo concreto. No iPhone e no Android. Não substitui um terapeuta. Inclui 1 dia de teste.',
      keywords:
        'Anto, o que é a Anto, acompanhamento emocional, passo concreto, iPhone, Android, teste grátis',
      alternates,
      ...robots,
      openGraph: {
        type: 'website',
        url: canonical,
        title: 'Anto — Quando tudo custa um pouco mais',
        description: `A Anto é um app de acompanhamento emocional. Você escreve o que fica em loop e sai com um passo concreto. No iPhone e no Android. Não substitui um terapeuta. ${trial.pricingNote}`,
        siteName: 'Anto',
        locale: 'pt_BR',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Anto — Quando tudo custa um pouco mais',
        description: `A Anto é um app de acompanhamento emocional. Você escreve o que fica em loop e sai com um passo concreto. No iPhone e no Android. Não substitui um terapeuta. ${trial.short}.`,
      },
    };
  }

  if (locale === 'en') {
    return {
      title: 'Anto app: AI emotional support for iPhone and Android',
      description:
        'Anto is an AI app to write down looping thoughts and leave with one concrete step. On iPhone and Android. Does not replace professional help. 1-day trial.',
      keywords:
        'Anto, Anto app, Anto AI, what is Anto, emotional support app, concrete step, iPhone, Android, free trial',
      alternates,
      ...robots,
      openGraph: {
        type: 'website',
        url: canonical,
        title: 'Anto — When everything costs a little more',
        description: `Anto is an emotional support app. You write looping thoughts and leave with one concrete step. On iPhone and Android. Does not replace a therapist. ${trial.pricingNote}`,
        siteName: 'Anto',
        locale: 'en_US',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Anto — When everything costs a little more',
        description: `Anto is an emotional support app. You write looping thoughts and leave with one concrete step. On iPhone and Android. Does not replace a therapist. ${trial.short}.`,
      },
    };
  }

  return {
    title: 'Anto app: acompañamiento emocional con IA',
    description:
      'Anto es una app con IA: escribes lo que te da vueltas y sales con un paso concreto. En iPhone y Android. No sustituye la ayuda profesional. Prueba 1 día.',
    keywords:
      'Anto, Anto app, Anto IA, qué es Anto, acompañamiento emocional, paso concreto, iPhone, Android, prueba gratis',
    alternates,
    ...robots,
    openGraph: {
      type: 'website',
      url: canonical,
      title: 'Anto — Cuando todo cuesta un poco más',
      description: `Anto es una app de acompañamiento emocional. Escribes lo que te da vueltas y sales con un paso concreto. En iPhone y Android. No sustituye a un terapeuta. ${trial.pricingNote}`,
      siteName: 'Anto',
      locale: 'es_CL',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Anto — Cuando todo cuesta un poco más',
      description: `Anto es una app de acompañamiento emocional. Escribes lo que te da vueltas y sales con un paso concreto. En iPhone y Android. No sustituye a un terapeuta. ${trial.short}.`,
    },
  };
}

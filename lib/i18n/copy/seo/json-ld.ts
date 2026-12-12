import { APP_VERSION } from '@/lib/app-version';
import { FR_PUBLISHED, localePath, type LegalLocale, type Locale, type CopyLocale, resolveCopyLocale } from '@/lib/i18n/config';
import { getEditorialImagePath } from '@/lib/assets/editorial-images';
import { getHomeV2Copy } from '@/lib/i18n/copy/home/home-v2';
import { PRICING_USD } from '@/lib/pricing/plans';
import { appStoreHref, googlePlayHref } from '@/lib/download-links';

import { getAppScreenshotUrl } from '@/lib/assets/app-screenshots';

type JsonLd = Record<string, unknown>;

const SITE_ORIGIN = 'https://antoapps.com';
const ORG_ID = `${SITE_ORIGIN}/#organization`;
const APP_ID = `${SITE_ORIGIN}/#app`;
const INSTAGRAM_ES = 'https://www.instagram.com/antoapp.es/';
const INSTAGRAM_EN = 'https://www.instagram.com/antoapp.en/';
const APP_STORE_CANONICAL = 'https://apps.apple.com/app/anto/id6756631911';
const GOOGLE_PLAY_CANONICAL = 'https://play.google.com/store/apps/details?id=com.anto.app';

function schemaInLanguage(locale: Locale): 'es' | 'en' | 'pt-BR' | 'fr' {
  if (locale === 'en') return 'en';
  if (locale === 'pt') return 'pt-BR';
  if (locale === 'fr') return 'fr';
  return 'es';
}

function localeHomeUrl(locale: Locale): string {
  if (locale === 'en') return `${SITE_ORIGIN}/en`;
  if (locale === 'pt') return `${SITE_ORIGIN}/pt`;
  if (locale === 'fr') return `${SITE_ORIGIN}/fr`;
  return SITE_ORIGIN;
}

const softwareCopy: Record<
  CopyLocale,
  {
    operatingSystem: string;
    description: string;
    featureList: string[];
  }
> = {
  es: {
    operatingSystem: 'iOS (App Store), Android (Google Play)',
    description:
      'App de acompañamiento emocional continuo en iPhone y Android, para la ansiedad y las horas quietas, en el día a día. Cuando te dan nervios con otras personas, escribes lo que da vueltas y te llevas un paso concreto. Hub de técnicas (TCC, grounding) y chequeos. No diagnostica ni sustituye a un terapeuta.',
    featureList: [
      'Acompañamiento emocional continuo',
      'Memoria de temas y patrones',
      'Hub de técnicas (TCC, exposición, mindfulness)',
      'Lienzo ABC interactivo',
      'Grafo de insights, lo que te ayuda y WAI post-sesión',
      'Sesión persistente e insight diario',
      'Chequeos quietos para notar patrones',
      'Las conversaciones viajan cifradas entre tu teléfono y nuestros servidores. Solo tú accedes a tu cuenta',
      'App bilingüe español e inglés',
      'Disponible en iPhone y Android',
      'Prueba gratuita de 1 día',
    ],
  },
  en: {
    operatingSystem: 'iOS (App Store), Android (Google Play)',
    description:
      'Ongoing emotional support app for iPhone and Android, for anxiety and quiet hours, day to day. When you feel nervous around people, you write what keeps looping and leave with one concrete step. Techniques hub (CBT, grounding) and check-ins. It does not diagnose or replace a therapist.',
    featureList: [
      'Ongoing emotional support',
      'Theme memory and patterns',
      'Techniques hub (CBT, exposure, mindfulness)',
      'Interactive ABC canvas',
      'Insights graph, what helps you, and post-session WAI',
      'Persistent session and daily insight',
      'Quiet check-ins to notice patterns',
      'Conversations travel encrypted between your phone and our servers. Only you can access your account',
      'Bilingual Spanish and English app',
      'Available on iPhone and Android',
      '1-day free trial',
    ],
  },
  pt: {
    operatingSystem: 'iOS (App Store), Android (Google Play)',
    description:
      'App de acompanhamento emocional contínuo no iPhone e no Android, para a ansiedade e as horas quietas, no dia a dia. Quando bate o nervosismo perto de outras pessoas, você escreve o que fica em loop e sai com um passo concreto. Hub de técnicas (TCC, grounding) e checagens. Não diagnostica nem substitui um terapeuta.',
    featureList: [
      'Acompanhamento emocional contínuo',
      'Memória de temas e padrões',
      'Hub de técnicas (TCC, exposição, mindfulness)',
      'Quadro ABC interativo',
      'Grafo de insights, o que ajuda você e WAI pós-sessão',
      'Sessão persistente e insight diário',
      'Checagens quietas para notar padrões',
      'As conversas viajam criptografadas entre seu celular e nossos servidores. Só você acessa sua conta',
      'App bilíngue espanhol e inglês',
      'Disponível no iPhone e no Android',
      'Teste grátis de 1 dia',
    ],
  },
};

const orgCopy: Record<CopyLocale, { description: string }> = {
  es: {
    description:
      'Cuando te dan nervios con otras personas, Anto ofrece acompañamiento emocional continuo para la ansiedad y las horas quietas, en el día a día. No diagnostica ni reemplaza a un terapeuta.',
  },
  en: {
    description:
      'When you feel nervous around people, Anto offers ongoing emotional support for anxiety and quiet hours, day to day. It does not diagnose or replace a therapist.',
  },
  pt: {
    description:
      'Quando bate o nervosismo perto de outras pessoas, a Anto oferece acompanhamento emocional contínuo para a ansiedade e as horas quietas, no dia a dia. Não diagnostica nem substitui um terapeuta.',
  },
};

const softwareCopyFr: {
  operatingSystem: string;
  description: string;
  featureList: string[];
} = {
  operatingSystem: 'iOS (App Store), Android (Google Play)',
  description:
    'App d’accompagnement émotionnel continu sur iPhone et Android, pour l’anxiété et les heures calmes, au quotidien. Quand tu es nerveux près des autres, tu écris ce qui tourne en boucle et tu repars avec un pas concret. Hub de techniques (TCC, grounding) et check-ins. N’établit pas de diagnostic et ne remplace pas un suivi professionnel.',
  featureList: [
    'Accompagnement émotionnel continu',
    'Mémoire des thèmes et des patterns',
    'Hub de techniques (TCC, exposition, mindfulness)',
    'Canevas ABC interactif',
    'Graphe d’insights, ce qui t’aide et WAI post-session',
    'Session persistante et insight du jour',
    'Check-ins calmes pour remarquer des patterns',
    'Les conversations voyagent chiffrées entre ton téléphone et nos serveurs. Toi seul accèdes à ton compte',
    'App bilingue espagnol et anglais',
    'Disponible sur iPhone et Android',
    'Essai gratuit d’1 jour',
  ],
};

const orgCopyFr: { description: string } = {
  description:
    'Quand tu es nerveux près des autres, anto offre un accompagnement émotionnel continu pour l’anxiété et les heures calmes, au quotidien. Il n’établit pas de diagnostic et ne remplace pas un suivi professionnel.',
};

function softwareCopyFor(locale: Locale) {
  if (locale === 'fr') return softwareCopyFr;
  return softwareCopy[resolveCopyLocale(locale)];
}

function orgCopyFor(locale: Locale) {
  if (locale === 'fr') return orgCopyFr;
  return orgCopy[resolveCopyLocale(locale)];
}

export function getSoftwareApplicationJsonLd(locale: Locale): JsonLd {
  const copy = softwareCopyFor(locale);

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': APP_ID,
    name: 'Anto',
    alternateName:
      locale === 'fr'
        ? ['anto app', 'anto IA']
        : resolveCopyLocale(locale) === 'en'
          ? ['Anto app', 'Anto AI']
          : ['Anto app', 'Anto IA'],
    softwareVersion: APP_VERSION,
    applicationCategory: 'HealthApplication',
    inLanguage: schemaInLanguage(locale),
    operatingSystem: copy.operatingSystem,
    offers: {
      '@type': 'Offer',
      price: PRICING_USD.month.toFixed(2),
      priceCurrency: 'USD',
    },
    description: copy.description,
    screenshot: getAppScreenshotUrl('chat', SITE_ORIGIN),
    featureList: copy.featureList,
    url: localeHomeUrl(locale),
    downloadUrl: [appStoreHref(locale), googlePlayHref(locale)],
    installUrl: [appStoreHref(locale), googlePlayHref(locale)],
    publisher: { '@id': ORG_ID },
    sameAs: [APP_STORE_CANONICAL, GOOGLE_PLAY_CANONICAL],
  };
}

export function getOrganizationJsonLd(locale: Locale): JsonLd {
  const copy = orgCopyFor(locale);

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Anto',
    alternateName:
      locale === 'fr' ? ['anto app', 'anto IA', 'anto AI'] : ['Anto app', 'Anto IA', 'Anto AI'],
    url: SITE_ORIGIN,
    logo: `${SITE_ORIGIN}/assets/images/antoIcon.png`,
    description: copy.description,
    sameAs: [INSTAGRAM_ES, INSTAGRAM_EN, APP_STORE_CANONICAL, GOOGLE_PLAY_CANONICAL],
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'marcelo.ull@antoapps.com',
      contactType: 'customer service',
      availableLanguage: FR_PUBLISHED
        ? ['Spanish', 'English', 'Portuguese', 'French']
        : ['Spanish', 'English', 'Portuguese'],
    },
  };
}

/** FAQPage alineado al FAQ visible en la home publicada. */
export function getFaqPageJsonLd(locale: Locale): JsonLd {
  const items = getHomeV2Copy(locale).faq.items;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

function websiteDescription(locale: Locale): string {
  if (locale === 'fr') {
    return 'anto — quand tout coûte un peu plus. Quand tu es nerveux près des autres, il y a un accompagnement émotionnel continu sur iPhone et Android pour l’anxiété et les heures calmes, au quotidien. Il n’établit pas de diagnostic et ne remplace pas un suivi professionnel.';
  }
  locale = resolveCopyLocale(locale);
  if (locale === 'en') {
    return 'Anto — when everything costs a little more. When you feel nervous around people, there is ongoing emotional support on iPhone and Android for anxiety and quiet hours, day to day. It does not diagnose or replace a therapist.';
  }
  if (locale === 'pt') {
    return 'Anto — quando tudo custa um pouco mais. Quando bate o nervosismo perto de outras pessoas, há acompanhamento emocional contínuo no iPhone e no Android para a ansiedade e as horas quietas, no dia a dia. Não diagnostica nem substitui um terapeuta.';
  }
  return 'Anto — cuando todo cuesta un poco más. Cuando te dan nervios con otras personas, hay acompañamiento emocional continuo en iPhone y Android para la ansiedad y las horas quietas, en el día a día. No diagnostica ni sustituye a un terapeuta.';
}

export function getWebSiteJsonLd(locale: Locale): JsonLd {
  const url = localeHomeUrl(locale);

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${localeHomeUrl(locale)}#website`,
    name: 'Anto',
    url,
    description: websiteDescription(locale),
    inLanguage: schemaInLanguage(locale),
    publisher: { '@id': ORG_ID },
    significantLink: [
      `${SITE_ORIGIN}/llms.txt`,
      `${SITE_ORIGIN}/llms-full.txt`,
      `${SITE_ORIGIN}${localePath(locale, '/recursos')}`,
      `${SITE_ORIGIN}${localePath(locale, '/nexus')}`,
      `${SITE_ORIGIN}${localePath(locale, '/investigacion')}`,
      `${SITE_ORIGIN}${localePath(locale, '/seguridad')}`,
      `${SITE_ORIGIN}${localePath(locale, '/app')}`,
      appStoreHref(locale),
      googlePlayHref(locale),
    ],
  };
}

/** WebPage de la home: el H1 visible y la foto del hero, para buscadores y agentes. */
export function getHomeWebPageJsonLd(locale: Locale): JsonLd {
  const hero = getHomeV2Copy(locale).hero;
  const headline = `${hero.titleLine1} ${hero.titleAccent}`.replace(/\s+/g, ' ').trim();
  const url = localeHomeUrl(locale);

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: headline,
    headline,
    url,
    description: websiteDescription(locale),
    inLanguage: schemaInLanguage(locale),
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${SITE_ORIGIN}${getEditorialImagePath('evening')}`,
      caption: hero.imageAlt,
    },
    isPartOf: {
      '@type': 'WebSite',
      name: 'Anto',
      url: SITE_ORIGIN,
    },
    about: { '@id': APP_ID },
    publisher: { '@id': ORG_ID },
  };
}

export type EditorialWebPageInput = {
  locale: LegalLocale;
  path: string;
  name: string;
  headline: string;
  description: string;
  imagePath?: string;
  imageCaption?: string;
};

/** WebPage de una ruta marketing: mismo contrato que la home. La foto entra solo si la página la muestra. */
export function getEditorialWebPageJsonLd(input: EditorialWebPageInput): JsonLd {
  const url = `${SITE_ORIGIN}${localePath(input.locale, input.path)}`;
  const image =
    input.imagePath
      ? {
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: input.imagePath.startsWith('http')
              ? input.imagePath
              : `${SITE_ORIGIN}${input.imagePath}`,
            ...(input.imageCaption ? { caption: input.imageCaption } : {}),
          },
        }
      : {};

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: input.name,
    headline: input.headline,
    url,
    description: input.description,
    inLanguage: schemaInLanguage(input.locale),
    ...image,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Anto',
      url: SITE_ORIGIN,
    },
    about: { '@id': APP_ID },
  };
}

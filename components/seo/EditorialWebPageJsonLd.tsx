import { getEditorialImagePath } from '@/lib/assets/editorial-images';
import { resolveCopyLocale, type LegalLocale, type Locale } from '@/lib/i18n/config';
import { appPageMetadata, getAppPageCopy } from '@/lib/i18n/copy/app';
import { getBienvenidaCopy } from '@/lib/i18n/copy/bienvenida';
import { getContactPageCopy } from '@/lib/i18n/copy/contact';
import { getAboutPageCopy } from '@/lib/i18n/copy/pages/about';
import { getChangelogPageCopy } from '@/lib/i18n/copy/pages/changelog';
import { getDesarrolloPageCopy } from '@/lib/i18n/copy/pages/desarrollo';
import { getSecurityPageCopy } from '@/lib/i18n/copy/pages/security';
import { getPrivacyPageCopy } from '@/lib/i18n/copy/privacy';
import { getTermsPageCopy } from '@/lib/i18n/copy/terms';
import { getEditorialWebPageJsonLd } from '@/lib/i18n/copy/seo/json-ld';

const PATHS = [
  '/sobre-nosotros',
  '/app',
  '/seguridad',
  '/contacto',
  '/desarrollo',
  '/bienvenida',
  '/changelog',
  '/privacidad',
  '/terminos',
] as const;

export type EditorialWebPagePath = (typeof PATHS)[number];

type EditorialWebPageJsonLdProps = {
  locale: LegalLocale;
  path: EditorialWebPagePath;
};

function locText(locale: LegalLocale, en: string, pt: string, es: string): string {
  if (resolveCopyLocale(locale) === 'en') return en;
  if (resolveCopyLocale(locale) === 'pt') return pt;
  return es;
}

function fieldsFor(locale: LegalLocale, path: EditorialWebPagePath) {
  return fieldsForSite(locale, path);
}

function fieldsForSite(locale: Locale, path: EditorialWebPagePath) {
  if (path === '/sobre-nosotros') {
    const copy = getAboutPageCopy(locale);
    return {
      name: copy.meta.title,
      headline: copy.h1,
      description: copy.meta.description,
      imagePath: copy.figure.src,
      imageCaption: copy.figure.alt,
    };
  }

  if (path === '/app') {
    const copy = getAppPageCopy(locale);
    const meta = appPageMetadata(locale);
    const name = typeof meta.title === 'string' ? meta.title : '';
    const description = typeof meta.description === 'string' ? meta.description : '';
    return {
      name,
      headline: copy.hero.title,
      description,
      imagePath: getEditorialImagePath('evening'),
      imageCaption: locText(
        locale,
        'Low light of an evening at home',
        'Luz baixa de uma noite em casa',
        'Luz baja de una noche en casa'
      ),
    };
  }

  if (path === '/seguridad') {
    const copy = getSecurityPageCopy(locale);
    return {
      name: copy.meta.title,
      headline: copy.hero.title,
      description: copy.meta.description,
      imagePath: copy.figure.src,
      imageCaption: copy.figure.alt,
    };
  }

  if (path === '/contacto') {
    const copy = getContactPageCopy(locale);
    return {
      name: locText(
        locale,
        'Contact | One person writes back',
        'Contato | Uma pessoa responde',
        'Contacto | Una persona te responde'
      ),
      headline: copy.hero.title,
      description: copy.hero.subtitle,
      imagePath: getEditorialImagePath('deskRain'),
      imageCaption: locText(
        locale,
        'Rainy night desk with an open notebook and a warm lamp',
        'Escrivaninha de noite com chuva na janela, caderno aberto e abajur quente',
        'Escritorio de noche con lluvia en la ventana, libreta abierta y lámpara cálida'
      ),
    };
  }

  if (path === '/desarrollo') {
    const copy = getDesarrolloPageCopy(locale);
    return {
      name: copy.meta.title,
      headline: copy.hero.title,
      description: copy.meta.description,
      imagePath: getEditorialImagePath('thoughtLoop'),
      imageCaption: locText(
        locale,
        'Hands holding a phone open to an unanswered chat, beside a notebook with handwritten questions',
        'Mãos com o celular aberto num chat sem resposta e, ao lado, um caderno com perguntas escritas à mão',
        'Manos con el teléfono abierto a un chat sin respuesta y, al lado, un cuaderno con preguntas escritas a mano'
      ),
    };
  }

  if (path === '/bienvenida') {
    const copy = getBienvenidaCopy(locale);
    return {
      name: copy.meta.title,
      headline: `${copy.v2.heroTitlePrefix} ${copy.v2.heroTitleHighlight}`,
      description: copy.meta.description,
      imagePath: getEditorialImagePath('sleeplessNight'),
      imageCaption: copy.v2.photoAlt,
    };
  }

  if (path === '/changelog') {
    const copy = getChangelogPageCopy(locale);
    return {
      name: copy.meta.title,
      headline: copy.header.title,
      description: copy.meta.description,
    };
  }

  if (path === '/privacidad') {
    const copy = getPrivacyPageCopy(locale);
    return {
      name: locText(
        locale,
        'Privacy Policy - Anto',
        'Política de Privacidade - Anto',
        'Política de Privacidad - Anto'
      ),
      headline: copy.title,
      description: locText(
        locale,
        'Anto privacy policy. Learn how we protect and handle your personal data.',
        'Política de privacidade da Anto. Saiba como protegemos e tratamos seus dados pessoais.',
        'Política de privacidad de Anto. Conoce cómo protegemos y manejamos tus datos personales.'
      ),
    };
  }

  const copy = getTermsPageCopy(locale);
  return {
    name: locText(
      locale,
      'Terms of Service - Anto | Conditions of Use',
      'Termos de Serviço - Anto | Condições de Uso',
      'Términos de Servicio - Anto | Condiciones de Uso'
    ),
    headline: copy.title,
    description: locText(
      locale,
      'Terms and conditions for using the Anto app. Read our terms of service before using the application.',
      'Termos e condições de uso do aplicativo Anto. Leia nossas condições de serviço antes de usar o aplicativo.',
      'Términos y condiciones de uso de la aplicación Anto. Lee nuestras condiciones de servicio antes de usar la aplicación.'
    ),
  };
}

export default function EditorialWebPageJsonLd({ locale, path }: EditorialWebPageJsonLdProps) {
  const block = getEditorialWebPageJsonLd({ locale, path, ...fieldsFor(locale, path) });

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
    />
  );
}

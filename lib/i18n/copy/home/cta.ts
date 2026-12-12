import type { Locale } from '@/lib/i18n/config';
import { resolveCopyLocale, withFrenchUrlFallback, localePath } from '@/lib/i18n/config';
import { getTrialCopy } from '@/lib/i18n/copy/trial';

export type HomeCtaCopy = {
  title: string;
  subtitle: string;
  storeAria: string;
  androidStoreAria: string;
  privacyLabel: string;
  privacyHref: string;
  trackingPage: string;
};

export function getHomeCtaCopy(locale: Locale): HomeCtaCopy {
  const requestedLocale = locale;
  const contentLocale = resolveCopyLocale(locale);
  const trial = getTrialCopy(contentLocale);

  let copy: HomeCtaCopy;
  if (contentLocale === 'en') {
    copy = {
      title: 'Ready to get started?',
      subtitle: `Download Anto on your device: account setup and full use happen in the mobile app. ${trial.heroNote}`,
      storeAria: 'Download Anto on the App Store',
      androidStoreAria: 'Download Anto on Google Play',
      privacyLabel: 'View Privacy Policy',
      privacyHref: localePath(contentLocale, '/privacidad'),
      trackingPage: '/en',
    };
  } else if (contentLocale === 'pt') {
    copy = {
      title: 'Pronto para começar?',
      subtitle: `Baixe a Anto no seu dispositivo: a conta e o uso completo ficam no aplicativo. ${trial.heroNote}`,
      storeAria: 'Baixar a Anto na App Store',
      androidStoreAria: 'Baixar a Anto no Google Play',
      privacyLabel: 'Ver Política de Privacidade',
      privacyHref: localePath(contentLocale, '/privacidad'),
      trackingPage: '/pt',
    };
  } else {
    copy = {
      title: '¿Listo para comenzar?',
      subtitle: `Descarga Anto en tu dispositivo: la cuenta y el uso completo son en la aplicación móvil. ${trial.heroNote}`,
      storeAria: 'Descargar Anto en App Store',
      androidStoreAria: 'Descargar Anto en Google Play',
      privacyLabel: 'Ver Política de Privacidad',
      privacyHref: localePath(contentLocale, '/privacidad'),
      trackingPage: '/',
    };
  }

  return withFrenchUrlFallback(requestedLocale, copy);
}

import { type Locale, type CopyLocale, resolveCopyLocale, withFrenchUrlFallback } from '@/lib/i18n/config';
import { PRICING_USD, usdLabel } from '@/lib/pricing/plans';

export type TrialCopy = {
  short: string;
  label: string;
  faqPremiumAnswer: string;
  faqPricingAnswer: string;
  differentiatorSuffix: string;
  pricingNote: string;
  heroNote: string;
};

const trialCopy: Record<CopyLocale, TrialCopy> = {
  es: {
    short: '1 día gratis',
    label: 'Prueba gratuita de 1 día',
    faqPremiumAnswer:
      'Sí. Un día completo, sin tarjeta. Acceso completo. Cancela cuando quieras. iPhone y Android.',
    faqPricingAnswer:
      `La descarga es gratis y tienes 1 día de prueba sin costo. Después, el plan mensual parte desde ${usdLabel(PRICING_USD.month)}. Puedes cancelar cuando quieras desde App Store (iPhone) o Google Play (Android).`,
    differentiatorSuffix:
      'El modelo de precios es accesible y hay período de prueba de 1 día para explorar las funciones (según el flujo en la app).',
    pricingNote: 'Incluye 1 día gratis en App Store o Google Play al descargar.',
    heroNote: 'Prueba 1 día gratis en iPhone o Android.',
  },
  en: {
    short: '1-day free trial',
    label: '1-day free trial',
    faqPremiumAnswer:
      'Yes. A full day, no card. Full access. Cancel anytime. iPhone and Android.',
    faqPricingAnswer:
      `Download is free and includes a 1-day trial at no cost. After that, the monthly plan starts at ${usdLabel(PRICING_USD.month)}. You can cancel anytime in the App Store (iPhone) or Google Play (Android).`,
    differentiatorSuffix:
      'Pricing is accessible, with a 1-day trial to explore features (depending on the in-app flow).',
    pricingNote: 'Includes a 1-day free trial on the App Store or Google Play when you download.',
    heroNote: 'Try it free for 1 day on iPhone or Android.',
  },
  pt: {
    short: '1 dia grátis',
    label: 'Teste grátis de 1 dia',
    faqPremiumAnswer:
      'Sim. Um dia inteiro, sem cartão. Acesso completo. Cancele quando quiser. iPhone e Android.',
    faqPricingAnswer:
      `Baixar é grátis e inclui 1 dia de teste sem custo. Depois, o plano mensal começa em ${usdLabel(PRICING_USD.month)}. Você pode cancelar quando quiser na App Store (iPhone) ou no Google Play (Android).`,
    differentiatorSuffix:
      'O preço é acessível e há um teste de 1 dia para explorar as funções (conforme o fluxo no app).',
    pricingNote: 'Inclui 1 dia grátis na App Store ou no Google Play ao baixar.',
    heroNote: 'Teste 1 dia grátis no iPhone ou no Android.',
  },
};

const trialCopyFr: TrialCopy = {
  short: '1 jour gratuit',
  label: 'Essai gratuit d’1 jour',
  faqPremiumAnswer:
    'Oui. Une journée complète, sans carte. Accès complet. Annule quand tu veux. iPhone et Android.',
  faqPricingAnswer: `Le téléchargement est gratuit et inclut 1 jour d’essai sans frais. Ensuite, le forfait mensuel commence à ${usdLabel(PRICING_USD.month)}. Tu peux annuler quand tu veux dans l’App Store (iPhone) ou Google Play (Android).`,
  differentiatorSuffix:
    'Les tarifs restent accessibles, avec un essai d’1 jour pour explorer les fonctions (selon le parcours dans l’app).',
  pricingNote: 'Inclut 1 jour gratuit sur l’App Store ou Google Play au téléchargement.',
  heroNote: 'Essaie 1 jour gratuit sur iPhone ou Android.',
};

export function getTrialCopy(locale: Locale): TrialCopy {
  if (locale === 'fr') return trialCopyFr;
  return withFrenchUrlFallback(locale, trialCopy[resolveCopyLocale(locale)]);
}

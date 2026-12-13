import { type Locale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/config';
import {
  HOME_LANDING_SCREENSHOT_PATHS,
  getHomeLandingScreenshotPath,
} from '@/lib/assets/app-screenshots';
import { getHomeLandingFinalCopy } from '@/lib/i18n/copy/home/landing-final';
import { PRICING_USD } from '@/lib/pricing/plans';

const LOCALES: readonly Locale[] = ['es', 'en', 'pt', 'fr'];

const PLACEHOLDER_AUTHORS = /usuario de app store|app store user/i;

const FOOTER_LINK_PATHS: Record<Locale, readonly string[]> = {
  es: [
    localePath('es', '/recursos'),
    localePath('es', '/app'),
    localePath('es', '/seguridad'),
    localePath('es', '/privacidad'),
    localePath('es', '/terminos'),
    localePath('es', '/contacto'),
  ],
  en: [
    localePath('en', '/recursos'),
    localePath('en', '/app'),
    localePath('en', '/seguridad'),
    localePath('en', '/privacidad'),
    localePath('en', '/terminos'),
    localePath('en', '/contacto'),
  ],
  pt: [
    localePath('pt', '/recursos'),
    localePath('pt', '/app'),
    localePath('pt', '/seguridad'),
    localePath('pt', '/privacidad'),
    localePath('pt', '/terminos'),
    localePath('pt', '/contacto'),
  ],
  fr: [
    localePath('fr', '/recursos'),
    localePath('fr', '/app'),
    localePath('fr', '/seguridad'),
    localePath('fr', '/privacidad'),
    localePath('fr', '/terminos'),
    localePath('fr', '/contacto'),
  ],
};

export function assertHomeLandingCopyInvariants(): string[] {
  const errors: string[] = [];

  for (const locale of LOCALES) {
    const copy = getHomeLandingFinalCopy(locale);
    const tag = `[${locale}]`;

    const hero = copy.hero;
    if (!hero.kicker.trim() || !hero.titleAccent.trim() || !hero.subtitle.trim()) {
      errors.push(`${tag} hero copy incompleto`);
    }
    if (!hero.heroReview.quote.trim() || !hero.heroReview.author.trim()) {
      errors.push(`${tag} heroReview incompleta`);
    }
    if (PLACEHOLDER_AUTHORS.test(hero.heroReview.author)) {
      errors.push(`${tag} heroReview.author genérico`);
    }
    if (!hero.ctaMicro.includes('·')) {
      errors.push(`${tag} hero.ctaMicro debe incluir separadores de confianza`);
    }
    if (!hero.ctaMicro.toLowerCase().includes('tarjeta') && locale === 'es') {
      errors.push(`${tag} hero.ctaMicro debe mencionar tarjeta`);
    }
    if (!hero.ctaMicro.toLowerCase().includes('card') && locale === 'en') {
      errors.push(`${tag} hero.ctaMicro must mention card`);
    }
    if (!hero.ctaMicro.toLowerCase().includes('cartão') && locale === 'pt') {
      errors.push(`${tag} hero.ctaMicro deve mencionar cartão`);
    }
    if (!hero.ctaMicro.toLowerCase().includes('carte') && locale === 'fr') {
      errors.push(`${tag} hero.ctaMicro doit mentionner carte`);
    }
    if (!copy.minimalNav.cta.trim()) {
      errors.push(`${tag} minimalNav.cta vacío`);
    }
    if (copy.faqLite.items.length !== 4) {
      errors.push(`${tag} faqLite debe tener 4 ítems`);
    }
    if (!copy.finalCta.title.trim() || !copy.finalCta.subtitle.trim()) {
      errors.push(`${tag} finalCta incompleto`);
    }
    if (!copy.reviews.title.trim()) {
      errors.push(`${tag} reviews.title vacío`);
    }
    if (copy.minimalFooter.links.length !== 6) {
      errors.push(`${tag} minimalFooter debe tener 6 enlaces`);
    }
    if (!copy.minimalFooter.linksAria.trim()) {
      errors.push(`${tag} minimalFooter.linksAria vacío`);
    }
    const expectedFooterPaths = FOOTER_LINK_PATHS[locale];
    for (const link of copy.minimalFooter.links) {
      if (!link.href.trim() || !link.label.trim()) {
        errors.push(`${tag} minimalFooter link incompleto`);
      }
      if (locale === 'es' && link.href.startsWith('/en')) {
        errors.push(`${tag} minimalFooter link no debe usar prefijo /en: ${link.href}`);
      }
      if (locale === 'en' && !link.href.startsWith('/en')) {
        errors.push(`${tag} minimalFooter link debe usar prefijo /en: ${link.href}`);
      }
      if (locale === 'pt' && !link.href.startsWith('/pt')) {
        errors.push(`${tag} minimalFooter link deve usar o prefixo /pt: ${link.href}`);
      }
      if (locale === 'fr' && !link.href.startsWith('/fr')) {
        errors.push(`${tag} minimalFooter link doit utiliser le préfixe /fr: ${link.href}`);
      }
    }
    const footerHrefs = copy.minimalFooter.links.map((l) => l.href);
    for (const expected of expectedFooterPaths) {
      if (!footerHrefs.includes(expected)) {
        errors.push(`${tag} minimalFooter falta enlace esperado: ${expected}`);
      }
    }
    if (!copy.minimalFooter.copyright.includes('2026')) {
      errors.push(`${tag} minimalFooter.copyright debe incluir año 2026`);
    }
    if (!copy.minimalFooter.limits.trim() || !copy.minimalFooter.limitsLinkLabel.trim()) {
      errors.push(`${tag} minimalFooter.limits / limitsLinkLabel incompletos`);
    }
    if (
      locale === 'es' &&
      (!/no diagnostica/i.test(copy.minimalFooter.limits) || !/seguridad/i.test(copy.minimalFooter.limitsLinkLabel))
    ) {
      errors.push(`${tag} minimalFooter.limits debe remitir a Seguridad`);
    }
    if (
      locale === 'en' &&
      (!/does not diagnose/i.test(copy.minimalFooter.limits) || !/security/i.test(copy.minimalFooter.limitsLinkLabel))
    ) {
      errors.push(`${tag} minimalFooter.limits must point to Security`);
    }
    if (
      locale === 'pt' &&
      (!/não diagnostica/i.test(copy.minimalFooter.limits) || !/segurança/i.test(copy.minimalFooter.limitsLinkLabel))
    ) {
      errors.push(`${tag} minimalFooter.limits deve apontar para Segurança`);
    }
    if (
      locale === 'fr' &&
      (!/n['’]établit pas de diagnostic/i.test(copy.minimalFooter.limits) ||
        !/sécurité/i.test(copy.minimalFooter.limitsLinkLabel))
    ) {
      errors.push(`${tag} minimalFooter.limits doit renvoyer à Sécurité`);
    }
    if (locale === 'es' && !copy.minimalFooter.copyright.toLowerCase().includes('chile')) {
      errors.push(`${tag} minimalFooter.copyright debe mencionar Chile`);
    }
    if (locale === 'fr' && !copy.minimalFooter.copyright.toLowerCase().includes('chili')) {
      errors.push(`${tag} minimalFooter.copyright doit mentionner Chili`);
    }
    if (!getHomeLandingScreenshotPath(hero.heroScreenshot)) {
      errors.push(`${tag} heroScreenshot inválido`);
    }

    if (copy.featureRows.length !== 4) {
      errors.push(`${tag} featureRows debe tener 4 ítems`);
    }

    const productRow = copy.featureRows.find((r) => r.id === 'product');
    if (!productRow) {
      errors.push(`${tag} featureRows debe incluir fila "product" (ancla #home-feat-product)`);
    }

    for (const path of Object.values(HOME_LANDING_SCREENSHOT_PATHS)) {
      if (!path.endsWith('.webp')) {
        errors.push(`${tag} screenshot home debe ser WebP: ${path}`);
      }
    }

    for (const row of copy.featureRows) {
      if (!row.eyebrow.trim() || !row.titleHighlight.trim() || !row.subtitle.trim()) {
        errors.push(`${tag} feature row "${row.id}" incompleta`);
      }
      if (row.tags.length < 3) {
        errors.push(`${tag} feature row "${row.id}" debe tener al menos 3 tags`);
      }
      const hasConcreteTag = row.tags.some((t) => /\d/.test(t));
      if (!hasConcreteTag) {
        errors.push(`${tag} feature row "${row.id}" debe incluir al menos un tag con dato numérico`);
      }
      if (!(row.screenshot in HOME_LANDING_SCREENSHOT_PATHS)) {
        errors.push(`${tag} feature row "${row.id}" screenshot key inválida`);
      }
    }

    if (copy.credentials.stats.length !== 4) {
      errors.push(`${tag} credentials.stats debe tener 4 ítems`);
    }
    for (const stat of copy.credentials.stats) {
      if (!stat.detail.trim()) {
        errors.push(`${tag} credentials stat "${stat.label}" sin detail`);
      }
    }
    if (!copy.credentials.accompaniment.title.trim() || !copy.credentials.accompaniment.body.trim()) {
      errors.push(`${tag} credentials.accompaniment incompleto`);
    }
    const accompaniment = `${copy.credentials.accompaniment.title} ${copy.credentials.accompaniment.body}`;
    if (!/tcc|cbt/i.test(accompaniment) || !/mindfulness/i.test(accompaniment)) {
      errors.push(`${tag} credentials.accompaniment debe mencionar el hub (TCC/CBT y mindfulness)`);
    }
    if (!/no es tratamiento|not treatment|não é tratamento|pas un traitement|n['’]est pas un traitement/i.test(accompaniment)) {
      errors.push(`${tag} credentials.accompaniment debe decir que no es tratamiento`);
    }

    const productSurface = [
      copy.hero.kicker,
      copy.hero.subtitle,
      copy.credentials.title,
      copy.credentials.subtitle,
      accompaniment,
      ...copy.credentials.stats.map((stat) => `${stat.label} ${stat.detail}`),
      ...copy.faqLite.items.map((item) => `${item.question} ${item.answer}`),
    ].join('\n');
    const bannedProductClaims = [
      /protocolos clínicos/i,
      /validados clínicamente/i,
      /clinically validated/i,
      /validated clinical protocols/i,
      /distorsiones detectadas/i,
      /distortions detected/i,
      /trauma\s*·\s*toc/i,
    ];
    for (const pattern of bannedProductClaims) {
      if (pattern.test(productSurface)) {
        errors.push(`${tag} landing-final/credentials no debe reclamar producto clínico (${pattern})`);
      }
    }
    if (/\bios\b/i.test(copy.hero.kicker) && !/android/i.test(copy.hero.kicker)) {
      errors.push(`${tag} hero.kicker no debe mencionar solo iOS`);
    }
    if (/iphone/i.test(copy.hero.kicker) && !/android/i.test(copy.hero.kicker)) {
      errors.push(`${tag} hero.kicker no debe mencionar solo iPhone`);
    }

    if (copy.pricing.cards.length !== 3) {
      errors.push(`${tag} pricing.cards debe tener 3 ítems (1 mes, 3 meses, 1 año)`);
    }

    const popular = copy.pricing.cards.filter((c) => c.popular);
    if (popular.length !== 1) {
      errors.push(`${tag} pricing debe tener exactamente 1 plan popular`);
    }

    const monthCard = copy.pricing.cards[0];
    if (!monthCard.price.includes(PRICING_USD.month.toFixed(2))) {
      errors.push(
        `${tag} pricing mes (${monthCard.price}) no coincide con PRICING_USD.month (${PRICING_USD.month})`
      );
    }

    if (copy.footerTrust.items.length !== 3) {
      errors.push(`${tag} footerTrust debe tener 3 ítems`);
    }
    if (!/crisis|crise/.test(copy.footerTrust.disclaimer.toLowerCase())) {
      errors.push(`${tag} footerTrust.disclaimer debe mencionar crisis`);
    }

    if (locale === 'fr') {
      const surface = JSON.stringify(copy);
      for (const word of ['thérapie', 'traitement', 'diagnostic'] as const) {
        const re = new RegExp(word, 'gi');
        let match: RegExpExecArray | null;
        while ((match = re.exec(surface)) !== null) {
          const start = Math.max(0, match.index - 48);
          const window = surface.slice(start, match.index + word.length + 8).toLowerCase();
          const negated =
            /pas (un |de )?/.test(window) ||
            /n['’]est pas/.test(window) ||
            /n['’]établit pas/.test(window) ||
            /ne remplace pas/.test(window);
          if (!negated) {
            errors.push(`${tag} landing-final no debe prometer «${word}» sin negación`);
            break;
          }
        }
      }
      const brandSlots = [
        copy.minimalNav.logoAria,
        copy.minimalFooter.copyright,
        copy.hero.storeAria,
        copy.hero.androidStoreAria,
      ].join('\n');
      if (/\bAnto\b/.test(brandSlots)) {
        errors.push(`${tag} marca visible en fr debe ser «anto» en minúscula (nav/footer/aria)`);
      }
    }
  }

  return errors;
}

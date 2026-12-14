import { APP_VERSION } from '@/lib/app-version';
import { type Locale, type CopyLocale } from '@/lib/i18n/config';
import { FEATURE_ICON_IDS } from '@/lib/types/feature-icons';
import { getHomeFaqCopy } from '@/lib/i18n/copy/home/faq';
import { getHomeSectionsCopy } from '@/lib/i18n/copy/home/sections';
import { getWhatsNewCopy } from '@/lib/i18n/copy/home/whats-new';
import { getHomeLandingFinalCopy } from '@/lib/i18n/copy/home/landing-final';
import { getHomeV2Copy } from '@/lib/i18n/copy/home/home-v2';
import { googlePlayHref } from '@/lib/download-links';
import { PRICING_USD } from '@/lib/pricing/plans';
import { PRICING_SAVINGS_PERCENT } from '@/lib/pricing/savings';
import {
  getFaqPageJsonLd,
  getOrganizationJsonLd,
  getSoftwareApplicationJsonLd,
  getWebSiteJsonLd,
} from '@/lib/i18n/copy/seo/json-ld';

const LOCALES: readonly Locale[] = ['es', 'en', 'pt', 'fr'];
const COPY_LOCALES: readonly CopyLocale[] = ['es', 'en', 'pt'];

const EXPECTED_FEATURE_CARD_COUNT = 9;
const EXPECTED_WHATS_NEW_ITEMS = 6;
const EXPECTED_FAQ_VISIBLE = 18;

const V15_LANDING_MARKERS: Record<CopyLocale, RegExp[]> = {
  es: [/hub de técnicas/i, /grafo/i, /sesión persistente|insight diario/i],
  en: [/techniques hub/i, /graph/i, /persistent session|daily insight/i],
  pt: [/hub de técnicas/i, /grafo/i, /sessão persistente|insight diário/i],
};

const V15_JSON_LD_MARKERS: Record<CopyLocale, RegExp[]> = {
  es: [/hub de técnicas/i, /grafo de insights/i, /WAI/i, /sesión persistente/i],
  en: [/techniques hub/i, /insights graph/i, /WAI/i, /persistent session/i],
  pt: [/hub de técnicas/i, /grafo de insights/i, /WAI/i, /sessão persistente/i],
};

function collectFaqIds(locale: Locale): number[] {
  const { faqData, faqMoreData } = getHomeFaqCopy(locale);
  return [...faqData, ...faqMoreData].map((item) => item.id);
}

function landingFeatureText(locale: Locale): string {
  const copy = getHomeLandingFinalCopy(locale);
  return copy.featureRows.map((row) => `${row.subtitle} ${row.tags.join(' ')}`).join(' ');
}

export function assertHomeCopyInvariants(): string[] {
  const errors: string[] = [];

  for (const locale of LOCALES) {
    const tag = `[${locale}]`;
    const skipLegacyHome = locale === 'fr';
    const sections = skipLegacyHome ? null : getHomeSectionsCopy(locale);
    const whatsNew = skipLegacyHome ? null : getWhatsNewCopy(locale);
    const faq = skipLegacyHome ? null : getHomeFaqCopy(locale);
    const cards = sections?.features.cards ?? [];

    if (!skipLegacyHome && sections && whatsNew && faq) {
    if (cards.length !== EXPECTED_FEATURE_CARD_COUNT) {
      errors.push(`${tag} features.cards debe tener ${EXPECTED_FEATURE_CARD_COUNT} ítems (tiene ${cards.length})`);
    }

    const cardTitles = new Set(cards.map((card) => card.title));
    if (cardTitles.size !== cards.length) {
      errors.push(`${tag} features.cards tiene títulos duplicados`);
    }

    for (const card of cards) {
      if (!card.title.trim() || !card.description.trim()) {
        errors.push(`${tag} feature card incompleta`);
      }
      if (!FEATURE_ICON_IDS.includes(card.icon)) {
        errors.push(`${tag} feature card usa icono inválido: ${card.icon}`);
      }
    }

    if (!sections.features.subtitle.includes('1.5')) {
      errors.push(`${tag} features.subtitle debe mencionar versión 1.5`);
    }

    if (whatsNew.items.length !== EXPECTED_WHATS_NEW_ITEMS) {
      errors.push(`${tag} whats-new debe tener ${EXPECTED_WHATS_NEW_ITEMS} ítems`);
    }
    if (!whatsNew.subtitle.includes(APP_VERSION)) {
      errors.push(`${tag} whats-new.subtitle debe incluir APP_VERSION (${APP_VERSION})`);
    }
    if (!whatsNew.versionBadge.includes(APP_VERSION)) {
      errors.push(`${tag} whats-new.versionBadge debe incluir APP_VERSION`);
    }

    if (faq.faqData.length !== EXPECTED_FAQ_VISIBLE) {
      errors.push(`${tag} faqData debe tener ${EXPECTED_FAQ_VISIBLE} ítems`);
    }

    const allFaq = [...faq.faqData, ...faq.faqMoreData];
    const faqIds = allFaq.map((item) => item.id);
    const uniqueFaqIds = new Set(faqIds);
    if (uniqueFaqIds.size !== faqIds.length) {
      errors.push(`${tag} FAQ tiene ids duplicados`);
    }

    for (const item of allFaq) {
      if (!item.question.trim() || !item.answer.trim()) {
        errors.push(`${tag} FAQ id ${item.id} incompleta`);
      }
    }

    const requiredV15FaqQuestions: Record<CopyLocale, RegExp[]> = {
      es: [/hub de técnicas/i, /WAI post-sesión/i, /iniciar sesión cada vez/i],
      en: [/techniques hub/i, /post-session WAI/i, /log in every time/i],
      pt: [/hub de técnicas/i, /WAI pós-sessão/i, /entrar de novo toda vez/i],
    };
    const faqQuestions = allFaq.map((item) => item.question).join('\n');
    for (const pattern of requiredV15FaqQuestions[locale as CopyLocale]) {
      if (!pattern.test(faqQuestions)) {
        errors.push(`${tag} FAQ falta pregunta v1.5 esperada: ${pattern}`);
      }
    }
    const faqSurface = allFaq.map((item) => `${item.question} ${item.answer}`).join('\n');
    if (/qué protocolos terapéuticos|which therapeutic protocols/i.test(faqSurface)) {
      errors.push(`${tag} FAQ no debe presentar protocolos terapéuticos como producto`);
    }
    if (/detección de crisis proactiva|proactive crisis detection|crisis detection/i.test(faqSurface)) {
      errors.push(`${tag} FAQ no debe vender detección de crisis`);
    }

    const landingText = landingFeatureText(locale);
    for (const pattern of V15_LANDING_MARKERS[locale as CopyLocale]) {
      if (!pattern.test(landingText)) {
        errors.push(`${tag} landing-final featureRows debe reflejar v1.5 (${pattern})`);
      }
    }

    const software = getSoftwareApplicationJsonLd(locale);
    const playHref = googlePlayHref(locale);
    const downloadUrls = Array.isArray(software.downloadUrl) ? software.downloadUrl : [];
    const installUrls = Array.isArray(software.installUrl) ? software.installUrl : [];
    if (!downloadUrls.includes(playHref) || !installUrls.includes(playHref)) {
      errors.push(
        `${tag} JSON-LD downloadUrl/installUrl debe usar la ficha de Google Play de ese locale`
      );
    }
    const significant = getWebSiteJsonLd(locale).significantLink;
    const significantLinks = Array.isArray(significant) ? significant : [];
    if (!significantLinks.includes(playHref)) {
      errors.push(`${tag} JSON-LD WebSite.significantLink debe usar la ficha de Google Play de ese locale`);
    }
    const featureList = Array.isArray(software.featureList)
      ? (software.featureList as string[]).join(' ')
      : '';
    for (const pattern of V15_JSON_LD_MARKERS[locale as CopyLocale]) {
      if (!pattern.test(featureList)) {
        errors.push(`${tag} JSON-LD featureList falta marcador v1.5 (${pattern})`);
      }
    }
    }

    const productDescriptions = [
      String(getSoftwareApplicationJsonLd(locale).description ?? ''),
      String(getOrganizationJsonLd(locale).description ?? ''),
      String(getWebSiteJsonLd(locale).description ?? ''),
    ].join('\n');
    if (
      /entre sesiones|between sessions|entre sessões|entre les rendez-vous|terapeuta humano|human therapist|atención clínica|clinical care|cuidado clínico|suivi clinique/i.test(
        productDescriptions
      )
    ) {
      errors.push(
        `${tag} JSON-LD de producto no debe volver a «entre sesiones», «terapeuta humano» ni «atención clínica»`
      );
    }

    const faqJsonLd = getFaqPageJsonLd(locale);
    const mainEntity = Array.isArray(faqJsonLd.mainEntity) ? faqJsonLd.mainEntity : [];
    const publishedFaqCount = getHomeV2Copy(locale).faq.items.length;
    if (mainEntity.length !== publishedFaqCount) {
      errors.push(
        `${tag} FAQ JSON-LD (${mainEntity.length}) no coincide con FAQ home publicada (${publishedFaqCount})`
      );
    }

    // Home-v2 (Sprint A–C): contratos de forma editorial
    const homeV2 = getHomeV2Copy(locale);
    const clinicalInHero =
      /reemplaza|replace|terapeuta humano|human therapist/i.test(homeV2.hero.support);
    if (clinicalInHero) {
      errors.push(`${tag} home-v2 hero.support no debe cargar el límite clínico (va en FAQ/coda)`);
    }
    if (!/crisis|crise/i.test(homeV2.explore.coda.disclaimer)) {
      errors.push(`${tag} home-v2 explore.coda.disclaimer debe mencionar crisis`);
    }
    const appExplore = homeV2.explore.links.find((link) => link.href === '/app');
    if (!appExplore || !/android/i.test(appExplore.description)) {
      errors.push(`${tag} home-v2 explore /app debe mencionar Android`);
    }
    if (homeV2.explore.links.length !== 6) {
      errors.push(
        `${tag} home-v2 explore debe tener 6 links (hub + grounding + mapa de ansiedad + cuestionarios + app + seguridad)`
      );
    }

    const homeV2Surface = JSON.stringify(homeV2);
    if (
      /sesión|sesiones|\bsession\b|sessão|sessões|terapeuta humano|human therapist|atención clínica|clinical care|atendimento clínico/i.test(
        homeV2Surface
      )
    ) {
      errors.push(
        `${tag} home-v2 no debe contener lenguaje de sesión / terapeuta humano / atención clínica`
      );
    }
    if (homeV2.moments.length !== 3) {
      errors.push(`${tag} home-v2 moments debe tener 3 ítems`);
    }
    if ('proofSignals' in homeV2.foundation) {
      errors.push(`${tag} home-v2 foundation no debe incluir proofSignals`);
    }
    for (const moment of homeV2.moments) {
      const media = moment.media as { distortion?: { eyebrow?: string }; evidence?: { eyebrow?: string }; privacy?: { eyebrow?: string } };
      const panel = media.distortion ?? media.evidence ?? media.privacy;
      if (panel && 'eyebrow' in panel) {
        errors.push(`${tag} home-v2 moment "${moment.id}" no debe incluir eyebrow de panel`);
      }
    }
    if (homeV2.pricing.cards.filter((card) => card.popular).length !== 1) {
      errors.push(`${tag} home-v2 pricing debe tener exactamente 1 plan popular`);
    }

    if (homeV2.pricing.cards.length !== 3) {
      errors.push(`${tag} home-v2 pricing debe tener 3 planes (1 mes, 3 meses, 1 año)`);
    }
    const [monthCard, threeCard, yearCard] = homeV2.pricing.cards;
    const monthUnit =
      locale === 'en' ? '/ mo' : locale === 'pt' ? '/ mês' : locale === 'fr' ? '/ mois' : '/ mes';
    const perMonthUnit =
      locale === 'en' ? '/ mo' : locale === 'pt' ? '/ mês' : locale === 'fr' ? '/ mois' : '/ mes';
    const threePerMonth = (PRICING_USD.threeMonths / 3).toFixed(2);
    const yearPerMonth = (PRICING_USD.year / 12).toFixed(2);

    if (!monthCard.price.includes(PRICING_USD.month.toFixed(2))) {
      errors.push(`${tag} home-v2 1 mes debe mostrar ${PRICING_USD.month.toFixed(2)}`);
    }
    if (monthCard.unit !== monthUnit) {
      errors.push(`${tag} home-v2 1 mes unit debe ser "${monthUnit}" (sin total duplicado)`);
    }
    if (monthCard.perMonth || monthCard.save) {
      errors.push(`${tag} home-v2 1 mes no debe duplicar total ni badge Ahorra`);
    }
    if (!threeCard.popular) {
      errors.push(`${tag} home-v2 3 meses debe ser el plan popular`);
    }
    if (!threeCard.price.includes(PRICING_USD.threeMonths.toFixed(2))) {
      errors.push(`${tag} home-v2 3 meses número grande debe ser el total ${PRICING_USD.threeMonths.toFixed(2)}`);
    }
    if (threeCard.save) {
      errors.push(`${tag} home-v2 3 meses no debe mostrar badge Ahorra (el plan destacado muestra el equivalente mensual)`);
    }
    if (!threeCard.perMonth?.includes(threePerMonth) || threePerMonth === PRICING_USD.month.toFixed(2)) {
      errors.push(
        `${tag} home-v2 3 meses /mes debe ser ${threePerMonth} (no redondear a ${PRICING_USD.month.toFixed(2)})`
      );
    }
    if (!threeCard.perMonth?.includes(perMonthUnit)) {
      errors.push(`${tag} home-v2 3 meses debe incluir ${perMonthUnit} bajo el total`);
    }
    if (!yearCard.price.includes(PRICING_USD.year.toFixed(2)) || !yearCard.perMonth?.includes(yearPerMonth)) {
      errors.push(`${tag} home-v2 1 año debe mostrar total y ${yearPerMonth}${perMonthUnit}`);
    }
    const yearSave = PRICING_SAVINGS_PERCENT.year;
    const expectedYearSave =
      locale === 'es'
        ? `Ahorra ${yearSave}%`
        : locale === 'en'
          ? `Save ${yearSave}%`
          : locale === 'fr'
            ? `Économise ${yearSave}%`
            : `Economize ${yearSave}%`;
    if (yearCard.save !== expectedYearSave) {
      errors.push(`${tag} home-v2 1 año debe mostrar "${expectedYearSave}" (calculado desde PRICING_USD)`);
    }

    const heroMessages = homeV2.hero.chat.messages;
    if (heroMessages.length !== 4) {
      errors.push(`${tag} home-v2 hero chat debe tener 4 burbujas (segundo intercambio = móvil)`);
    } else if (locale === 'es') {
      if (!/quedarme en blanco/i.test(heroMessages[2].text)) {
        errors.push(`${tag} home-v2 hero chat móvil (user) debe ser el segundo intercambio`);
      }
      if (!/esta noche solo abre la primera diapositiva/i.test(heroMessages[3].text)) {
        errors.push(`${tag} home-v2 hero chat móvil (Anto) debe ser el segundo intercambio`);
      }
    } else if (locale === 'pt') {
      if (!/ficar em branco/i.test(heroMessages[2].text)) {
        errors.push(`${tag} home-v2 hero chat (usuário) deve ser o segundo turno`);
      }
      if (!/primeiro slide/i.test(heroMessages[3].text)) {
        errors.push(`${tag} home-v2 hero chat (Anto) deve ser o segundo turno`);
      }
    } else if (locale === 'fr') {
      if (!/avoir un blanc/i.test(heroMessages[2].text)) {
        errors.push(`${tag} home-v2 hero chat (user) doit être le second échange`);
      }
      if (!/première diapo/i.test(heroMessages[3].text)) {
        errors.push(`${tag} home-v2 hero chat (anto) doit être le second échange`);
      }
    } else if (
      !/blanking out/i.test(heroMessages[2].text) ||
      !/tonight just open slide one/i.test(heroMessages[3].text)
    ) {
      errors.push(`${tag} home-v2 hero EN debe conservar el último par user+Anto del mock`);
    }

    if (locale === 'fr') {
      const surface = homeV2Surface;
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
            errors.push(`${tag} home-v2 no debe prometer «${word}» sin negación`);
            break;
          }
        }
      }
      if (homeV2.hero.brand !== 'anto' || homeV2.product.antoLabel !== 'anto') {
        errors.push(`${tag} home-v2 marca visible debe ser «anto» en minúscula`);
      }
      if (/\bAnto\b/.test(homeV2.hero.storeAria) || /\bAnto\b/.test(homeV2.nav.ctaAria)) {
        errors.push(`${tag} home-v2 aria/nav no debe usar «Anto» capitalizado`);
      }
      {
        const crisisSurface = [
          homeV2.explore.coda.disclaimer,
          homeV2.explore.coda.crisisLink?.label ?? '',
          homeV2.explore.coda.crisisLink?.href ?? '',
        ].join(' ');
        if (!/findahelpline\.com/i.test(crisisSurface)) {
          errors.push(`${tag} home-v2 crisis disclaimer debe enlazar findahelpline.com`);
        }
        if (
          !homeV2.explore.coda.crisisLink ||
          homeV2.explore.coda.crisisLink.href !== 'https://findahelpline.com' ||
          homeV2.explore.coda.crisisLink.label !== 'findahelpline.com'
        ) {
          errors.push(`${tag} home-v2 crisisLink debe apuntar a https://findahelpline.com`);
        }
      }
      // Etiquetas de semana con inicial mayúscula (misma caja tipográfica que es/en/pt)
      const evidence = homeV2.moments.find((m) => m.id === 'evidence');
      const bars =
        evidence && evidence.media.kind === 'evidence' ? evidence.media.evidence.bars : [];
      const expectedWeekLabels = ['Lourde', 'Encore lourde', 'Un peu plus légère', 'Plus calme'];
      const actualLabels = bars.map((bar) => bar.label);
      if (actualLabels.join('|') !== expectedWeekLabels.join('|')) {
        errors.push(
          `${tag} etiquetas de semana fr deben ser ${expectedWeekLabels.join(', ')} (tiene ${actualLabels.join(', ')})`
        );
      }
    }
  }

  const esCards = getHomeSectionsCopy('es').features.cards.length;
  const enCards = getHomeSectionsCopy('en').features.cards.length;
  if (esCards !== enCards) {
    errors.push(`[es/en] features.cards desalineados (${esCards} vs ${enCards})`);
  }

  const esFaqCount = collectFaqIds('es').length;
  const enFaqCount = collectFaqIds('en').length;
  if (esFaqCount !== enFaqCount) {
    errors.push(`[es/en] FAQ total desalineado (${esFaqCount} vs ${enFaqCount})`);
  }

  return errors;
}

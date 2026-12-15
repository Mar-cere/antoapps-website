import type { Locale } from '@/lib/i18n/config';
import { getBienvenidaCopy } from '@/lib/i18n/copy/bienvenida';
import { BIENVENIDA_VARIANTS } from '@/lib/bienvenida/parse-variant';

const LOCALES: readonly Locale[] = ['es', 'en', 'pt', 'fr'];
const VARIANTS = BIENVENIDA_VARIANTS;

const PLACEHOLDER_AUTHORS = /usuario de app store|app store user/i;

export function assertBienvenidaCopyInvariants(): string[] {
  const errors: string[] = [];

  for (const locale of LOCALES) {
    const copy = getBienvenidaCopy(locale);
    const tag = `[${locale}]`;

    for (const variant of VARIANTS) {
      if (!copy.hero.subheadline[variant]?.trim()) {
        errors.push(`${tag} hero.subheadline.${variant} vacío`);
      }
      if (!copy.hero.titleLine2[variant]?.trim()) {
        errors.push(`${tag} hero.titleLine2.${variant} vacío`);
      }
      if (!copy.trial.heroCta[variant]?.trim()) {
        errors.push(`${tag} trial.heroCta.${variant} vacío`);
      }
      if (!copy.trial.stickyCta[variant]?.trim()) {
        errors.push(`${tag} trial.stickyCta.${variant} vacío`);
      }
    }

    if (copy.reviews.items.length < 2) {
      errors.push(`${tag} reviews: se requieren al menos 2 fragmentos`);
    }

    for (const review of copy.reviews.items) {
      if (!review.quote.trim() || !review.author.trim()) {
        errors.push(`${tag} review incompleta`);
      }
      if (PLACEHOLDER_AUTHORS.test(review.author)) {
        errors.push(`${tag} review.author genérico: "${review.author}"`);
      }
    }

    if (copy.clinicalPillars.items.length !== 3) {
      errors.push(`${tag} clinicalPillars: se requieren 3 ítems`);
    }
    const pillarsText = copy.clinicalPillars.items.map((item) => `${item.title} ${item.description}`).join('\n');
    if (/detecta crisis|crisis detection|alertas proactivas|proactive alerts/i.test(pillarsText)) {
      errors.push(`${tag} clinicalPillars no debe vender detección de crisis`);
    }

    if (copy.conversationDemo.messages.length < 3) {
      errors.push(`${tag} conversationDemo: se requieren al menos 3 mensajes`);
    }

    if (copy.audience.items.length !== 3) {
      errors.push(`${tag} audience: se requieren 3 escenarios`);
    }

    if (!copy.androidCta.trim() || !copy.androidLink.trim() || !copy.androidStoreAria.trim()) {
      errors.push(`${tag} copy de Google Play incompleto`);
    }
    if (!copy.v2.ctaPlayLabel.trim() || !copy.v2.ctaPlayBadge.trim()) {
      errors.push(`${tag} v2 Google Play CTA incompleto`);
    }

    if (!copy.androidDevice.leadLine.trim()) {
      errors.push(`${tag} androidDevice.leadLine vacío`);
    }

    if (locale === 'es') {
      if (!/ansiedad/i.test(copy.meta.description)) {
        errors.push(`${tag} meta.description debería mencionar ansiedad`);
      }
      if (!copy.meta.ogHeadline.trim()) {
        errors.push(`${tag} meta.ogHeadline vacío`);
      }
    }

    if (locale === 'en') {
      if (!/anxiety/i.test(copy.meta.description)) {
        errors.push(`${tag} meta.description should mention anxiety`);
      }
      if (!copy.meta.ogHeadline.trim()) {
        errors.push(`${tag} meta.ogHeadline empty`);
      }
    }

    if (locale === 'pt') {
      if (!/ansiedade/i.test(copy.meta.description)) {
        errors.push(`${tag} meta.description deve mencionar ansiedade`);
      }
      if (!copy.meta.ogHeadline.trim()) {
        errors.push(`${tag} meta.ogHeadline vazio`);
      }
    }

    if (locale === 'fr') {
      if (!/anxiété/i.test(copy.meta.description)) {
        errors.push(`${tag} meta.description doit mentionner anxiété`);
      }
      if (!copy.meta.ogHeadline.trim()) {
        errors.push(`${tag} meta.ogHeadline vide`);
      }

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
            errors.push(`${tag} bienvenida no debe prometer «${word}» sin negación`);
            break;
          }
        }
      }
    }

    const v2 = copy.v2;
    if (!v2.eyebrow.trim() || !v2.heroTitlePrefix.trim() || !v2.heroTitleHighlight.trim()) {
      errors.push(`${tag} v2 hero copy incompleto`);
    }
    if (!v2.heroSub.trim() || !v2.ctaMicro.trim() || !v2.ctaPlayText.trim()) {
      errors.push(`${tag} v2 CTA copy incompleto`);
    }
    if (v2.features.length !== 4) {
      errors.push(`${tag} v2.features debe tener 4 ítems`);
    }
    if (v2.trustItems.length !== 2) {
      errors.push(`${tag} v2.trustItems debe tener 2 ítems`);
    }
    if (!v2.ctaMicroClose.trim()) {
      errors.push(`${tag} v2.ctaMicroClose vacío`);
    }
    if (!v2.chat.ariaLabel.trim()) {
      errors.push(`${tag} v2.chat.ariaLabel vacío`);
    }
    if (v2.chat.messages.length !== 3) {
      errors.push(`${tag} v2.chat.messages: la viñeta ads debe tener exactamente 3 mensajes`);
    }
    if (v2.chat.messages[0]?.role !== 'user' || v2.chat.messages[2]?.role !== 'anto') {
      errors.push(`${tag} v2.chat.messages: debe abrir con usuario y cerrar con paso de Anto`);
    }
    for (const message of v2.chat.messages) {
      if (!message.text.trim() || (message.role !== 'user' && message.role !== 'anto')) {
        errors.push(`${tag} v2.chat.messages incompleto`);
      }
    }
    if (!v2.dashboard.mock.title.trim() || !v2.dashboard.mock.quote.trim()) {
      errors.push(`${tag} v2.dashboard.mock incompleto`);
    }
    if (!v2.dashboard.mock.reframe.trim() || !v2.dashboard.mock.step.trim()) {
      errors.push(`${tag} v2.dashboard.mock incompleto`);
    }
    if (!v2.dashboard.mock.footnote.trim()) {
      errors.push(`${tag} v2.dashboard.mock.footnote vacío`);
    }
    if (/detectamos|6\/10/i.test(`${v2.dashboard.headline} ${v2.dashboard.subtitle} ${Object.values(v2.dashboard.mock).join(' ')}`)) {
      errors.push(`${tag} demo bienvenida no debe incluir Detectamos ni 6/10`);
    }
    if (!v2.photoAlt.trim()) {
      errors.push(`${tag} v2.photoAlt vacío`);
    }
    if (!v2.limitsHeading.trim()) {
      errors.push(`${tag} v2.limitsHeading vacío`);
    }
    if (v2.limits.length !== 3) {
      errors.push(`${tag} v2.limits debe tener 3 ítems`);
    }
    for (const limit of v2.limits) {
      if (!limit.title.trim() || !limit.body.trim()) {
        errors.push(`${tag} v2.limits incompleto`);
      }
    }
    for (const image of copy.screenshots.images) {
      if (!image.src.trim() || !image.alt.trim()) {
        errors.push(`${tag} screenshots.images incompleto`);
      }
    }
  }

  return errors;
}

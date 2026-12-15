import type { Locale } from '@/lib/i18n/config';
import { type CopyLocale, localePath } from '@/lib/i18n/config';
import {
  getAllPsychoeducationGuides,
  getPsychoeducationGuide,
  PSYCHOEDUCATION_SLUGS,
} from '@/lib/i18n/copy/pages/psychoeducation';

/** Locales con copy propio de guías (fr ya no cae a en). */
const LOCALES: readonly (CopyLocale | 'fr')[] = ['es', 'en', 'pt', 'fr'];

const MIN_SECTIONS = 3;
const MIN_PARAGRAPH_CHARS = 40;
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 155;

/**
 * Números de emergencia de un solo país / patrones telefónicos a rechazar.
 * Evita falsos positivos con rangos de escalas (p. ej. 15–19, 0–17).
 */
const EMERGENCY_NUMBER_RE =
  /\b(?:911|112|988|999|3114|0800[\s.-]?\d{2,}|(?:1-?800|900)[\s.-]?\d{3}[\s.-]?\d{3,4})\b|(?:appeler|compose[rz]?|numéro)\s+(?:le\s+)?(?:15|17|18|112|911)\b|\b(?:samu|pompiers)\b/i;

/** Cuerpo editorial FR (sin cadenas APA) para chequear claims clínicos. */
function collectGuideEditorialText(guide: {
  meta: { title: string; description: string; openGraphTitle: string; openGraphDescription: string; keywords?: string };
  hero: { title: string; subtitle: string };
  pullQuote?: string;
  disclaimer: string;
  ctaBridge?: string;
  sections: readonly {
    heading: string;
    paragraphs?: readonly string[];
    bullets?: readonly string[];
    closing?: string;
    bands?: readonly { label: string; note?: string; items: readonly { range: string; label: string }[] }[];
  }[];
  productMoment?: {
    title: string;
    body: string;
    suggestions: readonly string[];
    chat: { messages: readonly { text: string }[] };
  };
  furtherReading?: { title: string; support: string; links: readonly { label: string; description: string }[] };
  howTo?: { name: string; description: string; steps: readonly string[] };
}): string {
  const parts: string[] = [
    guide.meta.title,
    guide.meta.description,
    guide.meta.openGraphTitle,
    guide.meta.openGraphDescription,
    guide.meta.keywords ?? '',
    guide.hero.title,
    guide.hero.subtitle,
    guide.pullQuote ?? '',
    guide.disclaimer,
    guide.ctaBridge ?? '',
  ];
  for (const section of guide.sections) {
    parts.push(section.heading, ...(section.paragraphs ?? []), ...(section.bullets ?? []), section.closing ?? '');
    for (const band of section.bands ?? []) {
      parts.push(band.label, band.note ?? '', ...band.items.map((item) => `${item.range} ${item.label}`));
    }
  }
  if (guide.productMoment) {
    parts.push(
      guide.productMoment.title,
      guide.productMoment.body,
      ...guide.productMoment.suggestions,
      ...guide.productMoment.chat.messages.map((m) => m.text)
    );
  }
  if (guide.furtherReading) {
    parts.push(
      guide.furtherReading.title,
      guide.furtherReading.support,
      ...guide.furtherReading.links.flatMap((l) => [l.label, l.description])
    );
  }
  if (guide.howTo) {
    parts.push(guide.howTo.name, guide.howTo.description, ...guide.howTo.steps);
  }
  return parts.join('\n');
}

/**
 * thérapie / traitement / diagnostic: exigir negación explícita;
 * bloquear claims afirmativos de producto; sin números de un solo país.
 */
function assertFrenchClinicalNegation(tag: string, slug: string, text: string): string[] {
  const errors: string[] = [];

  const hasNegation =
    /n[e'’]\s*établit\s+pas\s+de\s+diagnostic|pas\s+un\s+diagnostic|ne\s+remplace\s+pas|ne\s+constitue\s+pas|pas\s+un\s+traitement|matériel\s+éducatif|psychoéducation/i.test(
      text
    );
  if (!hasNegation) {
    errors.push(
      `${tag} guía "${slug}": falta negación clínica (diagnostic/traitement/thérapie / ne remplace pas)`
    );
  }

  if (
    /\banto\b[\s\S]{0,80}\b(diagnostique|établit\s+un\s+diagnostic|propose\s+un\s+traitement|est\s+une\s+thérapie)\b/i.test(
      text
    )
  ) {
    errors.push(`${tag} guía "${slug}": claim afirmativo de anto como terapia/tratamiento/diagnóstico`);
  }

  if (
    /\b(ce guide|cette page|ces guides)\b[\s\S]{0,40}\b(est|sont)\b[\s\S]{0,24}\b(un\s+diagnostic|un\s+traitement|une\s+thérapie)\b/i.test(
      text
    )
  ) {
    errors.push(`${tag} guía "${slug}": presenta la guía como diagnostic/traitement/thérapie`);
  }

  // «remplace X» sin «ne … pas» inmediatamente antes
  const remplaceMatches = text.matchAll(
    /(.{0,12})remplace\s+(la\s+|une\s+|le\s+|un\s+)?(thérapie|traitement|suivi\s+professionnel)/gi
  );
  for (const match of remplaceMatches) {
    const prefix = match[1] ?? '';
    if (!/ne\s+$/i.test(prefix) && !/pas\s*$/i.test(prefix)) {
      // tolerar «ne remplace pas» (el match puede caer en «remplace pas la…» no aplica)
      if (!/ne\s+remplace\s+pas/i.test(`${prefix}remplace`)) {
        errors.push(
          `${tag} guía "${slug}": «remplace …» sin negación cerca de thérapie/traitement/suivi`
        );
        break;
      }
    }
  }

  if (EMERGENCY_NUMBER_RE.test(text)) {
    errors.push(`${tag} guía "${slug}": contiene número de emergencia de un solo país; usar findahelpline.com`);
  }

  return errors;
}

function charCount(value: string): number {
  return [...value].length;
}

export function assertPsychoeducationInvariants(): string[] {
  const errors: string[] = [];

  if (PSYCHOEDUCATION_SLUGS.length !== 20) {
    errors.push(
      `Se requieren exactamente 20 guías de psicoeducación (hay ${PSYCHOEDUCATION_SLUGS.length})`
    );
  }

  const slugSet = new Set(PSYCHOEDUCATION_SLUGS);
  if (slugSet.size !== PSYCHOEDUCATION_SLUGS.length) {
    errors.push('PSYCHOEDUCATION_SLUGS contiene slugs duplicados');
  }

  for (const locale of LOCALES) {
    const tag = `[${locale}]`;
    const guides = getAllPsychoeducationGuides(locale as Locale);

    if (guides.length !== PSYCHOEDUCATION_SLUGS.length) {
      errors.push(`${tag} cantidad de guías (${guides.length}) no coincide con slugs`);
    }

    for (const guide of guides) {
      if (!guide.meta.title.trim() || !guide.meta.description.trim()) {
        errors.push(`${tag} guía "${guide.slug}" sin metadata completa`);
      }
      const titleLen = charCount(guide.meta.title);
      const descriptionLen = charCount(guide.meta.description);
      if (titleLen > TITLE_MAX) {
        errors.push(
          `${tag} guía "${guide.slug}" meta.title supera ${TITLE_MAX} caracteres (${titleLen})`
        );
      }
      if (descriptionLen > DESCRIPTION_MAX) {
        errors.push(
          `${tag} guía "${guide.slug}" meta.description supera ${DESCRIPTION_MAX} caracteres (${descriptionLen})`
        );
      }
      const disclaimer = guide.disclaimer.toLowerCase();
      const hasClinicalDisclaimer =
        locale === 'es'
          ? /no sustituye|no reemplaza|no es consejo|material educativo|psicoeducación|guía de psicoeducación/.test(
              disclaimer
            )
          : locale === 'pt'
            ? /não substitui|não substitui|material educativo|psicoeducação|guia de psicoeducação/.test(
                disclaimer
              )
            : locale === 'fr'
              ? /ne remplace pas|n[e'’]établit pas|matériel éducatif|psychoéducation|pas un diagnostic|ne constitue pas/.test(
                  disclaimer
                )
              : /does not|do not|not a substitute|not medical|educational|psychoeducation/.test(
                  disclaimer
                );
      if (!hasClinicalDisclaimer) {
        errors.push(`${tag} guía "${guide.slug}" debe incluir disclaimer clínico`);
      }
      if (guide.sections.length < MIN_SECTIONS) {
        errors.push(`${tag} guía "${guide.slug}" debe tener al menos ${MIN_SECTIONS} secciones`);
      }
      for (const section of guide.sections) {
        if (!section.heading.trim()) {
          errors.push(`${tag} guía "${guide.slug}" tiene sección sin título`);
        }
        const paragraphs = section.paragraphs ?? [];
        const hasContent =
          paragraphs.some((p) => p.trim().length >= MIN_PARAGRAPH_CHARS) ||
          (section.bullets && section.bullets.length > 0) ||
          (section.bands && section.bands.length > 0);
        if (!hasContent) {
          errors.push(`${tag} guía "${guide.slug}" sección "${section.heading}" sin contenido suficiente`);
        }
      }
      if (!guide.cta.path.startsWith('/')) {
        errors.push(`${tag} guía "${guide.slug}" cta.path inválido`);
      }
      for (const related of guide.relatedSlugs) {
        if (!slugSet.has(related)) {
          errors.push(`${tag} guía "${guide.slug}" relatedSlug inválido: ${related}`);
        }
      }

      if (locale === 'fr') {
        errors.push(...assertFrenchClinicalNegation(tag, guide.slug, collectGuideEditorialText(guide)));
      }
    }
  }

  for (const slug of PSYCHOEDUCATION_SLUGS) {
    const es = getPsychoeducationGuide('es', slug);
    const en = getPsychoeducationGuide('en', slug);
    const fr = getPsychoeducationGuide('fr', slug);
    if (!es || !en) {
      errors.push(`Falta guía ES/EN para slug "${slug}"`);
    }
    if (!fr) {
      errors.push(`Falta guía FR para slug "${slug}"`);
    }
    if (es && en && es.slug !== en.slug) {
      errors.push(`Slug desalineado ES/EN para "${slug}"`);
    }
    if (es && fr && es.slug !== fr.slug) {
      errors.push(`Slug desalineado ES/FR para "${slug}"`);
    }
    for (const locale of LOCALES) {
      const path = localePath(locale as Locale, `/recursos/${slug}`);
      if (!path.includes(slug)) {
        errors.push(`[${locale}] path de guía inválido para "${slug}": ${path}`);
      }
    }
  }

  return errors;
}

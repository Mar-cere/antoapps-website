import { resolveCopyLocale, withFrenchUrlFallback, type Locale } from '@/lib/i18n/config';
import { getEditorialImagePath } from '@/lib/assets/editorial-images';

const EDITORIAL_WIDTH = 1536;
const EDITORIAL_HEIGHT = 1024;

export type AboutPageCopy = {
  meta: {
    title: string;
    description: string;
  };
  h1: string;
  lede: string;
  paragraphs: readonly [string, string, string];
  figure: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
  microcopy: string;
  storeBadge: string;
  disclaimer: string;
  crisisLinkLabel: string;
  crisisLinkHref: string;
  crisisExternalHint: string;
};

const CRISIS_LINES_HREF = 'https://findahelpline.com/';

function buildAboutPageCopy(locale: Locale): AboutPageCopy {
  if (locale === 'en') {
    const lede = 'A companion for when everything costs a little more.';
    return {
      meta: {
        title: 'About Anto | What it is and is not',
        description: `${lede} It does not diagnose or replace therapy. Made in Chile.`,
      },
      h1: 'About Anto',
      lede,
      figure: {
        src: getEditorialImagePath('evening'),
        alt: 'Quiet evening light through a window, empty room at dusk',
        caption: 'Made in Chile, by one person.',
        width: EDITORIAL_WIDTH,
        height: EDITORIAL_HEIGHT,
      },
      paragraphs: [
        'Anto is an AI emotional companion. For the quiet hours, between the day and bed, or between sessions. You write what you feel. You leave with some clarity and a small next step.',
        'It does not diagnose or replace therapy. A human therapist or professional remains the stronger recommendation.',
        'Made in Chile, by one person. No ads with your story. The conversations stay yours.',
      ],
      microcopy: 'iPhone and Android · 1 day free · No card · Cancel anytime',
      storeBadge: '1 day free',
      disclaimer:
        'Anto does not diagnose or replace a therapist. If you are in crisis, seek emergency help in your country.',
      crisisLinkLabel: 'Emergency lines by country',
      crisisLinkHref: CRISIS_LINES_HREF,
      crisisExternalHint: 'Opens in a new tab',
    };
  }

  if (locale === 'pt') {
    const lede = 'Um acompanhamento para quando tudo custa um pouco mais.';
    return {
      meta: {
        title: 'Sobre a Anto | O que é e o que não é',
        description: `${lede} Não diagnostica e não substitui terapia. Feito no Chile.`,
      },
      h1: 'Sobre a Anto',
      lede,
      figure: {
        src: getEditorialImagePath('evening'),
        alt: 'Luz da tarde numa sala quieta, janela ao anoitecer',
        caption: 'Feito no Chile, por uma pessoa.',
        width: EDITORIAL_WIDTH,
        height: EDITORIAL_HEIGHT,
      },
      paragraphs: [
        'A Anto é um aplicativo de acompanhamento emocional contínuo com IA. Para as horas quietas, entre o dia e a cama, ou entre sessões. Você escreve o que sente. Sai com clareza e um passo concreto.',
        'Não diagnostica e não substitui terapia. Um terapeuta ou profissional humano continua sendo o mais recomendável.',
        'Feito no Chile, por uma pessoa. Sem anúncios com a sua história. As conversas são suas.',
      ],
      microcopy: 'iPhone e Android · 1 dia grátis · Sem cartão · Cancele quando quiser',
      storeBadge: '1 dia grátis',
      disclaimer:
        'A Anto não diagnostica nem substitui um terapeuta. Se você estiver em crise, procure ajuda de emergência no seu país.',
      crisisLinkLabel: 'Linhas de emergência por país',
      crisisLinkHref: CRISIS_LINES_HREF,
      crisisExternalHint: 'Abre numa nova aba',
    };
  }

  if (locale === 'fr') {
    const lede = 'Un accompagnement pour quand tout coûte un peu plus.';
    return {
      meta: {
        title: 'À propos d’anto | Ce que c’est et ce que ce n’est pas',
        description: `${lede} N’établit pas de diagnostic et ne remplace pas un suivi professionnel. Fait au Chili.`,
      },
      h1: 'À propos d’anto',
      lede,
      figure: {
        src: getEditorialImagePath('evening'),
        alt: 'Lumière du soir dans une pièce calme, fenêtre au crépuscule',
        caption: 'Fait au Chili, par une personne.',
        width: EDITORIAL_WIDTH,
        height: EDITORIAL_HEIGHT,
      },
      paragraphs: [
        'anto est une app d’accompagnement émotionnel avec IA. Pour les heures calmes, entre la journée et le lit, ou entre les rendez-vous. Tu écris ce que tu ressens. Tu repars avec plus de clarté et un petit pas concret.',
        'Il n’établit pas de diagnostic et ne remplace pas un suivi professionnel. Un thérapeute ou un professionnel humain reste ce qu’il y a de plus recommandé.',
        'Fait au Chili, par une personne. Pas de pubs avec ton histoire. Les conversations restent les tiennes.',
      ],
      microcopy: 'iPhone et Android · 1 jour gratuit · Sans carte · Annule quand tu veux',
      storeBadge: '1 jour gratuit',
      disclaimer:
        'anto n’établit pas de diagnostic et ne remplace pas un suivi professionnel. Si tu es en crise, cherche de l’aide d’urgence dans ton pays.',
      crisisLinkLabel: 'Lignes d’urgence par pays',
      crisisLinkHref: CRISIS_LINES_HREF,
      crisisExternalHint: 'S’ouvre dans un nouvel onglet',
    };
  }

  const lede = 'Un acompañante para cuando todo cuesta un poco más.';
  return {
    meta: {
      title: 'Sobre Anto | Qué es y qué no es',
      description: `${lede} No diagnostica ni reemplaza terapia. Hecho en Chile.`,
    },
    h1: 'Sobre Anto',
    lede,
    figure: {
      src: getEditorialImagePath('evening'),
      alt: 'Luz de tarde en una habitación quieta, ventana al anochecer',
      caption: 'Hecho en Chile, por una persona.',
      width: EDITORIAL_WIDTH,
      height: EDITORIAL_HEIGHT,
    },
    paragraphs: [
      'Anto es una app de acompañamiento emocional con IA. Para las horas quietas, entre el día y la cama, o entre sesiones. Escribes lo que sientes. Sales con claridad y un paso concreto.',
      'No diagnostica ni reemplaza terapia. Un terapeuta o profesional humano sigue siendo lo más recomendable.',
      'Hecho en Chile, por una persona. Sin anuncios con tu historia. Las conversaciones son tuyas.',
    ],
    microcopy: 'iPhone y Android · 1 día gratis · Sin tarjeta · Cancela cuando quieras',
    storeBadge: '1 día gratis',
    disclaimer:
      'Anto no diagnostica ni sustituye a un terapeuta. Si estás en crisis, busca ayuda de emergencia en tu país.',
    crisisLinkLabel: 'Líneas de emergencia por país',
    crisisLinkHref: CRISIS_LINES_HREF,
    crisisExternalHint: 'Abre en una pestaña nueva',
  };
}

export function getAboutPageCopy(locale: Locale): AboutPageCopy {
  if (locale === 'fr') return buildAboutPageCopy('fr');
  const requestedLocale = locale;
  locale = resolveCopyLocale(locale);
  return withFrenchUrlFallback(requestedLocale, buildAboutPageCopy(locale));
}

import type { Metadata } from 'next';
import { localePath, type Locale, type CopyLocale, resolveCopyLocale, withFrenchUrlFallback } from '@/lib/i18n/config';
import { buildLocalizedPageMetadata } from '@/lib/i18n/metadata';

const CANONICAL_PATH = '/nexus';

export type NexusNavItem = {
  href: string;
  label: string;
};

export type NexusEventCopy = {
  id: 'memory' | 'pattern' | 'strategy';
  title: string;
  subtitle: string;
};

export type NexusTabId = 'without-thread' | 'with-memory';

export type NexusActiveBeat = 'hero' | 'product-proof' | 'after';

export type NexusTabCopy = {
  id: NexusTabId;
  label: string;
  description: string;
};

export type NexusProductProofCopy = {
  kicker: string;
  title: string;
  dek: string;
  tabs: readonly NexusTabCopy[];
  userMessage: string;
  replies: readonly [string, string];
};

export type NexusTrustItem = {
  id: 'privacy' | 'science' | 'limits';
  title: string;
  body: string;
  href: string;
  linkLabel: string;
  crisisLinkLabel?: string;
  crisisLinkHref?: string;
  crisisExternalHint?: string;
};

export type NexusPageCopy = {
  skip: string;
  meta: {
    title: string;
    description: string;
    keywords: string;
    openGraphTitle: string;
    openGraphDescription: string;
    canonicalPath: string;
    ogAlt: string;
  };
  nav: {
    aria: string;
    logoAria: string;
    wordmark: string;
    menuLabel: string;
    menuClose: string;
    items: readonly NexusNavItem[];
    cta: string;
    ctaHref: string;
  };
  hero: {
    title: string;
    dek: string;
    storeApp: string;
    storeGoogle: string;
    tryOutline: string;
    tryHref: string;
    micro: string;
    demoLink: string;
    demoHref: string;
  };
  productProof: NexusProductProofCopy;
  invite: {
    title: string;
    storeApp: string;
    storeGoogle: string;
    tryOutline: string;
    tryHref: string;
    micro: string;
    limit: string;
  };
  trust: {
    aria: string;
    imageAlt: string;
    items: readonly NexusTrustItem[];
  };
  organismAria: string;
};

const copyByLocale: Record<CopyLocale, NexusPageCopy> = {
  es: {
    skip: 'Saltar al contenido',
    meta: {
      title: 'Dentro de Anto | Anto',
      description:
        'Cada conversación forma la inteligencia que te comprende. Historial, recurrencia y un paso concreto. Complementa; no sustituye atención profesional.',
      keywords:
        'anto, inteligencia adaptativa, acompañamiento emocional, contexto personal, aprendizaje continuo',
      openGraphTitle: 'Dentro de Anto | Anto',
      openGraphDescription:
        'Cada conversación forma la inteligencia que te comprende. Historial, recurrencia y un paso concreto.',
      canonicalPath: CANONICAL_PATH,
      ogAlt: 'Dentro de Anto. Cada conversación forma la inteligencia que te comprende.',
    },
    nav: {
      aria: 'Navegación de anto',
      logoAria: 'Anto, ir al inicio',
      wordmark: 'anto',
      menuLabel: 'Abrir menú',
      menuClose: 'Cerrar menú',
      items: [
        { href: localePath('es', '/app'), label: 'Cómo funciona' },
        { href: localePath('es', '/investigacion'), label: 'Ciencia' },
        { href: localePath('es', '/seguridad'), label: 'Seguridad' },
        { href: localePath('es', '/desarrollo'), label: 'Evolución' },
        { href: localePath('es', '/sobre-nosotros'), label: 'Sobre Anto' },
      ],
      cta: 'Probar Anto',
      ctaHref: localePath('es', '/bienvenida'),
    },
    hero: {
      title: 'No empiezas de cero cada noche.',
      dek: 'Lo que ya contaste entra en esta respuesta. No parte de un mensaje aislado.',
      storeApp: 'Descargar en App Store',
      storeGoogle: 'Disponible en Google Play',
      tryOutline: 'Probar Anto',
      tryHref: localePath('es', '/bienvenida'),
      micro: '1 día gratis · Sin tarjeta · Cancela cuando quieras',
      demoLink: 'O mira cómo empieza',
      demoHref: '#mismo-mensaje',
    },
    productProof: {
      kicker: 'En el teléfono',
      title: 'El mismo mensaje. Dos noches distintas.',
      dek: 'Anto no inventa quién eres. Usa lo que ya abriste.',
      tabs: [
        {
          id: 'without-thread',
          label: 'Sin hilo',
          description: 'Como si fuera la primera vez.',
        },
        {
          id: 'with-memory',
          label: 'Con memoria',
          description: 'Con lo de anoche todavía vivo.',
        },
      ],
      userMessage: 'No puedo dormir. Presentación el viernes y la cabeza no para.',
      replies: [
        'Suena agotador. ¿Qué pesa más ahora?',
        'Anoche también te costó dormir por la presentación. Esta noche solo abre la primera diapositiva. Dos minutos.',
      ],
    },
    invite: {
      title: 'Cuando quieras, empieza.',
      storeApp: 'Descargar en App Store',
      storeGoogle: 'Disponible en Google Play',
      tryOutline: 'Probar Anto',
      tryHref: localePath('es', '/bienvenida'),
      micro: '1 día gratis · Cancela cuando quieras',
      limit: 'Anto no te dice si tienes una condición de salud ni reemplaza la ayuda de un profesional.',
    },
    trust: {
      aria: 'Privacidad, ciencia y límites',
      imageAlt:
        'Escritorio de noche junto a una ventana con lluvia, una libreta abierta y una lámpara encendida.',
      items: [
        {
          id: 'privacy',
          title: 'Privacidad',
          body: 'Las conversaciones viajan cifradas entre tu teléfono y nuestros servidores. Solo tú accedes a tu cuenta.',
          href: localePath('es', '/seguridad'),
          linkLabel: 'Seguridad',
        },
        {
          id: 'science',
          title: 'Ciencia',
          body: 'Anto se informa en literatura clínica y nombra sus límites. No afirma ensayos propios.',
          href: localePath('es', '/investigacion'),
          linkLabel: 'Investigación',
        },
        {
          id: 'limits',
          title: 'Límites',
          body: 'No te dice si tienes una condición de salud ni reemplaza a un profesional. Si estás en crisis, busca ayuda de emergencia en tu país.',
          href: localePath('es', '/seguridad'),
          linkLabel: 'Límites clínicos',
        },
      ],
    },
    organismAria: 'Visualización decorativa de un campo de inteligencia en movimiento.',
  },
  en: {
    skip: 'Skip to content',
    meta: {
      title: 'Inside Anto | Anto',
      description:
        'Every conversation shapes the intelligence that understands you. History, recurrence and a concrete step. Complements; does not replace professional care.',
      keywords:
        'anto, adaptive intelligence, emotional companion, personal context, continuous learning',
      openGraphTitle: 'Inside Anto | Anto',
      openGraphDescription:
        'Every conversation shapes the intelligence that understands you. History, recurrence and a concrete step.',
      canonicalPath: CANONICAL_PATH,
      ogAlt: 'Inside Anto. Every conversation shapes the intelligence that understands you.',
    },
    nav: {
      aria: 'anto navigation',
      logoAria: 'Anto, go to home',
      wordmark: 'anto',
      menuLabel: 'Open menu',
      menuClose: 'Close menu',
      items: [
        { href: localePath('en', '/app'), label: 'How it works' },
        { href: localePath('en', '/investigacion'), label: 'Science' },
        { href: localePath('en', '/seguridad'), label: 'Safety' },
        { href: localePath('en', '/desarrollo'), label: 'Roadmap' },
        { href: localePath('en', '/sobre-nosotros'), label: 'About Anto' },
      ],
      cta: 'Try Anto',
      ctaHref: localePath('en', '/bienvenida'),
    },
    hero: {
      title: "You don't start from scratch every night.",
      dek: 'What you already shared enters this reply. It does not start from an isolated message.',
      storeApp: 'Download on the App Store',
      storeGoogle: 'Get it on Google Play',
      tryOutline: 'Try Anto',
      tryHref: localePath('en', '/bienvenida'),
      micro: '1 day free · No card · Cancel anytime',
      demoLink: 'Or see how it starts',
      demoHref: '#same-message',
    },
    productProof: {
      kicker: 'On the phone',
      title: 'Same message. Two different nights.',
      dek: "Anto doesn't invent who you are. It uses what you already opened.",
      tabs: [
        {
          id: 'without-thread',
          label: 'No thread',
          description: 'As if it were the first time.',
        },
        {
          id: 'with-memory',
          label: 'With memory',
          description: 'With last night still alive.',
        },
      ],
      userMessage: "Can't sleep. Presentation Friday and my head won't shut up.",
      replies: [
        'That sounds exhausting. What weighs most right now?',
        'Last night sleep was hard because of the presentation too. Tonight just open slide one. Two minutes.',
      ],
    },
    invite: {
      title: 'Start when you are ready.',
      storeApp: 'Download on the App Store',
      storeGoogle: 'Get it on Google Play',
      tryOutline: 'Try Anto',
      tryHref: localePath('en', '/bienvenida'),
      micro: '1 day free · Cancel anytime',
      limit: 'Anto does not tell you if you have a health condition, and it does not replace help from a professional.',
    },
    trust: {
      aria: 'Privacy, science and limits',
      imageAlt:
        'A desk at night by a rainy window, an open notebook and a lamp still on.',
      items: [
        {
          id: 'privacy',
          title: 'Privacy',
          body: 'Conversations travel encrypted between your phone and our servers. Only you can access your account.',
          href: localePath('en', '/seguridad'),
          linkLabel: 'Safety',
        },
        {
          id: 'science',
          title: 'Science',
          body: 'Anto is informed by clinical literature and names its limits. It does not claim trials of its own.',
          href: localePath('en', '/investigacion'),
          linkLabel: 'Research',
        },
        {
          id: 'limits',
          title: 'Limits',
          body: 'It does not tell you if you have a health condition, and it does not replace a professional. If you are in crisis, seek emergency help in your country.',
          href: localePath('en', '/seguridad'),
          linkLabel: 'Clinical limits',
        },
      ],
    },
    organismAria: 'Decorative visualization of a living intelligence field in motion.',
  },
  pt: {
    skip: 'Pular para o conteúdo',
    meta: {
      title: 'Por dentro da Anto | Anto',
      description:
        'Cada conversa forma a inteligência que entende você. Histórico, recorrência e um passo concreto. Complementa; não substitui atendimento profissional.',
      keywords:
        'anto, inteligência adaptativa, acompanhamento emocional contínuo, contexto pessoal, aprendizado contínuo',
      openGraphTitle: 'Por dentro da Anto | Anto',
      openGraphDescription:
        'Cada conversa forma a inteligência que entende você. Histórico, recorrência e um passo concreto.',
      canonicalPath: CANONICAL_PATH,
      ogAlt: 'Por dentro da Anto. Cada conversa forma a inteligência que entende você.',
    },
    nav: {
      aria: 'Navegação de anto',
      logoAria: 'Anto, ir para o início',
      wordmark: 'anto',
      menuLabel: 'Abrir menu',
      menuClose: 'Fechar menu',
      items: [
        { href: localePath('pt', '/app'), label: 'Como funciona' },
        { href: localePath('pt', '/investigacion'), label: 'Ciência' },
        { href: localePath('pt', '/seguridad'), label: 'Segurança' },
        { href: localePath('pt', '/desarrollo'), label: 'Evolução' },
        { href: localePath('pt', '/sobre-nosotros'), label: 'Sobre a Anto' },
      ],
      cta: 'Testar a Anto',
      ctaHref: localePath('pt', '/bienvenida'),
    },
    hero: {
      title: 'Você não começa do zero toda noite.',
      dek: 'O que você já contou entra nesta resposta. Ela não parte de uma mensagem isolada.',
      storeApp: 'Baixar na App Store',
      storeGoogle: 'Disponível no Google Play',
      tryOutline: 'Testar a Anto',
      tryHref: localePath('pt', '/bienvenida'),
      micro: '1 dia grátis · Sem cartão · Cancele quando quiser',
      demoLink: 'Ou veja como começa',
      demoHref: '#same-message',
    },
    productProof: {
      kicker: 'No celular',
      title: 'A mesma mensagem. Duas noites diferentes.',
      dek: 'A Anto não inventa quem você é. Usa o que você já abriu.',
      tabs: [
        {
          id: 'without-thread',
          label: 'Sem fio',
          description: 'Como se fosse a primeira vez.',
        },
        {
          id: 'with-memory',
          label: 'Com memória',
          description: 'Com a noite de ontem ainda viva.',
        },
      ],
      userMessage: 'Não consigo dormir. Apresentação na sexta e a cabeça não para.',
      replies: [
        'Parece exaustivo. O que pesa mais agora?',
        'Ontem à noite também foi difícil dormir por causa da apresentação. Hoje à noite, só abra o primeiro slide. Dois minutos.',
      ],
    },
    invite: {
      title: 'Quando quiser, comece.',
      storeApp: 'Baixar na App Store',
      storeGoogle: 'Disponível no Google Play',
      tryOutline: 'Testar a Anto',
      tryHref: localePath('pt', '/bienvenida'),
      micro: '1 dia grátis · Cancele quando quiser',
      limit: 'A Anto não diz se você tem uma condição de saúde e não substitui a ajuda de um profissional.',
    },
    trust: {
      aria: 'Privacidade, ciência e limites',
      imageAlt:
        'Escrivaninha à noite junto a uma janela com chuva, um caderno aberto e um abajur aceso.',
      items: [
        {
          id: 'privacy',
          title: 'Privacidade',
          body: 'As conversas viajam criptografadas entre seu celular e nossos servidores. Só você acessa sua conta.',
          href: localePath('pt', '/seguridad'),
          linkLabel: 'Segurança',
        },
        {
          id: 'science',
          title: 'Ciência',
          body: 'A Anto se informa na literatura clínica e nomeia os próprios limites. Não afirma ensaios próprios.',
          href: localePath('pt', '/investigacion'),
          linkLabel: 'Pesquisa',
        },
        {
          id: 'limits',
          title: 'Limites',
          body: 'Não diz se você tem uma condição de saúde e não substitui um profissional. Se você está em crise, procure ajuda de emergência no seu país.',
          href: localePath('pt', '/seguridad'),
          linkLabel: 'Limites clínicos',
        },
      ],
    },
    organismAria: 'Visualização decorativa de um campo de inteligência em movimento.',
  },
};

const copyFr: NexusPageCopy = {
  skip: 'Aller au contenu',
  meta: {
    title: 'À l’intérieur d’anto | anto',
    description:
      'Chaque conversation façonne l’intelligence qui te comprend. Historique, récurrence et un pas concret. Complète ; ne remplace pas un suivi professionnel.',
    keywords:
      'anto, intelligence adaptative, accompagnement émotionnel, contexte personnel, apprentissage continu',
    openGraphTitle: 'À l’intérieur d’anto | anto',
    openGraphDescription:
      'Chaque conversation façonne l’intelligence qui te comprend. Historique, récurrence et un pas concret.',
    canonicalPath: CANONICAL_PATH,
    ogAlt: 'À l’intérieur d’anto. Chaque conversation façonne l’intelligence qui te comprend.',
  },
  nav: {
    aria: 'Navigation d’anto',
    logoAria: 'anto, aller à l’accueil',
    wordmark: 'anto',
    menuLabel: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    items: [
      { href: localePath('fr', '/app'), label: 'Comment ça marche' },
      { href: localePath('fr', '/investigacion'), label: 'Science' },
      { href: localePath('fr', '/seguridad'), label: 'Sécurité' },
      { href: localePath('fr', '/desarrollo'), label: 'Évolution' },
      { href: localePath('fr', '/sobre-nosotros'), label: 'À propos d’anto' },
    ],
    cta: 'Essayer anto',
    ctaHref: localePath('fr', '/bienvenida'),
  },
  hero: {
    title: 'Tu ne recommences pas à zéro chaque nuit.',
    dek: 'Ce que tu as déjà raconté entre dans cette réponse. Elle ne part pas d’un message isolé.',
    storeApp: 'Télécharger sur l’App Store',
    storeGoogle: 'Disponible sur Google Play',
    tryOutline: 'Essayer anto',
    tryHref: localePath('fr', '/bienvenida'),
    micro: '1 jour gratuit · Sans carte · Annule quand tu veux',
    demoLink: 'Ou vois comment ça commence',
    demoHref: '#same-message',
  },
  productProof: {
    kicker: 'Sur le téléphone',
    title: 'Le même message. Deux nuits différentes.',
    dek: 'anto n’invente pas qui tu es. Il utilise ce que tu as déjà ouvert.',
    tabs: [
      {
        id: 'without-thread',
        label: 'Sans fil',
        description: 'Comme si c’était la première fois.',
      },
      {
        id: 'with-memory',
        label: 'Avec mémoire',
        description: 'Avec la nuit d’hier encore vivante.',
      },
    ],
    userMessage: 'Je n’arrive pas à dormir. Présentation vendredi et la tête ne s’arrête pas.',
    replies: [
      'Ça a l’air épuisant. Qu’est-ce qui pèse le plus maintenant ?',
      'Hier soir, dormir était déjà difficile à cause de la présentation. Ce soir, ouvre juste la première diapositive. Deux minutes.',
    ],
  },
  invite: {
    title: 'Quand tu veux, commence.',
    storeApp: 'Télécharger sur l’App Store',
    storeGoogle: 'Disponible sur Google Play',
    tryOutline: 'Essayer anto',
    tryHref: localePath('fr', '/bienvenida'),
    micro: '1 jour gratuit · Annule quand tu veux',
    limit:
      'anto ne te dit pas si tu as une condition de santé et ne remplace pas l’aide d’un professionnel.',
  },
  trust: {
    aria: 'Confidentialité, science et limites',
    imageAlt:
      'Bureau de nuit près d’une fenêtre sous la pluie, carnet ouvert et lampe allumée.',
    items: [
      {
        id: 'privacy',
        title: 'Confidentialité',
        body: 'Les conversations voyagent chiffrées uniquement en transit, entre ton téléphone et nos serveurs. Toi seul accèdes à ton compte.',
        href: localePath('fr', '/seguridad'),
        linkLabel: 'Sécurité',
      },
      {
        id: 'science',
        title: 'Science',
        body: 'anto s’informe dans la littérature clinique et nomme ses limites. Il n’affirme pas d’essais qui lui seraient propres.',
        href: localePath('fr', '/investigacion'),
        linkLabel: 'Recherche',
      },
      {
        id: 'limits',
        title: 'Limites',
        body: 'Il ne te dit pas si tu as une condition de santé et ne remplace pas un professionnel. Si tu es en crise, cherche de l’aide d’urgence dans ton pays.',
        href: localePath('fr', '/seguridad'),
        linkLabel: 'Limites cliniques',
        crisisLinkLabel: 'Lignes d’urgence par pays',
        crisisLinkHref: 'https://findahelpline.com/',
        crisisExternalHint: 'S’ouvre dans un nouvel onglet',
      },
    ],
  },
  organismAria: 'Visualisation décorative d’un champ d’intelligence en mouvement.',
};

export function getNexusPageCopy(locale: Locale): NexusPageCopy {
  if (locale === 'fr') return copyFr;
  return withFrenchUrlFallback(locale, copyByLocale[resolveCopyLocale(locale)]);
}

export function nexusPageMetadata(locale: Locale): Metadata {
  const { meta } = locale === 'fr' ? copyFr : copyByLocale[resolveCopyLocale(locale)];
  return buildLocalizedPageMetadata(locale, meta.canonicalPath, {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    openGraph: {
      title: meta.openGraphTitle,
      description: meta.openGraphDescription,
    },
  });
}

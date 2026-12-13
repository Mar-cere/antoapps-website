import { resolveCopyLocale, localePath, type Locale } from '@/lib/i18n/config';
import { getAppStoreReviewSnippets } from '@/lib/app-store-reviews';
import { PRICING_USD } from '@/lib/pricing/plans';
import { PRICING_SAVINGS_PERCENT } from '@/lib/pricing/savings';
import type { HomeLandingScreenshotKey } from '@/lib/assets/app-screenshots';
import { getTrialCopy } from '@/lib/i18n/copy/trial';

export type HomeFeatureRow = {
  id: string;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  tags: readonly string[];
  screenshot: HomeLandingScreenshotKey;
  screenshotCrop?: boolean;
  reverse?: boolean;
};

export type HomeCredentialStat = {
  value: string;
  label: string;
  detail: string;
};

export type HomeAccompanimentNote = {
  title: string;
  body: string;
};

export type HomePricingCard = {
  period: string;
  price: string;
  unit: string;
  save?: string;
  popular?: boolean;
};

export type HomeLandingFinalCopy = {
  hero: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    titleAccent: string;
    subtitle: string;
    ctaStoreLabel: string;
    ctaStoreText: string;
    ctaBadge: string;
    ctaMicro: string;
    ctaPlayLabel: string;
    ctaPlayText: string;
    ctaPlayBadge: string;
    storeAria: string;
    androidStoreAria: string;
    heroReview: { quote: string; author: string; source: string };
    starsAria: string;
    heroScreenshot: HomeLandingScreenshotKey;
  };
  featureRows: readonly HomeFeatureRow[];
  credentials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stats: readonly HomeCredentialStat[];
    accompaniment: HomeAccompanimentNote;
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    popularBadge: string;
    cards: readonly HomePricingCard[];
    ctaMicro: string;
    unitMonth: string;
    unitTotal: string;
    saveLabel: (pct: number) => string;
  };
  footerTrust: {
    items: readonly { label: string }[];
    disclaimer: string;
  };
  minimalNav: {
    cta: string;
    aria: string;
    logoAria: string;
  };
  reviews: {
    eyebrow: string;
    title: string;
    sourceLabel: string;
    starsAria: string;
  };
  faqLite: {
    eyebrow: string;
    title: string;
    items: readonly { question: string; answer: string }[];
    moreHref: string;
    moreLabel: string;
  };
  finalCta: {
    title: string;
    subtitle: string;
  };
  minimalFooter: {
    links: readonly { href: string; label: string }[];
    copyright: string;
    linksAria: string;
    limits: string;
    limitsLinkLabel: string;
  };
};

function buildLandingFinalCopy(locale: Locale): HomeLandingFinalCopy {
  const trial = getTrialCopy(locale);

  if (locale === 'es') {
    return {
    hero: {
      kicker: 'Apoyo emocional con IA · iPhone y Android',
      titleLine1: 'Tu mente tiene',
      titleLine2: 'un lugar donde',
      titleAccent: 'aterrizar.',
      subtitle:
        'Anto te acompaña con conversación y un hub de ejercicios cuando hablar no alcanza. Sin citas. Sin horarios. Sin juicios.',
      ctaStoreLabel: 'Descargar en',
      ctaStoreText: 'App Store',
      ctaBadge: 'Gratis',
      ctaMicro: '1 día de prueba · Sin tarjeta · Cancela cuando quieras',
      ctaPlayLabel: 'Disponible en',
      ctaPlayText: 'Google Play',
      ctaPlayBadge: 'Gratis',
      storeAria: 'Descargar Anto en App Store',
      androidStoreAria: 'Descargar Anto en Google Play',
      heroReview: {
        quote: 'La uso cuando la ansiedad me despierta. En minutos bajo un poco la intensidad.',
        author: 'Camila S.',
        source: 'App Store',
      },
      starsAria: '5 estrellas en App Store',
      heroScreenshot: 'chatAnxiety',
    },
    featureRows: [
      {
        id: 'product',
        eyebrow: 'El producto',
        titlePrefix: 'No es un chatbot.',
        titleHighlight: 'Es un sistema.',
        subtitle:
          'Chat con memoria de temas, sugerencias que persisten al reabrir y un home renovado con insight diario. Anto entiende el contexto, detecta patrones y sugiere el siguiente paso concreto.',
        tags: [
          'Responde en menos de 3 s',
          'Hub de técnicas',
          'Hub de ejercicios',
          'PHQ-9 · GAD-7',
        ],
        screenshot: 'chatAnxiety',
      },
      {
        id: 'analysis',
        eyebrow: 'Grafo e insights',
        titlePrefix: 'Patrones que',
        titleHighlight: 'puedes actuar.',
        subtitle:
          'Visualiza conexiones entre conversaciones y técnicas concretas. «Lo que te ayuda» navegable, informes accionables y WAI post-sesión para reflexionar sobre la alianza terapéutica.',
        tags: [
          'Grafo de insights',
          'WAI post-sesión (4 ejes)',
          'Lo que te ayuda',
        ],
        screenshot: 'sessionSummary',
        reverse: true,
      },
      {
        id: 'protocols',
        eyebrow: 'Hub de técnicas',
        titlePrefix: 'Catálogo completo,',
        titleHighlight: 'acceso inmediato.',
        subtitle:
          'Técnicas terapéuticas en la navegación principal, lienzo ABC interactivo y ejercicios (TCC, ABC, mindfulness) para cuando hablar no alcanza.',
        tags: ['ABC interactivo', '1 hub de ejercicios', 'TCC paso a paso', 'Basados en evidencia'],
        screenshot: 'tccProtocol',
      },
      {
        id: 'progress',
        eyebrow: 'Tu día a día',
        titlePrefix: 'Home, tareas',
        titleHighlight: 'y racha.',
        subtitle:
          'Tareas y hábitos unificados en una pantalla, Pomodoro al enfocar una tarea, racha centrada en el chat y sesión persistente para volver sin reingresar contraseña.',
        tags: [
          'Insight diario',
          '1 pantalla unificada',
          'Sesión persistente',
          'Pomodoro integrado',
        ],
        screenshot: 'weeklySummary',
        screenshotCrop: true,
        reverse: true,
      },
    ],
    credentials: {
      eyebrow: 'Acompañamiento',
      title: 'Un lugar donde\naterrizar.',
      subtitle: 'No es tratamiento ni reemplaza a un profesional. Es apoyo para el día a día.',
      stats: [
        {
          value: 'Hub',
          label: 'Ejercicios',
          detail: 'TCC, ABC y mindfulness — para cuando hablar no alcanza',
        },
        {
          value: 'Chat',
          label: 'Acompañamiento',
          detail: 'Escribes cómo te sientes. Recibes un paso concreto. Sin etiqueta de trastorno',
        },
        {
          value: '5.0',
          label: 'En App Store',
          detail: 'Calificación pública de usuarios reales',
        },
        {
          value: '24/7',
          label: 'Siempre disponible',
          detail: 'Sin citas, sin horarios, sin lista de espera',
        },
      ],
      accompaniment: {
        title: 'Qué hay en el hub',
        body: 'Ejercicios (TCC, ABC, mindfulness) para cuando hablar no alcanza. No es tratamiento ni detección. No reemplaza a un profesional.',
      },
    },
    pricing: {
      eyebrow: 'Planes',
      title: 'Sin compromisos.',
      subtitle: 'Empieza gratis. Elige lo que necesitas.',
      popularBadge: 'Más popular',
      cards: [
        { period: '1 mes', price: `$${PRICING_USD.month.toFixed(2)}`, unit: 'USD / mes' },
        {
          period: '3 meses',
          price: `$${PRICING_USD.threeMonths.toFixed(2)}`,
          unit: 'USD',
          popular: true,
        },
        {
          period: '1 año',
          price: `$${PRICING_USD.year.toFixed(2)}`,
          unit: 'USD',
          save: `Ahorra ${PRICING_SAVINGS_PERCENT.year}%`,
        },
      ],
      ctaMicro: 'Todos los planes incluyen acceso completo · 1 día gratis',
      unitMonth: 'USD / mes',
      unitTotal: 'USD',
      saveLabel: (pct) => `Ahorra ${pct}%`,
    },
    footerTrust: {
      items: [
        { label: 'Privado por diseño' },
        { label: 'Sin tarjeta' },
        { label: 'Hecho en Chile' },
      ],
      disclaimer:
        'Anto no sustituye terapia ni atención clínica profesional. Si estás en crisis, busca ayuda de emergencia en tu país.',
    },
    minimalNav: {
      cta: 'Descargar gratis',
      aria: 'Navegación principal',
      logoAria: 'Anto — Ir al inicio',
    },
    reviews: {
      eyebrow: 'App Store',
      title: 'Personas reales, noches difíciles.',
      sourceLabel: 'Reseñas públicas en App Store',
      starsAria: '5 estrellas en App Store',
    },
    faqLite: {
      eyebrow: 'Preguntas frecuentes',
      title: 'Lo esencial, sin rodeos.',
      items: [
        {
          question: '¿Mis conversaciones son privadas?',
          answer:
            'Sí. Las conversaciones viajan cifradas entre tu teléfono y nuestros servidores. Solo tú accedes a tu cuenta. Anto y el modelo leen el texto para prestar el servicio. No vendemos el hilo ni lo usamos para anuncios.',
        },
        {
          question: '¿Anto reemplaza la terapia?',
          answer:
            'No. Anto complementa el apoyo profesional: te acompaña entre sesiones con herramientas basadas en evidencia.',
        },
        {
          question: '¿Hay prueba gratis?',
          answer: trial.faqPremiumAnswer,
        },
        {
          question: '¿Qué incluye el hub de técnicas?',
          answer:
            'Catálogo completo en la navegación, lienzo ABC interactivo y conexión con el grafo de insights para ver qué técnicas encajan con tus patrones. También puedes lanzar Pomodoro al enfocar una tarea.',
        },
      ],
      moreHref: localePath(locale, '/recursos'),
      moreLabel: 'Explorar biblioteca de recursos →',
    },
    finalCta: {
      title: 'Tu mente merece un lugar donde aterrizar.',
      subtitle: 'Empieza hoy. Un día gratis, sin tarjeta.',
    },
    minimalFooter: {
      links: [
        { href: localePath(locale, '/recursos'), label: 'Recursos' },
        { href: localePath(locale, '/app'), label: 'App' },
        { href: localePath(locale, '/seguridad'), label: 'Seguridad' },
        { href: localePath(locale, '/privacidad'), label: 'Privacidad' },
        { href: localePath(locale, '/terminos'), label: 'Términos' },
        { href: localePath(locale, '/contacto'), label: 'Contacto' },
      ],
      copyright: '© 2026 anto · Hecho con cuidado en Chile',
      linksAria: 'Enlaces del sitio',
      limits: 'Anto no diagnostica ni sustituye a un terapeuta.',
      limitsLinkLabel: 'Más en Seguridad',
    },
  };
  }

  if (locale === 'pt') {
    return {
      hero: {
        kicker: 'Apoio emocional com IA · iPhone e Android',
        titleLine1: 'Sua mente tem',
        titleLine2: 'um lugar para',
        titleAccent: 'pousar.',
        subtitle:
          'A Anto acompanha você com conversa e um hub de exercícios quando falar não basta. Sem consultas. Sem horários. Sem julgamento.',
        ctaStoreLabel: 'Baixar na',
        ctaStoreText: 'App Store',
        ctaBadge: 'Grátis',
        ctaMicro: '1 dia de teste · Sem cartão · Cancele quando quiser',
        ctaPlayLabel: 'Disponível no',
        ctaPlayText: 'Google Play',
        ctaPlayBadge: 'Grátis',
        storeAria: 'Baixar a Anto na App Store',
        androidStoreAria: 'Baixar a Anto no Google Play',
        heroReview: {
          quote: 'Uso quando a ansiedade me acorda. Em minutos a intensidade baixa um pouco.',
          author: 'Camila S.',
          source: 'App Store',
        },
        starsAria: '5 estrelas na App Store',
        heroScreenshot: 'chatAnxiety',
      },
      featureRows: [
        {
          id: 'product',
          eyebrow: 'O produto',
          titlePrefix: 'Não é só conversa.',
          titleHighlight: 'É um sistema.',
          subtitle:
            'Chat com memória de temas, sugestões que continuam quando você reabre e um início renovado com insight diário. A Anto entende o contexto, percebe padrões e sugere um passo concreto.',
          tags: [
            'Responde em menos de 3 s',
            'Hub de técnicas',
            'Hub de exercícios',
            'PHQ-9 · GAD-7',
          ],
          screenshot: 'chatAnxiety',
        },
        {
          id: 'analysis',
          eyebrow: 'Grafo e insights',
          titlePrefix: 'Padrões em que',
          titleHighlight: 'dá para agir.',
          subtitle:
            'Veja conexões entre conversas e técnicas concretas. «O que ajuda você» navegável, relatórios acionáveis e WAI pós-sessão para refletir sobre a aliança terapêutica.',
          tags: [
            'Grafo de insights',
            'WAI pós-sessão (4 eixos)',
            'O que ajuda você',
          ],
          screenshot: 'sessionSummary',
          reverse: true,
        },
        {
          id: 'protocols',
          eyebrow: 'Hub de técnicas',
          titlePrefix: 'Catálogo completo,',
          titleHighlight: 'acesso imediato.',
          subtitle:
            'Técnicas terapêuticas na navegação principal, quadro ABC interativo e exercícios (TCC, ABC, mindfulness) para quando falar não basta.',
          tags: ['ABC interativo', '1 hub de exercícios', 'TCC passo a passo', 'Com base em evidência'],
          screenshot: 'tccProtocol',
        },
        {
          id: 'progress',
          eyebrow: 'O seu dia a dia',
          titlePrefix: 'Início, tarefas',
          titleHighlight: 'e sequência.',
          subtitle:
            'Tarefas e hábitos unificados numa tela, Pomodoro ao focar uma tarefa, sequência centrada no chat e sessão persistente para voltar sem digitar a senha de novo.',
          tags: [
            'Insight diário',
            '1 tela unificada',
            'Sessão persistente',
            'Pomodoro integrado',
          ],
          screenshot: 'weeklySummary',
          screenshotCrop: true,
          reverse: true,
        },
      ],
      credentials: {
        eyebrow: 'Acompanhamento',
        title: 'Um lugar para\npousar.',
        subtitle: 'Não é tratamento nem substitui um profissional. É apoio para o dia a dia.',
        stats: [
          {
            value: 'Hub',
            label: 'Exercícios',
            detail: 'TCC, ABC e mindfulness — para quando falar não basta',
          },
          {
            value: 'Chat',
            label: 'Acompanhamento',
            detail: 'Você escreve como se sente. Recebe um passo concreto. Sem rótulo de transtorno',
          },
          {
            value: '5.0',
            label: 'Na App Store',
            detail: 'Nota pública de usuários reais',
          },
          {
            value: '24/7',
            label: 'Sempre disponível',
            detail: 'Sem consultas, sem horários, sem lista de espera',
          },
        ],
        accompaniment: {
          title: 'O que tem no hub',
          body: 'Exercícios (TCC, ABC, mindfulness) para quando falar não basta. Não é tratamento nem detecção. Não substitui um profissional.',
        },
      },
      pricing: {
        eyebrow: 'Planos',
        title: 'Sem compromisso.',
        subtitle: 'Comece grátis. Escolha o que você precisa.',
        popularBadge: 'Mais popular',
        cards: [
          { period: '1 mês', price: `$${PRICING_USD.month.toFixed(2)}`, unit: 'USD / mês' },
          {
            period: '3 meses',
            price: `$${PRICING_USD.threeMonths.toFixed(2)}`,
            unit: 'USD',
            popular: true,
          },
          {
            period: '1 ano',
            price: `$${PRICING_USD.year.toFixed(2)}`,
            unit: 'USD',
            save: `Economize ${PRICING_SAVINGS_PERCENT.year}%`,
          },
        ],
        ctaMicro: 'Todos os planos incluem acesso completo · 1 dia grátis',
        unitMonth: 'USD / mês',
        unitTotal: 'USD',
        saveLabel: (pct) => `Economize ${pct}%`,
      },
      footerTrust: {
        items: [
          { label: 'Privado de propósito' },
          { label: 'Sem cartão' },
          { label: 'Feito no Chile' },
        ],
        disclaimer:
          'A Anto não substitui terapia nem atendimento clínico profissional. Se você estiver em crise, procure ajuda de emergência no seu país.',
      },
      minimalNav: {
        cta: 'Baixar grátis',
        aria: 'Navegação principal',
        logoAria: 'Anto - Ir ao início',
      },
      reviews: {
        eyebrow: 'App Store',
        title: 'Pessoas reais, noites difíceis.',
        sourceLabel: 'Avaliações públicas na App Store',
        starsAria: '5 estrelas na App Store',
      },
      faqLite: {
        eyebrow: 'Perguntas frequentes',
        title: 'O essencial, sem rodeios.',
        items: [
          {
            question: 'Minhas conversas são privadas?',
            answer:
              'Sim. As conversas viajam criptografadas entre seu celular e nossos servidores. Só você acessa sua conta. A Anto e o modelo leem o texto para prestar o serviço. Não vendemos a conversa nem a usamos para anúncios.',
          },
          {
            question: 'A Anto substitui a terapia?',
            answer:
              'Não. A Anto complementa o apoio profissional: acompanha você entre sessões, com ferramentas baseadas em evidência.',
          },
          {
            question: 'Tem teste grátis?',
            answer: trial.faqPremiumAnswer,
          },
          {
            question: 'O que o hub de técnicas inclui?',
            answer:
              'Catálogo completo na navegação, quadro ABC interativo e conexão com o grafo de insights para ver quais técnicas combinam com os seus padrões. Você também pode abrir o Pomodoro ao focar uma tarefa.',
          },
        ],
        moreHref: localePath(locale, '/recursos'),
        moreLabel: 'Explorar a biblioteca de recursos →',
      },
      finalCta: {
        title: 'Sua mente merece um lugar para pousar.',
        subtitle: 'Comece hoje. Um dia grátis, sem cartão.',
      },
      minimalFooter: {
        links: [
          { href: localePath(locale, '/recursos'), label: 'Recursos' },
          { href: localePath(locale, '/app'), label: 'App' },
          { href: localePath(locale, '/seguridad'), label: 'Segurança' },
          { href: localePath(locale, '/privacidad'), label: 'Privacidade' },
          { href: localePath(locale, '/terminos'), label: 'Termos' },
          { href: localePath(locale, '/contacto'), label: 'Contato' },
        ],
        copyright: '© 2026 anto · Feito com cuidado no Chile',
        linksAria: 'Links do site',
        limits: 'A Anto não diagnostica nem substitui um terapeuta.',
        limitsLinkLabel: 'Mais em Segurança',
      },
    };
  }


  if (locale === 'fr') {
    return {
      hero: {
        kicker: 'Soutien émotionnel avec l’IA · iPhone et Android',
        titleLine1: 'Ton esprit a',
        titleLine2: 'un endroit où',
        titleAccent: 'atterrir.',
        subtitle:
          'anto t’accompagne avec la conversation et un hub d’exercices quand parler ne suffit pas. Sans rendez-vous. Sans horaires. Sans jugement.',
        ctaStoreLabel: 'Télécharger sur',
        ctaStoreText: 'App Store',
        ctaBadge: 'Gratuit',
        ctaMicro: '1 jour d’essai · Sans carte · Annule quand tu veux',
        ctaPlayLabel: 'Disponible sur',
        ctaPlayText: 'Google Play',
        ctaPlayBadge: 'Gratuit',
        storeAria: 'Télécharger anto sur l’App Store',
        androidStoreAria: 'Télécharger anto sur Google Play',
        heroReview: {
          quote: 'Je l’utilise quand l’anxiété me réveille. En quelques minutes, l’intensité baisse un peu.',
          author: 'Camila S.',
          source: 'App Store',
        },
        starsAria: '5 étoiles sur l’App Store',
        heroScreenshot: 'chatAnxiety',
      },
      featureRows: [
        {
          id: 'product',
          eyebrow: 'Le produit',
          titlePrefix: 'Ce n’est pas un chatbot.',
          titleHighlight: 'C’est un système.',
          subtitle:
            'Chat avec mémoire des thèmes, suggestions qui restent à la réouverture et un accueil renouvelé avec insight du jour. anto comprend le contexte, remarque des patterns et propose le prochain pas concret.',
          tags: [
            'Répond en moins de 3 s',
            'Hub de techniques',
            'Hub d’exercices',
            'PHQ-9 · GAD-7',
          ],
          screenshot: 'chatAnxiety',
        },
        {
          id: 'analysis',
          eyebrow: 'Graphe et insights',
          titlePrefix: 'Des patterns sur',
          titleHighlight: 'lesquels agir.',
          subtitle:
            'Visualise les liens entre conversations et techniques concrètes. « Ce qui t’aide » navigable, rapports actionnables et WAI post-session pour réfléchir à l’alliance.',
          tags: [
            'Graphe d’insights',
            'WAI post-session (4 axes)',
            'Ce qui t’aide',
          ],
          screenshot: 'sessionSummary',
          reverse: true,
        },
        {
          id: 'protocols',
          eyebrow: 'Hub de techniques',
          titlePrefix: 'Catalogue complet,',
          titleHighlight: 'accès immédiat.',
          subtitle:
            'Techniques dans la navigation principale, canevas ABC interactif et exercices (TCC, ABC, mindfulness) pour quand parler ne suffit pas.',
          tags: ['ABC interactif', '1 hub d’exercices', 'TCC pas à pas', 'Fondés sur des preuves'],
          screenshot: 'tccProtocol',
        },
        {
          id: 'progress',
          eyebrow: 'Ton quotidien',
          titlePrefix: 'Accueil, tâches',
          titleHighlight: 'et série.',
          subtitle:
            'Tâches et habitudes unifiées sur un écran, Pomodoro en ciblant une tâche, série centrée sur le chat et session persistante pour revenir sans ressaisir le mot de passe.',
          tags: [
            'Insight du jour',
            '1 écran unifié',
            'Session persistante',
            'Pomodoro intégré',
          ],
          screenshot: 'weeklySummary',
          screenshotCrop: true,
          reverse: true,
        },
      ],
      credentials: {
        eyebrow: 'Accompagnement',
        title: 'Un endroit où\natterrir.',
        subtitle: 'Ce n’est pas un traitement et ça ne remplace pas un professionnel. C’est du soutien au quotidien.',
        stats: [
          {
            value: 'Hub',
            label: 'Exercices',
            detail: 'TCC, ABC et mindfulness — pour quand parler ne suffit pas',
          },
          {
            value: 'Chat',
            label: 'Accompagnement',
            detail: 'Tu écris comment tu te sens. Tu reçois un pas concret. Sans étiquette de trouble',
          },
          {
            value: '5.0',
            label: 'Sur l’App Store',
            detail: 'Note publique d’utilisateurs réels',
          },
          {
            value: '24/7',
            label: 'Toujours disponible',
            detail: 'Sans rendez-vous, sans horaires, sans liste d’attente',
          },
        ],
        accompaniment: {
          title: 'Ce qu’il y a dans le hub',
          body: 'Des exercices (TCC, ABC, mindfulness) pour quand parler ne suffit pas. Ce n’est pas un traitement ni de la détection. Ça ne remplace pas un professionnel.',
        },
      },
      pricing: {
        eyebrow: 'Forfaits',
        title: 'Sans engagement.',
        subtitle: 'Commence gratuitement. Choisis ce dont tu as besoin.',
        popularBadge: 'Le plus populaire',
        cards: [
          { period: '1 mois', price: `$${PRICING_USD.month.toFixed(2)}`, unit: 'USD / mois' },
          {
            period: '3 mois',
            price: `$${PRICING_USD.threeMonths.toFixed(2)}`,
            unit: 'USD',
            popular: true,
          },
          {
            period: '1 an',
            price: `$${PRICING_USD.year.toFixed(2)}`,
            unit: 'USD',
            save: `Économise ${PRICING_SAVINGS_PERCENT.year}%`,
          },
        ],
        ctaMicro: 'Tous les forfaits incluent l’accès complet · 1 jour gratuit',
        unitMonth: 'USD / mois',
        unitTotal: 'USD',
        saveLabel: (pct) => `Économise ${pct}%`,
      },
      footerTrust: {
        items: [
          { label: 'Privé par conception' },
          { label: 'Sans carte' },
          { label: 'Fait au Chili' },
        ],
        disclaimer:
          'anto ne remplace pas un suivi professionnel. En crise, cherche de l’aide via findahelpline.com.',
      },
      minimalNav: {
        cta: 'Télécharger gratuitement',
        aria: 'Navigation principale',
        logoAria: 'anto — Aller à l’accueil',
      },
      reviews: {
        eyebrow: 'App Store',
        title: 'Des personnes réelles, des nuits difficiles.',
        sourceLabel: 'Avis publics sur l’App Store',
        starsAria: '5 étoiles sur l’App Store',
      },
      faqLite: {
        eyebrow: 'Questions fréquentes',
        title: 'L’essentiel, sans détour.',
        items: [
          {
            question: 'Mes conversations sont-elles privées ?',
            answer:
              'Oui. Les conversations voyagent chiffrées entre ton téléphone et nos serveurs. Toi seul accèdes à ton compte. anto et le modèle lisent le texte pour rendre le service. Nous ne vendons pas le fil et ne l’utilisons pas pour de la pub.',
          },
          {
            question: 'Est-ce qu’anto remplace un suivi professionnel ?',
            answer:
              'Non. Il t’accompagne les jours durs et les heures calmes. Il n’établit pas de diagnostic et ne remplace pas un suivi professionnel.',
          },
          {
            question: 'Y a-t-il un essai gratuit ?',
            answer: trial.faqPremiumAnswer,
          },
          {
            question: 'Que contient le hub de techniques ?',
            answer:
              'Un catalogue complet dans la navigation, un canevas ABC interactif et un lien avec le graphe d’insights pour voir quelles techniques collent à tes patterns. Tu peux aussi lancer Pomodoro en ciblant une tâche.',
          },
        ],
        moreHref: localePath(locale, '/recursos'),
        moreLabel: 'Explorer la bibliothèque de ressources →',
      },
      finalCta: {
        title: 'Ton esprit mérite un endroit où atterrir.',
        subtitle: 'Commence aujourd’hui. Un jour gratuit, sans carte.',
      },
      minimalFooter: {
        links: [
          { href: localePath(locale, '/recursos'), label: 'Ressources' },
          { href: localePath(locale, '/app'), label: 'App' },
          { href: localePath(locale, '/seguridad'), label: 'Sécurité' },
          { href: localePath(locale, '/privacidad'), label: 'Confidentialité' },
          { href: localePath(locale, '/terminos'), label: 'Conditions' },
          { href: localePath(locale, '/contacto'), label: 'Contact' },
        ],
        copyright: '© 2026 anto · Fait avec soin au Chili',
        linksAria: 'Liens du site',
        limits: 'anto n’établit pas de diagnostic et ne remplace pas un suivi professionnel.',
        limitsLinkLabel: 'Plus sur Sécurité',
      },
    };
  }

  return {
    hero: {
      kicker: 'AI emotional support · iPhone and Android',
      titleLine1: 'Your mind has',
      titleLine2: 'a place to',
      titleAccent: 'land.',
      subtitle:
        'Anto accompanies you with conversation and an exercise hub for when talking is not enough. No appointments. No schedules. No judgment.',
      ctaStoreLabel: 'Download on',
      ctaStoreText: 'App Store',
      ctaBadge: 'Free',
      ctaMicro: '1-day trial · No card required · Cancel anytime',
      ctaPlayLabel: 'Get it on',
      ctaPlayText: 'Google Play',
      ctaPlayBadge: 'Free',
      storeAria: 'Download Anto on the App Store',
      androidStoreAria: 'Download Anto on Google Play',
      heroReview: {
        quote: 'I use it when anxiety wakes me up. Within minutes the intensity eases a bit.',
        author: 'Camila S.',
        source: 'App Store',
      },
      starsAria: '5 stars on the App Store',
      heroScreenshot: 'chatAnxiety',
    },
    featureRows: [
      {
        id: 'product',
        eyebrow: 'The product',
        titlePrefix: 'Not a chatbot.',
        titleHighlight: 'A system.',
        subtitle:
          'Chat with topic memory, suggestions that persist when you reopen, and a renewed home with daily insight. Anto understands context, detects patterns, and suggests the next concrete step.',
        tags: [
          'Replies in under 3 s',
          'Techniques hub',
          'Exercise hub',
          'PHQ-9 · GAD-7',
        ],
        screenshot: 'chatAnxiety',
      },
      {
        id: 'analysis',
        eyebrow: 'Graph and insights',
        titlePrefix: 'Patterns you',
        titleHighlight: 'can act on.',
        subtitle:
          'Visualise connections between conversations and concrete techniques. Navigable "what helps you", actionable reports, and post-session WAI to reflect on therapeutic alliance.',
        tags: [
          'Insights graph',
          'Post-session WAI (4 axes)',
          'What helps you',
        ],
        screenshot: 'sessionSummary',
        reverse: true,
      },
      {
        id: 'protocols',
        eyebrow: 'Techniques hub',
        titlePrefix: 'Full catalog,',
        titleHighlight: 'instant access.',
        subtitle:
          'Therapeutic techniques in main navigation, interactive ABC canvas, and exercises (CBT, ABC, mindfulness) for when talking is not enough.',
        tags: ['Interactive ABC', '1 exercise hub', 'Step-by-step CBT', 'Evidence-based'],
        screenshot: 'tccProtocol',
      },
      {
        id: 'progress',
        eyebrow: 'Your daily flow',
        titlePrefix: 'Home, tasks',
        titleHighlight: 'and streak.',
        subtitle:
          'Unified tasks and habits on one screen, Pomodoro when focusing a task, chat-centered streak, and persistent session so you return without re-entering your password.',
        tags: [
          'Daily insight',
          '1 unified screen',
          'Persistent session',
          'Built-in Pomodoro',
        ],
        screenshot: 'weeklySummary',
        screenshotCrop: true,
        reverse: true,
      },
    ],
    credentials: {
      eyebrow: 'Support',
      title: 'A place to\nland.',
      subtitle: 'It is not treatment and does not replace a professional. It is day-to-day support.',
      stats: [
        {
          value: 'Hub',
          label: 'Exercises',
          detail: 'CBT, ABC, and mindfulness — for when talking is not enough',
        },
        {
          value: 'Chat',
          label: 'Companionship',
          detail: 'You write how you feel. You get a concrete next step. No disorder label',
        },
        {
          value: '5.0',
          label: 'On the App Store',
          detail: 'Public rating from real users',
        },
        {
          value: '24/7',
          label: 'Always available',
          detail: 'No appointments, no schedules, no waiting list',
        },
      ],
      accompaniment: {
        title: 'What is in the hub',
        body: 'Exercises (CBT, ABC, mindfulness) for when talking is not enough. Not treatment and not detection. It does not replace a professional.',
      },
    },
    pricing: {
      eyebrow: 'Plans',
      title: 'No commitments.',
      subtitle: 'Start free. Choose what you need.',
      popularBadge: 'Most popular',
      cards: [
        { period: '1 month', price: `$${PRICING_USD.month.toFixed(2)}`, unit: 'USD / month' },
        {
          period: '3 months',
          price: `$${PRICING_USD.threeMonths.toFixed(2)}`,
          unit: 'USD',
          popular: true,
        },
        {
          period: '1 year',
          price: `$${PRICING_USD.year.toFixed(2)}`,
          unit: 'USD',
          save: `Save ${PRICING_SAVINGS_PERCENT.year}%`,
        },
      ],
      ctaMicro: 'All plans include full access · 1-day free trial',
      unitMonth: 'USD / month',
      unitTotal: 'USD',
      saveLabel: (pct) => `Save ${pct}%`,
    },
    footerTrust: {
      items: [
        { label: 'Private by design' },
        { label: 'No card required' },
        { label: 'Made in Chile' },
      ],
      disclaimer:
        'Anto does not replace therapy or professional clinical care. If you are in crisis, seek emergency help in your country.',
    },
    minimalNav: {
      cta: 'Download free',
      aria: 'Main navigation',
      logoAria: 'Anto — Go to home',
    },
    reviews: {
      eyebrow: 'App Store',
      title: 'Real people, hard nights.',
      sourceLabel: 'Public App Store reviews',
      starsAria: '5 stars on the App Store',
    },
    faqLite: {
      eyebrow: 'FAQ',
      title: 'The essentials, no fluff.',
      items: [
        {
          question: 'Are my conversations private?',
          answer:
            'Yes. Conversations travel encrypted between your phone and our servers. Only you can access your account. Anto and the model read the text to provide the service. We do not sell the thread or use it for ads.',
        },
        {
          question: 'Does Anto replace therapy?',
          answer:
            'No. Anto complements professional care — it supports you between sessions with evidence-based tools.',
        },
        {
          question: 'Is there a free trial?',
          answer: trial.faqPremiumAnswer,
        },
        {
          question: 'What does the techniques hub include?',
          answer:
            'A full catalog in navigation, an interactive ABC canvas, and connection to the insights graph to see which techniques fit your patterns. You can also launch Pomodoro when focusing a task.',
        },
      ],
      moreHref: localePath(locale, '/recursos'),
      moreLabel: 'Explore the resource library →',
    },
    finalCta: {
      title: 'Your mind deserves a place to land.',
      subtitle: 'Start today. One day free, no card required.',
    },
    minimalFooter: {
      links: [
        { href: localePath(locale, '/recursos'), label: 'Resources' },
        { href: localePath(locale, '/app'), label: 'App' },
        { href: localePath(locale, '/seguridad'), label: 'Security' },
        { href: localePath(locale, '/privacidad'), label: 'Privacy' },
        { href: localePath(locale, '/terminos'), label: 'Terms' },
        { href: localePath(locale, '/contacto'), label: 'Contact' },
      ],
      copyright: '© 2026 anto · Made with care in Chile',
      linksAria: 'Site links',
      limits: 'Anto does not diagnose or replace a therapist.',
      limitsLinkLabel: 'More in Security',
    },
  };
}

export function getHomeLandingFinalCopy(locale: Locale): HomeLandingFinalCopy {
  return buildLandingFinalCopy(locale);
}

/** Reseñas App Store para la sección de prueba social (derivadas del catálogo central). */
export function getHomeLandingReviews(locale: Locale) {
  return getAppStoreReviewSnippets(resolveCopyLocale(locale));
}

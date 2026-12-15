import type { Metadata } from 'next';
import { resolveCopyLocale, withFrenchUrlFallback, localePath, type Locale } from '@/lib/i18n/config';
import { APP_VERSION } from '@/lib/app-version';
import { buildLocalizedPageMetadata } from '@/lib/i18n/metadata';

const CANONICAL_PATH = '/changelog';

export type ChangelogChangeType = 'feature' | 'improvement' | 'fix' | 'security' | 'breaking';

export type ChangelogChangeItem = {
  type: ChangelogChangeType;
  description: string;
};

export type ChangelogVersionStatus = 'current' | 'stable' | 'beta' | 'deprecated';

export type ChangelogVersion = {
  version: string;
  date: string;
  status?: ChangelogVersionStatus;
  highlights?: string[];
  changes: ChangelogChangeItem[];
};

export type ChangelogPageCopy = {
  breadcrumbs: { homeLabel: string; homeHref: string; currentLabel: string };
  meta: {
    title: string;
    description: string;
    openGraphTitle: string;
    openGraphDescription: string;
    canonicalPath: string;
  };
  header: {
    title: string;
    subtitle: string;
    storeVersionBadge: string;
    statusText: string;
  };
  versionLabels: {
    highlightsTitle: string;
    changesTitle: string;
    statusCurrent: string;
    statusStable: string;
    statusBeta: string;
    statusDeprecated: string;
  };
  dateLocale: string;
  versions: ChangelogVersion[];
  footer: {
    textBeforeContact: string;
    contactLinkLabel: string;
    contactHref: string;
    textAfterContact: string;
  };
};

const versionsEs: ChangelogVersion[] = [
  {
    version: '1.7.0',
    date: '2026-09-26',
    status: 'current',
    highlights: [
      'Nueva imagen y una app más fácil de recorrer: Inicio, Mi día, chat, Explorar y Ajustes, con un lenguaje cotidiano.',
      'La primera conversación empieza en el chat. Eliges qué te importa ahora y puedes editar la frase con la que abres.',
      'Bienvenida, registro, mapa de temas y decisiones más claros.',
      'Al cerrar una charla, el resumen nombra el hilo. Sin puntaje ni etiqueta de emoción. Puedes anotar lo que te llevas en el diario y pedir un solo aviso para volver: esta tarde, mañana o en 3 días.',
      'El resumen y el perfil se leen con más calma. La actividad muestra presencia, no un avance. Los patrones solo se abren si confirmas que ya estás mejor.',
      'Revisas lo que Anto recuerda: confirmas, descartas o pides olvidarlo. El historial del chat no se borra. Puedes dejar de usar esos recuerdos en el chat.',
      'En un momento difícil, los recursos se leen con más calma y puedes ocultar el teclado.',
    ],
    changes: [],
  },
  {
    version: '1.6.1',
    date: '2026-08-27',
    status: 'stable',
    highlights: [
      'Onboarding más corto: un tour de 3 pasos que termina en el chat.',
      'Las escalas de auto-chequeo ya no salen al empezar.',
      'El interés inicial es opcional. Inicio espera hasta que hay un hilo.',
    ],
    changes: [],
  },
  {
    version: '1.5.0',
    date: '2026-06-23',
    status: 'stable',
    highlights: [
      'Versión 1.5.0 (Expo) — iOS build 39, Android 25',
      'Home y dashboard rediseñados con insights rotativos y foco unificado',
      'Sesión persistente, onboarding renovado y grafo conectado al chat',
    ],
    changes: [
      {
        type: 'feature',
        description:
          'Dashboard consolidado: insight inicial humanizado, racha de ecosistema centrada en chat y home optimizado',
      },
      {
        type: 'feature',
        description:
          'Hub de técnicas en la barra de navegación: catálogo completo, acceso rápido y lienzo ABC interactivo',
      },
      {
        type: 'feature',
        description:
          'Tareas y hábitos unificados en una pantalla, con tono de bienestar y Pomodoro al enfocar una tarea',
      },
      {
        type: 'feature',
        description:
          'Grafo e insights conectados a técnicas concretas; memoria de temas recurrentes integrada al prompt del chat',
      },
      {
        type: 'feature',
        description:
          'Resumen e informe observacional rediseñados con «lo que te ayuda» navegable y UX accionable',
      },
      {
        type: 'improvement',
        description:
          'Onboarding y bienvenida rediseñados: beneficios, validación, tema claro/oscuro y carga sin parpadeos',
      },
      {
        type: 'improvement',
        description:
          'Sesión persistente: la app restaura tu sesión sin pedir contraseña en cada apertura; refresh automático de JWT',
      },
      {
        type: 'improvement',
        description:
          'Chat: sugerencias persistidas al reabrir, mejor manejo de pensamientos intrusivos y continuidad en mensajes breves',
      },
      {
        type: 'improvement',
        description:
          'Análisis emocional ampliado: reconoce desmotivación, preocupaciones con la imagen y experiencias de acoso',
      },
      {
        type: 'improvement',
        description: 'Paywall rediseñado con memoria del día y plan anual destacado',
      },
      {
        type: 'improvement',
        description: 'Android: minSdk 26 para compatibilidad con Health Connect',
      },
      {
        type: 'fix',
        description: 'Contactos de emergencia, crisis y alertas restaurados; cierre de onboarding y acceso al chat corregidos',
      },
    ],
  },
  {
    version: '1.4.1',
    date: '2026-05-30',
    status: 'stable',
    highlights: [
      'Versión 1.4.1 (Expo) — iOS build 31, Android 17',
      'Prueba gratuita estandarizada a 1 día',
      'Dark mode en navegación y mejoras de UX en chat',
    ],
    changes: [
      {
        type: 'improvement',
        description:
          'Período de prueba unificado a 1 día (APP_TRIAL_DAYS) en registro, suscripción y comunicaciones',
      },
      {
        type: 'improvement',
        description:
          'FloatingNavBar con dark mode, iconos dinámicos y mejor visibilidad en distintos temas',
      },
      {
        type: 'improvement',
        description:
          'Chat: cabecera simplificada; resúmenes de sesión con fechas localizadas (ES/EN)',
      },
      {
        type: 'improvement',
        description: 'Diario de gratitud: footer refinado y mejor interacción con teclado',
      },
    ],
  },
  {
    version: '1.4.0',
    date: '2026-05-26',
    status: 'stable',
    highlights: [
      'Internacionalización app-wide (español e inglés)',
      'Backend de chat consciente del idioma del usuario',
      'Modos de conversación y flujo de chat ampliado',
      'Recuperación de contraseña y estado de suscripción mejorados',
    ],
    changes: [
      {
        type: 'feature',
        description: 'i18n completo en app, correos, push y checkout: soporte ES/EN en frontend y backend',
      },
      {
        type: 'feature',
        description: 'Chat backend con respuestas y resúmenes adaptados al idioma del perfil',
      },
      {
        type: 'feature',
        description: 'Nuevos modos de conversación integrados en la experiencia de chat',
      },
      {
        type: 'improvement',
        description: 'Resúmenes de sesión y dashboard con localización y cierre de sesión emocional mejorado',
      },
      {
        type: 'improvement',
        description: 'Flujo de recuperación de contraseña con validación reforzada',
      },
      {
        type: 'improvement',
        description: 'Visualización del estado de suscripción y período de prueba más clara en la app',
      },
      {
        type: 'improvement',
        description: 'Emails de retención y resumen semanal con lógica de regalo de prueba mejorada',
      },
    ],
  },
  {
    version: '1.2.7',
    date: '2026-03-27',
    status: 'stable',
    highlights: [
      'Versión 1.2.7 (Expo)',
      'Mejor experiencia de chat (v1.2.x)',
      'Preferencias de tono y estilo de respuesta del asistente (cuando la app lo ofrece)',
      'Transparencia: privacidad integrada en la conversación',
    ],
    changes: [
      { type: 'improvement', description: 'Chat: refinamiento de UX y coherencia con perfil de usuario y API' },
      {
        type: 'improvement',
        description: 'Preferencias de conversación: ajustes de estilo de respuesta cuando aplica',
      },
      {
        type: 'improvement',
        description: 'Transparencia: información de privacidad integrada en la experiencia de chat',
      },
    ],
  },
  {
    version: '1.1.0',
    date: '2026-01-08',
    status: 'stable',
    highlights: [
      'Reconocimiento de patrones de pensamiento (15 tipos)',
      'Optimizaciones móviles avanzadas',
    ],
    changes: [
      {
        type: 'feature',
        description: 'Reconocimiento de 15 patrones de pensamiento comunes durante las conversaciones',
      },
      {
        type: 'improvement',
        description:
          'Sistema de chat mejorado con seguimiento emocional y herramientas del hub según el contexto',
      },
      {
        type: 'improvement',
        description:
          'Análisis emocional avanzado ahora incluye seguimiento de tendencias a lo largo del tiempo',
      },
      { type: 'feature', description: 'Pull-to-refresh en dispositivos móviles para actualizar contenido fácilmente' },
      { type: 'feature', description: 'Gestos swipe mejorados para navegación móvil y cierre de menús' },
      {
        type: 'improvement',
        description: 'Optimizaciones táctiles: áreas táctiles aumentadas (48px mínimo), feedback visual mejorado',
      },
      {
        type: 'improvement',
        description: 'Viewport optimizado para dispositivos con notch (iPhone X y superiores)',
      },
      {
        type: 'improvement',
        description: 'Menú móvil mejorado con gestos swipe para cerrar y animaciones más fluidas',
      },
      { type: 'improvement', description: 'Prevención de zoom accidental en inputs móviles (font-size: 16px)' },
      {
        type: 'improvement',
        description: 'Scroll táctil optimizado con -webkit-overflow-scrolling: touch y scroll snap',
      },
      { type: 'fix', description: 'Corregido problema de expansión en preguntas frecuentes (FAQ)' },
    ],
  },
  {
    version: '1.0.0',
    date: '2025-01-15',
    highlights: [
      'Lanzamiento inicial de Anto',
      'Asistente de IA para bienestar emocional',
    ],
    changes: [
      {
        type: 'feature',
        description: 'Asistente de IA con conversaciones orientadas al bienestar y técnicas basadas en evidencia',
      },
      {
        type: 'feature',
        description: 'Análisis emocional avanzado con seguimiento de patrones y estados de ánimo',
      },
      {
        type: 'feature',
        description: 'Herramientas de bienestar: ejercicios de mindfulness, meditación y técnicas de relajación',
      },
      { type: 'feature', description: 'Las conversaciones viajan cifradas entre tu teléfono y nuestros servidores. Solo tú accedes a tu cuenta.' },
      { type: 'feature', description: 'Disponibilidad 24/7 sin límites de uso ni esperas' },
      { type: 'feature', description: 'Sistema de autenticación seguro con JWT y autenticación biométrica' },
      { type: 'feature', description: 'Integración con Mercado Pago para suscripciones y pagos seguros' },
      { type: 'feature', description: 'Interfaz intuitiva y accesible diseñada para todos los usuarios' },
      { type: 'feature', description: 'Sistema de reportes y seguimiento de progreso emocional' },
      { type: 'feature', description: 'Notificaciones push personalizadas para recordatorios y apoyo' },
      { type: 'feature', description: 'Soporte para iOS y Android con React Native' },
    ],
  },
];

const versionsEn: ChangelogVersion[] = [
  {
    version: '1.7.0',
    date: '2026-09-26',
    status: 'current',
    highlights: [
      'A new look and an app that is easier to move through: Home, My day, chat, Explore, and Settings, in everyday language.',
      'The first conversation starts in chat. You choose what matters now and can edit the line you open with.',
      'Clearer welcome, sign-up, topic map, and decisions.',
      'When you close a chat, the summary names the thread. No score or emotion label. You can note what you take with you in the journal and ask for a single reminder to return: this afternoon, tomorrow, or in 3 days.',
      'The summary and profile read more calmly. Activity shows presence, not progress. Patterns open only if you confirm you are already better.',
      'You review what Anto remembers: confirm it, set it aside, or ask to forget it. Chat history is not deleted. You can stop using those memories in chat.',
      'In a difficult moment, resources read more calmly and you can hide the keyboard.',
    ],
    changes: [],
  },
  {
    version: '1.6.1',
    date: '2026-08-27',
    status: 'stable',
    highlights: [
      'Shorter onboarding: a 3-step tour that ends in chat.',
      'Self-check scales no longer appear when you start.',
      'Starting interest is optional. Home waits until there is a thread.',
    ],
    changes: [],
  },
  {
    version: '1.5.0',
    date: '2026-06-23',
    status: 'stable',
    highlights: [
      'Version 1.5.0 (Expo) — iOS build 39, Android 25',
      'Redesigned home and dashboard with rotating insights and unified focus',
      'Persistent session, renewed onboarding, and graph connected to chat',
    ],
    changes: [
      {
        type: 'feature',
        description:
          'Consolidated dashboard: humanized home insight, chat-centered ecosystem streak, and optimized home',
      },
      {
        type: 'feature',
        description:
          'Techniques hub in the nav bar: full catalog, quick access, and interactive ABC canvas',
      },
      {
        type: 'feature',
        description:
          'Unified tasks and habits screen with wellness tone and Pomodoro when focusing a task',
      },
      {
        type: 'feature',
        description:
          'Graph and insights linked to concrete techniques; recurring topic memory in the chat prompt',
      },
      {
        type: 'feature',
        description:
          'Redesigned summary and observational report with navigable "what helps you" and actionable UX',
      },
      {
        type: 'improvement',
        description:
          'Redesigned onboarding and welcome: benefits, validation, light/dark theme, and flicker-free bootstrap',
      },
      {
        type: 'improvement',
        description:
          'Persistent session: restores without asking for password on every open; automatic JWT refresh',
      },
      {
        type: 'improvement',
        description:
          'Chat: suggestions persist when reopening, better handling of intrusive thoughts and short-message continuity',
      },
      {
        type: 'improvement',
        description:
          'Expanded emotional analysis: recognizes loss of motivation, body image concerns, and bullying experiences',
      },
      {
        type: 'improvement',
        description: 'Redesigned paywall with day memory and highlighted annual plan',
      },
      {
        type: 'improvement',
        description: 'Android: minSdk 26 for Health Connect compatibility',
      },
      {
        type: 'fix',
        description: 'Emergency contacts, crisis, and alerts restored; onboarding close and chat access fixed',
      },
    ],
  },
  {
    version: '1.4.1',
    date: '2026-05-30',
    status: 'stable',
    highlights: [
      'Version 1.4.1 (Expo) — iOS build 31, Android 17',
      '1-day free trial standardized',
      'Dark mode navigation and chat UX improvements',
    ],
    changes: [
      {
        type: 'improvement',
        description:
          'Trial period unified to 1 day (APP_TRIAL_DAYS) in registration, subscription, and communications',
      },
      {
        type: 'improvement',
        description:
          'FloatingNavBar with dark mode, dynamic icons, and improved visibility across themes',
      },
      {
        type: 'improvement',
        description:
          'Chat: simplified header; session summaries with localized dates (ES/EN)',
      },
      {
        type: 'improvement',
        description: 'Gratitude journal: refined footer and improved keyboard interaction',
      },
    ],
  },
  {
    version: '1.4.0',
    date: '2026-05-26',
    status: 'stable',
    highlights: [
      'App-wide internationalization (Spanish and English)',
      'Language-aware chat backend',
      'Conversation modes and expanded chat flow',
    ],
    changes: [
      {
        type: 'feature',
        description: 'Full i18n in app, emails, push, and checkout: ES/EN support in frontend and backend',
      },
      {
        type: 'feature',
        description: 'Chat backend with responses and summaries adapted to the user profile language',
      },
      {
        type: 'feature',
        description: 'New conversation modes integrated into the chat experience',
      },
      {
        type: 'improvement',
        description: 'Password recovery flow with reinforced validation',
      },
    ],
  },
  {
    version: '1.2.7',
    date: '2026-03-27',
    status: 'stable',
    highlights: [
      'Version 1.2.7 (Expo)',
      'Improved chat experience (v1.2.x)',
      'Assistant tone and response style preferences (when available in the app)',
      'Transparency: privacy integrated into conversations',
    ],
    changes: [
      { type: 'improvement', description: 'Chat: UX refinement and consistency with user profile and API' },
      {
        type: 'improvement',
        description: 'Conversation preferences: response style settings when applicable',
      },
      {
        type: 'improvement',
        description: 'Transparency: privacy information integrated into the chat experience',
      },
    ],
  },
  {
    version: '1.1.0',
    date: '2026-01-08',
    status: 'stable',
    highlights: [
      'Recognition of thinking patterns (15 types)',
      'Advanced mobile optimizations',
    ],
    changes: [
      {
        type: 'feature',
        description: 'Recognition of 15 common thinking patterns during conversations',
      },
      {
        type: 'improvement',
        description:
          'Enhanced chat system with emotional tracking and hub tools according to context',
      },
      {
        type: 'improvement',
        description:
          'Advanced emotional analysis now includes trend tracking over time',
      },
      { type: 'feature', description: 'Pull-to-refresh on mobile devices to easily update content' },
      { type: 'feature', description: 'Improved swipe gestures for mobile navigation and menu closing' },
      {
        type: 'improvement',
        description: 'Touch optimizations: increased touch targets (48px minimum), improved visual feedback',
      },
      {
        type: 'improvement',
        description: 'Viewport optimized for devices with notch (iPhone X and above)',
      },
      {
        type: 'improvement',
        description: 'Improved mobile menu with swipe gestures to close and smoother animations',
      },
      { type: 'improvement', description: 'Accidental zoom prevention on mobile inputs (font-size: 16px)' },
      {
        type: 'improvement',
        description: 'Optimized touch scrolling with -webkit-overflow-scrolling: touch and scroll snap',
      },
      { type: 'fix', description: 'Fixed expansion issue in frequently asked questions (FAQ)' },
    ],
  },
  {
    version: '1.0.0',
    date: '2025-01-15',
    highlights: [
      'Initial launch of Anto',
      'AI assistant for emotional wellness',
    ],
    changes: [
      {
        type: 'feature',
        description: 'AI assistant with wellness-oriented conversations and evidence-based techniques',
      },
      {
        type: 'feature',
        description: 'Advanced emotional analysis with pattern and mood tracking',
      },
      {
        type: 'feature',
        description: 'Wellness tools: mindfulness exercises, meditation, and relaxation techniques',
      },
      { type: 'feature', description: 'Conversations travel encrypted between your phone and our servers. Only you can access your account.' },
      { type: 'feature', description: '24/7 availability with no usage limits or waiting times' },
      { type: 'feature', description: 'Secure authentication system with JWT and biometric authentication' },
      { type: 'feature', description: 'Mercado Pago integration for subscriptions and secure payments' },
      { type: 'feature', description: 'Intuitive and accessible interface designed for all users' },
      { type: 'feature', description: 'Reporting system and emotional progress tracking' },
      { type: 'feature', description: 'Personalized push notifications for reminders and support' },
      { type: 'feature', description: 'Support for iOS and Android with React Native' },
    ],
  },
];

const versionsFr: ChangelogVersion[] = [
  {
    version: '1.7.0',
    date: '2026-09-26',
    status: 'current',
    highlights: [
      'Une nouvelle image et une app plus facile à parcourir : Accueil, Ma journée, chat, Explorer et Réglages, dans un langage du quotidien.',
      'La première conversation commence dans le chat. Tu choisis ce qui compte maintenant et tu peux modifier la phrase avec laquelle tu ouvres.',
      'Bienvenue, inscription, carte des thèmes et décisions plus claires.',
      'Quand tu fermes une discussion, le résumé nomme le fil. Sans score ni étiquette d’émotion. Tu peux noter ce que tu emportes dans le journal et demander un seul rappel pour revenir : cet après-midi, demain, ou dans 3 jours.',
      'Le résumé et le profil se lisent avec plus de calme. L’activité montre une présence, pas une progression. Les schémas ne s’ouvrent que si tu confirmes que tu vas déjà mieux.',
      'Tu revois ce dont anto se souvient : tu confirmes, tu mets de côté, ou tu demandes d’oublier. L’historique du chat n’est pas effacé. Tu peux arrêter d’utiliser ces souvenirs dans le chat.',
      'Dans un moment difficile, les ressources se lisent avec plus de calme et tu peux masquer le clavier.',
    ],
    changes: [],
  },
  {
    version: '1.6.1',
    date: '2026-08-27',
    status: 'stable',
    highlights: [
      'Onboarding plus court : un tour en 3 étapes qui se termine dans le chat.',
      'Les échelles d’auto-observation n’apparaissent plus au démarrage.',
      'L’intérêt de départ est optionnel. L’accueil attend qu’il y ait un fil.',
    ],
    changes: [],
  },
  {
    version: '1.5.0',
    date: '2026-06-23',
    status: 'stable',
    highlights: [
      'Version 1.5.0 (Expo) — build iOS 39, Android 25',
      'Accueil et tableau de bord repensés, avec insights rotatifs et focus unifié',
      'Session persistante, onboarding renouvelé, et graphe relié au chat',
    ],
    changes: [
      {
        type: 'feature',
        description:
          'Tableau de bord consolidé : insight d’accueil humanisé, racha centrée sur le chat, et accueil optimisé',
      },
      {
        type: 'feature',
        description:
          'Hub de techniques dans la barre de navigation : catalogue complet, accès rapide et toile ABC interactive',
      },
      {
        type: 'feature',
        description:
          'Écran unifié tâches et habitudes, ton bien-être, et Pomodoro quand tu te concentres sur une tâche',
      },
      {
        type: 'feature',
        description:
          'Graphe et insights liés à des techniques concrètes ; mémoire des sujets récurrents dans le prompt du chat',
      },
      {
        type: 'feature',
        description:
          'Résumé et rapport d’observation repensés, avec « ce qui t’aide » navigable et UX actionnable',
      },
      {
        type: 'improvement',
        description:
          'Onboarding et bienvenue repensés : bénéfices, validation, thème clair/sombre, bootstrap sans scintillement',
      },
      {
        type: 'improvement',
        description:
          'Session persistante : restauration sans mot de passe à chaque ouverture ; rafraîchissement JWT automatique',
      },
      {
        type: 'improvement',
        description:
          'Chat : les suggestions persistent à la réouverture, meilleure gestion des pensées intrusives et continuité des messages courts',
      },
      {
        type: 'improvement',
        description:
          'Analyse émotionnelle élargie : perte de motivation, image du corps, expériences de harcèlement',
      },
      {
        type: 'improvement',
        description: 'Paywall repensé avec mémoire du jour et formule annuelle mise en avant',
      },
      {
        type: 'improvement',
        description: 'Android : minSdk 26 pour la compatibilité Health Connect',
      },
      {
        type: 'fix',
        description: 'Contacts d’urgence, crise et alertes rétablis ; fermeture d’onboarding et accès au chat corrigés',
      },
    ],
  },
  {
    version: '1.4.1',
    date: '2026-05-30',
    status: 'stable',
    highlights: [
      'Version 1.4.1 (Expo) — build iOS 31, Android 17',
      'Essai gratuit d’1 jour standardisé',
      'Navigation en mode sombre et améliorations UX du chat',
    ],
    changes: [
      {
        type: 'improvement',
        description:
          'Période d’essai unifiée à 1 jour (APP_TRIAL_DAYS) dans l’inscription, l’abonnement et les communications',
      },
      {
        type: 'improvement',
        description:
          'FloatingNavBar avec mode sombre, icônes dynamiques et meilleure lisibilité selon le thème',
      },
      {
        type: 'improvement',
        description:
          'Chat : en-tête simplifié ; résumés de session avec dates localisées (ES/EN)',
      },
      {
        type: 'improvement',
        description: 'Journal de gratitude : pied de page affiné et meilleure interaction clavier',
      },
    ],
  },
  {
    version: '1.4.0',
    date: '2026-05-26',
    status: 'stable',
    highlights: [
      'Internationalisation de toute l’app (espagnol et anglais)',
      'Backend de chat sensible à la langue',
      'Modes de conversation et flux de chat élargi',
    ],
    changes: [
      {
        type: 'feature',
        description: 'i18n complet dans l’app, les e-mails, le push et le checkout : support ES/EN côté frontend et backend',
      },
      {
        type: 'feature',
        description: 'Backend de chat avec réponses et résumés adaptés à la langue du profil',
      },
      {
        type: 'feature',
        description: 'Nouveaux modes de conversation intégrés à l’expérience de chat',
      },
      {
        type: 'improvement',
        description: 'Récupération de mot de passe avec validation renforcée',
      },
    ],
  },
  {
    version: '1.2.7',
    date: '2026-03-27',
    status: 'stable',
    highlights: [
      'Version 1.2.7 (Expo)',
      'Expérience de chat améliorée (v1.2.x)',
      'Préférences de ton et de style de réponse de l’assistant (quand disponibles dans l’app)',
      'Transparence : confidentialité intégrée aux conversations',
    ],
    changes: [
      { type: 'improvement', description: 'Chat : raffinement UX et cohérence avec le profil et l’API' },
      {
        type: 'improvement',
        description: 'Préférences de conversation : réglages de style de réponse quand c’est applicable',
      },
      {
        type: 'improvement',
        description: 'Transparence : informations de confidentialité intégrées à l’expérience de chat',
      },
    ],
  },
  {
    version: '1.1.0',
    date: '2026-01-08',
    status: 'stable',
    highlights: [
      'Reconnaissance de schémas de pensée (15 types)',
      'Optimisations mobiles avancées',
    ],
    changes: [
      {
        type: 'feature',
        description: 'Reconnaissance de 15 schémas de pensée courants pendant les conversations',
      },
      {
        type: 'improvement',
        description:
          'Système de chat enrichi avec suivi émotionnel et outils du hub selon le contexte',
      },
      {
        type: 'improvement',
        description:
          'Analyse émotionnelle avancée avec suivi des tendances dans le temps',
      },
      { type: 'feature', description: 'Pull-to-refresh sur mobile pour actualiser facilement le contenu' },
      { type: 'feature', description: 'Gestes de balayage améliorés pour la navigation mobile et la fermeture du menu' },
      {
        type: 'improvement',
        description: 'Optimisations tactiles : cibles plus grandes (48 px minimum), meilleur retour visuel',
      },
      {
        type: 'improvement',
        description: 'Viewport optimisé pour les appareils avec encoche (iPhone X et plus)',
      },
      {
        type: 'improvement',
        description: 'Menu mobile amélioré avec gestes de balayage pour fermer et animations plus fluides',
      },
      { type: 'improvement', description: 'Prévention du zoom accidentel sur les champs mobiles (font-size: 16px)' },
      {
        type: 'improvement',
        description: 'Défilement tactile optimisé avec -webkit-overflow-scrolling: touch et scroll snap',
      },
      { type: 'fix', description: 'Correction du problème d’expansion dans la FAQ' },
    ],
  },
  {
    version: '1.0.0',
    date: '2025-01-15',
    highlights: [
      'Lancement initial d’anto',
      'Assistant IA pour le bien-être émotionnel',
    ],
    changes: [
      {
        type: 'feature',
        description: 'Assistant IA avec conversations orientées bien-être et techniques fondées sur des preuves',
      },
      {
        type: 'feature',
        description: 'Analyse émotionnelle avancée avec suivi des schémas et de l’humeur',
      },
      {
        type: 'feature',
        description: 'Outils de bien-être : exercices de mindfulness, méditation et techniques de relaxation',
      },
      { type: 'feature', description: 'Les conversations voyagent chiffrées entre ton téléphone et nos serveurs. Seul toi accèdes à ton compte.' },
      { type: 'feature', description: 'Disponibilité 24/7 sans limites d’usage ni temps d’attente' },
      { type: 'feature', description: 'Système d’authentification sécurisé avec JWT et biométrie' },
      { type: 'feature', description: 'Intégration Mercado Pago pour les abonnements et paiements sécurisés' },
      { type: 'feature', description: 'Interface intuitive et accessible, conçue pour tous les utilisateurs' },
      { type: 'feature', description: 'Système de rapports et suivi des progrès émotionnels' },
      { type: 'feature', description: 'Notifications push personnalisées pour rappels et soutien' },
      { type: 'feature', description: 'Support iOS et Android avec React Native' },
    ],
  },
];

const versionsPt: ChangelogVersion[] = [
  {
    version: '1.7.0',
    date: '2026-09-26',
    status: 'current',
    highlights: [
      'Nova imagem e um aplicativo mais fácil de percorrer: Início, Meu dia, chat, Explorar e Ajustes, em linguagem do dia a dia.',
      'A primeira conversa começa no chat. Você escolhe o que importa agora e pode editar a frase com que abre.',
      'Boas-vindas, cadastro, mapa de temas e decisões mais claros.',
      'Ao fechar uma conversa, o resumo nomeia o fio. Sem pontuação nem rótulo de emoção. Você pode anotar o que leva no diário e pedir um único aviso para voltar: hoje à tarde, amanhã ou em 3 dias.',
      'O resumo e o perfil se leem com mais calma. A atividade mostra presença, não um avanço. Os padrões só abrem se você confirmar que já está melhor.',
      'Você revisa o que a Anto lembra: confirma, descarta ou pede para esquecer. O histórico do chat não é apagado. Você pode deixar de usar essas memórias no chat.',
      'Num momento difícil, os recursos se leem com mais calma e você pode ocultar o teclado.',
    ],
    changes: [],
  },
  {
    version: '1.6.1',
    date: '2026-08-27',
    status: 'stable',
    highlights: [
      'Entrada mais curta: um tour de 3 passos que termina no chat.',
      'As escalas de autochecagem não aparecem mais no começo.',
      'O interesse inicial é opcional. O Início espera até existir um fio.',
    ],
    changes: [],
  },
  {
    version: '1.5.0',
    date: '2026-06-23',
    status: 'stable',
    highlights: [
      'Versão 1.5.0 (Expo) — iOS build 39, Android 25',
      'Início e painel redesenhados, com insights rotativos e um foco unificado',
      'Sessão persistente, boas-vindas renovadas e grafo ligado ao chat',
    ],
    changes: [
      {
        type: 'feature',
        description:
          'Painel consolidado: insight inicial mais humano, sequência do ecossistema centrada no chat e início otimizado',
      },
      {
        type: 'feature',
        description:
          'Hub de técnicas na barra de navegação: catálogo completo, acesso rápido e tela ABC interativa',
      },
      {
        type: 'feature',
        description:
          'Tarefas e hábitos numa só tela, com tom de cuidado e Pomodoro ao focar uma tarefa',
      },
      {
        type: 'feature',
        description:
          'Grafo e insights ligados a técnicas concretas; memória de temas recorrentes no prompt do chat',
      },
      {
        type: 'feature',
        description:
          'Resumo e relatório observacional redesenhados, com «o que ajuda você» navegável e uma experiência acionável',
      },
      {
        type: 'improvement',
        description:
          'Boas-vindas redesenhadas: benefícios, validação, tema claro/escuro e carregamento sem piscadas',
      },
      {
        type: 'improvement',
        description:
          'Sessão persistente: o aplicativo restaura a sessão sem pedir senha a cada abertura; refresh automático do JWT',
      },
      {
        type: 'improvement',
        description:
          'Chat: sugestões que continuam ao reabrir, melhor manejo de pensamentos intrusivos e continuidade em mensagens curtas',
      },
      {
        type: 'improvement',
        description:
          'Análise emocional ampliada: reconhece desmotivação, preocupações com a imagem e experiências de assédio',
      },
      {
        type: 'improvement',
        description: 'Tela de assinatura redesenhada, com memória do dia e plano anual em destaque',
      },
      {
        type: 'improvement',
        description: 'Android: minSdk 26 para compatibilidade com o Health Connect',
      },
      {
        type: 'fix',
        description: 'Contatos de emergência, crise e alertas restaurados; fechamento das boas-vindas e acesso ao chat corrigidos',
      },
    ],
  },
  {
    version: '1.4.1',
    date: '2026-05-30',
    status: 'stable',
    highlights: [
      'Versão 1.4.1 (Expo) — iOS build 31, Android 17',
      'Teste grátis padronizado em 1 dia',
      'Modo escuro na navegação e melhorias de UX no chat',
    ],
    changes: [
      {
        type: 'improvement',
        description:
          'Período de teste unificado em 1 dia (APP_TRIAL_DAYS) no cadastro, na assinatura e nas comunicações',
      },
      {
        type: 'improvement',
        description:
          'FloatingNavBar com modo escuro, ícones dinâmicos e mais visibilidade nos dois temas',
      },
      {
        type: 'improvement',
        description:
          'Chat: cabeçalho simplificado; resumos de sessão com datas localizadas (ES/EN)',
      },
      {
        type: 'improvement',
        description: 'Diário de gratidão: rodapé refinado e melhor interação com o teclado',
      },
    ],
  },
  {
    version: '1.4.0',
    date: '2026-05-26',
    status: 'stable',
    highlights: [
      'Internacionalização do aplicativo (espanhol e inglês)',
      'Backend do chat ciente do idioma do usuário',
      'Modos de conversa e fluxo de chat ampliado',
      'Recuperação de senha e estado da assinatura mais claros',
    ],
    changes: [
      {
        type: 'feature',
        description: 'i18n completo no aplicativo, e-mails, push e checkout: suporte ES/EN no frontend e no backend',
      },
      {
        type: 'feature',
        description: 'Backend do chat com respostas e resumos adaptados ao idioma do perfil',
      },
      {
        type: 'feature',
        description: 'Novos modos de conversa integrados na experiência de chat',
      },
      {
        type: 'improvement',
        description: 'Resumos de sessão e painel com localização e fechamento emocional da sessão mais claro',
      },
      {
        type: 'improvement',
        description: 'Fluxo de recuperação de senha com validação reforçada',
      },
      {
        type: 'improvement',
        description: 'Visualização do estado da assinatura e do período de teste mais clara no aplicativo',
      },
      {
        type: 'improvement',
        description: 'E-mails de retenção e resumo semanal com a lógica de presente de teste melhorada',
      },
    ],
  },
  {
    version: '1.2.7',
    date: '2026-03-27',
    status: 'stable',
    highlights: [
      'Versão 1.2.7 (Expo)',
      'Melhor experiência de chat (v1.2.x)',
      'Preferências de tom e estilo de resposta (quando o aplicativo oferece)',
      'Transparência: privacidade integrada na conversa',
    ],
    changes: [
      { type: 'improvement', description: 'Chat: refinamento de UX e coerência com o perfil do usuário e a API' },
      {
        type: 'improvement',
        description: 'Preferências de conversa: ajustes de estilo de resposta quando vale',
      },
      {
        type: 'improvement',
        description: 'Transparência: informação de privacidade integrada na experiência de chat',
      },
    ],
  },
  {
    version: '1.1.0',
    date: '2026-01-08',
    status: 'stable',
    highlights: [
      'Reconhecimento de padrões de pensamento (15 tipos)',
      'Otimizações móveis avançadas',
    ],
    changes: [
      {
        type: 'feature',
        description: 'Reconhecimento de 15 padrões de pensamento comuns durante as conversas',
      },
      {
        type: 'improvement',
        description:
          'Sistema de chat melhorado, com acompanhamento emocional e ferramentas do hub conforme o contexto',
      },
      {
        type: 'improvement',
        description:
          'A análise emocional avançada agora inclui acompanhamento de tendências ao longo do tempo',
      },
      { type: 'feature', description: 'Puxar para atualizar em dispositivos móveis' },
      { type: 'feature', description: 'Gestos de deslizar melhorados para navegação móvel e para fechar menus' },
      {
        type: 'improvement',
        description: 'Otimizações de toque: áreas de toque maiores (mínimo de 48px), retorno visual melhor',
      },
      {
        type: 'improvement',
        description: 'Viewport otimizado para aparelhos com notch (iPhone X e posteriores)',
      },
      {
        type: 'improvement',
        description: 'Menu móvel melhorado, com gestos de deslizar para fechar e animações mais fluidas',
      },
      { type: 'improvement', description: 'Prevenção de zoom acidental em campos móveis (font-size: 16px)' },
      {
        type: 'improvement',
        description: 'Rolagem tátil otimizada com -webkit-overflow-scrolling: touch e scroll snap',
      },
      { type: 'fix', description: 'Corrigido o problema de expansão nas perguntas frequentes (FAQ)' },
    ],
  },
  {
    version: '1.0.0',
    date: '2025-01-15',
    highlights: [
      'Lançamento inicial da Anto',
      'Acompanhamento emocional com IA',
    ],
    changes: [
      {
        type: 'feature',
        description: 'Acompanhamento com IA: conversas orientadas ao que você sente e técnicas com base em evidência',
      },
      {
        type: 'feature',
        description: 'Análise emocional avançada, com acompanhamento de padrões e de estados de ânimo',
      },
      {
        type: 'feature',
        description: 'Ferramentas práticas: exercícios de mindfulness, meditação e técnicas de relaxamento',
      },
      { type: 'feature', description: 'As conversas viajam criptografadas entre seu celular e nossos servidores. Só você acessa sua conta.' },
      { type: 'feature', description: 'Disponível 24/7, sem limite de uso nem fila' },
      { type: 'feature', description: 'Autenticação segura com JWT e autenticação biométrica' },
      { type: 'feature', description: 'Integração com o Mercado Pago para assinaturas e pagamentos seguros' },
      { type: 'feature', description: 'Interface intuitiva e acessível, pensada para as pessoas' },
      { type: 'feature', description: 'Relatórios e acompanhamento do que vai mudando' },
      { type: 'feature', description: 'Notificações push personalizadas para lembretes e apoio' },
      { type: 'feature', description: 'Suporte a iOS e Android com React Native' },
    ],
  },
];

function buildChangelogPageCopy(locale: Locale): ChangelogPageCopy {
  if (locale === 'en') {
    return {
      breadcrumbs: {
        homeLabel: 'Home',
        homeHref: localePath(locale, '/'),
        currentLabel: 'Changelog',
      },
      meta: {
        title: 'Version history | Anto',
        description: `Anto app version history (Expo). Current version ${APP_VERSION}: a clearer presence and support that follows the thread.`,
        openGraphTitle: 'Version history | Anto',
        openGraphDescription: `Anto app changelog: ${APP_VERSION}, a clearer presence and support that follows the thread.`,
        canonicalPath: CANONICAL_PATH,
      },
      header: {
        title: 'Version history',
        subtitle: 'Version history and updates for the Anto application',
        storeVersionBadge: `Store version: ${APP_VERSION}`,
        statusText: `This site is the public reference for Anto version history and product updates.`,
      },
      versionLabels: {
        highlightsTitle: 'Highlights',
        changesTitle: 'Changes',
        statusCurrent: 'Current',
        statusStable: 'Stable',
        statusBeta: 'Beta',
        statusDeprecated: 'Deprecated',
      },
      dateLocale: 'en-US',
      versions: versionsEn,
      footer: {
        textBeforeContact: 'Have suggestions or found a bug? Contact us through',
        contactLinkLabel: 'our contact form',
        contactHref: localePath(locale, '/contacto'),
        textAfterContact: ' to report issues or request support.',
      },
    };
  }

  if (locale === 'pt') {
    return {
      breadcrumbs: {
        homeLabel: 'Início',
        homeHref: localePath(locale, '/'),
        currentLabel: 'Versões',
      },
      meta: {
        title: 'Histórico de versões | Anto',
        description: `Histórico de versões do aplicativo Anto (Expo). Versão atual ${APP_VERSION}: uma presença mais clara e um acompanhamento que segue o fio.`,
        openGraphTitle: 'Histórico de versões | Anto',
        openGraphDescription: `Histórico do aplicativo Anto: ${APP_VERSION}, uma presença mais clara e um acompanhamento que segue o fio.`,
        canonicalPath: CANONICAL_PATH,
      },
      header: {
        title: 'Histórico de versões',
        subtitle: 'Histórico de versões e atualizações do aplicativo Anto',
        storeVersionBadge: `Versão nas lojas: ${APP_VERSION}`,
        statusText: 'Este site é a referência pública do histórico de versões e das novidades da Anto.',
      },
      versionLabels: {
        highlightsTitle: 'Destaques',
        changesTitle: 'Mudanças',
        statusCurrent: 'Atual',
        statusStable: 'Estável',
        statusBeta: 'Beta',
        statusDeprecated: 'Descontinuada',
      },
      dateLocale: 'pt-BR',
      versions: versionsPt,
      footer: {
        textBeforeContact: 'Tem uma sugestão ou encontrou um erro? Escreva pelo',
        contactLinkLabel: 'formulário de contato',
        contactHref: localePath(locale, '/contacto'),
        textAfterContact: ' para relatar um problema ou pedir ajuda.',
      },
    };
  }

  if (locale === 'fr') {
    return {
      breadcrumbs: {
        homeLabel: 'Accueil',
        homeHref: localePath(locale, '/'),
        currentLabel: 'Versions',
      },
      meta: {
        title: 'Historique des versions | anto',
        description: `Historique des versions de l’app anto (Expo). Version actuelle ${APP_VERSION} : une présence plus claire et un accompagnement qui suit le fil.`,
        openGraphTitle: 'Historique des versions | anto',
        openGraphDescription: `Changelog de l’application anto : ${APP_VERSION}, une présence plus claire et un accompagnement qui suit le fil.`,
        canonicalPath: CANONICAL_PATH,
      },
      header: {
        title: 'Historique des versions',
        subtitle: 'Historique des versions et mises à jour de l’application anto',
        storeVersionBadge: `Version dans les boutiques : ${APP_VERSION}`,
        statusText:
          'Ce site est la référence publique de l’historique des versions et des nouveautés d’anto.',
      },
      versionLabels: {
        highlightsTitle: 'Points forts',
        changesTitle: 'Changements',
        statusCurrent: 'Actuelle',
        statusStable: 'Stable',
        statusBeta: 'Bêta',
        statusDeprecated: 'Obsolète',
      },
      dateLocale: 'fr-FR',
      versions: versionsFr,
      footer: {
        textBeforeContact: 'Tu as une suggestion ou tu as trouvé un bug ? Écris via',
        contactLinkLabel: 'notre formulaire de contact',
        contactHref: localePath(locale, '/contacto'),
        textAfterContact: ' pour signaler un problème ou demander de l’aide.',
      },
    };
  }

  return {
    breadcrumbs: {
      homeLabel: 'Inicio',
      homeHref: localePath(locale, '/'),
      currentLabel: 'Changelog',
    },
    meta: {
      title: 'Historial de versiones | Anto',
      description: `Historial de versiones de la app Anto (Expo). Versión actual ${APP_VERSION}: una presencia más clara y un acompañamiento que sigue el hilo.`,
      openGraphTitle: 'Historial de versiones | Anto',
      openGraphDescription: `Changelog de la aplicación Anto: ${APP_VERSION}, una presencia más clara y un acompañamiento que sigue el hilo.`,
      canonicalPath: CANONICAL_PATH,
    },
    header: {
      title: 'Historial de versiones',
      subtitle: 'Historial de versiones y actualizaciones de la aplicación Anto',
      storeVersionBadge: `Versión en tiendas: ${APP_VERSION}`,
      statusText: `Este sitio es la referencia pública del historial de versiones y novedades de Anto.`,
    },
    versionLabels: {
      highlightsTitle: 'Destacados',
      changesTitle: 'Cambios',
      statusCurrent: 'Actual',
      statusStable: 'Estable',
      statusBeta: 'Beta',
      statusDeprecated: 'Deprecado',
    },
    dateLocale: 'es-ES',
    versions: versionsEs,
    footer: {
      textBeforeContact: '¿Tienes sugerencias o encontraste un error? Contáctanos a través de',
      contactLinkLabel: 'nuestro formulario de contacto',
      contactHref: localePath(locale, '/contacto'),
      textAfterContact: ' para reportar incidencias o solicitar soporte.',
    },
  };
}

export function getChangelogPageCopy(locale: Locale): ChangelogPageCopy {
  if (locale === 'fr') return buildChangelogPageCopy('fr');
  const requestedLocale = locale;
  locale = resolveCopyLocale(locale);
  return withFrenchUrlFallback(requestedLocale, buildChangelogPageCopy(locale));
}

export function changelogPageMetadata(locale: Locale): Metadata {
  const { meta } = buildChangelogPageCopy(locale === 'fr' ? 'fr' : resolveCopyLocale(locale));

  return {
    ...buildLocalizedPageMetadata(locale, meta.canonicalPath, {
      title: meta.title,
      description: meta.description,
      openGraph: {
        title: meta.openGraphTitle,
        description: meta.openGraphDescription,
      },
    }),
    twitter: {
      card: 'summary',
      title: meta.openGraphTitle,
      description: meta.description,
    },
  };
}

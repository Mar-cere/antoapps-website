import type { Metadata } from 'next';
import { resolveCopyLocale, withFrenchUrlFallback, localePath, type Locale } from '@/lib/i18n/config';
import { buildLocalizedPageMetadata } from '@/lib/i18n/metadata';
import { getEditorialImagePath } from '@/lib/assets/editorial-images';
const CANONICAL_PATH = '/desarrollo';

const GITHUB_PROFILE = 'https://github.com/Mar-cere';
const LINKEDIN_PROFILE = 'https://www.linkedin.com/in/marcelo-ull-marambio-7314a6177/';
const DEVELOPER_EMAIL = 'marcelo.ull@antoapps.com';

export type DesarrolloArchitectureLayer = {
  icon: string;
  title: string;
  description: string;
  tags: string[];
};

export type DesarrolloProcessStep = {
  title: string;
  description: string;
  details: string[];
};

export type DesarrolloTechItem = {
  name: string;
  spec: string;
};

export type DesarrolloTechCategory = {
  icon: string;
  title: string;
  items: DesarrolloTechItem[];
};

export type DesarrolloChallenge = {
  icon: string;
  title: string;
  challenge: string;
  solution: string;
};

export type DesarrolloMetric = {
  value: string;
  label: string;
};

export type DesarrolloPageCopy = {
  breadcrumbs: { homeLabel: string; homeHref: string; currentLabel: string };
  meta: {
    title: string;
    description: string;
    openGraphTitle: string;
    openGraphDescription: string;
    canonicalPath: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    stackLine: string;
    highlightTechs: string[];
  };
  architecture: {
    sectionTitle: string;
    intro: string;
    layers: DesarrolloArchitectureLayer[];
  };
  process: {
    sectionTitle: string;
    sectionSubtitle: string;
    steps: DesarrolloProcessStep[];
  };
  techStack: {
    title: string;
    intro: string;
    categories: DesarrolloTechCategory[];
  };
  challenges: {
    sectionTitle: string;
    challengeLabel: string;
    solutionLabel: string;
    items: DesarrolloChallenge[];
  };
  metrics: {
    sectionTitle: string;
    items: DesarrolloMetric[];
  };
  developer: {
    sectionTitle: string;
    name: string;
    bio: string;
    email: string;
    githubAriaLabel: string;
    githubLabel: string;
    githubHref: string;
    linkedinAriaLabel: string;
    linkedinLabel: string;
    linkedinHref: string;
  };
  cta: {
    title: string;
    description: string;
    contactLabel: string;
    contactHref: string;
    emailLabel: string;
    emailHref: string;
  };
};

const architectureLayersEs: DesarrolloArchitectureLayer[] = [
  {
    icon: '📱',
    title: 'Cliente móvil',
    description: 'React Native + Expo. Navegación nativa y Socket.IO.',
    tags: ['React Native', 'Expo', 'TypeScript', 'Socket.IO'],
  },
  {
    icon: '🌐',
    title: 'Cliente web',
    description: 'Next.js, TypeScript, rutas ES/EN.',
    tags: ['Next.js', 'React', 'TypeScript', 'CSS'],
  },
  {
    icon: '⚙️',
    title: 'API y tiempo real',
    description: 'Express, REST, Socket.IO, logs Winston.',
    tags: ['Node.js', 'Express', 'Socket.IO', 'Winston'],
  },
  {
    icon: '🤖',
    title: 'Capa de IA',
    description: 'OpenAI, prompts con contexto de sesión, historial en MongoDB.',
    tags: ['OpenAI', 'Prompts', 'MongoDB', 'Redis'],
  },
  {
    icon: '💾',
    title: 'Persistencia',
    description: 'MongoDB (usuarios, chat, suscripciones). Redis para sesión.',
    tags: ['MongoDB', 'Mongoose', 'Redis', 'Índices'],
  },
];

const architectureLayersEn: DesarrolloArchitectureLayer[] = [
  {
    icon: '📱',
    title: 'Mobile client',
    description: 'React Native + Expo. Native navigation and Socket.IO.',
    tags: ['React Native', 'Expo', 'TypeScript', 'Socket.IO'],
  },
  {
    icon: '🌐',
    title: 'Web client',
    description: 'Next.js, TypeScript, ES/EN routes.',
    tags: ['Next.js', 'React', 'TypeScript', 'CSS'],
  },
  {
    icon: '⚙️',
    title: 'API and real-time',
    description: 'Express, REST, Socket.IO, Winston logs.',
    tags: ['Node.js', 'Express', 'Socket.IO', 'Winston'],
  },
  {
    icon: '🤖',
    title: 'AI layer',
    description: 'OpenAI, session-context prompts, chat history in MongoDB.',
    tags: ['OpenAI', 'Prompts', 'MongoDB', 'Redis'],
  },
  {
    icon: '💾',
    title: 'Persistence',
    description: 'MongoDB (users, chat, subscriptions). Redis for session.',
    tags: ['MongoDB', 'Mongoose', 'Redis', 'Indexes'],
  },
];

const processStepsEs: DesarrolloProcessStep[] = [
  {
    title: 'Plan',
    description: 'Arquitectura, APIs, cómo se ve.',
    details: [],
  },
  {
    title: 'API',
    description: 'Express, OpenAI, JWT. Las conversaciones viajan cifradas entre tu teléfono y nuestros servidores. Solo tú accedes a tu cuenta. Anto y el modelo leen el texto. WebSockets.',
    details: [],
  },
  {
    title: 'Clientes',
    description: 'React Native y Next.js.',
    details: [],
  },
  {
    title: 'Revisión',
    description: 'Lint, types, build en GitHub Actions.',
    details: [],
  },
  {
    title: 'Deploy',
    description: 'Sitio en Vercel, API en Render, Sentry.',
    details: [],
  },
];

const processStepsEn: DesarrolloProcessStep[] = [
  {
    title: 'Plan',
    description: 'Architecture, APIs, how it looks.',
    details: [],
  },
  {
    title: 'API',
    description: 'Express, OpenAI, JWT. Conversations travel encrypted between your phone and our servers. Only you can access your account. Anto and the model read the text. WebSockets.',
    details: [],
  },
  {
    title: 'Clients',
    description: 'React Native and Next.js.',
    details: [],
  },
  {
    title: 'Review',
    description: 'Lint, types, build on GitHub Actions.',
    details: [],
  },
  {
    title: 'Deploy',
    description: 'Site on Vercel, API on Render, Sentry.',
    details: [],
  },
];

const techStackEs: DesarrolloTechCategory[] = [
  {
    icon: '📱',
    title: 'Frontend móvil',
    items: [
      { name: 'React Native', spec: 'iOS y Android' },
      { name: 'Expo', spec: '' },
      { name: 'TypeScript', spec: '' },
      { name: 'React Navigation', spec: '' },
      { name: 'Socket.IO', spec: '' },
      { name: 'Expo Notifications', spec: '' },
    ],
  },
  {
    icon: '🌐',
    title: 'Frontend web',
    items: [
      { name: 'Next.js', spec: '' },
      { name: 'React', spec: '' },
      { name: 'TypeScript', spec: '' },
      { name: 'CSS tokens', spec: '' },
      { name: 'socket.io-client', spec: '' },
    ],
  },
  {
    icon: '⚡',
    title: 'Backend',
    items: [
      { name: 'Node.js', spec: '' },
      { name: 'Express', spec: '' },
      { name: 'MongoDB', spec: '' },
      { name: 'Socket.IO', spec: '' },
      { name: 'Winston', spec: '' },
      { name: 'Sentry', spec: '' },
    ],
  },
  {
    icon: '🤖',
    title: 'IA y datos',
    items: [
      { name: 'OpenAI', spec: '' },
      { name: 'Pipeline de prompts', spec: 'contexto de sesión' },
      { name: 'Redis', spec: '' },
      { name: 'i18n ES/EN', spec: '' },
    ],
  },
  {
    icon: '🔒',
    title: 'Seguridad',
    items: [
      { name: 'JWT + refresh', spec: '' },
      { name: 'bcrypt', spec: '' },
      { name: 'Helmet', spec: '' },
      { name: 'validación de payloads', spec: '' },
      { name: 'rate limiting', spec: '' },
    ],
  },
  {
    icon: '🚀',
    title: 'DevOps e integraciones',
    items: [
      { name: 'GitHub Actions', spec: '' },
      { name: 'Vercel', spec: '' },
      { name: 'Render', spec: '' },
      { name: 'Mercado Pago', spec: '' },
      { name: 'SendGrid', spec: '' },
      { name: 'ESLint', spec: '' },
    ],
  },
];

const techStackEn: DesarrolloTechCategory[] = [
  {
    icon: '📱',
    title: 'Mobile frontend',
    items: [
      { name: 'React Native', spec: 'iOS and Android' },
      { name: 'Expo', spec: '' },
      { name: 'TypeScript', spec: '' },
      { name: 'React Navigation', spec: '' },
      { name: 'Socket.IO', spec: '' },
      { name: 'Expo Notifications', spec: '' },
    ],
  },
  {
    icon: '🌐',
    title: 'Web frontend',
    items: [
      { name: 'Next.js', spec: '' },
      { name: 'React', spec: '' },
      { name: 'TypeScript', spec: '' },
      { name: 'CSS tokens', spec: '' },
      { name: 'socket.io-client', spec: '' },
    ],
  },
  {
    icon: '⚡',
    title: 'Backend',
    items: [
      { name: 'Node.js', spec: '' },
      { name: 'Express', spec: '' },
      { name: 'MongoDB', spec: '' },
      { name: 'Socket.IO', spec: '' },
      { name: 'Winston', spec: '' },
      { name: 'Sentry', spec: '' },
    ],
  },
  {
    icon: '🤖',
    title: 'AI and data',
    items: [
      { name: 'OpenAI', spec: '' },
      { name: 'Prompt pipeline', spec: 'session context' },
      { name: 'Redis', spec: '' },
      { name: 'i18n ES/EN', spec: '' },
    ],
  },
  {
    icon: '🔒',
    title: 'Security',
    items: [
      { name: 'JWT + refresh', spec: '' },
      { name: 'bcrypt', spec: '' },
      { name: 'Helmet', spec: '' },
      { name: 'payload validation', spec: '' },
      { name: 'rate limiting', spec: '' },
    ],
  },
  {
    icon: '🚀',
    title: 'DevOps and integrations',
    items: [
      { name: 'GitHub Actions', spec: '' },
      { name: 'Vercel', spec: '' },
      { name: 'Render', spec: '' },
      { name: 'Mercado Pago', spec: '' },
      { name: 'SendGrid', spec: '' },
      { name: 'ESLint', spec: '' },
    ],
  },
];

const challengesEs: DesarrolloChallenge[] = [
  {
    icon: '⚡',
    title: 'Rendimiento en tiempo real',
    challenge: 'Responder conversaciones al momento.',
    solution: 'WebSockets con Socket.IO, Redis y consultas simples.',
  },
  {
    icon: '🔒',
    title: 'Privacidad',
    challenge: 'Cuidar conversaciones privadas.',
    solution:
      'Las conversaciones viajan cifradas entre tu teléfono y nuestros servidores. Solo tú accedes a tu cuenta. Anto y el modelo leen el texto. Autenticación JWT y headers de seguridad.',
  },
  {
    icon: '📱',
    title: 'Multiplataforma',
    challenge: 'iOS, Android y web sin tres productos.',
    solution: 'React Native en el teléfono y este sitio en Next.js.',
  },
  {
    icon: '🤖',
    title: 'IA',
    challenge: 'Integrar OpenAI con el hilo de la persona.',
    solution: 'Prompts con contexto de sesión.',
  },
  {
    icon: '📊',
    title: 'Escala',
    challenge: 'Escalar la app y las conversaciones.',
    solution: 'API en Render, sitio en Vercel, GitHub Actions.',
  },
  {
    icon: '🎨',
    title: 'Uso',
    challenge: 'Que se entienda y se pueda usar.',
    solution: 'Una interfaz simple, la misma voz que el resto del sitio.',
  },
];

const challengesEn: DesarrolloChallenge[] = [
  {
    icon: '⚡',
    title: 'Real-time',
    challenge: 'Reply as the conversation happens.',
    solution: 'Socket.IO, Redis, simple queries.',
  },
  {
    icon: '🔒',
    title: 'Privacy',
    challenge: 'Keep conversations private.',
    solution:
      'Conversations travel encrypted between your phone and our servers. Only you can access your account. Anto and the model read the text. JWT auth and security headers.',
  },
  {
    icon: '📱',
    title: 'Cross-platform',
    challenge: 'iOS, Android, and web without three products.',
    solution: 'React Native on the phone, Next.js for this site.',
  },
  {
    icon: '🤖',
    title: 'AI',
    challenge: 'Use OpenAI with the person\'s thread.',
    solution: 'Prompts with session context.',
  },
  {
    icon: '📊',
    title: 'Scale',
    challenge: 'Scale the app and conversations.',
    solution: 'API on Render, site on Vercel, GitHub Actions.',
  },
  {
    icon: '🎨',
    title: 'Use',
    challenge: 'Make it understandable and usable.',
    solution: 'A simple interface, the same voice as the rest of the site.',
  },
];

const metricsEs: DesarrolloMetric[] = [];

const metricsEn: DesarrolloMetric[] = [];

const architectureLayersFr: DesarrolloArchitectureLayer[] = [
  {
    icon: '📱',
    title: 'Client mobile',
    description: 'React Native + Expo. Navigation native et Socket.IO.',
    tags: ['React Native', 'Expo', 'TypeScript', 'Socket.IO'],
  },
  {
    icon: '🌐',
    title: 'Client web',
    description: 'Next.js, TypeScript, routes ES/EN/PT/FR.',
    tags: ['Next.js', 'React', 'TypeScript', 'CSS'],
  },
  {
    icon: '⚙️',
    title: 'API et temps réel',
    description: 'Express, REST, Socket.IO, logs Winston.',
    tags: ['Node.js', 'Express', 'Socket.IO', 'Winston'],
  },
  {
    icon: '🤖',
    title: 'Couche IA',
    description: 'OpenAI, prompts avec contexte de session, historique de chat dans MongoDB.',
    tags: ['OpenAI', 'Prompts', 'MongoDB', 'Redis'],
  },
  {
    icon: '💾',
    title: 'Persistance',
    description: 'MongoDB (utilisateurs, chat, abonnements). Redis pour la session.',
    tags: ['MongoDB', 'Mongoose', 'Redis', 'Indexes'],
  },
];

const processStepsFr: DesarrolloProcessStep[] = [
  {
    title: 'Plan',
    description: 'Architecture, APIs, comment ça se présente.',
    details: [],
  },
  {
    title: 'API',
    description:
      'Express, OpenAI, JWT. Les conversations voyagent chiffrées entre ton téléphone et nos serveurs. Seul toi accèdes à ton compte. anto et le modèle lisent le texte. WebSockets.',
    details: [],
  },
  {
    title: 'Clients',
    description: 'React Native et Next.js.',
    details: [],
  },
  {
    title: 'Revue',
    description: 'Lint, types, build sur GitHub Actions.',
    details: [],
  },
  {
    title: 'Deploy',
    description: 'Site sur Vercel, API sur Render, Sentry.',
    details: [],
  },
];

const techStackFr: DesarrolloTechCategory[] = [
  {
    icon: '📱',
    title: 'Frontend mobile',
    items: [
      { name: 'React Native', spec: 'iOS et Android' },
      { name: 'Expo', spec: '' },
      { name: 'TypeScript', spec: '' },
      { name: 'React Navigation', spec: '' },
      { name: 'Socket.IO', spec: '' },
      { name: 'Expo Notifications', spec: '' },
    ],
  },
  {
    icon: '🌐',
    title: 'Frontend web',
    items: [
      { name: 'Next.js', spec: '' },
      { name: 'React', spec: '' },
      { name: 'TypeScript', spec: '' },
      { name: 'CSS tokens', spec: '' },
      { name: 'socket.io-client', spec: '' },
    ],
  },
  {
    icon: '⚡',
    title: 'Backend',
    items: [
      { name: 'Node.js', spec: '' },
      { name: 'Express', spec: '' },
      { name: 'MongoDB', spec: '' },
      { name: 'Socket.IO', spec: '' },
      { name: 'Winston', spec: '' },
      { name: 'Sentry', spec: '' },
    ],
  },
  {
    icon: '🤖',
    title: 'IA et données',
    items: [
      { name: 'OpenAI', spec: '' },
      { name: 'Pipeline de prompts', spec: 'contexte de session' },
      { name: 'Redis', spec: '' },
      { name: 'i18n ES/EN/PT/FR', spec: '' },
    ],
  },
  {
    icon: '🔒',
    title: 'Sécurité',
    items: [
      { name: 'JWT + refresh', spec: '' },
      { name: 'bcrypt', spec: '' },
      { name: 'Helmet', spec: '' },
      { name: 'validation des payloads', spec: '' },
      { name: 'rate limiting', spec: '' },
    ],
  },
  {
    icon: '🚀',
    title: 'DevOps et intégrations',
    items: [
      { name: 'GitHub Actions', spec: '' },
      { name: 'Vercel', spec: '' },
      { name: 'Render', spec: '' },
      { name: 'Mercado Pago', spec: '' },
      { name: 'SendGrid', spec: '' },
      { name: 'ESLint', spec: '' },
    ],
  },
];

const challengesFr: DesarrolloChallenge[] = [
  {
    icon: '⚡',
    title: 'Temps réel',
    challenge: 'Répondre pendant que la conversation avance.',
    solution: 'Socket.IO, Redis, requêtes simples.',
  },
  {
    icon: '🔒',
    title: 'Confidentialité',
    challenge: 'Protéger des conversations privées.',
    solution:
      'Les conversations voyagent chiffrées entre ton téléphone et nos serveurs. Seul toi accèdes à ton compte. anto et le modèle lisent le texte. Auth JWT et en-têtes de sécurité.',
  },
  {
    icon: '📱',
    title: 'Multiplateforme',
    challenge: 'iOS, Android et web sans trois produits.',
    solution: 'React Native sur le téléphone, Next.js pour ce site.',
  },
  {
    icon: '🤖',
    title: 'IA',
    challenge: 'Utiliser OpenAI avec le fil de la personne.',
    solution: 'Prompts avec contexte de session.',
  },
  {
    icon: '📊',
    title: 'Échelle',
    challenge: 'Faire grandir l’app et les conversations.',
    solution: 'API sur Render, site sur Vercel, GitHub Actions.',
  },
  {
    icon: '🎨',
    title: 'Usage',
    challenge: 'Que ce soit compréhensible et utilisable.',
    solution: 'Une interface simple, la même voix que le reste du site.',
  },
];

const metricsFr: DesarrolloMetric[] = [];

const architectureLayersPt: DesarrolloArchitectureLayer[] = [
  {
    icon: '📱',
    title: 'Cliente móvel',
    description: 'React Native + Expo. Navegação nativa e Socket.IO.',
    tags: ['React Native', 'Expo', 'TypeScript', 'Socket.IO'],
  },
  {
    icon: '🌐',
    title: 'Cliente web',
    description: 'Next.js, TypeScript, rotas do site em es, en e pt.',
    tags: ['Next.js', 'React', 'TypeScript', 'CSS'],
  },
  {
    icon: '⚙️',
    title: 'API e tempo real',
    description: 'Express, REST, Socket.IO, logs Winston.',
    tags: ['Node.js', 'Express', 'Socket.IO', 'Winston'],
  },
  {
    icon: '🤖',
    title: 'Camada de IA',
    description: 'OpenAI, prompts com contexto de sessão, histórico no MongoDB.',
    tags: ['OpenAI', 'Prompts', 'MongoDB', 'Redis'],
  },
  {
    icon: '💾',
    title: 'Persistência',
    description: 'MongoDB (usuários, chat, assinaturas). Redis para a sessão.',
    tags: ['MongoDB', 'Mongoose', 'Redis', 'Índices'],
  },
];

const processStepsPt: DesarrolloProcessStep[] = [
  {
    title: 'Plan',
    description: 'Arquitetura, APIs, como se vê.',
    details: [],
  },
  {
    title: 'API',
    description: 'Express, OpenAI, JWT. As conversas viajam criptografadas entre seu celular e nossos servidores. Só você acessa sua conta. A Anto e o modelo leem o texto. WebSockets.',
    details: [],
  },
  {
    title: 'Clientes',
    description: 'React Native e Next.js.',
    details: [],
  },
  {
    title: 'Revisão',
    description: 'Lint, types, build no GitHub Actions.',
    details: [],
  },
  {
    title: 'Deploy',
    description: 'Site na Vercel, API no Render, Sentry.',
    details: [],
  },
];

const techStackPt: DesarrolloTechCategory[] = [
  {
    icon: '📱',
    title: 'Frontend móvel',
    items: [
      { name: 'React Native', spec: 'iOS e Android' },
      { name: 'Expo', spec: '' },
      { name: 'TypeScript', spec: '' },
      { name: 'React Navigation', spec: '' },
      { name: 'Socket.IO', spec: '' },
      { name: 'Expo Notifications', spec: '' },
    ],
  },
  {
    icon: '🌐',
    title: 'Frontend web',
    items: [
      { name: 'Next.js', spec: '' },
      { name: 'React', spec: '' },
      { name: 'TypeScript', spec: '' },
      { name: 'CSS tokens', spec: '' },
      { name: 'socket.io-client', spec: '' },
    ],
  },
  {
    icon: '⚡',
    title: 'Backend',
    items: [
      { name: 'Node.js', spec: '' },
      { name: 'Express', spec: '' },
      { name: 'MongoDB', spec: '' },
      { name: 'Socket.IO', spec: '' },
      { name: 'Winston', spec: '' },
      { name: 'Sentry', spec: '' },
    ],
  },
  {
    icon: '🤖',
    title: 'IA e dados',
    items: [
      { name: 'OpenAI', spec: '' },
      { name: 'Pipeline de prompts', spec: 'contexto de sessão' },
      { name: 'Redis', spec: '' },
      { name: 'i18n ES/EN', spec: '' },
    ],
  },
  {
    icon: '🔒',
    title: 'Segurança',
    items: [
      { name: 'JWT + refresh', spec: '' },
      { name: 'bcrypt', spec: '' },
      { name: 'Helmet', spec: '' },
      { name: 'validação de payloads', spec: '' },
      { name: 'rate limiting', spec: '' },
    ],
  },
  {
    icon: '🚀',
    title: 'DevOps e integrações',
    items: [
      { name: 'GitHub Actions', spec: '' },
      { name: 'Vercel', spec: '' },
      { name: 'Render', spec: '' },
      { name: 'Mercado Pago', spec: '' },
      { name: 'SendGrid', spec: '' },
      { name: 'ESLint', spec: '' },
    ],
  },
];

const challengesPt: DesarrolloChallenge[] = [
  {
    icon: '⚡',
    title: 'Tempo real',
    challenge: 'Responder a conversa no momento.',
    solution: 'WebSockets com Socket.IO, Redis e consultas simples.',
  },
  {
    icon: '🔒',
    title: 'Privacidade',
    challenge: 'Cuidar de conversas privadas.',
    solution:
      'As conversas viajam criptografadas entre seu celular e nossos servidores. Só você acessa sua conta. A Anto e o modelo leem o texto. Autenticação JWT e headers de segurança.',
  },
  {
    icon: '📱',
    title: 'Várias plataformas',
    challenge: 'iOS, Android e web sem três produtos.',
    solution: 'React Native no celular e este site em Next.js.',
  },
  {
    icon: '🤖',
    title: 'IA',
    challenge: 'Integrar a OpenAI com o fio da pessoa.',
    solution: 'Prompts com contexto de sessão.',
  },
  {
    icon: '📊',
    title: 'Escala',
    challenge: 'Escalar o aplicativo e as conversas.',
    solution: 'API no Render, site na Vercel, GitHub Actions.',
  },
  {
    icon: '🎨',
    title: 'Uso',
    challenge: 'Que dê para entender e usar.',
    solution: 'Uma interface simples, a mesma voz do resto do site.',
  },
];

const metricsPt: DesarrolloMetric[] = [];

const heroHighlightTechs = [
  'React Native',
  'Expo',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Express',
  'MongoDB',
  'Socket.IO',
  'Redis',
  'OpenAI',
  'JWT',
  'GitHub Actions',
  'Vercel',
  'Render',
  'Sentry',
  'SendGrid',
  'Mercado Pago',
];

function buildDesarrolloPageCopy(locale: Locale): DesarrolloPageCopy {
  if (locale === 'en') {
    return {
      breadcrumbs: {
        homeLabel: 'Home',
        homeHref: localePath(locale, '/'),
        currentLabel: 'Development',
      },
      meta: {
        title: 'Development - Anto | Stack and Architecture',
        description:
          'Full-stack architecture, conversational AI, and real-time messaging built for reliable everyday use.',
        openGraphTitle: 'Development - Anto | Technology Stack',
        openGraphDescription:
          'React Native · Next.js · Node.js · MongoDB · OpenAI — how Anto is engineered.',
        canonicalPath: CANONICAL_PATH,
      },
      hero: {
        badge: 'Production stack',
        title: 'The engineering behind Anto',
        subtitle:
          'Full-stack architecture, conversational AI, and real-time messaging built for reliable everyday use.',
        stackLine: 'React Native (Expo) → Express.js / Socket.IO → MongoDB → OpenAI',
        highlightTechs: heroHighlightTechs,
      },
      architecture: {
        sectionTitle: 'Layered architecture',
        intro:
          'Mobile and web clients, Node API with WebSockets, AI pipeline with session context, MongoDB and Redis.',
        layers: architectureLayersEn,
      },
      process: {
        sectionTitle: 'Build pipeline',
        sectionSubtitle: 'From the repo to production (Vercel, Render, EAS, GitHub Actions).',
        steps: processStepsEn,
      },
      techStack: {
        title: 'Production technology stack',
        intro: 'Libraries and services that run the app, the API, and this site.',
        categories: techStackEn,
      },
      challenges: {
        sectionTitle: 'Challenges and solutions',
        challengeLabel: 'Challenge:',
        solutionLabel: 'Solution:',
        items: challengesEn,
      },
      metrics: {
        sectionTitle: 'Development Metrics',
        items: metricsEn,
      },
      developer: {
        sectionTitle: 'Who builds it',
        name: 'Marcelo Ull Marambio',
        bio: 'Full-stack engineer: React Native/Expo, Next.js, Node.js, MongoDB, Socket.IO, and OpenAI integrations.',
        email: DEVELOPER_EMAIL,
        githubAriaLabel: 'Marcelo Ull Marambio on GitHub',
        githubLabel: 'GitHub',
        githubHref: GITHUB_PROFILE,
        linkedinAriaLabel: 'Marcelo Ull Marambio on LinkedIn',
        linkedinLabel: 'LinkedIn',
        linkedinHref: LINKEDIN_PROFILE,
      },
      cta: {
        title: 'If you have a question about how Anto is built, write to me.',
        description: '',
        contactLabel: 'Contact',
        contactHref: localePath(locale, '/contacto'),
        emailLabel: 'Direct Email',
        emailHref: `mailto:${DEVELOPER_EMAIL}`,
      },
    };
  }

  if (locale === 'pt') {
    return {
      breadcrumbs: {
        homeLabel: 'Início',
        homeHref: localePath(locale, '/'),
        currentLabel: 'Desenvolvimento',
      },
      meta: {
        title: 'Desenvolvimento - Anto | Stack e arquitetura',
        description:
          'Arquitetura full-stack, IA conversacional e mensagens em tempo real, pensadas para um uso confiável no dia a dia.',
        openGraphTitle: 'Desenvolvimento - Anto | Stack tecnológico',
        openGraphDescription:
          'React Native · Next.js · Node.js · MongoDB · OpenAI — assim a Anto é construída.',
        canonicalPath: CANONICAL_PATH,
      },
      hero: {
        badge: 'Stack em produção',
        title: 'A engenharia por trás da Anto',
        subtitle:
          'Arquitetura full-stack, IA conversacional e mensagens em tempo real, pensadas para um uso confiável no dia a dia.',
        stackLine: 'React Native (Expo) → Express.js / Socket.IO → MongoDB → OpenAI',
        highlightTechs: heroHighlightTechs,
      },
      architecture: {
        sectionTitle: 'Arquitetura em camadas',
        intro:
          'Clientes móvel e web, API Node com WebSockets, pipeline de IA com contexto de sessão, MongoDB e Redis.',
        layers: architectureLayersPt,
      },
      process: {
        sectionTitle: 'Pipeline de construção',
        sectionSubtitle: 'Do repositório à produção (Vercel, Render, EAS, GitHub Actions).',
        steps: processStepsPt,
      },
      techStack: {
        title: 'Stack tecnológico em produção',
        intro: 'Bibliotecas e serviços que movem o aplicativo, a API e este site.',
        categories: techStackPt,
      },
      challenges: {
        sectionTitle: 'Desafios e soluções',
        challengeLabel: 'Desafio:',
        solutionLabel: 'Solução:',
        items: challengesPt,
      },
      metrics: {
        sectionTitle: 'Métricas de desenvolvimento',
        items: metricsPt,
      },
      developer: {
        sectionTitle: 'Quem constrói',
        name: 'Marcelo Ull Marambio',
        bio: 'Engenheiro full-stack: React Native/Expo, Next.js, Node.js, MongoDB, Socket.IO e integrações com a OpenAI.',
        email: DEVELOPER_EMAIL,
        githubAriaLabel: 'Marcelo Ull Marambio no GitHub',
        githubLabel: 'GitHub',
        githubHref: GITHUB_PROFILE,
        linkedinAriaLabel: 'Marcelo Ull Marambio no LinkedIn',
        linkedinLabel: 'LinkedIn',
        linkedinHref: LINKEDIN_PROFILE,
      },
      cta: {
        title: 'Se você tem uma dúvida sobre como a Anto é construída, escreva para mim.',
        description: '',
        contactLabel: 'Contato',
        contactHref: localePath(locale, '/contacto'),
        emailLabel: 'E-mail direto',
        emailHref: `mailto:${DEVELOPER_EMAIL}`,
      },
    };
  }

  if (locale === 'fr') {
    return {
      breadcrumbs: {
        homeLabel: 'Accueil',
        homeHref: localePath(locale, '/'),
        currentLabel: 'Développement',
      },
      meta: {
        title: 'Développement - anto | Stack et architecture',
        description:
          'Architecture full-stack, IA conversationnelle et messagerie en temps réel, pensées pour un usage fiable au quotidien.',
        openGraphTitle: 'Développement - anto | Stack technologique',
        openGraphDescription:
          'React Native · Next.js · Node.js · MongoDB · OpenAI — comment anto est construit.',
        canonicalPath: CANONICAL_PATH,
      },
      hero: {
        badge: 'Stack en production',
        title: 'L’ingénierie derrière anto',
        subtitle:
          'Architecture full-stack, IA conversationnelle et messagerie en temps réel, pensées pour un usage fiable au quotidien.',
        stackLine: 'React Native (Expo) → Express.js / Socket.IO → MongoDB → OpenAI',
        highlightTechs: heroHighlightTechs,
      },
      architecture: {
        sectionTitle: 'Architecture en couches',
        intro:
          'Clients mobile et web, API Node avec WebSockets, pipeline IA avec contexte de session, MongoDB et Redis.',
        layers: architectureLayersFr,
      },
      process: {
        sectionTitle: 'Pipeline de construction',
        sectionSubtitle: 'Du dépôt à la production (Vercel, Render, EAS, GitHub Actions).',
        steps: processStepsFr,
      },
      techStack: {
        title: 'Stack technologique en production',
        intro: 'Bibliothèques et services qui font tourner l’app, l’API et ce site.',
        categories: techStackFr,
      },
      challenges: {
        sectionTitle: 'Défis et solutions',
        challengeLabel: 'Défi :',
        solutionLabel: 'Solution :',
        items: challengesFr,
      },
      metrics: {
        sectionTitle: 'Métriques de développement',
        items: metricsFr,
      },
      developer: {
        sectionTitle: 'Qui le construit',
        name: 'Marcelo Ull Marambio',
        bio: 'Ingénieur full-stack : React Native/Expo, Next.js, Node.js, MongoDB, Socket.IO et intégrations OpenAI.',
        email: DEVELOPER_EMAIL,
        githubAriaLabel: 'Marcelo Ull Marambio sur GitHub',
        githubLabel: 'GitHub',
        githubHref: GITHUB_PROFILE,
        linkedinAriaLabel: 'Marcelo Ull Marambio sur LinkedIn',
        linkedinLabel: 'LinkedIn',
        linkedinHref: LINKEDIN_PROFILE,
      },
      cta: {
        title: 'Si tu as une question sur comment anto est construit, écris-moi.',
        description: '',
        contactLabel: 'Contact',
        contactHref: localePath(locale, '/contacto'),
        emailLabel: 'E-mail direct',
        emailHref: `mailto:${DEVELOPER_EMAIL}`,
      },
    };
  }

  return {
    breadcrumbs: {
      homeLabel: 'Inicio',
      homeHref: localePath(locale, '/'),
      currentLabel: 'Desarrollo',
    },
    meta: {
      title: 'Desarrollo - Anto | Stack y arquitectura',
      description:
        'Arquitectura full-stack, IA conversacional y mensajería en tiempo real pensadas para un uso fiable en el día a día.',
      openGraphTitle: 'Desarrollo - Anto | Stack tecnológico',
      openGraphDescription:
        'React Native · Next.js · Node.js · MongoDB · OpenAI — así está construido Anto.',
      canonicalPath: CANONICAL_PATH,
    },
    hero: {
      badge: 'Stack en producción',
      title: 'La ingeniería detrás de Anto',
      subtitle:
        'Arquitectura full-stack, IA conversacional y mensajería en tiempo real pensadas para un uso fiable en el día a día.',
      stackLine: 'React Native (Expo) → Express.js / Socket.IO → MongoDB → OpenAI',
      highlightTechs: heroHighlightTechs,
    },
    architecture: {
      sectionTitle: 'Arquitectura en capas',
      intro:
        'Clientes móvil y web, API Node con WebSockets, pipeline de IA con contexto de sesión, persistencia MongoDB y Redis.',
      layers: architectureLayersEs,
    },
    process: {
      sectionTitle: 'Pipeline de construcción',
      sectionSubtitle: 'Del repo a producción (Vercel, Render, EAS, GitHub Actions).',
      steps: processStepsEs,
    },
    techStack: {
      title: 'Stack tecnológico en producción',
      intro: 'Librerías y servicios que mueven la app, la API y este sitio.',
      categories: techStackEs,
    },
    challenges: {
      sectionTitle: 'Desafíos y soluciones',
      challengeLabel: 'Desafío:',
      solutionLabel: 'Solución:',
      items: challengesEs,
    },
    metrics: {
      sectionTitle: 'Métricas de Desarrollo',
      items: metricsEs,
    },
    developer: {
      sectionTitle: 'Quién lo construye',
      name: 'Marcelo Ull Marambio',
      bio: 'Ingeniero full-stack: React Native/Expo, Next.js, Node.js, MongoDB, Socket.IO e integraciones OpenAI.',
      email: DEVELOPER_EMAIL,
      githubAriaLabel: 'GitHub de Marcelo Ull Marambio',
      githubLabel: 'GitHub',
      githubHref: GITHUB_PROFILE,
      linkedinAriaLabel: 'LinkedIn de Marcelo Ull Marambio',
      linkedinLabel: 'LinkedIn',
      linkedinHref: LINKEDIN_PROFILE,
    },
    cta: {
      title: 'Si tienes una duda sobre cómo está armado Anto, escríbeme.',
      description: '',
      contactLabel: 'Contactar',
      contactHref: localePath(locale, '/contacto'),
      emailLabel: 'Email Directo',
      emailHref: `mailto:${DEVELOPER_EMAIL}`,
    },
  };
}

export function getDesarrolloPageCopy(locale: Locale): DesarrolloPageCopy {
  if (locale === 'fr') return buildDesarrolloPageCopy('fr');
  const requestedLocale = locale;
  locale = resolveCopyLocale(locale);
  return withFrenchUrlFallback(requestedLocale, buildDesarrolloPageCopy(locale));
}

export function desarrolloPageMetadata(locale: Locale): Metadata {
  const contentLocale = locale === 'fr' ? 'fr' : resolveCopyLocale(locale);
  const { meta } = buildDesarrolloPageCopy(contentLocale);
  const alt =
    contentLocale === 'en'
      ? 'Hands holding a phone open to an unanswered chat, beside a notebook with handwritten questions'
      : contentLocale === 'pt'
        ? 'Mãos segurando um celular aberto num chat sem resposta e, ao lado, um caderno com perguntas escritas à mão'
        : contentLocale === 'fr'
          ? 'Mains tenant un téléphone ouvert sur un chat sans réponse, à côté d’un carnet avec des questions manuscrites'
          : 'Manos con el teléfono abierto a un chat sin respuesta y, al lado, un cuaderno con preguntas escritas a mano';
  return buildLocalizedPageMetadata(locale, meta.canonicalPath, {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.openGraphTitle,
      description: meta.openGraphDescription,
      images: [
        {
          url: getEditorialImagePath('thoughtLoop'),
          width: 1536,
          height: 1024,
          alt,
        },
      ],
    },
  });
}

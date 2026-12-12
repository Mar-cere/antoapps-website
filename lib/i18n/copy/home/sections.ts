import type { FeatureIconId, SecurityIconId } from '@/lib/types/feature-icons';
import { withFrenchUrlFallback, type Locale, type CopyLocale, resolveCopyLocale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/config';
import { getTrialCopy } from '@/lib/i18n/copy/trial';
import { PRICING_SAVINGS_PERCENT } from '@/lib/pricing/savings';

export type FeatureCard = {
  icon: FeatureIconId;
  title: string;
  description: string;
};

export type HowItWorksStep = {
  title: string;
  description: string;
};

export type StudyCard = {
  badge: string;
  title: string;
  authors: string;
  abstract: string;
  metrics: string[];
  linkText: string;
  href: string;
};

export type TechItem = {
  name: string;
  description: string;
};

export type TechCategory = {
  title: string;
  items: TechItem[];
};

export type SecurityCard = {
  icon: SecurityIconId;
  title: string;
  description: string;
  features: string[];
};

export type AIExplainedStep = {
  title: string;
  description: string;
  techBadges: string[];
};

export type HomeSectionsCopy = {
  features: {
    title: string;
    subtitle: string;
    cards: FeatureCard[];
  };
  howItWorks: {
    title: string;
    subtitle: string;
    steps: HowItWorksStep[];
    proTip: {
      title: string;
      description: string;
    };
  };
  appShowcase: {
    label: string;
    title: string;
    subtitle: string;
    description: string;
  };
  scienceBacked: {
    title: string;
    subtitle: string;
    studies: StudyCard[];
    cta: string;
    ctaHref: string;
  };
  technologies: {
    title: string;
    subtitle: string;
    categories: TechCategory[];
  };
  security: {
    title: string;
    subtitle: string;
    cards: SecurityCard[];
    cta: string;
    ctaHref: string;
  };
  aiExplained: {
    title: string;
    subtitle: string;
    steps: AIExplainedStep[];
    cta: string;
    ctaHref: string;
  };
  pricing: {
    title: string;
    subtitle: string;
    valueBanner: {
      label: string;
      highlight: string;
    };
  };
};

const sectionsCopy: Record<CopyLocale, (trialNote: string) => HomeSectionsCopy> = {
  es: (trialNote) => ({
    features: {
      title: 'Características Principales',
      subtitle: 'Desde el chat hasta el hub de técnicas y el grafo de insights — todo en la versión 1.5',
      cards: [
        {
          icon: 'ai',
          title: 'Asistente de IA',
          description:
            'Chat con memoria de temas recurrentes, sugerencias que persisten al reabrir y mejor manejo de mensajes breves o pensamientos difíciles. Modos de conversación y tono profesional.',
        },
        {
          icon: 'dashboard',
          title: 'Home personalizado',
          description:
            'Insight diario adaptado a ti, racha de ecosistema centrada en el chat y un panel de foco claro para empezar cada día con dirección.',
        },
        {
          icon: 'techniques',
          title: 'Hub de técnicas',
          description:
            'Catálogo completo de técnicas terapéuticas en la navegación: acceso rápido, lienzo ABC interactivo y conexión directa con el grafo de insights.',
        },
        {
          icon: 'insights',
          title: 'Grafo e informes',
          description:
            'Visualiza patrones, «lo que te ayuda» navegable, informes observacionales accionables y WAI post-sesión (alianza terapéutica en 4 ejes).',
        },
        {
          icon: 'scales',
          title: 'Escalas PHQ-9 y GAD-7',
          description:
            'Cuestionarios opcionales de autoobservación para depresión y ansiedad; muestran tendencias e historial, sin diagnóstico ni reemplazo de un profesional.',
        },
        {
          icon: 'protocols',
          title: 'Hub de ejercicios',
          description:
            'En el hub hay ejercicios (TCC, ABC, mindfulness) para cuando hablar no alcanza. No es tratamiento ni reemplaza a un profesional.',
        },
        {
          icon: 'tasks',
          title: 'Tareas y hábitos unificados',
          description:
            'Una sola pantalla para tu rutina terapéutica: recordatorios, Pomodoro al enfocar una tarea y copy orientado al bienestar.',
        },
        {
          icon: 'crisis',
          title: 'Si estás en crisis',
          description:
            'Líneas de ayuda, contactos de emergencia y recursos de apoyo. No reemplaza servicios de urgencia.',
        },
        {
          icon: 'language',
          title: 'Bilingüe y sesión persistente',
          description:
            'App en español e inglés. Vuelve sin reingresar contraseña en cada apertura gracias a sesión persistente y refresh automático de JWT.',
        },
      ],
    },
    howItWorks: {
      title: 'Cómo Funciona',
      subtitle:
        'En solo 4 pasos simples, comienza tu camino al bienestar. Anto está diseñado para ser intuitivo y accesible, sin importar tu nivel de experiencia con tecnología.',
      steps: [
        {
          title: 'Descarga la App',
          description:
            'Disponible gratis en App Store y Google Play. La descarga es rápida (menos de 40MB) y la instalación toma menos de un minuto.',
        },
        {
          title: 'Crea tu Perfil',
          description:
            'Configura tu perfil de forma privada en menos de 2 minutos. Solo necesitas un email y puedes empezar. Las conversaciones viajan cifradas entre tu teléfono y nuestros servidores. Solo tú accedes a tu cuenta.',
        },
        {
          title: 'Comienza a Chatear',
          description:
            'Inicia una conversación con nuestro asistente AI que entiende tus emociones. Puedes escribir libremente, hacer preguntas, o usar nuestras guías de conversación sugeridas.',
        },
        {
          title: 'Recibe Apoyo Personalizado',
          description:
            'Obtén respuestas adaptadas, herramientas de bienestar y seguimiento continuo. El sistema aprende de cada interacción para ofrecerte un apoyo cada vez más personalizado.',
        },
      ],
      proTip: {
        title: 'Consejo',
        description:
          'Para obtener los mejores resultados, usa Anto con regularidad. El asistente aprende más sobre ti con cada conversación y puede ofrecerte orientación cada vez más precisa.',
      },
    },
    appShowcase: {
      label: 'Más que un chat',
      title: 'Tu bienestar,\norganizado.',
      subtitle: 'Hábitos, pendientes y seguimiento emocional en un solo lugar.',
      description:
        'El panel de inicio te muestra tu progreso, tareas y estado emocional sin perder el foco en lo que importa.',
    },
    scienceBacked: {
      title: 'Respaldado por Ciencia',
      subtitle:
        'Anto está respaldado por estudios científicos publicados en revistas reconocidas internacionalmente',
      studies: [
        {
          badge: '📄 JMIR Mental Health',
          title: 'Efectividad de Chatbots Terapéuticos',
          authors: 'Fitzpatrick et al. (2017)',
          abstract:
            'Estudio controlado aleatorizado que demostró reducciones significativas en síntomas de depresión y ansiedad con chatbots basados en terapia cognitivo-conductual.',
          metrics: ['RCT', '70 participantes'],
          linkText: 'Ver Estudio Completo →',
          href: 'https://www.jmir.org/2017/6/e19/',
        },
        {
          badge: '📊 World Psychiatry',
          title: 'Meta-Análisis de Apps Móviles',
          authors: 'Firth et al. (2019)',
          abstract:
            'Meta-análisis de 83 estudios confirma que las intervenciones digitales son efectivas para reducir síntomas de depresión y ansiedad.',
          metrics: ['Meta-análisis', '83 estudios'],
          linkText: 'Ver Estudio Completo →',
          href: 'https://onlinelibrary.wiley.com/doi/10.1002/wps.20673',
        },
        {
          badge: '🔬 npj Digital Medicine',
          title: 'Chatbots de IA en Salud Mental',
          authors: 'Vaidyam et al. (2022)',
          abstract:
            'Revisión que analiza la efectividad de chatbots de IA, concluyendo que son herramientas valiosas para apoyo emocional y detección temprana.',
          metrics: ['Nature', 'Revisión'],
          linkText: 'Ver Estudio Completo →',
          href: 'https://www.nature.com/articles/s41746-022-00642-8',
        },
      ],
      cta: 'Ver todos los estudios científicos →',
      ctaHref: localePath('es', '/investigacion'),
    },
    technologies: {
      title: 'Stack Tecnológico Moderno',
      subtitle:
        'Tecnologías de vanguardia (2025) seleccionadas por su rendimiento, escalabilidad y ecosistema activo',
      categories: [
        {
          title: 'Inteligencia Artificial',
          items: [
            { name: 'OpenAI GPT-5.4 Mini', description: 'API principal para conversaciones inteligentes' },
            { name: 'NLP Processing', description: 'Procesamiento de lenguaje natural' },
            { name: 'Sentiment Analysis', description: 'Análisis emocional en tiempo real' },
          ],
        },
        {
          title: 'Frontend',
          items: [
            { name: 'React Native', description: 'Framework multiplataforma iOS/Android' },
            { name: 'Expo SDK', description: 'Desarrollo y deployment rápido' },
            { name: 'React Navigation', description: 'Navegación fluida' },
          ],
        },
        {
          title: 'Backend',
          items: [
            { name: 'Node.js', description: 'Runtime JavaScript' },
            { name: 'Express.js', description: 'Framework web' },
            { name: 'MongoDB', description: 'Base de datos NoSQL' },
            { name: 'Socket.IO', description: 'WebSockets en tiempo real' },
          ],
        },
        {
          title: 'Seguridad',
          items: [
            { name: 'JWT', description: 'Autenticación segura' },
            { name: 'bcrypt', description: 'Hashing de contraseñas' },
            { name: 'Helmet.js', description: 'Headers de seguridad' },
          ],
        },
        {
          title: 'Integraciones',
          items: [
            { name: 'Mercado Pago', description: 'Procesamiento de pagos' },
            { name: 'SendGrid', description: 'Emails transaccionales' },
            { name: 'OpenAI API', description: 'IA conversacional' },
          ],
        },
      ],
    },
    security: {
      title: 'Cómo cuidamos lo que escribes',
      subtitle:
        'Las conversaciones viajan cifradas entre tu teléfono y nuestros servidores. Solo tú accedes a tu cuenta. Anto y el modelo leen el texto para prestar el servicio.',
      cards: [
        {
          icon: 'encryption',
          title: 'Tránsito',
          description:
            'El tráfico entre tu dispositivo y los servidores va por HTTPS (TLS).',
          features: [
            'HTTPS (TLS) en el camino',
            'No es cifrado de extremo a extremo',
          ],
        },
        {
          icon: 'compliance',
          title: 'Cuenta',
          description:
            'El hilo se guarda en tu cuenta, en nuestros servidores. Solo tú accedes a ella.',
          features: [
            'En tu cuenta',
            'Solo tú accedes a ella',
          ],
        },
        {
          icon: 'auth',
          title: 'Quién lee',
          description:
            'Tú, al iniciar sesión. Anto y el modelo, para responderte. No vendemos el hilo.',
          features: [
            'Tú, Anto y el modelo',
            'El modelo procesa el texto',
            'Sin venta a terceros ni anuncios',
          ],
        },
      ],
      cta: 'Cómo cuidamos lo que escribes',
      ctaHref: localePath('es', '/seguridad'),
    },
    aiExplained: {
      title: 'Cómo Funciona Nuestra Inteligencia Artificial',
      subtitle:
        'Tecnología de vanguardia diseñada específicamente para entender y responder a las emociones humanas',
      steps: [
        {
          title: 'Integración con OpenAI API',
          description:
            'Conexión directa con GPT-5.4 Mini mediante API REST. Prioriza un tono profesional y práctico (orientación y micro-pasos; no sustituye terapia clínica). Las conversaciones se guardan para dar continuidad entre sesiones.',
          techBadges: ['OpenAI GPT-5.4 Mini', 'MongoDB', 'NLP'],
        },
        {
          title: 'Recursos en momentos difíciles',
          description:
            'Líneas de ayuda y, si el usuario lo configura, aviso a contactos de confianza vía Twilio (WhatsApp/SMS) y SendGrid. No reemplaza servicios de urgencia.',
          techBadges: ['Análisis de Patrones', 'Twilio', 'SendGrid'],
        },
        {
          title: 'Motor de apoyo estructurado',
          description:
            'Según el contexto de cada conversación, el sistema sugiere ejercicios del hub (TCC, ABC, mindfulness). No es tratamiento ni reemplaza a un profesional.',
          techBadges: ['Automatizado', 'Basado en Evidencia', 'Contextual'],
        },
        {
          title: 'Comunicación en Tiempo Real',
          description:
            'WebSockets con Socket.IO para respuestas en menos de 2,5 segundos. El backend Node.js consulta el historial en MongoDB antes de generar cada respuesta.',
          techBadges: ['Socket.IO', 'WebSockets', 'Tiempo Real'],
        },
      ],
      cta: 'Ver detalles técnicos completos →',
      ctaHref: localePath('es', '/desarrollo'),
    },
    pricing: {
      title: 'Planes y Precios',
      subtitle: `Elige la duración que mejor se adapte a tus necesidades. Todos los planes incluyen acceso completo a la app. ${trialNote}`,
      valueBanner: {
        label: 'Mejor valor',
        highlight:
          `Los planes de mayor duración ofrecen hasta un ${PRICING_SAVINGS_PERCENT.year}% de ahorro. Todas las funcionalidades están incluidas.`,
      },
    },
  }),
  en: (trialNote) => ({
    features: {
      title: 'Key Features',
      subtitle: 'From chat to the techniques hub and insights graph — all in version 1.5',
      cards: [
        {
          icon: 'ai',
          title: 'AI assistant',
          description:
            'Chat with recurring topic memory, suggestions that persist when you reopen, and better handling of short messages or difficult thoughts. Conversation modes and a professional tone.',
        },
        {
          icon: 'dashboard',
          title: 'Personalised home',
          description:
            'Daily insight tailored to you, a chat-centered ecosystem streak, and a clear focus panel to start each day with direction.',
        },
        {
          icon: 'techniques',
          title: 'Techniques hub',
          description:
            'Full catalog of therapeutic techniques in navigation: quick access, interactive ABC canvas, and direct connection to the insights graph.',
        },
        {
          icon: 'insights',
          title: 'Graph and reports',
          description:
            'Visualise patterns, navigable "what helps you", actionable observational reports, and post-session WAI (therapeutic alliance across 4 axes).',
        },
        {
          icon: 'scales',
          title: 'PHQ-9 and GAD-7 scales',
          description:
            'Optional self-observation questionnaires for depression and anxiety; they show trends and history, with no diagnosis and no substitute for a professional.',
        },
        {
          icon: 'protocols',
          title: 'Exercise hub',
          description:
            'The hub has exercises (CBT, ABC, mindfulness) for when talking is not enough. It is not treatment and does not replace a professional.',
        },
        {
          icon: 'tasks',
          title: 'Unified tasks and habits',
          description:
            'One screen for your therapeutic routine: reminders, Pomodoro when focusing a task, and wellbeing-oriented copy.',
        },
        {
          icon: 'crisis',
          title: 'If you are in crisis',
          description:
            'Helplines, emergency contacts, and support resources. It does not replace emergency services.',
        },
        {
          icon: 'language',
          title: 'Bilingual and persistent session',
          description:
            'App in Spanish and English. Return without re-entering your password each time thanks to persistent session and automatic JWT refresh.',
        },
      ],
    },
    howItWorks: {
      title: 'How It Works',
      subtitle:
        'In just 4 simple steps, begin your path to wellbeing. Anto is designed to be intuitive and accessible, regardless of your experience with technology.',
      steps: [
        {
          title: 'Download the App',
          description:
            'Available free on the App Store and Google Play. The download is quick (under 40MB) and installation takes less than a minute.',
        },
        {
          title: 'Create Your Profile',
          description:
            'Set up your profile privately in under 2 minutes. You only need an email to get started. Conversations travel encrypted between your phone and our servers. Only you can access your account.',
        },
        {
          title: 'Start Chatting',
          description:
            'Start a conversation with our AI assistant that understands your emotions. You can write freely, ask questions, or use our suggested conversation guides.',
        },
        {
          title: 'Receive Personalised Support',
          description:
            'Get tailored responses, wellbeing tools, and ongoing tracking. The system learns from each interaction to offer increasingly personalised support.',
        },
      ],
      proTip: {
        title: 'Tip',
        description:
          'For the best results, use Anto regularly. The assistant learns more about you with each conversation and can offer increasingly precise guidance.',
      },
    },
    appShowcase: {
      label: 'More than a chat',
      title: 'Your wellbeing,\norganized.',
      subtitle: 'Habits, tasks, and emotional tracking in one place.',
      description:
        'The home dashboard shows your progress, tasks, and emotional state without losing focus on what matters.',
    },
    scienceBacked: {
      title: 'Backed by Science',
      subtitle:
        'Anto is supported by scientific studies published in internationally recognised journals',
      studies: [
        {
          badge: '📄 JMIR Mental Health',
          title: 'Effectiveness of Therapeutic Chatbots',
          authors: 'Fitzpatrick et al. (2017)',
          abstract:
            'Randomised controlled trial demonstrating significant reductions in depression and anxiety symptoms with cognitive behavioural therapy-based chatbots.',
          metrics: ['RCT', '70 participants'],
          linkText: 'View Full Study →',
          href: 'https://www.jmir.org/2017/6/e19/',
        },
        {
          badge: '📊 World Psychiatry',
          title: 'Meta-Analysis of Mobile Apps',
          authors: 'Firth et al. (2019)',
          abstract:
            'Meta-analysis of 83 studies confirms that digital interventions are effective for reducing depression and anxiety symptoms.',
          metrics: ['Meta-analysis', '83 studies'],
          linkText: 'View Full Study →',
          href: 'https://onlinelibrary.wiley.com/doi/10.1002/wps.20673',
        },
        {
          badge: '🔬 npj Digital Medicine',
          title: 'AI Chatbots in Mental Health',
          authors: 'Vaidyam et al. (2022)',
          abstract:
            'Review analysing the effectiveness of AI chatbots, concluding they are valuable tools for emotional support and early detection.',
          metrics: ['Nature', 'Review'],
          linkText: 'View Full Study →',
          href: 'https://www.nature.com/articles/s41746-022-00642-8',
        },
      ],
      cta: 'View all scientific studies →',
      ctaHref: localePath('en', '/investigacion'),
    },
    technologies: {
      title: 'Modern Technology Stack',
      subtitle:
        'Cutting-edge technologies (2025) selected for performance, scalability, and an active ecosystem',
      categories: [
        {
          title: 'Artificial Intelligence',
          items: [
            { name: 'OpenAI GPT-5.4 Mini', description: 'Primary API for intelligent conversations' },
            { name: 'NLP Processing', description: 'Natural language processing' },
            { name: 'Sentiment Analysis', description: 'Real-time emotional analysis' },
          ],
        },
        {
          title: 'Frontend',
          items: [
            { name: 'React Native', description: 'Cross-platform iOS/Android framework' },
            { name: 'Expo SDK', description: 'Rapid development and deployment' },
            { name: 'React Navigation', description: 'Smooth navigation' },
          ],
        },
        {
          title: 'Backend',
          items: [
            { name: 'Node.js', description: 'JavaScript runtime' },
            { name: 'Express.js', description: 'Web framework' },
            { name: 'MongoDB', description: 'NoSQL database' },
            { name: 'Socket.IO', description: 'Real-time WebSockets' },
          ],
        },
        {
          title: 'Security',
          items: [
            { name: 'JWT', description: 'Secure authentication' },
            { name: 'bcrypt', description: 'Password hashing' },
            { name: 'Helmet.js', description: 'Security headers' },
          ],
        },
        {
          title: 'Integrations',
          items: [
            { name: 'Mercado Pago', description: 'Payment processing' },
            { name: 'SendGrid', description: 'Transactional emails' },
            { name: 'OpenAI API', description: 'Conversational AI' },
          ],
        },
      ],
    },
    security: {
      title: 'How we care for what you write',
      subtitle:
        'Conversations travel encrypted between your phone and our servers. Only you can access your account. Anto and the model read the text to provide the service.',
      cards: [
        {
          icon: 'encryption',
          title: 'In transit',
          description:
            'Traffic between your device and the servers goes over HTTPS (TLS).',
          features: [
            'HTTPS (TLS) on the path',
            'Not end-to-end encryption',
          ],
        },
        {
          icon: 'compliance',
          title: 'Account',
          description:
            'The thread is kept in your account, on our servers. Only you can access it.',
          features: [
            'In your account',
            'Only you can access it',
          ],
        },
        {
          icon: 'auth',
          title: 'Who reads',
          description:
            'You, when you sign in. Anto and the model, to reply. We do not sell the thread.',
          features: [
            'You, Anto, and the model',
            'The model processes the text',
            'No third-party sales or ads',
          ],
        },
      ],
      cta: 'How we care for what you write',
      ctaHref: localePath('en', '/seguridad'),
    },
    aiExplained: {
      title: 'How Our Artificial Intelligence Works',
      subtitle:
        'Cutting-edge technology designed specifically to understand and respond to human emotions',
      steps: [
        {
          title: 'OpenAI API Integration',
          description:
            'Direct connection to GPT-5.4 Mini via REST API. Prioritises a professional, practical tone (guidance and micro-steps; not a substitute for clinical therapy). Conversations are stored to maintain continuity between sessions.',
          techBadges: ['OpenAI GPT-5.4 Mini', 'MongoDB', 'NLP'],
        },
        {
          title: 'Resources in hard moments',
          description:
            'Helplines and, if the user sets them up, notices to trusted contacts via Twilio (WhatsApp/SMS) and SendGrid. It does not replace emergency services.',
          techBadges: ['Pattern Analysis', 'Twilio', 'SendGrid'],
        },
        {
          title: 'Structured support engine',
          description:
            'Based on each conversation, the system suggests hub exercises (CBT, ABC, mindfulness). It is not treatment and does not replace a professional.',
          techBadges: ['Automated', 'Evidence-Based', 'Contextual'],
        },
        {
          title: 'Real-Time Communication',
          description:
            'WebSockets with Socket.IO for responses in under 2.5 seconds. The Node.js backend reads history from MongoDB before generating each reply.',
          techBadges: ['Socket.IO', 'WebSockets', 'Real-Time'],
        },
      ],
      cta: 'View full technical details →',
      ctaHref: localePath('en', '/desarrollo'),
    },
    pricing: {
      title: 'Plans and Pricing',
      subtitle: `Choose the duration that best fits your needs. All plans include full access to the app. ${trialNote}`,
      valueBanner: {
        label: 'Best value',
        highlight:
          `Longer plans offer up to ${PRICING_SAVINGS_PERCENT.year}% savings. All features are included.`,
      },
    },
  }),
  pt: (trialNote) => ({
    features: {
      title: 'Funcionalidades principais',
      subtitle: 'Do chat ao hub de técnicas e ao grafo de insights — tudo na versão 1.5',
      cards: [
        {
          icon: 'ai',
          title: 'Assistente de IA',
          description:
            'Chat com memória de temas recorrentes, sugestões que continuam ao reabrir e melhor manejo de mensagens curtas ou pensamentos difíceis. Modos de conversa e tom profissional.',
        },
        {
          icon: 'dashboard',
          title: 'Início personalizado',
          description:
            'Insight diário adaptado a você, sequência do ecossistema centrada no chat e um painel de foco claro para começar cada dia com direção.',
        },
        {
          icon: 'techniques',
          title: 'Hub de técnicas',
          description:
            'Catálogo completo de técnicas terapêuticas na navegação: acesso rápido, quadro ABC interativo e conexão direta com o grafo de insights.',
        },
        {
          icon: 'insights',
          title: 'Grafo e relatórios',
          description:
            'Veja padrões, «o que ajuda você» navegável, relatórios observacionais acionáveis e WAI pós-sessão (aliança terapêutica em 4 eixos).',
        },
        {
          icon: 'scales',
          title: 'Escalas PHQ-9 e GAD-7',
          description:
            'Questionários opcionais de auto-observação para depressão e ansiedade; mostram tendências e histórico, sem diagnóstico nem substituição de um profissional.',
        },
        {
          icon: 'protocols',
          title: 'Hub de exercícios',
          description:
            'No hub há exercícios (TCC, ABC, mindfulness) para quando falar não basta. Não é tratamento nem substitui um profissional.',
        },
        {
          icon: 'tasks',
          title: 'Tarefas e hábitos unificados',
          description:
            'Uma só tela para a sua rotina terapêutica: lembretes, Pomodoro ao focar uma tarefa e textos orientados ao cuidado.',
        },
        {
          icon: 'crisis',
          title: 'Se você estiver em crise',
          description:
            'Linhas de ajuda, contatos de emergência e recursos de apoio. Não substitui serviços de urgência.',
        },
        {
          icon: 'language',
          title: 'Bilíngue e sessão persistente',
          description:
            'O aplicativo está em espanhol e inglês. O site, em português. Volte sem digitar a senha a cada abertura, com sessão persistente e renovação automática do JWT.',
        },
      ],
    },
    howItWorks: {
      title: 'Como funciona',
      subtitle:
        'Em 4 passos simples, você começa. A Anto foi pensada para ser intuitiva e acessível, independente da sua familiaridade com tecnologia.',
      steps: [
        {
          title: 'Baixe o aplicativo',
          description:
            'Disponível grátis na App Store e no Google Play. Baixar é rápido (menos de 40MB) e a instalação leva menos de um minuto.',
        },
        {
          title: 'Crie o seu perfil',
          description:
            'Configure o perfil de forma privada em menos de 2 minutos. Só precisa de um e-mail para começar. As conversas viajam criptografadas entre seu celular e nossos servidores. Só você acessa sua conta.',
        },
        {
          title: 'Comece a conversar',
          description:
            'Inicie uma conversa com o assistente de IA, que entende as suas emoções. Você pode escrever com liberdade, fazer perguntas ou usar os guias de conversa sugeridos.',
        },
        {
          title: 'Receba um apoio pensado para você',
          description:
            'Respostas adaptadas, ferramentas de cuidado e acompanhamento contínuo. O sistema aprende com cada interação para oferecer um apoio cada vez mais personalizado.',
        },
      ],
      proTip: {
        title: 'Dica',
        description:
          'Para melhores resultados, use a Anto com regularidade. O assistente aprende mais sobre você a cada conversa e pode oferecer uma orientação cada vez mais precisa.',
      },
    },
    appShowcase: {
      label: 'Mais do que um chat',
      title: 'O seu cuidado,\norganizado.',
      subtitle: 'Hábitos, pendências e acompanhamento emocional num só lugar.',
      description:
        'O painel de início mostra o seu progresso, as tarefas e o estado emocional sem perder o foco no que importa.',
    },
    scienceBacked: {
      title: 'Com base na ciência',
      subtitle:
        'A Anto se apoia em estudos científicos publicados em revistas reconhecidas internacionalmente',
      studies: [
        {
          badge: '📄 JMIR Mental Health',
          title: 'Eficácia de agentes terapêuticos de conversa',
          authors: 'Fitzpatrick et al. (2017)',
          abstract:
            'Ensaio controlado randomizado que mostrou reduções significativas em sintomas de depressão e ansiedade com agentes de conversa baseados em terapia cognitivo-comportamental.',
          metrics: ['RCT', '70 participantes'],
          linkText: 'Ver estudo completo →',
          href: 'https://www.jmir.org/2017/6/e19/',
        },
        {
          badge: '📊 World Psychiatry',
          title: 'Meta-análise de aplicativos móveis',
          authors: 'Firth et al. (2019)',
          abstract:
            'Meta-análise de 83 estudos confirma que intervenções digitais são eficazes para reduzir sintomas de depressão e ansiedade.',
          metrics: ['Meta-análise', '83 estudos'],
          linkText: 'Ver estudo completo →',
          href: 'https://onlinelibrary.wiley.com/doi/10.1002/wps.20673',
        },
        {
          badge: '🔬 npj Digital Medicine',
          title: 'Agentes de IA na saúde mental',
          authors: 'Vaidyam et al. (2022)',
          abstract:
            'Revisão que analisa a eficácia de agentes de IA e conclui que são ferramentas valiosas para apoio emocional e detecção precoce.',
          metrics: ['Nature', 'Revisão'],
          linkText: 'Ver estudo completo →',
          href: 'https://www.nature.com/articles/s41746-022-00642-8',
        },
      ],
      cta: 'Ver todos os estudos científicos →',
      ctaHref: localePath('pt', '/investigacion'),
    },
    technologies: {
      title: 'Stack tecnológico atual',
      subtitle:
        'Tecnologias atuais (2025) escolhidas pelo desempenho, pela escala e por um ecossistema ativo',
      categories: [
        {
          title: 'Inteligência artificial',
          items: [
            { name: 'OpenAI GPT-5.4 Mini', description: 'API principal para conversas' },
            { name: 'NLP Processing', description: 'Processamento de linguagem natural' },
            { name: 'Sentiment Analysis', description: 'Análise emocional em tempo real' },
          ],
        },
        {
          title: 'Frontend',
          items: [
            { name: 'React Native', description: 'Framework multiplataforma iOS/Android' },
            { name: 'Expo SDK', description: 'Desenvolvimento e publicação rápida' },
            { name: 'React Navigation', description: 'Navegação fluida' },
          ],
        },
        {
          title: 'Backend',
          items: [
            { name: 'Node.js', description: 'Runtime JavaScript' },
            { name: 'Express.js', description: 'Framework web' },
            { name: 'MongoDB', description: 'Banco de dados NoSQL' },
            { name: 'Socket.IO', description: 'WebSockets em tempo real' },
          ],
        },
        {
          title: 'Segurança',
          items: [
            { name: 'JWT', description: 'Autenticação segura' },
            { name: 'bcrypt', description: 'Hash de senhas' },
            { name: 'Helmet.js', description: 'Cabeçalhos de segurança' },
          ],
        },
        {
          title: 'Integrações',
          items: [
            { name: 'Mercado Pago', description: 'Processamento de pagamentos' },
            { name: 'SendGrid', description: 'E-mails transacionais' },
            { name: 'OpenAI API', description: 'IA conversacional' },
          ],
        },
      ],
    },
    security: {
      title: 'Como cuidamos do que você escreve',
      subtitle:
        'As conversas viajam criptografadas entre seu celular e nossos servidores. Só você acessa sua conta. A Anto e o modelo leem o texto para prestar o serviço.',
      cards: [
        {
          icon: 'encryption',
          title: 'Trânsito',
          description: 'O tráfego entre o seu aparelho e os servidores vai por HTTPS (TLS).',
          features: ['HTTPS (TLS) no caminho', 'Não é criptografia de ponta a ponta'],
        },
        {
          icon: 'compliance',
          title: 'Conta',
          description: 'O fio fica na sua conta, nos nossos servidores. Só você acessa essa conta.',
          features: ['Na sua conta', 'Só você acessa essa conta'],
        },
        {
          icon: 'auth',
          title: 'Quem lê',
          description: 'Você, ao entrar. A Anto e o modelo, para responder. Não vendemos a conversa.',
          features: [
            'Você, a Anto e o modelo',
            'O modelo processa o texto',
            'Sem venda a terceiros nem anúncios',
          ],
        },
      ],
      cta: 'Como cuidamos do que você escreve',
      ctaHref: localePath('pt', '/seguridad'),
    },
    aiExplained: {
      title: 'Como funciona a nossa inteligência artificial',
      subtitle:
        'Tecnologia atual, pensada para entender e responder às emoções humanas',
      steps: [
        {
          title: 'Integração com a OpenAI API',
          description:
            'Conexão direta com o GPT-5.4 Mini via API REST. Prioriza um tom profissional e prático (orientação e micropassos; não substitui terapia clínica). As conversas ficam guardadas para dar continuidade entre sessões.',
          techBadges: ['OpenAI GPT-5.4 Mini', 'MongoDB', 'NLP'],
        },
        {
          title: 'Recursos em momentos difíceis',
          description:
            'Linhas de ajuda e, se o usuário configurar, aviso a contatos de confiança via Twilio (WhatsApp/SMS) e SendGrid. Não substitui serviços de urgência.',
          techBadges: ['Análise de padrões', 'Twilio', 'SendGrid'],
        },
        {
          title: 'Motor de apoio estruturado',
          description:
            'Conforme o contexto de cada conversa, o sistema sugere exercícios do hub (TCC, ABC, mindfulness). Não é tratamento nem substitui um profissional.',
          techBadges: ['Automatizado', 'Com base em evidência', 'Contextual'],
        },
        {
          title: 'Comunicação em tempo real',
          description:
            'WebSockets com Socket.IO para respostas em menos de 2,5 segundos. O backend Node.js consulta o histórico no MongoDB antes de gerar cada resposta.',
          techBadges: ['Socket.IO', 'WebSockets', 'Tempo real'],
        },
      ],
      cta: 'Ver detalhes técnicos completos →',
      ctaHref: localePath('pt', '/desarrollo'),
    },
    pricing: {
      title: 'Planos e preços',
      subtitle: `Escolha a duração que melhor combina com o que você precisa. Todos os planos incluem acesso completo ao aplicativo. ${trialNote}`,
      valueBanner: {
        label: 'Melhor valor',
        highlight:
          `Os planos mais longos oferecem até ${PRICING_SAVINGS_PERCENT.year}% de economia. Todas as funções estão incluídas.`,
      },
    },
  }),
};

export function getHomeSectionsCopy(locale: Locale): HomeSectionsCopy {
  const trial = getTrialCopy(locale);
  return withFrenchUrlFallback(locale, sectionsCopy[resolveCopyLocale(locale)](trial.pricingNote));
}

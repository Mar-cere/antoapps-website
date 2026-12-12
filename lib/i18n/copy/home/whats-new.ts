import { APP_VERSION, APP_VERSION_LABEL } from '@/lib/app-version';
import { type Locale, type CopyLocale, resolveCopyLocale, withFrenchUrlFallback } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/config';

export type WhatsNewItem = {
  icon: string;
  title: string;
  description: string;
};

export type WhatsNewCopy = {
  title: string;
  subtitle: string;
  versionBadge: string;
  footnote: string;
  items: WhatsNewItem[];
  cta: {
    changelogLabel: string;
    changelogHref: string;
    appLabel: string;
    appHref: string;
  };
};

const whatsNewCopy: Record<CopyLocale, WhatsNewCopy> = {
  es: {
    title: 'Novedades en Anto',
    subtitle: `Lo más reciente en la versión ${APP_VERSION}: una presencia más clara y un acompañamiento que sigue el hilo.`,
    versionBadge: APP_VERSION_LABEL,
    footnote:
      'Escalas PHQ-9/GAD-7, protocolos estructurados y detección de crisis siguen disponibles en Características.',
    items: [
      {
        icon: '🏠',
        title: 'Home y dashboard renovados',
        description:
          'Insight inicial personalizado, racha de ecosistema centrada en el chat y un panel de foco más claro para empezar el día.',
      },
      {
        icon: '🧰',
        title: 'Hub de técnicas terapéuticas',
        description:
          'Catálogo completo de técnicas en la navegación, acceso rápido, lienzo ABC interactivo y conexión con el grafo de insights.',
      },
      {
        icon: '✅',
        title: 'Tareas y hábitos unificados',
        description:
          'Una sola pantalla para organizar tu rutina, con tono de bienestar, Pomodoro al enfocar una tarea y copy más humano.',
      },
      {
        icon: '📊',
        title: 'Resumen e informe accionables',
        description:
          '«Lo que te ayuda» navegable, WAI post-sesión (alianza terapéutica) y memoria de temas recurrentes en el chat.',
      },
      {
        icon: '🔐',
        title: 'Sesión persistente y onboarding',
        description:
          'Vuelve a la app sin reingresar contraseña cada vez; onboarding rediseñado con beneficios, validación y tema claro/oscuro.',
      },
      {
        icon: '💬',
        title: 'Chat más robusto',
        description:
          'Sugerencias que persisten al reabrir, mejor manejo de pensamientos intrusivos y señales ampliadas (anhedonia, imagen corporal, bullying).',
      },
    ],
    cta: {
      changelogLabel: 'Ver historial completo →',
      changelogHref: localePath('es', '/changelog'),
      appLabel: 'Conocer la app →',
      appHref: localePath('es', '/app'),
    },
  },
  en: {
    title: 'What\'s New in Anto',
    subtitle: `The latest in version ${APP_VERSION}: a clearer presence and support that follows the thread.`,
    versionBadge: APP_VERSION_LABEL,
    footnote:
      'PHQ-9/GAD-7 scales, structured protocols, and crisis detection remain available in Features.',
    items: [
      {
        icon: '🏠',
        title: 'Renewed home and dashboard',
        description:
          'Personalized home insight, chat-centered ecosystem streak, and a clearer focus panel to start your day.',
      },
      {
        icon: '🧰',
        title: 'Therapeutic techniques hub',
        description:
          'Full techniques catalog in navigation, quick access, interactive ABC canvas, and connection to the insights graph.',
      },
      {
        icon: '✅',
        title: 'Unified tasks and habits',
        description:
          'One screen to organize your routine, with wellness tone, Pomodoro when focusing a task, and more human copy.',
      },
      {
        icon: '📊',
        title: 'Actionable summary and report',
        description:
          'Navigable "what helps you", post-session WAI (therapeutic alliance), and recurring topic memory in chat.',
      },
      {
        icon: '🔐',
        title: 'Persistent session and onboarding',
        description:
          'Return without re-entering your password every time; redesigned onboarding with benefits, validation, and light/dark theme.',
      },
      {
        icon: '💬',
        title: 'More robust chat',
        description:
          'Suggestions persist when reopening, better handling of intrusive thoughts, and expanded signals (anhedonia, body image, bullying).',
      },
    ],
    cta: {
      changelogLabel: 'View full history →',
      changelogHref: localePath('en', '/changelog'),
      appLabel: 'Explore the app →',
      appHref: localePath('en', '/app'),
    },
  },
  pt: {
    title: 'Novidades na Anto',
    subtitle: `O mais recente na versão ${APP_VERSION}: uma presença mais clara e um acompanhamento que segue o fio.`,
    versionBadge: APP_VERSION_LABEL,
    footnote:
      'Escalas PHQ-9/GAD-7, protocolos estruturados e detecção de crise continuam disponíveis em Funcionalidades.',
    items: [
      {
        icon: '🏠',
        title: 'Início e painel renovados',
        description:
          'Insight inicial personalizado, sequência do ecossistema centrada no chat e um painel de foco mais claro para começar o dia.',
      },
      {
        icon: '🧰',
        title: 'Hub de técnicas terapêuticas',
        description:
          'Catálogo completo de técnicas na navegação, acesso rápido, quadro ABC interativo e conexão com o grafo de insights.',
      },
      {
        icon: '✅',
        title: 'Tarefas e hábitos unificados',
        description:
          'Uma só tela para organizar a sua rotina, com tom de cuidado, Pomodoro ao focar uma tarefa e textos mais humanos.',
      },
      {
        icon: '📊',
        title: 'Resumo e relatório acionáveis',
        description:
          '«O que ajuda você» navegável, WAI pós-sessão (aliança terapêutica) e memória de temas recorrentes no chat.',
      },
      {
        icon: '🔐',
        title: 'Sessão persistente e onboarding',
        description:
          'Volte ao aplicativo sem digitar a senha toda vez; onboarding redesenhado com benefícios, validação e tema claro/escuro.',
      },
      {
        icon: '💬',
        title: 'Chat mais firme',
        description:
          'Sugestões que continuam ao reabrir, melhor manejo de pensamentos intrusivos e sinais ampliados (anedonia, imagem corporal, bullying).',
      },
    ],
    cta: {
      changelogLabel: 'Ver histórico completo →',
      changelogHref: localePath('pt', '/changelog'),
      appLabel: 'Conhecer o aplicativo →',
      appHref: localePath('pt', '/app'),
    },
  },
};

export function getWhatsNewCopy(locale: Locale): WhatsNewCopy {
  return withFrenchUrlFallback(locale, whatsNewCopy[resolveCopyLocale(locale)]);
}

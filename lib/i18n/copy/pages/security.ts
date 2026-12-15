import { resolveCopyLocale, withFrenchUrlFallback, localePath, type Locale } from '@/lib/i18n/config';
import { getEditorialImagePath } from '@/lib/assets/editorial-images';

const CANONICAL_PATH = '/seguridad';
const DEVELOPER_EMAIL = 'marcelo.ull@antoapps.com';
const SUPPORT_EMAIL = 'soporte@antoapps.com';
const CRISIS_LINES_HREF = 'https://findahelpline.com/';
const EDITORIAL_WIDTH = 1536;
const EDITORIAL_HEIGHT = 1024;

export type SecurityTake = {
  title: string;
  body: string;
};

export type SecurityFigure = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type SecurityPageCopy = {
  breadcrumbs: { homeLabel: string; homeHref: string; currentLabel: string };
  crumbAria: string;
  meta: {
    title: string;
    description: string;
    openGraphTitle: string;
    openGraphDescription: string;
    canonicalPath: string;
  };
  hero: {
    title: string;
  };
  pullQuote: string;
  reading: {
    title: string;
    paragraphs: readonly string[];
  };
  figure: SecurityFigure;
  takes: {
    title: string;
    items: readonly SecurityTake[];
  };
  limits: {
    title: string;
    body: string;
    crisisLinkLabel: string;
    crisisLinkHref: string;
    crisisExternalHint: string;
  };
  contact: {
    title: string;
    securityLead: string;
    securityEmail: string;
    dataLead: string;
    dataEmail: string;
    privacyPrefix: string;
    privacyLabel: string;
    privacyHref: string;
  };
};

function buildSecurityPageCopy(locale: Locale): SecurityPageCopy {
  const privacyHref = localePath(locale, '/privacidad');
  const figureSrc = getEditorialImagePath('morningPause');

  if (locale === 'en') {
    return {
      breadcrumbs: {
        homeLabel: 'Home',
        homeHref: localePath(locale, '/'),
        currentLabel: 'Security',
      },
      crumbAria: 'Breadcrumb',
      meta: {
        title: 'How we care for what you write | Encryption and limits - Anto',
        description:
          'Conversations are encrypted only in transit, between your phone and our servers. Does not diagnose or replace a therapist.',
        openGraphTitle: 'How we care for what you write - Anto',
        openGraphDescription:
          'Why the thread is read, how conversations travel encrypted to the servers, and who can access the account. Not a clinical service.',
        canonicalPath: CANONICAL_PATH,
      },
      hero: {
        title: 'How we care for what you write',
      },
      pullQuote:
        'Anto keeps the thread so you do not start from a blank page. That means reading what you write. It does not mean an audience.',
      reading: {
        title: 'Why it is read',
        paragraphs: [
          'To accompany you, Anto needs the words: to reply, remember what returns, and offer a next step. That is the promise of not starting over. Anto and the model read those words to provide the service.',
          'The thread is not sold. It is not used for ads.',
        ],
      },
      figure: {
        src: figureSrc,
        alt: 'Person seen from behind walking through a living room, phone in hand, window light',
        caption: 'The thread stays in your account. Not on a stage.',
        width: EDITORIAL_WIDTH,
        height: EDITORIAL_HEIGHT,
      },
      takes: {
        title: 'The path and the store',
        items: [
          {
            title: 'On the way',
            body: 'Traffic between your device and the servers goes over HTTPS (TLS). That protects the path. When it arrives, the service reads the text: this is not end-to-end encryption.',
          },
          {
            title: 'Stored',
            body: 'The thread is kept in your account, on our servers, so you do not start over. Only you can access that account.',
          },
          {
            title: 'Who reads',
            body: 'You, when you sign in. Anto and the model, to reply and remember. The model is an AI provider that processes the text.',
          },
          {
            title: 'Delete your account',
            body: 'You can delete your account and your data from the Anto app. You can also request it by email at soporte@antoapps.com. We will delete your information in accordance with our retention policies and legal requirements.',
          },
        ],
      },
      limits: {
        title: 'Limits',
        body: 'Anto does not diagnose or replace a therapist. If you are in crisis, seek emergency help in your country.',
        crisisLinkLabel: 'Emergency lines by country',
        crisisLinkHref: CRISIS_LINES_HREF,
        crisisExternalHint: 'Opens in a new tab',
      },
      contact: {
        title: 'Contact',
        securityLead: 'If you find a security issue, write to',
        securityEmail: DEVELOPER_EMAIL,
        dataLead:
          'You can delete your account and your data from the Anto app. You can also request it by email at',
        dataEmail: SUPPORT_EMAIL,
        privacyPrefix: 'The legal detail is in the',
        privacyLabel: 'privacy policy',
        privacyHref,
      },
    };
  }

  if (locale === 'pt') {
    return {
      breadcrumbs: {
        homeLabel: 'Início',
        homeHref: localePath(locale, '/'),
        currentLabel: 'Segurança',
      },
      crumbAria: 'Trilha de navegação',
      meta: {
        title: 'Como cuidamos do que você escreve | Criptografia e limites - Anto',
        description:
          'As conversas viajam criptografadas só em trânsito, entre o celular e os nossos servidores. Não diagnostica nem substitui um terapeuta.',
        openGraphTitle: 'Como cuidamos do que você escreve - Anto',
        openGraphDescription:
          'Por que o fio é lido, como as conversas viajam criptografadas até os servidores e quem acessa a conta. Não é um serviço clínico.',
        canonicalPath: CANONICAL_PATH,
      },
      hero: {
        title: 'Como cuidamos do que você escreve',
      },
      pullQuote:
        'A Anto guarda o fio para você não recomeçar em branco. Isso pede ler o que você escreve. Não pede uma plateia.',
      reading: {
        title: 'Por que é lido',
        paragraphs: [
          'Para acompanhar você, a Anto precisa do texto: responder, lembrar o que volta, oferecer um passo concreto. Essa é a promessa de não começar do zero. A Anto e o modelo leem essas palavras para prestar o serviço.',
          'O fio não é vendido. Não é usado para anúncios.',
        ],
      },
      figure: {
        src: figureSrc,
        alt: 'Pessoa de costas caminha pela sala com o celular na mão, luz da janela',
        caption: 'O fio fica na sua conta. Não num palco.',
        width: EDITORIAL_WIDTH,
        height: EDITORIAL_HEIGHT,
      },
      takes: {
        title: 'O caminho e o arquivo',
        items: [
          {
            title: 'No caminho',
            body: 'O tráfego entre o seu dispositivo e os servidores vai por HTTPS (TLS). Isso protege o trajeto. Ao chegar, o serviço lê o texto: não é criptografia de ponta a ponta.',
          },
          {
            title: 'Guardado',
            body: 'O fio fica na sua conta, nos nossos servidores, para você não começar do zero. Só você acessa essa conta.',
          },
          {
            title: 'Quem lê',
            body: 'Você, ao entrar. A Anto e o modelo, para responder e lembrar. O modelo é um provedor de IA que processa o texto.',
          },
          {
            title: 'Excluir a conta',
            body: 'Você pode excluir sua conta e seus dados pelo aplicativo Anto. Também pode solicitar isso por e-mail em soporte@antoapps.com. Excluiremos suas informações de acordo com nossas políticas de retenção e exigências legais.',
          },
        ],
      },
      limits: {
        title: 'Limites',
        body: 'A Anto não diagnostica nem substitui um terapeuta. Se você estiver em crise, procure ajuda de emergência no seu país.',
        crisisLinkLabel: 'Linhas de emergência por país',
        crisisLinkHref: CRISIS_LINES_HREF,
        crisisExternalHint: 'Abre numa nova aba',
      },
      contact: {
        title: 'Contato',
        securityLead: 'Se você encontrar uma falha de segurança, escreva para',
        securityEmail: DEVELOPER_EMAIL,
        dataLead:
          'Você pode excluir sua conta e seus dados pelo aplicativo Anto. Também pode solicitar isso por e-mail em',
        dataEmail: SUPPORT_EMAIL,
        privacyPrefix: 'O detalhe legal está na',
        privacyLabel: 'política de privacidade',
        privacyHref,
      },
    };
  }

  if (locale === 'fr') {
    return {
      breadcrumbs: {
        homeLabel: 'Accueil',
        homeHref: localePath(locale, '/'),
        currentLabel: 'Sécurité',
      },
      crumbAria: 'Fil d’Ariane',
      meta: {
        title: 'Comment on soigne ce que tu écris | Chiffrement et limites - anto',
        description:
          'Les conversations sont chiffrées uniquement en transit, entre ton téléphone et nos serveurs. N’établit pas de diagnostic et ne remplace pas un suivi professionnel.',
        openGraphTitle: 'Comment on soigne ce que tu écris - anto',
        openGraphDescription:
          'Pourquoi le fil est lu, comment les conversations voyagent chiffrées jusqu’aux serveurs et qui accède au compte. Ce n’est pas un service clinique.',
        canonicalPath: CANONICAL_PATH,
      },
      hero: {
        title: 'Comment on soigne ce que tu écris',
      },
      pullQuote:
        'anto garde le fil pour que tu ne recommences pas à zéro. Ça demande de lire ce que tu écris. Ça ne demande pas un public.',
      reading: {
        title: 'Pourquoi c’est lu',
        paragraphs: [
          'Pour t’accompagner, anto a besoin du texte : répondre, se souvenir de ce qui revient, offrir une prochaine étape. C’est la promesse de ne pas repartir de zéro. anto et le modèle lisent ces mots pour fournir le service.',
          'Le fil n’est pas vendu. Il n’est pas utilisé pour de la pub.',
        ],
      },
      figure: {
        src: figureSrc,
        alt: 'Personne de dos qui traverse le salon, téléphone à la main, lumière de fenêtre',
        caption: 'Le fil reste dans ton compte. Pas sur une scène.',
        width: EDITORIAL_WIDTH,
        height: EDITORIAL_HEIGHT,
      },
      takes: {
        title: 'Le trajet et le stockage',
        items: [
          {
            title: 'Sur le trajet',
            body: 'Le trafic entre ton appareil et les serveurs passe en HTTPS (TLS). Ça protège le chemin. À l’arrivée, le service lit le texte : le chiffrement ne couvre que le transit.',
          },
          {
            title: 'Conservé',
            body: 'Le fil est gardé dans ton compte, sur nos serveurs, pour que tu ne recommences pas à zéro. Seul toi accèdes à ce compte.',
          },
          {
            title: 'Qui lit',
            body: 'Toi, quand tu te connectes. anto et le modèle, pour répondre et se souvenir. Le modèle est un fournisseur d’IA qui traite le texte.',
          },
          {
            title: 'Supprimer ton compte',
            body: 'Tu peux supprimer ton compte et tes données depuis l’app anto. Tu peux aussi le demander par e-mail à soporte@antoapps.com. Nous supprimerons tes informations selon nos politiques de conservation et les exigences légales.',
          },
        ],
      },
      limits: {
        title: 'Limites',
        body: 'anto n’établit pas de diagnostic et ne remplace pas un suivi professionnel. Si tu es en crise, cherche de l’aide d’urgence dans ton pays.',
        crisisLinkLabel: 'Lignes d’urgence par pays',
        crisisLinkHref: CRISIS_LINES_HREF,
        crisisExternalHint: 'S’ouvre dans un nouvel onglet',
      },
      contact: {
        title: 'Contact',
        securityLead: 'Si tu trouves une faille de sécurité, écris à',
        securityEmail: DEVELOPER_EMAIL,
        dataLead:
          'Tu peux supprimer ton compte et tes données depuis l’app anto. Tu peux aussi le demander par e-mail à',
        dataEmail: SUPPORT_EMAIL,
        privacyPrefix: 'Le détail légal est dans la',
        privacyLabel: 'politique de confidentialité',
        privacyHref,
      },
    };
  }

  return {
    breadcrumbs: {
      homeLabel: 'Inicio',
      homeHref: localePath(locale, '/'),
      currentLabel: 'Seguridad',
    },
    crumbAria: 'Miga de pan',
    meta: {
      title: 'Cómo cuidamos lo que escribes | Cifrado y límites - Anto',
      description:
        'Las conversaciones viajan cifradas solo en tránsito, entre tu teléfono y nuestros servidores. No diagnostica ni sustituye a un terapeuta.',
      openGraphTitle: 'Cómo cuidamos lo que escribes - Anto',
      openGraphDescription:
        'Por qué se lee el hilo, cómo viajan cifradas las conversaciones hasta los servidores y quién accede a la cuenta. No es un servicio clínico.',
      canonicalPath: CANONICAL_PATH,
    },
    hero: {
      title: 'Cómo cuidamos lo que escribes',
    },
    pullQuote:
      'Anto guarda el hilo para no volver a empezar en blanco. Eso pide leer lo que escribes. No pide una audiencia.',
    reading: {
      title: 'Por qué se lee',
      paragraphs: [
        'Para acompañarte, Anto necesita el texto: responder, recordar lo que vuelve, ofrecer un siguiente paso. Esa es la promesa de no empezar de cero. Anto y el modelo leen esas palabras para prestar el servicio.',
        'El hilo no se vende. No se usa para anuncios.',
      ],
    },
    figure: {
      src: figureSrc,
      alt: 'Persona de espaldas camina por el salón con el teléfono en la mano, luz de ventana',
      caption: 'El hilo se queda en tu cuenta. No en un escenario.',
      width: EDITORIAL_WIDTH,
      height: EDITORIAL_HEIGHT,
    },
    takes: {
      title: 'El camino y el archivo',
      items: [
        {
          title: 'En el camino',
          body: 'El tráfico entre tu dispositivo y los servidores va por HTTPS (TLS). Eso protege el trayecto. Al llegar, el servicio lee el texto: no es cifrado de extremo a extremo.',
        },
        {
          title: 'Guardado',
          body: 'El hilo se guarda en tu cuenta, en nuestros servidores, para no empezar de cero. Solo tú accedes a esa cuenta.',
        },
        {
          title: 'Quién lee',
          body: 'Tú, al iniciar sesión. Anto y el modelo, para responderte y recordar. El modelo es un proveedor de IA que procesa el texto.',
        },
        {
          title: 'Borrar la cuenta',
          body: 'Puedes borrar tu cuenta y tus datos desde la app Anto. También puedes pedirlo por correo a soporte@antoapps.com. Eliminaremos tu información de acuerdo con nuestras políticas de retención y requisitos legales.',
        },
      ],
    },
    limits: {
      title: 'Límites',
      body: 'Anto no diagnostica ni sustituye a un terapeuta. Si estás en crisis, busca ayuda de emergencia en tu país.',
      crisisLinkLabel: 'Líneas de emergencia por país',
      crisisLinkHref: CRISIS_LINES_HREF,
      crisisExternalHint: 'Abre en una pestaña nueva',
    },
    contact: {
      title: 'Contacto',
      securityLead: 'Si encuentras un fallo de seguridad, escribe a',
      securityEmail: DEVELOPER_EMAIL,
      dataLead:
        'Puedes borrar tu cuenta y tus datos desde la app Anto. También puedes pedirlo por correo a',
      dataEmail: SUPPORT_EMAIL,
      privacyPrefix: 'El detalle legal está en la',
      privacyLabel: 'política de privacidad',
      privacyHref,
    },
  };
}

export function getSecurityPageCopy(locale: Locale): SecurityPageCopy {
  if (locale === 'fr') return buildSecurityPageCopy('fr');
  const requestedLocale = locale;
  locale = resolveCopyLocale(locale);
  return withFrenchUrlFallback(requestedLocale, buildSecurityPageCopy(locale));
}

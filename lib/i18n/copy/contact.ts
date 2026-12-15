import type { Metadata } from 'next';
import { localePath, type Locale, type CopyLocale, resolveCopyLocale, withFrenchUrlFallback } from '@/lib/i18n/config';
import { buildLocalizedPageMetadata } from '@/lib/i18n/metadata';
import { getEditorialImagePath } from '@/lib/assets/editorial-images';

export type ContactPageMetadata = {
  title: string;
  description: string;
  openGraph: {
    title: string;
    description: string;
    url: string;
  };
};

export type ContactFormCopy = {
  labels: {
    name: string;
    email: string;
    message: string;
    requiredMark: string;
  };
  submit: string;
  sending: string;
  success: {
    title: string;
    message: string;
    dismiss: string;
  };
  toast: {
    error: string;
  };
  validation: {
    required: string;
    emailInvalid: string;
    minLength: (min: number) => string;
  };
};

export type ContactPageCopy = {
  breadcrumbs: { homeLabel: string; homeHref: string; currentLabel: string };
  hero: {
    title: string;
    subtitle: string;
  };
  formSection: {
    title: string;
    form: ContactFormCopy;
  };
  disclaimer: string;
  crisisLinkLabel: string;
  crisisLinkHref: string;
  crisisExternalHint: string;
};

const CRISIS_LINES_HREF = 'https://findahelpline.com/';

const metadataByLocale: Record<CopyLocale, ContactPageMetadata> = {
  es: {
    title: 'Contacto | Una persona te responde',
    description:
      'Te respondo cuando pueda. Escribe por la app, por tu cuenta o por un problema.',
    openGraph: {
      title: 'Contacto | Una persona te responde',
      description:
        'Te respondo cuando pueda. Escribe por la app, por tu cuenta o por un problema.',
      url: 'https://antoapps.com/contacto',
    },
  },
  en: {
    title: 'Contact | One person writes back',
    description:
      "I'll get back when I can. Write about the app, your account, or a problem.",
    openGraph: {
      title: 'Contact | One person writes back',
      description:
        "I'll get back when I can. Write about the app, your account, or a problem.",
      url: 'https://antoapps.com/en/contacto',
    },
  },
  pt: {
    title: 'Contato | Uma pessoa responde',
    description:
      'Eu respondo quando puder. Escreva sobre o aplicativo, sua conta ou um problema.',
    openGraph: {
      title: 'Contato | Uma pessoa responde',
      description:
        'Eu respondo quando puder. Escreva sobre o aplicativo, sua conta ou um problema.',
      url: 'https://antoapps.com/pt/contacto',
    },
  },
};

const metadataFr: ContactPageMetadata = {
  title: 'Contact | Une personne te répond',
  description:
    'Je te réponds quand je peux. Écris pour l’app, ton compte ou un problème.',
  openGraph: {
    title: 'Contact | Une personne te répond',
    description:
      'Je te réponds quand je peux. Écris pour l’app, ton compte ou un problème.',
    url: 'https://antoapps.com/fr/contacto',
  },
};


function buildContactPageCopy(locale: Locale): ContactPageCopy {
  if (locale === 'en') {
    return {
      breadcrumbs: {
        homeLabel: 'Home',
        homeHref: localePath(locale, '/'),
        currentLabel: 'Contact',
      },
      hero: {
        title: 'One person writes back',
        subtitle:
          "I'll get back when I can. Write about the app, your account, or a problem.",
      },
      formSection: {
        title: 'Send us a message',
        form: {
          labels: {
            name: 'Name',
            email: 'Email',
            message: 'Message',
            requiredMark: '*',
          },
          submit: 'Send',
          sending: 'Sending...',
          success: {
            title: 'Message sent',
            message:
              'I received your message and will get back when I can. Check your inbox in case I need more details.',
            dismiss: 'Send another message',
          },
          toast: {
            error: 'Error sending the message. Please try again.',
          },
          validation: {
            required: 'This field is required',
            emailInvalid: 'Please enter a valid email address',
            minLength: (min) => `This field must be at least ${min} characters`,
          },
        },
      },
      disclaimer:
        'Anto does not diagnose or replace a therapist. If you are in crisis, seek emergency help in your country.',
      crisisLinkLabel: 'Emergency lines by country',
      crisisLinkHref: CRISIS_LINES_HREF,
      crisisExternalHint: 'Opens in a new tab',
    };
  }

  if (locale === 'pt') {
    return {
      breadcrumbs: {
        homeLabel: 'Início',
        homeHref: localePath(locale, '/'),
        currentLabel: 'Contato',
      },
      hero: {
        title: 'Uma pessoa responde',
        subtitle:
          'Eu respondo quando puder. Escreva sobre o aplicativo, sua conta ou um problema.',
      },
      formSection: {
        title: 'Envie uma mensagem',
        form: {
          labels: {
            name: 'Nome',
            email: 'E-mail',
            message: 'Mensagem',
            requiredMark: '*',
          },
          submit: 'Enviar',
          sending: 'Enviando...',
          success: {
            title: 'Mensagem enviada',
            message:
              'Recebi a sua mensagem e respondo quando puder. Olhe a caixa de entrada, caso eu precise de mais dados.',
            dismiss: 'Enviar outra mensagem',
          },
          toast: {
            error: 'Não foi possível enviar a mensagem. Tente de novo.',
          },
          validation: {
            required: 'Este campo é obrigatório',
            emailInvalid: 'Digite um e-mail válido',
            minLength: (min) => `Este campo precisa ter pelo menos ${min} caracteres`,
          },
        },
      },
      disclaimer:
        'A Anto não diagnostica nem substitui um terapeuta. Se você estiver em crise, procure ajuda de emergência no seu país.',
      crisisLinkLabel: 'Linhas de emergência por país',
      crisisLinkHref: CRISIS_LINES_HREF,
      crisisExternalHint: 'Abre numa nova aba',
    };
  }

  if (locale === 'fr') {
    return {
      breadcrumbs: {
        homeLabel: 'Accueil',
        homeHref: localePath(locale, '/'),
        currentLabel: 'Contact',
      },
      hero: {
        title: 'Une personne te répond',
        subtitle:
          'Je te réponds quand je peux. Écris pour l’app, ton compte ou un problème.',
      },
      formSection: {
        title: 'Envoie-nous un message',
        form: {
          labels: {
            name: 'Nom',
            email: 'E-mail',
            message: 'Message',
            requiredMark: '*',
          },
          submit: 'Envoyer',
          sending: 'Envoi…',
          success: {
            title: 'Message envoyé',
            message:
              'J’ai reçu ton message et je te réponds quand je peux. Regarde ta boîte de réception au cas où j’aurais besoin de plus d’infos.',
            dismiss: 'Envoyer un autre message',
          },
          toast: {
            error: 'Impossible d’envoyer le message. Réessaie.',
          },
          validation: {
            required: 'Ce champ est obligatoire',
            emailInvalid: 'Entre une adresse e-mail valide',
            minLength: (min) => `Ce champ doit contenir au moins ${min} caractères`,
          },
        },
      },
      disclaimer:
        'anto n’établit pas de diagnostic et ne remplace pas un suivi professionnel. Si tu es en crise, cherche de l’aide d’urgence dans ton pays.',
      crisisLinkLabel: 'Lignes d’urgence par pays',
      crisisLinkHref: CRISIS_LINES_HREF,
      crisisExternalHint: 'S’ouvre dans un nouvel onglet',
    };
  }

  return {
    breadcrumbs: {
      homeLabel: 'Inicio',
      homeHref: localePath(locale, '/'),
      currentLabel: 'Contacto',
    },
    hero: {
      title: 'Una persona te responde',
      subtitle:
        'Te respondo cuando pueda. Escribe por la app, por tu cuenta o por un problema.',
    },
    formSection: {
      title: 'Envíanos un mensaje',
      form: {
        labels: {
          name: 'Nombre',
          email: 'Email',
          message: 'Mensaje',
          requiredMark: '*',
        },
        submit: 'Enviar',
        sending: 'Enviando...',
        success: {
          title: 'Mensaje enviado',
          message:
            'Recibí tu mensaje y te respondo cuando pueda. Revisa tu bandeja por si necesito más datos.',
          dismiss: 'Enviar otro mensaje',
        },
        toast: {
          error: 'Error al enviar el mensaje. Por favor, intenta nuevamente.',
        },
        validation: {
          required: 'Este campo es obligatorio',
          emailInvalid: 'Por favor ingresa un email válido',
          minLength: (min) => `Este campo debe tener al menos ${min} caracteres`,
          },
        },
      },
    disclaimer:
      'Anto no diagnostica ni sustituye a un terapeuta. Si estás en crisis, busca ayuda de emergencia en tu país.',
    crisisLinkLabel: 'Líneas de emergencia por país',
    crisisLinkHref: CRISIS_LINES_HREF,
    crisisExternalHint: 'Abre en una pestaña nueva',
  };
}
export function contactPageMetadata(locale: Locale): Metadata {
  const meta = locale === 'fr' ? metadataFr : metadataByLocale[resolveCopyLocale(locale)];
  const alt =
    locale === 'en'
      ? 'Rainy night desk with an open notebook and a warm lamp'
      : locale === 'pt'
        ? 'Escrivaninha à noite, com chuva na janela, caderno aberto e uma luminária quente'
        : locale === 'fr'
          ? 'Bureau de nuit sous la pluie, carnet ouvert et lampe chaude'
          : 'Escritorio de noche con lluvia en la ventana, libreta abierta y lámpara cálida';
  return buildLocalizedPageMetadata(locale, '/contacto', {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      images: [
        {
          url: getEditorialImagePath('deskRain'),
          width: 1536,
          height: 1024,
          alt,
        },
      ],
    },
  });
}

export function getContactPageCopy(locale: Locale): ContactPageCopy {
  if (locale === 'fr') return buildContactPageCopy('fr');
  const requestedLocale = locale;
  locale = resolveCopyLocale(locale);
  return withFrenchUrlFallback(requestedLocale, buildContactPageCopy(locale));
}

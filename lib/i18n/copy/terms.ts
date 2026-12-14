import type { Metadata } from 'next';
import { localePath, type LegalLocale, type CopyLocale, resolveCopyLocale, withFrenchUrlFallback } from '@/lib/i18n/config';
import { buildLocalizedPageMetadata } from '@/lib/i18n/metadata';
import type { LegalPageCopy } from '@/lib/i18n/copy/legal-shared';
import { PRICING_USD, usdLabel } from '@/lib/pricing/plans';
import { PRICING_SAVINGS_PERCENT } from '@/lib/pricing/savings';

const CRISIS_LINES_HREF = 'https://findahelpline.com/';

export type TermsPageMetadata = {
  title: string;
  description: string;
  openGraph: {
    title: string;
    description: string;
    url: string;
  };
};

const metadataByLocale: Record<CopyLocale, TermsPageMetadata> = {
  es: {
    title: 'Términos de Servicio - Anto | Condiciones de Uso',
    description:
      'Términos y condiciones de uso de la aplicación Anto. Lee nuestras condiciones de servicio antes de usar la aplicación.',
    openGraph: {
      title: 'Términos de Servicio - Anto',
      description: 'Términos y condiciones de uso de la aplicación Anto.',
      url: 'https://antoapps.com/terminos',
    },
  },
  en: {
    title: 'Terms of Service - Anto | Conditions of Use',
    description:
      'Terms and conditions for using the Anto app. Read our terms of service before using the application.',
    openGraph: {
      title: 'Terms of Service - Anto',
      description: 'Terms and conditions for using the Anto app.',
      url: 'https://antoapps.com/en/terminos',
    },
  },
  pt: {
    title: 'Termos de Serviço - Anto | Condições de Uso',
    description:
      'Termos e condições de uso do aplicativo Anto. Leia nossas condições de serviço antes de usar o aplicativo.',
    openGraph: {
      title: 'Termos de Serviço - Anto',
      description: 'Termos e condições de uso do aplicativo Anto.',
      url: 'https://antoapps.com/pt/terminos',
    },
  },
};

const metadataFr: TermsPageMetadata = {
  title: 'Conditions d’utilisation - anto | Conditions d’usage',
  description:
    'Conditions d’utilisation de l’application anto. Lis nos conditions de service avant d’utiliser l’application.',
  openGraph: {
    title: 'Conditions d’utilisation - anto',
    description: 'Conditions d’utilisation de l’application anto.',
    url: 'https://antoapps.com/fr/terminos',
  },
};

function buildTermsSections(locale: LegalLocale): LegalPageCopy['sections'] {
  if (locale === 'en') {
    return [
      {
        title: '1. Acceptance of Terms',
        blocks: [
          {
            kind: 'p',
            text: 'By accessing and using the Anto application ("the Application" or "the Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree with any part of these terms, you must not use the Application.',
          },
          {
            kind: 'p',
            text: 'These Terms constitute a legally binding agreement between you ("User" or "you") and Anto ("we", "our", or "the Company").',
          },
        ],
      },
      {
        title: '2. Use of the Service',
        blocks: [
          {
            kind: 'p',
            text: 'Anto is an emotional support application. It provides accompaniment through artificial intelligence. The service is designed to complement, not replace, professional mental health treatment.',
          },
        ],
      },
      {
        title: '3. Auto-Renewable Subscriptions',
        blocks: [
          { kind: 'h3', text: '3.1. Subscription Service Description' },
          {
            kind: 'p',
            text: 'Anto offers auto-renewable subscription plans that provide full access to all app features, including:',
          },
          {
            kind: 'ul',
            items: [
              '24/7 AI assistant for emotional wellness (does not replace clinical care)',
              'Wellness tools and progress tracking',
            ],
          },
          { kind: 'h3', text: '3.2. Automatic Renewal' },
          {
            kind: 'p',
            text: 'Subscriptions automatically renew at the end of each billing period (monthly, quarterly, or annual, depending on the selected plan) unless canceled before the end of the current period.',
          },
          {
            kind: 'p',
            text: 'Upon renewal, the subscription price will be automatically charged to your payment method associated with the Apple App Store (iPhone) or Google Play (Android).',
          },
          { kind: 'h3', text: '3.3. Pricing and Billing' },
          {
            kind: 'p',
            text: 'Subscription prices are clearly displayed before purchase and may vary depending on the selected plan:',
          },
          {
            kind: 'ul',
            items: [
              `Monthly Plan: ${usdLabel(PRICING_USD.month)}`,
              `3-Month Plan: ${usdLabel(PRICING_USD.threeMonths)} (Save ${PRICING_SAVINGS_PERCENT.threeMonths}%)`,
                            `Annual Plan: ${usdLabel(PRICING_USD.year)} (Save ${PRICING_SAVINGS_PERCENT.year}%)`,
            ],
          },
          {
            kind: 'p',
            text: 'All prices include applicable taxes. Payments are processed through the Apple App Store (iPhone) or Google Play (Android) and are subject to their respective terms and conditions.',
          },
          { kind: 'h3', text: '3.4. Subscription Cancellation' },
          {
            kind: 'p',
            text: 'You can cancel your subscription at any time. Cancellation will take effect at the end of the current billing period, and you will retain access to all features until that time.',
          },
          { kind: 'p', text: 'To cancel on iPhone (iOS):' },
          {
            kind: 'ol',
            items: [
              'Open the Settings app on your iOS device',
              'Tap your name at the top',
              'Tap "Media & Purchases" or "Subscriptions"',
              'Tap "Manage" and select your Anto subscription',
              'Tap "Cancel Subscription"',
            ],
          },
          { kind: 'p', text: 'To cancel on Android:' },
          {
            kind: 'ol',
            items: [
              'Open the Google Play Store app',
              'Tap your profile icon at the top right',
              'Tap "Payments & subscriptions" → "Subscriptions"',
              'Select your Anto subscription',
              'Tap "Cancel subscription" and follow the instructions',
            ],
          },
          { kind: 'h3', text: '3.5. Refunds' },
          {
            kind: 'p',
            text: 'Refunds are subject to the Apple App Store refund policy (iPhone) or Google Play refund policy (Android).',
          },
          {
            kind: 'p',
            text: 'For iPhone: Contact Apple Support directly through reportaproblema.apple.com.',
          },
          {
            kind: 'p',
            text: 'For Android: Request a refund through the Google Play Store (Payments & subscriptions → Budget & history → find the purchase → Request a refund), or contact Google Play Support.',
          },
          {
            kind: 'p',
            text: 'Anto does not process refunds directly, as all transactions are handled through the respective app stores.',
          },
          { kind: 'h3', text: '3.6. Price Changes' },
          {
            kind: 'p',
            text: 'We reserve the right to modify subscription prices at any time. If we increase the price of your current plan, we will notify you at least 30 days in advance. If you do not accept the new price, you may cancel your subscription before the change takes effect.',
          },
          { kind: 'h3', text: '3.7. Free Trial Period' },
          {
            kind: 'p',
            text: 'Anto may offer a 1-day trial period to explore the features, depending on the plan and app store. The exact conditions (start, scope, and billing after the trial) are shown at the time of purchase or subscription in the app and on the Apple App Store (iPhone) or Google Play (Android).',
          },
        ],
      },
      {
        title: '4. User Account',
        blocks: [
          {
            kind: 'p',
            text: 'To use Anto, you must create an account by providing accurate and up-to-date information. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.',
          },
        ],
      },
      {
        title: '5. Intellectual Property',
        blocks: [
          {
            kind: 'p',
            text: 'All app content, including but not limited to text, graphics, logos, icons, images, audio clips, digital downloads, and data compilations, is the property of Anto or its content providers and is protected by intellectual property laws.',
          },
        ],
      },
      {
        title: '6. Limitation of Liability',
        blocks: [
          {
            kind: 'p',
            text: 'Anto is an emotional support tool and does not replace professional mental health treatment. In case of a medical emergency or mental health crisis, you must immediately contact emergency services or mental health professionals.',
          },
          {
            kind: 'p',
            text: 'Anto is not responsible for decisions made based on content or recommendations provided by the application.',
          },
        ],
      },
      {
        title: '7. Modifications to the Terms',
        blocks: [
          {
            kind: 'p',
            text: 'We reserve the right to modify these terms at any time. Modifications will take effect immediately after they are posted on this page. It is your responsibility to review these terms periodically.',
          },
          {
            kind: 'p',
            text: 'Continued use of the application after any modification constitutes your acceptance of the new terms.',
          },
        ],
      },
      {
        title: '8. Governing Law',
        blocks: [
          {
            kind: 'p',
            text: 'These terms are governed by the laws of Chile. Any dispute related to these terms or the use of the application will be resolved in the competent courts of Chile.',
          },
        ],
      },
      {
        title: '9. Contact',
        blocks: [
          {
            kind: 'p',
            text: 'For questions about these terms, contact us at: soporte@antoapps.com',
          },
          {
            kind: 'p-link',
            before: 'For more information about how we handle your data, see our ',
            linkText: 'Privacy Policy',
            linkHref: localePath(locale, '/privacidad'),
            after: '.',
          },
        ],
      },
    ];
  }

  if (locale === 'fr') {
    return [
      {
        title: '1. Acceptation des conditions',
        blocks: [
          {
            kind: 'p',
            // REVISAR FR: «Conditions d’utilisation» / «Terms of Service» — pas d’équivalent juridique officiel FR dans la source ES.
            text: 'En accédant à et en utilisant l’application anto (« l’Application » ou « le Service »), tu acceptes d’être lié par ces Conditions d’utilisation (« Conditions »). Si tu n’es d’accord avec aucune partie de ces conditions, tu ne dois pas utiliser l’Application.',
          },
          {
            kind: 'p',
            text: 'Ces Conditions constituent un accord juridiquement contraignant entre toi (« Utilisateur » ou « tu ») et anto (« nous », « notre » ou « l’Entreprise »).',
          },
        ],
      },
      {
        title: '2. Utilisation du Service',
        blocks: [
          {
            kind: 'p',
            text: 'anto est une application d’accompagnement émotionnel. Elle offre un soutien par intelligence artificielle. Le service est conçu pour compléter, et non remplacer, un suivi professionnel de santé mentale.',
          },
        ],
      },
      {
        title: '3. Abonnements à renouvellement automatique',
        blocks: [
          { kind: 'h3', text: '3.1. Description du service d’abonnement' },
          {
            kind: 'p',
            text: 'anto propose des formules d’abonnement à renouvellement automatique qui donnent un accès complet à toutes les fonctions de l’application, notamment :',
          },
          {
            kind: 'ul',
            items: [
              'Assistant IA pour le bien-être émotionnel 24/7 (ne remplace pas un suivi clinique)',
              'Outils de bien-être et suivi des progrès',
            ],
          },
          { kind: 'h3', text: '3.2. Renouvellement automatique' },
          {
            kind: 'p',
            text: 'Les abonnements se renouvellent automatiquement à la fin de chaque période de facturation (mensuelle, trimestrielle ou annuelle, selon la formule choisie), sauf annulation avant la fin de la période en cours.',
          },
          {
            kind: 'p',
            text: 'Au renouvellement, le prix de l’abonnement est automatiquement débité sur ton moyen de paiement associé à l’Apple App Store (iPhone) ou à Google Play (Android).',
          },
          { kind: 'h3', text: '3.3. Prix et facturation' },
          {
            kind: 'p',
            text: 'Les prix des abonnements sont clairement affichés avant l’achat et peuvent varier selon la formule choisie :',
          },
          {
            kind: 'ul',
            items: [
              `Formule mensuelle : ${usdLabel(PRICING_USD.month)}`,
              `Formule 3 mois : ${usdLabel(PRICING_USD.threeMonths)} (Économise ${PRICING_SAVINGS_PERCENT.threeMonths} %)`,
              `Formule annuelle : ${usdLabel(PRICING_USD.year)} (Économise ${PRICING_SAVINGS_PERCENT.year} %)`,
            ],
          },
          {
            kind: 'p',
            text: 'Tous les prix incluent les taxes applicables. Les paiements sont traités via l’Apple App Store (iPhone) ou Google Play (Android) et sont soumis à leurs conditions respectives.',
          },
          { kind: 'h3', text: '3.4. Annulation de l’abonnement' },
          {
            kind: 'p',
            text: 'Tu peux annuler ton abonnement à tout moment. L’annulation prend effet à la fin de la période de facturation en cours, et tu conserves l’accès à toutes les fonctions jusqu’à ce moment.',
          },
          { kind: 'p', text: 'Pour annuler sur iPhone (iOS) :' },
          {
            kind: 'ol',
            items: [
              'Ouvre l’app Réglages sur ton appareil iOS',
              'Touche ton nom en haut',
              'Touche « Médias et achats » ou « Abonnements »',
              'Touche « Gérer » et sélectionne ton abonnement anto',
              'Touche « Annuler l’abonnement »',
            ],
          },
          { kind: 'p', text: 'Pour annuler sur Android :' },
          {
            kind: 'ol',
            items: [
              'Ouvre l’app Google Play Store',
              'Touche l’icône de ton profil en haut à droite',
              'Touche « Paiements et abonnements » → « Abonnements »',
              'Sélectionne ton abonnement anto',
              'Touche « Annuler l’abonnement » et suis les instructions',
            ],
          },
          { kind: 'h3', text: '3.5. Remboursements' },
          {
            kind: 'p',
            text: 'Les remboursements sont soumis à la politique de remboursement de l’Apple App Store (iPhone) ou de Google Play (Android).',
          },
          {
            kind: 'p',
            text: 'Sur iPhone : contacte directement l’assistance Apple via reportaproblema.apple.com.',
          },
          {
            kind: 'p',
            text: 'Sur Android : demande un remboursement via le Google Play Store (Paiements et abonnements → Budget et historique → trouve l’achat → Demander un remboursement), ou contacte l’assistance Google Play.',
          },
          {
            kind: 'p',
            text: 'anto ne traite pas les remboursements directement, car toutes les transactions passent par les boutiques d’applications respectives.',
          },
          { kind: 'h3', text: '3.6. Changements de prix' },
          {
            kind: 'p',
            text: 'Nous nous réservons le droit de modifier les prix des abonnements à tout moment. Si nous augmentons le prix de ta formule actuelle, nous t’en informerons au moins 30 jours à l’avance. Si tu n’acceptes pas le nouveau prix, tu peux annuler ton abonnement avant que le changement ne prenne effet.',
          },
          { kind: 'h3', text: '3.7. Période d’essai gratuite' },
          {
            kind: 'p',
            text: 'anto peut proposer une période d’essai d’1 jour pour explorer les fonctions, selon la formule et la boutique d’applications. Les conditions exactes (début, portée et facturation après l’essai) sont affichées au moment de l’achat ou de l’abonnement dans l’app et sur l’Apple App Store (iPhone) ou Google Play (Android).',
          },
        ],
      },
      {
        title: '4. Compte utilisateur',
        blocks: [
          {
            kind: 'p',
            text: 'Pour utiliser anto, tu dois créer un compte en fournissant des informations exactes et à jour. Tu es responsable de la confidentialité des identifiants de ton compte et de toutes les activités qui s’y déroulent.',
          },
        ],
      },
      {
        title: '5. Propriété intellectuelle',
        blocks: [
          {
            kind: 'p',
            // REVISAR FR: formulation large de propriété intellectuelle calquée sur ES/EN.
            text: 'Tout le contenu de l’application, y compris sans s’y limiter les textes, graphiques, logos, icônes, images, extraits audio, téléchargements numériques et compilations de données, est la propriété d’anto ou de ses fournisseurs de contenu et est protégé par les lois sur la propriété intellectuelle.',
          },
        ],
      },
      {
        title: '6. Limitation de responsabilité',
        blocks: [
          {
            kind: 'p',
            text: 'anto est un outil d’accompagnement émotionnel et ne remplace pas un suivi professionnel de santé mentale. En cas d’urgence médicale ou de crise de santé mentale, tu dois contacter immédiatement les services d’urgence ou des professionnels de santé mentale.',
          },
          {
            kind: 'p',
            text: 'anto n’est pas responsable des décisions prises sur la base du contenu ou des recommandations fournies par l’application.',
          },
        ],
      },
      {
        title: '7. Modifications des Conditions',
        blocks: [
          {
            kind: 'p',
            text: 'Nous nous réservons le droit de modifier ces conditions à tout moment. Les modifications prennent effet immédiatement après leur publication sur cette page. Il est de ta responsabilité de relire ces conditions périodiquement.',
          },
          {
            kind: 'p',
            text: 'L’usage continu de l’application après toute modification vaut acceptation des nouvelles conditions.',
          },
        ],
      },
      {
        title: '8. Droit applicable',
        blocks: [
          {
            kind: 'p',
            // REVISAR FR: compétence des tribunaux chiliens — formulation calquée sur ES.
            text: 'Ces conditions sont régies par les lois du Chili. Tout litige lié à ces conditions ou à l’usage de l’application sera tranché par les tribunaux compétents du Chili.',
          },
        ],
      },
      {
        title: '9. Contact',
        blocks: [
          {
            kind: 'p',
            text: 'Pour des questions sur ces conditions, contacte-nous à : soporte@antoapps.com',
          },
          {
            kind: 'p-link',
            before: 'Pour en savoir plus sur la façon dont nous traitons tes données, consulte notre ',
            linkText: 'Politique de confidentialité',
            linkHref: localePath(locale, '/privacidad'),
            after: '.',
          },
        ],
      },
    ];
  }

  if (locale === 'pt') {
    return [
      {
        title: '1. Aceitação dos Termos',
        blocks: [
          {
            kind: 'p',
            text: 'Ao acessar e usar o aplicativo Anto ("o Aplicativo" ou "o Serviço"), você concorda em ficar vinculado a estes Termos de Serviço ("Termos"). Se você não concordar com qualquer parte destes termos, não deve usar o Aplicativo.',
          },
          {
            kind: 'p',
            text: 'Estes Termos constituem um acordo legalmente vinculativo entre você ("Usuário" ou "você") e Anto ("nós", "nosso" ou "a Empresa").',
          },
        ],
      },
      {
        title: '2. Uso do Serviço',
        blocks: [
          {
            kind: 'p',
            text: 'A Anto é um aplicativo de acompanhamento emocional. Oferece apoio por meio de inteligência artificial. O serviço foi pensado para complementar, e não substituir, o tratamento profissional de saúde mental.',
          },
        ],
      },
      {
        title: '3. Assinaturas com renovação automática',
        blocks: [
          { kind: 'h3', text: '3.1. Descrição do serviço de assinatura' },
          {
            kind: 'p',
            text: 'A Anto oferece planos de assinatura com renovação automática que dão acesso completo a todas as funcionalidades do aplicativo, incluindo:',
          },
          {
            kind: 'ul',
            items: [
              'Assistente de IA para bem-estar emocional 24/7 (não substitui atendimento clínico)',
              'Ferramentas de bem-estar e acompanhamento do progresso',
            ],
          },
          { kind: 'h3', text: '3.2. Renovação automática' },
          {
            kind: 'p',
            text: 'As assinaturas são renovadas automaticamente ao final de cada período de cobrança (mensal, trimestral ou anual, conforme o plano escolhido), a menos que sejam canceladas antes do fim do período atual.',
          },
          {
            kind: 'p',
            text: 'Na renovação, o preço da assinatura é cobrado automaticamente no método de pagamento associado à Apple App Store (iPhone) ou ao Google Play (Android).',
          },
          { kind: 'h3', text: '3.3. Preços e cobrança' },
          {
            kind: 'p',
            text: 'Os preços das assinaturas são exibidos com clareza antes da compra e podem variar conforme o plano escolhido:',
          },
          {
            kind: 'ul',
            items: [
              `Plano mensal: ${usdLabel(PRICING_USD.month)}`,
              `Plano de 3 meses: ${usdLabel(PRICING_USD.threeMonths)} (Economize ${PRICING_SAVINGS_PERCENT.threeMonths}%)`,
                            `Plano anual: ${usdLabel(PRICING_USD.year)} (Economize ${PRICING_SAVINGS_PERCENT.year}%)`,
            ],
          },
          {
            kind: 'p',
            text: 'Todos os preços incluem os impostos aplicáveis. Os pagamentos são processados pela Apple App Store (iPhone) ou pelo Google Play (Android) e estão sujeitos aos respectivos termos e condições.',
          },
          { kind: 'h3', text: '3.4. Cancelamento da assinatura' },
          {
            kind: 'p',
            text: 'Você pode cancelar sua assinatura a qualquer momento. O cancelamento entra em vigor ao final do período de cobrança atual, e você mantém o acesso a todas as funcionalidades até esse momento.',
          },
          { kind: 'p', text: 'Para cancelar no iPhone (iOS):' },
          {
            kind: 'ol',
            items: [
              'Abra o app Ajustes no seu dispositivo iOS',
              'Toque no seu nome na parte superior',
              'Toque em "Mídia e Compras" ou "Assinaturas"',
              'Toque em "Gerenciar" e selecione sua assinatura da Anto',
              'Toque em "Cancelar assinatura"',
            ],
          },
          { kind: 'p', text: 'Para cancelar no Android:' },
          {
            kind: 'ol',
            items: [
              'Abra o app Google Play Store',
              'Toque no ícone do seu perfil no canto superior direito',
              'Toque em "Pagamentos e assinaturas" → "Assinaturas"',
              'Selecione sua assinatura da Anto',
              'Toque em "Cancelar assinatura" e siga as instruções',
            ],
          },
          { kind: 'h3', text: '3.5. Reembolsos' },
          {
            kind: 'p',
            text: 'Os reembolsos estão sujeitos à política de reembolso da Apple App Store (iPhone) ou do Google Play (Android).',
          },
          {
            kind: 'p',
            text: 'No iPhone: entre em contato direto com o suporte da Apple em reportaproblema.apple.com.',
          },
          {
            kind: 'p',
            text: 'No Android: solicite um reembolso pela Google Play Store (Pagamentos e assinaturas → Orçamento e histórico → encontre a compra → Solicitar reembolso) ou entre em contato com o suporte do Google Play.',
          },
          {
            kind: 'p',
            text: 'A Anto não processa reembolsos diretamente, pois todas as transações são feitas pelas respectivas lojas de aplicativos.',
          },
          { kind: 'h3', text: '3.6. Alterações de preço' },
          {
            kind: 'p',
            text: 'Reservamos o direito de modificar os preços das assinaturas a qualquer momento. Se aumentarmos o preço do seu plano atual, avisaremos você com pelo menos 30 dias de antecedência. Se você não aceitar o novo preço, pode cancelar a assinatura antes que a alteração entre em vigor.',
          },
          { kind: 'h3', text: '3.7. Período de teste gratuito' },
          {
            kind: 'p',
            text: 'A Anto pode oferecer um período de teste de 1 dia para explorar as funcionalidades, conforme o plano e a loja de aplicativos. As condições exatas (início, alcance e cobrança após o teste) são mostradas no momento da compra ou da assinatura no aplicativo e na Apple App Store (iPhone) ou no Google Play (Android).',
          },
        ],
      },
      {
        title: '4. Conta de usuário',
        blocks: [
          {
            kind: 'p',
            text: 'Para usar a Anto, você precisa criar uma conta com informações precisas e atualizadas. Você é responsável por manter a confidencialidade das credenciais da sua conta e por todas as atividades realizadas nela.',
          },
        ],
      },
      {
        title: '5. Propriedade intelectual',
        blocks: [
          {
            kind: 'p',
            text: 'Todo o conteúdo do aplicativo, incluindo, sem limitação, textos, gráficos, logotipos, ícones, imagens, clipes de áudio, downloads digitais e compilações de dados, é de propriedade da Anto ou de seus fornecedores de conteúdo e está protegido pelas leis de propriedade intelectual.',
          },
        ],
      },
      {
        title: '6. Limitação de responsabilidade',
        blocks: [
          {
            kind: 'p',
            text: 'A Anto é uma ferramenta de apoio emocional e não substitui o tratamento profissional de saúde mental. Em caso de emergência médica ou crise de saúde mental, você deve entrar em contato imediatamente com os serviços de emergência ou com profissionais de saúde mental.',
          },
          {
            kind: 'p',
            text: 'A Anto não se responsabiliza por decisões tomadas com base no conteúdo ou nas recomendações fornecidas pelo aplicativo.',
          },
        ],
      },
      {
        title: '7. Alterações dos Termos',
        blocks: [
          {
            kind: 'p',
            text: 'Reservamos o direito de modificar estes termos a qualquer momento. As alterações entram em vigor imediatamente após a publicação nesta página. É sua responsabilidade revisar estes termos periodicamente.',
          },
          {
            kind: 'p',
            text: 'O uso contínuo do aplicativo após qualquer alteração constitui sua aceitação dos novos termos.',
          },
        ],
      },
      {
        title: '8. Lei aplicável',
        blocks: [
          {
            kind: 'p',
            text: 'Estes termos são regidos pelas leis do Chile. Qualquer disputa relacionada a estes termos ou ao uso do aplicativo será resolvida nos tribunais competentes do Chile.',
          },
        ],
      },
      {
        title: '9. Contato',
        blocks: [
          {
            kind: 'p',
            text: 'Para perguntas sobre estes termos, fale conosco em: soporte@antoapps.com',
          },
          {
            kind: 'p-link',
            before: 'Para mais informações sobre como tratamos seus dados, consulte nossa ',
            linkText: 'Política de Privacidade',
            linkHref: localePath(locale, '/privacidad'),
            after: '.',
          },
        ],
      },
    ];
  }

  return [
    {
      title: '1. Aceptación de los Términos',
      blocks: [
        {
          kind: 'p',
          text: 'Al acceder y utilizar la aplicación Anto ("la Aplicación" o "el Servicio"), usted acepta estar sujeto a estos Términos de Servicio ("Términos"). Si no está de acuerdo con alguna parte de estos términos, no debe utilizar la Aplicación.',
        },
        {
          kind: 'p',
          text: 'Estos Términos constituyen un acuerdo legalmente vinculante entre usted ("Usuario" o "usted") y Anto ("nosotros", "nuestro" o "la Empresa").',
        },
      ],
    },
    {
      title: '2. Uso del Servicio',
      blocks: [
        {
          kind: 'p',
          text: 'Anto es una aplicación de acompañamiento emocional. Proporciona apoyo mediante inteligencia artificial. El servicio está diseñado para complementar, no reemplazar, el tratamiento profesional de salud mental.',
        },
      ],
    },
    {
      title: '3. Suscripciones Auto-Renovables',
      blocks: [
        { kind: 'h3', text: '3.1. Descripción del Servicio de Suscripción' },
        {
          kind: 'p',
          text: 'Anto ofrece planes de suscripción con renovación automática que proporcionan acceso completo a todas las funcionalidades de la aplicación, incluyendo:',
        },
        {
          kind: 'ul',
          items: [
            'Asistente de IA para bienestar emocional 24/7 (no sustituye atención clínica)',
            'Herramientas de bienestar y seguimiento de progreso',
          ],
        },
        { kind: 'h3', text: '3.2. Renovación Automática' },
        {
          kind: 'p',
          text: 'Las suscripciones se renuevan automáticamente al final de cada período de facturación (mensual, trimestral o anual, según el plan seleccionado) a menos que se cancele antes del final del período actual.',
        },
        {
          kind: 'p',
          text: 'Al renovarse, se cargará automáticamente el precio de la suscripción a tu método de pago asociado en Apple App Store (iPhone) o Google Play (Android).',
        },
        { kind: 'h3', text: '3.3. Precios y Facturación' },
        {
          kind: 'p',
          text: 'Los precios de las suscripciones se muestran claramente antes de la compra y pueden variar según el plan seleccionado:',
        },
        {
          kind: 'ul',
          items: [
            `Plan Mensual: ${usdLabel(PRICING_USD.month)}`,
            `Plan de 3 Meses: ${usdLabel(PRICING_USD.threeMonths)} (Ahorra ${PRICING_SAVINGS_PERCENT.threeMonths}%)`,
                        `Plan Anual: ${usdLabel(PRICING_USD.year)} (Ahorra ${PRICING_SAVINGS_PERCENT.year}%)`,
          ],
        },
        {
          kind: 'p',
          text: 'Todos los precios incluyen impuestos aplicables. Los pagos se procesan a través de Apple App Store (iPhone) o Google Play (Android) y están sujetos a sus respectivos términos y condiciones.',
        },
        { kind: 'h3', text: '3.4. Cancelación de Suscripción' },
        {
          kind: 'p',
          text: 'Puedes cancelar tu suscripción en cualquier momento. La cancelación entrará en vigor al final del período de facturación actual, y mantendrás acceso a todas las funcionalidades hasta ese momento.',
        },
        { kind: 'p', text: 'Para cancelar en iPhone (iOS):' },
        {
          kind: 'ol',
          items: [
            'Abre la aplicación Configuración en tu dispositivo iOS',
            'Toca tu nombre en la parte superior',
            'Toca "Medios y compras" o "Suscripciones"',
            'Toca "Administrar" y selecciona tu suscripción a Anto',
            'Toca "Cancelar suscripción"',
          ],
        },
        { kind: 'p', text: 'Para cancelar en Android:' },
        {
          kind: 'ol',
          items: [
            'Abre la aplicación Google Play Store',
            'Toca el ícono de tu perfil en la esquina superior derecha',
            'Toca "Pagos y suscripciones" → "Suscripciones"',
            'Selecciona tu suscripción a Anto',
            'Toca "Cancelar suscripción" y sigue las instrucciones',
          ],
        },
        { kind: 'h3', text: '3.5. Reembolsos' },
        {
          kind: 'p',
          text: 'Los reembolsos están sujetos a la política de reembolsos de Apple App Store (iPhone) o de Google Play (Android).',
        },
        {
          kind: 'p',
          text: 'Para iPhone: Contacta directamente con el soporte de Apple a través de reportaproblema.apple.com.',
        },
        {
          kind: 'p',
          text: 'Para Android: Solicita un reembolso a través de Google Play Store (Pagos y suscripciones → Presupuesto e historial → busca la compra → Solicitar reembolso), o contacta con el soporte de Google Play.',
        },
        {
          kind: 'p',
          text: 'Anto no procesa reembolsos directamente, ya que todas las transacciones se manejan a través de las respectivas tiendas de aplicaciones.',
        },
        { kind: 'h3', text: '3.6. Cambios de Precio' },
        {
          kind: 'p',
          text: 'Nos reservamos el derecho de modificar los precios de las suscripciones en cualquier momento. Si aumentamos el precio de tu plan actual, te notificaremos con al menos 30 días de anticipación. Si no aceptas el nuevo precio, puedes cancelar tu suscripción antes de que entre en vigor el cambio.',
        },
        { kind: 'h3', text: '3.7. Período de Prueba Gratuita' },
        {
          kind: 'p',
          text: 'Anto puede ofrecer un período de prueba de 1 día para explorar las funcionalidades, según el plan y la tienda de aplicaciones. Las condiciones exactas (inicio, alcance y facturación tras la prueba) se muestran en el momento de la compra o suscripción en la app y en Apple App Store (iPhone) o Google Play (Android).',
        },
      ],
    },
    {
      title: '4. Cuenta de Usuario',
      blocks: [
        {
          kind: 'p',
          text: 'Para utilizar Anto, debes crear una cuenta proporcionando información precisa y actualizada. Eres responsable de mantener la confidencialidad de tus credenciales de cuenta y de todas las actividades que ocurran bajo tu cuenta.',
        },
      ],
    },
    {
      title: '5. Propiedad Intelectual',
      blocks: [
        {
          kind: 'p',
          text: 'Todo el contenido de la aplicación, incluyendo pero no limitado a texto, gráficos, logos, iconos, imágenes, clips de audio, descargas digitales y compilaciones de datos, es propiedad de Anto o de sus proveedores de contenido y está protegido por las leyes de propiedad intelectual.',
        },
      ],
    },
    {
      title: '6. Limitación de Responsabilidad',
      blocks: [
        {
          kind: 'p',
          text: 'Anto es una herramienta de apoyo emocional y no reemplaza el tratamiento profesional de salud mental. En caso de emergencia médica o crisis de salud mental, debes contactar inmediatamente a servicios de emergencia o profesionales de salud mental.',
        },
        {
          kind: 'p',
          text: 'Anto no se hace responsable de decisiones tomadas basándose en el contenido o recomendaciones proporcionadas por la aplicación.',
        },
      ],
    },
    {
      title: '7. Modificaciones de los Términos',
      blocks: [
        {
          kind: 'p',
          text: 'Nos reservamos el derecho de modificar estos términos en cualquier momento. Las modificaciones entrarán en vigor inmediatamente después de su publicación en esta página. Es tu responsabilidad revisar periódicamente estos términos.',
        },
        {
          kind: 'p',
          text: 'El uso continuado de la aplicación después de cualquier modificación constituye tu aceptación de los nuevos términos.',
        },
      ],
    },
    {
      title: '8. Ley Aplicable',
      blocks: [
        {
          kind: 'p',
          text: 'Estos términos se rigen por las leyes de Chile. Cualquier disputa relacionada con estos términos o con el uso de la aplicación será resuelta en los tribunales competentes de Chile.',
        },
      ],
    },
    {
      title: '9. Contacto',
      blocks: [
        {
          kind: 'p',
          text: 'Para preguntas sobre estos términos, contáctanos en: soporte@antoapps.com',
        },
        {
          kind: 'p-link',
          before: 'Para más información sobre cómo manejamos tus datos, consulta nuestra ',
          linkText: 'Política de Privacidad',
          linkHref: localePath(locale, '/privacidad'),
          after: '.',
        },
      ],
    },
  ];
}

function buildTermsPageCopy(locale: LegalLocale): LegalPageCopy {
  if (locale === 'en') {
    return {
      breadcrumbs: {
        homeLabel: 'Home',
        homeHref: localePath(locale, '/'),
        currentLabel: 'Terms of Service',
      },
      title: 'Terms of Service',
      lastUpdated: 'Last updated: January 2025',
      sections: buildTermsSections(locale),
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
        homeHref: '/',
        currentLabel: 'Termos de Serviço',
      },
      title: 'Termos de Serviço',
      lastUpdated: 'Última atualização: janeiro de 2025',
      sections: buildTermsSections(locale),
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
        currentLabel: 'Conditions d’utilisation',
      },
      title: 'Conditions d’utilisation',
      lastUpdated: 'Dernière mise à jour : janvier 2025',
      sections: buildTermsSections(locale),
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
      currentLabel: 'Términos de Servicio',
    },
    title: 'Términos de Servicio',
    lastUpdated: 'Última actualización: Enero 2025',
    sections: buildTermsSections(locale),
    disclaimer:
      'Anto no diagnostica ni sustituye a un terapeuta. Si estás en crisis, busca ayuda de emergencia en tu país.',
    crisisLinkLabel: 'Líneas de emergencia por país',
    crisisLinkHref: CRISIS_LINES_HREF,
    crisisExternalHint: 'Abre en una pestaña nueva',
  };
}

export function termsPageMetadata(locale: LegalLocale): Metadata {
  const meta = locale === 'fr' ? metadataFr : metadataByLocale[resolveCopyLocale(locale)];
  return buildLocalizedPageMetadata(locale, '/terminos', meta);
}

export function getTermsPageCopy(locale: LegalLocale): LegalPageCopy {
  if (locale === 'fr') return buildTermsPageCopy('fr');
  const requestedLocale = locale;
  locale = resolveCopyLocale(locale);
  return withFrenchUrlFallback(requestedLocale, buildTermsPageCopy(locale));
}

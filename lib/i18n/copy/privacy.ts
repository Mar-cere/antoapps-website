import type { Metadata } from 'next';
import { localePath, type LegalLocale, type CopyLocale, resolveCopyLocale, withFrenchUrlFallback } from '@/lib/i18n/config';
import { buildLocalizedPageMetadata } from '@/lib/i18n/metadata';
import type { LegalPageCopy } from '@/lib/i18n/copy/legal-shared';

const CRISIS_LINES_HREF = 'https://findahelpline.com/';

export type PrivacyPageMetadata = {
  title: string;
  description: string;
  openGraph: {
    title: string;
    description: string;
    url: string;
  };
};

const metadataByLocale: Record<CopyLocale, PrivacyPageMetadata> = {
  es: {
    title: 'Política de Privacidad - Anto',
    description:
      'Política de privacidad de Anto. Conoce cómo protegemos y manejamos tus datos personales.',
    openGraph: {
      title: 'Política de Privacidad - Anto',
      description: 'Conoce cómo protegemos y manejamos tus datos personales.',
      url: 'https://antoapps.com/privacidad',
    },
  },
  en: {
    title: 'Privacy Policy - Anto',
    description:
      'Anto privacy policy. Learn how we protect and handle your personal data.',
    openGraph: {
      title: 'Privacy Policy - Anto',
      description: 'Learn how we protect and handle your personal data.',
      url: 'https://antoapps.com/en/privacidad',
    },
  },
  pt: {
    title: 'Política de Privacidade - Anto',
    description:
      'Política de privacidade da Anto. Saiba como protegemos e tratamos seus dados pessoais.',
    openGraph: {
      title: 'Política de Privacidade - Anto',
      description: 'Saiba como protegemos e tratamos seus dados pessoais.',
      url: 'https://antoapps.com/pt/privacidad',
    },
  },
};

const metadataFr: PrivacyPageMetadata = {
  title: 'Politique de confidentialité - anto',
  description:
    'Politique de confidentialité d’anto. Découvre comment on protège et traite tes données personnelles.',
  openGraph: {
    title: 'Politique de confidentialité - anto',
    description: 'Découvre comment on protège et traite tes données personnelles.',
    url: 'https://antoapps.com/fr/privacidad',
  },
};

function buildPrivacySections(locale: LegalLocale): LegalPageCopy['sections'] {
  if (locale === 'en') {
    return [
      {
        title: '1. Information We Collect',
        blocks: [
          { kind: 'h3', text: '1.1. Information You Provide' },
          {
            kind: 'p',
            text: 'We collect information that you provide directly when you:',
          },
          {
            kind: 'ul',
            items: [
              'Create an account in the app',
              'Use the AI assistant and share conversations',
              'Complete forms or surveys within the app',
              'Contact our support team',
            ],
          },
          {
            kind: 'p',
            text: 'This information may include: name, email address, conversations with the AI assistant, responses to optional self-observation questionnaires (PHQ-9, GAD-7), and any other information you choose to share.',
          },
          { kind: 'h3', text: '1.2. Information Collected Automatically' },
          {
            kind: 'p',
            text: 'When you use Anto, we automatically collect certain information about your device and app usage, including:',
          },
          {
            kind: 'ul',
            items: [
              'Device information (model, operating system, version)',
              'Unique device identifiers',
              'App usage data (frequency of use, features used)',
              'Diagnostic and performance information',
            ],
          },
          { kind: 'h3', text: '1.3. Subscription Information' },
          {
            kind: 'p',
            text: 'When you make a purchase through the Apple App Store, Apple processes the payment and provides us with information about your subscription, including subscription status and billing period. We do not store credit card or payment method information, as everything is handled through Apple.',
          },
        ],
      },
      {
        title: '2. How We Use Your Information',
        blocks: [
          { kind: 'p', text: 'We use the information we collect to:' },
          {
            kind: 'ul',
            items: [
              'Provide and improve the service: We use your conversations and data to personalize AI assistant responses and improve service quality.',
              'Emotional analysis: We process your conversations to perform emotional analysis and identify thought patterns you can review.',
              'Crisis detection: We analyze your content to identify risk signals and offer support resources when needed.',
              'Subscription management: We process subscription information to manage your account and provide access to premium features.',
              'Communication: We contact you about service updates, changes to terms or policies, or to respond to your inquiries.',
              'Security and fraud prevention: We use information to protect app security and prevent fraudulent activity.',
            ],
          },
        ],
      },
      {
        title: '3. Sharing Information',
        blocks: [
          {
            kind: 'p',
            text: 'We do not sell or rent your personal information to third parties.',
          },
          { kind: 'p', text: 'We share information only in the following circumstances:' },
          {
            kind: 'ul',
            items: [
              'Service providers: We share information with service providers that help us operate the app (hosting, analytics, payment processing through Apple).',
              'Legal compliance: We may disclose information if required by law or in response to valid legal requests.',
              'Health emergencies: In cases of medical emergency or imminent risk of harm, we may share relevant information with emergency services or mental health professionals.',
              'With your consent: We share information when you give us explicit consent to do so.',
            ],
          },
        ],
      },
      {
        title: '4. Data Security',
        blocks: [
          {
            kind: 'p',
            text: 'We implement technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction:',
          },
          {
            kind: 'ul',
            items: [
              'Conversations travel encrypted between your phone and our servers. Only you can access your account.',
              'Two-factor authentication where applicable',
              'Restricted access to personal information for authorized personnel only',
              'Regular system monitoring to detect vulnerabilities',
              'Compliance with industry security standards',
            ],
          },
          {
            kind: 'p',
            text: 'However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.',
          },
        ],
      },
      {
        title: '5. Data Retention',
        blocks: [
          {
            kind: 'p',
            text: 'We retain your personal information while your account is active or as needed to provide services, comply with legal obligations, resolve disputes, and enforce our agreements.',
          },
          {
            kind: 'p',
            text: 'You can delete your account and your data from the Anto app. You can also request it by email at soporte@antoapps.com. We will delete your information in accordance with our retention policies and legal requirements.',
          },
        ],
      },
      {
        title: '6. Your Rights',
        blocks: [
          { kind: 'p', text: 'You have the right to:' },
          {
            kind: 'ul',
            items: [
              'Access: Request a copy of the personal information we hold about you.',
              'Rectification: Correct inaccurate or incomplete information.',
              'Deletion: Request deletion of your personal information when it is no longer necessary.',
              'Portability: Receive your personal information in a structured, commonly used format.',
              'Objection: Object to the processing of your personal information in certain circumstances.',
              'Withdraw consent: Withdraw your consent for data processing when it is based on consent.',
            ],
          },
          {
            kind: 'p',
            text: 'To exercise these rights, contact us at soporte@antoapps.com. We respond to requests for access, rectification, deletion, objection, portability, and withdraw consent within a maximum of 30 calendar days.',
          },
        ],
      },
      {
        title: '7. Children\'s Privacy',
        blocks: [
          {
            kind: 'p',
            text: 'Anto is not directed at anyone under 18 years of age. We do not knowingly collect personal information from anyone under 18. If we discover that we have collected information from a minor without parental consent, we will take steps to delete that information.',
          },
        ],
      },
      {
        title: '8. Changes to This Policy',
        blocks: [
          {
            kind: 'p',
            text: 'We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the new policy on this page and updating the "Last updated" date.',
          },
          {
            kind: 'p',
            text: 'We recommend reviewing this policy periodically to stay informed about how we protect your information.',
          },
        ],
      },
      {
        title: '9. International Transfers',
        blocks: [
          {
            kind: 'p',
            text: 'Your information may be transferred to and processed in countries other than your own. By using Anto, you consent to the transfer of your information to these countries. We ensure that appropriate safeguards are in place to protect your information in these transfers.',
          },
        ],
      },
      {
        title: '10. Cookies and Similar Technologies',
        blocks: [
          {
            kind: 'p',
            text: 'We use cookies and similar technologies to improve your experience, analyze app usage, and personalize content. You can manage your cookie preferences through your device or browser settings.',
          },
        ],
      },
      {
        title: '11. Contact',
        blocks: [
          {
            kind: 'p',
            text: 'If you have questions, concerns, or requests related to this Privacy Policy or the handling of your personal data, contact us at:',
          },
          { kind: 'p', text: 'Email: soporte@antoapps.com' },
          {
            kind: 'p-link',
            before: 'For more information about the app terms of use, see our ',
            linkText: 'Terms of Service',
            linkHref: localePath(locale, '/terminos'),
            after: '.',
          },
        ],
      },
    ];
  }

  if (locale === 'fr') {
    return [
      {
        title: '1. Informations que nous collectons',
        blocks: [
          { kind: 'h3', text: '1.1. Informations que tu fournis' },
          {
            kind: 'p',
            text: 'Nous collectons les informations que tu fournis directement lorsque tu :',
          },
          {
            kind: 'ul',
            items: [
              'Crées un compte dans l’application',
              'Utilises l’assistant IA et partages des conversations',
              'Remplis des formulaires ou des enquêtes dans l’application',
              'Contactes notre support',
            ],
          },
          {
            kind: 'p',
            text: 'Ces informations peuvent inclure : nom, adresse e-mail, conversations avec l’assistant IA, réponses à des questionnaires optionnels d’auto-observation (PHQ-9, GAD-7), et toute autre information que tu choisis de partager.',
          },
          { kind: 'h3', text: '1.2. Informations collectées automatiquement' },
          {
            kind: 'p',
            text: 'Quand tu utilises anto, nous collectons automatiquement certaines informations sur ton appareil et l’usage de l’application, notamment :',
          },
          {
            kind: 'ul',
            items: [
              'Informations sur l’appareil (modèle, système d’exploitation, version)',
              'Identifiants uniques de l’appareil',
              'Données d’usage de l’application (fréquence, fonctions utilisées)',
              'Informations techniques et de performance',
            ],
          },
          { kind: 'h3', text: '1.3. Informations d’abonnement' },
          {
            kind: 'p',
            text: 'Quand tu effectues un achat via l’Apple App Store, Apple traite le paiement et nous fournit des informations sur ton abonnement, notamment son statut et la période de facturation. Nous ne stockons pas d’informations de carte bancaire ni de moyens de paiement, car tout passe par Apple.',
          },
        ],
      },
      {
        title: '2. Comment nous utilisons tes informations',
        blocks: [
          { kind: 'p', text: 'Nous utilisons les informations collectées pour :' },
          {
            kind: 'ul',
            items: [
              'Fournir et améliorer le service : nous utilisons tes conversations et données pour personnaliser les réponses de l’assistant IA et améliorer la qualité du service.',
              'Analyse émotionnelle : nous traitons tes conversations pour faire une analyse émotionnelle et repérer des schémas de pensée que tu peux revoir.',
              'Détection de crise : nous analysons ton contenu pour repérer des signaux de risque et proposer des ressources d’aide si besoin.',
              'Gestion des abonnements : nous traitons les informations d’abonnement pour gérer ton compte et donner accès aux fonctions premium.',
              'Communication : nous te contactons pour des mises à jour du service, des changements de conditions ou de politiques, ou pour répondre à tes questions.',
              'Sécurité et prévention de la fraude : nous utilisons des informations pour protéger la sécurité de l’application et prévenir les activités frauduleuses.',
            ],
          },
        ],
      },
      {
        title: '3. Partage des informations',
        blocks: [
          {
            kind: 'p',
            text: 'Nous ne vendons ni ne louons tes informations personnelles à des tiers.',
          },
          { kind: 'p', text: 'Nous partageons des informations uniquement dans les cas suivants :' },
          {
            kind: 'ul',
            items: [
              'Prestataires de services : nous partageons des informations avec des prestataires qui nous aident à faire fonctionner l’application (hébergement, analyse, gestion des paiements via Apple).',
              'Conformité légale : nous pouvons divulguer des informations si la loi l’exige ou en réponse à des demandes légales valides.',
              'Urgences de santé : en cas d’urgence médicale ou de risque imminent de préjudice, nous pouvons partager des informations pertinentes avec les services d’urgence ou des professionnels de santé mentale.',
              'Avec ton consentement : nous partageons des informations lorsque tu nous donnes un consentement explicite.',
            ],
          },
        ],
      },
      {
        title: '4. Sécurité des données',
        blocks: [
          {
            kind: 'p',
            text: 'Nous mettons en place des mesures de sécurité techniques et organisationnelles pour protéger tes informations personnelles contre l’accès non autorisé, l’altération, la divulgation ou la destruction :',
          },
          {
            kind: 'ul',
            items: [
              'Les conversations voyagent chiffrées entre ton téléphone et nos serveurs. Seul toi accèdes à ton compte.',
              'Authentification à deux facteurs lorsque c’est applicable',
              'Accès restreint aux informations personnelles, réservé au personnel autorisé',
              'Surveillance régulière des systèmes pour détecter des vulnérabilités',
              'Respect des normes de sécurité du secteur',
            ],
          },
          {
            kind: 'p',
            text: 'Cependant, aucune méthode de transmission sur Internet ou de stockage électronique n’est sûre à 100 %. Même si nous nous efforçons de protéger tes informations, nous ne pouvons pas garantir une sécurité absolue.',
          },
        ],
      },
      {
        title: '5. Conservation des données',
        blocks: [
          {
            kind: 'p',
            text: 'Nous conservons tes informations personnelles tant que ton compte est actif ou aussi longtemps que nécessaire pour fournir les services, respecter des obligations légales, résoudre des litiges et faire appliquer nos accords.',
          },
          {
            kind: 'p',
            text: 'Tu peux supprimer ton compte et tes données depuis l’app anto. Tu peux aussi le demander par e-mail à soporte@antoapps.com. Nous supprimerons tes informations conformément à nos politiques de conservation et aux exigences légales.',
          },
        ],
      },
      {
        title: '6. Tes droits',
        blocks: [
          { kind: 'p', text: 'Tu as le droit de :' },
          {
            kind: 'ul',
            items: [
              'Accès : demander une copie des informations personnelles que nous détenons sur toi.',
              'Rectification : corriger des informations inexactes ou incomplètes.',
              'Suppression : demander la suppression de tes informations personnelles lorsqu’elles ne sont plus nécessaires.',
              'Portabilité : recevoir tes informations personnelles dans un format structuré et couramment utilisé.',
              'Opposition : t’opposer à l’utilisation de tes informations personnelles dans certaines circonstances.',
              'Retrait du consentement : retirer ton consentement à l’utilisation des données lorsqu’il repose sur le consentement.',
            ],
          },
          {
            kind: 'p',
            text: 'Pour exercer ces droits, contacte-nous à soporte@antoapps.com. Nous répondons aux demandes d’accès, de rectification, de suppression, d’opposition, de portabilité et de retrait du consentement dans un délai maximal de 30 jours calendaires.',
          },
        ],
      },
      {
        title: '7. Confidentialité des mineurs',
        blocks: [
          {
            kind: 'p',
            text: 'anto ne s’adresse pas aux personnes de moins de 18 ans. Nous ne collectons pas sciemment d’informations personnelles auprès de mineurs de moins de 18 ans. Si nous découvrons que nous avons collecté des informations d’un mineur sans le consentement parental, nous prendrons des mesures pour les supprimer.',
          },
        ],
      },
      {
        title: '8. Modifications de cette politique',
        blocks: [
          {
            kind: 'p',
            text: 'Nous pouvons mettre à jour cette Politique de confidentialité de temps à autre. Nous t’informerons des changements importants en publiant la nouvelle politique sur cette page et en mettant à jour la date de « Dernière mise à jour ».',
          },
          {
            kind: 'p',
            text: 'Nous te recommandons de relire cette politique périodiquement pour rester informé de la façon dont nous protégeons tes informations.',
          },
        ],
      },
      {
        title: '9. Transferts internationaux',
        blocks: [
          {
            kind: 'p',
            text: 'Tes informations peuvent être transférées et traitées dans des pays autres que le tien. En utilisant anto, tu consens au transfert de tes informations vers ces pays. Nous veillons à ce que des garanties appropriées soient en place pour protéger tes informations lors de ces transferts.',
          },
        ],
      },
      {
        title: '10. Cookies et technologies similaires',
        blocks: [
          {
            kind: 'p',
            text: 'Nous utilisons des cookies et des technologies similaires pour améliorer ton expérience, analyser l’usage de l’application et personnaliser le contenu. Tu peux gérer tes préférences de cookies dans les réglages de ton appareil ou de ton navigateur.',
          },
        ],
      },
      {
        title: '11. Contact',
        blocks: [
          {
            kind: 'p',
            text: 'Si tu as des questions, des préoccupations ou des demandes liées à cette Politique de confidentialité ou à l’utilisation de tes données personnelles, contacte-nous à :',
          },
          { kind: 'p', text: 'E-mail : soporte@antoapps.com' },
          {
            kind: 'p-link',
            before: 'Pour en savoir plus sur les conditions d’utilisation de l’application, consulte nos ',
            linkText: 'Conditions d’utilisation',
            linkHref: localePath(locale, '/terminos'),
            after: '.',
          },
        ],
      },
    ];
  }

  if (locale === 'pt') {
    return [
      {
        title: '1. Informações que coletamos',
        blocks: [
          { kind: 'h3', text: '1.1. Informações que você fornece' },
          {
            kind: 'p',
            text: 'Coletamos informações que você nos fornece diretamente quando:',
          },
          {
            kind: 'ul',
            items: [
              'Cria uma conta no aplicativo',
              'Usa o assistente de IA e compartilha conversas',
              'Preenche formulários ou pesquisas no aplicativo',
              'Fala com o nosso suporte',
            ],
          },
          {
            kind: 'p',
            text: 'Essas informações podem incluir: nome, endereço de e-mail, conversas com o assistente de IA, respostas a questionários opcionais de auto-observação (PHQ-9, GAD-7) e qualquer outra informação que você escolha compartilhar.',
          },
          { kind: 'h3', text: '1.2. Informações coletadas automaticamente' },
          {
            kind: 'p',
            text: 'Quando você usa a Anto, coletamos automaticamente algumas informações sobre o seu dispositivo e o uso do aplicativo, incluindo:',
          },
          {
            kind: 'ul',
            items: [
              'Informações do dispositivo (modelo, sistema operacional, versão)',
              'Identificadores únicos do dispositivo',
              'Dados de uso do aplicativo (frequência de uso, funções utilizadas)',
              'Informações de diagnóstico e desempenho',
            ],
          },
          { kind: 'h3', text: '1.3. Informações de assinaturas' },
          {
            kind: 'p',
            text: 'Quando você faz uma compra pela Apple App Store, a Apple processa o pagamento e nos fornece informações sobre a sua assinatura, incluindo o status da assinatura e o período de cobrança. Não armazenamos informações de cartão de crédito ou de métodos de pagamento, pois tudo é tratado pela Apple.',
          },
        ],
      },
      {
        title: '2. Como usamos suas informações',
        blocks: [
          { kind: 'p', text: 'Usamos as informações coletadas para:' },
          {
            kind: 'ul',
            items: [
              'Fornecer e melhorar o serviço: Usamos suas conversas e dados para personalizar as respostas do assistente de IA e melhorar a qualidade do serviço.',
              'Análise emocional: Tratamos suas conversas para fazer análise emocional e identificar padrões de pensamento que você pode revisar.',
              'Detecção de crise: Analisamos seu conteúdo para identificar sinais de risco e oferecer recursos de apoio quando for necessário.',
              'Gestão de assinaturas: Tratamos informações de assinatura para gerenciar sua conta e dar acesso a funcionalidades premium.',
              'Comunicação: Entramos em contato com você sobre atualizações do serviço, mudanças nos termos ou nas políticas, ou para responder às suas perguntas.',
              'Segurança e prevenção de fraude: Usamos informações para proteger a segurança do aplicativo e prevenir atividades fraudulentas.',
            ],
          },
        ],
      },
      {
        title: '3. Compartilhamento de informações',
        blocks: [
          {
            kind: 'p',
            text: 'Não vendemos nem alugamos suas informações pessoais a terceiros.',
          },
          { kind: 'p', text: 'Compartilhamos informações apenas nas seguintes circunstâncias:' },
          {
            kind: 'ul',
            items: [
              'Fornecedores de serviços: Compartilhamos informações com fornecedores de serviços que nos ajudam a operar o aplicativo (hospedagem, análise, processamento de pagamentos pela Apple).',
              'Cumprimento legal: Podemos divulgar informações se isso for exigido por lei ou em resposta a solicitações legais válidas.',
              'Emergências de saúde: Em casos de emergência médica ou risco iminente de dano, podemos compartilhar informações relevantes com serviços de emergência ou profissionais de saúde mental.',
              'Com o seu consentimento: Compartilhamos informações quando você nos dá consentimento explícito para isso.',
            ],
          },
        ],
      },
      {
        title: '4. Segurança dos dados',
        blocks: [
          {
            kind: 'p',
            text: 'Adotamos medidas de segurança técnicas e organizacionais para proteger suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição:',
          },
          {
            kind: 'ul',
            items: [
              'As conversas viajam criptografadas entre seu celular e nossos servidores. Só você acessa sua conta.',
              'Autenticação de dois fatores quando aplicável',
              'Acesso restrito às informações pessoais, apenas para pessoal autorizado',
              'Monitoramento regular dos sistemas para detectar vulnerabilidades',
              'Conformidade com padrões de segurança do setor',
            ],
          },
          {
            kind: 'p',
            text: 'No entanto, nenhum método de transmissão pela internet ou de armazenamento eletrônico é 100% seguro. Embora nos esforcemos para proteger suas informações, não podemos garantir segurança absoluta.',
          },
        ],
      },
      {
        title: '5. Retenção de dados',
        blocks: [
          {
            kind: 'p',
            text: 'Mantemos suas informações pessoais enquanto sua conta estiver ativa ou pelo tempo necessário para prestar os serviços, cumprir obrigações legais, resolver disputas e fazer cumprir nossos acordos.',
          },
          {
            kind: 'p',
            text: 'Você pode excluir sua conta e seus dados pelo aplicativo Anto. Também pode solicitar isso por e-mail em soporte@antoapps.com. Excluiremos suas informações de acordo com nossas políticas de retenção e exigências legais.',
          },
        ],
      },
      {
        title: '6. Seus direitos',
        blocks: [
          { kind: 'p', text: 'Você tem direito a:' },
          {
            kind: 'ul',
            items: [
              'Acesso: Solicitar uma cópia das informações pessoais que temos sobre você.',
              'Retificação: Corrigir informações inexatas ou incompletas.',
              'Exclusão: Solicitar a exclusão das suas informações pessoais quando elas não forem mais necessárias.',
              'Portabilidade: Receber suas informações pessoais em um formato estruturado e de uso comum.',
              'Oposição: Opor-se ao tratamento das suas informações pessoais em determinadas circunstâncias.',
              'Retirada do consentimento: Retirar seu consentimento para o tratamento de dados quando ele se basear em consentimento.',
            ],
          },
          {
            kind: 'p',
            text: 'Para exercer esses direitos, fale conosco em soporte@antoapps.com. Respondemos às solicitações de acesso, retificação, exclusão, oposição, portabilidade e retirada do consentimento em no máximo 30 dias corridos.',
          },
        ],
      },
      {
        title: '7. Privacidade de menores',
        blocks: [
          {
            kind: 'p',
            text: 'A Anto não se destina a menores de 18 anos. Não coletamos intencionalmente informações pessoais de menores de 18 anos. Se descobrirmos que coletamos informações de um menor sem o consentimento dos pais, tomaremos medidas para excluir essas informações.',
          },
        ],
      },
      {
        title: '8. Alterações desta Política',
        blocks: [
          {
            kind: 'p',
            text: 'Podemos atualizar esta Política de Privacidade de tempos em tempos. Avisaremos você sobre mudanças significativas publicando a nova política nesta página e atualizando a data de "Última atualização".',
          },
          {
            kind: 'p',
            text: 'Recomendamos que você revise esta política periodicamente para se manter informado sobre como protegemos suas informações.',
          },
        ],
      },
      {
        title: '9. Transferências internacionais',
        blocks: [
          {
            kind: 'p',
            text: 'Suas informações podem ser transferidas e tratadas em países diferentes do seu. Ao usar a Anto, você consente a transferência das suas informações para esses países. Garantimos que haja salvaguardas adequadas para proteger suas informações nessas transferências.',
          },
        ],
      },
      {
        title: '10. Cookies e tecnologias semelhantes',
        blocks: [
          {
            kind: 'p',
            text: 'Usamos cookies e tecnologias semelhantes para melhorar sua experiência, analisar o uso do aplicativo e personalizar o conteúdo. Você pode gerenciar suas preferências de cookies nas configurações do seu dispositivo ou navegador.',
          },
        ],
      },
      {
        title: '11. Contato',
        blocks: [
          {
            kind: 'p',
            text: 'Se você tiver perguntas, dúvidas ou solicitações relacionadas a esta Política de Privacidade ou ao tratamento dos seus dados pessoais, fale conosco em:',
          },
          { kind: 'p', text: 'E-mail: soporte@antoapps.com' },
          {
            kind: 'p-link',
            before: 'Para mais informações sobre os termos de uso do aplicativo, consulte nossos ',
            linkText: 'Termos de Serviço',
            linkHref: localePath(locale, '/terminos'),
            after: '.',
          },
        ],
      },
    ];
  }

  return [
    {
      title: '1. Información que Recopilamos',
      blocks: [
        { kind: 'h3', text: '1.1. Información que Proporcionas' },
        {
          kind: 'p',
          text: 'Recopilamos información que nos proporcionas directamente cuando:',
        },
        {
          kind: 'ul',
          items: [
            'Creas una cuenta en la aplicación',
            'Utilizas el asistente AI y compartes conversaciones',
            'Completas formularios o encuestas dentro de la aplicación',
            'Contactas nuestro soporte',
          ],
        },
        {
          kind: 'p',
          text: 'Esta información puede incluir: nombre, dirección de correo electrónico, conversaciones con el asistente AI, respuestas a cuestionarios opcionales de autoobservación (PHQ-9, GAD-7), y cualquier otra información que elijas compartir.',
        },
        { kind: 'h3', text: '1.2. Información Recopilada Automáticamente' },
        {
          kind: 'p',
          text: 'Cuando usas Anto, recopilamos automáticamente cierta información sobre tu dispositivo y uso de la aplicación, incluyendo:',
        },
        {
          kind: 'ul',
          items: [
            'Información del dispositivo (modelo, sistema operativo, versión)',
            'Identificadores únicos del dispositivo',
            'Datos de uso de la aplicación (frecuencia de uso, funciones utilizadas)',
            'Información de diagnóstico y rendimiento',
          ],
        },
        { kind: 'h3', text: '1.3. Información de Suscripciones' },
        {
          kind: 'p',
          text: 'Cuando realizas una compra a través de Apple App Store, Apple procesa el pago y nos proporciona información sobre tu suscripción, incluyendo el estado de la suscripción y el período de facturación. No almacenamos información de tarjetas de crédito o métodos de pago, ya que todo se maneja a través de Apple.',
        },
      ],
    },
    {
      title: '2. Cómo Usamos tu Información',
      blocks: [
        { kind: 'p', text: 'Utilizamos la información recopilada para:' },
        {
          kind: 'ul',
          items: [
            'Proporcionar y mejorar el servicio: Utilizamos tus conversaciones y datos para personalizar las respuestas del asistente AI y mejorar la calidad del servicio.',
            'Análisis emocional: Procesamos tus conversaciones para realizar análisis emocional e identificar patrones de pensamiento que tú puedes revisar.',
            'Detección de crisis: Analizamos tu contenido para identificar señales de riesgo y ofrecer recursos de apoyo cuando sea necesario.',
            'Gestión de suscripciones: Procesamos información de suscripción para gestionar tu cuenta y proporcionar acceso a funcionalidades premium.',
            'Comunicación: Te contactamos sobre actualizaciones del servicio, cambios en términos o políticas, o para responder a tus consultas.',
            'Seguridad y prevención de fraude: Utilizamos información para proteger la seguridad de la aplicación y prevenir actividades fraudulentas.',
          ],
        },
      ],
    },
    {
      title: '3. Compartir Información',
      blocks: [
        {
          kind: 'p',
          text: 'No vendemos ni alquilamos tu información personal a terceros.',
        },
        { kind: 'p', text: 'Compartimos información solo en las siguientes circunstancias:' },
        {
          kind: 'ul',
          items: [
            'Proveedores de servicios: Compartimos información con proveedores de servicios que nos ayudan a operar la aplicación (hosting, análisis, procesamiento de pagos a través de Apple).',
            'Cumplimiento legal: Podemos divulgar información si es requerido por ley o en respuesta a solicitudes legales válidas.',
            'Emergencias de salud: En casos de emergencia médica o riesgo inminente de daño, podemos compartir información relevante con servicios de emergencia o profesionales de salud mental.',
            'Con tu consentimiento: Compartimos información cuando nos das consentimiento explícito para hacerlo.',
          ],
        },
      ],
    },
    {
      title: '4. Seguridad de los Datos',
      blocks: [
        {
          kind: 'p',
          text: 'Implementamos medidas de seguridad técnicas y organizativas para proteger tu información personal contra acceso no autorizado, alteración, divulgación o destrucción:',
        },
        {
          kind: 'ul',
          items: [
            'Las conversaciones viajan cifradas entre tu teléfono y nuestros servidores. Solo tú accedes a tu cuenta.',
            'Autenticación de dos factores cuando sea aplicable',
            'Acceso restringido a información personal solo para personal autorizado',
            'Monitoreo regular de sistemas para detectar vulnerabilidades',
            'Cumplimiento con estándares de seguridad de la industria',
          ],
        },
        {
          kind: 'p',
          text: 'Sin embargo, ningún método de transmisión por Internet o almacenamiento electrónico es 100% seguro. Aunque nos esforzamos por proteger tu información, no podemos garantizar seguridad absoluta.',
        },
      ],
    },
    {
      title: '5. Retención de Datos',
      blocks: [
        {
          kind: 'p',
          text: 'Conservamos tu información personal mientras tu cuenta esté activa o según sea necesario para proporcionar servicios, cumplir con obligaciones legales, resolver disputas y hacer cumplir nuestros acuerdos.',
        },
          {
            kind: 'p',
            text: 'Puedes borrar tu cuenta y tus datos desde la app Anto. También puedes pedirlo por correo a soporte@antoapps.com. Eliminaremos tu información de acuerdo con nuestras políticas de retención y requisitos legales.',
          },
        ],
      },
      {
        title: '6. Tus Derechos',
        blocks: [
          { kind: 'p', text: 'Tienes derecho a:' },
          {
            kind: 'ul',
            items: [
              'Acceso: Solicitar una copia de la información personal que tenemos sobre ti.',
              'Rectificación: Corregir información inexacta o incompleta.',
              'Eliminación: Solicitar la eliminación de tu información personal cuando ya no sea necesaria.',
              'Portabilidad: Recibir tu información personal en un formato estructurado y de uso común.',
              'Oposición: Oponerte al procesamiento de tu información personal en ciertas circunstancias.',
              'Retirar consentimiento: Retirar tu consentimiento para el procesamiento de datos cuando se base en consentimiento.',
            ],
          },
          {
            kind: 'p',
            text: 'Para ejercer estos derechos, contáctanos en soporte@antoapps.com. Respondemos las solicitudes de acceso, rectificación, eliminación, oposición, portabilidad y retirar consentimiento en un máximo de 30 días corridos.',
          },
        ],
      },
    {
      title: '7. Privacidad de Menores',
      blocks: [
        {
          kind: 'p',
          text: 'Anto no está dirigido a menores de 18 años. No recopilamos intencionalmente información personal de menores de 18 años. Si descubrimos que hemos recopilado información de un menor sin el consentimiento de los padres, tomaremos medidas para eliminar esa información.',
        },
      ],
    },
    {
      title: '8. Cambios a esta Política',
      blocks: [
        {
          kind: 'p',
          text: 'Podemos actualizar esta Política de Privacidad ocasionalmente. Te notificaremos sobre cambios significativos publicando la nueva política en esta página y actualizando la fecha de "Última actualización".',
        },
        {
          kind: 'p',
          text: 'Te recomendamos revisar esta política periódicamente para estar informado sobre cómo protegemos tu información.',
        },
      ],
    },
    {
      title: '9. Transferencias Internacionales',
      blocks: [
        {
          kind: 'p',
          text: 'Tu información puede ser transferida y procesada en países distintos al tuyo. Al usar Anto, consientes la transferencia de tu información a estos países. Nos aseguramos de que se implementen salvaguardas adecuadas para proteger tu información en estas transferencias.',
        },
      ],
    },
    {
      title: '10. Cookies y Tecnologías Similares',
      blocks: [
        {
          kind: 'p',
          text: 'Utilizamos cookies y tecnologías similares para mejorar tu experiencia, analizar el uso de la aplicación y personalizar el contenido. Puedes gestionar tus preferencias de cookies a través de la configuración de tu dispositivo o navegador.',
        },
      ],
    },
    {
      title: '11. Contacto',
      blocks: [
        {
          kind: 'p',
          text: 'Si tienes preguntas, inquietudes o solicitudes relacionadas con esta Política de Privacidad o el manejo de tus datos personales, contáctanos en:',
        },
        { kind: 'p', text: 'Email: soporte@antoapps.com' },
        {
          kind: 'p-link',
          before: 'Para más información sobre los términos de uso de la aplicación, consulta nuestros ',
          linkText: 'Términos de Servicio',
          linkHref: localePath(locale, '/terminos'),
          after: '.',
        },
      ],
    },
  ];
}

function buildPrivacyPageCopy(locale: LegalLocale): LegalPageCopy {
  if (locale === 'en') {
    return {
      breadcrumbs: {
        homeLabel: 'Home',
        homeHref: localePath(locale, '/'),
        currentLabel: 'Privacy',
      },
      title: 'Privacy Policy',
      lastUpdated: 'Last updated: December 2026',
      sections: buildPrivacySections(locale),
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
        currentLabel: 'Privacidade',
      },
      title: 'Política de Privacidade',
      lastUpdated: 'Última atualização: dezembro de 2026',
      sections: buildPrivacySections(locale),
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
        currentLabel: 'Confidentialité',
      },
      title: 'Politique de confidentialité',
      lastUpdated: 'Dernière mise à jour : décembre 2026',
      sections: buildPrivacySections(locale),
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
      currentLabel: 'Privacidad',
    },
    title: 'Política de Privacidad',
    lastUpdated: 'Última actualización: Diciembre 2026',
    sections: buildPrivacySections(locale),
    disclaimer:
      'Anto no diagnostica ni sustituye a un terapeuta. Si estás en crisis, busca ayuda de emergencia en tu país.',
    crisisLinkLabel: 'Líneas de emergencia por país',
    crisisLinkHref: CRISIS_LINES_HREF,
    crisisExternalHint: 'Abre en una pestaña nueva',
  };
}

export function privacyPageMetadata(locale: LegalLocale): Metadata {
  const meta = locale === 'fr' ? metadataFr : metadataByLocale[resolveCopyLocale(locale)];
  return buildLocalizedPageMetadata(locale, '/privacidad', meta);
}

export function getPrivacyPageCopy(locale: LegalLocale): LegalPageCopy {
  if (locale === 'fr') return buildPrivacyPageCopy('fr');
  const requestedLocale = locale;
  locale = resolveCopyLocale(locale);
  return withFrenchUrlFallback(requestedLocale, buildPrivacyPageCopy(locale));
}

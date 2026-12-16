import type { PsychoeducationGuide, PsychoeducationSlug } from './types';

const SLUGS = {
  tcc: 'que-es-tcc' as const,
  distortions: 'distorsiones-cognitivas' as const,
  distortionsMap: 'mapa-distorsiones-cognitivas' as const,
  abc: 'tecnica-abc' as const,
  anxiety: 'ansiedad-y-preocupacion' as const,
  scales: 'escalas-phq9-gad7' as const,
  selfCompassion: 'autocompasion' as const,
  sleep: 'higiene-sueno-salud-mental' as const,
  sleepMap: 'mapa-sueno-e-insomnio' as const,
  mindfulness: 'mindfulness-guia-breve' as const,
  depression: 'depresion-guia-breve' as const,
  behavioralActivation: 'activacion-conductual' as const,
  ocdErp: 'toc-y-erp' as const,
  trauma: 'trauma-y-tept' as const,
  anger: 'manejo-ira' as const,
  grounding: 'grounding-ansiedad-crisis' as const,
  stress: 'estres-y-carga' as const,
  emotionRegulation: 'regulacion-emocional' as const,
  grief: 'duelo-y-perdida' as const,
  burnout: 'agotamiento-y-burnout' as const,
};

export const guidesPartB: Partial<Record<PsychoeducationSlug, PsychoeducationGuide>> = {
  [SLUGS.depression]: {
    slug: SLUGS.depression,
    readingMinutes: 7,
    meta: {
      title: 'Dépression : signes et premiers pas | Anto',
      description:
        'Dépression : signes fréquents, différence avec la tristesse, et pistes comme l’activation comportementale. Psychoéducation ; ne remplace pas un suivi.',
      openGraphTitle: 'Dépression — guide de psychoéducation',
      openGraphDescription:
        'Comprendre les signes dépressifs et des outils concrets pour reprendre une routine et du lien.',
    },
    hero: {
      title: 'Dépression : guide bref de psychoéducation',
      subtitle:
        'Quand ça peut être plus qu’un coup de blues passager, et quels petits pas aident souvent, d’après les recherches.',
    },
    sections: [
      {
        heading: 'Plus que de la tristesse',
        paragraphs: [
          'La dépression, ce n’est pas seulement « être triste ». Elle inclut souvent une perte d’intérêt, une fatigue persistante, des difficultés de concentration, des changements de sommeil ou d’appétit, un sentiment de culpabilité et, parfois, des pensées selon lesquelles ça ne vaut plus la peine de continuer.',
          'La tristesse après une perte est humaine et reste souvent liée à un événement précis. La dépression peut durer des semaines, toucher plusieurs pans de la vie, et ne s’apaise pas juste en se reposant.',
        ],
      },
      {
        heading: 'Signes fréquents',
        bullets: [
          'Anhédonie : ce qui plaisait avant ne motive plus',
          'Fatigue ou lenteur, même sans effort physique',
          'Autocritique intense ou sentiment d’inutilité',
          'Isolement social et abandon des routines',
          'Pensées récurrentes de mort (demande une aide urgente)',
        ],
      },
      {
        heading: 'Ce qui aide souvent',
        paragraphs: [
          // REVISAR FR: formulation sans « thérapie » / « traitement » affirmés
          'Les recherches portent souvent sur la TCC et l’activation comportementale, le soutien social, une activité physique modérée et, lorsqu’un professionnel l’indique, un accompagnement médicamenteux. Le premier pas pratique consiste souvent à reprendre de petites actions, même sans envie.',
        ],
      },
      {
        heading: 'Dans anto',
        paragraphs: [
          'Dans le hub, tu trouves des exercices (TCC, ABC, mindfulness) pour les moments où parler ne suffit pas. Ce n’est pas un traitement et ne remplace pas un professionnel. anto n’établit pas de diagnostic et ne prescrit pas de médicaments.',
        ],
      },
    ],
    relatedSlugs: [SLUGS.behavioralActivation, SLUGS.scales, SLUGS.grief],
    disclaimer:
      'Matériel de psychoéducation. N’établit pas de diagnostic. Ne remplace pas une évaluation ni un suivi professionnel. Si tu as des idées de te faire du mal, cherche de l’aide d’urgence immédiatement.',
    cta: { label: 'Accompagnement dans anto →', path: '/bienvenida' },
  },
  [SLUGS.behavioralActivation]: {
    slug: SLUGS.behavioralActivation,
    readingMinutes: 6,
    meta: {
      title: 'Activation comportementale : agir d’abord | Anto',
      description:
        'Activation comportementale : planifier de petites activités quand le moral est bas, même sans motivation. Psychoéducation ; ne remplace pas un suivi.',
      openGraphTitle: 'Activation comportementale — guide bref',
      openGraphDescription:
        'Retrouver routine et moral avec de petits pas comportementaux, durables.',
    },
    hero: {
      title: 'Activation comportementale',
      subtitle:
        'Agir d’abord, sentir ensuite : une pièce clé de la TCC face à la dépression.',
    },
    sections: [
      {
        heading: 'L’idée',
        paragraphs: [
          'Dans la dépression, le cycle « je me sens mal → je m’isole → je me sens pire » est très courant. L’activation comportementale propose de planifier des activités qui ont de la valeur (social, plaisir, réussite, santé), même quand la motivation est basse.',
          'Il ne s’agit pas de tout faire d’un coup : on commence par de petits pas et on note comment le moral change avant et après.',
        ],
      },
      {
        heading: 'Types d’activité',
        bullets: [
          'Plaisir : quelque chose que tu aimais avant, même 10 minutes',
          'Réussite : une tâche minimale (se doucher, ranger un coin)',
          'Social : un message ou un appel bref',
          'Santé : une courte marche, manger quelque chose de nourrissant',
        ],
      },
      {
        heading: 'Comment commencer aujourd’hui',
        paragraphs: [
          'Choisis une seule activité de moins de 15 minutes. Avant, note ton moral de 0 à 10. Fais-la. Ensuite, note à nouveau. Si ça ne monte pas, ce n’est pas un échec : la régularité compte plus qu’un seul jour.',
        ],
      },
      {
        heading: 'Dans anto',
        paragraphs: [
          'Dans le hub, tu trouves des exercices (TCC, ABC, mindfulness) pour les moments où parler ne suffit pas. Ce n’est pas un traitement et ne remplace pas un professionnel.',
        ],
      },
    ],
    relatedSlugs: [SLUGS.depression, SLUGS.tcc, SLUGS.abc],
    disclaimer:
      'Psychoéducation fondée sur des recherches. Ne remplace pas une thérapie individuelle. Si tu n’arrives pas à sortir du lit plusieurs jours, consulte un professionnel.',
    cta: { label: 'Organiser des tâches dans anto →', path: '/app' },
  },
  [SLUGS.ocdErp]: {
    slug: SLUGS.ocdErp,
    readingMinutes: 8,
    meta: {
      title: 'TOC et ERP : exposition avec prévention | Anto',
      description:
        'TOC et ERP : obsessions, compulsions, exemples, et ce qu’est l’exposition avec prévention de la réponse. Ne remplace pas une aide professionnelle.',
      openGraphTitle: 'TOC et ERP — guide de psychoéducation',
      openGraphDescription:
        'Le cycle obsessions–compulsions, et ce qu’est l’ERP. Guide éducatif ; n’indique pas de traitement.',
    },
    hero: {
      title: 'TOC et exposition avec prévention de la réponse (ERP)',
      subtitle:
        'Ce que sont les obsessions et les compulsions, et ce qu’est l’ERP. Ce guide informe ; il n’établit pas de diagnostic et n’indique pas de traitement.',
    },
    sections: [
      {
        heading: 'Qu’est-ce que le TOC',
        paragraphs: [
          'Le trouble obsessionnel-compulsif (TOC) implique des obsessions (pensées, images ou impulsions intrusives qui génèrent de l’anxiété) et des compulsions (comportements ou rituels mentaux pour réduire le malaise). Le cycle se renforce à court terme, mais maintient le problème.',
        ],
      },
      {
        heading: 'Exemples fréquents',
        bullets: [
          'Peur de contamination et lavage excessif',
          'Doute (« ai-je fermé la porte ? ») et vérifications répétées',
          'Pensées intrusives de nuire et rituels de neutralisation',
          'Besoin de symétrie ou d’un ordre « parfait »',
        ],
      },
      {
        heading: 'Qu’est-ce que l’ERP ?',
        paragraphs: [
          'L’exposition avec prévention de la réponse (ERP) consiste à faire face progressivement aux déclencheurs (exposition) sans réaliser la compulsion (prévention de la réponse). Avec la répétition, le cerveau apprend que l’anxiété baisse sans le rituel.',
          'L’ERP doit être planifiée avec un professionnel formé au TOC, surtout si les symptômes sont sévères.',
        ],
      },
      {
        heading: 'Dans anto',
        paragraphs: [
          // REVISAR FR: « traitement » évité à l’affirmative
          'Dans le hub, tu trouves des exercices (TCC, ABC, mindfulness) pour les moments où parler ne suffit pas. Ce n’est pas un traitement et ne remplace pas un professionnel. Un TOC modéré ou sévère demande un accompagnement clinique spécialisé.',
        ],
      },
    ],
    relatedSlugs: [SLUGS.anxiety, SLUGS.tcc, SLUGS.abc],
    disclaimer:
      'Psychoéducation. Ce n’est pas un diagnostic de TOC et ne remplace pas un suivi professionnel. L’ERP sans supervision peut aggraver les symptômes dans les cas sévères. Consulte un spécialiste.',
    cta: { label: 'Découvrir anto →', path: '/app' },
  },
  [SLUGS.trauma]: {
    slug: SLUGS.trauma,
    readingMinutes: 8,
    meta: {
      title: 'Trauma et TSPT : réactions du corps | Anto',
      description:
        'Trauma et TSPT : ce qu’est un trauma, réactions fréquentes comme les flashbacks, et quand chercher une aide spécialisée. Ne remplace pas un suivi pro.',
      openGraphTitle: 'Trauma et TSPT — guide bref',
      openGraphDescription:
        'Psychoéducation sur les réponses au trauma et des pistes de récupération appuyées par la recherche.',
    },
    hero: {
      title: 'Trauma et TSPT : guide de psychoéducation',
      subtitle:
        'Ton corps et ton esprit peuvent réagir intensément après des événements écrasants — ça ne veut pas dire que tu es « cassé·e ».',
    },
    sections: [
      {
        heading: 'Qu’est-ce que le trauma',
        paragraphs: [
          'Le trauma psychologique survient quand une expérience dépasse ta capacité à faire face à ce moment-là. Ça peut être un événement unique (accident, agression) ou prolongé (maltraitance, négligence). La réaction dépend du contexte, pas de la « force » de la personne.',
        ],
      },
      {
        heading: 'Signes fréquents du TSPT',
        bullets: [
          'Revécu : souvenirs intrusifs, cauchemars, flashbacks',
          'Évitement de lieux, personnes ou sensations qui rappellent l’événement',
          'Hypervigilance : sursauts, tension, difficulté à se détendre',
          'Changements d’humeur et de pensée (culpabilité, méfiance, engourdissement)',
        ],
      },
      {
        heading: 'Approches avec un appui empirique',
        paragraphs: [
          // REVISAR FR: heading sans « traitements » ; approches nommées (TCC, EMDR)
          'Des approches comme la TCC centrée sur le trauma, l’EMDR et l’exposition prolongée ont un appui pour le TSPT. Un soutien social sûr et la stabilisation (sommeil, routine, régulation) comptent aussi. Le processus prend du temps et ne se force pas.',
        ],
      },
      {
        heading: 'Dans anto',
        paragraphs: [
          'Dans le hub, tu trouves des exercices (TCC, ABC, mindfulness) pour les moments où parler ne suffit pas. Ce n’est pas un traitement et ne remplace pas un professionnel. Un trauma complexe demande un·e clinicien·ne formé·e au trauma.',
        ],
      },
    ],
    relatedSlugs: [SLUGS.grounding, SLUGS.mindfulness, SLUGS.anxiety],
    disclaimer:
      'Matériel éducatif. N’établit pas de diagnostic de TSPT. Si tu as des flashbacks intenses ou un risque de te faire du mal, cherche une aide professionnelle spécialisée.',
    cta: { label: 'Continuer dans anto →', path: '/bienvenida' },
  },
  [SLUGS.anger]: {
    slug: SLUGS.anger,
    readingMinutes: 6,
    meta: {
      title: 'Gérer la colère : comprendre et choisir | Anto',
      description:
        'Gérer la colère : ce qui la déclenche, signaux corporels précoces et stratégies pour choisir comment répondre. Psychoéducation ; ne remplace pas un suivi.',
      openGraphTitle: 'Gérer la colère — guide bref',
      openGraphDescription:
        'Repérer les déclencheurs et baisser l’intensité avant de réagir.',
    },
    hero: {
      title: 'Gérer la colère',
      subtitle:
        'La colère n’est pas l’ennemie : le but est de la comprendre et de choisir des réponses qui ne te blessent ni toi ni les autres.',
    },
    sections: [
      {
        heading: 'Colère vs. agression',
        paragraphs: [
          'Ressentir de la colère est normal quand tu perçois une injustice, un manque de respect ou une menace. Le problème apparaît quand l’expression est impulsive, disproportionnée ou blessante. La colère suit souvent une courbe : elle monte vite et redescend si on ne la nourrit pas avec de la rumination.',
        ],
      },
      {
        heading: 'Signaux précoces',
        bullets: [
          'Tension dans la mâchoire, les poings ou la poitrine',
          'Pensées en « toujours » ou « jamais »',
          'Chaleur au visage, respiration accélérée',
          'Envie d’interrompre, de crier ou de frapper',
        ],
      },
      {
        heading: 'Stratégies utiles',
        paragraphs: [
          'Pour la montée : une pause de 90 secondes, une respiration lente, quitter physiquement la situation si c’est sûr. Sur le long terme : repérer les déclencheurs, questionner les interprétations (était-ce volontaire ?), pratiquer l’assertivité et résoudre des problèmes concrets.',
        ],
      },
      {
        heading: 'Dans anto',
        paragraphs: [
          'Dans le hub, tu trouves des exercices (TCC, ABC, mindfulness) pour les moments où parler ne suffit pas. Ce n’est pas un traitement et ne remplace pas un professionnel.',
        ],
      },
    ],
    relatedSlugs: [SLUGS.abc, SLUGS.distortions, SLUGS.grounding],
    disclaimer:
      'Guide de psychoéducation. Ne remplace pas une thérapie ni une évaluation professionnelle. Si la colère mène à la violence ou à la peur dans ton entourage, cherche une aide professionnelle et, s’il y a un risque, des services de protection.',
    cta: { label: 'Pratiquer dans anto →', path: '/bienvenida' },
  },
  [SLUGS.grounding]: {
    slug: SLUGS.grounding,
    readingMinutes: 7,
    meta: {
      title: 'Technique 5-4-3-2-1 (grounding) | Anto',
      description:
        'Technique 5-4-3-2-1 de grounding pas à pas : ancre-toi au présent avec les cinq sens quand l’anxiété monte. Ne remplace pas une aide professionnelle.',
      openGraphTitle: 'Quand l’anxiété monte — grounding 5-4-3-2-1',
      openGraphDescription:
        'Exercice 5-4-3-2-1 et ancres sensorielles quand l’anxiété monte. Guide bref de grounding + chemin vers la carte de l’anxiété.',
      keywords:
        'grounding, ancrage, exercice grounding, technique 5-4-3-2-1, cinq sens, anxiété, crise, attaque de panique, anxiété aiguë, ancres sensorielles, dissociation, psychoéducation, Anto',
    },
    hero: {
      title: 'Quand l’anxiété monte',
      subtitle:
        'Quand le corps réagit comme si le danger était immédiat, il faut d’abord atterrir ; penser vient après.',
      scanLink: {
        label: 'Aller à l’exercice 5-4-3-2-1 →',
        sectionHeading: 'Exercice 5-4-3-2-1',
      },
    },
    pullQuote:
      'Il ne s’agit pas de « penser positif ». Il s’agit de revenir au corps assez longtemps pour que la vague ne t’emporte pas tout entier.',
    figure: {
      src: '/assets/images/editorial/anto-editorial-hero-evening.webp',
      alt: 'Personne assise de dos sur le lit au crépuscule, regardant la ville par la fenêtre — le moment calme quand l’anxiété monte',
      caption: 'Commence par ce qui est déjà là : la lumière, le corps, la fenêtre.',
      width: 1536,
      height: 1024,
      objectPosition: '50% 40%',
      desktopAspectRatio: '3 / 2',
      placeAfterHeading: 'Exercice 5-4-3-2-1',
    },
    sections: [
      {
        heading: 'Qu’est-ce que le grounding',
        paragraphs: [
          'Le grounding (ancrage) rassemble des gestes simples qui ramènent l’attention à ce que tu peux voir, toucher, entendre, sentir ou goûter maintenant. Ils ne résolvent pas ce qui fait mal en profondeur : ils baissent l’activation pour que tu puisses penser un peu plus clairement, demander de l’aide, ou attendre que la vague passe.',
          'On les utilise dans l’anxiété intense, la panique, une dissociation légère, ou quand un souvenir t’arrache du présent. Ce sont des outils de stabilisation, pas un traitement à eux seuls.',
        ],
      },
      {
        heading: 'Comment ça se sent dans le corps',
        paragraphs: [
          'Avant de « faire quelque chose », ça aide de reconnaître le signal : cœur qui s’accélère, poitrine serrée, mains froides, esprit qui saute, sensation de ne pas être tout à fait là.',
        ],
        bullets: [
          'Le corps peut lire une menace même sans danger objectif.',
          'Le grounding ne nie pas l’émotion : il lui donne un cadre sensoriel plus large.',
        ],
      },
      {
        heading: 'Exercice 5-4-3-2-1',
        paragraphs: [
          'Si l’intensité est à 9/10, commence par une seule ancre (pieds au sol) avant le 5-4-3-2-1 complet.',
        ],
        ordered: true,
        bullets: [
          '5 choses que tu vois — choisis des détails concrets (un bord, une couleur, une ombre) ; n’invente pas toute la pièce d’un coup.',
          '4 choses que tu touches — température, texture, poids. Les vêtements, le siège, tes propres mains.',
          '3 choses que tu entends — près ou loin : un moteur, ta respiration, une horloge, des voix dans une autre pièce.',
          '2 choses que tu sens — ou, s’il n’y a pas d’odeur claire, rappelle-toi une odeur familière sans forcer la scène.',
          '1 chose que tu goûtes — une gorgée d’eau, le goût dans la bouche, ou simplement remarquer la langue.',
        ],
        closing:
          'Fais-le lentement. Si un sens ne répond pas, passe au suivant. Il n’y a pas de note parfaite : travaille avec ce que tu trouves.',
      },
      {
        heading: 'Autres options rapides',
        paragraphs: [
          'Si le 5-4-3-2-1 te semble long, change d’ancre : un glaçon dans la main, dire à voix haute où tu es et quel jour on est, compter à rebours de 3 en 3, ou décrire un objet comme si quelqu’un ne pouvait pas le voir.',
          'L’idée, c’est d’engager les sens, pas d’analyser le problème à ce moment-là.',
        ],
      },
      {
        heading: 'Quand c’est une crise',
        emphasis: 'crisis',
        paragraphs: [
          'Le grounding aide à faire redescendre la vague. Ça ne suffit pas s’il y a des idées de te faire du mal, un risque immédiat pour toi ou pour quelqu’un, ou si tu ne peux plus te prendre en charge pour le basique.',
          'Dans ce cas, contacte les urgences locales ou une ligne de crise de ton pays. anto peut montrer des ressources face à des signes de risque ; il ne remplace pas ces services.',
        ],
        link: {
          label: 'Trouver une ligne de crise près de chez toi →',
          href: 'https://findahelpline.com/',
          external: true,
        },
      },
    ],
    productMoment: {
      title: 'Comme ça se voit dans anto',
      body: 'Tu peux l’écrire tel quel et recevoir un pas concret, sans pression de « tout réparer ».',
      afterHeading: 'Quand c’est une crise',
      chat: {
        ariaLabel: 'Exemple de conversation dans anto quand l’anxiété monte',
        messages: [
          {
            role: 'user',
            text: 'Je suis à 8. La poitrine serrée et l’esprit ne descend pas.',
          },
          {
            role: 'anto',
            text: 'Ça se sent intense. Avant d’analyser, on essaie de t’ancrer un moment à ce qui est là ?',
          },
          {
            role: 'user',
            text: 'Oui. Je ne veux pas que ça monte encore.',
          },
          {
            role: 'anto',
            text: 'Commençons simple : nomme 5 choses que tu vois, avec un détail concret. Sans précipitation.',
          },
        ],
      },
      suggestionsLabel: 'Exemples dans l’app',
      suggestions: ['Exercice 5-4-3-2-1', 'Une seule ancre'],
    },
    furtherReading: {
      title: 'Aller plus loin',
      support:
        'Cette page est pratique et brève. Pour la carte large — symptômes, cycles et stratégies — commence ici :',
      links: [
        {
          label: 'Anxiété et inquiétude (carte complète)',
          description:
            'Comment le cycle se maintient, comportements de sécurité, pistes utiles et quand demander une évaluation.',
          href: '/recursos/ansiedad-y-preocupacion',
        },
      ],
    },
    relatedSlugs: [SLUGS.mindfulness, SLUGS.emotionRegulation, SLUGS.trauma],
    references: {
      title: 'Références (APA)',
      support:
        'Sources qui encadrent la régulation sensorielle et la tolérance à la détresse quand l’activation est haute. Elles ne remplacent pas une évaluation clinique individuelle.',
      items: [
        {
          apa: 'Linehan, M. M. (2015). DBT skills training manual (2nd ed.). Guilford Press.',
          href: 'https://www.guilford.com/books/DBT-Skills-Training-Manual/Marsha-Linehan/9781462516995',
          note: 'Cadre clinique de tolérance à la détresse et d’autorégulation sensorielle (p. ex. se calmer avec les cinq sens) quand l’arousal est intense.',
        },
        {
          apa: 'Neacsiu, A. D., Eberle, J. W., Kramer, R., Wiesmann, T., & Linehan, M. M. (2014). Dialectical behavior therapy skills for transdiagnostic emotion dysregulation: A pilot randomized controlled trial. Behaviour Research and Therapy, 59, 40–51. https://doi.org/10.1016/j.brat.2014.05.005',
          href: 'https://doi.org/10.1016/j.brat.2014.05.005',
          note: 'Essai pilote : les compétences DBT (dont la tolérance à la détresse) peuvent réduire la dérégulation émotionnelle au-delà d’un seul diagnostic.',
        },
      ],
    },
    disclaimer:
      'Psychoéducation. Ne remplace pas une thérapie ni les services d’urgence. Si tu es en risque immédiat, utilise la section « Quand c’est une crise » ci-dessus.',
    ctaBridge:
      'Quand la vague redescend un peu, tu peux continuer avec de la compagnie sur le téléphone — sans pression.',
    cta: { label: 'Soutien dans anto →', path: '/bienvenida' },
    howTo: {
      name: 'Exercice de grounding 5-4-3-2-1',
      description:
        'Technique sensorielle d’ancrage pour baisser l’activation dans l’anxiété intense ou une crise : cinq sens, un pas à la fois.',
      totalTime: 'PT5M',
      steps: [
        'Nomme 5 choses que tu peux voir, avec un détail concret.',
        'Remarque 4 choses que tu peux toucher (texture, température ou poids).',
        'Écoute 3 sons, près ou loin.',
        'Identifie 2 odeurs, ou rappelle-toi calmement une odeur familière.',
        'Remarque 1 goût ou la sensation dans la bouche.',
      ],
    },
  },
  [SLUGS.stress]: {
    slug: SLUGS.stress,
    readingMinutes: 6,
    meta: {
      title: 'Stress : réponse du corps et que faire | Anto',
      description:
        'Stress : signes physiques et émotionnels, stress aigu vs. chronique, et façons de te protéger avant le burnout. Psychoéducation ; ne remplace pas un suivi.',
      openGraphTitle: 'Stress — guide de psychoéducation',
      openGraphDescription:
        'Comprendre la réponse au stress et des outils concrets pour retrouver un équilibre.',
    },
    hero: {
      title: 'Stress',
      subtitle:
        'Comment ton corps répond à la pression, et des façons de te soigner avant d’arriver à l’épuisement.',
    },
    sections: [
      {
        heading: 'Stress aigu vs. chronique',
        paragraphs: [
          'Le stress aigu, c’est l’activation brève face à un défi (examen, deadline, conflit). Il peut t’aider à te concentrer. Le stress chronique, c’est la tension soutenue : travail exigeant, soins aux autres, insécurité économique. Là, le corps n’arrive plus à récupérer.',
        ],
      },
      {
        heading: 'Signes fréquents',
        bullets: [
          'Tension musculaire, maux de tête ou d’estomac',
          'Irritabilité, impatience ou larmes faciles',
          'Sommeil léger ou esprit qui s’emballe',
          'Plus de petits rhumes quand le système immunitaire est sous pression',
        ],
      },
      {
        heading: 'Ce que tu peux faire',
        paragraphs: [
          'Priorise le sommeil, de vraies pauses et des limites sur les tâches. Une respiration lente, un peu de mouvement et parler à quelqu’un de confiance réduisent la charge. Si le stress dure des mois et touche ta santé, cherche un soutien professionnel.',
        ],
      },
      {
        heading: 'Dans anto',
        paragraphs: [
          'Le chat peut t’aider à ordonner les priorités, à pratiquer des micro-pauses et à rejoindre des techniques de régulation du hub.',
        ],
      },
    ],
    relatedSlugs: [SLUGS.burnout, SLUGS.anxiety, SLUGS.mindfulness],
    disclaimer:
      'Matériel de psychoéducation. Ne remplace pas une évaluation médicale ni psychologique. Si le stress inclut des symptômes physiques intenses, consulte un professionnel.',
    cta: { label: 'Soutien dans anto →', path: '/bienvenida' },
  },
  [SLUGS.emotionRegulation]: {
    slug: SLUGS.emotionRegulation,
    readingMinutes: 6,
    meta: {
      title: 'Régulation émotionnelle : émotions intenses | Anto',
      description:
        'Régulation émotionnelle : reconnaître, nommer et moduler des émotions intenses sans les réprimer ni réagir en automatique. Ne remplace pas un suivi.',
      openGraphTitle: 'Régulation émotionnelle — guide bref',
      openGraphDescription:
        'Apprendre à reconnaître les émotions et à choisir des réponses plus utiles.',
    },
    hero: {
      title: 'Régulation émotionnelle',
      subtitle:
        'Des compétences pour reconnaître et moduler les émotions — pas les effacer, mais mieux s’y relier.',
    },
    sections: [
      {
        heading: 'Ce que veut dire réguler',
        paragraphs: [
          'Réguler, ce n’est pas « ne pas sentir ». C’est remarquer l’émotion, comprendre le signal qu’elle porte, et choisir une réponse qui colle à tes valeurs. Avec la pratique, tu réduis les réactions impulsives et tu retrouves plus vite de la clarté.',
        ],
      },
      {
        heading: 'Pas de base',
        bullets: [
          'Nommer l’émotion avec précision (pas seulement « mal »)',
          'Noter l’intensité de 0 à 10',
          'Faire une pause avant d’agir si tu es au-dessus de 7',
          'Choisir une petite action : respirer, écrire, marcher, demander du soutien',
        ],
      },
      {
        heading: 'Outils utiles',
        paragraphs: [
          'Le mindfulness bref, le grounding 5-4-3-2-1, la technique ABC et l’autocompassion rentrent ici. L’essentiel, c’est de les utiliser quand la vague monte, pas seulement une fois la crise passée.',
        ],
      },
      {
        heading: 'Dans anto',
        paragraphs: [
          'Tu trouves des exercices de régulation dans le hub de techniques et dans le chat, qui peut suggérer des micro-pas selon ce que tu exprimes.',
        ],
      },
    ],
    relatedSlugs: [SLUGS.mindfulness, SLUGS.grounding, SLUGS.anger],
    disclaimer:
      'Psychoéducation générale. N’établit pas de diagnostic. Si les émotions te débordent de façon récurrente ou s’il y a un risque de te faire du mal, cherche une aide professionnelle.',
    cta: { label: 'Pratiquer des techniques →', path: '/app' },
  },
  [SLUGS.grief]: {
    slug: SLUGS.grief,
    readingMinutes: 7,
    meta: {
      title: 'Deuil et perte : mythes et s’accompagner | Anto',
      description:
        'Deuil et perte : comment ça se vit, mythes fréquents, et façons de t’accompagner sans forcer une « fermeture ». Psychoéducation ; ne remplace pas un suivi.',
      openGraphTitle: 'Deuil et perte — guide bref',
      openGraphDescription:
        'Comprendre le deuil comme un processus humain et comment te soigner avec patience.',
    },
    hero: {
      title: 'Deuil et perte',
      subtitle:
        'Comment le deuil se déroule souvent, et des façons de t’accompagner sans précipiter le processus.',
    },
    sections: [
      {
        heading: 'Le deuil n’est pas linéaire',
        paragraphs: [
          'Après une perte (décès, rupture, santé, projet de vie), il est normal d’alterner tristesse, colère, engourdissement, culpabilité ou même soulagement. Il n’y a pas d’ordre « correct » ni de date de péremption pour ressentir.',
        ],
      },
      {
        heading: 'Mythes fréquents',
        bullets: [
          '« Je devrais m’en remettre en X mois » — chaque processus est différent',
          '« Si je pleure moins, je suis guéri·e » — le deuil ne se mesure pas seulement aux larmes',
          '« Je dois rester fort·e » — demander de l’aide fait partie du soin',
        ],
      },
      {
        heading: 'Comment t’accompagner',
        paragraphs: [
          'Garde des routines minimales (sommeil, repas, une courte sortie). Parle à des personnes sûres. Réduis les grandes exigences si tu peux. Si l’isolement ou le désespoir durent longtemps, un professionnel peut t’accompagner.',
        ],
      },
      {
        heading: 'Dans anto',
        paragraphs: [
          'anto peut offrir un espace pour ordonner ce que tu ressens, à ton rythme, y compris si tu as déjà un·e thérapeute ou un réseau de soutien. Il ne remplace pas l’accompagnement professionnel du deuil.',
        ],
      },
    ],
    relatedSlugs: [SLUGS.selfCompassion, SLUGS.emotionRegulation, SLUGS.depression],
    disclaimer:
      'Matériel éducatif. Ne remplace pas une thérapie du deuil ni une aide en crise. Si tu as des idées de te faire du mal, cherche de l’aide d’urgence.',
    cta: { label: 'Accompagnement dans anto →', path: '/bienvenida' },
  },
  [SLUGS.burnout]: {
    slug: SLUGS.burnout,
    readingMinutes: 7,
    meta: {
      title: 'Épuisement et burnout : signes et premiers pas | Anto',
      description:
        'Signes de surcharge durable, différence avec la fatigue normale, et premiers pas de récupération. Psychoéducation ; ne remplace pas un suivi professionnel.',
      openGraphTitle: 'Épuisement et burnout — guide bref',
      openGraphDescription:
        'Reconnaître le burnout et commencer à récupérer de l’énergie avec des changements réalistes.',
    },
    hero: {
      title: 'Épuisement et burnout',
      subtitle:
        'Signes de surcharge durable et premiers pas de récupération — sans te blâmer d’être fatigué·e.',
    },
    sections: [
      {
        heading: 'Plus qu’être fatigué',
        paragraphs: [
          'Le burnout, c’est un épuisement émotionnel et physique lié à un stress prolongé, souvent au travail ou aux soins constants. Il inclut du cynisme, un sentiment d’inefficacité, et le fait qu’un week-end de repos ne suffise plus.',
        ],
      },
      {
        heading: 'Signes fréquents',
        bullets: [
          'Vide ou déconnexion de ce que tu fais',
          'Irritabilité et difficulté à te concentrer',
          'Sommeil qui ne répare pas, douleurs somatiques',
          'Éviter les responsabilités même si ça génère de la culpabilité',
        ],
      },
      {
        heading: 'Premiers pas de récupération',
        paragraphs: [
          'Repère les sources de charge que tu peux moduler (limites, déléguer, de vraies pauses). Remets le basique : sommeil, alimentation, mouvement doux. Des changements structurels (moins d’heures, soutien au travail) sont parfois nécessaires — pas seulement « plus de self-care ».',
        ],
      },
      {
        heading: 'Dans anto',
        paragraphs: [
          'Utilise les tâches/habitudes pour des micro-pauses, des techniques de régulation et le chat pour un défoulement structuré. Un burnout sévère mérite une évaluation professionnelle et des changements à la source du stress.',
        ],
      },
    ],
    relatedSlugs: [SLUGS.stress, SLUGS.sleep, SLUGS.selfCompassion],
    disclaimer:
      'Psychoéducation. N’établit pas de diagnostic. Le burnout peut demander une intervention médicale ou professionnelle. Consulte un professionnel si les symptômes sont intenses.',
    cta: { label: 'Retrouver une routine avec anto →', path: '/app' },
  },
};

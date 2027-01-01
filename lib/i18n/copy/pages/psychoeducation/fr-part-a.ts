import type { PsychoeducationGuide, PsychoeducationSlug } from './types';

export const SLUGS = {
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

export const guidesPartA: Partial<Record<PsychoeducationSlug, PsychoeducationGuide>> = {
  [SLUGS.tcc]: {
    slug: SLUGS.tcc,
    readingMinutes: 6,
    layout: 'brief',
    meta: {
      title: 'TCC : pensées, émotions et comportement | anto',
      description:
        'TCC : lien entre pensée, émotion et comportement, avec un exemple du quotidien. Psychoéducation ; n’établit pas de diagnostic. Ne remplace pas un suivi.',
      openGraphTitle: 'Pensées, émotions et ce que tu fais ensuite',
      openGraphDescription:
        'TCC en version brève : ce n’est pas penser positif — c’est regarder l’interprétation et tester un petit pas.',
      keywords:
        'TCC, thérapie cognitivo-comportementale, pensées émotions comportement, pensées automatiques, interprétation, preuves pour et contre, technique ABC, distorsions cognitives, anxiété, dépression, guide bref, psychoéducation, anto',
    },
    hero: {
      title: 'Pensées, émotions et ce que tu fais ensuite',
      subtitle:
        'La thérapie cognitivo-comportementale (TCC) en version brève : il ne s’agit pas de penser positif — il s’agit de regarder l’interprétation et de tester un petit pas.',
      scanLink: {
        label: 'Aller à l’exemple →',
        sectionHeading: 'Exemple du quotidien',
      },
    },
    pullQuote:
      'Le fait n’a pas changé. Ce qui a changé, c’est l’histoire que tu t’es racontée par-dessus — et avec elle, ce que tu as fait ensuite.',
    figure: {
      src: '/assets/images/editorial/anto-editorial-thought-loop.webp',
      alt: 'Mains tenant un téléphone ouvert sur un chat sans réponse et, à côté, un carnet avec des questions écrites à la main',
      caption:
        'Le chat ne répond pas. L’esprit a déjà écrit le verdict. C’est là que commence le travail de la TCC.',
      width: 1536,
      height: 1024,
      objectPosition: '42% 52%',
      desktopAspectRatio: '3 / 2',
    },
    sections: [
      {
        heading: 'L’idée centrale',
        paragraphs: [
          'On ne réagit pas toujours aux faits eux-mêmes, mais à la façon dont on les interprète. Un même message sans réponse peut être « il est occupé » ou « je ne compte plus » — et le corps répond à cette histoire.',
          'La TCC travaille sur trois niveaux reliés : pensées, émotions et comportements. L’objectif n’est pas de « penser positif », mais de repérer des schémas peu utiles et de tester des alternatives plus réalistes et actionnables.',
        ],
      },
      {
        heading: 'À quoi sert-elle souvent ?',
        paragraphs: [
          'La TCC rassemble des techniques avec beaucoup de recherche publiée sur l’anxiété, l’humeur, les phobies, le sommeil et le stress prolongé (Hofmann et al., 2012). Ce guide les présente comme des outils ; il ne remplace pas une évaluation et n’indique pas un traitement.',
        ],
        bullets: [
          'Repérer les pensées automatiques face aux situations difficiles',
          'Questionner les interprétations extrêmes ou peu réalistes',
          'Tester de petits comportements qui cassent le cycle d’évitement',
          'Noter émotions et schémas pour voir ce qui bouge',
        ],
      },
      {
        heading: 'Exemple du quotidien',
        paragraphs: [
          'Un message à un ami reste sans réponse. Pensée automatique : « j’ai fait quelque chose de mal et il ne veut plus me parler ». Cela peut activer tristesse ou anxiété et te pousser à éviter de réécrire.',
          'L’étape suivante : preuves pour et contre, d’autres explications (il est occupé, il n’a pas vu le message) et une petite action — un message bref, ou attendre un moment avant de conclure.',
        ],
      },
      {
        heading: 'Ce que ce n’est pas',
        paragraphs: [
          'Cette page est le cadre bref. Ce n’est pas un protocole clinique complet ni une carte des techniques TCC — cela viendra dans un guide plus profond. Ce n’est pas non plus une thérapie avec un professionnel.',
          'Regarder une interprétation ne nie pas ce que tu ressens. Parfois la pensée pointe vers quelque chose de réel ; ce qui tord, c’est la certitude absolue.',
        ],
      },
      {
        heading: 'Quand demander de l’aide',
        paragraphs: [
          'Parle à un professionnel si ces boucles ne se desserrent pas, si elles te prennent le sommeil, le travail ou l’envie d’être avec les autres, ou si la rumination ne laisse plus de marge pour agir.',
          'S’il y a des idées de te faire du mal, un risque immédiat ou que tu ne peux pas prendre soin de toi : contacte les urgences ou une ligne de crise de ton pays (findahelpline.com). anto peut offrir des ressources ; il ne remplace pas ces services.',
        ],
      },
    ],
    productMoment: {
      title: 'Comme ça apparaît dans anto',
      body: 'Quand le silence du chat a déjà une histoire par-dessus, tu peux apporter cette phrase telle quelle et regarder les preuves — sans la pression de « tout réparer ».',
      afterHeading: 'Exemple du quotidien',
      chat: {
        ariaLabel: 'Exemple de conversation dans anto quand un message reste sans réponse',
        messages: [
          {
            role: 'user',
            text: 'Ça fait des heures qu’il ne répond pas. Je me suis déjà inventé que je suis dans le pétrin.',
          },
          {
            role: 'anto',
            text: 'Ça fait mal. C’est un fait du message, ou l’histoire que tu écris par-dessus ?',
          },
          {
            role: 'user',
            text: 'L’histoire. Mais je la sens comme une vérité.',
          },
          {
            role: 'anto',
            text: 'Notons la pensée telle quelle — puis les preuves pour et contre. Ensuite une petite action, sans forcer.',
          },
        ],
      },
      suggestionsLabel: 'Suggestions',
      suggestions: ['Séparer fait et histoire', 'Preuves pour et contre'],
    },
    furtherReading: {
      title: 'Aller plus loin',
      support:
        'Cette page est le cadre bref. Pour des schémas concrets ou un registre de situation :',
      links: [
        {
          label: 'Distorsions cognitives (guide bref)',
          description:
            'Exemples du quotidien et un exercice court pour regarder une pensée de près.',
          href: '/recursos/distorsiones-cognitivas',
        },
        {
          label: 'Technique ABC',
          description:
            'Registre de situation : ce qui s’est passé → ce que tu t’es dit → ce que tu as ressenti et fait.',
          href: '/recursos/tecnica-abc',
        },
      ],
    },
    references: {
      title: 'Références (APA)',
      support:
        'Sources qui soutiennent le cadre TCC et son évidence. Elles ne remplacent pas une évaluation personnelle.',
      items: [
        {
          apa: 'Beck, A. T. (1976). Cognitive therapy and the emotional disorders. International Universities Press.',
          href: 'https://openlibrary.org/works/OL457087W/Cognitive_Therapy_and_the_Emotional_Disorders',
          note: 'Cadre fondateur : le rôle des interprétations dans le mal-être émotionnel.',
        },
        {
          apa: 'Beck, J. S. (2020). Cognitive behavior therapy: Basics and beyond (3rd ed.). Guilford Press.',
          href: 'https://www.guilford.com/books/Cognitive-Behavior-Therapy/Judith-Beck/9781462544196',
          note: 'Manuel clinique de TCC : pensées automatiques et restructuration cognitive.',
        },
        {
          apa: 'Hofmann, S. G., Asnaani, A., Vonk, I. J. J., Sawyer, A. T., & Fang, A. (2012). The efficacy of cognitive behavioral therapy: A review of meta-analyses. Cognitive Therapy and Research, 36(5), 427–440. https://doi.org/10.1007/s10608-012-9476-1',
          href: 'https://doi.org/10.1007/s10608-012-9476-1',
          note: 'Revue de méta-analyses : efficacité de la TCC dans plusieurs troubles.',
        },
      ],
    },
    relatedSlugs: [SLUGS.distortionsMap, SLUGS.anxiety, SLUGS.ocdErp],
    disclaimer:
      'Psychoéducation. N’établit pas de diagnostic et ne remplace pas une évaluation ou un traitement clinique. Matériel éducatif. Face à un risque suicidaire ou à de la violence, cherche de l’aide d’urgence locale immédiatement (findahelpline.com).',
    ctaBridge:
      'Si tu veux de la compagnie pour regarder une interprétation de près — sans pression — tu peux continuer sur le téléphone.',
    cta: { label: 'Soutien dans anto →', path: '/bienvenida' },
    howTo: {
      name: 'Regarder une interprétation (pas court)',
      description:
        'Exercice bref dans l’esprit de la TCC : noter la pensée, revoir les preuves et choisir une petite action.',
      totalTime: 'PT8M',
      steps: [
        'Écris la pensée automatique telle qu’elle apparaît.',
        'Liste les preuves pour et contre, comme si tu aidais un ami.',
        'Note une ou deux explications alternatives.',
        'Choisis une petite action (message bref, attendre, ou demander de l’aide).',
      ],
    },
  },
  [SLUGS.distortions]: {
    slug: SLUGS.distortions,
    readingMinutes: 8,
    meta: {
      title: 'Distorsions cognitives : exemples et comment les voir | anto',
      description:
        'Distorsions cognitives : exemples du quotidien (catastrophisme, tout ou rien, lecture de pensées) et un exercice court. Ne remplace pas un suivi pro.',
      openGraphTitle: 'Distorsions cognitives — reconnaître et questionner',
      openGraphDescription:
        'Quand un silence devient un verdict : exemples du quotidien, fait vs histoire, et le chemin vers la carte.',
      keywords:
        'distorsions cognitives, pensées en boucle, message sans réponse, lecture de pensées, fait vs histoire, pensées automatiques, catastrophisme, tout ou rien, reformulation, guide bref, TCC, technique ABC, psychoéducation, anto',
    },
    hero: {
      title: 'Distorsions cognitives',
      subtitle:
        'Ces raccourcis mentaux qui font qu’un silence se sent comme un verdict. Les nommer aide à ne pas les croire tout de suite — sans t’obliger à « penser positif ».',
      companionLink: {
        href: '/recursos/mapa-distorsiones-cognitivas',
        support: 'Tu veux la carte complète ?',
        label: 'Aller au guide complet →',
      },
    },
    pullQuote:
      'Parfois l’esprit ne ment pas tout à fait. Il exagère seulement. Et dans cette exagération, le reste de la journée s’en va.',
    figure: {
      src: '/assets/images/editorial/anto-editorial-thought-loop.webp',
      alt: 'Mains tenant un téléphone ouvert sur un chat sans réponse et, à côté, un carnet avec des questions de lecture de pensées écrites à la main',
      caption:
        'Le chat ne répond pas. Le carnet a déjà inventé l’histoire. Séparer ces deux choses, c’est le premier pas.',
      width: 1536,
      height: 1024,
      /*
       * Scène dense : le carnet (lecture de pensées écrite) vit en bas.
       * Garder 3/2 en desktop évite le panoramique qui mange l’histoire.
       */
      objectPosition: '42% 52%',
      desktopAspectRatio: '3 / 2',
    },
    sections: [
      {
        heading: 'Ce que c’est',
        paragraphs: [
          'Les distorsions cognitives sont des raccourcis que l’esprit prend sous stress, fatigue ou peur. Cela ne veut pas dire que tu « penses mal » : ce sont des habitudes. Utiles pour survivre un moment intense ; peu fiables comme carte de la journée.',
          'En pratique, en nommer une change déjà quelque chose : « ça ressemble à du catastrophisme » plutôt que « c’est comme ça ». Il ne s’agit pas de faire taire l’esprit. Il s’agit de gagner un peu d’air avant de décider ce que tu fais.',
          'Avant de mettre un nom, il y a souvent un signal : le corps se tend, l’émotion monte vite et la pensée arrive fermée, comme si c’était déjà vrai.',
        ],
        bullets: [
          'Envie d’y croire tout de suite (« c’est déjà réglé, c’est comme ça »).',
          'Mots absolus : toujours, jamais, tout le monde, impossible.',
          'Anxiété, honte ou colère qui arrivent avant de regarder les faits.',
        ],
      },
      {
        heading: 'Exemples du quotidien',
        paragraphs: [
          'Pas besoin de mémoriser une liste. Ce qui compte, c’est de reconnaître celles qui te reviennent le plus :',
        ],
        bullets: [
          'Tout ou rien : « si ce n’est pas parfait, c’est un échec total ».',
          'Catastrophisme : « si je me trompe en réunion, ma carrière est finie ».',
          'Lecture de pensées : « il doit penser que je suis lourd ».',
          'Surgénéralisation : un faux pas devient « ça m’arrive toujours ».',
        ],
      },
      {
        heading: 'Exercice : regarder une pensée de près',
        paragraphs: [
          'Fais-le quand tu n’es pas au pic. Si tu es à 8 ou 9, baisse d’abord un peu (respirer, pieds au sol, un peu de grounding) et écris seulement après.',
        ],
        ordered: true,
        bullets: [
          'Écris la pensée telle qu’elle apparaît — sans l’éditer ni la « réparer ».',
          'Donne-lui un nom provisoire (catastrophisme, tout ou rien, lecture de pensées…).',
          'Note comment tu te sens de 0 à 10.',
          'Note quelles preuves vont pour et contre, comme si tu aidais un ami.',
          'Écris une version plus équilibrée et, si ça tient, une petite action.',
        ],
      },
      {
        heading: 'Ce que ce n’est pas',
        paragraphs: [
          'Regarder une distorsion, ce n’est pas « penser positif » ni minimiser ce que tu ressens. Parfois la pensée pointe vers quelque chose de réel ; ce qui tord, c’est l’absolu ou la certitude impossible.',
          'Ce n’est pas non plus un diagnostic. Voir un schéma ne dit pas qui tu es : il dit quelle habitude s’est activée. Et les habitudes, on peut les entraîner — seul ou avec de l’aide.',
        ],
      },
      {
        heading: 'Quand demander de l’aide',
        paragraphs: [
          'Ça vaut la peine de parler à un professionnel si ces boucles ne se desserrent pas, si elles te prennent le sommeil, le travail ou l’envie d’être avec les autres, ou si la rumination ne laisse plus de marge pour agir.',
          'S’il y a des idées de te faire du mal, un risque immédiat ou que tu ne peux pas prendre soin de toi : cherche les urgences ou une ligne de crise de ton pays (findahelpline.com). anto peut offrir des ressources ; il ne remplace pas ces services.',
        ],
      },
    ],
    productMoment: {
      title: 'Comme ça apparaît dans anto',
      body: 'Quand le silence du chat a déjà une histoire dans le carnet, tu peux apporter cette phrase telle quelle et la regarder de près — sans la pression de « tout réparer ».',
      afterHeading: 'Exercice : regarder une pensée de près',
      chat: {
        ariaLabel:
          'Exemple de conversation dans anto quand un message reste sans réponse et que le carnet a déjà inventé l’histoire',
        messages: [
          {
            role: 'user',
            text: 'Ça fait trois heures qu’il ne répond pas. Dans le carnet, j’ai écrit : « je ne compte plus ».',
          },
          {
            role: 'anto',
            text: 'Ça fait mal. C’est un fait du message, ou l’histoire que tu écris par-dessus ?',
          },
          {
            role: 'user',
            text: 'L’histoire. Mais je la sens comme une vérité.',
          },
          {
            role: 'anto',
            text: 'Écrivons la pensée telle quelle — puis les preuves pour et contre, comme si tu aidais un ami.',
          },
        ],
      },
      suggestionsLabel: 'Suggestions',
      suggestions: ['Regarder la pensée de près', 'Séparer fait et histoire'],
    },
    furtherReading: {
      title: 'Aller plus loin',
      support:
        'Cette page est pratique et brève. Si tu veux la carte — niveaux, regroupements, maintien, expériences — commence ici :',
      links: [
        {
          label: 'Distorsions cognitives (carte complète)',
          description:
            'Niveaux cognitifs, regroupements, maintien, expériences comportementales et profils dans l’anxiété ou la dépression.',
          href: '/recursos/mapa-distorsiones-cognitivas',
        },
        {
          label: 'Pensées, émotions et comportement (TCC)',
          description:
            'Cadre bref : comment se lient interprétation, émotion et ce que tu fais ensuite — avant la carte des distorsions.',
          href: '/recursos/que-es-tcc',
        },
        {
          label: 'Technique ABC',
          description:
            'Un registre simple : ce qui s’est passé → ce que tu t’es dit → ce que tu as ressenti et fait.',
          href: '/recursos/tecnica-abc',
        },
        {
          label: 'Anxiété et préoccupation',
          description:
            'Quand la pensée catastrophique arrive avec le corps accéléré : carte et interventions.',
          href: '/recursos/ansiedad-y-preocupacion',
        },
      ],
    },
    references: {
      title: 'Références (APA)',
      support:
        'Sources classiques de TCC sur les pensées automatiques et les distorsions. Elles ne remplacent pas une évaluation personnelle.',
      items: [
        {
          apa: 'Beck, A. T. (1976). Cognitive therapy and the emotional disorders. International Universities Press.',
          href: 'https://openlibrary.org/works/OL457087W/Cognitive_Therapy_and_the_Emotional_Disorders',
          note: 'Cadre fondateur de la thérapie cognitive et du rôle des interprétations dans le mal-être émotionnel.',
        },
        {
          apa: 'Beck, J. S. (2020). Cognitive behavior therapy: Basics and beyond (3rd ed.). Guilford Press.',
          href: 'https://www.guilford.com/books/Cognitive-Behavior-Therapy/Judith-Beck/9781462544196',
          note: 'Manuel clinique de TCC : identification des pensées automatiques et restructuration cognitive.',
        },
        {
          apa: 'Burns, D. D. (1999). The feeling good handbook (Rev. ed.). Plume.',
          href: 'https://www.penguinrandomhouse.com/books/329278/the-feeling-good-handbook-by-david-d-burns/',
          note: 'Catalogue accessible des distorsions cognitives et exercices de questionnement pour le lecteur général.',
        },
      ],
    },
    relatedSlugs: [],
    disclaimer:
      'Psychoéducation. N’établit pas de diagnostic et ne remplace pas une évaluation ou un traitement clinique. Matériel éducatif. Face à un risque suicidaire ou à de la violence, cherche de l’aide d’urgence locale immédiatement (findahelpline.com).',
    ctaBridge:
      'Si tu veux de la compagnie pour regarder une pensée de près — sans pression — tu peux continuer sur le téléphone.',
    cta: { label: 'Soutien dans anto →', path: '/bienvenida' },
    howTo: {
      name: 'Regarder une pensée de près',
      description:
        'Exercice bref pour nommer une pensée automatique, revoir les preuves et écrire une version plus équilibrée.',
      totalTime: 'PT10M',
      steps: [
        'Écris la pensée automatique telle qu’elle apparaît.',
        'Donne-lui un nom provisoire (catastrophisme, tout ou rien, etc.).',
        'Note comment tu te sens de 0 à 10.',
        'Liste les preuves pour et contre.',
        'Écris une version plus équilibrée et une petite action si besoin.',
      ],
    },
  },
  [SLUGS.distortionsMap]: {
    slug: SLUGS.distortionsMap,
    readingMinutes: 12,
    layout: 'dossier',
    meta: {
      title: 'Carte des distorsions cognitives : niveaux et cycles | anto',
      description:
        'Carte des distorsions : niveaux de la pensée, cycles qui les maintiennent, expériences comportementales et flèche descendante. N’établit pas de diagnostic.',
      openGraphTitle: 'Distorsions cognitives — carte complète',
      openGraphDescription:
        'Au-delà d’étiqueter le biais : niveaux cognitifs, maintien, expériences comportementales et profils cliniques.',
      keywords:
        'distorsions cognitives, carte, regroupements fonctionnels, croyances noyau, expérience comportementale, flèche descendante, comportements de sécurité, maintien cognitif, biais de menace, restructuration cognitive, TCC, Beck, psychoéducation clinique, anto',
    },
    hero: {
      title: 'Distorsions cognitives : carte complète',
      subtitle:
        'Ce que le guide bref ne couvre pas : niveaux du modèle cognitif, pourquoi le biais tient, techniques au-delà de l’étiquette, et comment le schéma se voit dans l’anxiété ou la dépression.',
      companionLink: {
        href: '/recursos/distorsiones-cognitivas',
        support: 'Tu n’as pas encore nommé une pensée ?',
        label: 'Commence par le guide pratique →',
      },
    },
    pullQuote:
      'Étiqueter le biais, c’est le premier pas. Le travail clinique commence quand tu demandes ce qui le soutient — et quelle preuve nouvelle tu pourrais créer.',
    figure: {
      src: '/assets/images/editorial/anto-editorial-desk-rain.webp',
      alt: 'Bureau de nuit sous la pluie à la fenêtre, lampe allumée et carnet ouvert avec un stylo — l’espace pour noter une prédiction et un test',
      caption:
        'Pluie dehors, prédiction dans le carnet. La carte s’écrit : hypothèse, test, donnée — on ne fait pas que discuter.',
      width: 1536,
      height: 1024,
      objectPosition: '38% 58%',
      desktopAspectRatio: '3 / 2',
    },
    sections: [
      {
        heading: 'Trois niveaux du modèle cognitif',
        paragraphs: [
          'Le guide pratique se centre sur la pensée situationnelle. Ici le focus est l’architecture : dans le modèle de Beck, le mal-être ne s’explique pas seulement par une pensée isolée, mais par des couches qui s’activent ensemble (Beck, 1976 ; Beck, 2020).',
          'En surface apparaissent les pensées automatiques. En dessous, règles et « je dois » (croyances intermédiaires). Plus bas, schémas sur soi, le monde ou l’avenir (croyances noyau). La distorsion décrit la forme de l’erreur en surface ; le schéma explique pourquoi cette erreur se répète dans beaucoup de situations.',
          'Ce guide est de la psychoéducation. Il n’établit pas de diagnostic. Il sert à lire le schéma avec plus de profondeur quand tu sais déjà nommer une pensée — pas pour partir de zéro.',
        ],
        bullets: [
          'Automatique : télégraphique, situationnel (« il ne va pas répondre »).',
          'Intermédiaire : règle ou standard (« si quelqu’un doute, c’est que j’ai échoué »).',
          'Noyau : schéma stable (« je ne mérite pas la confiance » / « le monde est dangereux »).',
        ],
      },
      {
        heading: 'Regroupements fonctionnels (pas une liste à mémoriser)',
        paragraphs: [
          'Mémoriser dix noms apporte peu. En clinique, on regroupe souvent par fonction : quel biais protège, ou quelle menace perçue il soutient. Ainsi tu choisis l’intervention, pas seulement l’étiquette.',
        ],
        bullets: [
          'Menace / anticipation : surestimer probabilité ou gravité, traiter les prédictions comme des faits, exiger une certitude impossible.',
          'Auto-évaluation : dichotomies de valeur, étiquettes globales, impératifs rigides, filtre qui efface les nuances de compétence.',
          'Interpersonnel : attribuer des intentions sans données, personnaliser des événements partagés, lire le silence comme un verdict.',
          'Un même épisode peut mélanger des regroupements (p. ex. menace + interpersonnel). Ce qui compte, c’est le dominant pour choisir le test.',
        ],
      },
      {
        heading: 'Cycles qui maintiennent le biais',
        paragraphs: [
          'Le biais ne se maintient pas seulement parce qu’on « pense mal ». Il se renforce quand le comportement baisse l’anxiété tout de suite et bloque l’apprentissage correctif : éviter, vérifier, demander de la certitude, ruminer sans mettre à jour la probabilité.',
          'La fusion cognitive — vivre la pensée comme un fait — monte avec l’hyperactivation. C’est pourquoi, aux pics élevés, on régule d’abord l’arousal ; ensuite on conçoit un test. Si tu ne fais que « raisonner » à 9/10, tu renforces souvent la rumination.',
        ],
        bullets: [
          'Confirmation sélective : tu cherches ou te souviens seulement de ce qui colle.',
          'Comportements de sécurité : soulagement court, menace intacte à moyen terme.',
          'Rumination : répétition verbale sans expérience ni décision.',
          'Éviter la désconfirmation : tu ne t’exposes pas à des données qui pourraient nuancer le schéma.',
        ],
      },
      {
        heading: 'Techniques au-delà de l’étiquetage',
        paragraphs: [
          'Nommer la distorsion (ce que tu pratiques dans le guide bref) ouvre de la distance. Le niveau clinique suivant combine évaluation cognitive et preuves nouvelles dans la vie réelle (Beck, 2020). Ce n’est pas te discuter jusqu’à ce que tu cèdes.',
        ],
        bullets: [
          'Décatastrophisation structurée : probabilité × gravité × coping (« si ça arrivait, que ferais-tu ? »).',
          'Continuum / gradients : remplacer « parfait ou échec » par une échelle 0–100 de performance ou de menace.',
          'Tarte de responsabilité : répartir la causalité entre facteurs (toi, contexte, hasard, autres) quand il y a personnalisation.',
          'Explications alternatives : générer ≥3 lectures du même fait avant de fermer l’hypothèse.',
          'Expérience comportementale : concevoir un petit test qui puisse désconfirmer la prédiction.',
          'Travail sur les règles : passer du « je dois » absolu à une préférence ou un standard flexible.',
        ],
      },
      {
        heading: 'Exercice : concevoir une expérience comportementale',
        paragraphs: [
          'Différent du registre de preuves du guide bref. Ici tu ne réécris pas seulement la pensée : tu crées une situation qui peut apporter des données nouvelles. Fais-le hors du pic (≥8/10 → régule d’abord).',
          'Exemple : prédiction « si je ne vérifie pas le message en deux heures, je ne supporterai pas l’anxiété et je perdrai le plan ». Expérience : ne pas vérifier 90 minutes ; noter l’anxiété à la minute 0, 30 et 90 ; observer si le plan se perd. Résultat typique : l’anxiété monte puis baisse ; le plan ne dépend pas de vérifier toutes les cinq minutes.',
        ],
        ordered: true,
        bullets: [
          'Écris la prédiction concrète (ce que tu crains s’il tu n’as pas le comportement de sécurité).',
          'Définis le comportement de sécurité que tu vas suspendre ou réduire (petite dose).',
          'Choisis une fenêtre temporelle et une mesure (anxiété 0–10, ou un fait observable).',
          'Exécute le test et enregistre ce qui s’est passé vs ce que tu avais prédit.',
          'Tire une conclusion provisoire — pas une nouvelle certitude absolue.',
          'Si ça s’applique : une expérience suivante un peu plus large la semaine d’après.',
        ],
      },
      {
        heading: 'Flèche descendante vers les croyances',
        paragraphs: [
          'Quand le même biais réapparaît dans plusieurs domaines, il vaut la peine de descendre d’un niveau : demander « si c’était vrai, que dirait-ce de moi / du monde / de l’avenir ? ». C’est la flèche descendante vers les règles ou croyances noyau (Beck, 2020).',
          'Ce n’est pas une excavation forcée en une seule séance. C’est une carte : parfois il suffit de remarquer la règle (« si je ne contrôle pas, quelque chose de mauvais arrive ») pour choisir des expériences qui la mettent à l’épreuve, au lieu de ne combattre que la pensée automatique du jour.',
        ],
        bullets: [
          'Utile quand l’étiquetage ne change plus l’intensité.',
          'Attention : ne pas forcer s’il y a un trauma récent ou un désespoir intense — priorise stabilisation et évaluation.',
          'La croyance se traite comme une hypothèse, pas comme un verdict d’identité.',
        ],
      },
      {
        heading: 'Profils dans l’anxiété et la dépression',
        paragraphs: [
          'Dans l’anxiété dominent souvent les regroupements de menace : anticipation, certitude impossible, lecture de pensées sociale, comportements de sécurité. Le maintien s’entrelace avec l’évitement.',
          'Dans la dépression dominent souvent une auto-évaluation négative stable : filtre, surgénéralisation, étiquetage, personnalisation interne (« c’est parce que je suis comme ça »). Sans activation comportementale, le matériel cognitif reste sans données nouvelles.',
          'Ce sont des schémas descriptifs fréquents, pas une règle diagnostique. Le même épisode peut mélanger les deux. Si l’humeur est très basse, il vaut souvent activer le comportement avant d’intensifier le débat cognitif.',
        ],
      },
      {
        heading: 'Critères cliniques et limites d’usage',
        paragraphs: [
          'Une évaluation professionnelle convient si le schéma est persistant, s’il y a une détérioration fonctionnelle, une anhédonie ou un désespoir intenses, des substances pour moduler le mal-être, ou si les expériences et la restructuration augmentent la rumination sans soulagement.',
          'Face à une idéation suicidaire, un risque immédiat ou l’incapacité de prendre soin de toi : contacte les urgences ou une ligne de crise de ton pays (findahelpline.com). anto peut montrer des ressources d’aide ; il n’établit pas de diagnostic et ne remplace pas ces services ni le suivi professionnel.',
        ],
        bullets: [
          'Cette page suppose que tu as déjà pratiqué reconnaître une pensée (guide bref).',
          'Elle ne remplace pas une formulation clinique individuelle ni une TCC avec un thérapeute.',
          'Si le travail cognitif déstabilise, pause et demande une évaluation.',
        ],
      },
    ],
    productMoment: {
      title: 'Comme ça apparaît dans anto',
      body: 'Quand tu as déjà noté la prédiction, l’étape suivante n’est pas seulement de raisonner : concevoir un petit test et enregistrer ce qui s’est vraiment passé.',
      afterHeading: 'Techniques au-delà de l’étiquetage',
      chat: {
        ariaLabel:
          'Exemple de conversation dans anto en concevant une expérience comportementale avec registre écrit',
        messages: [
          {
            role: 'user',
            text: 'J’ai noté : « si je ne vérifie pas le chat en une heure, ça m’échappe et je perds le plan ». Anxiété 7.',
          },
          {
            role: 'anto',
            text: 'Bonne prédiction écrite. Quel comportement de sécurité vas-tu mettre en pause pour le test ?',
          },
          {
            role: 'user',
            text: 'Ne pas ouvrir le chat. Soixante minutes.',
          },
          {
            role: 'anto',
            text: 'Note l’anxiété à la minute 0 et à la 60, et si le plan s’est perdu. Ensuite on compare prédiction vs donnée — sans chercher une certitude totale.',
          },
        ],
      },
      suggestionsLabel: 'Suggestions',
      suggestions: ['Concevoir une expérience', 'Enregistrer prédiction vs donnée'],
    },
    furtherReading: {
      title: 'Aller plus loin',
      support:
        'Ce texte est la carte. Pour reconnaître une pensée au quotidien, enregistrer un ABC ou lire anxiété/dépression, continue ici :',
      links: [
        {
          label: 'Distorsions cognitives (guide bref)',
          description:
            'Entrée pratique : exemples du quotidien et exercice court pour regarder une pensée de près.',
          href: '/recursos/distorsiones-cognitivas',
        },
        {
          label: 'Technique ABC',
          description:
            'Registre situationnel : Activating event → Belief → Consequence.',
          href: '/recursos/tecnica-abc',
        },
        {
          label: 'Anxiété et préoccupation',
          description:
            'Quand le regroupement de menace arrive avec hyperactivation et évitement.',
          href: '/recursos/ansiedad-y-preocupacion',
        },
        {
          label: 'Dépression : guide bref',
          description:
            'Filtre mental, humeur basse et pourquoi l’activation comportementale est souvent nécessaire.',
          href: '/recursos/depresion-guia-breve',
        },
        {
          label: 'Activation comportementale',
          description:
            'Pas comportementaux quand le débat cognitif reste sans données nouvelles.',
          href: '/recursos/activacion-conductual',
        },
        {
          label: 'Évidence qui informe anto',
          description:
            'Comment on lit TCC, échelles et santé mentale numérique — et ce qu’on n’affirme pas. Citations APA avec DOI.',
          href: '/investigacion',
        },
      ],
    },
    references: {
      title: 'Références (APA)',
      support:
        'Sources cliniques qui soutiennent niveaux cognitifs, maintien et interventions mentionnées plus haut. Elles ne remplacent pas une évaluation clinique individuelle.',
      items: [
        {
          apa: 'Beck, A. T. (1976). Cognitive therapy and the emotional disorders. International Universities Press.',
          href: 'https://openlibrary.org/works/OL457087W/Cognitive_Therapy_and_the_Emotional_Disorders',
          note: 'Architecture cognitive : interprétations, schémas et mal-être émotionnel.',
        },
        {
          apa: 'Beck, J. S. (2020). Cognitive behavior therapy: Basics and beyond (3rd ed.). Guilford Press.',
          href: 'https://www.guilford.com/books/Cognitive-Behavior-Therapy/Judith-Beck/9781462544196',
          note: 'Automatiques, croyances, flèche descendante, expériences comportementales et restructuration.',
        },
        {
          apa: 'Burns, D. D. (1999). The feeling good handbook (Rev. ed.). Plume.',
          href: 'https://www.penguinrandomhouse.com/books/329278/the-feeling-good-handbook-by-david-d-burns/',
          note: 'Taxonomies accessibles des distorsions (référence ; ici utilisées comme regroupements, pas comme liste à mémoriser).',
        },
        {
          apa: 'Hofmann, S. G., Asnaani, A., Vonk, I. J. J., Sawyer, A. T., & Fang, A. (2012). The efficacy of cognitive behavioral therapy: A review of meta-analyses. Cognitive Therapy and Research, 36(5), 427–440. https://doi.org/10.1007/s10608-012-9476-1',
          href: 'https://doi.org/10.1007/s10608-012-9476-1',
          note: 'Revue de méta-analyses sur l’efficacité de la TCC dans différents problèmes cliniques.',
        },
      ],
    },
    relatedSlugs: [SLUGS.distortions, SLUGS.abc, SLUGS.behavioralActivation],
    disclaimer:
      'Psychoéducation. N’établit pas de diagnostic et ne remplace pas une évaluation ou un traitement clinique. Matériel éducatif. Face à un risque suicidaire ou à de la violence, cherche de l’aide d’urgence locale immédiatement (findahelpline.com).',
    ctaBridge:
      'Si tu veux de la compagnie pour concevoir un petit test sur une prédiction — sans pression — tu peux continuer sur le téléphone.',
    cta: { label: 'Soutien dans anto →', path: '/bienvenida' },
    howTo: {
      name: 'Concevoir une expérience comportementale',
      description:
        'Protocole bref pour transformer une prédiction biaisée en un petit test, mesurer le résultat et mettre à jour l’hypothèse.',
      totalTime: 'PT20M',
      steps: [
        'Écris la prédiction concrète.',
        'Définis le comportement de sécurité à réduire ou suspendre.',
        'Choisis une fenêtre temporelle et comment tu mesureras l’anxiété ou le résultat.',
        'Exécute le test et enregistre prédiction vs donnée.',
        'Tire une conclusion provisoire.',
        'Si ça s’applique, définis une expérience suivante un peu plus large.',
      ],
    },
  },
  [SLUGS.abc]: {
    slug: SLUGS.abc,
    readingMinutes: 6,
    meta: {
      title: 'Technique ABC pas à pas, avec un exemple | anto',
      description:
        'Technique ABC pas à pas (Activateur, Croyance, Conséquence) pour regarder une situation difficile et ta réaction. Ne remplace pas un suivi professionnel.',
      openGraphTitle: 'Technique ABC — guide pas à pas',
      openGraphDescription:
        'Enregistre situations, pensées et émotions avec le modèle ABC de la TCC.',
    },
    hero: {
      title: 'Technique ABC : pas à pas',
      subtitle:
        'Un outil classique de la TCC pour désamorcer les réactions automatiques face aux situations stressantes.',
    },
    sections: [
      {
        heading: 'Les trois colonnes',
        bullets: [
          'A — Activateur : ce qui s’est passé (fait observable, sans interpréter)',
          'B — Croyance ou pensée : ce que tu t’es dit à ce moment-là',
          'C — Conséquence : émotion et comportement qui ont suivi',
        ],
      },
      {
        heading: 'Exemple rapide',
        paragraphs: [
          'A : Ton manager n’a pas salué en entrant au bureau. B : « Il est en colère contre moi ». C : Anxiété 7/10 et tu évites de lui demander un retour.',
          'Relecture : y a-t-il d’autres explications ? Que ferais-tu si un collègue était distrait ? Nouvelle B : « il est peut-être concentré ; je n’ai pas de preuve d’un problème ». Nouvelle C : anxiété 4/10 et tu décides de saluer normalement.',
        ],
      },
      {
        heading: 'Conseils pratiques',
        paragraphs: [
          'Écris au présent ou au passé récent, avec des phrases courtes. Sépare faits et interprétations dans la colonne A. Si l’émotion est très haute, régule d’abord (respiration, grounding) puis complète l’ABC.',
        ],
      },
      {
        heading: 'Pratiquer dans anto',
        paragraphs: [
          'Depuis la version 1.5, anto inclut un canevas ABC interactif dans le hub de techniques, relié au graphe d’insights pour voir quelles situations et croyances se répètent dans le temps.',
        ],
      },
    ],
    relatedSlugs: [SLUGS.tcc, SLUGS.distortionsMap, SLUGS.anxiety],
    disclaimer:
      'Guide de psychoéducation. Matériel éducatif. N’établit pas de diagnostic et ne remplace pas une thérapie individuelle. Si tu es en crise, contacte les services d’urgence de ton pays (findahelpline.com).',
    cta: { label: 'Essayer anto gratuit 1 jour →', path: '/bienvenida' },
  },
  [SLUGS.anxiety]: {
    slug: SLUGS.anxiety,
    readingMinutes: 12,
    meta: {
      title: 'Anxiété et préoccupation : carte pour la lire | anto',
      description:
        'Anxiété et préoccupation : corps, comportements de sécurité, grounding, reporter l’inquiétude et quand demander de l’aide. N’établit pas de diagnostic.',
      openGraphTitle: 'Anxiété et préoccupation — guide complet',
      openGraphDescription:
        'De l’activation anticipatoire à la carte : symptômes, évitement, interventions fondées sur la TCC et quand demander une évaluation.',
      keywords:
        'anxiété, préoccupation, TAG, trouble d’anxiété généralisée, attaque de panique, comportements de sécurité, évitement, GAD-7, exposition graduée, grounding, psychoéducation, TCC, anto',
    },
    hero: {
      title: 'Anxiété et préoccupation',
      subtitle:
        'Une carte pour lire l’activation anticipatoire : symptômes, cycles d’évitement, interventions avec évidence et quand une évaluation clinique convient.',
    },
    pullQuote:
      'L’anxiété ne ment pas toujours. Parfois elle prévient. Le problème, c’est quand l’alerte reste allumée alors que le danger n’y est plus.',
    figure: {
      src: '/assets/images/editorial/anto-editorial-morning-pause.webp',
      alt: 'Matin en pause près d’une fenêtre à la lumière douce — espace calme quand la préoccupation ne lâche pas',
      caption:
        'Parfois la journée commence avant que le corps soit prêt. Nommer l’activation, c’est déjà un premier pas.',
      width: 1536,
      height: 1024,
    },
    sections: [
      {
        heading: 'Qu’est-ce que l’anxiété',
        paragraphs: [
          'L’anxiété est une réponse de menace du système nerveux autonome — surtout la branche sympathique — face à un danger réel, anticipé ou interprété. Elle élève l’arousal : tachycardie, tension musculaire, respiration plus superficielle, attention biaisée vers ce qui pourrait mal tourner. En dose adaptative, elle prépare l’action. Quand elle se chronifie, le futur occupe le présent.',
          'Cliniquement, on la décrit comme un schéma à trois canaux : somatique (corps), cognitif (anticipation, catastrophisation) et comportemental (évitement et comportements de sécurité). Ce n’est pas la même chose qu’« être nerveux » : cela implique intensité, persistence ou détérioration fonctionnelle.',
          'Ce guide est de la psychoéducation. Il n’établit pas de diagnostic de trouble. Il sert à reconnaître le schéma, essayer des interventions à bas risque et décider quand demander une évaluation professionnelle.',
        ],
      },
      {
        heading: 'Préoccupation vs anxiété',
        paragraphs: [
          'Dans la littérature clinique, on distingue souvent la préoccupation (worry) — processus cognitif verbal, répéter des scénarios en langage — de l’anxiété comme état affectivo-somatique (Borkovec et al., 1983a). Se préoccuper avant un examen ou une facture peut être adaptatif : il y a un stimulus concret et une marge de contrôle.',
          'La préoccupation devient dysfonctionnelle quand elle est excessive, difficile à contrôler, envahit plusieurs domaines et cesse de s’orienter vers une solution. L’anxiété cliniquement pertinente s’accompagne souvent d’hyperactivation soutenue, d’évitement et d’une détérioration du sommeil, du travail ou des relations — souvent pendant des semaines.',
        ],
        bullets: [
          'Préoccupation adaptative : bornée, liée à un problème réel, facilite décider ou planifier.',
          'Préoccupation pathologique : catastrophise, exige une certitude impossible, revient après des vérifications (checking).',
          'Anxiété avec impact : l’arousal ne cède pas même si l’évaluation cognitive dit « il n’y a pas de danger objectif ».',
        ],
      },
      {
        heading: 'Symptômes somatiques et cognitifs',
        paragraphs: [
          'Avant d’intervenir sur la pensée, il convient de cartographier le signal. Dans l’anxiété, le canal somatique s’active souvent en premier ou en parallèle du cognitif.',
        ],
        bullets: [
          'Somatiques : tension (mâchoire, cou, épaules), sudation ou mains froides, palpitations, dyspnée subjective, gênes gastro-intestinales.',
          'Cognitifs : biais attentionnel vers le danger, pensées intrusives, difficulté de concentration, irritabilité.',
          'Sommeil : fragmentation, réveil précoce, fatigue diurne disproportionnée à l’effort.',
          'Urgence subjective (« je dois régler ça maintenant ») sans tâche opérationnelle claire — typique de l’hyperactivation.',
        ],
      },
      {
        heading: 'Évitement et comportements de sécurité',
        paragraphs: [
          'Un mécanisme central est le renforcement négatif : apparaît l’incertitude ou la peur → tu fais un comportement qui baisse l’anxiété tout de suite (vérifier, demander, éviter) → le soulagement apprend au système que « seulement comme ça tu es en sécurité » → la menace perçue se consolide. Les comportements de sécurité (safety-seeking behaviours) peuvent empêcher la désconfirmation de la menace (Salkovskis, 1991).',
          'L’évitement et les comportements de sécurité sont compréhensibles. Ils maintiennent aussi le problème à moyen terme : ils empêchent l’habituation et l’apprentissage correctif (« le dommage n’est pas arrivé même sans éviter »). L’alternative clinique n’est pas le « courage total », mais l’exposition graduée — doses tolérables, souvent avec accompagnement (Craske et al., 2014).',
        ],
        bullets: [
          'Checking : vérifier symptômes, messages, infos ou le corps de façon répétée.',
          'Reassurance-seeking : demander une certitude répétée à d’autres ou à des recherches en ligne.',
          'Évitement situationnel : annuler, reporter ou ne pas décider « au cas où ».',
          'Évitement cognitif : distraction totale qui ne traite pas le stimulus craint et le laisse intact.',
        ],
      },
      {
        heading: 'Présentations fréquentes (pas un diagnostic)',
        paragraphs: [
          'Les tableaux d’anxiété se regroupent en catégories cliniques (p. ex. dans les manuels diagnostiques), mais ici on les liste comme des présentations descriptives — pas comme une étiquette que tu pourrais t’auto-attribuer :',
        ],
        bullets: [
          'Type TAG / préoccupation généralisée : préoccupation excessive et difficile à contrôler sur plusieurs domaines (santé, argent, travail, famille).',
          'Anxiété sociale : peur intense d’une évaluation négative, inhibition ou évitement des situations interpersonnelles.',
          'Attaques de panique : vagues intenses de peur avec symptômes autonomiques marqués ; elles atteignent souvent un pic en minutes (pas toujours équivalent à un trouble panique).',
          'Anxiété liée à la santé : hypervigilance intéroceptive et recherche de réassurance face aux sensations corporelles.',
          'Anxiété situationnelle ou réactive : liée à un stresseur identifiable (déménagement, deuil, changement de travail) qui ne cède pas quand le pic aigu passe.',
        ],
      },
      {
        heading: 'Interventions qui aident souvent',
        paragraphs: [
          'Des méta-analyses d’essais contrôlés contre placebo indiquent que la TCC est efficace pour les troubles d’anxiété chez l’adulte (Hofmann & Smits, 2008). En pratique on combine : (1) régulation de l’arousal, (2) travail cognitif sur les interprétations menaçantes, et (3) exposition ou réduction des comportements de sécurité. Si l’intensité est haute, priorise stabilisation et soutien professionnel.',
        ],
        bullets: [
          'Régulation autonome : respiration lente avec expiration prolongée ; grounding sensoriel 5-4-3-2-1 ; contact avec le sol.',
          'Étiquetage affectif : nommer « c’est de l’anxiété » peut réduire la fusion cognitive avec la pensée catastrophique.',
          'Report de la préoccupation (stimulus control) : fenêtre horaire pour la worry ; hors de celle-ci, noter et différer.',
          'Exposition graduée : approche hiérarchique de ce qui est évité, sans exiger une certitude absolue.',
          'Hygiène de l’arousal de base : sommeil, activité physique modérée et caféine — modulent la ligne de base sympathique.',
          'Registre ABC ou journal de pensées : situation → pensée → émotion/intensité → comportement — pour détecter les biais.',
        ],
      },
      {
        heading: 'Exercice : report de la préoccupation',
        paragraphs: [
          'Technique de contrôle des stimuli décrite pour la préoccupation chronique (Borkovec et al., 1983b) : elle n’élimine pas la worry ; elle la concentre dans un intervalle pour récupérer le reste de la journée et réduire le renforcement continu de la rumination.',
        ],
        ordered: true,
        bullets: [
          'Définis 15–20 minutes quotidiennes (horaire stable si tu peux) et un lieu fixe pour la « fenêtre de préoccupation ».',
          'Dans cette fenêtre, écris les préoccupations en détail — sans tenter de toutes les résoudre.',
          'Hors de la fenêtre : si une apparaît, note-la sur une liste (« pour 18 h ») et reviens à la tâche en cours.',
          'En ouvrant la fenêtre, revois la liste. Distingue : y a-t-il une petite action comportementale aujourd’hui ? Sinon, ferme jusqu’à demain.',
          'Si l’intensité subjective est ≥8/10, baisse d’abord l’arousal (respiration ou grounding) et écris seulement après.',
        ],
      },
      {
        heading: 'Dépistage et suivi (GAD-7)',
        paragraphs: [
          'Le GAD-7 (Generalized Anxiety Disorder-7) est une échelle brève de dépistage des symptômes d’anxiété sur les deux dernières semaines (Spitzer et al., 2006). Elle n’établit pas de diagnostic à elle seule. Dans l’étude de validation, un seuil ≥10 a optimisé sensibilité et spécificité pour un TAG probable ; les fourchettes 5–9 sont souvent utilisées comme symptomatologie légère à surveiller.',
          'anto peut intégrer ce type de suivi dans l’historique. Un jour atypique ne définit pas la tendance : ce qui compte, ce sont les séries temporelles et le contexte (deuil, maladie physique, stimulants).',
        ],
      },
      {
        heading: 'Quand demander une évaluation',
        paragraphs: [
          'Une évaluation professionnelle convient si les symptômes persistent plusieurs semaines, s’aggravent, génèrent une détérioration fonctionnelle claire, ou s’il y a usage d’alcool ou d’autres substances pour moduler l’anxiété. Aussi si l’évitement réduit progressivement le champ de vie.',
          'Face à une idéation suicidaire, un risque immédiat ou l’incapacité de prendre soin de toi : contacte les urgences ou une ligne de crise de ton pays (findahelpline.com). anto peut montrer des ressources d’aide ; il n’établit pas de diagnostic et ne remplace pas ces services ni le suivi professionnel.',
        ],
      },
    ],
    productMoment: {
      title: 'Comme ça apparaît dans anto',
      body: 'Quand la préoccupation devient soutenue, tu peux la décrire et recevoir un pas concret — régulation ou report — sans prétendre tout résoudre d’un coup.',
      afterHeading: 'Interventions qui aident souvent',
      chat: {
        ariaLabel: 'Exemple de conversation dans anto sur une préoccupation soutenue',
        messages: [
          {
            role: 'user',
            text: 'Ça fait des jours que je répète le pire. Ce n’est pas une attaque de panique, mais le corps ne baisse pas.',
          },
          {
            role: 'anto',
            text: 'Ça épuise. C’est un pic aigu de maintenant, ou une préoccupation difficile à contrôler depuis des jours ?',
          },
          {
            role: 'user',
            text: 'Difficile à contrôler. Travail, santé, plusieurs domaines à la fois.',
          },
          {
            role: 'anto',
            text: 'D’abord on régule un peu l’activation. Ensuite on peut essayer de reporter la préoccupation à une fenêtre, pour ne pas renforcer la rumination toute la journée.',
          },
        ],
      },
      suggestionsLabel: 'Suggestions',
      suggestions: ['Report de la préoccupation', 'Régulation de l’activation'],
    },
    furtherReading: {
      title: 'Aller plus loin',
      support:
        'Ce texte est la carte large. Pour une technique ponctuelle, une échelle ou le cadre TCC, continue ici :',
      links: [
        {
          label: 'Quand l’anxiété monte (grounding)',
          description:
            'Ancres sensorielles et 5-4-3-2-1 pour les pics d’activation autonome.',
          href: '/recursos/grounding-ansiedad-crisis',
        },
        {
          label: 'Distorsions cognitives (carte complète)',
          description:
            'Niveaux cognitifs, regroupements, maintien, expériences comportementales et profils dans l’anxiété ou la dépression.',
          href: '/recursos/mapa-distorsiones-cognitivas',
        },
        {
          label: 'Comment lire un check-in d’humeur',
          description:
            'Lectures des deux dernières semaines. Un chiffre n’est pas un diagnostic.',
          href: '/recursos/escalas-phq9-gad7',
        },
        {
          label: 'Pensées, émotions et comportement (TCC)',
          description:
            'Cadre bref : interprétation, émotion et ce que tu fais ensuite.',
          href: '/recursos/que-es-tcc',
        },
        {
          label: 'Évidence qui informe anto',
          description:
            'Comment on lit TCC, échelles et santé mentale numérique — et ce qu’on n’affirme pas. Citations APA avec DOI.',
          href: '/investigacion',
        },
        {
          label: 'NIMH — Troubles d’anxiété (espagnol)',
          description:
            'Matériel clinique public du National Institute of Mental Health (États-Unis).',
          href: 'https://www.nimh.nih.gov/health/publications/espanol/trastorno-de-ansiedad-generalizada-cuando-no-se-pueden-controlar-las-preocupaciones-new',
          external: true,
        },
      ],
    },
    references: {
      title: 'Références (APA)',
      support:
        'Sources peer-reviewed qui soutiennent distinctions, mécanismes et interventions mentionnées plus haut. Elles ne remplacent pas une évaluation clinique individuelle.',
      items: [
        {
          apa: 'Borkovec, T. D., Robinson, E., Pruzinsky, T., & DePree, J. A. (1983a). Preliminary exploration of worry: Some characteristics and processes. Behaviour Research and Therapy, 21(1), 9–16. https://doi.org/10.1016/0005-7967(83)90121-3',
          href: 'https://doi.org/10.1016/0005-7967(83)90121-3',
          note: 'Caractérise la préoccupation comme processus cognitif et sa relation avec l’anxiété.',
        },
        {
          apa: 'Borkovec, T. D., Wilkinson, L., Folensbee, R., & Lerman, C. (1983b). Stimulus control applications to the treatment of worry. Behaviour Research and Therapy, 21(3), 247–251. https://doi.org/10.1016/0005-7967(83)90206-1',
          href: 'https://doi.org/10.1016/0005-7967(83)90206-1',
          note: 'Base expérimentale du report / fenêtre de préoccupation (contrôle des stimuli).',
        },
        {
          apa: 'Craske, M. G., Treanor, M., Conway, C. C., Zbozinek, T., & Vervliet, B. (2014). Maximizing exposure therapy: An inhibitory learning approach. Behaviour Research and Therapy, 58, 10–23. https://doi.org/10.1016/j.brat.2014.04.006',
          href: 'https://doi.org/10.1016/j.brat.2014.04.006',
          note: 'Cadre d’exposition fondé sur l’apprentissage inhibiteur (vs seule habituation).',
        },
        {
          apa: 'Hofmann, S. G., & Smits, J. A. J. (2008). Cognitive-behavioral therapy for adult anxiety disorders: A meta-analysis of randomized placebo-controlled trials. The Journal of Clinical Psychiatry, 69(4), 621–632. https://doi.org/10.4088/jcp.v69n0415',
          href: 'https://doi.org/10.4088/jcp.v69n0415',
          note: 'Méta-analyse : efficacité de la TCC face au placebo dans les troubles d’anxiété de l’adulte.',
        },
        {
          apa: 'Salkovskis, P. M. (1991). The importance of behaviour in the maintenance of anxiety and panic: A cognitive account. Behavioural Psychotherapy, 19(1), 6–19. https://doi.org/10.1017/S0141347300011472',
          href: 'https://doi.org/10.1017/S0141347300011472',
          note: 'Modèle cognitif des comportements de sécurité et du maintien de l’anxiété.',
        },
        {
          apa: 'Spitzer, R. L., Kroenke, K., Williams, J. B. W., & Löwe, B. (2006). A brief measure for assessing generalized anxiety disorder: The GAD-7. Archives of Internal Medicine, 166(10), 1092–1097. https://doi.org/10.1001/archinte.166.10.1092',
          href: 'https://doi.org/10.1001/archinte.166.10.1092',
          note: 'Validation du GAD-7 comme échelle de dépistage et de sévérité en soins primaires.',
        },
      ],
    },
    relatedSlugs: [SLUGS.grounding, SLUGS.ocdErp, SLUGS.distortionsMap],
    disclaimer:
      'Psychoéducation. N’établit pas de diagnostic et ne remplace pas une évaluation ou un traitement clinique. Matériel éducatif. Face à un risque suicidaire ou à de la violence, cherche de l’aide d’urgence locale immédiatement (findahelpline.com).',
    ctaBridge:
      'Si tu veux de la compagnie au quotidien — ou pendant que tu décides de demander une évaluation — tu peux continuer sur le téléphone, à ton rythme.',
    cta: { label: 'Soutien dans anto →', path: '/bienvenida' },
    howTo: {
      name: 'Report de la préoccupation (fenêtre de worry)',
      description:
        'Technique de contrôle des stimuli pour concentrer la préoccupation chronique dans un intervalle quotidien et réduire le renforcement continu de la rumination.',
      totalTime: 'PT20M',
      steps: [
        'Définis 15–20 minutes fixes et un lieu pour la fenêtre de préoccupation.',
        'Dans cette fenêtre, note les préoccupations en détail sans toutes les résoudre.',
        'Hors de la fenêtre, si une apparaît, enregistre-la pour cet horaire et reviens à l’activité.',
        'En ouvrant la fenêtre, revois la liste et choisis seulement une petite action comportementale s’il y en a une.',
        'Si l’intensité est très haute, régule d’abord l’arousal (respiration ou grounding) puis écris.',
      ],
    },
  },
  [SLUGS.scales]: {
    slug: SLUGS.scales,
    readingMinutes: 6,
    layout: 'brief',
    meta: {
      title: 'PHQ-9 et GAD-7 : ce qu’ils mesurent (et pas) | anto',
      description:
        'PHQ-9 et GAD-7 : questionnaires brefs d’humeur et d’anxiété, ce qu’ils demandent et pourquoi un chiffre n’est qu’une tendance. N’établit pas de diagnostic.',
      openGraphTitle: 'Comment lire un check-in d’humeur et d’anxiété',
      openGraphDescription:
        'Dépistage d’humeur et d’anxiété : fourchettes, tendance et pourquoi un chiffre n’est pas un diagnostic.',
      keywords:
        'PHQ-9, GAD-7, PHQ-9 GAD-7, fourchettes, dépistage dépression, dépistage anxiété, historique, psychoéducation, anto',
    },
    hero: {
      title: 'Comment lire un check-in d’humeur et d’anxiété',
      subtitle:
        'Deux lectures des deux dernières semaines. Elles servent à voir si ça monte, baisse ou reste — pas à se poser un diagnostic.',
      scanLink: {
        label: 'Aller aux fourchettes →',
        sectionHeading: 'Fourchettes indicatives',
      },
    },
    pullQuote: 'Le score nomme une tendance. Il ne te donne pas un nom.',
    figure: {
      src: '/assets/images/editorial/anto-editorial-morning-pause.webp',
      alt: 'Personne de dos marche vers une fenêtre à la lumière douce, téléphone à la main',
      caption:
        'Le matin a déjà commencé. S’il y a un chiffre, il parle des deux semaines derrière — pas de cet instant.',
      width: 1536,
      height: 1024,
      objectPosition: '48% 42%',
      desktopAspectRatio: '3 / 2',
      placeAfterHeading: 'Fourchettes indicatives',
    },
    sections: [
      {
        heading: 'Qu’est-ce que c’est ?',
        paragraphs: [
          'Le PHQ-9 regarde les symptômes dépressifs ; le GAD-7, l’anxiété généralisée. Les deux demandent les deux dernières semaines et s’utilisent comme dépistage : une première lecture, pas un verdict.',
          'Les items validés — et les traductions revues — sont sur PHQ Screeners. Ici on ne copie pas le questionnaire.',
        ],
        link: {
          label: 'PHQ Screeners — instruments officiels →',
          href: 'https://www.phqscreeners.com/',
          external: true,
        },
      },
      {
        heading: 'Fourchettes indicatives',
        paragraphs: [
          'Un chiffre nomme deux semaines. La série — si ça monte, baisse ou reste — pèse plus qu’un point.',
        ],
        bands: [
          {
            label: 'PHQ-9 · 0–27',
            items: [
              { range: '0–4', label: 'minimale' },
              { range: '5–9', label: 'légère' },
              { range: '10–14', label: 'modérée' },
              { range: '15–19', label: 'modérément sévère' },
              { range: '20–27', label: 'sévère' },
            ],
          },
          {
            label: 'GAD-7 · 0–21',
            items: [
              { range: '0–4', label: 'minimale' },
              { range: '5–9', label: 'légère' },
              { range: '10–14', label: 'modérée' },
              { range: '15–21', label: 'sévère' },
            ],
            note: 'Seuil ≥10 pour un TAG probable.',
          },
        ],
      },
      {
        heading: 'Que faire du résultat',
        paragraphs: [
          'S’il reste élevé, apporte-le à un médecin ou un psychologue. Un mauvais jour, un deuil ou un corps malade peuvent monter le chiffre sans changer le tableau. Seul un professionnel établit un diagnostic.',
          'S’il y a des idées de te faire du mal, un risque immédiat ou que tu ne peux pas prendre soin de toi : urgences ou une ligne de crise de ton pays (findahelpline.com). anto peut offrir des ressources ; il ne remplace pas ces services.',
        ],
      },
    ],
    productMoment: {
      title: 'Où reste le chiffre dans anto',
      body: 'Ce n’est pas une technique que tu choisis. Les lectures se construisent à partir de ce que tu racontes et se voient dans l’historique, avec tendance. Elles restent du dépistage.',
      afterHeading: 'Fourchettes indicatives',
      chat: {
        ariaLabel:
          'Exemple de comment anto situe une lecture d’échelle dans l’historique, pas comme technique',
        messages: [
          {
            role: 'user',
            text: 'C’est sorti plus haut que la fois dernière. C’est déjà un diagnostic ?',
          },
          {
            role: 'anto',
            text: 'Non. C’est du dépistage : une lecture de deux semaines. Dans anto ça reste dans l’historique ; ça ne te donne pas un nom.',
          },
          {
            role: 'user',
            text: 'Ça fait deux fois de suite. Le chiffre m’inquiète.',
          },
          {
            role: 'anto',
            text: 'C’est normal que ça inquiète. Ce qui pèse, c’est si ça se maintient. Si ça se maintient, apporte-le à un professionnel.',
          },
        ],
      },
      suggestionsLabel: 'Dans l’app',
      suggestions: ['Historique des lectures', 'Rapports de tendance'],
    },
    furtherReading: {
      title: 'Aller plus loin',
      support:
        'Si le chiffre pointe vers l’humeur ou l’anxiété, continue dans le guide qui correspond :',
      links: [
        {
          label: 'Dépression : guide bref',
          description:
            'Quand le creux dure, ce qui aide souvent et comment le distinguer d’une tristesse ponctuelle.',
          href: '/recursos/depresion-guia-breve',
        },
        {
          label: 'Anxiété et préoccupation',
          description:
            'La carte de l’activation, de l’évitement et du moment de demander une évaluation.',
          href: '/recursos/ansiedad-y-preocupacion',
        },
      ],
    },
    references: {
      title: 'Références (APA)',
      support:
        'Validations originales des échelles. Les fourchettes de cette page viennent de ces études ; elles ne remplacent pas une évaluation clinique individuelle.',
      items: [
        {
          apa: 'Kroenke, K., Spitzer, R. L., & Williams, J. B. W. (2001). The PHQ-9: Validity of a brief depression severity measure. Journal of General Internal Medicine, 16(9), 606–613. https://doi.org/10.1046/j.1525-1497.2001.016009606.x',
          href: 'https://doi.org/10.1046/j.1525-1497.2001.016009606.x',
          note: 'Validation du PHQ-9 et fourchettes de sévérité (0–27) utilisées comme orientation de dépistage.',
        },
        {
          apa: 'Spitzer, R. L., Kroenke, K., Williams, J. B. W., & Löwe, B. (2006). A brief measure for assessing generalized anxiety disorder: The GAD-7. Archives of Internal Medicine, 166(10), 1092–1097. https://doi.org/10.1001/archinte.166.10.1092',
          href: 'https://doi.org/10.1001/archinte.166.10.1092',
          note: 'Validation du GAD-7 ; seuil ≥10 pour un TAG probable et fourchettes de sévérité (0–21).',
        },
      ],
    },
    relatedSlugs: [SLUGS.anxiety, SLUGS.depression, SLUGS.grounding],
    disclaimer:
      'Psychoéducation. Les échelles n’établissent pas de diagnostic et ne remplacent pas une évaluation ou un traitement clinique. Matériel éducatif. Face à un risque suicidaire ou à de la violence, cherche de l’aide d’urgence locale immédiatement (findahelpline.com).',
    ctaBridge:
      'Si tu veux ces lectures sur le téléphone — historique et tendance, pas un nom clinique — tu peux télécharger anto.',
    cta: { label: 'Télécharger anto →', path: '/bienvenida' },
    howTo: {
      name: 'Comment lire un score PHQ-9 ou GAD-7',
      description:
        'Pas pour interpréter un résultat de dépistage : période, fourchette publiée, tendance et quand l’apporter à un professionnel. N’établit pas de diagnostic.',
      totalTime: 'PT5M',
      steps: [
        'Confirme la période : les échelles demandent les deux dernières semaines, pas le jour d’aujourd’hui.',
        'Situe le chiffre dans la fourchette publiée (orientation, pas étiquette).',
        'S’il y a des lectures antérieures, compare : la tendance compte plus qu’un point isolé.',
        'S’il reste élevé, apporte-le à un professionnel ; ne ferme pas un diagnostic avec le chiffre seul.',
        'S’il y a un risque ou que tu ne peux pas prendre soin de toi, priorise l’aide d’urgence.',
      ],
    },
  },
  [SLUGS.selfCompassion]: {
    slug: SLUGS.selfCompassion,
    readingMinutes: 6,
    meta: {
      title: 'Autocompassion : définition et exercices brefs | anto',
      description:
        'Autocompassion : ce que c’est, pourquoi ce n’est pas de l’indulgence, et un exercice bref. Psychoéducation ; ne remplace pas un suivi professionnel.',
      openGraphTitle: 'Guide d’autocompassion',
      openGraphDescription:
        'Apprends à te traiter avec le même soin que tu offrirais à quelqu’un que tu aimes.',
    },
    hero: {
      title: 'Autocompassion : guide bref',
      subtitle:
        'Te traiter avec une gentillesse ferme quand tu échoues, souffres ou te compares aux autres.',
    },
    sections: [
      {
        heading: 'Trois composantes',
        bullets: [
          'Gentillesse envers soi face à la souffrance',
          'Humanité partagée : le mal-être fait partie de l’expérience humaine',
          'Mindfulness : remarquer la douleur sans l’exagérer ni la réprimer',
        ],
      },
      {
        heading: 'Ce n’est pas de « l’auto-indulgence »',
        paragraphs: [
          'L’autocompassion ne signifie pas tout excuser ni éviter les responsabilités. En fait, elle facilite souvent d’apprendre de l’erreur parce que tu réduis la honte paralysante. C’est le ton intérieur avec lequel tu te parles quand les choses vont mal.',
        ],
      },
      {
        heading: 'Exercice bref',
        paragraphs: [
          'Quand tu remarques une autocritique dure, arrête-toi un moment. Mets la main sur la poitrine si ça t’aide. Dis à voix basse : « c’est un moment difficile ; je ne suis pas seul·e à ressentir ça ; de quoi ai-je besoin maintenant qui soit petit et possible ? »',
        ],
      },
      {
        heading: 'Dans anto',
        paragraphs: [
          'Dans le hub, il y a des exercices (TCC, ABC, mindfulness) pour quand parler ne suffit pas. Ce n’est pas un traitement et cela ne remplace pas un professionnel.',
        ],
      },
    ],
    relatedSlugs: [SLUGS.mindfulness, SLUGS.tcc, SLUGS.distortions],
    disclaimer:
      'Psychoéducation générale. Matériel éducatif. N’établit pas de diagnostic. Si l’autocritique est liée à un trauma ou à une idéation suicidaire, cherche une aide professionnelle spécialisée. Ne remplace pas un suivi clinique.',
    cta: { label: 'Commencer dans anto →', path: '/bienvenida' },
  },
  [SLUGS.sleep]: {
    slug: SLUGS.sleep,
    readingMinutes: 6,
    layout: 'brief',
    meta: {
      title: 'Hygiène du sommeil : si tu n’arrives pas à dormir | anto',
      description:
        'Quand tu n’arrives pas à dormir : pourquoi la nuit amplifie la rumination, habitudes de repos et un rituel court. Ne remplace pas un suivi professionnel.',
      openGraphTitle: 'Quand tu n’arrives pas à dormir — guide bref',
      openGraphDescription:
        'Le lit allumé à 3 h : lien sommeil–humeur, habitudes utiles et un rituel court quand l’esprit ne lâche pas.',
      keywords:
        'sommeil, je n’arrive pas à dormir, rumination nocturne, hygiène du sommeil, insomnie, anxiété nocturne, habitudes de repos, 3 h, TCC-I, carte sommeil, psychoéducation, anto',
    },
    hero: {
      title: 'Quand tu n’arrives pas à dormir',
      subtitle:
        'Mieux dormir ne guérit pas tout. Mais un sommeil pauvre amplifie l’anxiété, l’irritabilité et cette voix qui rejoue la journée quand le corps est déjà au lit.',
      companionLink: {
        href: '/recursos/mapa-sueno-e-insomnio',
        support: 'Tu veux la carte complète ?',
        label: 'Aller au guide complet →',
      },
    },
    pullQuote:
      'À 3 h du matin, l’esprit n’invente pas de nouveaux problèmes. Il leur met seulement le volume plus fort.',
    figure: {
      src: '/assets/images/editorial/anto-editorial-sleepless-night.webp',
      alt: 'Personne assise de dos dans le lit la nuit, draps en désordre, téléphone à part sur la table de nuit — l’heure où le sommeil n’arrive pas',
      caption:
        'Le lit en pagaille. Le téléphone à part. Parfois le premier pas, c’est de ne plus te battre avec la nuit.',
      width: 1536,
      height: 1024,
      objectPosition: '52% 45%',
      desktopAspectRatio: '2.4 / 1',
    },
    sections: [
      {
        heading: 'Sommeil et émotions',
        paragraphs: [
          'Quand tu dors peu, le système nerveux baisse la tolérance au stress : ce qui le jour était un frottement, la nuit se sent comme une menace. Beaucoup de personnes notent plus de rumination, d’irritabilité ou de réveils à 3 h avec des préoccupations en boucle.',
          'Ce n’est pas un manque de volonté. Le sommeil et l’humeur se poussent mutuellement : mal dormir aggrave l’anxiété ; l’anxiété rend le sommeil difficile. Cette page est un guide bref — reconnaissance et habitudes utiles — pas un protocole clinique complet de l’insomnie.',
        ],
      },
      {
        heading: 'Habitudes qui aident souvent',
        paragraphs: [
          'Pas besoin de tout changer cette nuit. Si tu n’en choisis qu’une, commence par l’heure du lever. Les habitudes de repos (souvent appelées « hygiène du sommeil ») ne remplacent pas une évaluation si l’insomnie est déjà persistante, mais elles améliorent souvent la ligne de base.',
        ],
        bullets: [
          'Horaire régulier de lever (aussi le week-end) — ancre l’horloge biologique même si la nuit a été irrégulière.',
          'Routine de 30–60 minutes sans écrans avant de dormir : lumière douce, quelque chose de calme, sans scroll.',
          'Lit pour dormir et se reposer — pas de travail, pas de réunions, pas « juste un moment » de téléphone.',
        ],
      },
      {
        heading: 'Si l’esprit ne s’arrête pas',
        paragraphs: [
          'Quand le corps est calme et la tête non, te battre avec la pensée empire souvent. Essaie un rituel court sur papier (pas sur le téléphone) :',
        ],
        ordered: true,
        bullets: [
          'Écris trois préoccupations telles qu’elles apparaissent — sans les éditer.',
          'Note une action minimale pour demain (même si c’est « regarder les mails à 10 h »).',
          'Ferme le papier. Essaie une respiration lente (p. ex. 4-7-8) ou un court audio de détente.',
          'Si l’intensité reste haute, sors du lit à lumière douce un moment ; reviens sans te forcer à « devoir déjà dormir ».',
        ],
      },
      {
        heading: 'Ce que ce n’est pas',
        paragraphs: [
          'Ces habitudes ne sont pas une thérapie cognitivo-comportementale pour l’insomnie (TCC-I), ni un diagnostic, ni une promesse de « huit heures parfaites ». Elles ne remplacent pas non plus de revoir des causes médicales (douleur, apnée, médication, horaires de nuit).',
          'Si tu passes des semaines sans bien dormir et que la journée s’effondre, ce guide bref ne suffit pas : une évaluation professionnelle convient. Ici on donne seulement un premier cadre pratique.',
        ],
      },
      {
        heading: 'Quand demander de l’aide',
        paragraphs: [
          'Parle à un professionnel si l’insomnie persiste plusieurs semaines, s’aggrave, ou si tu utilises de l’alcool ou d’autres substances pour « éteindre » la nuit. Aussi si la fatigue affecte le travail, l’humeur ou la sécurité (conduire, prendre soin de quelqu’un).',
          'S’il y a des idées de te faire du mal, un risque immédiat ou que tu ne peux pas prendre soin de toi : contacte les urgences ou une ligne de crise de ton pays (findahelpline.com). anto peut offrir des ressources ; il ne remplace pas ces services.',
        ],
      },
    ],
    productMoment: {
      title: 'Comme ça apparaît dans anto',
      body: 'Quand la nuit ne lâche pas, tu peux le dire tel quel et recevoir un pas concret — rituel bref ou régulation — sans la pression de « réparer tout le sommeil ».',
      afterHeading: 'Si l’esprit ne s’arrête pas',
      chat: {
        ariaLabel:
          'Exemple de conversation dans anto quand tu n’arrives pas à dormir et que l’esprit ne s’arrête pas',
        messages: [
          {
            role: 'user',
            text: 'Il est 3 h 10. Le corps est fatigué et la tête rejoue toute la journée.',
          },
          {
            role: 'anto',
            text: 'Ça épuise. C’est un pic de maintenant, ou ça fait plusieurs nuits comme ça ?',
          },
          {
            role: 'user',
            text: 'Plusieurs. Et regarder le téléphone empire seulement.',
          },
          {
            role: 'anto',
            text: 'Garons le téléphone. Écris trois préoccupations sur papier et une action minimale pour demain — ensuite on respire un peu, sans te battre avec le lit.',
          },
        ],
      },
      suggestionsLabel: 'Exemples dans l’app',
      suggestions: ['Rituel si l’esprit ne s’arrête pas', 'Baisser l’activation'],
    },
    furtherReading: {
      title: 'Aller plus loin',
      support:
        'Si cette nuit ne suffit pas et que tu veux la carte — présentations, cycles et quand évaluer — continue ici :',
      links: [
        {
          label: 'Sommeil et insomnie (carte complète)',
          description:
            'Présentations, cycle qui maintient le problème, limites de l’hygiène, composants type TCC-I et critères d’évaluation.',
          href: '/recursos/mapa-sueno-e-insomnio',
        },
      ],
    },
    references: {
      title: 'Références (APA)',
      support:
        'Revues qui soutiennent le lien sommeil–humeur et le rôle des habitudes de repos. Elles ne remplacent pas une évaluation clinique individuelle.',
      items: [
        {
          apa: 'Irish, L. A., Kline, C. E., Gunn, H. E., Buysse, D. J., & Hall, M. H. (2015). The role of sleep hygiene in promoting public health: A review of empirical evidence. Sleep Medicine Reviews, 22, 23–36. https://doi.org/10.1016/j.smrv.2014.10.001',
          href: 'https://doi.org/10.1016/j.smrv.2014.10.001',
          note: 'Revue de l’évidence des habitudes de repos (horaire, écrans, association lit–sommeil) en population générale.',
        },
        {
          apa: 'Baglioni, C., Battagliese, G., Feige, B., Spiegelhalder, K., Nissen, C., Voderholzer, U., Lombardo, C., & Riemann, D. (2011). Insomnia as a predictor of depression: A meta-analytic evaluation of longitudinal epidemiological studies. Journal of Affective Disorders, 135(1–3), 10–19. https://doi.org/10.1016/j.jad.2011.01.011',
          href: 'https://doi.org/10.1016/j.jad.2011.01.011',
          note: 'Méta-analyse longitudinale : l’insomnie prédit un risque plus élevé de dépression — le lien sommeil–humeur n’est pas seulement subjectif.',
        },
      ],
    },
    relatedSlugs: [],
    disclaimer:
      'Psychoéducation. N’établit pas de diagnostic et ne remplace pas une évaluation médicale ou une thérapie du sommeil. Matériel éducatif. L’insomnie persistante peut nécessiter une attention professionnelle. Face à un risque suicidaire ou à de la violence, cherche de l’aide d’urgence locale immédiatement (findahelpline.com).',
    ctaBridge:
      'Si cette nuit tu as seulement besoin que quelqu’un baisse le volume avec toi — sans pression — tu peux continuer sur le téléphone.',
    cta: { label: 'Soutien dans anto →', path: '/bienvenida' },
    howTo: {
      name: 'Rituel si l’esprit ne s’arrête pas',
      description:
        'Exercice bref sur papier pour garer les préoccupations nocturnes et baisser la bataille avec le lit.',
      totalTime: 'PT10M',
      steps: [
        'Écris trois préoccupations telles qu’elles apparaissent.',
        'Note une action minimale pour demain.',
        'Ferme le papier et essaie une respiration lente ou un court audio de détente.',
        'Si l’activation reste haute, sors à lumière douce un moment et reviens sans te forcer.',
      ],
    },
  },
  [SLUGS.sleepMap]: {
    slug: SLUGS.sleepMap,
    readingMinutes: 12,
    layout: 'dossier',
    meta: {
      title: 'Insomnie et sommeil : le cycle qui le maintient | anto',
      description:
        'Carte sommeil et insomnie : cycle de maintien, limites de l’hygiène, contrôle des stimuli et quand demander une évaluation. N’établit pas de diagnostic.',
      openGraphTitle: 'Sommeil et insomnie — carte complète',
      openGraphDescription:
        'Au-delà d’une mauvaise nuit : ce qui soutient l’insomnie, jusqu’où va l’hygiène et ce qu’inclut souvent la TCC-I.',
      keywords:
        'insomnie, sommeil, carte, carte sommeil, TCC-I, thérapie cognitivo-comportementale pour l’insomnie, hygiène du sommeil, contrôle des stimuli, restriction de sommeil, fenêtre de sommeil, efficacité du sommeil, cycle de maintien, rumination nocturne, anxiété nocturne, insomnie chronique, psychoéducation, anto',
    },
    hero: {
      title: 'Sommeil et insomnie : carte complète',
      subtitle:
        'Ce que le guide bref ne couvre pas : présentations, cycle de maintien, limites de l’hygiène, composants type TCC-I et quand demander une évaluation.',
      companionLink: {
        href: '/recursos/higiene-sueno-salud-mental',
        support: 'Si cette nuit tu as seulement besoin d’un rituel court :',
        label: 'Guide bref du sommeil →',
        placement: 'afterFigure',
      },
    },
    pullQuote:
      'L’hygiène du sommeil prépare le terrain. Le travail clinique commence quand tu regardes ce que font le lit, l’horloge et l’esprit à 3 h.',
    figure: {
      src: '/assets/images/editorial/anto-editorial-sleepless-night.webp',
      alt: 'Personne assise de dos dans le lit la nuit, draps en désordre, téléphone à part — le moment où la carte du sommeil devient nécessaire',
      caption:
        'Ce n’est pas seulement « se coucher plus tôt ». C’est comprendre ce qui soutient la bataille avec la nuit.',
      width: 1536,
      height: 1024,
      objectPosition: '52% 45%',
      desktopAspectRatio: '3 / 2',
    },
    sections: [
      {
        heading: 'Au-delà d’une mauvaise nuit',
        paragraphs: [
          'Tout le monde a de mauvaises nuits. L’insomnie, au sens clinique large, parle d’une difficulté récurrente à s’endormir, à maintenir le sommeil ou à se réveiller trop tôt — avec fatigue diurne, irritabilité ou détérioration fonctionnelle. Ce qui compte, c’est la fréquence, la durée et l’impact sur la journée, pas seulement « être fatigué ».',
          'Cette page oriente quand tu reconnais déjà le schéma et que tu veux le lire avec plus de profondeur. Elle n’établit pas de diagnostic et n’est pas un protocole autodirigé complet.',
        ],
      },
      {
        heading: 'Présentations fréquentes (pas un diagnostic)',
        paragraphs: [
          'En pratique on décrit des schémas — pas des étiquettes à s’auto-attribuer. Elles peuvent coexister ou changer avec le temps :',
        ],
        bullets: [
          'Début : tu mets longtemps à t’endormir ; le lit s’associe à « maintenant commence la bataille ».',
          'Maintien : tu te réveilles et il est dur de se rendormir ; regarder l’horloge monte souvent l’activation.',
          'Réveil précoce : la journée commence avant que le corps soit prêt ; parfois avec rumination ou humeur basse.',
          'Aigu vs persistant : jours ou semaines après un stress face à un schéma d’un mois ou plus avec impact diurne.',
          'Comorbide : le sommeil s’entrelace avec anxiété, dépression, douleur, horaires de nuit ou stimulants — pas « seulement de l’hygiène ».',
        ],
      },
      {
        heading: 'Le cycle qui maintient l’insomnie',
        paragraphs: [
          'Un modèle classique distingue prédisposition, précipitant et perpétuation (Spielman et al., 1987) : il peut y avoir une vulnérabilité (anxiété, rythme irrégulier), un déclencheur (stress, voyage, maladie) puis des comportements qui maintiennent le problème même quand le déclencheur est passé.',
          'Ce maintien est souvent comportemental et cognitif. Le soulagement court — plus de temps au lit « au cas où », caféine pour survivre la journée, téléphone « juste une minute » — renforce la peur de ne pas dormir.',
        ],
        bullets: [
          'Lit = menace : le corps s’active en se couchant parce qu’il anticipe une autre mauvaise nuit.',
          'Horloge et vérifications : chaque regard confirme l’heure et monte l’activation.',
          'Plus d’heures allongé ≠ plus de sommeil : l’efficacité baisse.',
          'Compensations diurnes — sieste longue, caféine tardive, annuler des plans — soutiennent le cycle.',
        ],
      },
      {
        heading: 'Limites de l’hygiène du sommeil',
        paragraphs: [
          'Les habitudes de repos (horaire, caféine, écrans, environnement) s’associent à un meilleur sommeil en population générale, mais l’évidence des paquets d’« hygiène seule » comme traitement de l’insomnie clinique est limitée (Irish et al., 2015). Elles servent de ligne de base ; elles suffisent rarement quand le cycle de maintien est déjà installé.',
          'Utilise-les sans en faire une autre exigence nocturne. Si la liste de règles devient de la rumination (« j’ai raté le protocole »), tu renforces le problème que tu voulais résoudre.',
        ],
        bullets: [
          'Utile : réduire la caféine tardive, lumière douce, lit non-bureau, horaire de lever stable.',
          'Insuffisante seule : semaines d’insomnie avec détérioration, peur intense de ne pas dormir ou apnée suspectée.',
          'Quand le maintien est déjà comportemental, il faut d’autres modules (p. ex. contrôle des stimuli ou fenêtre de sommeil), pas seulement plus de règles.',
        ],
      },
      {
        heading: 'Composants de type TCC-I',
        paragraphs: [
          'La thérapie cognitivo-comportementale pour l’insomnie (TCC-I) combine plusieurs modules ; les méta-analyses la situent comme une intervention efficace pour l’insomnie chronique chez l’adulte (Trauer et al., 2015). Ici on les décrit pour t’orienter — pas pour auto-doser une restriction de sommeil sans accompagnement.',
        ],
        bullets: [
          'Contrôle des stimuli : lit et chambre associés au sommeil/sexe ; s’il n’y a pas de sommeil, sortir à lumière douce et revenir sans forcer.',
          'Fenêtre / restriction de sommeil : borner le temps au lit pour monter l’efficacité — puissance élevée ; mieux avec un guide clinique s’il y a une somnolence diurne dangereuse.',
          'Travail cognitif : baisser le catastrophisme nocturne (« si je ne dors pas, demain sera un désastre ») et la fusion avec la pensée.',
          'Relaxation / régulation : baisser l’activation avant ou pendant la nuit sans te battre avec « je dois m’endormir tout de suite ».',
          'Hygiène comme soutien : pas comme module unique quand le maintien est déjà comportemental.',
        ],
      },
      {
        heading: 'Exercice : contrôle des stimuli (nuit)',
        paragraphs: [
          'Une version brève pour pratiquer le module. S’il y a une somnolence extrême au volant, une apnée suspectée ou une dépression grave, priorise une évaluation avant d’expérimenter avec le sommeil.',
        ],
        ordered: true,
        bullets: [
          'Couche-toi seulement quand tu as sommeil — pas « parce que c’est l’heure » avec le corps très activé.',
          'Lit pour dormir (et le sexe) : pas de travail, pas de scroll, pas de discussions longues.',
          'Si tu ne t’endors pas en une vingtaine de minutes, sors dans une autre pièce à lumière douce ; fais quelque chose de calme sans écrans brillants.',
          'Reviens au lit quand l’activation baisse un peu ; répète sans te punir.',
          'Lève-toi à la même heure tous les jours — ancre l’horloge même si la nuit a été irrégulière.',
          'Note trois nuits : temps au lit face au sommeil approximatif. Seulement observation, pas de jugement.',
        ],
      },
      {
        heading: 'Sommeil, anxiété et humeur',
        paragraphs: [
          'Le lien est bidirectionnel : l’insomnie prédit un risque plus élevé de dépression dans des études longitudinales (Baglioni et al., 2011) ; l’anxiété maintient l’hyperactivation qui rend le sommeil difficile. Traiter seulement « la pensée » ou seulement « le matelas » reste souvent court.',
          'Si la nuit est dominée par la menace anticipatoire, la carte de l’anxiété et le grounding aident au pic. Si le jour pèse l’humeur basse et l’inertie, l’activation comportementale et une évaluation de l’humeur peuvent être l’étape suivante — en parallèle des habitudes de sommeil, pas à leur place.',
        ],
      },
      {
        heading: 'Quand demander une évaluation',
        paragraphs: [
          'Une évaluation professionnelle convient si le schéma dure des semaines, s’aggrave, s’il y a une détérioration au travail ou de sécurité (conduire, prendre soin), usage d’alcool ou de sédatifs pour « éteindre », ou des signes d’un autre trouble du sommeil (ronflements intenses, pauses respiratoires, jambes sans repos).',
          'Face à une idéation suicidaire, un risque immédiat ou l’incapacité de prendre soin de toi : urgences ou une ligne de crise de ton pays (findahelpline.com). anto peut offrir des ressources ; il ne remplace pas ces services ni une TCC-I avec un clinicien du sommeil.',
        ],
        bullets: [
          'Ne remplace pas une polysomnographie, un ajustement de médication ni une formulation individuelle.',
          'Si la restriction de sommeil ou les expériences augmentent le mal-être, pause et demande une évaluation.',
        ],
      },
    ],
    productMoment: {
      title: 'Comme ça apparaît dans anto',
      body: 'Tu peux décrire le schéma tel quel et recevoir un pas concret — sortir du lit, rituel sur papier ou baisser l’activation — sans prétendre résoudre tout le sommeil en une nuit.',
      afterHeading: 'Quand demander une évaluation',
      chat: {
        ariaLabel:
          'Exemple de conversation dans anto sur le cycle qui maintient l’insomnie',
        messages: [
          {
            role: 'user',
            text: 'Ça fait des semaines. Je me couche tôt « au cas où », je regarde l’horloge et à 3 h je suis déjà vaincu.',
          },
          {
            role: 'anto',
            text: 'Ça sonne comme un cycle de maintien : plus de temps au lit et des vérifications. Cette nuit, on peut essayer de sortir à lumière douce s’il n’y a pas de sommeil en une vingtaine de minutes ?',
          },
          {
            role: 'user',
            text: 'Oui. Peur de ne pas dormir demain, mais le téléphone empire seulement.',
          },
          {
            role: 'anto',
            text: 'Garons le téléphone. S’il n’y a pas de sommeil, sors un moment calme — et garde l’heure du lever. Ensuite on compare ce qui s’est passé avec ce que tu craignais.',
          },
        ],
      },
      suggestionsLabel: 'Exemples dans l’app',
      suggestions: ['Contrôle des stimuli', 'Rituel si l’esprit ne s’arrête pas'],
    },
    furtherReading: {
      title: 'Aller plus loin',
      support:
        'Pour un rituel court cette nuit, de l’anxiété en parallèle ou du matériel public de référence :',
      links: [
        {
          label: 'Quand tu n’arrives pas à dormir (guide bref)',
          description:
            'Habitudes de repos, rituel si l’esprit ne s’arrête pas et quand demander de l’aide.',
          href: '/recursos/higiene-sueno-salud-mental',
        },
        {
          label: 'Anxiété et préoccupation',
          description:
            'Quand le maintien nocturne arrive avec hyperactivation et évitement diurne.',
          href: '/recursos/ansiedad-y-preocupacion',
        },
        {
          label: 'MedlinePlus — Insomnie (espagnol)',
          description:
            'Matériel public des NIH (États-Unis) sur causes, symptômes et quand chercher des soins.',
          href: 'https://medlineplus.gov/spanish/insomnia.html',
          external: true,
        },
      ],
    },
    references: {
      title: 'Références (APA)',
      support:
        'Sources qui soutiennent maintien, hygiène et efficacité de la TCC-I. Elles ne remplacent pas une évaluation clinique individuelle.',
      items: [
        {
          apa: 'Spielman, A. J., Caruso, L. S., & Glovinsky, P. B. (1987). A behavioral perspective on insomnia treatment. Psychiatric Clinics of North America, 10(4), 541–553.',
          href: 'https://pubmed.ncbi.nlm.nih.gov/3332317/',
          note: 'Modèle 3P (prédisposition, précipitant, perpétuation) du maintien de l’insomnie.',
        },
        {
          apa: 'Irish, L. A., Kline, C. E., Gunn, H. E., Buysse, D. J., & Hall, M. H. (2015). The role of sleep hygiene in promoting public health: A review of empirical evidence. Sleep Medicine Reviews, 22, 23–36. https://doi.org/10.1016/j.smrv.2014.10.001',
          href: 'https://doi.org/10.1016/j.smrv.2014.10.001',
          note: 'Limites et utilité de l’hygiène du sommeil en population générale face au suivi clinique.',
        },
        {
          apa: 'Trauer, J. M., Qian, M. Y., Doyle, J. S., Rajaratnam, S. M. W., & Cunnington, D. (2015). Cognitive behavioral therapy for chronic insomnia: A systematic review and meta-analysis. Annals of Internal Medicine, 163(3), 191–204. https://doi.org/10.7326/M14-2841',
          href: 'https://doi.org/10.7326/M14-2841',
          note: 'Méta-analyse : la TCC-I améliore latence, réveils et efficacité du sommeil dans l’insomnie chronique.',
        },
        {
          apa: 'Baglioni, C., Battagliese, G., Feige, B., Spiegelhalder, K., Nissen, C., Voderholzer, U., Lombardo, C., & Riemann, D. (2011). Insomnia as a predictor of depression: A meta-analytic evaluation of longitudinal epidemiological studies. Journal of Affective Disorders, 135(1–3), 10–19. https://doi.org/10.1016/j.jad.2011.01.011',
          href: 'https://doi.org/10.1016/j.jad.2011.01.011',
          note: 'L’insomnie prédit un risque plus élevé de dépression : le lien sommeil–humeur n’est pas seulement subjectif.',
        },
      ],
    },
    relatedSlugs: [SLUGS.depression, SLUGS.grounding],
    disclaimer:
      'Psychoéducation. N’établit pas de diagnostic et ne remplace pas une évaluation médicale, une polysomnographie ni une TCC-I avec un professionnel. Matériel éducatif. Face à un risque suicidaire ou à de la violence, cherche de l’aide d’urgence locale immédiatement (findahelpline.com).',
    ctaBridge:
      'Si tu veux de la compagnie pour regarder le cycle de cette nuit — sans pression de tout résoudre — tu peux continuer sur le téléphone.',
    cta: { label: 'Soutien dans anto →', path: '/bienvenida' },
    howTo: {
      name: 'Contrôle des stimuli (nuit)',
      description:
        'Protocole bref pour réassocier le lit au sommeil : sortir s’il n’y a pas d’endormissement, lumière douce et heure de lever stable.',
      totalTime: 'PT30M',
      steps: [
        'Couche-toi quand tu as sommeil, pas seulement par horaire.',
        'Réserve le lit pour dormir (et le sexe) ; sans écrans ni travail.',
        'S’il n’y a pas de sommeil en une vingtaine de minutes, sors à lumière douce et reviens sans forcer.',
        'Garde la même heure de lever le lendemain.',
        'Observe trois nuits : temps au lit face au sommeil approximatif.',
      ],
    },
  },
  [SLUGS.mindfulness]: {
    slug: SLUGS.mindfulness,
    readingMinutes: 6,
    meta: {
      title: 'Mindfulness : guide bref pour commencer | anto',
      description:
        'Mindfulness pour commencer : ce que c’est, mythes fréquents et exercices de 3 à 5 minutes, sans vider l’esprit. Psychoéducation ; ne remplace pas un suivi.',
      openGraphTitle: 'Mindfulness — guide pour commencer',
      openGraphDescription:
        'Attention pleine sans mysticisme : exercices courts pour calmer le système nerveux.',
    },
    hero: {
      title: 'Mindfulness : guide bref pour commencer',
      subtitle:
        'Entraîner l’attention au présent, sans vider l’esprit ni avoir besoin d’une heure libre.',
    },
    sections: [
      {
        heading: 'Ce que c’est (et ce que ce n’est pas)',
        paragraphs: [
          'Le mindfulness, c’est prêter attention au moment présent, avec une attitude ouverte et sans juger. Ce n’est pas éliminer les pensées ni atteindre un état spécial : c’est remarquer que l’esprit est parti et revenir gentiment à l’ancre (respiration, sons, sensations).',
        ],
      },
      {
        heading: 'Exercice de 3 minutes',
        bullets: [
          'Assieds-toi confortablement. Ferme les yeux si tu veux.',
          'Sens trois respirations complètes dans l’abdomen.',
          'Quand une pensée apparaît, nomme-la (« penser ») et reviens à la respiration.',
          'Ouvre les yeux et remarque un son et une sensation corporelle.',
        ],
      },
      {
        heading: 'Bénéfices attendus',
        paragraphs: [
          'Avec une pratique régulière, beaucoup de personnes rapportent moins de réactivité émotionnelle et une meilleure capacité à faire une pause avant d’agir. Les études montrent des bénéfices modestes mais cohérents sur le stress et l’anxiété quand on le combine avec d’autres interventions.',
        ],
      },
      {
        heading: 'Dans anto',
        paragraphs: [
          'Tu trouveras des exercices de mindfulness et de détente dans le hub de techniques et dans des protocoles de bien-être. Tu peux les utiliser seuls ou avec le chat quand tu as besoin de baisser l’intensité émotionnelle.',
        ],
      },
    ],
    relatedSlugs: [SLUGS.anxiety, SLUGS.selfCompassion, SLUGS.sleep],
    disclaimer:
      'Guide de psychoéducation. Matériel éducatif. N’établit pas de diagnostic. Si le mindfulness active des souvenirs traumatiques intenses, interromps et consulte un professionnel formé au trauma. Ne remplace pas un suivi clinique.',
    cta: { label: 'Essayer anto 1 jour gratuit →', path: '/bienvenida' },
  },
};

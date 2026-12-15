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

/** Guías FR medianas (lote A restante corto/medio). */
export const guidesMidFr: Partial<Record<PsychoeducationSlug, PsychoeducationGuide>> = {
  [SLUGS.scales]: {
    slug: SLUGS.scales,
    readingMinutes: 6,
    layout: 'brief',
    meta: {
      title: 'PHQ-9 et GAD-7 : ce qu’ils mesurent | Anto',
      description:
        'PHQ-9 et GAD-7 : questionnaires brefs d’humeur et d’anxiété, et pourquoi un chiffre n’est qu’une tendance. N’établit pas de diagnostic.',
      openGraphTitle: 'Comment lire un check-in d’humeur et d’anxiété',
      openGraphDescription:
        'Dépistage d’humeur et d’anxiété : fourchettes, tendance, et pourquoi un chiffre n’est pas un diagnostic.',
      keywords:
        'PHQ-9, GAD-7, PHQ-9 GAD-7, fourchettes, dépistage dépression, dépistage anxiété, historique, psychoéducation, Anto',
    },
    hero: {
      title: 'Comment lire un check-in d’humeur et d’anxiété',
      subtitle:
        'Deux lectures des deux dernières semaines. Elles servent à voir si ça monte, baisse ou reste — pas à te coller un diagnostic.',
      scanLink: {
        label: 'Aller aux fourchettes →',
        sectionHeading: 'Fourchettes indicatives',
      },
    },
    pullQuote: 'Le score nomme une tendance. Il ne te donne pas un nom.',
    figure: {
      src: '/assets/images/editorial/anto-editorial-morning-pause.webp',
      alt: 'Personne de dos marchant vers une fenêtre à la lumière douce, téléphone à la main',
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
          'Le PHQ-9 regarde des symptômes dépressifs ; le GAD-7, l’anxiété généralisée. Les deux demandent les deux dernières semaines et servent de dépistage : une première lecture, pas un verdict.',
          'Les items validés — et les traductions revues — sont sur PHQ Screeners. Ici, on ne copie pas le questionnaire.',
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
          'S’il y a des idées de te faire du mal, un risque immédiat ou tu ne peux plus te soigner : urgences ou une ligne de crise de ton pays (findahelpline.com). anto peut offrir des ressources ; il ne remplace pas ces services.',
        ],
      },
    ],
    productMoment: {
      title: 'Où reste le chiffre dans anto',
      body: 'Ce n’est pas une technique que tu choisis. Les lectures se construisent à partir de ce que tu racontes et apparaissent dans l’historique, avec une tendance. Ça reste du dépistage.',
      afterHeading: 'Fourchettes indicatives',
      chat: {
        ariaLabel:
          'Exemple de comment anto situe une lecture d’échelle dans l’historique, pas comme technique',
        messages: [
          {
            role: 'user',
            text: 'C’est plus haut que la dernière fois. Est-ce déjà un diagnostic ?',
          },
          {
            role: 'anto',
            text: 'Non. C’est un dépistage : une lecture de deux semaines. Dans anto, ça reste dans l’historique ; ça ne te donne pas un nom.',
          },
          {
            role: 'user',
            text: 'Ça fait deux fois de suite. Le chiffre me fait peur.',
          },
          {
            role: 'anto',
            text: 'Ça a du sens que ça fasse peur. Ce qui compte, c’est si ça se maintient. Si ça se maintient, apporte-le à un professionnel.',
          },
        ],
      },
      suggestionsLabel: 'Dans l’app',
      suggestions: ['Historique des lectures', 'Rapports de tendance'],
    },
    furtherReading: {
      title: 'Aller plus loin',
      support: 'Si le chiffre pointe vers l’humeur ou l’anxiété, continue avec le guide qui convient :',
      links: [
        {
          label: 'Dépression : guide bref',
          description:
            'Quand le creux dure, ce qui aide souvent, et comment ça se distingue d’une tristesse ponctuelle.',
          href: '/recursos/depresion-guia-breve',
        },
        {
          label: 'Anxiété et inquiétude',
          description: 'La carte de l’activation, de l’évitement, et quand demander une évaluation.',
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
      'Psychoéducation. Les échelles n’établissent pas de diagnostic et ne remplacent pas une évaluation ou un traitement clinique. Face à un risque suicidaire ou à de la violence, cherche de l’aide d’urgence locale immédiatement (findahelpline.com).',
    ctaBridge:
      'Si tu veux ces lectures sur le téléphone — historique et tendance, pas un nom clinique — tu peux télécharger anto.',
    cta: { label: 'Télécharger anto →', path: '/bienvenida' },
    howTo: {
      name: 'Comment lire un score PHQ-9 ou GAD-7',
      description:
        'Pas pour interpréter un résultat de dépistage : période, fourchette publiée, tendance, et quand l’apporter à un professionnel. N’établit pas de diagnostic.',
      totalTime: 'PT5M',
      steps: [
        'Confirme la période : les échelles demandent les deux dernières semaines, pas le jour même.',
        'Place le chiffre dans la fourchette publiée (orientation, pas étiquette).',
        'S’il y a des lectures antérieures, compare : la tendance compte plus qu’un point isolé.',
        'S’il reste élevé, apporte-le à un professionnel ; ne ferme pas un diagnostic avec le chiffre seul.',
        'S’il y a un risque ou tu ne peux plus te soigner, priorise l’aide d’urgence.',
      ],
    },
  },
  [SLUGS.selfCompassion]: {
    slug: SLUGS.selfCompassion,
    readingMinutes: 6,
    meta: {
      title: 'Autocompassion : définition et exercices | Anto',
      description:
        'Autocompassion : ce que c’est, pourquoi ce n’est pas de l’indulgence, et un exercice bref. Psychoéducation ; ne remplace pas un suivi.',
      openGraphTitle: 'Guide d’autocompassion',
      openGraphDescription:
        'Apprends à te traiter avec le même soin que tu offrirais à quelqu’un que tu aimes.',
    },
    hero: {
      title: 'Autocompassion : guide bref',
      subtitle:
        'Te traiter avec une bienveillance ferme quand tu échoues, souffres ou te compares aux autres.',
    },
    sections: [
      {
        heading: 'Trois composantes',
        bullets: [
          'Bienveillance envers soi face à la souffrance',
          'Humanité partagée : le mal-être fait partie de l’expérience humaine',
          'Mindfulness : remarquer la douleur sans l’exagérer ni la réprimer',
        ],
      },
      {
        heading: 'Ce n’est pas de « l’auto-indulgence »',
        paragraphs: [
          'L’autocompassion ne signifie pas tout excuser ni éviter les responsabilités. En fait, elle facilite souvent d’apprendre de l’erreur parce que tu réduis la honte paralysante. C’est le ton intérieur avec lequel tu te parles quand ça va mal.',
        ],
      },
      {
        heading: 'Exercice bref',
        paragraphs: [
          'Quand tu remarques une autocritique dure, arrête-toi un moment. Mets la main sur la poitrine si ça aide. Dis à voix basse : « c’est un moment difficile ; je ne suis pas seul·e à ressentir ça ; de quoi ai-je besoin maintenant de petit et possible ? »',
        ],
      },
      {
        heading: 'Dans anto',
        paragraphs: [
          'Dans le hub, il y a des exercices (TCC, ABC, mindfulness) pour quand parler ne suffit pas. Ce n’est pas un traitement et ça ne remplace pas un professionnel.',
        ],
      },
    ],
    relatedSlugs: [SLUGS.mindfulness, SLUGS.tcc, SLUGS.distortions],
    disclaimer:
      'Psychoéducation générale. Matériel éducatif. Si l’autocritique est liée à un trauma ou à une idéation suicidaire, cherche une aide professionnelle spécialisée. N’établit pas de diagnostic.',
    cta: { label: 'Commencer dans anto →', path: '/bienvenida' },
  },
  [SLUGS.sleep]: {
    slug: SLUGS.sleep,
    readingMinutes: 6,
    layout: 'brief',
    meta: {
      title: 'Hygiène du sommeil : si tu n’arrives pas à dormir | Anto',
      description:
        'Quand tu n’arrives pas à dormir : rumination nocturne, habitudes de repos et un rituel court. Ne remplace pas un suivi.',
      openGraphTitle: 'Quand tu n’arrives pas à dormir — guide bref',
      openGraphDescription:
        'Le lit allumé à 3 h : lien sommeil–humeur, habitudes utiles et un rituel court quand l’esprit ne lâche pas.',
      keywords:
        'sommeil, je n’arrive pas à dormir, rumination nocturne, hygiène du sommeil, insomnia, anxiété nocturne, habitudes de repos, 3h, TCC-I, carte sommeil, psychoéducation, Anto',
    },
    hero: {
      title: 'Quand tu n’arrives pas à dormir',
      subtitle:
        'Mieux dormir ne guérit pas tout. Mais un sommeil pauvre amplifie l’anxiété, l’irritabilité et cette voix qui repasse la journée quand le corps est déjà au lit.',
      companionLink: {
        href: '/recursos/mapa-sueno-e-insomnio',
        support: 'Tu veux la carte complète ?',
        label: 'Aller au guide complet →',
      },
    },
    pullQuote:
      'À 3 h du matin, l’esprit n’invente pas de nouveaux problèmes. Il monte juste le volume.',
    figure: {
      src: '/assets/images/editorial/anto-editorial-sleepless-night.webp',
      alt: 'Personne assise de dos sur le lit la nuit, draps froissés, téléphone mis de côté sur la table de nuit — l’heure où le sommeil n’arrive pas',
      caption:
        'Le lit en désordre. Le téléphone mis de côté. Parfois le premier pas, c’est de ne pas se battre avec la nuit.',
      width: 1536,
      height: 1024,
      objectPosition: '52% 45%',
      desktopAspectRatio: '2.4 / 1',
    },
    sections: [
      {
        heading: 'Sommeil et émotions',
        paragraphs: [
          'Quand tu dors peu, le système nerveux baisse la tolérance au stress : ce qui le jour était une friction, la nuit se sent comme une menace. Beaucoup de personnes remarquent plus de rumination, d’irritabilité ou de réveils à 3 h avec des inquiétudes en boucle.',
          'Ce n’est pas un manque de volonté. Le sommeil et l’humeur se poussent mutuellement : mal dormir aggrave l’anxiété ; l’anxiété rend le sommeil difficile. Cette page est un guide bref — reconnaissance et habitudes utiles — pas un protocole clinique complet d’insomnie.',
        ],
      },
      {
        heading: 'Habitudes qui aident souvent',
        paragraphs: [
          'Pas besoin de tout changer cette nuit. Si tu n’en choisis qu’une, commence par l’heure de te lever. Les habitudes de repos (souvent appelées « hygiène du sommeil ») ne remplacent pas une évaluation si l’insomnie est déjà persistante, mais elles améliorent souvent la ligne de base.',
        ],
        bullets: [
          'Heure de lever régulière (aussi le week-end) — ancre l’horloge biologique même si la nuit a été irrégulière.',
          'Routine de 30–60 minutes sans écrans avant de dormir : lumière douce, quelque chose de calme, sans scroll.',
          'Lit pour dormir et se reposer — pas de travail, pas de réunions, pas « juste un moment » de téléphone.',
        ],
      },
      {
        heading: 'Si l’esprit ne s’arrête pas',
        paragraphs: [
          'Quand le corps est calme et la tête non, te battre avec la pensée empire souvent les choses. Essaie un rituel court sur papier (pas sur le téléphone) :',
        ],
        ordered: true,
        bullets: [
          'Écris trois inquiétudes telles qu’elles apparaissent — sans les éditer.',
          'Note une action minimale pour demain (même si c’est « regarder les mails à 10 h »).',
          'Ferme le papier. Essaie une respiration lente (p. ex. 4-7-8) ou un court audio de détente.',
          'Si l’intensité reste haute, sors du lit à lumière douce un moment ; reviens sans te forcer à « devoir déjà dormir ».',
        ],
      },
      {
        heading: 'Ce que ce n’est pas',
        paragraphs: [
          'Ces habitudes ne sont pas une thérapie cognitivo-comportementale pour l’insomnie (TCC-I), ni un diagnostic, ni une promesse de « huit heures parfaites ». Elles ne remplacent pas non plus de vérifier des causes médicales (douleur, apnée, médicaments, horaires décalés).',
          'Si tu passes des semaines sans bien dormir et que la journée s’effondre, ce guide bref ne suffit pas : une évaluation professionnelle est utile. Ici, on donne seulement un premier cadre pratique.',
        ],
      },
      {
        heading: 'Quand demander de l’aide',
        paragraphs: [
          'Parle à un professionnel si l’insomnie persiste plusieurs semaines, empire, ou si tu utilises de l’alcool ou d’autres substances pour « éteindre » la nuit. Aussi si la fatigue affecte le travail, l’humeur ou la sécurité (conduire, prendre soin de quelqu’un).',
          'S’il y a des idées de te faire du mal, un risque immédiat ou tu ne peux plus te soigner : contacte les urgences ou une ligne de crise de ton pays (findahelpline.com). anto peut offrir des ressources ; il ne remplace pas ces services.',
        ],
      },
    ],
    productMoment: {
      title: 'Comme ça apparaît dans anto',
      body: 'Quand la nuit ne lâche pas, tu peux le dire tel quel et recevoir un pas concret — rituel bref ou régulation — sans pression de « réparer tout le sommeil ».',
      afterHeading: 'Si l’esprit ne s’arrête pas',
      chat: {
        ariaLabel:
          'Exemple de conversation dans anto quand tu n’arrives pas à dormir et que l’esprit ne s’arrête pas',
        messages: [
          {
            role: 'user',
            text: 'Il est 3 h 10. Le corps est fatigué et la tête repasse toute la journée.',
          },
          {
            role: 'anto',
            text: 'Ça épuise. C’est un pic de maintenant, ou tu as plusieurs nuits comme ça ?',
          },
          {
            role: 'user',
            text: 'Plusieurs. Et regarder le téléphone empire seulement.',
          },
          {
            role: 'anto',
            text: 'Posons le téléphone. Écris trois inquiétudes sur papier et une action minimale pour demain — ensuite on respire un peu, sans se battre avec le lit.',
          },
        ],
      },
      suggestionsLabel: 'Exemples dans l’app',
      suggestions: ['Rituel si l’esprit ne s’arrête pas', 'Baisser l’activation'],
    },
    furtherReading: {
      title: 'Aller plus loin',
      support:
        'Si cette nuit ne suffit pas et tu veux la carte — présentations, cycles et quand évaluer — continue ici :',
      links: [
        {
          label: 'Sommeil et insomnia (carte complète)',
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
          note: 'Passe en revue les preuves des habitudes de repos (horaire, écrans, association lit–sommeil) en population générale.',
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
      'Psychoéducation. N’établit pas de diagnostic et ne remplace pas une évaluation médicale ou une thérapie du sommeil. L’insomnie persistante peut demander une attention professionnelle. Face à un risque suicidaire ou à de la violence, cherche de l’aide d’urgence locale immédiatement (findahelpline.com).',
    ctaBridge:
      'Si cette nuit tu as seulement besoin que quelqu’un baisse le volume avec toi — sans pression — tu peux continuer sur le téléphone.',
    cta: { label: 'Soutien dans anto →', path: '/bienvenida' },
    howTo: {
      name: 'Rituel si l’esprit ne s’arrête pas',
      description:
        'Exercice bref sur papier pour poser les inquiétudes nocturnes et baisser la bataille avec le lit.',
      totalTime: 'PT10M',
      steps: [
        'Écris trois inquiétudes telles qu’elles apparaissent.',
        'Note une action minimale pour demain.',
        'Ferme le papier et essaie une respiration lente ou un court audio de détente.',
        'Si l’activation reste haute, sors à lumière douce un moment et reviens sans te forcer.',
      ],
    },
  },
  [SLUGS.mindfulness]: {
    slug: SLUGS.mindfulness,
    readingMinutes: 6,
    meta: {
      title: 'Mindfulness : guide bref pour commencer | Anto',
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
          'Sens trois respirations complètes dans le ventre.',
          'Quand une pensée apparaît, nomme-la (« pensée ») et reviens à la respiration.',
          'Ouvre les yeux et remarque un son et une sensation corporelle.',
        ],
      },
      {
        heading: 'Bénéfices attendus',
        paragraphs: [
          'Avec une pratique régulière, beaucoup de personnes rapportent moins de réactivité émotionnelle et une meilleure capacité à faire une pause avant d’agir. Les études montrent des bénéfices modestes mais constants sur le stress et l’anxiété quand on le combine avec d’autres interventions.',
        ],
      },
      {
        heading: 'Dans anto',
        paragraphs: [
          'Tu trouveras des exercices de mindfulness et de détente dans le hub de techniques et dans des protocoles de bien-être. Tu peux les utiliser seuls ou avec le chat quand tu as besoin de baisser l’intensité émotionnelle. Ce n’est pas un traitement et ça ne remplace pas un professionnel.',
        ],
      },
    ],
    relatedSlugs: [SLUGS.anxiety, SLUGS.selfCompassion, SLUGS.sleep],
    disclaimer:
      'Guide de psychoéducation. Matériel éducatif. N’établit pas de diagnostic. Si le mindfulness active des souvenirs traumatiques intenses, interromps et consulte un professionnel formé au trauma.',
    cta: { label: 'Essayer anto 1 jour gratuit →', path: '/bienvenida' },
  },
};

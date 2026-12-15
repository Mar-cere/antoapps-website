import type { PsychoeducationGuide, PsychoeducationSlug } from './types';

const SLUGS = {
  sleep: 'higiene-sueno-salud-mental' as const,
  sleepMap: 'mapa-sueno-e-insomnio' as const,
  depression: 'depresion-guia-breve' as const,
  grounding: 'grounding-ansiedad-crisis' as const,
  anxiety: 'ansiedad-y-preocupacion' as const,
};

export const guidesSleepMapFr: Partial<Record<PsychoeducationSlug, PsychoeducationGuide>> = {
  [SLUGS.sleepMap]: {
    slug: SLUGS.sleepMap,
    readingMinutes: 12,
    layout: 'dossier',
    meta: {
      title: 'Insomnie et sommeil : le cycle qui la maintient | Anto',
      description:
        'Carte sommeil et insomnia : cycle de maintien, limites de l’hygiène, contrôle des stimuli et quand évaluer. N’établit pas de diagnostic.',
      openGraphTitle: 'Sommeil et insomnia — carte complète',
      openGraphDescription:
        'Au-delà d’une mauvaise nuit : ce qui soutient l’insomnie, jusqu’où va l’hygiène, et ce que la TCC-I inclut souvent.',
      keywords:
        'insomnie, sommeil, carte, carte sommeil, TCC-I, thérapie cognitivo-comportementale pour l’insomnie, hygiène du sommeil, contrôle des stimuli, restriction de sommeil, fenêtre de sommeil, efficacité du sommeil, cycle de maintien, rumination nocturne, anxiété nocturne, insomnia chronique, psychoéducation, Anto',
    },
    hero: {
      title: 'Sommeil et insomnia : carte complète',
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
      'L’hygiène du sommeil prépare le terrain. Le travail clinique commence quand tu regardes ce que le lit, l’horloge et l’esprit font à 3 h.',
    figure: {
      src: '/assets/images/editorial/anto-editorial-sleepless-night.webp',
      alt: 'Personne assise de dos sur le lit la nuit, draps froissés, téléphone mis de côté — le moment où la carte du sommeil devient nécessaire',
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
          'Tout le monde a de mauvaises nuits. L’insomnie, au sens clinique large, parle d’une difficulté récurrente à s’endormir, à maintenir le sommeil ou à se réveiller trop tôt — avec fatigue diurne, irritabilité ou altération fonctionnelle. Comptent la fréquence, la durée et l’impact sur la journée, pas seulement « être fatigué ».',
          'Cette page oriente quand tu reconnais déjà le pattern et tu veux le lire plus en profondeur. Elle n’établit pas de diagnostic et ce n’est pas un protocole autodirigé complet.',
        ],
      },
      {
        heading: 'Présentations fréquentes (pas un diagnostic)',
        paragraphs: [
          'En pratique, on décrit des patterns — pas des étiquettes à s’attribuer. Ils peuvent coexister ou changer avec le temps :',
        ],
        bullets: [
          'Début : tu mets longtemps à t’endormir ; le lit s’associe à « maintenant commence la bataille ».',
          'Maintien : tu te réveilles et il est dur de se rendormir ; regarder l’horloge monte souvent l’activation.',
          'Réveil précoce : le jour commence avant que le corps soit prêt ; parfois avec rumination ou humeur basse.',
          'Aigu vs. persistant : jours ou semaines après un stress, face à un pattern d’un mois ou plus avec impact diurne.',
          'Comorbide : le sommeil s’entrelace avec anxiété, dépression, douleur, horaires décalés ou stimulants — pas « seulement de l’hygiène ».',
        ],
      },
      {
        heading: 'Le cycle qui maintient l’insomnie',
        paragraphs: [
          'Un modèle classique distingue prédisposition, précipitant et perpétuation (Spielman et al., 1987) : il peut y avoir une vulnérabilité (anxiété, rythme irrégulier), un déclencheur (stress, voyage, maladie), puis des conduites qui maintiennent le problème même quand le déclencheur est passé.',
          'Ce maintien est souvent comportemental et cognitif. Le soulagement court — plus de temps au lit « au cas où », caféine pour survivre la journée, téléphone « juste une minute » — renforce la peur de ne pas dormir.',
        ],
        bullets: [
          'Lit = menace : le corps s’active en se couchant parce qu’il anticipe une autre mauvaise nuit.',
          'Horloge et vérifications : chaque regard confirme l’heure et monte l’activation.',
          'Plus d’heures allongé ≠ plus de sommeil : l’efficacité baisse.',
          'Compensations diurnes — longue sieste, caféine tardive, annuler des plans — soutiennent le cycle.',
        ],
      },
      {
        heading: 'Limites de l’hygiène du sommeil',
        paragraphs: [
          'Les habitudes de repos (horaire, caféine, écrans, environnement) s’associent à un meilleur sommeil en population générale, mais les preuves des paquets « hygiène seule » comme traitement de l’insomnie clinique sont limitées (Irish et al., 2015). Elles servent de ligne de base ; elles suffisent rarement quand le cycle de maintien est déjà installé.',
          'Utilise-les sans en faire une nouvelle exigence nocturne. Si la liste de règles devient rumination (« j’ai raté le protocole »), tu renforces le problème que tu voulais résoudre.',
        ],
        bullets: [
          'Utile : réduire la caféine tardive, lumière douce, lit qui n’est pas un bureau, heure de lever stable.',
          'Insuffisante seule : semaines d’insomnie avec altération, peur intense de ne pas dormir ou apnée suspectée.',
          'Quand le maintien est déjà comportemental, d’autres modules sont nécessaires (p. ex. contrôle des stimuli ou fenêtre de sommeil), pas seulement plus de règles.',
        ],
      },
      {
        heading: 'Composants type TCC-I',
        paragraphs: [
          'La thérapie cognitivo-comportementale pour l’insomnie (TCC-I) combine plusieurs modules ; les méta-analyses la situent comme une intervention efficace pour l’insomnie chronique chez l’adulte (Trauer et al., 2015). Ils sont décrits ici pour t’orienter — pas pour autodoser une restriction de sommeil sans accompagnement.',
        ],
        bullets: [
          'Contrôle des stimuli : lit et chambre associés au sommeil/sexe ; s’il n’y a pas de sommeil, sortir à lumière douce et revenir sans forcer.',
          'Fenêtre / restriction de sommeil : limiter le temps au lit pour monter l’efficacité — puissance élevée ; mieux avec un guide clinique s’il y a une somnolence diurne dangereuse.',
          'Travail cognitif : baisser le catastrophisme nocturne (« si je ne dors pas, demain sera un désastre ») et la fusion avec la pensée.',
          'Relaxation / régulation : baisser l’activation avant ou pendant la nuit sans se battre avec « je dois m’endormir maintenant ».',
          'Hygiène comme soutien : pas comme module unique quand le maintien est déjà comportemental.',
        ],
      },
      {
        heading: 'Exercice : contrôle des stimuli (nuit)',
        paragraphs: [
          'Une version brève pour pratiquer le module. S’il y a une somnolence extrême au volant, une apnée suspectée ou une dépression sévère, priorise une évaluation avant d’expérimenter avec le sommeil.',
        ],
        ordered: true,
        bullets: [
          'Couche-toi seulement quand tu as sommeil — pas « parce que c’est l’heure » avec le corps très activé.',
          'Lit pour dormir (et le sexe) : pas de travail, pas de scroll, pas de discussions longues.',
          'Si tu ne t’endors pas en environ 20 minutes, sors dans une autre pièce à lumière douce ; fais quelque chose de calme sans écrans brillants.',
          'Reviens au lit quand l’activation baisse un peu ; répète sans te punir.',
          'Lève-toi à la même heure tous les jours — ancre l’horloge même si la nuit a été irrégulière.',
          'Note trois nuits : temps au lit face au sommeil approximatif. Seulement observation, pas de jugement.',
        ],
      },
      {
        heading: 'Sommeil, anxiété et humeur',
        paragraphs: [
          'Le lien est bidirectionnel : l’insomnie prédit un risque plus élevé de dépression dans des études longitudinales (Baglioni et al., 2011) ; l’anxiété maintient l’hyperactivation qui rend le sommeil difficile. Traiter seulement « la pensée » ou seulement « le matelas » reste souvent court.',
          'Si la nuit est dominée par la menace anticipatoire, la carte de l’anxiété et le grounding aident au pic. Si le jour pèse l’humeur basse et l’inertie, l’activation comportementale et une évaluation de l’humeur peuvent être le pas suivant — en parallèle des habitudes de sommeil, pas à leur place.',
        ],
      },
      {
        heading: 'Quand demander une évaluation',
        paragraphs: [
          'Une évaluation professionnelle est utile si le pattern dure des semaines, empire, s’il y a une altération au travail ou de sécurité (conduire, prendre soin), usage d’alcool ou de sédatifs pour « éteindre », ou signes d’un autre trouble du sommeil (ronflement intense, pauses respiratoires, jambes sans repos).',
          'Face à une idéation suicidaire, un risque immédiat ou une incapacité à te soigner : urgences ou une ligne de crise de ton pays (findahelpline.com). anto peut offrir des ressources ; il ne remplace pas ces services ni une TCC-I avec un clinicien du sommeil.',
        ],
        bullets: [
          'Ne remplace pas une polysomnographie, un ajustement de médication ni une formulation individuelle.',
          'Si la restriction de sommeil ou les expériences augmentent le mal-être, pause et demande une évaluation.',
        ],
      },
    ],
    productMoment: {
      title: 'Comme ça apparaît dans anto',
      body: 'Tu peux décrire le pattern tel quel et recevoir un pas concret — sortir du lit, rituel sur papier ou baisser l’activation — sans prétendre résoudre tout le sommeil en une nuit.',
      afterHeading: 'Quand demander une évaluation',
      chat: {
        ariaLabel: 'Exemple de conversation dans anto sur le cycle qui maintient l’insomnie',
        messages: [
          {
            role: 'user',
            text: 'Ça fait des semaines. Je me couche tôt « au cas où », je regarde l’horloge et à 3 h je suis déjà vaincu.',
          },
          {
            role: 'anto',
            text: 'Ça ressemble à un cycle de maintien : plus de temps au lit et des vérifications. Cette nuit, on peut tester de sortir à lumière douce s’il n’y a pas de sommeil en environ 20 minutes ?',
          },
          {
            role: 'user',
            text: 'Oui. Peur de ne pas dormir demain, mais le téléphone empire seulement.',
          },
          {
            role: 'anto',
            text: 'Posons le téléphone. S’il n’y a pas de sommeil, sors un moment calme — et garde l’heure de te lever. Ensuite on compare ce qui s’est passé avec ce que tu craignais.',
          },
        ],
      },
      suggestionsLabel: 'Exemples dans l’app',
      suggestions: ['Contrôle des stimuli', 'Rituel si l’esprit ne s’arrête pas'],
    },
    furtherReading: {
      title: 'Aller plus loin',
      support: 'Pour un rituel court cette nuit, de l’anxiété en parallèle ou du matériel public de référence :',
      links: [
        {
          label: 'Quand tu n’arrives pas à dormir (guide bref)',
          description:
            'Habitudes de repos, rituel si l’esprit ne s’arrête pas, et quand demander de l’aide.',
          href: '/recursos/higiene-sueno-salud-mental',
        },
        {
          label: 'Anxiété et inquiétude',
          description:
            'Quand le maintien nocturne arrive avec hyperactivation et évitement diurne.',
          href: '/recursos/ansiedad-y-preocupacion',
        },
        {
          label: 'MedlinePlus — Insomnie (en espagnol)',
          description:
            'Matériel public des NIH (É.-U.) sur les causes, les symptômes et quand chercher des soins.',
          href: 'https://medlineplus.gov/spanish/insomnia.html',
          external: true,
        },
      ],
    },
    references: {
      title: 'Références (APA)',
      support:
        'Sources qui soutiennent le maintien, l’hygiène et l’efficacité de la TCC-I. Elles ne remplacent pas une évaluation clinique individuelle.',
      items: [
        {
          apa: 'Spielman, A. J., Caruso, L. S., & Glovinsky, P. B. (1987). A behavioral perspective on insomnia treatment. Psychiatric Clinics of North America, 10(4), 541–553.',
          href: 'https://pubmed.ncbi.nlm.nih.gov/3332317/',
          note: 'Modèle 3P (prédisposition, précipitant, perpétuation) du maintien de l’insomnie.',
        },
        {
          apa: 'Irish, L. A., Kline, C. E., Gunn, H. E., Buysse, D. J., & Hall, M. H. (2015). The role of sleep hygiene in promoting public health: A review of empirical evidence. Sleep Medicine Reviews, 22, 23–36. https://doi.org/10.1016/j.smrv.2014.10.001',
          href: 'https://doi.org/10.1016/j.smrv.2014.10.001',
          note: 'Limites et utilité de l’hygiène du sommeil en population générale face au traitement clinique.',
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
      'Psychoéducation. N’établit pas de diagnostic et ne remplace pas une évaluation médicale, une polysomnographie ni une TCC-I avec un professionnel. Face à un risque suicidaire ou à de la violence, cherche de l’aide d’urgence locale immédiatement (findahelpline.com).',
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
        'S’il n’y a pas de sommeil en environ 20 minutes, sors à lumière douce et reviens sans forcer.',
        'Garde la même heure de lever le lendemain.',
        'Observe trois nuits : temps au lit face au sommeil approximatif.',
      ],
    },
  },
};

// @ts-check
// La révélation de 18h, les titres du dimanche, la fiche d'un texte : écrans 2.7a à 2.7f, 3.3a à 3.3d, 5.4 ; la
// ligne « Finir / Revoir la révélation › » (CONTRAT.md, 2.9). Gardien : travail 2-7. Le vote, les auteurs, la ligne de
// l'avis du cercle et les dates sont des phrases du serveur (src/serveur/phrases.ts) ; les badges rares (3.2) et la
// phrase de la semaine (3.3e) viennent à l'étape 3, leurs mots sont déjà là.
// Sources : maquettes finales (D-014) ; produit.md (D-024, D-067, R5, E3) ; CONTRAT.md, partie 11.

export const REVELATION = Object.freeze({
  /** 2.7a à 2.7c : les attributions. */
  bandeau: '{nom} · {titre}',
  tonPari: 'Ton pari : {pseudo}.',
  tonPariPourquoi: 'Ton pari : {pseudo}, parce que {raison}.',
  tuAvaisPasse: 'Tu avais passé.',
  cetait: 'C’était {pseudo}.',
  /** Le jumeau (D-024). */
  jumeau: '{pseudo} avait répondu la même chose.',
  /** Sur la carte cachée, sauf si la personne et la raison sont trouvées (R5). */
  saRaison: 'Sa raison : {raison}',
  verdicts: Object.freeze({
    juste: 'Tu connais ton monde.',
    juste_et_raison: 'Tu connais ton monde, et ses raisons.',
    faux: 'Ça alors !',
  }),
  /** Le verdict d'une carte dont le membre désigné est parti après 18h (D-067) : à confirmer avec UX (contrat.ts). */
  parti: 'A_ECRIRE',
  /** Le rond fermé qu'on touche pour retourner la carte (E10) : son nom pour VoiceOver. */
  retourner: 'A_ECRIRE',
  points: '{n} point aujourd’hui · {semaine} cette semaine',
  pointsPluriel: '{n} points aujourd’hui · {semaine} cette semaine',

  /** 2.7d : le vote, et l'avis de chaque cercle (sa forme : 2-7, UX et Direction artistique, D-025). */
  etLAssemblee: 'Et l’Assemblée ?',
  /** 2.7f : la fin. */
  fin: Object.freeze({
    texte: 'Et maintenant, la question d’aujourd’hui.',
    jouer: 'Jouer',
    sources: 'Le texte et ses sources',
  }),

  /** 3.2 : badge rare (étape 3). */
  badge: Object.freeze({
    etiquette: 'Badge rare',
    decroche: '{pseudo} décroche {badge}.',
    sansFaute: 'Sept jours sans erreur, sans rien passer.',
    pasDeCote: 'A_ECRIRE',
  }),
  /** 3.3a à 3.3d : les titres de la semaine. Un seul titulaire, ou plusieurs (R6). */
  titres: Object.freeze({
    etiquette: 'Les titres de la semaine · {nom}',
    titreEtNoms: '{titre} : {noms}',
    devin: Object.freeze({ un: 'a le mieux deviné les autres cette semaine', plusieurs: 'ont le mieux deviné les autres cette semaine' }),
    mystere: Object.freeze({ un: 'le plus difficile à deviner cette semaine', plusieurs: 'les plus difficiles à deviner cette semaine' }),
    fidele: Object.freeze({ un: 'a répondu les sept jours', plusieurs: 'ont répondu les sept jours' }),
    surprise: 'La surprise de la semaine',
    surpriseTexte: 'le texte qui a le plus trompé le cercle',
    voirLeTexte: 'Voir le texte',
  }),
  /** 3.3e (étape 3). */
  phraseSemaine: 'Pour toi, cette semaine',

  /** E3 : la ligne en haut d'Aujourd'hui (CONTRAT.md, partie 11). */
  rouvrir: Object.freeze({ finir: 'Finir la révélation ›', revoir: 'Revoir la révélation ›' }),

  /** 5.4 : la fiche d'un texte. */
  fiche: Object.freeze({
    taReponse: 'Ta réponse :',
    vote: 'Vote :',
    quatreRaisons: 'Les quatre raisons',
    scrutin: 'Voir le scrutin sur le site de l’Assemblée',
    extraits: 'Sources : extraits des débats',
  }),
});

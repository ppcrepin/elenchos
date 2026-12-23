// @ts-check
// Moi : le portrait (4.1, 5.11), Mes titres (5.2), l'historique (5.3). Créée le 23 décembre 2026 pour « Moi, réduit » (rapports
// docs/etape-6/rapports/premier-jour-ux.md, partie 3, et premier-jour-direction-artistique.md, partie 2), la famille que
// textes.js prévoyait pour l'étape 3. Gardien : le travail qui construit Moi (ecrans/moi.js).
// Sources :
// - le titre de la barre et les trois lignes de la règle 18 : les mots validés (maquette 5.11, D-014 ; CONTRAT.md 2.11,
//   `Moi.ligne` ; produit.md §5) ;
// - « Les prochains textes en ajouteront d'autres. » : le mot d'UX de la variante qui ne montre que les curseurs
//   touchés (premier-jour-ux.md, partie 3), proposé, pas encore validé. La phrase sous la barre est la même dans les
//   deux variantes (premier-jour-propositions.md, désaccord 5) ;
// - le mot de l'en-tête qui mène aux Réglages est celui du titre des Réglages (`reglages.titre`), pour que le chemin
//   écrit dans « Qui, durée, droits » (« Moi › Réglages › … ») se lise mot pour mot à l'écran.
// - ce que VoiceOver lit de la barre, sans chiffre (D-026) : le mot d'UX du 23 décembre 2026
//   (docs/etape-6/rapports/premier-jour-ux-deux-mots.md, partie 1). Pleine, la barre n'est pas lue : la ligne qui suit
//   le dit (premier-jour-ux-voiceover-curseurs.md, partie 1).
// - « Moi en entier » (lot 6 du jeu entier, docs/etape-6/plan-jeu-entier-avant-sortie.md) : les mots des maquettes 4.1,
//   5.2 et 5.3 (D-014), et rien d'autre. Ce qu'elles ne disent pas vaut « A_ECRIRE », avec en commentaire ce qu'il doit
//   dire et d'où il doit venir : UX, par le lot des mots (lot M). Les noms des titres, des badges et des tempéraments, et
//   « Le Pont (Famille) », sont ceux de commun.js.

export const MOI = Object.freeze({
  portrait: Object.freeze({
    titre: 'Ton portrait se dessine',
    /** VoiceOver, sur la barre : elle ne porte aucun chiffre à l'écran, sa lecture non plus. */
    barreLue: 'Ta barre se remplit avec tes réponses.',
  }),
  /** La ligne sous la barre, ou au-dessus des curseurs quand la barre est partie (règle 18 ; `Moi.ligne`). */
  lignes: Object.freeze({
    pasEncoreForme: 'Chaque réponse le précise. Il faut environ trois mois pour les premiers curseurs nets.',
    barrePleine: 'Ta barre est pleine. Ton portrait, lui, continue.',
    sePrecisent: 'Tes curseurs se précisent à chaque réponse, chacun à son rythme.',
  }),
  /** Sous les curseurs, dans la variante « touchés », tant que Moi ne montre que les curseurs de l'entrée (Game design,
   *  curseurs-dessin-game-design.md, partie 3 ; la règle est dans ecrans/moi.js). */
  dAutres: 'Les prochains textes en ajouteront d’autres.',

  /** Les trois sous-onglets sous l'en-tête (maquettes 4.1, 5.2, 5.3, 5.11). */
  sousOnglets: Object.freeze({ portrait: 'Portrait', titres: 'Titres', historique: 'Historique' }),

  /** Tes tempéraments, en tête du portrait (4.1 ; R9, règle 13), dans une boîte. */
  temperaments: Object.freeze({
    /** Un seul : « Ton tempérament : Le Pont (Famille). » (maquette 4.1, avec le nom du cercle de R9), puis sa ligne. */
    un: 'Ton tempérament : {temperament}.',
    // Plusieurs : la maquette 4.1 n'en montre qu'un. À écrire par UX (lot M) : le pluriel de la ligne de 4.1, suivi de
    // la liste, « L’Original (Amis) · Le Mesuré » ; par exemple « Tes tempéraments : {temperaments}. ».
    plusieurs: 'A_ECRIRE',
    /** La ligne qui dit ce qu'il veut dire, après le nom, quand il n'y en a qu'un (maquette 4.1). */
    descriptions: Object.freeze({
      pont: 'Souvent au centre quand le cercle est divisé.',
      // À écrire par UX (lot M), sur le modèle de la ligne du Pont de 4.1 : L'Original (règle 13 : souvent du côté
      // d'au plus un tiers du cercle), Le Mesuré (Neutre sur au moins un tiers de ses réponses), Le Tranché (« Très … »
      // sur au moins la moitié).
      original: 'A_ECRIRE',
      mesure: 'A_ECRIRE',
      tranche: 'A_ECRIRE',
    }),
  }),
  /** Avant les curseurs encore flous, quand il y en a de nets au-dessus (maquette 4.1). */
  encoreFlous: 'Encore flous',

  /** 5.2, Mes titres. */
  titres: Object.freeze({
    /** « Tempérament : Le Pont (Famille) » (maquette 5.2). */
    temperament: 'Tempérament :',
    // Plusieurs tempéraments : la maquette 5.2 n'en montre qu'un. À écrire par UX (lot M) : le pluriel de « Tempérament : ».
    temperaments: 'A_ECRIRE',
    /** Une semaine, dans un cercle : « Le Devin, Le Fidèle · Famille » (maquette 5.2). */
    dansLeCercle: '{titres} · {cercle}',
    // Aucun titre encore (le cas de tous, les premières semaines) : la maquette 5.2 n'a pas cet état. À écrire par UX
    // (lot M) : une ligne qui dit que les titres de la semaine se montreront ici, sans total ni comparaison (R7).
    aucun: 'A_ECRIRE',
  }),

  /** 5.3, l'historique. */
  historique: Object.freeze({
    /** « Jeudi 3 avril · Caméras intelligentes dans les gares » (maquette 5.3). */
    texte: '{quand} · {titre}',
    /** « Favorable · révélé vendredi à 18h » (maquette 5.3) ; « Favorable » seul avant la révélation. */
    reponse: '{position} · {revelation}',
    // Sous la phrase du jour d'un texte sorti des portraits (règle 20 ; `LigneHistorique.corrige`). Le mot d'UX de la
    // phase 0 existe : « Texte corrigé après ta réponse. » (CONTRAT.md, partie 11, « Texte corrigé » ; annexe d'UX de
    // docs/etape-6/contenu-test.md, e) ; il n'est ni dans les maquettes ni encore dans textes/ : à poser par le lot M.
    corrige: 'A_ECRIRE',
    // Aucune réponse (un compte sans défi d'entrée, comme celui du porteur à l'étape 1, D-068) : la maquette 5.3 n'a
    // pas cet état. À écrire par UX (lot M).
    aucune: 'A_ECRIRE',
  }),

  // Tourner la page d'une liste qui ne tient pas dans l'écran (D-112, point 2 : « Une liste longue (l'historique, les
  // titres passés) se montre par pages ») : l'historique, Mes titres, et les curseurs du portrait sur un petit écran.
  // Aucune maquette n'a ces gestes. À écrire par UX (lot M) : vers la page d'avant (les plus récents) et vers la page
  // d'après (les plus anciens, ou la suite des curseurs). Deux mots pour les trois listes ; UX peut en vouloir un par
  // liste.
  pages: Object.freeze({
    precedente: 'A_ECRIRE',
    suivante: 'A_ECRIRE',
  }),
});

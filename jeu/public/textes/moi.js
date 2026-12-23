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
//   5.2 et 5.3 (D-014), puis ceux d'UX (lot M), docs/etape-6/mots-jeu-entier.md, parties 1, 3, 4 et 16, qui
//   remplacent les mots que le lot laissait à écrire. Chaque clé dit en commentaire son nom dans ce fichier des mots,
//   quand il diffère (« Comment lire » permet de ranger autrement ; les mots ne changent pas). Les noms des titres, des
//   badges et des tempéraments, et « Le Pont (Famille) », sont ceux de commun.js.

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

  /** Les trois sous-onglets sous l'en-tête (maquettes 4.1, 5.2, 5.3, 5.11). Mots : `MOI.onglets`. */
  sousOnglets: Object.freeze({ portrait: 'Portrait', titres: 'Titres', historique: 'Historique' }),

  /** Tes tempéraments, en tête du portrait (4.1 ; R9, règle 13), dans une boîte. Mots : `MOI.temperament`. Le même
   *  tempérament dans deux cercles s'écrit une fois : « Le Pont (Famille, Amis) » (mots-jeu-entier.md, partie 1). */
  temperaments: Object.freeze({
    /** Un seul, en gras : « Ton tempérament : Le Pont (Famille). » (maquette 4.1, avec le nom du cercle de R9), puis
     *  sa ligne. Mots : `MOI.temperament.un`. */
    un: 'Ton tempérament : {temperament}.',
    /** Plusieurs, en gras jusqu'aux deux-points : « Tes tempéraments : Le Pont (Famille) · Le Mesuré. », sans leurs
     *  lignes, que Titres donne (mots-jeu-entier.md, parties 1 et 16). Mots : `MOI.temperament.plusieurs`, écrit avec
     *  `{liste}` ; la variable prend ici le nom que le code remplit. */
    plusieurs: 'Tes tempéraments : {temperaments}.',
    /** La ligne qui dit ce qu'il veut dire : après le nom dans Portrait quand il n'y en a qu'un (maquette 4.1), et
     *  dans Titres quand il y en a plusieurs. Mots : `MOI.temperament.lignes`. */
    descriptions: Object.freeze({
      /** La maquette 4.1 disait « Souvent au centre quand le cercle est divisé. » ; les mots de la règle 13 de
       *  produit.md la remplacent (mots-jeu-entier.md, partie 1 : « validé, modifié », par délégation). */
      pont: 'Souvent neutre quand le cercle se partage.',
      original: 'Souvent à contre-courant du cercle.',
      mesure: 'Souvent neutre.',
      tranche: 'Souvent très favorable ou très défavorable.',
    }),
  }),
  /** Avant les curseurs encore flous, quand il y en a de nets au-dessus (maquette 4.1). Mots : `MOI.portrait.encoreFlous`. */
  encoreFlous: 'Encore flous',

  /** 5.2, Mes titres. */
  titres: Object.freeze({
    /** « Tempérament : Le Pont (Famille) » (maquette 5.2), en gras jusqu'aux deux-points, sans sa ligne. */
    temperament: 'Tempérament :',
    /** Plusieurs tempéraments : le mot en gras, puis chacun sur sa ligne avec sa ligne de sens (mots-jeu-entier.md,
     *  partie 3). */
    temperaments: 'Tempéraments :',
    /** Un tempérament et sa ligne, quand il y en a plusieurs : « Le Mesuré : souvent neutre. » ; la ligne est celle de
     *  `temperaments.descriptions`, avec une minuscule (mots-jeu-entier.md, partie 3). */
    temperamentEtLigne: '{temperament} : {ligne}',
    /** Une semaine, dans un cercle : « Le Devin, Le Fidèle · Famille » (maquette 5.2). Mots : `MOI.titres.ligne`. */
    dansLeCercle: '{titres} · {cercle}',
    /** Aucun titre encore (le cas de tous, les premières semaines), sans total ni comparaison (R7) : mots-jeu-entier.md,
     *  parties 3 et 16 (la partie 16 l'emporte sur la variante « Ils sont annoncés… »). */
    aucun: 'Pas encore de titre. Les titres sont annoncés le dimanche à 18h.',
  }),

  /** 5.3, l'historique. */
  historique: Object.freeze({
    /** « Jeudi 3 avril · Caméras intelligentes dans les gares » (maquette 5.3). Mots : `MOI.historique.ligne`. */
    texte: '{quand} · {titre}',
    /** « Favorable · révélé vendredi à 18h » (maquette 5.3) ; « Favorable » seul avant la révélation. Mots :
     *  `MOI.historique.reponseRevelee` ; la réponse seule (`MOI.historique.reponse`) n'a pas besoin de gabarit. */
    reponse: '{position} · {revelation}',
    /** En petit, sous la réponse d'un texte sorti des portraits (règle 20 ; `LigneHistorique.corrige`) : le mot d'UX de
     *  la phase 0 (CONTRAT.md, partie 11), repris par mots-jeu-entier.md, partie 4. La phrase du jour n'est pas dans la
     *  liste (même partie). */
    corrige: 'Texte corrigé après ta réponse.',
    /** Aucune réponse : seulement un compte ouvert sans défi d'entrée (D-068 ; règle 15) ; il ne se voit que si la
     *  liste est vide (mots-jeu-entier.md, parties 4 et 16). */
    aucune: 'Pas encore de réponse.',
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

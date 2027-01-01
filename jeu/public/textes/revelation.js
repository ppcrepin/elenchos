// @ts-check
// La révélation de 18h, les badges rares, les titres du dimanche, la phrase de la semaine, la fiche d'un texte : écrans
// 2.7a à 2.7f, 3.2, 3.3a à 3.3e, 5.4 ; la ligne « Finir / Revoir la révélation › » (CONTRAT.md, 2.9). Gardien : travail
// 2-7 ; les badges et la phrase : lot 3 du jeu entier. Le vote, les auteurs, la ligne de l'avis du cercle, les dates et
// la phrase de la semaine elle-même sont des phrases du serveur (src/serveur/phrases.ts, src/regles/phrases.ts).
// Sources : maquettes finales (D-014) ; produit.md (D-024, D-067, R5, E3) ; CONTRAT.md, partie 11 ;
// docs/etape-6/mots-etape2.md, partie 15 (l'avis du cercle : proposé par UX, pas encore relu).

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
  // Une carte dont le membre désigné est parti après 18h (D-067) n'a pas de mot à elle : son verdict, puis « C'était
  // {pseudo}. », sans pari (D-067 ; regles.md, règle 4). Le mot `parti` de 2-0 n'a donc plus lieu d'être.
  /** Le rond fermé qu'on touche pour retourner la carte (E10) : son nom pour VoiceOver (UX, 21 décembre 2026). */
  retourner: 'Retourner la carte',
  points: '{n} point aujourd’hui · {semaine} cette semaine',
  pointsPluriel: '{n} points aujourd’hui · {semaine} cette semaine',

  /** 2.7d : le vote, et l'avis de chaque cercle (sa forme : mots-etape2.md, partie 15 ; D-025). */
  etLAssemblee: 'Et en vrai ?',
  /** Avec plusieurs cercles, un écran par cercle, sous le vote : « Famille · cercle 1 sur 2 » (UX, 23 décembre 2026,
   *  docs/etape-6/rapports/mots-dimanche-soir-ux.md, point 4 ; D-112). Espaces insécables dans « cercle 1 sur 2 », pour
   *  qu'il ne soit jamais coupé en fin de ligne. Le vote seulement : Deviner garde « Famille · 1 sur 2 »
   *  (deviner.js, `cercleRang`). Le joueur connaît le nombre de ses cercles : ce repère n'est pas un total interdit
   *  (CONTRAT.md, 2.10). */
  avisDuCercle: '{nom} · cercle\u00a0{n}\u00a0sur\u00a0{total}',
  avis: Object.freeze({
    /** Au-dessus du trait de la barre, centré : le trait marque le milieu des proches, pas celui de l'échelle (D-130
     *  point 1 ; UX, docs/etape-6/rapports/avis-cercle-cinq-nuances-legende-ux.md, point 3). */
    leMilieuDuCercle: 'le milieu du cercle',
    /** Ce que VoiceOver lit de la barre : le milieu, puis l'ordre des parts, sans nombre, puis les réponses absentes
     *  (mots-etape2.md, partie 15 ; la lettre d'UX, avis-cercle-cinq-nuances-maquettes-ux.md, partie 2, et
     *  avis-cercle-cinq-nuances-legende-ux.md, point 4 ; D-130 point 5). `milieu` : le mot écrit sous le trait, jamais
     *  « entre » (D-134 ; UX et Game design, voiceover-barre-d134-ux.md, partie 2). */
    lu: Object.freeze({
      auMilieu: 'Au milieu du cercle : {milieu}.',
      /** Une seule réponse dans le cercle : « Aucune réponse : … » n'est pas dite, la phrase la contient déjà. */
      toutes: 'Toutes les réponses : {position}.',
      /** Plusieurs réponses, toutes à parts égales : dans l'ordre de la barre, sans « à égalité ». */
      partsEgales: 'À parts égales : {positions}.',
      plusSouvent: 'Le plus souvent : {groupes}.',
      puis: 'puis {positions}',
      egalite: '{positions}, à égalité',
      aucune: 'Aucune réponse : {positions}.',
      et: '{premieres} et {derniere}',
    }),
  }),
  /** 2.7f : la fin. */
  fin: Object.freeze({
    texte: 'Et maintenant, la question d’aujourd’hui.',
    jouer: 'Jouer',
    /** Une révélation qu'aucun texte ne suit (`Revelation.sansTexte`, D-198 point 5) : à la place de `texte`, vraie
     *  jusqu'au 18h suivant ; le bouton devient « Continuer » (`COMMUN.boutons.continuer`). */
    sansTexte: 'Pas de nouveau texte après cette révélation.',
    /** La fin seule, sans révélation (`rien_a_reveler` avec `sansTexte`) : aucune révélation n'a été montrée, donc pas
     *  « après cette révélation » ; avec « Continuer » (soir-sans-texte-phrase-du-refus-ux.md, partie 3). */
    rienSansTexte: 'Pas de nouveau texte pour l’instant.',
    sources: 'Le texte et ses sources',
  }),

  /** 3.2 : badge rare. */
  badge: Object.freeze({
    etiquette: 'Badge rare',
    /** L'étiquette de l'écran, avec le nom du cercle, comme « Les titres de la semaine · {nom} » (3.3a) : à plusieurs
     *  cercles, elle dit lequel (composé de mots validés, comme `titres.surpriseDuCercle` ; à confirmer par UX). */
    etiquetteDuCercle: 'Badge rare · {nom}',
    decroche: '{pseudo} décroche {badge}.',
    /** Plusieurs titulaires le même soir (règle 14) : « Inès et Paul décrochent Le Sans-Faute. » (UX,
     *  docs/etape-6/mots-jeu-entier.md, 9.2 : nouveau, à relire). */
    decrochentPlusieurs: '{noms} décrochent {badge}.',
    /** Sous les deux phrases, au singulier comme au pluriel (UX, 23 décembre 2026, mots-dimanche-soir-ux.md, point 1). */
    sansFaute: 'Une semaine sans erreur, sans rien passer.',
    // Sous « {pseudo} décroche Le Pas de Côté. » (règle 14 ; UX, 21 décembre 2026).
    pasDeCote: 'Une réponse nettement contre son penchant habituel.',
    /** Sous « {noms} décrochent Le Pas de Côté. » (UX, 23 décembre 2026, mots-dimanche-soir-ux.md, point 3 : chacun a
     *  le sien, on ne lit plus un penchant commun). */
    pasDeCotePlusieurs: 'Des réponses nettement contre leurs penchants habituels.',
  }),
  /** 3.3a à 3.3d : les titres de la semaine. Un seul titulaire, ou plusieurs (R6). */
  titres: Object.freeze({
    etiquette: 'Les titres de la semaine · {nom}',
    titreEtNoms: '{titre} : {noms}',
    devin: Object.freeze({ un: 'a le mieux deviné les autres cette semaine', plusieurs: 'ont le mieux deviné les autres cette semaine' }),
    mystere: Object.freeze({ un: 'le plus difficile à deviner cette semaine', plusieurs: 'les plus difficiles à deviner cette semaine' }),
    // Le Fidèle : chaque texte que la semaine a eu (règle 12 ; UX, 23 décembre 2026, mots-dimanche-soir-ux.md, point 2).
    fidele: Object.freeze({ un: 'a répondu à chaque texte cette semaine', plusieurs: 'ont répondu à chaque texte cette semaine' }),
    surprise: 'La surprise de la semaine',
    /** Avec le nom du cercle, comme l'étiquette des titres (3.3a) : à plusieurs cercles, « le cercle » serait ambigu
     *  (composé de mots validés ; à confirmer par UX). */
    surpriseDuCercle: 'La surprise de la semaine · {nom}',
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

// @ts-check
// Répondre et l'attente de 18h : écrans 1.12, 1.13, 2.3, 2.4, 2.5, 5.10, 5.12 ; le bloc N10 du message de 18h ; le
// refus `texte_ferme` ; la réponse en retard (CONTRAT.md, 2.8 et 2.13). Gardien : travail 2-6.
// Sources : maquettes finales (D-014) ; produit.md ; annexe d'UX de contenu-test.md (N10) ; CONTRAT.md, partie 11 ;
// docs/etape-6/mots-etape2.md (UX, 20 décembre 2026, proposé : parties 12 et 14) ; les mots de l'étape 1 (le bloc N10
// de l'exception de D-068) ; l'écran d'attente revu par UX et la Direction artistique le 23 décembre 2026
// (docs/etape-6/rapports/aujourdhui-revu-ux-da.md, partie 1.4 ; construit le 24 décembre, lot A).

export const REPONDRE = Object.freeze({
  tonAvis: 'Ton avis ?',
  /** Répondre en trois écrans, le texte, l'avis, la raison (D-114, point 1 ; les mots de la seconde maquette,
   *  aujourdhui-revu-ux-da-2.md, partie 1.5) : sous le texte, le bouton ; sur l'avis, le retour au texte ; sur la
   *  raison, l'avis en rappel et « Changer » (avant : « ← Changer ma position » et « {titre} · Ton avis : {position} »). */
  donnerAvis: 'Donner mon avis',
  relireTexte: 'Relire le texte',
  rappelAvisCourt: 'Ton avis : {position}',
  changer: 'Changer',
  quaPese: 'Qu’est-ce qui a le plus pesé ?',
  definitive: 'Ta réponse sera définitive.',

  /** La phrase au-dessus du texte (1.12, 5.12 ; `EtapeRepondre.rienADeviner` ; produit.md §5). Sur 5.12
   *  (`aujourd_hui`), elle revient le 23 décembre 2026 : la frise du jour n'a plus de mots pour dire « rien
   *  aujourd'hui » (docs/etape-6/rapports/premier-jour-ux.md, partie 2 ; la proposition de mots-etape2.md, partie 14,
   *  est défaite). Sans cadre depuis le 24 décembre (aujourdhui-revu-ux-da.md, partie 1.1). Un cercle de moins de trois
   *  membres (`pour_l_instant_moins_de_trois`) dit « Il faut trois joueurs pour deviner. » (`CERCLES.cercle.incomplet`)
   *  depuis le 24 décembre : la phrase « … dès que vous serez trois… » est partie (mots-jeu-entier.md, partie 7). */
  rien: Object.freeze({
    pour_l_instant: 'Rien à deviner pour l’instant. Réponds : à 18h, ton cercle pourra te deviner.',
    aujourd_hui: 'Rien à deviner aujourd’hui.',
    /** Le jour de jeu qui suit un jour sans texte, pour qui était déjà membre d'un cercle lancé
     *  (`EtapeRepondre.hierSansTexte`, avec `pour_l_instant`) : elle remplace la phrase du premier jour, un seul bandeau.
     *  Le nouveau venu garde celle du premier jour, le cercle qui dort « Rien à deviner aujourd'hui. », le cercle de
     *  moins de trois « Il faut trois joueurs pour deviner. » (D-198 point 5 ; soir-sans-texte-ux-final.md, partie 1).
     *  Repli d'UX si le test avec de vraies personnes échoue : « Rien à deviner : il n’y avait pas de texte. » */
    hier_sans_texte: 'Rien à deviner : pas de texte hier.',
  }),

  /** 2.5, 1.13, 5.10 : en attendant 18h (aujourdhui-revu-ux-da.md, partie 1.4). */
  attente: Object.freeze({
    /** Le cadre de la réponse prise en retard (`enRetard`) ; l'attente n'a plus ce cadre ni cette étiquette. */
    phraseDuJour: 'Ta phrase du jour',
    // Sous la phrase du jour, il ouvre Moi (maquette 2.5 ; revenu le 23 décembre 2026, premier-jour-ux.md, partie 2).
    voirPortrait: 'Voir mon portrait ›',
    inviter: 'Inviter un proche',
    /** 1.13, sous « Il faut trois joueurs pour deviner. » : ce qu'apporte l'invitation tout de suite. Vrai par la règle
     *  15 : tout invité devine d'abord les trois réponses d'entrée de qui l'invite (premier-jour-ux.md, partie 2). */
    inviterRaison: 'Invite un proche : il essaiera de deviner tes 3 premières réponses.',
    /** La question en tête de la carte du soir : ce que 18h apporte, sans rien dévoiler. Les mots du message de 18h
     *  (`MESSAGES_18H`, formes « cartes » et « vote ») et de la révélation (« Et en vrai ? »). Choisie par le serveur
     *  (`EtapeEnAttendant.ceSoir`, E1) : `cartes`, puis `vote` ; pas de question pour les titres seuls, ni les soirs
     *  « Nouveau texte ». */
    accroche: Object.freeze({
      cartes: 'Qui avait dit quoi ?',
      vote: 'Adopté ou rejeté ?',
    }),
    /** Le compte à rebours dit l'heure du rendez-vous et ce qu'il reste (« Nouveau texte » les soirs sans révélation, E1). */
    revelationA: 'Révélation à 18h, dans {h} h {mm}',
    nouveauTexteA: 'Nouveau texte à 18h, dans {h} h {mm}',
    /** Le soir sans texte (D-198 points 4 et 5 ; soir-sans-texte-ux-final.md, partie 1 ; dessin :
     *  soir-sans-texte-frise-da.md, partie 4). Une ligne de la carte du soir, sous le compte à rebours, sans bouton ni
     *  cadre : `annonceVeille` pendant le jour de jeu qui finit 24 h avant le premier soir vide d'une série
     *  (`Aujourdhui.annonceSansTexte` ; `{Jour}` : le jour en lettres, avec une majuscule) ; `pasDeNouveauTexte` pendant
     *  le jour de jeu dont le 18h n'a pas de texte (`Repere.soirSansTexte`), sous « Révélation à 18h, dans … », ou seule,
     *  en grand, à la place de « Nouveau texte à 18h, dans … », qui serait faux. Jamais les deux ensemble. L'espace
     *  entre « à » et « 18h » est insécable, comme dans `rienARepondre.aDixHuit` : « 18h. » seul sur une ligne se lirait
     *  comme un titre (soir-sans-texte-trois-reponses-da.md, partie 3). */
    annonceVeille: '{Jour} à\u00a018h, pas de nouveau texte.',
    pasDeNouveauTexte: 'Pas de nouveau texte à\u00a018h.',
    /** En haut de l'attente d'un jour de jeu sans texte à répondre (`Repere.rienARepondre`), sous la frise, dans le style
     *  de « Rien à deviner… » : `aDixHuit` quand le 18h qui vient a un texte et que la carte dit « Révélation à 18h,
     *  dans … » ; `pourLInstant` dans tous les autres cas. L'espace entre « à » et « 18h » est insécable (la Direction
     *  artistique : la ligne tient à 1 px près en 320 de large, et « 18h » ne part jamais seul à la ligne). */
    rienARepondre: Object.freeze({
      aDixHuit: 'Rien à répondre : le prochain texte s’ouvre à\u00a018h.',
      pourLInstant: 'Rien à répondre pour l’instant.',
    }),
    /** Qui a déjà joué, en une phrase à côté des ronds (E10 ; jamais qui n'a pas joué). Plus de quatre noms : les trois
     *  premiers, puis « et {n} autres ». Avec plusieurs cercles, une phrase par cercle, son nom en tête ; quand aucun
     *  n'a trois membres, une seule phrase, sans nom de cercle (quatre-derniers-defilements-ux.md, cas 1 a). Deux lignes
     *  au plus : à partir de trois noms, si la phrase en prend trois, le premier nom seul, puis « et {n} autres »
     *  (derniers-defilements-ux.md, partie 1). */
    dejaJoueUn: '{noms} a déjà joué.',
    dejaJouePlusieurs: '{noms} ont déjà joué.',
    et: '{premiers} et {dernier}',
    etAutres: '{premiers} et {n} autres',
    parCercle: '{cercle} · {phrase}',
  }),

  /** Le refus après 18h10 (ou dès 18h si Répondre ne s'était pas affiché ; CONTRAT.md, partie 11). */
  texteFerme: 'Ce texte s’est fermé à 18h. Ta réponse n’a pas été prise.',
  /** La réponse acceptée en retard, une seule fois, à la place de 2.5 : puis « Continuer » vers la révélation
   *  (CONTRAT.md, 2.8 ; mots-etape2.md, partie 12, proposé). Le cadre « Ta phrase du jour » reprend `attente.phraseDuJour`. */
  enRetard: Object.freeze({
    titre: 'Réponse prise, de justesse',
    texte: 'Elle est arrivée après 18h : elle compte pour ton portrait, mais tes proches ne la devineront pas.',
  }),

  /** N10, le bloc du message de 18h : au compte à rebours, après la révélation du défi (D-005, condition 1). Depuis le
   *  24 décembre 2026, dans la carte du soir, sans titre ni cadre : le bouton dit déjà « message de 18h »
   *  (aujourdhui-revu-ux-da.md, partie 1.4). */
  message: Object.freeze({
    // Sous le bouton, et lue avec lui par VoiceOver (sa description) : elle prévient de la fenêtre d'iOS, qui suit le
    // toucher, car un refus ne se redemande pas. « Pas de relance. » d'abord : après, il se lirait « l'iPhone ne
    // redemandera pas » ; « Un message chaque soir. » est parti, le bouton et la carte disent déjà 18h. Mots d'UX
    // (docs/etape-6/rapports/accord-message-prevenir-ux.md, partie 1.2). Dans le navigateur, celle de Chrome
    // (web/textes-web.js). Elle ne nomme ni Chrome ni Android (D-094, point 2).
    explication: 'Pas de relance. Ton iPhone va te demander ton accord.',
    // La formule de l'étape 1 (l'exception de D-068, sur l'écran provisoire) est retirée avec cette exception (2-9).
    bouton: 'Recevoir le message de 18h',
    abonne: 'C’est fait. À 18h.',
    /** Après le toucher, quand la carte dit « Pas de nouveau texte à 18h. » seule : rien ne part ce soir-là pour ce
     *  joueur (D-198 point 5). Le bouton reste : il parle du message en général. */
    abonneSansRendezVous: 'C’est fait.',
    refuse: 'Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d’avis : Réglages de l’iPhone › Notifications › Elenchos.',
    /** Le refus, à la même condition que `abonneSansRendezVous` : « Ouvre Elenchos après 18h pour la révélation. » est
     *  coupée, rien ne l'attend ce soir-là ; rien n'est ajouté (soir-sans-texte-phrase-du-refus-ux.md, partie 2). */
    refuseSansRendezVous: 'Pas de message, c’est noté. Pour changer d’avis : Réglages de l’iPhone › Notifications › Elenchos.',
  }),
});

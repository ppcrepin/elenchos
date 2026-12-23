// @ts-check
// Les cercles, l'invitation, l'annonce d'arrivée et le miroir : écrans 5.1, 5.6, 4.2, 1.14, 1.15, 5.13, 1.10, 1.11
// (CONTRAT.md, 2.6 et 2.7) ; l'écran d'un proche (4.3) et les titres passés (5.5), ajoutés par le lot 5 (D-110, 23
// décembre 2026 ; CONTRAT.md, 2.10). Gardien : travail 2-4, puis le lot 5.
// Sources : maquettes finales (D-014) ; annexe d'UX de contenu-test.md (ligne de l'écran Inviter) ; produit.md. La
// révélation et le bilan du miroir (1.11) prennent les mots du défi, dans textes/entree.js (« 1.5 à 1.7 en miroir »).
// Le message envoyé à l'arrivée d'un invité est un texte du serveur (`MESSAGES_ARRIVEE`, contrat.ts), comme
// l'annonce à l'écran avec son score (`AnnonceArrivee.texte`).

export const CERCLES = Object.freeze({
  /** 5.1 : nommer le cercle. `apresQuitter` : la variante après avoir quitté tous ses cercles (`premierCercle` faux),
   *  qui ne s'affiche pas avant « Quitter » (étape 3). Mots d'UX du 21 décembre 2026. */
  nommer: Object.freeze({
    titre: 'Nomme ton cercle',
    champ: 'Nom du cercle',
    aide: 'Famille, amis… Tes invités le verront.',
    creer: 'Créer le cercle',
    apresQuitter: 'Tu n’es plus dans aucun cercle. Crée-en un pour rejouer, puis invite tes proches.',
    // Sous le champ, quand le serveur refuse le nom (`nom_invalide`) : 40 caractères au plus, sans @ / : < >, pas une
    // adresse internet (les limites de la base, migration 0001).
    nomRefuse: 'Ce nom ne convient pas : 40 caractères au plus, sans les signes @ / : < >.',
  }),

  /** 5.6 : changer de cercle. */
  mesCercles: Object.freeze({
    titre: 'Tes cercles',
    creer: '+ Créer un cercle',
    troisAuPlus: 'Trois cercles au plus.',
  }),

  /** 1.14 : inviter. */
  inviter: Object.freeze({
    titre: 'Invite un proche',
    ilFautTrois: 'Il faut être trois pour lancer le cercle.',
    /** Le message envoyé par la feuille de partage, avec le lien à la place de [lien] (maquettes 1.1 et 1.14). */
    message: 'Tu crois me connaître ? J’ai répondu à 3 vraies questions de l’Assemblée. Devine ce que j’ai dit, 2 minutes.',
    chaqueLien: 'Chaque lien ne sert qu’une fois.',
    envoyer: 'Envoyer une invitation',
    envoyerAutre: 'Envoyer une autre invitation',
    liensEnvoyes: 'Liens envoyés : {n}',
    /** Sous le bouton d'envoi (UX, phase 0, b). */
    iphoneSeulement: 'Elenchos se joue sur iPhone ou iPad : invite des proches qui en ont un.',
    /** L'écran Inviter d'un cercle de démonstration, où aucune invitation ne part (CONTRAT.md, 2.16 ; 2-10). */
    demonstration: 'Ce cercle est une démonstration : ses membres sont inventés, et aucune invitation n’en part.',
    // Le cercle est complet (dix membres, règle 1) : plus aucun lien ne part (`EcranInviter.complet`, `cercle_complet`).
    complet: 'Ce cercle est complet : dix membres, c’est le maximum.',
    // Sans feuille de partage, le message et son lien ont été copiés : à coller dans une messagerie.
    copie: 'Le message et son lien sont copiés. Colle-les dans une conversation avec ce proche.',
  }),

  /** 4.2, 1.15, 5.9, 5.13 : Le Cercle. */
  cercle: Object.freeze({
    inviter: '+ Inviter',
    lance: 'Vous êtes trois : le cercle est lancé.',
    incomplet: 'Il faut trois joueurs pour deviner.',
    surprise: 'Surprise de la semaine :',
    ouChacun: 'Où chacun se place',
    encoreFlou: 'Encore flou : {noms}',
    titresPasses: 'Titres des semaines passées →',
    boutonInviter: 'Inviter',
    /** 1.12, sur Aujourd'hui, une seule fois (`Aujourdhui.arrivee`). */
    arrivee: 'Tu as rejoint {nom}.',
    /** Le pendant pour le créateur, à la même place, une seule fois : après Inviter, il arrive sur Aujourd'hui
     *  (23 décembre 2026 ; onboarding.md, étape 6 ; mots d'UX : docs/etape-6/rapports/premier-jour-ux.md, partie 2). */
    cree: 'Ton cercle {nom} est créé.',
    /** Le lien de Le Cercle vers ses barres, qui ont leur page depuis qu'aucune page ne défile (D-112, point 2 ; lot 5) :
     *  le libellé de 4.2, « Où chacun se place », avec la flèche des liens de Le Cercle (« Titres des semaines passées
     *  → »). Mise en page à confirmer par UX. */
    versOuChacun: 'Où chacun se place →',
    /** Ce que VoiceOver lit des initiales d'une barre (les curseurs nets, à leur place ; aujourd'hui, rien ne les lit).
     *  Mots d'UX à écrire (lot M), par exemple un gabarit {nets} : « Hugo : net, vers Liberté. Inès : net, vers
     *  Sécurité. ». Les deux mots et « Encore flou : … » restent lus tels qu'ils sont écrits. */
    netsLus: 'A_ECRIRE',
  }),

  /** 4.3 : l'écran d'un proche (CONTRAT.md, 2.10 ; `Proche`). Mots de la maquette 4.3 (D-014), sauf ceux marqués. Aucune
   *  page ne défile (D-112) : le portrait et les surprises sont deux pages qu'on tourne (lot 5, à confirmer par UX). */
  proche: Object.freeze({
    /** Sous le pseudo, un titre de la semaine : « Le Devin cette semaine » (maquette 4.3). Les badges et les tempéraments
     *  s'écrivent seuls, comme sous les visages de 4.2 : la maquette ne montre qu'un titre. */
    titreDeLaSemaine: '{titre} cette semaine',
    /** La légende des deux marques : « Toi », puis le pseudo du proche (maquette 4.3, « ● Toi ◎ Hugo »). Les deux signes
     *  de la maquette sont remplacés par un bout de chaque marque : la tienne est la bande de D-106. */
    toi: 'Toi',
    /** Ce que VoiceOver lit d'une paire de curseurs (toi et lui) : la lecture des deux marques reste à écrire (Direction
     *  artistique, curseurs-dessin-direction-artistique.md, limites ; composants.js, `curseur`). Mots d'UX (lot M) : un
     *  gabarit {nom}, {toi}, {pseudo}, {lui}, par exemple « Sécurité ou Liberté : toi, net, vers Liberté ; Hugo, encore
     *  flou, entre les deux ». */
    paireLue: 'A_ECRIRE',
    /** Le titre de la page des surprises (maquette 4.3, « Ses surprises »), et le lien qui y mène depuis le portrait. */
    sesSurprises: 'Ses surprises',
    versSurprises: 'Ses surprises →',
    /** Une surprise : « Cantine gratuite en primaire : Défavorable, « Ça coûte trop cher. » » (maquette 4.3). La raison
     *  est toujours écrite (E10 ; produit.md, annexe : la ligne « Éoliennes… : Très favorable » prend sa raison) ; sans
     *  raison, « aucune des quatre raisons » (commun.aucuneDansUneLigne). */
    surprise: '{titre} : {position}, {raison}',
    /** « Tu pensais à Paul » (maquette 4.3). */
    tuPensais: 'Tu pensais à {pseudo}',
    /** La personne désignée a quitté le cercle (`tuPensais: null`) : « un ancien membre », mots d'UX à écrire (CONTRAT.md,
     *  2.10 ; lot M). Par exemple « Tu pensais à un ancien membre ». */
    tuPensaisAncien: 'A_ECRIRE',
  }),

  /** 5.5 : les titres des semaines passées (CONTRAT.md, 2.6 ; `TitresPasses`). Mots de la maquette 5.5 (D-014), sauf
   *  ceux marqués. Une semaine par ligne, de la plus récente à la plus ancienne, sans total (R7) ; la liste se montre
   *  par pages (D-112, point 2). */
  titresPasses: Object.freeze({
    titre: 'Titres des semaines passées',
    /** « Devin : Hugo », les titres d'une semaine séparés par « · » (maquette 5.5). */
    ligne: '{titre} : {noms}',
    /** Les noms courts de la maquette 5.5. Ceux des deux badges, qui y ont chacun une ligne (produit.md, annexe : « 5.2
     *  et 5.5 : une ligne pour Le Sans-Faute », puis Le Pas de Côté), ne sont dans aucune maquette : mots d'UX à écrire
     *  (lot M), par exemple « Sans-Faute » et « Pas de Côté ». */
    courts: Object.freeze({ devin: 'Devin', mystere: 'Mystère', fidele: 'Fidèle', sans_faute: 'A_ECRIRE', pas_de_cote: 'A_ECRIRE' }),
    /** Deux anciens membres ou plus sur un même titre (`anciensMembres`, D-045 point 2 ; ils ne se distinguent pas,
     *  règle 4). Un seul : « un ancien membre » (commun.ancienMembre). Mots d'UX à écrire (lot M), un gabarit {n}, par
     *  exemple « {n} anciens membres ». */
    anciens: 'A_ECRIRE',
  }),

  /** Les pages qu'on tourne, quand une liste ne tient pas dans l'écran (D-112, point 2 : les surprises d'un proche, les
   *  titres passés, les barres). « Suivant » est le mot commun (commun.boutons.suivant). Le retour à la page d'avant :
   *  mot d'UX à écrire (lot M ; l'audit du défilement peut en faire un bloc commun). */
  pages: Object.freeze({
    precedente: 'A_ECRIRE',
  }),

  /** 1.11 : le créateur devine son premier invité ; son bilan, « Retour au cercle ». */
  miroir: Object.freeze({
    bandeau: 'Les réponses de {pseudo} · Texte {n} sur 3',
    etLui: 'Et {pseudo} ? Sa réponse ?',
    voirSaReponse: 'Voir sa réponse',
    retourAuCercle: 'Retour au cercle',
  }),
});

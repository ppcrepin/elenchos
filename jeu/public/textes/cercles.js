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
    // Sur Le Cercle, la liste des cercles revenue vide, l'état n'étant plus à jour (le dernier cercle quitté, ici ou sur
    // un autre appareil) : le titre de l'écran, sous le bouton « Continuer » (`commun.boutons.continuer`), qui relit
    // l'état et mène à 5.1. Les premiers mots de `apresQuitter`, que l'écran suivant complète ; rien n'a échoué, donc
    // pas « Réessayer » (avis d'UX du 24 décembre 2026 : docs/etape-6/rapports/cercle-liste-vide-ux.md).
    plusAucunCercle: 'Tu n’es plus dans aucun cercle.',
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
    /** Le lien vers 5.5 : « › » à la place du « → » de la maquette, le seul signe du jeu pour une ligne qui mène plus
     *  loin (validé, modifié ; mots-jeu-entier.md, 5 et 9.1). */
    titresPasses: 'Titres des semaines passées ›',
    boutonInviter: 'Inviter',
    /** 1.12, sur Aujourd'hui, une seule fois (`Aujourdhui.arrivee`). */
    arrivee: 'Tu as rejoint {nom}.',
    /** Le pendant pour le créateur, à la même place, une seule fois : après Inviter, il arrive sur Aujourd'hui
     *  (23 décembre 2026 ; onboarding.md, étape 6 ; mots d'UX : docs/etape-6/rapports/premier-jour-ux.md, partie 2). */
    cree: 'Ton cercle {nom} est créé.',
    /** Le lien de Le Cercle vers ses barres. Le Cercle ne montre plus de barres sur son écran principal : les huit ont
     *  leur page (D-112, point 2 ; tranché par délégation à la revue du lot 5, mots-jeu-entier.md 15.3, qui l'emporte sur
     *  9.3). Le libellé de 4.2, avec « › » (mots-jeu-entier.md, 9.1 et 15.3). */
    versOuChacun: 'Où chacun se place ›',
    /** Ce que VoiceOver lit d'une barre : les curseurs nets, dans l'ordre de la barre, en trois groupes au plus (vers le
     *  premier pôle, entre les deux, vers le second), séparés par « ; ». « Encore flou : … », lu juste après, ne se répète
     *  pas. Exemple : « De Sécurité à Liberté : Inès, vers Sécurité ; Marie, entre les deux ; Paul et Hugo, vers
     *  Liberté. » (mots-jeu-entier.md, 15.1 et 15.2, point 1 ; nouveau, à relire). « De » s'élide devant un premier
     *  pôle qui commence par une voyelle : « D’Égalité à Mérite », « D’Indépendance à Ouverture », « D’État à Privé »
     *  (ecrans/cercles.js, `barreLue` ; typo.js, `elideDevant`). */
    netsLus: 'De {pole0} à {pole1} : {groupes}.',
    netsVers: '{noms}, vers {pole}',
    netsEntre: '{noms}, entre les deux',
  }),

  /** 4.3 : l'écran d'un proche (CONTRAT.md, 2.10 ; `Proche`). Mots de la maquette 4.3 (D-014), sauf ceux marqués. Aucune
   *  page ne défile (D-112) : le portrait, puis ses surprises sur leur page, par la ligne « Ses surprises › »
   *  (mots-jeu-entier.md, 2 et 15.3). */
  proche: Object.freeze({
    /** Sous le pseudo, un titre de la semaine : « Le Devin cette semaine », comme la maquette 4.3 le dessine ; les badges
     *  et les tempéraments s'écrivent seuls (tranché par délégation à la revue du lot 5, mots-jeu-entier.md 15.3). */
    titreDeLaSemaine: '{titre} cette semaine',
    /** La légende des deux marques : « Toi », puis le pseudo du proche (maquette 4.3, « ● Toi ◎ Hugo »). Les deux signes
     *  de la maquette sont remplacés par un bout de chaque marque : la tienne est la bande de D-106. */
    toi: 'Toi',
    /** Ce que VoiceOver lit d'une paire de curseurs ; la légende n'est pas lue. `{toi}` et `{lui}` prennent les états de
     *  commun.curseurEtats, sauf « pas encore de réponse », réservé à Moi. Exemple : « Sécurité ou Liberté : toi, net,
     *  vers Liberté ; Hugo, encore flou, entre les deux. » (mots-jeu-entier.md, 2 et 15.1 ; nouveau, à relire). */
    paireLue: '{nom} : toi, {toi} ; {pseudo}, {lui}.',
    /** Le titre de la page des surprises (maquette 4.3, « Ses surprises »), et la ligne qui y mène depuis le portrait,
     *  jamais affichée sans surprise (mots-jeu-entier.md, 2 ; nouveau, à relire). */
    sesSurprises: 'Ses surprises',
    versSurprises: 'Ses surprises ›',
    /** Une surprise : « Cantine gratuite en primaire : Défavorable, « Ça coûte trop cher. » », avec la virgule de la
     *  maquette 4.3 (tranché par délégation à la revue du lot 5, mots-jeu-entier.md 15.3). La raison est toujours écrite
     *  (E10 ; produit.md, annexe) ; sans raison, « aucune des quatre raisons » (commun.aucuneDansUneLigne). */
    surprise: '{titre} : {position}, {raison}',
    /** « Tu pensais à Paul » (maquette 4.3). La personne désignée a quitté le cercle (`tuPensais: null`) : aucune ligne
     *  à la place, comme à la révélation, qui ne montre plus le pari (D-067, précisé par délégation le 23 décembre ;
     *  game-design-questions-revues-23-decembre.md, partie 2). */
    tuPensais: 'Tu pensais à {pseudo}',
  }),

  /** 5.5 : les titres des semaines passées (CONTRAT.md, 2.6 ; `TitresPasses`). Mots de la maquette 5.5 (D-014), sauf
   *  ceux marqués. Une semaine par ligne, de la plus récente à la plus ancienne, sans total (R7) ; la liste se montre
   *  par pages (D-112, point 2 ; commun.pages). */
  titresPasses: Object.freeze({
    titre: 'Titres des semaines passées',
    /** « Devin : Hugo », les titres d'une semaine séparés par « · » (maquette 5.5). */
    ligne: '{titre} : {noms}',
    /** Les noms courts de la maquette 5.5. Ceux des deux badges, qui y ont chacun une ligne (produit.md, annexe : « 5.2
     *  et 5.5 : une ligne pour Le Sans-Faute », puis Le Pas de Côté), perdent l'article comme les trois autres
     *  (mots-jeu-entier.md, 5 et 15.1 ; nouveaux, à relire). */
    courts: Object.freeze({ devin: 'Devin', mystere: 'Mystère', fidele: 'Fidèle', sans_faute: 'Sans-Faute', pas_de_cote: 'Pas de Côté' }),
    /** Deux anciens membres ou plus sur un même titre (`anciensMembres`, D-045 point 2), sans jamais écrire leur nombre :
     *  il aiderait à deviner qui, et ressemblerait au total que 5.5 interdit (règle 4, R7 ; mots-jeu-entier.md, 15.2,
     *  point 6 ; nouveau, à relire). Un seul : « un ancien membre » (commun.ancienMembre). Jamais pour Le Pas de Côté,
     *  effacé au départ de son titulaire (D-066, point 1). */
    anciens: 'plusieurs anciens membres',
  }),

  /** 1.11 : le créateur devine son premier invité ; son bilan, « Retour au cercle ». */
  miroir: Object.freeze({
    bandeau: 'Les réponses de {pseudo} · Texte {n} sur 3',
    etLui: 'Et {pseudo} ? Sa réponse ?',
    voirSaReponse: 'Voir sa réponse',
    retourAuCercle: 'Retour au cercle',
  }),
});

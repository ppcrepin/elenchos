// @ts-check
// Les cercles, l'invitation, l'annonce d'arrivée et le miroir : écrans 5.1, 5.6, 4.2 (version de l'étape 2), 1.14,
// 1.15, 5.13, 1.10, 1.11 (CONTRAT.md, 2.6 et 2.7). Gardien : travail 2-4.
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
  }),

  /** 1.11 : le créateur devine son premier invité ; son bilan, « Retour au cercle ». */
  miroir: Object.freeze({
    bandeau: 'Les réponses de {pseudo} · Texte {n} sur 3',
    etLui: 'Et {pseudo} ? Sa réponse ?',
    voirSaReponse: 'Voir sa réponse',
    retourAuCercle: 'Retour au cercle',
  }),
});

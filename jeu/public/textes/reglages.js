// @ts-check
// Réglages, droits, effacement : écrans 5.7, N6, N14, les trois réglages nouveaux, « Le test se termine le … »
// (CONTRAT.md, 2.12). Gardien : travail 2-9.
// Sources : maquettes finales (5.7) ; annexe d'UX de contenu-test.md (N14) ; le texte de N6 est celui de Juridique
// (contenu-test.md, annexe), dont la forme est à faire par UX : il n'est pas recopié ici tant qu'elle n'est pas faite
// (« à ne pas montrer tel quel à un joueur »).

export const REGLAGES = Object.freeze({
  titre: 'Réglages',
  retourMoi: 'Moi',
  compte: 'Compte',
  pseudo: 'Pseudo',
  cercles: 'Cercles',
  messageDe18h: 'Message de 18h',
  recevoirMessage: 'Recevoir le message de 18h',
  tesDonnees: 'Tes données',
  droits: 'Qui, durée, droits',
  toutEffacer: 'Tout effacer',
  /** « Connecté avec Apple » (CONTRAT.md, 2.12 ; partie 9, point 3). */
  voie: 'A_ECRIRE',
  /** Quitter un cercle (5.7, avec « un ancien membre » : CONTRAT.md, 2.6 ; 2-14 ou étape 3). */
  quitter: 'A_ECRIRE',
  /** Les trois réglages nouveaux (plan-etape2.md, 2-9) : refuser qu'on compte ses gestes, emporter ses données,
   *  changer de pseudo. */
  refusMesures: 'A_ECRIRE',
  emporter: 'A_ECRIRE',
  changerPseudo: 'A_ECRIRE',
  /** L'écran « Le test se termine le … », une semaine avant la fin du test (CONTRAT.md, partie 9, point 11). */
  finDuTest: 'A_ECRIRE',
  /** N6, « Qui, durée, droits », mis en forme par UX après les ajouts de Juridique (CONTRAT.md, partie 9, point 4). */
  quiDureeDroits: 'A_ECRIRE',

  /** N14 : la confirmation, puis ce qui suit selon la voie et la révocation chez Apple (contenu-test.md, annexe). */
  effacer: Object.freeze({
    titre: 'Tout effacer ?',
    texte: 'Ton compte, tes réponses et tes devinettes sont effacés du jeu tout de suite. Ton visage disparaît du cercle, sans message au cercle. Tes titres du dimanche restent dans l’historique du cercle, sous « un ancien membre ». Le Pas de Côté, lui, est effacé.',
    copies: 'Les copies de secours de l’hébergeur s’effacent d’elles-mêmes en quatre semaines environ. Elles ne servent qu’en cas de panne.',
    confirmer: 'Tout effacer',
    annuler: 'Annuler',
    appleAussi: '« Tout effacer » retire aussi Elenchos de ton compte Apple, quand tu confirmes.',
    // La feuille d'Apple à la confirmation (mots à finaliser par UX, N14).
    feuilleApple: 'A_ECRIRE',
    fait: 'C’est effacé.',
    // La suite de N14 : supprimer l'application, révoqué ou non chez Apple, Google, TestFlight (mots à finaliser par UX).
    apres: 'A_ECRIRE',
  }),
});

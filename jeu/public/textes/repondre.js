// @ts-check
// Répondre et l'attente de 18h : écrans 1.12, 1.13, 2.3, 2.4, 2.5, 5.10, 5.12 ; le bloc N10 du message de 18h ; le
// refus `texte_ferme` ; la réponse en retard (CONTRAT.md, 2.8 et 2.13). Gardien : travail 2-6.
// Sources : maquettes finales (D-014) ; produit.md ; annexe d'UX de contenu-test.md (N10) ; CONTRAT.md, partie 11 ;
// les mots de l'étape 1 (le bloc N10 de l'exception de D-068).

export const REPONDRE = Object.freeze({
  tonAvis: 'Ton avis ?',
  quaPese: 'Qu’est-ce qui a le plus pesé ?',
  definitive: 'Ta réponse sera définitive.',
  changerPosition: 'Changer ma position',
  rappelAvis: '{titre} · Ton avis : {position}',

  /** Le bandeau au-dessus du texte (1.12, 5.12 ; `EtapeRepondre.rienADeviner`). */
  rien: Object.freeze({
    pour_l_instant: 'Rien à deviner pour l’instant. Réponds : à 18h, ton cercle pourra te deviner.',
    pour_l_instant_moins_de_trois: 'Rien à deviner pour l’instant. Réponds : dès que vous serez trois, ton cercle pourra te deviner.',
    aujourd_hui: 'Rien à deviner aujourd’hui.',
  }),

  /** 2.5, 1.13, 5.10 : en attendant 18h. */
  attente: Object.freeze({
    phraseDuJour: 'Ta phrase du jour',
    voirPortrait: 'Voir mon portrait',
    revelationDans: 'Révélation dans {h} h {mm}',
    nouveauTexteDans: 'Nouveau texte dans {h} h {mm}',
    dejaJoue: 'Déjà joué aujourd’hui :',
    inviter: 'Inviter un proche',
  }),

  /** Le refus après 18h10 (ou dès 18h si Répondre ne s'était pas affiché ; CONTRAT.md, partie 11). */
  texteFerme: 'Ce texte s’est fermé à 18h. Ta réponse n’a pas été prise.',
  /** La réponse acceptée en retard : sa phrase du jour, puis « Continuer » vers la révélation (CONTRAT.md, 2.8). */
  enRetard: 'A_ECRIRE',

  /** N10, le bloc du message de 18h : au compte à rebours, après la révélation du défi (D-005, condition 1). */
  message: Object.freeze({
    titre: 'Le message de 18h',
    explication: 'Chaque soir à 18h, un message : la révélation t’attend. Pas de relance. Ton iPhone va te demander ton accord.',
    // L'exception de l'étape 1 (D-068), pour le seul compte du porteur, tant que 2-6 n'a pas remis N10 à sa place.
    explicationEtape1: 'Chaque soir à 18h, un message : la question du jour t’attend. Pas de relance. Ton iPhone va te demander ton accord.',
    bouton: 'Recevoir le message de 18h',
    abonne: 'C’est fait. À 18h.',
    refuse: 'Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d’avis : Réglages de l’iPhone › Notifications › Elenchos.',
  }),
});

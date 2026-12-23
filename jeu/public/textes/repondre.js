// @ts-check
// Répondre et l'attente de 18h : écrans 1.12, 1.13, 2.3, 2.4, 2.5, 5.10, 5.12 ; le bloc N10 du message de 18h ; le
// refus `texte_ferme` ; la réponse en retard (CONTRAT.md, 2.8 et 2.13). Gardien : travail 2-6.
// Sources : maquettes finales (D-014) ; produit.md ; annexe d'UX de contenu-test.md (N10) ; CONTRAT.md, partie 11 ;
// docs/etape-6/mots-etape2.md (UX, 20 décembre 2026, proposé : parties 12 et 14) ; les mots de l'étape 1 (le bloc N10
// de l'exception de D-068).

export const REPONDRE = Object.freeze({
  tonAvis: 'Ton avis ?',
  quaPese: 'Qu’est-ce qui a le plus pesé ?',
  definitive: 'Ta réponse sera définitive.',
  changerPosition: 'Changer ma position',
  rappelAvis: '{titre} · Ton avis : {position}',

  /** Le bandeau au-dessus du texte (1.12, 5.12 ; `EtapeRepondre.rienADeviner` ; produit.md §5). Sur 5.12
   *  (`aujourd_hui`), la bannière revient le 23 décembre 2026 : la frise du jour n'a plus de mots pour dire « rien
   *  aujourd'hui » (docs/etape-6/rapports/premier-jour-ux.md, partie 2 ; la proposition de mots-etape2.md, partie 14,
   *  est défaite). */
  rien: Object.freeze({
    pour_l_instant: 'Rien à deviner pour l’instant. Réponds : à 18h, ton cercle pourra te deviner.',
    pour_l_instant_moins_de_trois: 'Rien à deviner pour l’instant. Réponds : dès que vous serez trois, ton cercle pourra te deviner.',
    aujourd_hui: 'Rien à deviner aujourd’hui.',
  }),

  /** 2.5, 1.13, 5.10 : en attendant 18h. */
  attente: Object.freeze({
    /** Le titre, sous la frise, un jour avec texte (UX, 23 décembre 2026 : premier-jour-ux.md, partie 2). */
    cestFait: 'C’est fait pour aujourd’hui.',
    phraseDuJour: 'Ta phrase du jour',
    // Sous la phrase du jour, il ouvre Moi (maquette 2.5 ; revenu le 23 décembre 2026, premier-jour-ux.md, partie 2).
    voirPortrait: 'Voir mon portrait ›',
    revelationDans: 'Révélation dans {h} h {mm}',
    nouveauTexteDans: 'Nouveau texte dans {h} h {mm}',
    dejaJoue: 'Déjà joué aujourd’hui :',
    inviter: 'Inviter un proche',
    /** 1.13, sous « Il faut trois joueurs pour deviner. » : ce qu'apporte l'invitation tout de suite. Vrai par la règle
     *  15 : tout invité devine d'abord les trois réponses d'entrée de qui l'invite (premier-jour-ux.md, partie 2). */
    inviterRaison: 'Invite un proche : il essaiera de deviner tes 3 premières réponses.',
  }),

  /** Le refus après 18h10 (ou dès 18h si Répondre ne s'était pas affiché ; CONTRAT.md, partie 11). */
  texteFerme: 'Ce texte s’est fermé à 18h. Ta réponse n’a pas été prise.',
  /** La réponse acceptée en retard, une seule fois, à la place de 2.5 : puis « Continuer » vers la révélation
   *  (CONTRAT.md, 2.8 ; mots-etape2.md, partie 12, proposé). Le cadre « Ta phrase du jour » reprend `attente`. */
  enRetard: Object.freeze({
    titre: 'Réponse prise, de justesse',
    texte: 'Elle est arrivée après 18h : elle compte pour ton portrait, mais tes proches ne la devineront pas.',
  }),

  /** N10, le bloc du message de 18h : au compte à rebours, après la révélation du défi (D-005, condition 1). */
  message: Object.freeze({
    titre: 'Le message de 18h',
    explication: 'Chaque soir à 18h, un message : la révélation t’attend. Pas de relance. Ton iPhone va te demander ton accord.',
    // La formule de l'étape 1 (l'exception de D-068, sur l'écran provisoire) est retirée avec cette exception (2-9).
    bouton: 'Recevoir le message de 18h',
    abonne: 'C’est fait. À 18h.',
    refuse: 'Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d’avis : Réglages de l’iPhone › Notifications › Elenchos.',
  }),
});

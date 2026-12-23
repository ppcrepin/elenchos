// @ts-check
// Moi : le portrait (4.1, 5.11). Créée le 23 décembre 2026 pour « Moi, réduit » (rapports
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
});

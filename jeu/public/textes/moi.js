// @ts-check
// Moi : le portrait (4.1, 5.11). Créée le 23 décembre 2026 pour « Moi, réduit » (rapports
// docs/etape-6/rapports/premier-jour-ux.md, partie 3, et premier-jour-direction-artistique.md, partie 2), la famille que
// textes.js prévoyait pour l'étape 3. Gardien : le travail qui construit Moi (ecrans/moi.js).
// Sources :
// - le titre de la barre et les trois lignes de la règle 18 : les mots validés (maquette 5.11, D-014 ; CONTRAT.md 2.11,
//   `Moi.ligne` ; produit.md §5) ;
// - « Chaque réponse le précise. », seule, et « Les prochains textes en ajouteront d'autres. » : les mots d'UX de la
//   variante qui ne montre que les curseurs touchés (premier-jour-ux.md, partie 3), proposés, pas encore validés ;
// - le mot de l'en-tête qui mène aux Réglages est celui du titre des Réglages (`reglages.titre`), pour que le chemin
//   écrit dans « Qui, durée, droits » (« Moi › Réglages › … ») se lise mot pour mot à l'écran.
// - ce que VoiceOver lit de la barre, sans chiffre (D-026), selon qu'elle est pleine ou non : les mots d'UX du
//   23 décembre 2026 (docs/etape-6/rapports/premier-jour-ux-deux-mots.md, partie 1).

export const MOI = Object.freeze({
  portrait: Object.freeze({
    titre: 'Ton portrait se dessine',
    /** VoiceOver, sur la barre : elle ne porte aucun chiffre à l'écran, sa lecture non plus. Pas encore pleine : */
    barreLue: 'Ta barre se remplit avec tes réponses.',
    /** … et pleine (elle n'est montrée pleine qu'une fois). */
    barreLuePleine: 'Ta barre, remplie d’un bout à l’autre.',
  }),
  /** La ligne sous la barre, ou au-dessus des curseurs quand la barre est partie (règle 18 ; `Moi.ligne`). */
  lignes: Object.freeze({
    pasEncoreForme: 'Chaque réponse le précise. Il faut environ trois mois pour les premiers curseurs nets.',
    /** La variante « touchés » : la seconde phrase part (premier-jour-ux.md, partie 3). */
    pasEncoreFormeCourte: 'Chaque réponse le précise.',
    barrePleine: 'Ta barre est pleine. Ton portrait, lui, continue.',
    sePrecisent: 'Tes curseurs se précisent à chaque réponse, chacun à son rythme.',
  }),
  /** Sous les curseurs, dans la variante « touchés », tant qu'une tension n'a reçu aucune réponse. */
  dAutres: 'Les prochains textes en ajouteront d’autres.',
});

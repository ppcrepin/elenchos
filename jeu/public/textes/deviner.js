// @ts-check
// Deviner : écrans 2.1, 2.2, 5.8, 5.12 ; le repère de la journée (D-038 ; la frise du 23 décembre 2026) ; le refus
// `manche_fermee` (CONTRAT.md, 2.8). Gardien : travail 2-5. L'en-tête et le repère servent aussi aux écrans de Répondre (2-6). Les mots d'une carte
// (« Très favorable · raison cachée », « aucune des quatre raisons ») sont communs (textes/commun.js).
// Sources : maquettes finales (D-014) ; produit.md (D-024, D-038, D-052) ; docs/essai/simulation.md (gestes de 2.1) ;
// CONTRAT.md, partie 11. Avant le dessin du repère, UX tranche les réserves de la Direction artistique (ronds
// numérotés, redite sur 5.12 ; plan-etape2.md, 2-5).

export const DEVINER = Object.freeze({
  /** L'en-tête : « Aujourd'hui · jeudi » (le jour est donné par le serveur). */
  entete: 'Aujourd’hui · {jour}',

  /** Le repère de la journée, redessiné en frise (23 décembre 2026 ; D-038, option A, puis la frise de la Direction
   *  artistique : docs/etape-6/rapports/premier-jour-direction-artistique.md, partie 1 ; mots d'UX :
   *  premier-jour-ux.md, partie 2). Trois stations ; sous chaque rond, le verbe seul (arbitrage du 23 décembre 2026) :
   *  « (1) », « (2) » et le tiret de l'option A deviennent graphiques. */
  repere: Object.freeze({
    deviner: 'Deviner',
    repondre: 'Répondre',
    /** La troisième station dit ce qui arrive ; l'heure est dans son rond (aujourdhui-revu-ux-da.md, partie 1.3).
     *  « Nouveau texte » les soirs où rien ne se révèle (la même règle que le compte à rebours, E1). */
    soir: 'Révélation',
    soirSansRevelation: 'Nouveau texte',
    /** Un soir sans texte (`Repere.soirSansTexte`, D-198 point 5) : partout où la frise dirait « Nouveau texte ».
     *  « Révélation » reste là où elle est vraie. Le rond de 18h n'est alors jamais allumé ; sur l'attente seulement, il
     *  passe en tirets gris et le mot en gris. Sur Répondre, il reste creux, le mot à l'encre : seul le mot change
     *  (soir-sans-texte-frise-da.md, partie 2 ; soir-sans-texte-trois-reponses-da.md, partie 1 ; composants.js, `repere`). */
    soirSansTexte: 'Pas de texte',
    heure: '18h',
    /** La ligne d'objet sous chaque verbe : la variante, montrée seulement si `FRISE_LIGNE_OBJET` vaut `true`
     *  (composants.js). Les mots de l'option A pour les deux étapes ; pour 18h, ceux de la Direction artistique, qui
     *  suivent le compte à rebours (« Révélation à 18h… », « Nouveau texte à 18h… »). */
    objet: Object.freeze({
      deviner: 'les réponses d’hier',
      repondre: 'le texte du jour',
      fait: 'fait',
      // Sans rien à deviner : « rien pour l'instant » sur 1.12, « rien aujourd'hui » sur 5.12 (mots-etape2.md, partie 14).
      rien: Object.freeze({ pour_l_instant: 'rien pour l’instant', aujourd_hui: 'rien aujourd’hui' }),
      revelation: 'la révélation',
      nouveauTexte: 'un nouveau texte',
      sansTexte: 'pas de nouveau texte',
    }),
    /** Ce que VoiceOver lit, à la place des trois stations dessinées : « Ta journée. Deviner : fait. Répondre : en
     *  cours. Révélation à 18h. » ; le rond en pointillé se lit « Rien à deviner. » (premier-jour-ux.md, partie 2 ;
     *  aujourdhui-revu-ux-da.md, partie 1.3). */
    lu: Object.freeze({
      debut: 'Ta journée.',
      etape: '{verbe} : {etat}.',
      /** La troisième station, toujours à venir : « Révélation à 18h. » ou « Nouveau texte à 18h. ». */
      soir: '{quoi} à {heure}.',
      rien: 'Rien à deviner.',
      /** Un jour de jeu sans texte (`Repere.rienARepondre`) : la station Répondre en tirets, jamais « fait » ni « à
       *  venir » (D-198 point 5). */
      rienRepondre: 'Rien à répondre.',
      /** La troisième station d'un soir sans texte, à la place de « {quoi} à {heure}. ». */
      soirSansTexte: 'Pas de nouveau texte à 18h.',
      fait: 'fait',
      enCours: 'en cours',
      aVenir: 'à venir',
    }),
  }),

  /** 2.1, 5.8 */
  cercleRang: '{nom} · {rang} sur {total}',
  hier: 'Hier : {titre}',
  relire: 'Relire',
  question: 'À qui sont ces réponses ?',
  /** Une réponse par écran (D-112, D-114, point 2 ; les mots de la seconde maquette, aujourdhui-revu-ux-da-2.md, partie
   *  1.5) : la question de l'écran, le bouton vers la réponse suivante, « Changer » la devinette du pourquoi, et ce que
   *  VoiceOver lit sur chaque réponse de la rangée, sa position comprise (D-114, point 2 : « Réponse 1 sur 3 : Favorable,
   *  Hugo »). `question` reste le nom de la rangée pour VoiceOver. */
  questionUne: 'À qui est cette réponse ?',
  suivante: 'Réponse suivante',
  changerPourquoi: 'Changer',
  page: Object.freeze({
    lu: 'Réponse {n} sur {total} : {position}, {etat}',
    aPoser: 'personne encore',
    passee: 'passée',
  }),
  /** La ligne de la règle (D-024, mots d'UX). */
  regle: 'Un proche par réponse, chacun une fois. Si deux ont donné la même, l’un ou l’autre est juste.',
  devineAussi: 'Devine aussi pourquoi',
  taDevinette: 'Ta devinette : {raison}',
  passer: 'Passer',
  passee: 'Passée',
  /** Juste au-dessus de « Valider », lue avant le geste (règle 9 ; D-052 ; repondre-deviner-construits-ux-da.md,
   *  point 2). */
  apresValider: 'Une fois validé, tu ne peux plus changer.',
  /** 2.2 : la feuille « Devine aussi pourquoi ». */
  feuillePourquoi: 'Pourquoi, d’après toi ?',
  /** 5.8 : une manche vidée (règle 3). */
  rienDans: 'Rien à deviner dans {nom} aujourd’hui.',
  /** Le refus après 18h (CONTRAT.md, partie 11), avec « Continuer » (commun), comme le refus de Répondre. */
  mancheFermee: 'La manche s’est fermée à 18h, telle qu’elle était.',
});

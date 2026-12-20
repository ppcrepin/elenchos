// @ts-check
// Deviner : écrans 2.1, 2.2, 5.8, 5.12 ; le repère de la journée (D-038) ; le refus `manche_fermee` (CONTRAT.md, 2.8).
// Gardien : travail 2-5. L'en-tête et le repère servent aussi aux écrans de Répondre (2-6). Les mots d'une carte
// (« Très favorable · raison cachée », « aucune des quatre raisons ») sont communs (textes/commun.js).
// Sources : maquettes finales (D-014) ; produit.md (D-024, D-038, D-052) ; docs/essai/simulation.md (gestes de 2.1) ;
// CONTRAT.md, partie 11. Avant le dessin du repère, UX tranche les réserves de la Direction artistique (ronds
// numérotés, redite sur 5.12 ; plan-etape2.md, 2-5).

export const DEVINER = Object.freeze({
  /** L'en-tête : « Aujourd'hui · jeudi » (le jour est donné par le serveur). */
  entete: 'Aujourd’hui · {jour}',

  /** Le repère de la journée (D-038, option A) : deux étapes nommées. */
  repere: Object.freeze({
    deviner: '(1) Deviner — les réponses d’hier',
    repondre: '(2) Répondre — le texte du jour',
    fait: 'fait',
    // Sur Deviner, une manche vidée se dit dans la ligne des cercles ; « rien aujourd'hui » remplace « rien hier »
    // (mots-etape2.md, partie 14 ; Répondre passe le sien, « rien pour l'instant » sur 1.12).
    rienHier: 'rien aujourd’hui',
    /** Ce que VoiceOver lit du repère, à la place des deux étapes dessinées (les états passent par la forme et la
     *  graisse, jamais par la seule couleur, D-038). La forme longue en cours et à venir, la courte une fois fait ou
     *  sans rien à deviner. Mots d'UX : bilan-2.md, partie 1.2 (option A) ; mots-etape2.md, partie 14. */
    lu: Object.freeze({
      deviner: 'Étape 1 sur 2, deviner les réponses d’hier : {etat}.',
      devinerCourt: 'Étape 1 sur 2, deviner : {etat}.',
      repondre: 'Étape 2 sur 2, répondre au texte du jour : {etat}.',
      repondreCourt: 'Étape 2 sur 2, répondre : {etat}.',
      enCours: 'en cours',
      aVenir: 'à venir',
    }),
  }),

  /** 2.1, 5.8 */
  cercleRang: '{nom} · {rang} sur {total}',
  hier: 'Hier : {titre}',
  relire: 'Relire',
  question: 'À qui sont ces réponses ?',
  /** La ligne de la règle (D-024, mots d'UX). */
  regle: 'Un proche par réponse, chacun une fois. Si deux ont donné la même, l’un ou l’autre est juste.',
  devineAussi: 'Devine aussi pourquoi',
  taDevinette: 'Ta devinette : {raison}',
  passer: 'Passer',
  passee: 'Passée',
  /** Sous « Valider » (règle 9 ; D-052). */
  apresValider: 'Une fois validé, tu ne peux plus changer.',
  /** 2.2 : la feuille « Devine aussi pourquoi ». */
  feuillePourquoi: 'Pourquoi, d’après toi ?',
  /** 5.8 : une manche vidée (règle 3). */
  rienDans: 'Rien à deviner dans {nom} aujourd’hui.',
  /** Le refus après 18h (CONTRAT.md, partie 11), avec « Continuer » (commun), comme le refus de Répondre. */
  mancheFermee: 'La manche s’est fermée à 18h, telle qu’elle était.',
});

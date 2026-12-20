// @ts-check
// Deviner : écrans 2.1, 2.2, 5.8, 5.12 ; le repère de la journée (D-038) ; le refus `manche_fermee` (CONTRAT.md, 2.8).
// Gardien : travail 2-5.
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
    rienHier: 'rien hier',
    // Le nom du repère pour VoiceOver, et la façon dont il dit « en cours » et « à venir » (les états passent par la
    // forme, jamais par la seule couleur, D-038).
    lu: 'A_ECRIRE',
    enCours: 'A_ECRIRE',
    aVenir: 'A_ECRIRE',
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
  /** Le refus après 18h (CONTRAT.md, partie 11). */
  mancheFermee: 'La manche s’est fermée à 18h, telle qu’elle était.',
});

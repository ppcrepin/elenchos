// @ts-check
// L'accueil de l'application, sans session ni lien (N1, variante application ; CONTRAT.md, 2.1), et l'écran
// provisoire d'un compte. Gardien : 2-0 (la page publique N1, servie par le serveur, est à 2-10). Mots d'UX de l'étape 1
// (16 octobre 2026), d'après N1 (contenu-test.md, annexe), réécrits pour la version publique (D-075, UX, 21 décembre
// 2026 ; rapport docs/etape-6/rapports/sortie-mots.md) : on entre aussi sans invitation, en créant son cercle (le
// parcours de Thomas, docs/onboarding.md).
//
// L'ordre de l'écran, de haut en bas : `titre`, `promesse`, `texte` ; en bas, `creer` (bouton principal, branché sur
// `POST /api/creer` : le parcours du créateur, sans lien reçu) et `creerAide` sous lui, puis `invitation`, puis
// `dejaUnCompte` (bouton second, qui ouvre toujours « Retrouver ton compte »). `apple` ne sert plus sur l'accueil : c'est
// l'intitulé du bouton d'Apple sur « Retrouver ton compte » (ecrans/compte.js).

export const ACCUEIL = Object.freeze({
  titre: 'Elenchos',
  /** La promesse, formule figée (CLAUDE.md), mot pour mot. */
  promesse: 'Le jeu ne demande pas ce que tu penses. Il demande qui, dans ton cercle, a pensé ça.',
  texte: 'Chaque jour, un vrai texte de l’Assemblée nationale. Tu donnes ton avis, puis tu devines ce qu’ont répondu tes proches. À 18h, ton cercle découvre qui avait dit quoi.',
  /** Le bouton principal : l'entrée du créateur (N16), sans lien. */
  creer: 'Créer mon cercle',
  /** Sous le bouton, en petit : ce qui attend le créateur (onboarding.md, parcours de Thomas). */
  creerAide: 'Tu réponds d’abord à 3 textes, puis tu invites tes proches.',
  /** Pour qui a reçu une invitation : son lien s'ouvre dans l'application, il n'y a rien à toucher ici. */
  invitation: 'Tu as reçu une invitation ? Touche son lien dans ton message.',
  /** Le bouton second : « Retrouver ton compte » (textes/compte.js, `retrouver`). */
  dejaUnCompte: 'J’ai déjà un compte',
  // Apple n'accepte que ses intitulés : « Continuer avec Apple », « Se connecter avec Apple » ou « S'inscrire avec Apple ».
  apple: 'Se connecter avec Apple',

  /** L'écran provisoire d'un compte : il tient la place d'un onglet que le serveur ne sert pas encore (`introuvable`).
   *  Dans la version publique, il ne devrait jamais s'afficher ; s'il s'affiche, il dit vrai. */
  provisoire: Object.freeze({
    titre: 'Bientôt ici',
    texte: 'Cette partie du jeu arrive avec une prochaine mise à jour d’Elenchos.',
  }),
});

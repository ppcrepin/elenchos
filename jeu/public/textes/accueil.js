// @ts-check
// L'accueil de l'application, sans session ni lien (N1, variante application ; CONTRAT.md, 2.1), et l'écran
// provisoire d'un compte tant que les écrans du jeu ne sont pas construits. Gardien : 2-0 (la page publique N1, servie
// par le serveur, est à 2-10). Mots d'UX de l'étape 1 (16 octobre 2026), d'après N1 (contenu-test.md, annexe).

export const ACCUEIL = Object.freeze({
  titre: 'Elenchos',
  texte: 'Un jeu entre proches : chaque jour, un vrai texte de l’Assemblée. Tu donnes ton avis, puis tu devines celui de tes proches. Pendant le test, on entre seulement par invitation. Tu en as reçu une ? Touche son lien.',
  // Apple n'accepte que ses intitulés : « Continuer avec Apple », « Se connecter avec Apple » ou « S'inscrire avec Apple ».
  apple: 'Se connecter avec Apple',

  /** L'écran provisoire de l'étape 1, une fois connecté : il sert tant que les onglets du jeu n'ont pas leurs écrans
   *  (travaux 2-4, 2-5, 2-6), et disparaît avec eux. */
  provisoire: Object.freeze({
    titre: 'La connexion a marché',
    texte: 'Cette version sert seulement à vérifier que le message de 18h arrive bien. Le jeu viendra avec une prochaine mise à jour.',
  }),
});

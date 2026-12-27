// @ts-check
// Les pages web du serveur (CONTRAT.md, 2.14 ; DECISIONS-TECHNIQUES 1.3). Gardien : travail 2-10.
// - la page publique, `GET /` : N1 dans sa variante web (contenu-test.md, annexe ; CONTRAT.md, partie 7) ;
// - « Qui, durée, droits », publié à `GET /confidentialite` comme politique de confidentialité, que lit Apple (N6) : son
//   texte est celui de l'application, `REGLAGES.n6` (textes/reglages.js, gardien 2-9), pour qu'il n'y en ait qu'une
//   version (CONTRAT.md, 1.6) ; il n'est pas recopié ici ;
// - la page d'invitation, `GET /invitation`, quand l'application n'est pas là : sur un iPhone, les trois gestes pour
//   installer Elenchos depuis l'App Store puis revenir au lien ; ailleurs, N2 en page web ; et ses balises d'aperçu,
//   fixes, sans pseudo (1.1).
// Le serveur les lit au démarrage (src/serveur/pages.ts), les typographie et remplit leurs blancs. Ils sont aussi dans
// l'application, comme tous les mots : la fabrication pour Apple refuse de partir tant qu'un de ces mots vaut
// « A_ECRIRE ». L'envoi à Apple, qui lira ces pages, attend donc qu'elles soient finies.
// Aucune adresse internet ici (le contrôle du code les refuse dans public/) : le lien vers l'App Store est posé par le
// serveur.
// Version publique (D-075 ; UX, 21 décembre 2026 ; rapport docs/etape-6/rapports/sortie-mots.md) : plus de test. Les
// noms des clés de `sansApplication` (`testflight`, `boutonTestflight`…) restent ceux que lit le serveur ; leurs mots
// disent l'App Store, et aucun mot affiché ne nomme TestFlight (D-075 ; D-098 : les proches sur iPhone attendent
// l'App Store). Tant que l'application n'y est pas (réglage LIEN_APP_STORE absent), le geste 1 dit qu'elle arrive
// bientôt (`chercher`) : un invité qui cherchait Elenchos dans l'App Store ne l'y trouvait pas
// (docs/etape-6/rapports/premier-jour-ux.md, partie 1). La page publique fait de même (`publique.invitationTestflight`).
// Mots d'UX du 23 décembre 2026 (docs/etape-6/rapports/invitation-avant-sortie-ux.md). À retirer à la première mise à
// jour du serveur après la sortie : le serveur retombe alors sur `testflight` et `invitation` (même rapport).

export const PAGES = Object.freeze({
  /** N1, page publique (annexe, N1 ; CONTRAT.md, 2.14). Le bouton « J'ai déjà un compte » de N1 n'a pas de sens sur le
   *  web, où l'on ne joue plus (D-062) : il n'y est pas ; le lien vers « Qui, durée, droits » le remplace. */
  publique: Object.freeze({
    titre: 'Elenchos',
    texte: 'Un jeu entre proches, sur iPhone : chaque jour, tu votes sur une vraie proposition politique, puis tu devines ce qu’ont répondu tes proches.',
    invitation: 'Elenchos s’installe depuis l’App Store. Dans l’application, crée ton cercle, ou touche le lien d’invitation qu’un proche t’a envoyé.',
    // Sans LIEN_APP_STORE (facultative pour le serveur), à la place d'`invitation` : les deux premières phrases de
    // `sansApplication.chercher`, puis, mot pour mot, la seconde d'`invitation` ; rien sur les 7 jours, ce visiteur n'a
    // pas de lien (D-098 ; invitation-avant-sortie-ux.md). Le nom de la clé reste celui que lit le serveur.
    invitationTestflight: 'Elenchos arrive bientôt sur l’App Store. Dès qu’il y est, cherche « Elenchos » et installe-le. Dans l’application, crée ton cercle, ou touche le lien d’invitation qu’un proche t’a envoyé.',
    droits: 'Qui, durée, droits',
    /** La ligne de contact, sous le lien (facultative pour le serveur) ; {contact} : RESPONSABLE_CONTACT. */
    contact: 'Une question : {contact}.',
  }),

  /** N2, en page web : la page d'invitation ouverte sur Android ou un ordinateur, Mac compris (annexe, N2 ; D-054).
   *  Aucun bouton, aucune promesse d'une version Android ; le lien n'est pas consommé. Sur un iPad, la page montre les
   *  gestes de l'iPhone (`sansApplication`) : l'application pour iPhone s'y installe et s'y joue (D-077, point 2). N2
   *  nomme donc l'iPad avec l'iPhone (Front-end, 21 décembre 2026, rapport sortie-integration-application.md) ; le Mac
   *  n'y est pas, puisqu'il est décoché dans App Store Connect (D-077, point 2). */
  horsIphone: Object.freeze({
    titre: 'Elenchos se joue seulement sur iPhone ou iPad.',
    // Avec l'application (D-062), on ne joue plus dans Safari : la phrase ne dit plus « dans Safari » (UX, 21 décembre
    // 2026). « Tu en as un ? » reprend l'iPhone ou l'iPad du titre.
    ouvrir: 'Tu en as un ? Ouvre ce lien dessus.',
    sinon: 'Sinon, tu ne peux pas jouer. Tu peux le dire à qui t’a envoyé ce lien.',
  }),

  /** La page d'invitation sur un iPhone (ou un iPad, en mode iPhone) où l'application n'est pas encore installée
   *  (CONTRAT.md, 2.2 et partie 7, « Page d'invitation, sans l'application »). Trois gestes, dans une liste numérotée :
   *  installer Elenchos depuis l'App Store, revenir dans la conversation, toucher de nouveau le lien. Aucun mot n'y dit
   *  « iPhone » : ils valent aussi sur un iPad. */
  sansApplication: Object.freeze({
    // Le titre de la page.
    titre: 'D’abord, installe Elenchos',
    // 1. Installer Elenchos depuis l'App Store ; et le nom du bouton, qui mène à la page d'Elenchos dans l'App Store
    //    (réglage LIEN_APP_STORE, posé par le serveur). Sans ce réglage, pas de bouton : `chercher` remplace la phrase.
    testflight: 'Installe Elenchos depuis l’App Store. C’est gratuit.',
    boutonTestflight: 'Installer Elenchos',
    // Sans LIEN_APP_STORE, l'application n'est pas encore sur l'App Store : elle y arrive bientôt, et l'invité attend la
    // sortie (D-098). Un lien d'invitation vaut 7 jours (règle 2) : la page ne lit pas le jeton, et ne peut pas dire s'il
    // marche encore. Mots d'UX du 23 décembre 2026 (invitation-avant-sortie-ux.md). Le nom de la clé reste celui que lit
    // le serveur. À la sortie, LIEN_APP_STORE posé, cette phrase ne s'affiche plus.
    chercher: 'Elenchos arrive bientôt sur l’App Store. Dès qu’il y est, cherche « Elenchos » et installe-le. Ce lien vaut 7 jours : s’il ne marche plus une fois Elenchos installé, demandes-en un nouveau à qui te l’a envoyé.',
    // 2. Revenir dans la conversation où le lien est arrivé. `boutonElenchos` n'est plus affiché (plus de TestFlight,
    //    D-075) ; le serveur exige encore la clé.
    elenchos: 'Reviens ensuite dans la conversation où tu as reçu ce lien.',
    boutonElenchos: 'Installer Elenchos',
    // 3. Toucher à nouveau le lien reçu : il s'ouvre alors dans Elenchos.
    revenir: 'Touche le lien à nouveau : il s’ouvre dans Elenchos, et tu peux jouer.',
  }),

  /** Les balises d'aperçu du lien (1.1 : fixes, sans pseudo ; CONTRAT.md, 2.14). Les mots de N1, repris tels quels. */
  apercu: Object.freeze({
    titre: 'Elenchos',
    description: 'Un jeu entre proches, sur iPhone : chaque jour, tu votes sur une vraie proposition politique, puis tu devines ce qu’ont répondu tes proches.',
  }),
});

// @ts-check
// Les pages web du serveur (CONTRAT.md, 2.14 ; DECISIONS-TECHNIQUES 1.3). Gardien : travail 2-10.
// - la page publique, `GET /` : N1 dans sa variante web (contenu-test.md, annexe ; CONTRAT.md, partie 7) ;
// - « Qui, durée, droits », publié à `GET /confidentialite` comme politique de confidentialité, que lit Apple (N6) : son
//   texte est celui de l'application, `REGLAGES.n6` (textes/reglages.js, gardien 2-9), pour qu'il n'y en ait qu'une
//   version (CONTRAT.md, 1.6) ; il n'est pas recopié ici ;
// - la page d'invitation, `GET /invitation`, quand l'application n'est pas là : sur un iPhone, les trois gestes de
//   TestFlight ; ailleurs, N2 en page web ; et ses balises d'aperçu, fixes, sans pseudo (1.1).
// Le serveur les lit au démarrage (src/serveur/pages.ts), les typographie et remplit leurs blancs. Ils sont aussi dans
// l'application, comme tous les mots : la fabrication pour TestFlight refuse de partir tant qu'un de ces mots vaut
// « A_ECRIRE ». L'envoi à Apple, qui lira ces pages, attend donc qu'elles soient finies.
// Aucune adresse internet ici (le contrôle du code les refuse dans public/) : les liens vers l'App Store et TestFlight
// sont posés par le serveur.

export const PAGES = Object.freeze({
  /** N1, page publique (annexe, N1 ; CONTRAT.md, 2.14). Le bouton « J'ai déjà un compte » de N1 n'a pas de sens sur le
   *  web, où l'on ne joue plus (D-062) : il n'y est pas ; le lien vers « Qui, durée, droits » le remplace. */
  publique: Object.freeze({
    titre: 'Elenchos',
    texte: 'Un jeu entre proches, sur iPhone : chaque jour, un vrai texte de l’Assemblée. Tu donnes ton avis, puis tu devines celui de tes proches.',
    invitation: 'Pendant le test, on entre seulement par invitation.',
    droits: 'Qui, durée, droits',
  }),

  /** N2, en page web : la page d'invitation ouverte sur Android, un ordinateur ou un iPad (annexe, N2 ; D-054). Aucun
   *  bouton, aucune promesse d'une version Android ; le lien n'est pas consommé. */
  horsIphone: Object.freeze({
    titre: 'Elenchos se joue seulement sur iPhone.',
    // La deuxième phrase de N2 dit encore « Ouvre ce lien dessus, dans Safari » : avec l'application (D-062), on ne
    // joue plus dans Safari. À réécrire par UX (plan-etape2.md, partie 6, vague 3).
    ouvrir: 'A_ECRIRE',
    sinon: 'Sinon, tu ne peux pas jouer. Tu peux le dire à qui t’a envoyé ce lien.',
  }),

  /** La page d'invitation sur un iPhone où l'application n'est pas encore installée (CONTRAT.md, 2.2 et partie 7, « Page
   *  d'invitation, sans l'application » ; plan-etape2.md, partie 6, vague 3). Trois gestes : installer TestFlight,
   *  installer Elenchos, revenir toucher le lien. Mots d'UX à écrire. */
  sansApplication: Object.freeze({
    // Le titre de la page (ce qu'il faut faire pour relever le défi).
    titre: 'A_ECRIRE',
    // 1. Installer TestFlight, l'outil d'Apple pour les versions de test, depuis l'App Store ; et le nom du bouton.
    testflight: 'A_ECRIRE',
    boutonTestflight: 'A_ECRIRE',
    // 2. Installer Elenchos dans TestFlight, par le lien public du test ; et le nom du bouton (absent tant que le lien
    //    public n'existe pas, avant l'accord d'Apple : réglage LIEN_TESTFLIGHT).
    elenchos: 'A_ECRIRE',
    boutonElenchos: 'A_ECRIRE',
    // 3. Revenir dans sa messagerie et toucher à nouveau le lien reçu : il s'ouvre alors dans Elenchos.
    revenir: 'A_ECRIRE',
  }),

  /** Les balises d'aperçu du lien (1.1 : fixes, sans pseudo ; CONTRAT.md, 2.14). Les mots de N1, repris tels quels. */
  apercu: Object.freeze({
    titre: 'Elenchos',
    description: 'Un jeu entre proches, sur iPhone : chaque jour, un vrai texte de l’Assemblée. Tu donnes ton avis, puis tu devines celui de tes proches.',
  }),
});

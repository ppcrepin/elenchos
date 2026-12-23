// @ts-check
// Les mots de la porte web (D-094 ; docs/etape-6/android-construction.md, partie 2), et d'elle seule : un proche qui
// joue dans un navigateur, à l'adresse du jeu suivie de /jouer/. Gardien : Front-end, porte web.
//
// Où ils vivent : ici, dans `jeu/web/`, hors de ce que l'application embarque (D-094, point 2 ; revue de la fusion,
// constat 6). L'interface les importe comme `./textes/web.js` (public/textes.js) : dans l'application, ce module-là est
// vide ; dans la page de /jouer/, la table d'import du serveur (src/serveur/porte-web.ts, C1) le remplace par celui-ci.
// Le serveur lit `pages` ici même (src/serveur/pages.ts). Ce fichier n'importe rien : servi à /jouer/textes-web.js, il
// ne pourrait pas atteindre les autres mots par un chemin relatif.
//
// Pourquoi une famille à part : les mots de l'application iPhone ne changent pas (cahier, règle 0). Chaque mot d'ici
// remplace un mot d'une autre famille, sur la porte web seulement (`g.web` présent, ecrans/type.js) ; la clé dit lequel.
// Aucun mot ne nomme Android : « ton téléphone », « dans un navigateur », ou Chrome quand c'est le chemin à suivre.
//
// Sources :
// - les mots d'UX (docs/etape-6/rapports/android-ux.md, « Les mots qui changent » et le parcours, étapes 6 et 8),
//   repris mot pour mot ;
// - marqués « Front-end » : les mots qu'UX n'a pas écrits, proposés ici, à relire par UX (la mise à jour, la ligne
//   du compte effacé, et les phrases d'iPhone qui nomment Apple ou « Créer mon cercle », amputées de ce bout).

export const WEB = Object.freeze({
  /** N2 dans la page de /jouer/, sur un ordinateur (C2) : remplace `COMMUN.appareil`. Mots d'UX (page de refus). */
  appareil: Object.freeze({
    titre: 'Elenchos se joue sur un téléphone',
    texte: 'Ouvre ce lien sur le tien.',
  }),

  /** N2 sur Android, hors de Chrome (revue de la fusion, constat 7) : dans la fenêtre intégrée d'une messagerie, Google
   *  refuse la connexion et le message de 18h n'existe pas ; dans Firefox, le message de 18h n'existe pas (son service
   *  d'envoi n'est pas celui de Chrome). Remplace `appareil`. Front-end, au plus simple, à relire par UX. */
  horsDeChrome: Object.freeze({
    titre: 'Ouvre ce lien dans Chrome',
    texte: 'Ici, tu ne pourrais pas tout faire : te connecter ou recevoir le message de 18h.',
  }),

  /** Un écart de version (C3) : remplace `COMMUN.miseAJour.texte` ; le titre reste le même. Front-end : UX a dit
   *  « recharge la page », sans la phrase. Le bouton recharge la page. */
  miseAJour: Object.freeze({
    texte: 'Pour continuer, recharge la page. Tu ne perds rien de ce que tu as joué.',
    recharger: 'Recharger la page',
  }),

  /** N10, le bloc du message de 18h, et sa ligne des Réglages : remplacent `REPONDRE.message.explication` et `refuse`.
   *  Mots d'UX ; `rienAffiche` : la ligne qui vient si Chrome n'a rien montré au bout de quelques secondes (UX, parcours,
   *  « Quand demander l'accord »). */
  message: Object.freeze({
    explication: 'Chaque soir à 18h, un message : la révélation t’attend. Pas de relance. Ton téléphone va te demander ton accord.',
    refuse: 'Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d’avis : dans Chrome, touche l’icône à gauche de l’adresse, puis Notifications.',
    rienAffiche: 'Rien ne s’est affiché ? Touche l’icône à gauche de l’adresse, puis Notifications.',
  }),

  /** Réglages, « Te déconnecter ? » : remplace `REGLAGES.deconnexion.texte`. Mots d'UX. */
  deconnexion: 'Sur ce téléphone, le jeu et le message de 18h s’arrêtent jusqu’à ta prochaine connexion. Rien n’est effacé.',

  /** La dernière ligne après un effacement (N14, `REGLAGES.effacer.enDernier` ; le compte provisoire, `COMPTE.effacer.apres`).
   *  Mots d'UX. Elle ne se montre que si l'icône est sur l'écran d'accueil (Front-end : sinon, elle parlerait d'une icône
   *  que le joueur n'a pas). */
  retirerIcone: 'Tu peux aussi retirer l’icône de ton écran d’accueil.',

  /** « Retrouver ton compte » : les phrases de `COMPTE.connexion` sans Apple ni « Créer mon cercle », qui ne sont pas
   *  offerts dans un navigateur (C5, C11). Front-end : la phrase de l'iPhone, amputée de ce bout. */
  connexion: Object.freeze({
    compteInconnuVoie: 'Aucun compte Elenchos n’est lié à ce compte {voie}. Tu as peut-être utilisé une autre voie la première fois. Sinon, pour commencer, touche le lien d’invitation qu’un proche t’a envoyé.',
    compteOrganisation: 'Ce compte Google est celui de ton travail ou de ton école : l’organisation pourrait voir que tu joues. Choisis un compte personnel.',
    refusFournisseur: 'La connexion avec Google n’a pas abouti. Tu peux recommencer.',
  }),

  /** L'icône sur l'écran d'accueil, proposée une fois, à la fin de la première révélation (2.7f). Mots d'UX. */
  icone: Object.freeze({
    texte: 'Pour revenir demain en un toucher, ajoute Elenchos à ton écran d’accueil.',
    ajouter: 'Ajouter',
  }),

  /** La page d'invitation du serveur, si le réglage VOIE_WEB vaut « oui » (src/serveur/pages.ts) ; sans lui, celle de
   *  `PAGES`, inchangée. Mots d'UX.
   *  - `description` remplace `PAGES.apercu.description`, l'aperçu du lien : sans « sur iPhone ». L'aperçu ne sait pas
   *    sur quel téléphone il s'affiche : un iPhone le voit aussi. La page publique (`GET /`) garde ses mots : on n'entre
   *    dans le navigateur que par une invitation (C11), et elle dit toujours d'installer Elenchos depuis l'App Store ;
   *  - `ordinateur` remplace `PAGES.horsIphone` sur un ordinateur, sans sa dernière ligne (sur Android, la page mène au
   *    jeu, pages/porte-web.js ; sur un iPhone ou un iPad, elle montre les gestes de l'App Store, comme avant). */
  pages: Object.freeze({
    description: 'Un jeu entre proches : chaque jour, un vrai texte de l’Assemblée. Tu donnes ton avis, puis tu devines celui de tes proches.',
    ordinateur: Object.freeze({
      titre: 'Elenchos se joue sur un téléphone.',
      ouvrir: 'Ouvre ce lien sur le tien.',
    }),
  }),

  /** « Qui, durée, droits » (N6) dans un navigateur : le texte de l'application (`REGLAGES.n6`), avec les changements que
   *  Juridique demande avant l'essai d'un proche (docs/etape-6/rapports/android-juridique.md, « Ce qui bloque », point
   *  1 ; ecrans/reglages.js, `texteDeN6`). Dans l'application iPhone, et à /confidentialite, le texte ne change pas.
   *  - `remplacer` : « ton iPhone » devient « ton téléphone », dans les deux lignes qui le disent ;
   *  - `ajouts` : deux lignes, chacune après la ligne de sa partie qui commence par `apres`. Celle du message reprend mot
   *    pour mot la phrase de Juridique ; celle du jeton est écrite d'après son objet (« le jeton gardé dans le
   *    navigateur »), à relire par Juridique. La carte d'accord ne change pas. */
  n6: Object.freeze({
    remplacer: Object.freeze({ de: 'ton iPhone', par: 'ton téléphone' }),
    ajouts: Object.freeze([
      Object.freeze({
        partie: 'Ce qui est gardé',
        apres: 'Si tu l’acceptes, l’adresse technique',
        ligne: 'Un jeton de connexion est gardé dans le navigateur, pour que tu restes connecté. « Me déconnecter » et « Tout effacer » l’en retirent.',
      }),
      Object.freeze({
        partie: 'Où, et chez qui',
        apres: 'Le message de 18h passe par Apple',
        ligne: 'Le message de 18h passe dans un navigateur, par le service de ce navigateur (Google pour Chrome), chiffré.',
      }),
    ]),
  }),
});

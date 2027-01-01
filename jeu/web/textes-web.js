// @ts-check
// Les mots de la porte web (D-094 ; docs/etape-6/android-construction.md, partie 2), et d'elle seule : un proche qui
// joue dans un navigateur, à l'adresse du jeu suivie de /jouer/. Gardien : Front-end, porte web.
//
// Où ils vivent : ici, dans `jeu/web/`, hors de ce que l'application embarque (D-094, point 2 ; revue de la fusion,
// constat 6). L'interface les importe comme `./textes/web.js` (public/textes.js) : dans l'application, ce module-là est
// vide ; dans la page de /jouer/, la table d'import du serveur (src/serveur/porte-web.ts, C1) le remplace par celui-ci.
// Le serveur lit `pages` et les lignes de `n6.ajouts` ici même (src/serveur/pages.ts). Ce fichier n'importe rien :
// servi à /jouer/textes-web.js, il ne pourrait pas atteindre les autres mots par un chemin relatif.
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

  /** N2 sur Android, hors de Chrome (revue de la fusion, constat 7) : remplace `appareil`. Mots d'UX
   *  (docs/etape-6/rapports/porte-web-hors-chrome-ux.md ; porte-web-garde-fou-ux.md, partie 3). Deux formes, jugées à
   *  l'agent du navigateur, avant que le lien serve :
   *  - `messagerie`, puis `secours` (deux paragraphes) : la fenêtre intégrée d'une messagerie (« ; wv) » dans l'agent),
   *    où Google refuse la connexion et où le message de 18h n'existe pas ;
   *  - `navigateur` (un paragraphe) : un autre navigateur d'Android que Chrome, reconnu à son agent (natif-web.js,
   *    `AUTRES_NAVIGATEURS`), où le message de 18h ne passerait pas par le service de Google, le seul que le serveur
   *    accepte. */
  horsDeChrome: Object.freeze({
    titre: 'Ouvre cette page dans Chrome',
    messagerie: 'Ici, le jeu ne marche pas en entier. Touche les trois points ⋮ en haut à droite, puis « Ouvrir dans Chrome ». Ton invitation n’est pas perdue.',
    secours: 'Pas ce choix ? Dans le même menu, touche « Copier le lien », puis colle-le dans la barre de recherche de Chrome.',
    navigateur: 'Ici, le jeu ne marche pas en entier. Copie l’adresse de cette page, puis colle-la dans la barre de recherche de Chrome. Ton invitation n’est pas perdue.',
  }),

  /** Un écart de version (C3) : remplace `COMMUN.miseAJour.texte` ; le titre reste le même. Front-end : UX a dit
   *  « recharge la page », sans la phrase. Le bouton recharge la page. */
  miseAJour: Object.freeze({
    texte: 'Pour continuer, recharge la page. Tu ne perds rien de ce que tu as joué.',
    recharger: 'Recharger la page',
  }),

  /** Les phrases du message de 18h dans les Réglages d'un navigateur, plus courtes que celles d'Aujourd'hui (UX,
   *  reglages-qui-tiennent-ux.md, points 1 et 2) :
   *  - `messageAccord` : la deuxième ligne de la rangée de l'interrupteur, tant que l'accord n'a jamais été demandé.
   *    « Ton téléphone » et non « Chrome » : depuis l'icône, la fenêtre vient d'Android 13 et plus
   *    (rapports/chrome-depuis-l-icone-notifications.md) ;
   *  - `messageImpossible` : le garde-fou de natif-web.js, à la place de l'interrupteur, en petit ;
   *  - `messageRefuse`, `messageRefuseIcone` : le refus, en petit, à la place de l'interrupteur ; dans un onglet, le
   *    chemin par l'icône à gauche de l'adresse ; dans la fenêtre de l'icône, qui n'a pas de barre d'adresse, par
   *    l'icône Elenchos de l'écran d'accueil (`depuisLIcone`, natif-web.js). Deux lignes au plus, à 360 comme à 375 de
   *    large (UX, reglages-derniers-pixels-ux.md, point 1). Les phrases longues du bloc d'Aujourd'hui ne changent pas. */
  reglages: Object.freeze({
    messageAccord: 'Pas de relance. Ton téléphone va te demander ton accord.',
    messageImpossible: 'Ici, le message de 18h ne peut pas arriver : il ne marche que dans Chrome.',
    messageRefuse: 'Pas de message de 18h. Pour changer d’avis : dans Chrome, touche l’icône à gauche de l’adresse, puis Notifications.',
    messageRefuseIcone: 'Pas de message de 18h. Pour changer d’avis : garde le doigt sur l’icône Elenchos, touche ⓘ, puis Notifications.',
  }),

  /** N10, le bloc du message de 18h, et sa ligne des Réglages : remplacent `REPONDRE.message.explication` et `refuse`.
   *  Mots d'UX ; `rienAffiche` : la ligne qui vient si Chrome n'a rien montré au bout de quelques secondes (UX, parcours,
   *  « Quand demander l'accord ») ; `impossible` : le garde-fou de natif-web.js, un navigateur qui se dit Chrome mais
   *  dont l'abonnement n'est pas chez Google (UX, porte-web-garde-fou-ux.md, partie 1). Elle vient dans le bloc, à la
   *  place de l'explication, sans bouton ; et dans les Réglages, à la place de l'interrupteur. Depuis le 24 décembre
   *  2026 (lot A ; docs/etape-6/rapports/aujourdhui-revu-ux-da.md, partie 1.6), le bloc est dans la carte du soir, sans
   *  titre. `explication` prévient de la fenêtre d'accord, qui suit le toucher (accord-message-prevenir-ux.md, partie
   *  1.3). Elle est vraie dans un onglet comme dans l'icône, quelle que soit la fenêtre qui demande l'accord, celle de
   *  Chrome ou celle du téléphone : elle ne nomme pas Chrome (UX, message-18h-depuis-l-icone-ux.md, point 2 ;
   *  chrome-depuis-l-icone-notifications.md, partie 2, « Une phrase voisine » ; avant : « Chaque soir à 18h, un
   *  message : la révélation t’attend. » devant). Les mots de D-116 (point 2 g), comme sur l'iPhone, et ceux de la ligne
   *  d'accord des Réglages : « Ton téléphone va te demander ton accord. ». Le repli d'UX, « va demander » sans « te »
   *  (derniers-defilements-ux.md, partie 2), ne valait que s'il faisait tenir l'écran en 360 × 640. Deux mesures l'ont
   *  écarté, chacune sur sa branche. Sur `main` (24 décembre 2026, l'attente d'avant le lot A) : l'une et l'autre phrase
   *  prennent deux lignes, et l'attente déborde autant avec l'une qu'avec l'autre quand trois pseudos de 24 signes sont
   *  au « déjà joué ». Au lot A (quatrième tour, la carte du soir) : la phrase prend deux lignes, l'attente ne défile
   *  pas, il restait 171 px. Le repli ne gagne rien (tranché par délégation le 24 décembre 2026 ; les deux textes réunis
   *  à l'intégration 3). `refuseIcone`,
   *  `rienAfficheIcone` : dans la fenêtre de l'icône, qui n'a pas de barre d'adresse (`depuisLIcone`, natif-web.js), à
   *  la place de `refuse` et `rienAffiche` (même rapport, point 1). `infos` : le nom que la lecture d'écran donne au
   *  signe ⓘ, le libellé de Google. `refuseSansRendezVous`, `refuseIconeSansRendezVous` et `impossibleSansRendezVous` :
   *  les mêmes, à la condition de `REPONDRE.message.abonneSansRendezVous` (la carte dit « Pas de nouveau texte à 18h. »
   *  seule), sans la phrase qui renvoie à la révélation de 18h, coupée sans rien ajouter (D-198 point 5 ;
   *  soir-sans-texte-phrase-du-refus-ux.md, partie 2). */
  message: Object.freeze({
    explication: 'Pas de relance. Ton téléphone va te demander ton accord.',
    refuse: 'Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d’avis : dans Chrome, touche l’icône à gauche de l’adresse, puis Notifications.',
    refuseIcone: 'Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d’avis : garde le doigt sur l’icône Elenchos, touche ⓘ, puis Notifications.',
    refuseSansRendezVous: 'Pas de message, c’est noté. Pour changer d’avis : dans Chrome, touche l’icône à gauche de l’adresse, puis Notifications.',
    refuseIconeSansRendezVous: 'Pas de message, c’est noté. Pour changer d’avis : garde le doigt sur l’icône Elenchos, touche ⓘ, puis Notifications.',
    rienAffiche: 'Rien ne s’est affiché ? Touche l’icône à gauche de l’adresse, puis Notifications.',
    rienAfficheIcone: 'Rien ne s’est affiché ? Garde le doigt sur l’icône Elenchos, touche ⓘ, puis Notifications.',
    infos: 'Infos sur l’appli',
    impossible: 'Ici, le message de 18h ne peut pas arriver : il ne marche que dans Chrome. Tu peux jouer quand même : ouvre Elenchos après 18h pour la révélation.',
    impossibleSansRendezVous: 'Ici, le message de 18h ne peut pas arriver : il ne marche que dans Chrome. Tu peux jouer quand même.',
  }),

  /** Réglages, « Te déconnecter ? » : remplace `REGLAGES.deconnexion.texte`. Mots d'UX. */
  deconnexion: 'Sur ce téléphone, le jeu et le message de 18h s’arrêtent jusqu’à ta prochaine connexion. Rien n’est effacé.',

  /** La dernière ligne après un effacement (N14, `REGLAGES.effacer.enDernier` ; le compte provisoire, `COMPTE.effacer.apres`).
   *  Mots d'UX. Elle ne se montre que si l'icône est sur l'écran d'accueil (Front-end : sinon, elle parlerait d'une icône
   *  que le joueur n'a pas). */
  retirerIcone: 'Tu peux aussi retirer l’icône de ton écran d’accueil.',

  /** « Retrouver ton compte » : les phrases de `COMPTE.connexion` sans Apple ni « Créer mon cercle », qui ne sont pas
   *  offerts dans un navigateur (C5, C11). `compteInconnuVoie` et `compteOrganisation` : mots d'UX
   *  (porte-web-hors-chrome-ux.md, partie 3, points 2 et 3) ; `refusFournisseur` : Front-end. */
  connexion: Object.freeze({
    compteInconnuVoie: 'Aucun compte Elenchos n’est lié à ce compte {voie}. Tu as peut-être choisi un autre compte {voie} la première fois. Sinon, pour commencer, touche le lien d’invitation qu’un proche t’a envoyé.',
    compteOrganisation: 'Ce compte Google est celui de ton travail ou de ton école : l’organisation pourrait voir que tu joues. Choisis un compte personnel, comme ton adresse Gmail.',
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
   *    jeu, pages/porte-web.js ; sur un iPhone ou un iPad, elle montre les gestes de l'App Store, comme avant) ;
   *  - `confidentialite` : le titre de la partie que `/confidentialite` gagne à la fin, sous les onze de `REGLAGES.n6`,
   *    avec les deux lignes de `n6.ajouts` (plus bas), mot pour mot (D-105, point 3 ; Juridique,
   *    docs/etape-6/rapports/partager-chrome-juridique.md, partie 2, geste 1). Ainsi « Ce texte est aussi publié sur le
   *    site » est vrai aussi pour les deux lignes propres au navigateur. Le titre, « Si tu joues dans un navigateur », est retenu après
   *    Juridique et UX (27 décembre ; docs/etape-6/rapports/partager-chrome-correction-juridique.md et
   *    partager-chrome-correction-ux.md, partie 1 de chacun) : la page se lit elle-même dans un navigateur, et le « si »
   *    dit à qui la partie s'adresse. « Dans Chrome, sur Android », la première forme de Juridique, est écartée : cette
   *    page est la politique de confidentialité que lit Apple, et aucun mot d'ici ne nomme Android (en tête ; D-094,
   *    point 2 ; règle 2.3.10 d'Apple). */
  pages: Object.freeze({
    description: 'Un jeu entre proches : chaque jour, tu votes sur une vraie proposition politique, puis tu devines ce qu’ont répondu tes proches.',
    ordinateur: Object.freeze({
      titre: 'Elenchos se joue sur un téléphone.',
      ouvrir: 'Ouvre ce lien sur le tien.',
    }),
    confidentialite: Object.freeze({
      titre: 'Si tu joues dans un navigateur',
    }),
  }),

  /** « Qui, durée, droits » (N6) dans un navigateur : le texte de l'application (`REGLAGES.n6`), avec les changements que
   *  Juridique demande avant l'essai d'un proche (docs/etape-6/rapports/android-juridique.md, « Ce qui bloque », point
   *  1 ; ecrans/reglages.js, `partiesDeN6`). Dans l'application iPhone, le texte ne change pas. À /confidentialite, il ne
   *  change pas non plus ; réglage VOIE_WEB allumé, la page gagne à la fin une partie, `pages.confidentialite`, faite des
   *  deux lignes de `ajouts` (src/serveur/pages.ts).
   *  - `retirer` : trois lignes qui ne concernent pas qui joue dans un navigateur, chacune repérée par sa partie et par son
   *    début : le Mac, l'App Store, le relecteur d'Apple (Juridique, docs/etape-6/rapports/partager-chrome-juridique.md,
   *    partie 2, geste 2 ; D-105, point 3). Une ligne retirée ici reste dans l'application et à /confidentialite ;
   *  - `remplacer` : « ton iPhone » devient « ton téléphone », dans les deux lignes qui le disent ;
   *  - `ajouts` : deux lignes, chacune après la ligne de sa partie qui commence par `apres`. Les deux sont les mots de
   *    Juridique, mot pour mot (docs/etape-6/rapports/porte-web-juridique-pere.md, 23 décembre 2026) : celle du jeton dit
   *    tout ce que le navigateur garde (le jeton, les deux marques, de quoi finir une connexion avec Google), sans genre
   *    (D-011) ; celle du message nomme Google, seul service accepté (D-099). La carte d'accord ne change pas. */
  n6: Object.freeze({
    retirer: Object.freeze([
      Object.freeze({ partie: 'Ce qu’on compte', debut: 'Sur un Mac, où le jeu ne s’ouvre pas' }),
      Object.freeze({ partie: 'Où, et chez qui', debut: 'Elenchos s’installe depuis l’App Store.' }),
      Object.freeze({ partie: 'Où, et chez qui', debut: 'Quand Apple vérifie une version du jeu' }),
    ]),
    remplacer: Object.freeze({ de: 'ton iPhone', par: 'ton téléphone' }),
    ajouts: Object.freeze([
      Object.freeze({
        partie: 'Ce qui est gardé',
        apres: 'Si tu l’acceptes, l’adresse technique',
        ligne: 'Ton navigateur garde un jeton de connexion : un code qui te reconnaît, pour que tu n’aies pas à te reconnecter. « Me déconnecter » et « Tout effacer » l’effacent. Il garde aussi deux marques : l’une pour ne te proposer l’icône qu’une fois, l’autre pour savoir si le message de 18h peut arriver ici. Pendant une connexion avec Google, il garde dix minutes au plus de quoi la finir.',
      }),
      Object.freeze({
        partie: 'Où, et chez qui',
        apres: 'Le message de 18h passe par Apple',
        ligne: 'Dans un navigateur, le message de 18h passe par Google, qui achemine les messages de Chrome. Ce qui t’arrive ainsi est chiffré : Google ne peut pas le lire. Il voit seulement qu’un message d’Elenchos arrive, et quand.',
      }),
    ]),
  }),
});

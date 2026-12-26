// @ts-check
// Réglages, droits, effacement : l'onglet Moi de l'étape 2, les Réglages (5.7), N6 « Qui, durée, droits », N14 « Tout
// effacer », les trois réglages nouveaux (changer de pseudo, compter ses gestes, emporter ses données), « Signaler un
// problème », l'écran d'arrêt (`finDuTest`, l'ancien « Le test se termine le … », qui ne s'affiche que si le réglage
// FIN_DU_TEST est posé) (CONTRAT.md, 2.12 ; partie 9, point 11). Gardien : travail 2-9.
// Sources :
// - Réglages, N14, « Changer de pseudo », « Emporter mes données », le refus des mesures, la déconnexion : les mots
//   d'UX (`docs/etape-6/mots-etape2.md`, parties 16, 17 et 19 ; proposés, pas encore relus), réécrits pour la version
//   publique (D-075 ; UX, 21 décembre 2026 ; rapport docs/etape-6/rapports/sortie-mots.md) ;
// - 5.7 : les maquettes finales (« Recevoir le message de 18h », « Tes données »), en deux écrans (D-115, point 3 ;
//   mots-jeu-entier.md, partie 6.1) : « Réglages » et « Tes données ». Les intitulés « Message de 18h » et « Aide » ne
//   s'affichent plus, et leurs clés sont retirées ;
// - N6 : la version publique de Juridique, corrigée après Cohérence et le Vérificateur (`docs/etape-6/sortie/juridique.md`,
//   partie 2.1, mise à jour d'après docs/etape-6/rapports/sortie-juridique-confirmations.md), reportée telle quelle,
//   avec cinq retouches d'UX (liste : docs/etape-6/rapports/sortie-integration-application.md, partie 2). Trois sont de
//   clarté ou de genre et n'en changent pas le sens ; deux touchent un fait (« Pourquoi », 4e ligne ; « Qui voit quoi »,
//   6e ligne) : Juridique les a confirmées en les corrigeant, et 2.1 porte désormais les cinq retouches. Les lignes à
//   condition de Juridique : celle de « Quitter un cercle » est remplacée par la ligne de D-139 point 1, posée à
//   l'intégration 3 (mots-jeu-entier.md, 10.1) ; celle de TestFlight n'est jamais posée dans l'application, car le
//   relecteur de l'App Store la verrait : TestFlight informe lui-même ses testeurs, avis de Juridique du 22 décembre
//   2026, docs/etape-6/rapports/testflight-proches-juridique.md ; celle du Mac l'est (le jeu ne s'ouvre pas sur
//   Mac) ; « Signaler un problème » l'est (le lien est dans les Réglages) ; l'âge suit le réglage de
//   textes/age.js (15 ans, D-076, point 1). Le même texte est publié à `/confidentialite` (travail 2-10, qui
//   l'importe d'ici) ;
// - « Signaler un problème » : sortie/juridique.md, 2.3, point 5 (un e-mail vers le contact de N6, l'objet seul
//   rempli), mots d'UX (21 décembre 2026).
// - « Changer · Créer · Quitter » et ce qu'en lit VoiceOver : mots-jeu-entier.md, partie 6.1.

import { AGE_MINIMUM } from './age.js';

/** La ligne « Âge » de N6, selon le réglage d'âge (sortie/juridique.md, 2.1, « Âge » : une seule des trois). */
const LIGNE_AGE = Object.freeze({
  15: 'Il faut avoir 15 ans ou plus pour jouer. Dès 15 ans, tu peux donner ton accord sans tes parents.',
  16: 'Il faut avoir 16 ans ou plus pour jouer.',
  18: 'Il faut avoir 18 ans ou plus pour jouer.',
});

export const REGLAGES = Object.freeze({
  titre: 'Réglages',
  retourMoi: 'Moi',

  // La page principale a une seule forme, la même dans tous les états, sans les intitulés « Compte » et « Cercles »
  // (UX, reglages-qui-tiennent-ux.md, point 1 ; Juridique, reglages-qui-tiennent-juridique.md, 2).
  pseudo: 'Pseudo',
  /** « Connecté avec Apple » (CONTRAT.md, 2.12) devient « Connexion : Apple », sans marque de genre (D-011) ; sur la
   *  même rangée, « Me déconnecter » à droite (`deconnexion.lien`). `{voie}` : un des `voies`. */
  connexionVoie: 'Connexion : {voie}',
  voies: Object.freeze({ apple: 'Apple', google: 'Google', email: 'Code par e-mail' }),
  deconnexion: Object.freeze({
    lien: 'Me déconnecter',
    titre: 'Te déconnecter ?',
    texte: 'Sur cet iPhone, le jeu et le message de 18h s’arrêtent jusqu’à ta prochaine connexion. Rien n’est effacé.',
    confirmer: 'Me déconnecter',
    annuler: 'Annuler',
  }),

  /** La rangée des cercles (mots-jeu-entier.md, partie 6.1) : « Changer » ouvre la feuille « Tes cercles » (5.6),
   *  « Créer » mène à 5.1, « Quitter » à sa confirmation. VoiceOver lit `lu` ; à trois cercles, « Créer » est grisé, et
   *  VoiceOver lit `lu.creer` suivi de `CERCLES.mesCercles.troisAuPlus` (« Créer un cercle. Trois cercles au plus. »). */
  cerclesLiens: Object.freeze({
    changer: 'Changer',
    creer: 'Créer',
    quitter: 'Quitter',
    lu: Object.freeze({ changer: 'Changer de cercle', creer: 'Créer un cercle', quitter: 'Quitter un cercle' }),
  }),
  /** « Quitter un cercle » (mots-jeu-entier.md, partie 6.2 ; D-115, point 16 ; UX, reglages-qui-tiennent-ux.md,
   *  point 3 ; Juridique, reglages-qui-tiennent-juridique.md, 4) : avec plusieurs cercles, la feuille `choisir` ; puis la
   *  confirmation, sur un écran seul, dans cet ordre :
   *  - `titre` ;
   *  - `texte`, ou `texteVide` si le joueur est seul dans le cercle (point A) ;
   *  - la ligne des tempéraments du cercle (L'Original, Le Pont) ; au départ du dernier cercle, s'il tient Le Mesuré ou
   *    Le Tranché, `dernierTemperament(s)` à sa place, avec tous ceux qu'il tient, dans l'ordre de la règle 13 (point C) :
   *    elle remplace la ligne du cercle, elle ne s'y ajoute jamais ;
   *  - `invitations`, toujours (partie 17.9) ;
   *  - `garde` ou, pour le dernier cercle, `gardeSeul` ; seul dans le cercle, `gardeVide` ou `gardeSeulVide` : « Pour
   *    revenir… » serait faux, il ne reste rien où revenir (point A).
   *  « Seul » : la liste des membres de `POST /api/cercle/voir`, que l'écran lit déjà, ne contient que lui ; les membres
   *  en pause y sont (Juridique, 4). Plusieurs noms se joignent comme `enUneListe` (`REVELATION.avis.lu.et`). `texte` dit
   *  la réponse du porteur au point des titres (D-121 point 1 : ils quittent Moi ; le serveur le fait). Les lignes des
   *  points A et C se montrent depuis que le porteur les a retenus (D-121 points 2 et 3 ; ecrans/reglages.js,
   *  `QUITTER_POINT_A`, `QUITTER_POINT_C`). Après le départ, s'il reste un cercle, `fait` aux Réglages ; sinon 5.1, avec
   *  `CERCLES.nommer.apresQuitter`. */
  quitter: Object.freeze({
    choisir: 'Quel cercle quitter ?',
    titre: 'Quitter {nom} ?',
    texte: 'Tes réponses quittent ce cercle tout de suite. Ton visage en disparaît, sans message. Tes titres passés y restent, sous « un ancien membre », mais tu ne les verras plus dans Moi. Un Pas de Côté, lui, est effacé.',
    // Les réponses ne sont pas effacées : elles restent dans le compte et font le portrait (règle 4). « Avec tes
    // réponses » aurait été faux (Juridique, reglages-qui-tiennent-juridique.md, 4, bloquant).
    texteVide: 'Personne d’autre n’est dans ce cercle : il est effacé, avec ses titres. Tes réponses restent dans ton compte.',
    temperament: '{temperament} part avec ce cercle.',
    temperaments: '{temperaments} partent avec ce cercle.',
    dernierTemperament: '{temperament} part avec ton dernier cercle.',
    dernierTemperaments: '{temperaments} partent avec ton dernier cercle.',
    invitations: 'Tes invitations pour ce cercle ne marchent plus.',
    garde: 'Ton compte, ton portrait et tes autres cercles restent. Pour revenir, il faudra une nouvelle invitation.',
    gardeSeul: 'Ton compte et ton portrait restent. Pour revenir, il faudra une nouvelle invitation.',
    gardeVide: 'Ton compte, ton portrait et tes autres cercles restent.',
    gardeSeulVide: 'Ton compte et ton portrait restent.',
    confirmer: 'Quitter',
    annuler: 'Annuler',
    // Sans le nom du cercle (UX, reglages-repli-defi-expire-ux.md, « Avant tout repli », 1) : une ligne, quel que soit
    // le nom ; le nom était sur l'écran d'avant.
    fait: 'Tu as quitté le cercle.',
  }),

  // Le message de 18h, de notre côté (D-029) : l'interrupteur coupe ou rallume le message pour tous ses appareils.
  recevoirMessage: 'Recevoir le message de 18h',
  /** Les phrases du message de 18h dans les Réglages, plus courtes que celles d'Aujourd'hui (N10 garde les siennes ; UX,
   *  reglages-qui-tiennent-ux.md, points 1 et 2) :
   *  - `messageAccord` : la deuxième ligne de la rangée de l'interrupteur, tant que l'accord d'iOS n'a jamais été
   *    demandé ; VoiceOver la lit comme la description de l'interrupteur ;
   *  - `messageRefuse` : à la place de l'interrupteur, en petit, si l'accord a été refusé ; sans geste ;
   *  - `messageCarte` : la deuxième ligne de la rangée, à la place de `messageAccord`, si l'accord du compte n'est pas à
   *    jour (la nouvelle carte refusée) et l'interrupteur allumé ; jamais avec `messageAccord` ; pas un lien, pas de lien
   *    vers la carte ; la même dans Chrome, puisqu'elle ne nomme aucun appareil (UX, reglages-carte-refusee-ux.md ; ses
   *    mots, reglages-aucun-message-ux.md). */
  messageAccord: 'Pas de relance. Ton iPhone va te demander ton accord.',
  messageRefuse: 'Pas de message de 18h. Pour changer d’avis : Réglages de l’iPhone › Notifications › Elenchos.',
  // « du jeu » : le message d'arrivée d'un proche est coupé lui aussi tant que la carte attend (UX et Juridique,
  // reglages-aucun-message-ux.md, reglages-aucun-message-juridique.md).
  messageCarte: 'Aucun message du jeu tant que tu n’as pas accepté la nouvelle carte d’accord.',

  // « Tes données » : la ligne de la page principale, et le titre de la sous-page, mot pour mot (Juridique ;
  // mots-jeu-entier.md, partie 6.1) ; son retour reprend `titre`.
  tesDonnees: 'Tes données',
  /** La trace de la date d'arrêt sur la page principale, en valeur de la rangée « Tes données », seulement si la date
   *  est montrée (`duree`) : `{date}`, le jour et le mois seuls (« 30 septembre »), la date entière restant dans la
   *  sous-page. VoiceOver lit « Tes données, jusqu’au 30 septembre » (Juridique, reglages-qui-tiennent-juridique.md, 1). */
  donneesJusquAu: 'Jusqu’au {date}',
  droits: 'Qui, durée, droits',
  emporter: Object.freeze({
    lien: 'Emporter mes données',
    titre: 'Emporter mes données',
    texte: 'Un fichier lisible avec tout ce que le jeu garde de toi, tes réponses comprises. Range-le en lieu sûr.',
    bouton: 'Préparer le fichier',
  }),
  /** Le refus des mesures (D-066, point 3) : allumé par défaut ; éteint, le joueur refuse qu'on compte ses gestes. */
  mesures: Object.freeze({
    interrupteur: 'Compter mes gestes dans les totaux',
    allume: 'Des totaux sur ce que font les joueurs (qui a joué avant 18h, si le message est arrivé), jamais sur ce qu’ils répondent.',
    eteint: 'Tes gestes n’entrent plus dans aucun total. Ce qui avait déjà été compté reste, sans ton nom.',
  }),
  /** Les lignes de durée des Réglages (D-045). `dureeInactivite`, la version publique, est sur la sous-page « Tes
   *  données », sous la bascule des gestes (mots-jeu-entier.md, partie 6.1) ; elle
   *  n'est vraie que si l'effacement après 12 mois sans ouverture est construit dans l'année (sortie/juridique.md, 2.3,
   *  point 3). `duree` ne s'affiche que si le réglage FIN_DU_TEST est posé (le jeu s'arrête ce jour-là) : il ne doit pas
   *  l'être (D-075) ; s'il l'est, la ligne est la première de la sous-page « Tes données », sous son titre, à côté de
   *  « Emporter mes données », là où le joueur agit ; la page principale en garde la trace (`donneesJusquAu` ; UX,
   *  reglages-qui-tiennent-ux.md, point 1 ; Juridique, reglages-qui-tiennent-juridique.md, 1). */
  dureeInactivite: 'Si tu n’ouvres pas le jeu pendant 12 mois, ton compte est effacé.',
  duree: 'Elenchos s’arrête le {date}. Ensuite, tout est effacé.',
  toutEffacer: 'Tout effacer',

  /** « Signaler un problème » (sortie/juridique.md, 2.3, point 5 ; la ligne « Tes droits » de N6 y renvoie), sur la page
   *  principale, sans l'intitulé « Aide » (D-115, point 3) : une
   *  feuille qui montre l'adresse de contact de N6 ({contact}, `GET /api/droits`), à copier s'il n'y a pas d'application
   *  d'e-mail, et un bouton qui ouvre un e-mail vers elle. Seul l'objet est rempli : ni pseudo, ni réponse, ni
   *  identifiant. `objet` n'est pas affiché dans le jeu : il va tel quel dans l'e-mail. */
  signaler: Object.freeze({
    lien: 'Signaler un problème',
    titre: 'Signaler un problème',
    texte: 'Un pseudo, un nom de cercle, une erreur dans un texte : écris-nous.',
    adresse: 'Notre adresse : {contact}',
    ecrire: 'Écrire un e-mail',
    copier: 'Copier l’adresse',
    copiee: 'L’adresse est copiée.',
    objet: 'Elenchos : signalement',
  }),

  /** « Changer de pseudo » (P-03 a, E7). Le refus `pseudo_invalide` reprend la ligne du compte (textes/compte.js). */
  changerPseudo: Object.freeze({
    titre: 'Changer de pseudo',
    champ: 'Ton nouveau pseudo',
    texte: 'Il vaut pour tous tes cercles : tes proches t’y verront sous ce nom.',
    bouton: 'Changer',
    pris: '{pseudo} est déjà pris dans un de tes cercles. Choisis-en un autre.',
  }),

  /** N14 (mots-etape2.md, partie 16) : la confirmation, puis ce qui suit selon la voie et la révocation chez Apple. */
  effacer: Object.freeze({
    titre: 'Tout effacer ?',
    // D-139 point 3 (UX, tout-effacer-phrase-titres-ux.md ; modifie la lettre de D-117 point 1 g) : « Dans chaque
    // cercle » en tête, « tant que quelqu’un y est encore » (le cercle qu'il laisse vide part avec ses titres, D-121
    // point 2), et le Pas de Côté fondu dans le texte : la ligne à part n'existe plus. La même demi-phrase que la page
    // « Qui, durée, droits » (« Tes droits », 1re ligne) : « tant que quelqu’un y est encore », apostrophe comprise.
    texte: 'Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite. Ton visage disparaît de tes cercles, sans message. Dans chaque cercle, tes titres passés restent, sous « un ancien membre », tant que quelqu’un y est encore. Un Pas de Côté, lui, est effacé.',
    // Sans cercle (la liste que rend `GET /api/reglages` est vide) : la première phrase de `texte`, mot pour mot ; ni le
    // visage, ni les titres, ni le Pas de Côté (D-117 point 4 b ; droits-sans-cercle-ux.md, 1.2 ; Juridique, question 3).
    texteSansCercle: 'Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite.',
    copies: 'Les copies de secours de l’hébergeur s’effacent d’elles-mêmes en quatre semaines environ. Elles ne servent qu’en cas de panne.',
    apple: 'Apple va te demander de confirmer : cela retire aussi Elenchos de ton compte Apple. Si tu fermes sa fenêtre, tout est quand même effacé.',
    confirmer: 'Tout effacer',
    annuler: 'Annuler',
    fait: 'C’est effacé.',
    appleRevoque: 'Elenchos est aussi retiré de ton compte Apple.',
    appleNonRevoque: 'Elenchos reste dans les connexions de ton compte Apple, sans aucune donnée du jeu. Pour l’en retirer, ouvre les Réglages de l’iPhone et cherche « Se connecter avec Apple ».',
    google: 'Elenchos reste dans les connexions de ton compte Google, sans aucune donnée du jeu. Pour l’en retirer : myaccount.google.com, rubrique « Sécurité », puis les connexions aux applications tierces.',
    enDernier: 'Tu peux aussi supprimer l’application de ton iPhone.',
    fermer: 'Fermer',
    // Le refus faute de session (`non_connecte` : la connexion avait pris fin avant le toucher) : rien n'est effacé, et
    // l'écran de fin le dit, à la place de `fait`, avec le même « Fermer ». Mots d'UX, mot pour mot, les mêmes sur l'iPhone
    // et dans le navigateur (docs/etape-6/rapports/tout-effacer-session-morte.md, partie 2).
    rienEfface: 'Rien n’a été effacé.',
    sessionFinie: 'La connexion à ton compte avait pris fin : touche « J’ai déjà un compte » pour te reconnecter, puis de nouveau « Tout effacer ».',
    // Le même refus, après un envoi resté sans réponse (le réseau, ou une réponse perdue) : l'effacement a pu se faire, et
    // le refus ne prouve plus rien. L'écran a le titre, la phrase et « Fermer », rien d'autre : ni la révocation chez
    // Apple, ni les copies, ni « supprimer l'application » (revue de code de « Rien n'a été effacé », constat 1). Mots
    // d'UX, mot pour mot, pour Apple et Google, les mêmes sur l'iPhone et dans le navigateur
    // (docs/etape-6/rapports/tout-effacer-cas-incertain.md, partie 1).
    incertainTitre: 'On ne sait pas si c’est effacé.',
    incertainPhrase: 'Pour le savoir, touche « J’ai déjà un compte » : si le jeu ne trouve aucun compte, tout est effacé ; sinon, touche de nouveau « Tout effacer ».',
  }),

  /** L'écran d'arrêt (mots-etape2.md, partie 19, sans le test) : plein écran, une fois. C'est lui qui tient la promesse
   *  de N6 (« Si Elenchos s'arrête un jour, tout est effacé, et on te prévient dans le jeu au moins un mois avant ») :
   *  il doit donc venir dès le mois qui précède le jour FIN_DU_TEST (sortie/juridique.md, 2.3, point 1). Le moment est
   *  choisi par le serveur (`Etat.finDuTest`). Sans ce réglage, il ne s'affiche jamais (D-075). La dernière phrase de
   *  `texte`, et `duree` plus haut, sont de Juridique (sortie-juridique-confirmations.md, partie 4) ; le chemin suit les
   *  noms de l'application (l'onglet « Moi », la ligne « Réglages », la sous-page `tesDonnees`, la ligne `emporter.lien` :
   *  D-115, point 3). */
  finDuTest: Object.freeze({
    titre: 'Elenchos s’arrête le {date}',
    texte: 'Tu peux jouer jusqu’à la fin de ce jour-là. Ensuite, tout est effacé : ton compte, tes réponses, tes cercles. Tu n’as rien à faire. Pour garder une copie de tes données, emporte-les avant : Moi › Réglages › Tes données › Emporter mes données.',
    toutEffacer: 'Tout effacer dès maintenant',
    compris: 'Compris',
  }),

  /** « Qui, durée, droits » en pages (D-115, point 2 ; mots-jeu-entier.md, partie 10.5) : `sommaire`, le nom que VoiceOver
   *  lit de la rangée des onze titres (il ne s'affiche pas) ; `page`, « 1 sur 2 » sous le titre d'une partie qui prend
   *  plusieurs écrans. */
  droitsPages: Object.freeze({
    sommaire: 'Sommaire',
    page: '{n} sur {total}',
  }),

  /**
   * N6, « Qui, durée, droits », version publique (sortie/juridique.md, 2.1, corrigée après relecture) : {responsable},
   * {prenom} et {contact} sont les blancs de `GET /api/droits`. Les lignes du jeu entier (mots-jeu-entier.md, partie 10.1,
   * relue par Cohérence et par le Vérificateur), posées à l'intégration 3 avec « Quitter un cercle », chacune à sa
   * condition (partie 10.6). Restent au futur, et c'est juste : les totaux tirés des réponses (« Pourquoi », « Ce qu’on
   * compte »), que le jeu ne calcule pas encore, et le code par e-mail (« Ce qui est gardé »), tant que sa voie est
   * éteinte (partie 10.2). Le portrait du joueur, dans Moi depuis « Moi, réduit » (23 décembre 2026), est au présent
   * (D-077, point 9 ; premier-jour-juridique.md).
   * Les deux phrases de la voie e-mail (Scaleway, la demande de code gardée 24 heures) ne sont pas ici : rien ne passe
   * par Scaleway tant que la voie est éteinte. Elles s'ajoutent quand elle s'allume.
   */
  n6: Object.freeze({
    titre: 'Qui, durée, droits',
    enBref: Object.freeze([
      'Tes réponses révèlent tes opinions politiques. Seul ton cercle les voit, ainsi que le portrait qu’elles dessinent, selon les règles du jeu. Personne ne les vend, et aucune IA ne les reçoit.',
      'Elles sont gardées tant que ton compte existe. Tu peux tout effacer quand tu veux : Moi › Réglages › Tout effacer.',
      'Elenchos est publié à titre personnel par {responsable}. Une question : {contact}.',
    ]),
    sections: Object.freeze([
      Object.freeze({
        titre: 'Qui',
        lignes: Object.freeze([
          'Elenchos est un jeu gratuit, publié à titre personnel par {responsable}. C’est {prenom} qui décide de ce que deviennent tes données, et qui en répond. Contact : {contact}.',
          'Ce texte est aussi publié sur le site d’Elenchos : c’est la politique de confidentialité du jeu.',
          'Si un changement touche à l’usage de tes réponses, on te redemandera ton accord avant.',
          'Si Elenchos passe un jour à une association ou à une société, on te le dira avant, et on te redemandera ton accord.',
        ]),
      }),
      Object.freeze({
        titre: 'Pourquoi',
        lignes: Object.freeze([
          'Tes données ne servent qu’à ce qui suit, et à rien d’autre.',
          'Faire tourner le jeu. Pour tes réponses, c’est avec ton accord, donné sur la carte avant ta première réponse : sans cet accord, tu ne peux pas jouer. Ton compte, lui, est nécessaire pour te fournir le jeu.',
          'Protéger le jeu, et compter des gestes pour savoir s’il marche. Ces deux usages reposent sur notre intérêt légitime, c’est-à-dire un besoin raisonnable du jeu qui ne passe pas avant tes droits. Tu peux refuser qu’on compte tes gestes : Moi › Réglages › Tes données › Compter mes gestes dans les totaux.',
          // Retouche d'UX, confirmée et corrigée par Juridique (sortie-juridique-confirmations.md, partie 1) : « une
          // position nette sur au moins une des huit tensions du portrait » au lieu de « un portrait déjà net » (le
          // compte de D-052, point 2, porte sur « au moins un curseur net », pas sur un portrait entier ; « au moins
          // une », pour qu'on ne lise pas « sur une seule »).
          'Plus tard, quand les joueurs seront assez nombreux, deux sortes de totaux sans nom seront tirées des réponses, couvertes par ton accord. D’abord la part de « aucune de ces raisons » sur chaque texte, pour repérer un texte mal écrit. Ensuite, sur tous les joueurs à la fois, combien ont une position nette sur au moins une des huit tensions du portrait, un tempérament ou un Pas de Côté, pour régler les seuils du jeu. Ces totaux ne sont pas encore calculés.',
          // Jeu entier : la ligne de mots-jeu-entier.md, partie 10.1 (proposition de ce fichier, corrigée après
          // Cohérence) ; elle remplace la phrase de Juridique du premier jour.
          'Ton portrait est calculé par le jeu à partir de tes réponses : dès ton entrée, puis à chaque nouvelle réponse. Tes tempéraments et ton Pas de Côté, s’il y en a un, sont tirés eux aussi de tes réponses. Ton cercle voit ton portrait, tes tempéraments et ton Pas de Côté (voir « Qui voit quoi »). Ils ne servent qu’au jeu : aucune décision n’est prise à ton sujet à partir d’eux.',
          'Rien d’autre : tes données ne sont ni vendues, ni louées, ni utilisées pour de la publicité ou pour une autre activité. Elenchos n’a pas de publicité.',
        ]),
      }),
      Object.freeze({
        titre: 'Ce qui est gardé',
        lignes: Object.freeze([
          'Ton pseudo, et le nom de tes cercles.',
          // Au futur, comme le code par e-mail, absent de la 1.0 (D-075 ; sortie-juridique-confirmations.md, partie 2).
          // Le jour où la voie s'allume, cette ligne repasse au présent, avec les deux lignes de la voie e-mail (2.1).
          'Une empreinte de l’identifiant que donne Apple ou Google, ou, quand le code par e-mail arrivera, de ton adresse e-mail. Une empreinte est un code calculé à partir de cet identifiant : elle sert à te reconnaître, mais on ne peut pas en retrouver l’identifiant. L’adresse e-mail elle-même ne sera jamais gardée.',
          'Ton accord : sa date et la version de la carte.',
          // La marque de la carte refusée, qui coupe tout message du jeu (UX, reglages-aucun-message-ux.md, 3 ; confirmée
          // par Juridique, reglages-aucun-message-juridique.md, 2).
          'Si tu n’as pas accepté une nouvelle carte d’accord, une marque qui le dit, pour ne plus t’envoyer de message. Elle est effacée dès que tu acceptes la carte.',
          'Tes réponses (chiffrées), tes devinettes, tes points et tes titres du dimanche.',
          // « Déjà vu » (table vu : les six objets d'OBJETS_VU, barre pleine comprise ; sans heure) : Juridique, 23 décembre 2026.
          'Ce que tu as déjà vu, par exemple une révélation ou une annonce, pour ne pas te le montrer deux fois.',
          'Si tu as quitté un cercle : une marque qui le dit, sans dire lequel ni quand. Elle sert à te montrer les bons mots si tu n’es plus dans aucun cercle. Elle part dès que tu es de nouveau dans un cercle.',
          'Quand tu quittes un cercle, le jeu note aussi, à part, lequel et quel jour. Il garde cette note 35 jours : si une copie de secours sert après une panne, ton départ est refait.',
          'Le Sans-Faute si tu l’obtiens, tes tempéraments, ton Pas de Côté s’il y en a un, et les tensions sur lesquelles tes réponses sont nettes (sans leur sens).',
          'Si tu l’acceptes, l’adresse technique où ton iPhone reçoit le message de 18h.',
          'Ce que tu fais dans le jeu (quand tu joues, si le message est arrivé) sert aussi à des totaux, jamais ce que tu réponds.',
          'Jamais ton nom, ta photo, ta date de naissance, ta localisation ni ton numéro de téléphone.',
          'Si ton entrée s’arrête avant que ton compte soit créé, tes réponses sont effacées au bout de 7 jours, et tu peux les effacer toi-même avant.',
          'Si tu écris à {contact}, ton message et ton adresse restent dans cette boîte le temps de traiter ta demande, puis un an au plus, pour garder la trace de la réponse. Ils n’entrent jamais dans la base du jeu.',
        ]),
      }),
      Object.freeze({
        titre: 'Qui voit quoi',
        lignes: Object.freeze([
          'Le lendemain de ta réponse, des proches de ton cercle la voient sur une carte, sans ton nom, et essaient de deviner qu’elle est de toi. À 18h, ils découvrent si c’était toi.',
          // Retouche d'UX gardée : qui apprend quoi (D-024), sans « il ».
          'Si un proche te désigne sur une carte qui n’est pas la tienne, mais qui porte exactement ta réponse, la révélation lui dit que tu avais répondu la même chose.',
          'À 18h, ton cercle voit aussi la répartition des réponses du cercle sur le texte, c’est-à-dire combien ont choisi chaque position, sans les noms. Dans un petit cercle, elle peut laisser deviner qui a dit quoi, ou qui n’a pas répondu.',
          'Ton cercle voit si tu as déjà joué dans la journée, les titres du dimanche et Le Sans-Faute.',
          'Ton cercle voit aussi ton portrait : où tu te situes sur huit grandes tensions, par exemple entre sécurité et liberté, d’après les réponses de ton entrée et celles déjà révélées. Il voit aussi tes tempéraments, par exemple « souvent neutre » ou « souvent à contre-courant du cercle ». Et si une de tes réponses va nettement contre ton penchant habituel, il voit l’annonce d’un « Pas de Côté » sur ce texte.',
          'Dans Moi, ton portrait bouge dès ta réponse du jour. Pour ton cercle, il ne bouge qu’à la révélation de 18h, un ou deux jours plus tard. En le comparant d’un soir à l’autre, un proche attentif peut deviner de quel côté penchait une de tes réponses, et si ta raison allait dans le même sens, même si cette réponse ne lui a jamais été montrée.',
          'Dans Le Cercle, en touchant ton visage, un proche retrouve à tout moment celles de tes réponses déjà révélées qu’il avait attribuées à quelqu’un d’autre.',
          // Retouche d'UX, confirmée et corrigée par Juridique (sortie-juridique-confirmations.md, partie 1) : « cette
          // personne » (genre, D-011), l'invité devine avant de découvrir, « avant même » d'entrer dans le cercle.
          'Tes trois premières réponses : si tu es la première personne à rejoindre un cercle, la personne qui t’invite les devine à son tour, puis les découvre. Tant que le cercle a moins de trois membres, elle apprend aussi combien des siennes tu as trouvées. Quand tu invites quelqu’un, tu lui envoies les tiennes : cette personne les devine, puis les découvre, avant même d’entrer dans le cercle.',
          'Si tu es dans plusieurs cercles (trois au plus), chacun voit de toi ce que disent ces règles, séparément. Un cercle que tu rejoins voit aussi ce que tes réponses d’avant ton arrivée ont déjà dessiné. Rien n’est jamais additionné ni partagé entre deux cercles.',
          'Si tu quittes un cercle (Moi › Réglages › Quitter), tes réponses n’y apparaissent plus. Tes titres du dimanche et Le Sans-Faute y restent, sous « un ancien membre », tant que quelqu’un y est encore. Ils ne sont plus rattachés à ton compte : tu ne les vois plus dans Moi. Le Pas de Côté, lui, y est effacé. Si personne d’autre n’y était, le cercle est effacé, avec ses titres.',
          // « ou si la loi nous y oblige » : D-163, point 1 (Juridique, rapports/qui-duree-droits-scalingo-base-juridique.md).
          'Personne d’autre ne voit tes réponses. {prenom} a les clés du jeu, mais aucun écran ne lui montre une réponse. La base n’est ouverte que pour réparer une panne, pour une demande de ta part que tu ne peux pas faire toi-même dans le jeu, ou si la loi nous y oblige. On ne donne alors que ce qui est demandé.',
          'Ce que ton cercle a vu, il l’a vu : effacer ne l’enlève ni des mémoires ni des captures d’écran.',
          'Une capture de la révélation montre les réponses de tes proches : garde-la dans ton cercle.',
        ]),
      }),
      Object.freeze({
        titre: 'Ce qu’on compte',
        lignes: Object.freeze([
          'Des gestes, en totaux : combien ont fini leur entrée, combien ont joué avant 18h, si le message de 18h est arrivé, si les devinettes sont plus justes que le hasard. Jamais ce que tu réponds.',
          'Sur un Mac, où le jeu ne s’ouvre pas, l’application compte seulement qu’elle a été ouverte, sans rien garder de la personne.',
          'Ces totaux ne sont jamais publiés. {prenom} les lit, et peut en montrer certains aux assistants d’IA qui l’aident à construire le jeu : sans nom ni réponse, et jamais un total qui porte sur moins de dix gestes.',
          'Les totaux tirés des réponses (voir « Pourquoi ») ne seront calculés qu’au-dessus de 30 joueurs. Ils porteront sur tous les joueurs à la fois, jamais par cercle ni par personne, et ne seront jamais publiés. {prenom} pourra en montrer aux assistants d’IA qui l’aident à régler le jeu : des totaux seulement, sans nom ni réponse.',
          'Si tu refuses qu’on compte tes gestes (Moi › Réglages › Tes données › Compter mes gestes dans les totaux), ceux que tu feras ensuite n’entrent dans aucun total. Ce qui avait déjà été compté reste, sans ton nom.',
        ]),
      }),
      Object.freeze({
        titre: 'Combien de temps',
        lignes: Object.freeze([
          'Tes données sont gardées tant que ton compte existe. « Tout effacer » les efface tout de suite.',
          'Quand tu quittes un cercle, les tempéraments calculés dans ce cercle sont effacés ; quand tu n’es plus dans aucun cercle, tous tes tempéraments le sont. Si tu entres de nouveau dans un cercle, ils peuvent revenir : le jeu les recalcule le dimanche, d’après tes réponses.',
          'Si tu n’ouvres pas le jeu pendant 12 mois, ton compte est effacé, comme avec « Tout effacer ». Chaque ouverture remet le compteur à zéro.',
          'Si ton entrée s’arrête avant que ton compte soit créé : 7 jours. Une invitation vaut 7 jours.',
          'La trace de chaque message de 18h envoyé est gardée 7 jours. Il n’en reste ensuite qu’un total du jour, sans nom.',
          'Après un effacement, ou quand tu quittes un cercle, les copies de secours de l’hébergeur gardent l’état d’avant pendant quatre semaines environ. Si l’une d’elles sert après une panne, ton effacement ou ton départ est refait.',
          // Le limiteur de demandes (D-077, point 8 ; sortie-juridique-confirmations.md, partie 3) : « peut garder », car
          // avec une session ouverte il compte par session. « lui-même » : le journal de l'hébergeur, lui, garde l'adresse
          // (D-163, point 2 ; Juridique, rapports/qui-duree-droits-scalingo-base-juridique.md), comme la ligne qui suit.
          'Pour se protéger de qui envoie trop de demandes à la fois, le jeu peut garder en mémoire une empreinte de ton adresse internet, sans jamais l’écrire lui-même, ni dans la base ni ailleurs. Il l’oublie au plus tard un quart d’heure après le dernier échange entre ton iPhone et le jeu.',
          'L’hébergeur, lui, garde un an le journal des demandes que ton appareil envoie au jeu, avec ton adresse internet (voir « Où, et chez qui »). Il garde aussi un an le journal du jeu, qui ne contient ni ton adresse internet ni rien de ce que tu réponds ou écris.',
          'Les totaux de gestes, qui ne portent aucun nom, sont gardés sans limite. La durée des totaux tirés des réponses sera écrite ici avant leur premier calcul.',
          'Si Elenchos s’arrête un jour, tout est effacé, et on te prévient dans le jeu au moins un mois avant.',
        ]),
      }),
      Object.freeze({
        titre: 'Tes droits',
        lignes: Object.freeze([
          'Tout effacer, quand tu veux : Moi › Réglages › Tout effacer. C’est immédiat dans le jeu, et c’est aussi la façon de retirer ton accord. Tes titres du dimanche et Le Sans-Faute restent dans l’historique du cercle, sous « un ancien membre », tant que quelqu’un y est encore. Le Pas de Côté, lui, est effacé. Les copies de secours suivent (voir « Combien de temps »).',
          // Retouche d'UX gardée : les trois cas en phrases entières, et « 12 mois sans ouverture ». Coupée en deux avant
          // « Tu peux l’en retirer toi-même », sans changer un mot (D-115, point 2 ; Juridique,
          // qui-duree-droits-pages-juridique.md, 1.2, point 2) : entière, elle ne tiendrait pas sur un écran de l'iPhone SE.
          'Si ton compte passe par Apple, « Tout effacer » retire aussi Elenchos de ton compte Apple, quand tu confirmes dans la fenêtre d’Apple. Elenchos reste en revanche dans la liste des connexions de ton compte Apple ou Google, sans aucune donnée du jeu, si ton compte passe par Google, si tu fermes la fenêtre d’Apple, ou si ton compte est effacé après 12 mois sans ouverture.',
          'Tu peux l’en retirer toi-même : pour Apple, ouvre les Réglages de l’iPhone et cherche « Se connecter avec Apple » ; pour Google, myaccount.google.com, rubrique « Sécurité », puis les connexions aux applications tierces.',
          'Pour voir ou emporter tes données : Moi › Réglages › Tes données › Emporter mes données. Tu reçois un fichier lisible, et personne d’autre n’ouvre la base pour ça.',
          'Pour changer ton pseudo : Moi › Réglages › Pseudo.',
          'Pour signaler un pseudo, un nom de cercle ou une erreur dans un texte : Moi › Réglages › Signaler un problème.',
          'Pour toute autre demande, par exemple qu’on limite un usage de tes données, ou qu’on en arrête un autre que le compte de tes gestes : écris à {contact}. Réponse sous un mois. Comme le jeu ne garde pas ton adresse, on pourra te demander de montrer que le compte est bien le tien.',
          'Si ça ne va pas, tu peux te plaindre à la CNIL, l’autorité française de protection des données (cnil.fr).',
        ]),
      }),
      Object.freeze({
        titre: 'Où, et chez qui',
        lignes: Object.freeze([
          // Le journal de Scalingo, tel que Scalingo le décrit (D-163, point 2 ; Juridique,
          // rapports/qui-duree-droits-scalingo-base-juridique.md, corrigée après Cohérence, le Vérificateur et UX,
          // rapports/qui-duree-droits-ux.md). Trois lignes, pour que « répondre » et « jamais ce qu’elle a répondu » soient
          // sur le même écran (D-115, point 2). Vraies seulement avec la taille fixe des demandes et des réponses
          // (DECISIONS-TECHNIQUES.md, 1.18) : sans elle, la taille que le journal note pourrait trahir ce qui a été répondu.
          'Le jeu et tes données sont chez un hébergeur français, Scalingo, sur des serveurs en France. Il ne traite ces données que pour Elenchos, sur nos instructions, selon un contrat qui l’y oblige (RGPD, article 28).',
          'À part, et pour son propre compte, Scalingo garde un an un journal de chaque demande que ton appareil envoie au jeu. Il dit que la loi l’y oblige. Pour chaque demande, il note l’heure, ton adresse internet, le type de ton appareil (par exemple un iPhone) et des numéros de version de ses logiciels.',
          'Scalingo note aussi le nom de chaque demande, par exemple « répondre » ou « tout effacer », et des détails techniques, comme le temps que le jeu met à la traiter. Ce journal montre donc qu’une adresse internet a répondu à 9h12, jamais ce qu’elle a répondu. Il ne contient ni tes réponses, ni tes devinettes, ni ton pseudo, ni le nom de tes cercles. Ni toi ni nous ne pouvons l’effacer, même avec « Tout effacer ».',
          // Retouche d'UX gardée : une seule phrase, la liste après les deux-points (le fond est celui de Juridique).
          'Elenchos s’installe depuis l’App Store. Comme pour toute application, Apple sait que tu l’as téléchargée. Il donne à {prenom} des chiffres d’ensemble, sans nom : le nombre de téléchargements et, pour les seules personnes qui ont accepté dans les réglages de leur iPhone de partager leurs données d’analyse avec les développeurs, l’utilisation et les plantages.',
          'Le message de 18h passe par Apple, sans tes réponses. L’annonce de ton arrivée, faite à la personne qui t’invite, cite ton pseudo, jamais ton score ; Apple peut la lire.',
          'Pour te connecter, une fenêtre d’Apple ou de Google s’ouvre : c’est elle qui te demande ton mot de passe, jamais Elenchos. Elle ne nous donne qu’un identifiant, jamais ton adresse e-mail ni ton nom. Apple ou Google savent alors que tu as un compte Elenchos et quand tu t’y connectes, jamais ce que tu réponds.',
          'Ces deux sociétés sont américaines. Ce passage hors d’Europe repose sur la décision de la Commission européenne du 10 juillet 2023, qui reconnaît le cadre de protection des données entre l’Union européenne et les États-Unis.',
          'Quand Apple vérifie une version du jeu, la personne de chez Apple joue dans un cercle inventé, avec des membres et des réponses inventés : elle ne voit jamais un vrai cercle.',
          'Aucune de tes réponses, ni rien qui porte ton nom, ne va à une IA. Ni vente, ni publicité.',
        ]),
      }),
      Object.freeze({
        titre: 'Âge',
        lignes: Object.freeze([LIGNE_AGE[AGE_MINIMUM]]),
      }),
      Object.freeze({
        titre: 'Les textes',
        lignes: Object.freeze([
          'Les textes, les votes et les noms des députés viennent des données publiques de l’Assemblée nationale. Elenchos n’est pas lié à l’Assemblée nationale.',
          'Les résumés et les raisons sont rédigés avec une IA, d’après le texte et les débats. Les raisons reprennent des arguments prononcés pendant les débats.',
          'Une erreur ? Un député cité veut répondre ? Écris à {contact} : chaque erreur confirmée est corrigée, et la correction est datée.',
        ]),
      }),
      Object.freeze({
        titre: 'Mentions légales',
        lignes: Object.freeze([
          'Éditeur et responsable de la publication : {responsable}, à titre personnel et non professionnel. Contact : {contact}.',
          'Hébergeur : Scalingo SAS, 13 rue Jacques Peirotes, 67000 Strasbourg, France (RCS Strasbourg 808 665 483).',
        ]),
      }),
    ]),
    /** Les blancs ne sont pas encore réglés chez l'hébergeur (`indisponible`) : le texte ne s'affiche pas à moitié
     *  (proposé par Juridique, sortie/juridique.md, 2.1). */
    indisponible: 'Cette page n’est pas encore prête. Réessaie dans un moment.',
    /** La garde de la fabrication (CONTRAT.md, 1.6), levée le 21 décembre 2026 : la mise en forme d'UX est faite, la
     *  version corrigée de Juridique y est reportée, et l'ensemble a passé la relecture (Cohérence, puis le
     *  Vérificateur ; seconde revue de code, F1). La clé reste : le serveur exige un texte (src/serveur/pages.ts). */
    miseEnFormeUX: 'Faite le 21 décembre 2026, relue par Cohérence et le Vérificateur.',
  }),
});

// @ts-check
// Réglages, droits, effacement : l'onglet Moi de l'étape 2, les Réglages (5.7), N6 « Qui, durée, droits », N14 « Tout
// effacer », les trois réglages nouveaux (changer de pseudo, compter ses gestes, emporter ses données), « Le test se
// termine le … » (CONTRAT.md, 2.12 ; partie 9, point 11). Gardien : travail 2-9.
// Sources :
// - Réglages, N14, « Changer de pseudo », « Emporter mes données », le refus des mesures, la déconnexion, « Le test se
//   termine le … » : les mots d'UX (`docs/etape-6/mots-etape2.md`, parties 16, 17 et 19 ; proposés, pas encore relus) ;
// - 5.7 : les maquettes finales (« Message de 18h », « Recevoir le message de 18h », « Tes données ») ;
// - N6 : le texte de Juridique (`docs/etape-6/contenu-test.md`, annexe), complété par Juridique au travail 2-9 (CONTRAT.md,
//   partie 9, point 4 : la révocation chez Apple et ses chemins, l'iPad, la fenêtre d'Apple ou de Google, la publication
//   en ligne), avec les retouches de genre et de chemins demandées par UX (mots-etape2.md, partie 20). Sa mise en forme
//   par UX reste à faire : `miseEnFormeUX` porte la marque, pour que la fabrication pour TestFlight refuse de partir
//   d'ici là (CONTRAT.md, 1.6). Le même texte est publié à `/confidentialite` (travail 2-10, qui l'importe d'ici).
// Retiré : `quitter` (« Quitter un cercle » vient avec l'étape 3, et ses mots avec lui).

export const REGLAGES = Object.freeze({
  titre: 'Réglages',
  retourMoi: 'Moi',

  // La rubrique « Compte » (mots-etape2.md, partie 17).
  compte: 'Compte',
  pseudo: 'Pseudo',
  /** « Connecté avec Apple » (CONTRAT.md, 2.12) devient « Connexion : Apple », sans marque de genre (D-011). */
  connexion: 'Connexion',
  voies: Object.freeze({ apple: 'Apple', google: 'Google', email: 'Code par e-mail' }),
  deconnexion: Object.freeze({
    lien: 'Me déconnecter',
    titre: 'Te déconnecter ?',
    texte: 'Sur cet iPhone, le jeu et le message de 18h s’arrêtent jusqu’à ta prochaine connexion. Rien n’est effacé.',
    confirmer: 'Me déconnecter',
    annuler: 'Annuler',
  }),

  cercles: 'Cercles',

  // Le message de 18h, de notre côté (D-029) : l'interrupteur coupe ou rallume le message pour tous ses appareils.
  messageDe18h: 'Message de 18h',
  recevoirMessage: 'Recevoir le message de 18h',

  // La rubrique « Tes données ».
  tesDonnees: 'Tes données',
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
  /** Pendant le test, cette ligne remplace celle des 12 mois (D-045), sans objet d'ici là (D-061, point 2). */
  duree: 'Tout est effacé à la fin du test, le {date}.',
  toutEffacer: 'Tout effacer',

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
    texte: 'Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite. Ton visage disparaît de tes cercles, sans message. Tes titres du dimanche y restent, sous « un ancien membre ».',
    // À partir de l'étape 3, quand le badge existe : à placer après `texte`.
    pasDeCote: 'Si tu as un Pas de Côté, il est effacé.',
    copies: 'Les copies de secours de l’hébergeur s’effacent d’elles-mêmes en quatre semaines environ. Elles ne servent qu’en cas de panne.',
    apple: 'Apple va te demander de confirmer : cela retire aussi Elenchos de ton compte Apple. Si tu fermes sa fenêtre, tout est quand même effacé.',
    confirmer: 'Tout effacer',
    annuler: 'Annuler',
    fait: 'C’est effacé.',
    appleRevoque: 'Elenchos est aussi retiré de ton compte Apple.',
    appleNonRevoque: 'Elenchos reste dans les connexions de ton compte Apple, sans aucune donnée du jeu. Pour l’en retirer, ouvre les Réglages de l’iPhone et cherche « Se connecter avec Apple ».',
    google: 'Elenchos reste dans les connexions de ton compte Google, sans aucune donnée du jeu. Pour l’en retirer : myaccount.google.com, rubrique « Sécurité », puis les connexions aux applications tierces.',
    enDernier: 'Tu peux aussi supprimer l’application de ton iPhone, et arrêter le test dans TestFlight.',
    fermer: 'Fermer',
  }),

  /** « Le test se termine le … » (mots-etape2.md, partie 19) : plein écran, une fois, la dernière semaine du test. */
  finDuTest: Object.freeze({
    titre: 'Le test se termine le {date}',
    texte: 'Merci de tester Elenchos. À la fin de ce jour-là, tout est effacé : ton compte, tes réponses, tes cercles. Tu n’as rien à faire.',
    toutEffacer: 'Tout effacer dès maintenant',
    compris: 'Compris',
  }),

  /**
   * N6, « Qui, durée, droits » : {responsable}, {prenom} et {contact} sont les blancs de `GET /api/droits`.
   * Les phrases sur la voie e-mail (la durée du code, et la trace de l'envoi chez Scaleway, dont la durée est à vérifier)
   * ne sont pas ici : rien ne passe par Scaleway tant que la voie est éteinte. Elles s'ajoutent quand elle s'allume.
   */
  n6: Object.freeze({
    titre: 'Qui, durée, droits',
    enBref: Object.freeze([
      'Tes réponses révèlent tes opinions politiques. Seul ton cercle les voit, selon les règles du jeu. Personne ne les vend, et aucune IA ne les reçoit.',
      'Elles sont gardées tant que ton compte existe, et au plus jusqu’à la fin du test. Tu peux tout effacer quand tu veux : Moi › Réglages › Tout effacer.',
      'Une question : {contact}.',
    ]),
    sections: Object.freeze([
      Object.freeze({
        titre: 'Qui',
        lignes: Object.freeze([
          'Elenchos est un jeu en test, tenu à titre personnel par {responsable}. C’est lui qui décide de ce que deviennent tes données, et qui en répond. Contact : {contact}.',
          'Ce texte est aussi publié sur le site d’Elenchos : c’est la politique de confidentialité du jeu.',
        ]),
      }),
      Object.freeze({
        titre: 'Pourquoi',
        lignes: Object.freeze([
          'Tes réponses servent à faire tourner le jeu, avec ton accord, donné sur la carte avant ta première réponse. Sans cet accord, tu ne peux pas jouer.',
          'Ton compte sert à te reconnaître d’un jour à l’autre : il est nécessaire pour te fournir le jeu.',
          'La sécurité du jeu et le compte des gestes reposent sur notre intérêt légitime, c’est-à-dire un besoin raisonnable du jeu qui ne passe pas avant tes droits : protéger le jeu, et savoir s’il marche. Tu peux refuser qu’on compte tes gestes : Moi › Réglages › Compter mes gestes.',
        ]),
      }),
      Object.freeze({
        titre: 'Ce qui est gardé',
        lignes: Object.freeze([
          'Ton pseudo.',
          'Une empreinte de ton adresse e-mail, ou de l’identifiant que donne Apple ou Google. Une empreinte est un code calculé à partir de l’adresse : il sert à te reconnaître, mais on ne peut pas en retrouver l’adresse. L’adresse elle-même n’est pas gardée.',
          'Ton accord : sa date et la version de la carte.',
          'Tes réponses (chiffrées), tes devinettes, tes titres du dimanche, et Le Sans-Faute si tu l’obtiens.',
          'Tes tempéraments, ton Pas de Côté s’il y en a un, et les tensions sur lesquelles tes réponses sont nettes (sans leur sens).',
          'Si tu l’acceptes, l’adresse technique où ton iPhone reçoit le message de 18h.',
          'Ce que tu fais dans le jeu (quand tu joues, si le message est arrivé) sert aussi à des totaux, jamais ce que tu réponds.',
          'Jamais ton nom, ta photo, ta date de naissance ni ton numéro de téléphone.',
          'Si tu t’arrêtes avant de créer ton compte, tes réponses sont effacées au bout de 7 jours, et tu peux les effacer toi-même avant.',
        ]),
      }),
      Object.freeze({
        titre: 'Qui voit quoi',
        lignes: Object.freeze([
          'Le lendemain de ta réponse, des proches de ton cercle la voient sur une carte, sans ton nom, et essaient de deviner qu’elle est de toi. À 18h, ils découvrent si c’était toi.',
          'Si un proche te désigne alors que vous aviez donné exactement la même réponse, il l’apprend aussi.',
          'À 18h, ton cercle voit aussi la répartition des réponses du cercle sur le texte, c’est-à-dire combien ont choisi chaque position, sans les noms. Dans un petit cercle, elle peut laisser deviner qui a dit quoi, ou qui n’a pas répondu.',
          'Ton cercle voit si tu as déjà joué dans la journée, et les titres du dimanche.',
          'Ton cercle voit ton portrait : où tu te situes sur huit grandes tensions, par exemple entre sécurité et liberté, d’après tes réponses déjà révélées. Il voit aussi tes tempéraments, par exemple « souvent neutre » ou « souvent à contre-courant du cercle ». Et si une de tes réponses va nettement contre ton penchant habituel, il voit l’annonce d’un « Pas de Côté » sur ce texte.',
          'Tes trois premières réponses : si tu es la première personne à rejoindre un cercle, la personne qui t’invite les devine à son tour, puis les découvre. Tant que le cercle a moins de trois membres, elle apprend aussi combien des siennes tu as trouvées. Quand tu invites quelqu’un, tu lui envoies les tiennes : il les découvre avant d’entrer dans le cercle.',
          'Si tu es dans plusieurs cercles (trois au plus), chacun voit la même chose de toi, séparément. Rien n’est jamais additionné ni partagé entre deux cercles.',
          'Personne d’autre ne voit tes réponses. {prenom} a les clés du jeu, mais aucun écran ne lui montre une réponse.',
          'Ce que ton cercle a vu, il l’a vu : effacer ne l’enlève ni des mémoires ni des captures d’écran.',
        ]),
      }),
      Object.freeze({
        titre: 'Ce qu’on compte',
        lignes: Object.freeze([
          'Des gestes, en totaux : combien ont fini leur entrée, combien ont joué avant 18h, si le message de 18h est arrivé, si les devinettes sont plus justes que le hasard. Jamais ce que tu réponds. Sur un iPad ou un Mac, où le jeu ne s’ouvre pas, l’application compte seulement qu’elle a été ouverte, sans rien garder de la personne.',
          'Ces totaux ne sont jamais publiés. {prenom} les lit. Il peut en montrer certains aux assistants d’IA qui l’aident à construire le jeu, sans nom ni réponse, et jamais un total qui porte sur moins de dix gestes. Les compteurs par testeur d’Apple (installations, ouvertures, plantages) ne sont pas des totaux : {prenom} ne s’en sert que pour réparer le jeu, et ne les montre jamais aux assistants d’IA.',
          'Si tu refuses qu’on compte tes gestes (Moi › Réglages › Compter mes gestes), ceux que tu feras ensuite n’entrent dans aucun total. Ce qui avait déjà été compté reste, sans ton nom.',
        ]),
      }),
      Object.freeze({
        titre: 'Combien de temps',
        lignes: Object.freeze([
          'Tes données sont gardées tant que ton compte existe, et au plus jusqu’à la fin du test. À la fin du test, tout est effacé. On te préviendra dans le jeu une semaine avant.',
          'Une invitation vaut 7 jours.',
          'Après un effacement, les copies de secours de l’hébergeur disparaissent en quatre semaines environ. Si l’une d’elles sert après une panne, ton effacement est refait.',
          'L’hébergeur garde aussi, de son côté, une trace technique des connexions pendant un an (voir « Où, et chez qui »).',
          'À la fin du test, {prenom} retire les testeurs de TestFlight et efface leurs retours, autant qu’Apple le permet.',
        ]),
      }),
      Object.freeze({
        titre: 'Tes droits',
        lignes: Object.freeze([
          'Tout effacer, quand tu veux : Moi › Réglages › Tout effacer. C’est immédiat dans le jeu. Tes titres du dimanche et Le Sans-Faute restent dans l’historique du cercle, sous « un ancien membre ». Le Pas de Côté, lui, est effacé. C’est aussi la façon de retirer ton accord. Les copies de secours suivent (voir « Combien de temps »).',
          'Si ton compte passe par Apple, « Tout effacer » retire aussi Elenchos de ton compte Apple, quand tu confirmes dans la fenêtre d’Apple. Sinon, si ton compte passe par Google, ou si tout est effacé à la fin du test, Elenchos reste dans la liste des connexions de ton compte Apple ou Google, sans aucune donnée du jeu. Tu peux l’en retirer toi-même : pour Apple, ouvre les Réglages de l’iPhone et cherche « Se connecter avec Apple » ; pour Google, myaccount.google.com, rubrique « Sécurité », puis les connexions aux applications tierces.',
          'Pour voir ou emporter tes données : Moi › Réglages › Emporter mes données. Tu reçois un fichier lisible, et personne d’autre n’ouvre la base pour ça.',
          'Pour changer ton pseudo : Moi › Réglages › Pseudo.',
          'Pour toute autre demande (qu’on limite un usage de tes données, ou qu’on en arrête un autre que le compte de tes gestes) : écris à {contact}. Réponse sous un mois. Comme le jeu ne garde pas ton adresse, on pourra te demander de montrer que le compte est bien le tien.',
          'Si ça ne va pas, tu peux te plaindre à la CNIL (cnil.fr).',
        ]),
      }),
      Object.freeze({
        titre: 'Où, et chez qui',
        lignes: Object.freeze([
          'Le jeu et tes données sont chez un hébergeur français, Scalingo. Il garde, de son côté, une trace technique des connexions pendant un an (probablement l’adresse internet et l’heure : il ne décrit pas ce qu’elle contient). Ni toi ni nous ne pouvons l’effacer. Elle ne contient aucune de tes réponses.',
          'Le message de 18h passe par Apple, sans tes réponses. L’annonce de ton arrivée, faite à la personne qui t’invite, cite ton pseudo, jamais ton score ; Apple peut la lire.',
          'Pour te connecter, une fenêtre d’Apple ou de Google s’ouvre : c’est elle qui te demande ton mot de passe, jamais Elenchos. Elle ne nous donne qu’un identifiant, jamais ton adresse e-mail ni ton nom. Apple ou Google savent alors que tu as un compte Elenchos et quand tu t’y connectes, jamais ce que tu réponds.',
          'Ces deux sociétés sont américaines : ce passage hors d’Europe repose sur la décision de la Commission européenne du 10 juillet 2023, qui reconnaît le cadre de protection des données entre l’Union européenne et les États-Unis.',
          'Le jeu s’installe avec TestFlight, l’outil de test d’Apple. Apple sait que tu testes Elenchos. Il montre à {prenom}, pour chaque testeur, l’installation, les ouvertures et les plantages. Jamais tes réponses. Ce que tu envoies avec le bouton de retour de TestFlight passe par Apple : n’y mets pas de capture qui montre des réponses.',
          'Avant d’ouvrir le test, Apple fait vérifier le jeu par une personne de chez lui. Elle joue dans un cercle inventé, avec des membres et des réponses inventés : elle ne voit jamais un vrai cercle.',
          'Aucune de tes réponses, ni rien qui porte ton nom, ne va à une IA. Ni vente, ni publicité.',
        ]),
      }),
      Object.freeze({
        titre: 'Âge',
        lignes: Object.freeze(['Il faut avoir 15 ans ou plus. Dès 15 ans, tu peux donner ton accord sans tes parents.']),
      }),
      Object.freeze({
        titre: 'Les textes',
        lignes: Object.freeze(['Les résumés et les raisons sont rédigés avec une IA, d’après le texte et les débats. Une erreur ? Écris à {contact}.']),
      }),
    ]),
    /** Les blancs ne sont pas encore réglés chez l'hébergeur (`indisponible`) : le texte ne s'affiche pas à moitié. */
    indisponible: 'A_ECRIRE',
    /** La mise en forme d'UX (contenu-test.md, annexe, N6 : « forme à faire par UX ») : à retirer quand elle est faite. */
    miseEnFormeUX: 'A_ECRIRE',
  }),
});

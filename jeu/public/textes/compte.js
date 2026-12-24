// @ts-check
// Le compte et la connexion, l'écran Rejoindre : écrans 1.8 (N7), 1.9, N15 (second moment), « Retrouver ton compte »,
// Rejoindre, la ligne « Défi de {pseudo} à finir › », « Effacer mes réponses » (CONTRAT.md, 2.5). Gardien : travail 2-3.
// Sources : `docs/etape-6/mots-etape2.md` (UX, 20 décembre 2026, proposé, pas encore relu), parties 1 b, 2 b, 5, 6, 7,
// 8, 11 et 18 ; l'annexe d'UX de contenu-test.md (N7, N15 ; D-061) ; D-049 (« Pourquoi Elenchos ? ») et
// histoire-du-nom.md (sa mise en forme) ; la maquette 1.8 (D-014 : le champ « E-mail », « Recevoir mon code ») ;
// CONTRAT.md, parties 6 et 11 (l'écran du code) ; les mots de l'étape 1 (connexion avec Apple).
// Aucun mot pour la feuille de Google : UX la veut privée et sans texte avant elle (mots-etape2.md, partie 8) ; c'est un
// réglage de l'appel (`privee`, ecrans/compte.js), pas un mot.

export const COMPTE = Object.freeze({
  /** N7 (1.8 redessiné) : la phrase d'entrée, lue la première (mots-etape2.md, 7.1), pour un invité puis le créateur. */
  pourquoi: Object.freeze({
    invite: 'Pour que {pseudo} sache que c’était toi, et retrouver tes réponses demain.',
    createur: 'Pour retrouver tes réponses demain, et que tes proches sachent que c’est toi.',
  }),
  champPseudo: 'Ton pseudo',
  aidePseudo: 'Tes proches te verront sous ce nom.',
  pseudoPris: '{pseudo} est déjà pris dans ce cercle. Choisis-en un autre.',
  /** `pseudo_invalide`, sous le champ (mots-etape2.md, 11 a) : sur 1.8 et sur Rejoindre. */
  pseudoInvalide: 'Ce pseudo ne convient pas : 24 caractères au plus, sans les signes @ / : < >.',
  /** Au-dessus des voies, pour être lue avant le toucher (règle 4 de Juridique ; mots-etape2.md, 7.3). */
  comptePerso: 'Connecte-toi avec ton compte personnel, pas celui du travail ou de l’école.',
  voies: Object.freeze({
    // Apple n'accepte que ses intitulés (règles de présentation de « Se connecter avec Apple »).
    apple: 'Continuer avec Apple',
    google: 'Continuer avec Google',
    email: 'Recevoir un code par e-mail',
  }),

  /** Le texte du nom, à la création du compte seulement, sous les voies, après un filet (D-049, proposition A ; sa
   *  place : mots-etape2.md, partie 7 ; sa mise en forme : histoire-du-nom.md, deux paragraphes). */
  nom: Object.freeze({
    titre: 'Pourquoi Elenchos ?',
    grec: 'ἔλεγχος',
    paragraphes: Object.freeze(/** @type {const} */ ([
      'Elenchos, en grec, c’est l’examen de Socrate : questionner pour mettre à l’épreuve ce qu’on croit savoir.',
      'Ici, tu mets à l’épreuve ce que tu crois savoir de tes proches. Chaque jour, tu devines. À 18h, le cercle découvre qui avait dit quoi.',
    ])),
  }),

  /** « Retrouver ton compte » : l'écran du compte en connexion, depuis « Me connecter » (N1, N13, 5.14 ; mots-etape2.md,
   *  11 b). Ni pseudo, ni « Pourquoi Elenchos ? ». */
  retrouver: Object.freeze({
    titre: 'Retrouver ton compte',
    texte: 'Connecte-toi par la même voie que la première fois.',
  }),

  /** La voie e-mail, avant le code : le champ et le bouton de la maquette 1.8 (D-014). */
  adresse: Object.freeze({
    champ: 'E-mail',
    recevoir: 'Recevoir mon code',
    // `adresse_invalide`, sous le champ (CONTRAT.md, partie 6 : « mots : UX » ; UX, 21 décembre 2026).
    invalide: 'Cette adresse ne semble pas juste. Vérifie-la.',
  }),

  /** 1.9 : l'écran du code (CONTRAT.md, partie 11 ; N7). Sans « Plus tard » : le jeu attend le code (D-058). */
  code: Object.freeze({
    envoyeA: 'Code envoyé à {adresse}',
    envoye: 'Code envoyé',
    renvoyer: 'Renvoyer le code',
    nouveauEnvoye: 'Nouveau code envoyé.',
    rienRecu: 'Rien reçu ? Regarde dans les indésirables.',
    faux: 'Ce n’est pas le bon code. Vérifie les six chiffres.',
    expire: 'Ce code a expiré. Demande un nouveau code.',
    tropEssais: 'Trop d’essais. Demande un nouveau code.',
    tropDeCodes: 'Trop de codes demandés pour cette adresse. Réessaie dans un quart d’heure.',
  }),

  /** La connexion (mots d'UX de l'étape 1 ; CONTRAT.md, 2.5 et partie 6 ; mots-etape2.md, 8 et 11 c). */
  connexion: Object.freeze({
    expiree: 'La connexion à ton compte a pris trop de temps. Il suffit de recommencer.',
    // Version publique (D-075) : on peut aussi entrer en créant son cercle (textes/accueil.js, `creer`). `compteInconnu`
    // se lit sur l'accueil, sous « Créer mon cercle » (Apple seule voie, depuis N13) ; `compteInconnuVoie`, sur
    // « Retrouver ton compte », où « Créer mon cercle » apparaît alors sous la phrase (ecrans/compte.js).
    compteInconnu: 'Aucun compte Elenchos n’est lié à ce compte Apple. Pour commencer, touche « Créer mon cercle », ou le lien d’invitation qu’un proche t’a envoyé.',
    /** `compte_inconnu`, dès que deux voies existent (mots-etape2.md, 11 c). {voie} : « Apple » ou « Google ». */
    compteInconnuVoie: 'Aucun compte Elenchos n’est lié à ce compte {voie}. Tu as peut-être utilisé une autre voie la première fois. Sinon, pour commencer, touche « Créer mon cercle », ou le lien d’invitation qu’un proche t’a envoyé.',
    nomsDesVoies: Object.freeze({ apple: 'Apple', google: 'Google' }),
    echouee: 'La connexion à ton compte n’a pas abouti. Tu peux recommencer.',
    // Le refus d'un compte Google d'organisation (P-41 ; règle 4 de Juridique).
    compteOrganisation: 'Ce compte Google est celui de ton travail ou de ton école : l’organisation pourrait voir que tu joues. Choisis un compte personnel, ou Apple.',
    // Le joueur a refusé chez Google, ou Google a refusé.
    refusFournisseur: 'La connexion avec Google n’a pas abouti. Tu peux recommencer, ou choisir Apple.',
  }),

  /** N15, second moment : le cercle s'est rempli pendant l'entrée (CONTRAT.md, partie 11). La dernière ligne, pour un
   *  joueur provisoire seulement ; sous elle, « Les effacer maintenant » (mots-etape2.md, partie 18). */
  complet: Object.freeze({
    titre: 'Ce cercle est complet',
    texte: 'Le cercle de {pseudo} s’est rempli pendant que tu jouais. Dix membres, c’est le maximum : tu ne peux pas y entrer.',
    effaceesDans7Jours: 'Tes réponses sont effacées dans 7 jours.',
    lesEffacer: 'Les effacer maintenant',
  }),

  /** « Effacer mes réponses » et sa confirmation (mots-etape2.md, partie 18), pour un joueur provisoire. */
  effacer: Object.freeze({
    lien: 'Effacer mes réponses',
    titre: 'Effacer tes réponses ?',
    invite: 'Tes réponses aux trois textes et tes paris sont effacés tout de suite. Ce lien ne servira plus.',
    createur: 'Tes réponses aux trois textes sont effacées tout de suite. Ce lien ne servira plus.',
    /** Le créateur entré par « Créer mon cercle », sans lien (version publique, D-075 ; UX, 21 décembre 2026). */
    createurSansLien: 'Tes réponses aux trois textes sont effacées tout de suite.',
    effacer: 'Effacer',
    annuler: 'Annuler',
    fait: 'C’est effacé.',
    apres: 'Tu peux aussi supprimer l’application de ton iPhone.',
    fermer: 'Fermer',
    // Le refus faute de session (`non_connecte` : la session provisoire avait pris fin avant le toucher) : rien n'est
    // effacé, et l'écran de fin le dit, à la place de `fait`, avec le même « Fermer ». Le joueur provisoire n'a pas de
    // compte où se reconnecter : la phrase ne le lui demande pas. Mots d'UX, mot pour mot, les mêmes sur l'iPhone et dans
    // le navigateur (docs/etape-6/rapports/tout-effacer-session-morte.md, partie 2).
    rienEfface: 'Rien n’a été effacé.',
    effaceesQuandMeme: 'Tes réponses s’effacent quand même d’elles-mêmes au bout de 7 jours : tu n’as rien à faire.',
    // Le même refus, après un envoi resté sans réponse : l'effacement a pu se faire. Le joueur provisoire ne peut pas le
    // vérifier, et n'en a pas besoin : les deux cas finissent par un effacement (revue de code de « Rien n'a été
    // effacé », constat 1). Mots d'UX, mot pour mot, sur ses trois entrées
    // (docs/etape-6/rapports/tout-effacer-cas-incertain.md, partie 1).
    incertainTitre: 'C’est effacé, ou ça le sera.',
    incertainPhrase: 'Si ce n’est pas déjà fait, tes réponses s’effacent d’elles-mêmes au bout de 7 jours : tu n’as rien à faire.',
  }),

  /** Rejoindre (règle 15 ; mots-etape2.md, partie 6 ; les obstacles : 1 b et 2 b). */
  rejoindre: Object.freeze({
    titre: 'Le cercle de {invitant}',
    sousTonPseudo: 'Tu y joueras sous ton pseudo, {pseudo}. Ta réponse du jour vaudra pour tous tes cercles.',
    bouton: 'Rejoindre',
    pseudoPris: '{pseudo} est déjà pris dans ce cercle. Choisis-en un autre.',
    champ: 'Ton nouveau pseudo',
    remplacera: 'Il remplacera {pseudo} dans tous tes cercles.',
    /** `pseudo_pris` à l'envoi d'un nouveau pseudo. */
    nouveauPris: '{pseudo} est déjà pris dans un de tes cercles. Choisis-en un autre.',
    dejaMembre: Object.freeze({
      titre: 'Tu étais déjà dans le cercle de {invitant}',
      texte: 'Tu y retrouves ta place. Pour les textes que tu avais déjà joués, c’est ta première réponse qui compte.',
    }),
    troisCercles: Object.freeze({
      titre: 'Tu as déjà trois cercles',
      texte: 'C’est le maximum : tu ne peux pas entrer dans le cercle de {invitant}. Tu peux le lui dire.',
    }),
    lienExpire: Object.freeze({
      titre: 'Ce lien ne marche plus',
      texte: 'Une invitation vaut 7 jours. Demandes-en une nouvelle à {invitant} : tes réponses seront reprises.',
    }),
  }),

  /** La ligne d'Aujourd'hui « Défi de {pseudo} à finir › » (CONTRAT.md, 2.1 ; mots-etape2.md, partie 5), et ce que lit
   *  VoiceOver. `arrete` : le défi s'est arrêté sans que le joueur entre dans le cercle (D-117 point 3) ; une fois, à la
   *  place de la ligne du défi, sur Répondre ou l'attente, sans « › » ni geste, et VoiceOver lit la même phrase ; ou, s'il
   *  s'est arrêté pendant qu'il était ouvert et qu'Aujourd'hui revient sur Deviner, dans la ligne d'avis de Deviner. Ni
   *  le pseudo, ni la cause, pour tous les arrêts. Sur une ligne (UX, defi-arrete-sur-deviner-ux.md, 3 : « Pour entrer »
   *  part). */
  ligneDefi: Object.freeze({
    texte: 'Défi de {pseudo} à finir ›',
    lu: 'Finir le défi de {pseudo}',
    arrete: 'Ton défi s’arrête là. Il faudra une nouvelle invitation.',
  }),

  /** Clé d'essai du lot A, lue par les tests de Deviner seulement : la phrase du défi arrêté pendant qu'il est ouvert,
   *  quand Aujourd'hui s'ouvre sur Deviner (D-117, point 3 d ; defi-arrete-sur-deviner-ux.md, décidé par délégation, en
   *  relecture). À l'intégration, la clé du lot 7, `ligneDefi.arrete`, la remplace, et celle-ci part. */
  essaiDefiArrete: 'Ton défi s’arrête là. Il faudra une nouvelle invitation.',
});

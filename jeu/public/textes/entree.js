// @ts-check
// Le lien, la carte de consentement, le défi des trois textes : écrans 1.2 à 1.7, N5, N12, N13, N15 (premier
// moment), N16, 5.14 (CONTRAT.md, 2.2 à 2.4). Gardien : travail 2-2. Le texte de la carte (N5) est servi par le serveur
// avec sa version (GET /api/accord) : seuls ses boutons sont ici.
// Sources : maquettes finales (D-014) ; annexe d'UX de contenu-test.md (N5, N12, N13, N15, N16 ; D-061) ; produit.md
// (E10, D-011) ; CONTRAT.md, partie 11.

export const ENTREE = Object.freeze({
  /** 1.2, 1.4, 1.5 : le bandeau du défi d'un invité. */
  bandeauDefi: 'Défi de {pseudo} · Texte {n} sur 3',
  consigneDefi: 'Réponds, puis devine ce qu’a dit {pseudo}.',
  /** N16, l'entrée du créateur. */
  bandeauCreateur: 'Pour commencer · Texte {n} sur 3',
  consigneCreateur: 'Réponds à 3 textes. Tes proches devineront ensuite ce que tu as dit.',
  tonAvis: 'Ton avis ?',
  quaPese: 'Qu’est-ce qui a le plus pesé ?',
  definitive: 'Ta réponse sera définitive.',
  changerPosition: 'Changer ma position',
  /** 1.4 : « Portable interdit au collège et au lycée · Ton avis : Favorable ». */
  rappelAvis: '{titre} · Ton avis : {position}',
  /** La réponse déjà donnée d'un joueur inscrit, montrée au lieu d'être demandée (règle 15 ; CONTRAT.md, 2.4). */
  reprise: 'A_ECRIRE',

  /** 1.3 et N5 : les boutons de la carte (le texte vient du serveur). */
  carte: Object.freeze({
    accepter: 'J’ai 15 ans ou plus, j’accepte',
    refuser: 'Non merci',
    droits: 'Qui, durée, droits',
    retourAuTexte: 'Retour au texte',
    apresRefus: 'D’accord, rien n’a été gardé. Tu peux revenir par ce lien pendant 7 jours.',
  }),

  /** 1.5 : « Et Thomas ? » */
  etLui: 'Et {pseudo} ? Sa réponse ?',
  voirSaReponse: 'Voir sa réponse',

  /** 1.6 : la révélation immédiate. Le vote et les auteurs sont faits par le serveur. */
  revelation: Object.freeze({
    bandeau: 'Texte {n} sur 3',
    juste: 'Tu connais ton monde.',
    faux: 'Ça alors !',
    tonPari: 'Ton pari : {position}.',
    saReponse: '{pseudo} : {position}',
    lAssemblee: 'L’Assemblée :',
    texteSuivant: 'Texte suivant',
  }),

  /** 1.7 : le bilan de l'invité ; N16 : celui du créateur. À 0 ou 1 trouvée, la phrase des surprises (E10). */
  bilan: Object.freeze({
    score: '{n} sur 3',
    trouve: 'Tu as trouvé {n} réponses de {pseudo} sur 3.',
    surprises: '{pseudo} a réussi à te surprendre {fois}.',
    fois: Object.freeze({ 2: 'deux fois', 3: 'trois fois' }),
    portraitCommence: 'Ton portrait commence',
    chaqueReponse: 'Chaque réponse les précise.',
    createur: 'Tes 3 réponses sont prêtes. Tes proches vont essayer de les deviner.',
    creerCompte: 'Créer mon compte',
  }),

  /** N13 (et 5.14) : un lien qui ne marche plus ; CONTRAT.md, partie 11 (avec {pseudo}). */
  lienMort: Object.freeze({
    titre: 'Ce lien ne marche plus',
    texte: 'Une invitation ne sert qu’une fois, pendant 7 jours. Demande-en une nouvelle à {pseudo}.',
    // N13 sans invitant : un lien de créateur, fabriqué par le porteur (CONTRAT.md, 2.2 ; partie 9, point 3).
    texteSansInvitant: 'A_ECRIRE',
    dejaUnCompte: 'Tu as déjà un compte ?',
    meConnecter: 'Me connecter',
  }),

  /** N15, premier moment : le lien s'ouvre sur un cercle déjà à dix (CONTRAT.md, partie 11). */
  complet: Object.freeze({
    titre: 'Ce cercle est complet',
    texte: 'Un cercle compte dix membres au plus : tu ne peux pas y entrer.',
    dire: 'Tu peux le dire à {pseudo}.',
  }),

  /** N12 : déjà membre de ce cercle ; déjà trois cercles (règle 15 ; CONTRAT.md, partie 9, point 3). */
  dejaMembre: 'A_ECRIRE',
  troisCercles: 'A_ECRIRE',
});

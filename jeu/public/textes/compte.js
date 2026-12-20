// @ts-check
// Le compte et la connexion, l'écran Rejoindre : écrans 1.8 (N7), 1.9, N15 (second moment), Rejoindre, le défi d'un
// joueur inscrit, la connexion expirée (CONTRAT.md, 2.5). Gardien : travail 2-3.
// Sources : annexe d'UX de contenu-test.md (N7, N15 ; D-061) ; D-049 (« Pourquoi Elenchos ? ») ; CONTRAT.md, parties 6
// et 11 ; les mots de l'étape 1 (connexion avec Apple).

export const COMPTE = Object.freeze({
  /** N7 (1.8 redessiné) : pour un invité, puis pour le créateur. */
  pourquoi: Object.freeze({
    invite: 'Pour que {pseudo} sache que c’était toi, et retrouver tes réponses demain.',
    createur: 'Pour retrouver tes réponses demain, et que tes proches sachent que c’est toi.',
  }),
  champPseudo: 'Ton pseudo',
  aidePseudo: 'Tes proches te verront sous ce nom.',
  pseudoPris: '{pseudo} est déjà pris dans ce cercle. Choisis-en un autre.',
  voies: Object.freeze({
    // Apple n'accepte que ses intitulés (règles de présentation de « Se connecter avec Apple »).
    apple: 'Continuer avec Apple',
    google: 'Continuer avec Google',
    email: 'Recevoir un code par e-mail',
  }),
  comptePerso: 'Avec ton compte personnel, pas celui du travail ou de l’école.',
  /** « Effacer mes réponses » : le lien discret de 1.8 et de N15 (CONTRAT.md, 2.5 ; partie 9, point 3). */
  effacerMesReponses: 'A_ECRIRE',
  /** La feuille de Google, partagée ou privée : à trancher par UX et Front-end (CONTRAT.md, partie 9, point 7). */
  feuilleGoogle: 'A_ECRIRE',

  /** Le texte du nom, à la création du compte seulement (D-049, proposition A ; sa place : UX, plan-etape2.md, partie 6). */
  nom: Object.freeze({
    titre: 'Pourquoi Elenchos ?',
    grec: 'ἔλεγχος',
    texte: 'Elenchos, en grec, c’est l’examen de Socrate : questionner pour mettre à l’épreuve ce qu’on croit savoir. Ici, tu mets à l’épreuve ce que tu crois savoir de tes proches. Chaque jour, tu devines. À 18h, le cercle découvre qui avait dit quoi.',
  }),

  /** 1.9 : l'écran du code (CONTRAT.md, partie 11). */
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

  /** La connexion avec Apple (mots d'UX de l'étape 1 ; CONTRAT.md, 2.5 et partie 6). */
  connexion: Object.freeze({
    expiree: 'La connexion à ton compte a pris trop de temps. Il suffit de recommencer.',
    compteInconnu: 'Aucun compte Elenchos n’est lié à ce compte Apple. Pour entrer, touche le lien d’invitation qu’un proche t’a envoyé.',
    echouee: 'La connexion à ton compte n’a pas abouti. Tu peux recommencer.',
    // Le refus d'un compte Google d'organisation (P-41).
    compteOrganisation: 'A_ECRIRE',
    // Le joueur a refusé chez Google, ou Google a refusé.
    refusFournisseur: 'A_ECRIRE',
  }),

  /** N15, second moment : le cercle s'est rempli pendant l'entrée (CONTRAT.md, partie 11). */
  complet: Object.freeze({
    titre: 'Ce cercle est complet',
    texte: 'Le cercle de {pseudo} s’est rempli pendant que tu jouais. Dix membres, c’est le maximum : tu ne peux pas y entrer.',
    effaceesDans7Jours: 'Tes réponses sont effacées dans 7 jours.',
  }),

  /** L'écran Rejoindre (règle 15) : garder ou changer son pseudo, les obstacles (CONTRAT.md, 2.5). */
  rejoindre: 'A_ECRIRE',
  /** Le défi d'un joueur inscrit, et la ligne d'Aujourd'hui « Défi de {pseudo} à finir › » (CONTRAT.md, 2.1). */
  defiInscrit: 'A_ECRIRE',
  ligneDefi: 'A_ECRIRE',
});

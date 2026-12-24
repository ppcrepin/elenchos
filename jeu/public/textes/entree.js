// @ts-check
// Le lien, la carte de consentement, le défi des trois textes : écrans 1.2 à 1.7, N5, N12, N13, N15 (premier
// moment), N16, 5.14 (CONTRAT.md, 2.2 à 2.4). Gardien : travail 2-2. Le texte de la carte (N5) est servi par le serveur
// avec sa version (GET /api/accord) : seuls ses boutons sont ici.
// Sources : maquettes finales (D-014) ; annexe d'UX de contenu-test.md (N5, N12, N13, N15, N16 ; D-061) ; produit.md
// (E10, D-011) ; CONTRAT.md, partie 11 ; les mots de l'étape 2 (`docs/etape-6/mots-etape2.md`, UX, 20 décembre 2026,
// proposés, pas encore relus : parties 1 à 4 et 10).

import { AGE_MINIMUM } from './age.js';

export const ENTREE = Object.freeze({
  /** 1.2, 1.4, 1.5 : le bandeau du défi d'un invité (maquette 1.2). */
  bandeauDefi: 'Défi de {pseudo} · Texte {n} sur 3',
  consigneDefi: 'Réponds, puis devine ce qu’a dit {pseudo}.',
  /** 1.2, sous le bandeau, pour un joueur déjà inscrit qui a déjà répondu à ce texte (mots-etape2.md, 4 a). */
  consigneReprise: 'Tu as déjà répondu à ce texte : devine ce qu’a dit {pseudo}.',
  /** N16, l'entrée du créateur. */
  bandeauCreateur: 'Pour commencer · Texte {n} sur 3',
  consigneCreateur: 'Réponds à 3 textes. Tes proches devineront ensuite ce que tu as dit.',
  tonAvis: 'Ton avis ?',
  quaPese: 'Qu’est-ce qui a le plus pesé ?',
  definitive: 'Ta réponse sera définitive.',
  changerPosition: 'Changer ma position',
  /** 1.4 : « Portable interdit au collège et au lycée · Ton avis : Favorable ». */
  rappelAvis: '{titre} · Ton avis : {position}',
  /** La réponse déjà donnée d'un joueur inscrit, montrée au lieu d'être demandée (règle 15 ; mots-etape2.md, 4 b) :
   *  l'étiquette, la réponse dans la forme de l'essai (`commun.ligneReponse`), puis la phrase ; « Suivant ». */
  reprise: Object.freeze({
    etiquette: 'Ta réponse, déjà donnée',
    vautAussi: 'Elle vaut aussi pour ce défi.',
  }),
  /** Un lien s'ouvre pendant un autre défi (`entree_en_cours`) : un bandeau, une fois (mots-etape2.md, 4 e). */
  unDefiALaFois: 'Un défi à la fois : tu reprends celui qui est en cours.',

  /** 1.3 et N5 : les boutons de la carte (le texte vient du serveur). */
  carte: Object.freeze({
    /** Le bouton suit le réglage d'âge (textes/age.js ; sortie/juridique.md, 1.1 : 15, 16 ou 18 ans). */
    accepter: `J’ai ${AGE_MINIMUM} ans ou plus, j’accepte`,
    refuser: 'Non merci',
    droits: 'Qui, durée, droits',
    retourAuTexte: 'Retour au texte',
    apresRefus: 'D’accord, rien n’a été gardé. Tu peux revenir par ce lien pendant 7 jours.',
    /** Le créateur entré par « Créer mon cercle », sans lien (version publique, D-075 ; UX, 21 décembre 2026). */
    apresRefusSansLien: 'D’accord, rien n’a été gardé. Tu peux revenir quand tu veux.',
    // Un joueur qui a déjà une session (une nouvelle version de la carte, ou un compte sans accord) touche « Non
    // merci » : rien n'est enregistré, et il ne peut pas répondre tant qu'il n'a pas accepté (P-34). Un seul titre
    // (UX, 21 décembre 2026, d'après la proposition de Juridique, sortie/juridique.md, 1.1), puis de quoi tout effacer
    // sans accepter (revue de Cohérence, écart 7) : inscrit, « Tout effacer » (N14, les mots des Réglages) ; provisoire,
    // « Effacer mes réponses » (les mots de compte.js) ; enfin « Retour » vers la carte.
    apresRefusAvecSession: 'D’accord. Sans ton accord, tu ne peux pas répondre aux textes.',
    // La confirmation d'« Effacer mes réponses » depuis ce refus : le titre et les boutons de compte.js, mais une phrase
    // vraie à tout moment du défi (« aux trois textes » ne l'est qu'à la fin). « Ce lien ne servira plus. » n'est vrai
    // qu'une fois le lien lié à l'invité, à sa première réponse (CONTRAT.md, 2.3) : avant, il lit la phrase du créateur,
    // car le lien s'ouvre de nouveau après l'effacement (UX, sortie-ux-mots-delta.md, point 1).
    effacerInvite: 'Tes réponses et tes paris sont effacés tout de suite. Ce lien ne servira plus.',
    effacerCreateur: 'Tes réponses sont effacées tout de suite.',
  }),

  /** 1.5 : « Et Thomas ? » */
  etLui: 'Et {pseudo} ? Sa réponse ?',
  voirSaReponse: 'Voir sa réponse',

  /** 1.6 : la révélation immédiate. Le vote et les auteurs sont faits par le serveur. Le vote se lit comme à 18h (2.7d) :
   *  une étiquette, puis « Texte adopté. » et la ligne datée (mots-etape2.md, 10, « La forme du vote à l'entrée »). */
  revelation: Object.freeze({
    bandeau: 'Texte {n} sur 3',
    juste: 'Tu connais ton monde.',
    faux: 'Ça alors !',
    tonPari: 'Ton pari : {position}.',
    saReponse: '{pseudo} : {position}',
    lAssemblee: 'L’Assemblée',
    texteSuivant: 'Texte suivant',
  }),

  /** 1.7 : le bilan de l'invité ; N16 : celui du créateur. À 0 ou 1 trouvée, la phrase des surprises (E10). Le bilan
   *  d'un joueur déjà inscrit n'a pas le bloc « Ton portrait commence » (mots-etape2.md, 4 d, à confirmer par Game
   *  design) et mène à Rejoindre par « Continuer » (`commun.boutons.continuer`). */
  bilan: Object.freeze({
    score: '{n} sur 3',
    trouve: 'Tu as trouvé {n} réponses de {pseudo} sur 3.',
    surprises: '{pseudo} a réussi à te surprendre {fois}.',
    fois: Object.freeze({ 2: 'deux fois', 3: 'trois fois' }),
    portraitCommence: 'Ton portrait commence',
    // « Chaque réponse les précise. » est la phrase de la maquette 1.7 (D-014). La seconde dit où les retrouver : depuis
    // « Moi, réduit » (23 décembre 2026), l'onglet Moi montre le portrait. Elle remplace « Tu verras ton portrait en
    // entier avec une mise à jour. », ajoutée par D-077, point 9, jusqu'à l'écran du portrait (mots d'UX :
    // docs/etape-6/rapports/premier-jour-ux.md, partie 3, « Ailleurs »).
    chaqueReponse: 'Chaque réponse les précise. Tu les retrouves dans Moi.',
    createur: 'Tes 3 réponses sont prêtes. Tes proches vont essayer de les deviner.',
    creerCompte: 'Créer mon compte',
  }),

  /** 5.14 : un lien d'invitation qui a déjà servi (`deja_servi` avec son invitant), les mots validés de la maquette
   *  (D-014), avec « Me connecter » (`lienMort.meConnecter`). Lecture de Game design (etape2-lectures-gd.md, 2-2
   *  lecture 9) : « Ce lien a déjà servi » est vrai ici, et seulement ici. */
  lienServi: Object.freeze({
    titre: 'Ce lien a déjà servi',
    texte: 'Chaque invitation ne sert qu’une fois. Demande à {pseudo} de t’en envoyer une nouvelle.',
    dejaUnCompte: 'Tu as déjà un compte ? Connecte-toi pour retrouver ton cercle.',
  }),

  /** N13 : un lien échu (`expire`), et un lien de créateur échu ou déjà servi ; CONTRAT.md, partie 11 (avec {pseudo}) ;
   *  mots-etape2.md, 3. Le titre de 5.14 serait faux pour un lien qui n'a jamais servi. */
  lienMort: Object.freeze({
    titre: 'Ce lien ne marche plus',
    // « Demandes-en », avec un s (mots-etape2.md, 3 c).
    texte: 'Une invitation ne sert qu’une fois, pendant 7 jours. Demandes-en une nouvelle à {pseudo}.',
    // N13 sans invitant : un lien de créateur, fabriqué par le porteur (mots-etape2.md, 3 a).
    texteSansInvitant: 'Ce lien ne sert qu’une fois, pendant 7 jours. Demandes-en un nouveau à la personne qui te l’a envoyé.',
    dejaUnCompte: 'Tu as déjà un compte ?',
    meConnecter: 'Me connecter',
  }),

  /** « Ce lien ne marche plus », pour l'invité dont le défi s'arrête (D-115, point 18 ; mots-jeu-entier.md, partie 17.2,
   *  non relue) : le titre de N13 (`lienMort.titre`), puis ces lignes, puis « Effacer mes réponses »
   *  (`COMPTE.effacer.lien`). Jamais la cause, jamais le pseudo de l'invitant. `reprise` n'est montrée qu'une fois
   *  vérifié que le serveur reprend ces réponses avec un nouveau lien (ecrans/defi-arrete.js, `MONTRER_LA_REPRISE`). */
  defiArrete: Object.freeze({
    // Ni « ce cercle » (aucun n'est nommé à l'écran, et le créateur n'en a pas encore), ni « défi » (le créateur a lu
    // « Pour commencer ») ; « Ton entrée s’arrête » reprend les deux lignes de « Qui, durée, droits » (UX,
    // reglages-qui-tiennent-ux.md, point 4 ; Juridique, reglages-qui-tiennent-juridique.md, 5).
    texte: 'Ton entrée s’arrête là. Avec un nouveau lien, tu pourras jouer.',
    effacees: 'Tes réponses sont effacées au bout de 7 jours.',
    reprise: 'Si un proche t’envoie une nouvelle invitation avant, elles seront reprises.',
  }),

  /** N13, un lien illisible (`inconnu`) : mots-etape2.md, 3 b. */
  lienIllisible: Object.freeze({
    titre: 'Ce lien ne marche pas',
    // « ou trop ancien » : un lien échu, effacé par le ménage de la nuit, arrive ici (mot d'UX du 23 décembre 2026,
    // docs/etape-6/rapports/invitation-avant-sortie-ux.md).
    texte: 'Il est peut-être incomplet, ou trop ancien. Touche-le de nouveau dans le message reçu. Sinon, demandes-en un nouveau à la personne qui te l’a envoyé.',
  }),

  /** N15, premier moment : le lien s'ouvre sur un cercle déjà à dix (CONTRAT.md, partie 11). */
  complet: Object.freeze({
    titre: 'Ce cercle est complet',
    texte: 'Un cercle compte dix membres au plus : tu ne peux pas y entrer.',
    dire: 'Tu peux le dire à {pseudo}.',
  }),

  /** N12 : déjà membre de ce cercle (mots-etape2.md, 1 a) ; déjà trois cercles (2 a). Un bouton, « Continuer ». */
  dejaMembre: Object.freeze({
    titre: 'Tu es déjà dans {cercle}',
    texte: 'Ce lien mène à un cercle où tu joues déjà. L’ouvrir ne change rien.',
  }),
  troisCercles: Object.freeze({
    titre: 'Tu as déjà trois cercles',
    texte: 'C’est le maximum : tu ne peux pas entrer dans celui-ci. Ce lien n’a pas servi.',
    // Seulement quand « Quitter un cercle » existera (étape 3) : pas encore affichée (mots-etape2.md, 2 a).
    quitterDAbord: 'Pour y entrer, quitte d’abord un de tes cercles : Moi › Réglages.',
    dire: 'Tu peux le dire à qui t’a envoyé ce lien.',
  }),

  /** Un joueur qui a déjà un compte ouvre un lien de créateur (fabriqué pour quelqu'un qui n'a pas de compte) : il n'a
   *  rien à y relever ; pour un autre cercle, Le Cercle › son nom (5.6) › « + Créer un cercle ». Un bouton,
   *  « Continuer ». Mots d'UX du 21 décembre 2026. */
  createurDejaInscrit: Object.freeze({
    titre: 'Tu as déjà un compte',
    texte: 'Ce lien sert à créer un premier cercle. Pour en créer un autre, va dans Le Cercle, touche le nom de ton cercle, puis « + Créer un cercle ».',
  }),
});

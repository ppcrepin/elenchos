// @ts-check
// Les mots communs à plusieurs familles d'écrans (étape 2, travail 2-0 ; gardien : 2-0). Les mots ne sont pas écrits
// par Front-end : ils viennent d'UX, et chacun dit sa source. Un mot qui manque vaut exactement « A_ECRIRE », avec en
// commentaire l'écran et ce qu'il doit dire : la fabrication pour Apple (TestFlight puis l'App Store) refuse de partir
// tant qu'il en reste (CONTRAT.md, 1.6 ; app-testflight.yml). Les gabarits portent leurs variables entre accolades
// ({pseudo}, {nom}…) : typo.js les remplit, après la typographie.
//
// Sources : maquettes finales (D-014, docs/maquettes/maquettes-finales.html) ; docs/produit.md (D-010, D-038, D-052,
// E10) ; annexe d'UX de docs/etape-6/contenu-test.md (N1 à N18, D-061) ; CONTRAT.md, partie 11 ; les mots de
// l'étape 1 (16 octobre 2026).

export const COMMUN = Object.freeze({
  nom: 'Elenchos',

  /** Les cinq positions (maquettes, §2). */
  positions: Object.freeze(/** @type {const} */ (['Très défavorable', 'Défavorable', 'Neutre', 'Favorable', 'Très favorable'])),
  /** Le dernier choix de la liste des raisons (D-010 ; docs/essai/simulation.md, 2.2). */
  aucuneRaison: 'Aucune de ces raisons',
  /** Une réponse sans raison, sur une ligne : « Défavorable · aucune des quatre raisons » (E10). */
  aucuneDansUneLigne: 'aucune des quatre raisons',
  /** « Très favorable · raison cachée » (2.1). */
  raisonCachee: 'raison cachée',
  /** Une réponse sur une ligne : position, puis raison entre guillemets (2.1, 2.7a). */
  ligneReponse: '{position} · {raison}',

  /** Au-dessus du titre de chaque texte (1.2, 1.12, 2.3, 5.12). */
  etiquetteTexte: 'Un vrai texte de l’Assemblée nationale · auteur masqué',
  /** N4, la mention IA, en petit sous les trois lignes de chaque texte et sur la fiche 5.4 (proposé par UX). */
  mentionIA: 'Résumé et raisons rédigés avec une IA, d’après le texte et les débats.',

  boutons: Object.freeze({
    suivant: 'Suivant', // maquettes 1.2, 2.3, 2.7a
    valider: 'Valider', // maquettes 1.4, 2.1, 2.4 (le mot reste, D-052)
    retour: 'Retour', // maquettes 1.14, 5.4
    continuer: 'Continuer', // CONTRAT.md, partie 11 (refus après 18h)
    choisir: 'Choisir', // maquette 2.2
    plusTard: 'Plus tard', // maquettes 1.9, 1.14
    // Le nom lu par VoiceOver du bouton « × » en haut à droite (révélation 2.7a à 3.3e, feuilles) : fermer, revenir à
    // Aujourd'hui (UX, 21 décembre 2026).
    fermer: 'Fermer',
  }),

  /** Les trois onglets (§6 ; maquettes). */
  onglets: Object.freeze({
    aujourdhui: 'Aujourd’hui',
    cercle: 'Le Cercle',
    moi: 'Moi',
    // Le nom de la barre des onglets, lu par VoiceOver (UX, 21 décembre 2026).
    barre: 'Onglets',
    // Le nom lu de l'onglet Aujourd'hui quand son point est posé (Deviner ou Répondre attend) : il commence par le mot
    // affiché (UX, 23 décembre 2026 : docs/etape-6/rapports/premier-jour-ux.md, partie 4).
    aFaire: 'Aujourd’hui, à faire',
  }),

  /** Les huit tensions sur un curseur (règle 16 ; mots de D-053 et E2, sans article, avec la majuscule) : pôle 0,
   *  pôle 1. Un test les compare à `TENSIONS` (contrat.ts). Ordre fixe : S, EM, SR, P, T, SO, EP, L. */
  tensions: Object.freeze({
    S: Object.freeze(/** @type {const} */ (['Sécurité', 'Liberté'])),
    EM: Object.freeze(/** @type {const} */ (['Égalité', 'Mérite'])),
    SR: Object.freeze(/** @type {const} */ (['Solidarité collective', 'Responsabilité individuelle'])),
    P: Object.freeze(/** @type {const} */ (['Précaution', 'Innovation'])),
    T: Object.freeze(/** @type {const} */ (['Tradition', 'Changement'])),
    SO: Object.freeze(/** @type {const} */ (['Indépendance', 'Ouverture'])),
    EP: Object.freeze(/** @type {const} */ (['État', 'Privé'])),
    L: Object.freeze(/** @type {const} */ (['Décision locale', 'Décision nationale'])),
  }),
  /** Le nom d'un curseur pour VoiceOver : « Sécurité ou Liberté » (repris du second essai, simulation.md). */
  curseurLu: '{pole0} ou {pole1}',
  /** Ce que VoiceOver lit d'un curseur : son nom, puis son état (mots d'UX du 23 décembre 2026,
   *  docs/etape-6/rapports/premier-jour-ux-voiceover-curseurs.md ; revue de code de « Moi, réduit », constat 6). La
   *  règle qui choisit l'état est dans composants.js (`curseur`) ; {pole} : le pôle vers lequel il penche, sans article. */
  curseurLuEtat: '{nom} : {etat}',
  curseurEtats: Object.freeze({
    /** Dans Moi seulement : aucune réponse encore sur cette tension (`CurseurDeMoi.touche` faux). */
    pasDeReponse: 'pas encore de réponse',
    flouEntre: 'encore flou, entre les deux',
    flouVers: 'encore flou, plutôt vers {pole}',
    netEntre: 'net, entre les deux',
    netVers: 'net, vers {pole}',
  }),

  /** Les titres, les badges, les tempéraments (règles 12 à 14 ; maquettes 3.2 à 3.3c, 4.1, 4.2). */
  titres: Object.freeze({ devin: 'Le Devin', mystere: 'Le Mystère', fidele: 'Le Fidèle' }),
  badges: Object.freeze({ sans_faute: 'Le Sans-Faute', pas_de_cote: 'Le Pas de Côté' }),
  temperaments: Object.freeze({ original: 'L’Original', pont: 'Le Pont', mesure: 'Le Mesuré', tranche: 'Le Tranché' }),
  /** « Le Pont (Famille) » (R9). */
  temperamentDuCercle: '{temperament} ({cercle})',
  /** « un ancien membre » (D-045, point 2). */
  ancienMembre: 'un ancien membre',

  /** N18, pas de réseau (UX, phase 0 ; CONTRAT.md, partie 11). */
  reseau: Object.freeze({
    titre: 'Pas de connexion',
    texte: 'Elenchos a besoin d’internet pour afficher le jeu. Il s’affichera dès que la connexion revient.',
    reessayer: 'Réessayer',
    bandeau: 'Pas de connexion. Elenchos réessaie tout seul.',
    /** Sous le bouton, le geste parti sans réponse, avant l'unique renvoi automatique ; puis, si le renvoi échoue
     *  aussi et que le bouton se touche de nouveau, `pasEnvoyeReessaie`. Une ligne chacune sur l'iPhone SE
     *  (quatre-derniers-defilements-ux.md, cas 2 ; tranché par délégation le 24 décembre 2026 ; remplace « Pas encore
     *  envoyé : pas de connexion. Garde Elenchos ouvert, ça partira dès que le réseau revient. », deux lignes). */
    pasEnvoye: 'Pas encore envoyé. Garde Elenchos ouvert : il réessaie.',
    pasEnvoyeReessaie: 'Pas encore envoyé. Réessaie quand le réseau revient.',
    /** Le serveur muet (N18, quatrième tiret), sur une ligne aux deux largeurs, dans la ligne de l'en-tête et la ligne
     *  d'avis ; la même clé sert de titre à l'écran entier de l'ouverture, avec « Réessayer » (lotA-trois-defilements-ux.md,
     *  cas 1 ; tranché par délégation le 24 décembre 2026 ; D-118 point 10 a). Elle remplace l'ancienne phrase de N18,
     *  sur deux lignes, qui ne reste nulle part (D-119 point 5 e). */
    injoignable: 'Elenchos ne répond pas. Réessaie dans un moment.',
  }),

  /** Les erreurs (CONTRAT.md, partie 6). */
  erreurs: Object.freeze({
    neutre: 'Ça n’a pas marché',
    /** Une ligne sur l'iPhone SE (quatre-derniers-defilements-ux.md, cas 2 ; remplace « Elenchos reçoit trop de
     *  demandes pour l'instant. Réessaie dans un quart d'heure. »). */
    tropDeDemandes: 'Trop de demandes. Réessaie dans un quart d’heure.',
  }),

  /** « Mise à jour requise » (CONTRAT.md, 1.7 ; mots d'UX de l'étape 1, version publique : D-075). */
  miseAJour: Object.freeze({
    titre: 'Une nouvelle version t’attend',
    texte: 'Pour continuer, mets à jour Elenchos depuis l’App Store. Tu ne perds rien de ce que tu as joué.',
  }),

  /** N2, variante application : ouverte sur un Mac (D-054 ; mots d'UX de l'étape 1). Depuis le 21 décembre 2026, l'iPad
   *  joue, en mode compatibilité (ecran.js, ligne 1) : le texte ne dit plus « sans iPhone, tu ne peux pas jouer ». */
  appareil: Object.freeze({
    titre: 'Elenchos se joue sur iPhone',
    texte: 'Le jeu est fait pour un téléphone : il ne s’ouvre pas sur Mac. Ouvre Elenchos sur ton iPhone.',
  }),

  /** Les gestes de page des listes qui ne tiennent pas dans l'écran (D-112 point 2 ; mots-jeu-entier.md, 9.1, 15 et
   *  16). « Plus anciennes › » pour une liste rangée dans le temps, « Suivant › » pour les autres (tensions, curseurs). */
  pages: Object.freeze({
    retour: '← Retour',
    plusAnciennes: 'Plus anciennes ›',
    suivant: 'Suivant ›',
  }),
});

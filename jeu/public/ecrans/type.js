// @ts-check
// Ce que reçoit chaque écran (étape 2, travail 2-0 ; gardien : 2-0). Un module d'écran (ecrans/*.js) exporte des
// écrans : chacun dessine la vue entière à partir de ce qu'on lui donne (DECISIONS-TECHNIQUES 1.2 : à chaque
// changement, l'écran entier est redessiné), et peut avoir un `charger`, que l'application appelle quand l'écran
// devient visible, puis à chaque nouvel état (par exemple `GET /api/aujourdhui` pour l'onglet Aujourd'hui).
// Un écran garde sa mémoire à lui, le temps de l'écran : une position choisie mais pas encore envoyée (P-11).

/** @typedef {import('../ecran.js').Affichage} Affichage */
/** @typedef {import('../ecran.js').Choix} Choix */
/** @typedef {import('../natif.js').AccordMessages} AccordMessages */
/** @typedef {import('../../src/contrat.ts').Etat} Etat */
/** @typedef {import('../../src/contrat.ts').Horloge} Horloge */
/** @typedef {import('../onglets.js').Onglet} Onglet */
/** @typedef {typeof import('../client.js').appeler} Appeler */

/**
 * La vue : ce que l'application sait, et ce que l'écran peut montrer.
 * @typedef {{
 *   affichage: Affichage,
 *   etat: Etat | null,
 *   horloge: { horloge: Horloge, recuA: number, demandeA: number } | null,
 *   occupe: boolean,
 *   avis: string | null,
 *   message: { disponible: boolean, accord: AccordMessages | null, abonne: boolean, avis: string | null },
 * }} Vue
 */

/**
 * Les gestes que l'application offre à tous les écrans.
 * @typedef {{
 *   actualiser: () => Promise<void>,
 *   rendre: () => void,
 *   appeler: Appeler,
 *   choisirOnglet: (o: Onglet) => void,
 *   connexionApple: () => void,
 *   recevoirMessage: () => void,
 *   messageErreur: (code: import('../../src/contrat.ts').CodeErreur) => string,
 *   oublierLien: (attendu: string | null) => void,
 *   rangerJeton: (jeton: string) => Promise<void>,
 *   oublierJeton: (o?: { toutLeNavigateur?: boolean }) => Promise<void>,
 *   creerMonCercle: () => void,
 *   web?: PorteWeb,
 * }} Gestes
 */

// ---------------------------------------------------------------------------------------------------------------
// La porte web (D-094 ; docs/etape-6/android-construction.md). `g.web` n'existe que dans la page servie à /jouer/ :
// dans l'application, il est absent, et chaque écran garde son chemin d'aujourd'hui. Un écran qui le lit ajoute une
// branche (`if (g.web)`), sans toucher à celle de l'iPhone. Ses gestes : web/natif-web.js.

/**
 * Ce que la page garde le temps d'aller chez Google et d'en revenir (C6) : le vérificateur, le but de la connexion, et
 * si « Retrouver ton compte » était ouvert.
 * @typedef {{ verificateur: string, but: 'creation' | 'connexion', ouverte: boolean }} GardeGoogle
 */

/** Le retour de chez Google, lu au démarrage : le code (null si Google a refusé ou si le joueur a annulé) et la garde
 *  (null si elle est perdue ou trop vieille). @typedef {{ code: string | null, garde: GardeGoogle | null }} RetourGoogle */

/** L'abonnement de ce navigateur au service d'envoi (C7), tel que `POST /api/abonnement/web` le reçoit.
 *  @typedef {import('../../src/contrat.ts').EnvoiAbonnementWeb} AbonnementWeb */

/** Sur Android, hors de Chrome, la variante de N2 (web/natif-web.js) : la fenêtre d'une messagerie, un autre
 *  navigateur ; null : Chrome, ou pas Android.
 *  @typedef {'messagerie' | 'navigateur' | null} HorsDeChrome */

/**
 * Les gestes que seul un navigateur sait faire. `navigateurDeconnecte`, `surJetonRetire` et `depuisLIcone` sont
 * facultatifs : le pont en ligne avant l'intégration 1 (`38fffe7`) ne les a pas, et une page peut le prendre avec les
 * écrans d'après, pendant le chevauchement d'une mise en ligne. Leurs appels le vérifient (app.js, `auPremierPlan` et
 * `demarrerDansLeNavigateur` ; ecrans/repondre.js, `phrasesDuMessage` ; ecrans/reglages.js, `depuisLIcone`).
 * Ces gardes ne couvrent que ce mélange-là. Avec le `textes-web.js` de `38fffe7`, qui n'a ni `refuseIcone` ni
 * `rienAfficheIcone`, la fenêtre de l'icône montre « Elenchos n'a pas pu démarrer. » jusqu'au rechargement ; un onglet
 * marche, avec l'ancienne explication (revue du quatrième tour de l'intégration 1, remarque 3). Ce mélange n'est pas
 * gardé : d'autres ne peuvent pas l'être du tout (un ancien écran qui n'exporte pas ce qu'importe le nouvel app.js ne
 * se charge pas). La protection est la règle de la note de mise en ligne : mettre en ligne quand personne ne joue dans
 * Chrome (docs/etape-6/sortie/note-mise-en-ligne.md).
 * @typedef {{
 *   messagesPossibles: () => boolean,
 *   messageImpossible: () => boolean,
 *   abonnement: (cle: string) => Promise<AbonnementWeb>,
 *   desabonner: () => Promise<void>,
 *   navigateurDeconnecte?: () => boolean,
 *   surJetonRetire?: (rappel: () => void) => void,
 *   garderPourGoogle: (garde: GardeGoogle) => void,
 *   retourDeGoogle: () => RetourGoogle | null,
 *   versLApplication: () => void,
 *   recharger: () => void,
 *   telecharger: (nom: string, contenu: string) => boolean,
 *   horsDeChrome: () => HorsDeChrome,
 *   depuisLIcone?: () => boolean,
 *   icone: {
 *     proposable: () => boolean,
 *     noterProposee: () => void,
 *     installee: () => boolean,
 *     proposer: () => Promise<'acceptee' | 'refusee' | 'indisponible'>,
 *   },
 * }} PorteWeb
 */

/**
 * Un écran : `dessiner` rend l'élément de tout l'écran ; `charger`, s'il existe, va chercher ce qu'il montre.
 * @typedef {{ dessiner: (vue: Vue, gestes: Gestes) => HTMLElement, charger?: (vue: Vue, gestes: Gestes) => Promise<void> }} Ecran
 */

export {};

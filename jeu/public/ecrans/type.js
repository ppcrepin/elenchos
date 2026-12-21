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
 *   horloge: { horloge: Horloge, recuA: number } | null,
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
 *   oublierLien: () => void,
 *   rangerJeton: (jeton: string) => Promise<void>,
 *   oublierJeton: () => Promise<void>,
 *   creerMonCercle: () => void,
 * }} Gestes
 */

/**
 * Un écran : `dessiner` rend l'élément de tout l'écran ; `charger`, s'il existe, va chercher ce qu'il montre.
 * @typedef {{ dessiner: (vue: Vue, gestes: Gestes) => HTMLElement, charger?: (vue: Vue, gestes: Gestes) => Promise<void> }} Ecran
 */

export {};

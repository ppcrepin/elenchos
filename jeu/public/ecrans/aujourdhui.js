// @ts-check
// L'onglet Aujourd'hui (CONTRAT.md, 2.8) : l'assemblage des étapes, comme `GET /api/aujourdhui` côté serveur
// (étape 2, travail 2-0 ; gardien : 2-0). Ce module va chercher Aujourd'hui, garde la réponse le temps de l'écran, et
// passe l'étape au module qui la dessine :
//   « deviner »       ecrans/deviner.js (2-5)
//   « repondre »      ecrans/repondre.js (2-6)
//   « en_attendant »  ecrans/repondre.js (2-6)
// Tant que le serveur ne sert pas encore Aujourd'hui (`introuvable` : ses parties ne sont pas construites), l'onglet
// montre l'écran provisoire d'un compte.

import { dessinerDeviner } from './deviner.js';
import { dessinerEnAttendant, dessinerRepondre } from './repondre.js';
import { provisoire } from './socle.js';

/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */
/** @typedef {import('../../src/contrat.ts').Aujourdhui} Aujourdhui */
/** @typedef {import('../../src/contrat.ts').Horloge} Horloge */

/** La dernière réponse d'Aujourd'hui, et le moment de sa réception (pour le compte à rebours, CONTRAT.md, partie 3). */
const memoire = {
  /** @type {{ aujourdhui: Aujourdhui, horloge: Horloge, recuA: number } | null} */
  reponse: null,
  pasEncoreServi: false,
};

/** Va chercher Aujourd'hui, à chaque nouvel état. @param {Vue} _vue @param {Gestes} g */
export async function chargerAujourdhui(_vue, g) {
  const r = await g.appeler('GET /api/aujourdhui', null);
  if (!r.joint) return;
  if (r.reponse.ok) {
    memoire.reponse = { aujourdhui: r.reponse.donnees, horloge: r.reponse.horloge, recuA: performance.now() };
    memoire.pasEncoreServi = false;
  } else if (r.reponse.erreur === 'introuvable') {
    memoire.reponse = null;
    memoire.pasEncoreServi = true;
  } else if (r.reponse.erreur === 'etape_incorrecte' || r.reponse.erreur === 'non_connecte') {
    await g.actualiser();
  }
}

/** La dernière réponse reçue (pour les modules des étapes : le compte à rebours, la ligne de la révélation). */
export function derniereReponse() {
  return memoire.reponse;
}

/** @param {Vue} vue @param {Gestes} g @param {HTMLElement} onglets */
export function ongletAujourdhui(vue, g, onglets) {
  const r = memoire.reponse;
  if (r === null) return provisoire(vue, g, { nom: 'aujourdhui', onglets });
  const etape = r.aujourdhui.etape;
  switch (etape.type) {
    case 'deviner': return dessinerDeviner(vue, g, r.aujourdhui, etape, onglets);
    case 'repondre': return dessinerRepondre(vue, g, r.aujourdhui, etape, onglets);
    case 'en_attendant': return dessinerEnAttendant(vue, g, r.aujourdhui, etape, onglets);
  }
}

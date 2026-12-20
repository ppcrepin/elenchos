// @ts-check
// L'onglet Aujourd'hui (CONTRAT.md, 2.8) : l'assemblage des étapes, comme `GET /api/aujourdhui` côté serveur
// (étape 2, travail 2-0 ; gardien : 2-0). Ce module va chercher Aujourd'hui, garde la réponse le temps de l'écran, et
// passe l'étape au module qui la dessine :
//   « deviner »       ecrans/deviner.js (2-5)
//   « repondre »      ecrans/repondre.js (2-6)
//   « en_attendant »  ecrans/repondre.js (2-6)
// Tant que le serveur ne sert pas encore Aujourd'hui (`introuvable` : ses parties ne sont pas construites), l'onglet
// montre l'écran provisoire d'un compte.
// La ligne « Finir / Revoir la révélation › » (E3) se pose ici, en haut des trois étapes, une seule fois pour toutes
// (ajout de 2-7 : ecrans/revelation.js, `ligneRevelation`).

import { avecLaLigneDuDefi, ecranDuDefiOuvert } from './compte.js';
import { dessinerDeviner } from './deviner.js';
import { dessinerEnAttendant, dessinerRepondre } from './repondre.js';
import { ligneRevelation } from './revelation.js';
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
  // Le défi d'un joueur inscrit, ouvert par la ligne « Défi de {pseudo} à finir › », prend la place de l'onglet jusqu'à
  // Rejoindre ; la ligne se pose sous celle de la révélation (ajout de 2-3 : ecrans/compte.js).
  const defi = ecranDuDefiOuvert(vue, g);
  if (defi !== null) return defi;
  const r = memoire.reponse;
  if (r === null) return avecLaLigneDuDefi(vue, g, provisoire(vue, g, { nom: 'aujourdhui', onglets }));
  const etape = r.aujourdhui.etape;
  const e = etape.type === 'deviner' ? dessinerDeviner(vue, g, r.aujourdhui, etape, onglets)
    : etape.type === 'repondre' ? dessinerRepondre(vue, g, r.aujourdhui, etape, onglets)
      : dessinerEnAttendant(vue, g, r.aujourdhui, etape, onglets);
  // En haut d'Aujourd'hui, jusqu'au 18h suivant (E3) : sur les trois étapes, pas sur leurs écrans de passage (la raison,
  // un refus après 18h, la réponse en retard).
  const ligne = r.aujourdhui.revoirRevelation;
  if (ligne !== null && ['deviner', 'repondre', 'en_attendant'].includes(e.dataset.ecran ?? '')) {
    e.querySelector('.corps')?.prepend(ligneRevelation(ligne, g));
  }
  return avecLaLigneDuDefi(vue, g, e);
}

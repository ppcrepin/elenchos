// Le dessin des curseurs, sans navigateur (24 décembre 2026 ; option A de la Direction artistique, « La lampe qu'on
// baisse », docs/etape-6/rapports/curseurs-dessin-direction-artistique.md, 1.1 A) : la densité de la bande ne dépend
// que de sa largeur, et ses deux bornes sont celles du moteur (règle 17). Si le recalage de mi-bêta change le plafond ou
// le plancher de la largeur, ce test échoue tant que l'interface ne suit pas. Le dessin lui-même, dans Chromium :
// tests/navigateur/curseurs.test.ts.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PORTRAIT } from '../../src/regles/constantes.ts';
import { milliemes } from '../../src/serveur/routes/entree.ts';
import { interfaceJs } from './aides.ts';

type Composants = { LARGEUR_DE_DEPART: number; LARGEUR_NETTE: number; densite(largeur: number): number };
const C = await interfaceJs<Composants>('composants.js');

test('les deux bornes de la largeur sont celles du moteur, en millièmes du serveur (règle 17)', () => {
  assert.equal(C.LARGEUR_DE_DEPART, milliemes(PORTRAIT.largeurPlafond));
  assert.equal(C.LARGEUR_NETTE, milliemes(PORTRAIT.largeurPlancher));
});

test('la densité : 0 pour la bande la plus large, 1 pour la nette, la largeur seule, bornée', () => {
  assert.equal(C.densite(950), 0);
  assert.equal(C.densite(250), 1);
  assert.equal(C.densite(600), 0.5);
  // Une réponse pleine (W = 1) : 87,5 millièmes de moins ; le serveur arrondit à 863.
  assert.ok(Math.abs(C.densite(863) - 87 / 700) < 1e-12);
  // Hors des bornes (ce que le serveur n'envoie pas) : ni moins de 0, ni plus de 1.
  assert.equal(C.densite(1000), 0);
  assert.equal(C.densite(120), 1);
});

test('l’opacité de la Direction artistique : départ + (1 − départ) × (950 − largeur) / 700, en clair et en sombre', () => {
  // La feuille de style fait l'opacité de la densité (style.css, `.bande`) ; ici, la même formule, aux départs écrits par
  // la Direction artistique : 0,75 en clair, 0,55 en sombre.
  const opacite = (depart: number, largeur: number) => depart + (1 - depart) * C.densite(largeur);
  assert.equal(opacite(0.75, 950), 0.75);
  assert.equal(opacite(0.55, 950), 0.55);
  assert.equal(opacite(0.75, 250), 1);
  assert.equal(opacite(0.55, 250), 1);
  assert.ok(Math.abs(opacite(0.75, 600) - 0.875) < 1e-12);
});

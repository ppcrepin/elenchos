// L'aide des tests « une lecture ne change rien » (CONTRAT.md, 1.5 ; étape 2, travail 2-0), pour chaque travail :
// une photographie du contenu de toute la base, prise par l'administrateur de la base d'essai, et une fonction qui
// rejoue des lectures et vérifie que la photographie n'a pas bougé.
//
// Exemple, dans le test d'un travail :
//   await lecturesSansEffet(s, base, [['GET', '/api/aujourdhui', { jeton }], ['POST', '/api/fiche', { jeton, corps: { texte: 'T04' } }]]);

import assert from 'node:assert/strict';
import { CARTE } from '../../src/base/carte.ts';
import { toutLeContenu, type BaseDeTest } from './aides.ts';
import type { ServeurDeTest } from './aides-serveur.ts';

/** Toutes les tables de la carte des données (la mémoire des migrations à part). */
export const TABLES_DU_JEU = Object.keys(CARTE).filter((t) => t !== 'migration');

export function photographie(base: BaseDeTest): Promise<string> {
  return toutLeContenu(base, TABLES_DU_JEU);
}

export type Demande = readonly [methode: 'GET' | 'POST', chemin: string, options: { jeton?: string; corps?: unknown }];

/** Joue chaque lecture une fois (une première ouverture peut prolonger une session, une fois par jour : CONTRAT.md,
 *  1.5), photographie la base, rejoue chaque lecture deux fois, et vérifie que rien n'a bougé. Rend les statuts. */
export async function lecturesSansEffet(s: ServeurDeTest, base: BaseDeTest, demandes: readonly Demande[]): Promise<number[]> {
  for (const [m, c, o] of demandes) await s.demande(m, c, o);
  const avant = await photographie(base);
  const statuts: number[] = [];
  for (let tour = 0; tour < 2; tour++) {
    for (const [m, c, o] of demandes) statuts.push((await s.demande(m, c, o)).statut);
  }
  const apres = await photographie(base);
  assert.equal(apres, avant, 'une lecture a changé la base');
  return statuts;
}

// La raison écrite, lot 1 (D-154 point 1 ; plan de Back-end, docs/etape-6/rapports/raison-ecrite-plan-backend.md,
// parties 3 et 5.1) : sans aucune réponse marquée, tout ce que rend le moteur est ce qu'il rendait avant.
//
// Les empreintes ont été calculées sur le moteur du commit 9d62615e, avant la raison écrite. Ce fichier et
// monde-au-hasard.ts n'utilisent que ce que ce moteur avait déjà : ils y passent aussi, à l'exécution (`tsc`, lui,
// refuserait sous l'ancien type les `ecrite: true` de monde-au-hasard.ts). Pour le revérifier :
// `git checkout 9d62615e -- src/regles`, puis `node --test tests/regles/raison-ecrite-invariance.test.ts`, puis
// `git checkout HEAD -- src/regles`.
//
// Ce qui est comparé, sur 200 mondes tirés au hasard (monde-au-hasard.ts), chacun une semaine de deux cercles :
// - les cartes servies : réponses possibles, surprises, classement, places, remplacements de R4, carte « qui et
//   pourquoi », ordre, visages proposés, répartition de R8 ;
// - la révélation : verdict, juste, jumeau, auteur après échange (R4), raison cachée trouvée, passe comptée, hasard de
//   chaque carte et de la manche (D-041), points ;
// - les titres : comptes de la semaine ; Le Devin, Le Mystère, Le Fidèle, la surprise de la semaine, Le Sans-Faute, et
//   leurs départages ; « ses surprises » ;
// - le portrait : curseurs, vue du cercle chaque jour, Le Pas de Côté et phrase du jour de chaque réponse, phrase du
//   dimanche, barre, ordre de Moi.
// Une empreinte par famille dit laquelle a changé, si l'une change. Les dix journées de regles.md (journees.test.ts),
// les règles chiffrées (regles-chiffrees.test.ts) et la comparaison avec l'essai 2 (comparaison-essai.test.ts) passent
// aussi sans aucun changement. Écart au plan (partie 3) : les tempéraments ne sont pas comparés avec et sans marques.
// Ils ne reçoivent que des positions (`comptesTemperament`, `temperaments`), jamais une réponse : la marque ne peut pas
// y entrer, et la comparaison porterait sur des entrées identiques.

import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { identiques, type ChoixRaison, type Niveau, type ReponseMoteur } from '../../src/regles/index.ts';
import { empreintes } from './monde-au-hasard.ts';

describe('La raison écrite, lot 1 : sans aucune réponse marquée, les résultats d’aujourd’hui sont inchangés', () => {
  test('200 mondes : cartes servies, verdicts et points, titres, portrait ont les empreintes du moteur d’avant (9d62615e)', () => {
    const { empreintes: e, vus } = empreintes(200, 11, 0);
    assert.deepEqual(e, {
      cartes: '866c2e6fac4582b651e07a0257f0644f6291b191cf77bb66852dcd5fede73f20',
      revelation: '5cdcc8eecec429a50482d2192fa30b3b91acbe170f2bfa42335f77305df1595a',
      titres: '7577eb86174a3474f142c71ca3f314f07d568104db9d9b038ef26af5a24c22f1',
      portrait: '819b7544085a1d418efd4d3e2fd133d299308a6b965612e3aab53759533c27f2',
    });
    // Les cas rares ont bien été rencontrés : remplacements de R4, jumeaux, échanges entre cartes identiques, raisons
    // cachées trouvées, titres attribués, « ses surprises », curseurs nets, Pas de Côté.
    for (const [quoi, n] of Object.entries(vus)) assert.ok(n >= 40, `${quoi} : ${n}`);
  });

  test('deux réponses sans marque sont identiques comme avant : même position et même raison, sur les 625 paires', () => {
    const toutes: ReponseMoteur[] = [];
    for (const niveau of [1, 2, 3, 4, 5] as Niveau[]) {
      for (const raison of ['aucune', 1, 2, 3, 4] as ChoixRaison[]) toutes.push({ niveau, raison });
    }
    for (const a of toutes) for (const b of toutes) assert.equal(identiques(a, b), a.niveau === b.niveau && a.raison === b.raison);
  });
});

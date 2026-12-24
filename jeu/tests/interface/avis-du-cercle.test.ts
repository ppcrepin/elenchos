// Le mot sous le trait de l'avis du cercle, sans navigateur (D-133 point 1 ; D-134 ; public/ecrans/revelation.js,
// `motSousLeTrait` et son tableau `MOT_DU_MILIEU`) : les dix paires de réponses du milieu différentes, une par ligne du
// tableau ci-dessous, et jamais « entre … et … ». L'écran et la règle 10 (src/regles/revelation.ts, `motDuMilieu`, d'où
// la phrase « Ton cercle… » suit le mot, D-134 point 5) ont chacun ce tableau : ils doivent dire le même mot, pour que
// la phrase et le mot ne se contredisent jamais. Le même mot à l'écran, dans Chromium :
// tests/navigateur/avis-du-cercle.test.ts.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MOT_DU_MILIEU as MOT_DU_SERVEUR, motDuMilieu } from '../../src/regles/revelation.ts';
import { interfaceJs } from './aides.ts';

type Position = 1 | 2 | 3 | 4 | 5;
const R = await interfaceJs<{ MOT_DU_MILIEU: Readonly<Record<string, Position>>; motSousLeTrait(milieu: readonly Position[]): Position | null }>('ecrans/revelation.js');

/** Les dix paires et le niveau qui s'écrit sous le trait (D-134, le tableau du point 1 au point 3). */
const PAIRES: readonly [Position, Position, Position][] = [
  // Voisines : celle des deux qui est la plus près de Neutre (D-134 point 2).
  [1, 2, 2], // Très défavorable et Défavorable : Défavorable
  [2, 3, 3], // Défavorable et Neutre : Neutre
  [3, 4, 3], // Neutre et Favorable : Neutre
  [4, 5, 4], // Favorable et Très favorable : Favorable
  // Un niveau juste au milieu : lui (D-133 point 1 ; D-134 point 1).
  [1, 3, 2], // Très défavorable et Neutre : Défavorable
  [2, 4, 3], // Défavorable et Favorable : Neutre
  [3, 5, 4], // Neutre et Très favorable : Favorable
  [1, 5, 3], // Très défavorable et Très favorable : Neutre
  // Deux niveaux entre elles : Neutre (D-134 point 3).
  [1, 4, 3], // Très défavorable et Favorable : Neutre
  [2, 5, 3], // Défavorable et Très favorable : Neutre
];

test('le mot sous le trait : les dix paires de réponses du milieu différentes, toujours un seul niveau (D-134)', () => {
  assert.equal(PAIRES.length, 10);
  assert.deepEqual(Object.keys(R.MOT_DU_MILIEU).sort(), PAIRES.map(([a, b]) => `${a}-${b}`).sort());
  for (const [a, b, mot] of PAIRES) {
    assert.equal(R.motSousLeTrait([a, b]), mot, `${a} et ${b}`);
    // L'ordre des deux ne compte pas.
    assert.equal(R.motSousLeTrait([b, a]), mot, `${b} et ${a}`);
    // Le mot est toujours l'une des deux réponses ou un niveau entre elles, jamais au-delà.
    assert.ok(mot >= a && mot <= b, `${a} et ${b} : ${mot}`);
  }
});

test('un seul milieu, ou deux fois le même : la réponse où tombe le trait ; aucun milieu : rien', () => {
  for (const p of [1, 2, 3, 4, 5] as const) {
    assert.equal(R.motSousLeTrait([p]), p);
    assert.equal(R.motSousLeTrait([p, p]), p);
  }
  assert.equal(R.motSousLeTrait([]), null);
});

test('l’écran et la règle 10 disent le même mot, pour chaque milieu (la phrase suit le mot de la règle)', () => {
  assert.deepEqual({ ...R.MOT_DU_MILIEU }, { ...MOT_DU_SERVEUR });
  const tous = [1, 2, 3, 4, 5] as const;
  const milieux: Position[][] = [[], ...tous.map((p) => [p]), ...tous.flatMap((x) => tous.map((y) => [x, y]))];
  for (const m of milieux) assert.equal(R.motSousLeTrait(m), motDuMilieu(m), m.join(' et '));
});

// Le mot sous le trait de l'avis du cercle, sans navigateur (D-133 point 1 ; public/ecrans/revelation.js,
// `motSousLeTrait` et son tableau `MOT_DU_MILIEU`) : les dix paires de réponses du milieu différentes, une par ligne du
// tableau ci-dessous. La règle complète (D-133 point 2, posée au porteur) changera ce tableau et celui du code, rien
// d'autre. Le même mot à l'écran, dans Chromium : tests/navigateur/avis-du-cercle.test.ts.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { interfaceJs } from './aides.ts';

type Position = 1 | 2 | 3 | 4 | 5;
type Mot = { position: Position } | { entre: readonly [Position, Position] } | null;
const R = await interfaceJs<{ MOT_DU_MILIEU: Readonly<Record<string, Position | null>>; motSousLeTrait(milieu: readonly Position[]): Mot }>('ecrans/revelation.js');

/** Les dix paires : le niveau qui s'écrit, ou « entre ». */
const PAIRES: readonly [Position, Position, Position | 'entre'][] = [
  [1, 2, 'entre'], // voisines : ouvert (D-133 point 2)
  [2, 3, 'entre'],
  [3, 4, 'entre'],
  [4, 5, 'entre'],
  [1, 3, 2], // Très défavorable et Neutre : Défavorable (lecture de l'équipe, à confirmer)
  [2, 4, 3], // Défavorable et Favorable : Neutre (décidé)
  [3, 5, 4], // Neutre et Très favorable : Favorable (lecture de l'équipe, à confirmer)
  [1, 5, 3], // Très défavorable et Très favorable : Neutre (lecture de l'équipe, à confirmer)
  [1, 4, 'entre'], // deux niveaux entre elles : ouvert (D-133 point 2)
  [2, 5, 'entre'],
];

test('le mot sous le trait : les dix paires de réponses du milieu différentes (D-133 point 1)', () => {
  assert.equal(PAIRES.length, 10);
  assert.deepEqual(Object.keys(R.MOT_DU_MILIEU).sort(), PAIRES.map(([a, b]) => `${a}-${b}`).sort());
  for (const [a, b, mot] of PAIRES) {
    const attendu = mot === 'entre' ? { entre: [a, b] } : { position: mot };
    assert.deepEqual(R.motSousLeTrait([a, b]), attendu, `${a} et ${b}`);
    // L'ordre des deux ne compte pas.
    assert.deepEqual(R.motSousLeTrait([b, a]), attendu, `${b} et ${a}`);
  }
});

test('un seul milieu, ou deux fois le même : la réponse où tombe le trait ; aucun milieu : rien', () => {
  for (const p of [1, 2, 3, 4, 5] as const) {
    assert.deepEqual(R.motSousLeTrait([p]), { position: p });
    assert.deepEqual(R.motSousLeTrait([p, p]), { position: p });
  }
  assert.equal(R.motSousLeTrait([]), null);
});

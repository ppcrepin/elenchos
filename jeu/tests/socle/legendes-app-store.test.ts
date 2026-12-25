// Les légendes des captures de l'App Store (outils/legendes-app-store.ts ; rapport
// docs/etape-6/rapports/captures-legendes.md) : les mots sont ceux de la fiche, avec la typographie française, et les
// quatre captures du dossier sont au format qu'Apple accepte. Sans navigateur ni base. Il lit docs/ : il n'a pas le
// suffixe « -sans-base », pour ne pas tourner à la fabrication chez l'hébergeur, qui n'a que jeu/.
// Le dossier lu est celui du dépôt (docs/etape-6/sortie/captures/), ou celui que donne ELENCHOS_CAPTURES : pour
// vérifier des captures fraîches avant de les ranger (outils/captures-app-store.ts).

import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { test } from 'node:test';
import { ecartsAvecLaFiche, FICHE, LEGENDES, legendesDeLaFiche, SOUS_DOSSIER_ECRANS, typographier } from '../../outils/legendes-app-store.ts';

const CAPTURES = process.env.ELENCHOS_CAPTURES
  ? resolve(process.env.ELENCHOS_CAPTURES)
  : join(import.meta.dirname, '..', '..', '..', 'docs', 'etape-6', 'sortie', 'captures');

test('la typographie française : apostrophe courbe, espace fine insécable avant « ? »', () => {
  assert.equal(typographier("Qui, dans ton cercle, a pensé ça ?"), 'Qui, dans ton cercle, a pensé ça\u202F?');
  assert.equal(typographier('de l\'Assemblée'), 'de l’Assemblée');
  assert.equal(typographier('Le Devin : Camille'), 'Le Devin\u00A0: Camille');
  for (const l of LEGENDES) {
    for (const ligne of [l.forte, l.petite ?? '']) {
      assert.equal(ligne, typographier(ligne), `${l.nom} : « ${ligne} » n'est pas typographiée`);
      assert.doesNotMatch(ligne, /'/, `${l.nom} : apostrophe droite`);
    }
  }
});

test('les légendes sont celles de la fiche, mot pour mot, dans l’ordre des captures', () => {
  const md = readFileSync(FICHE, 'utf8');
  assert.deepEqual(ecartsAvecLaFiche(md), []);
  assert.deepEqual([...legendesDeLaFiche(md).keys()], LEGENDES.map((l) => l.nom));
  assert.equal(LEGENDES.find((l) => l.nom === '3-revelation-18h')?.petite, null);
});

test('le dossier des captures : les quatre légendées au format d’Apple, et leurs écrans bruts', () => {
  for (const l of LEGENDES) {
    for (const f of [join(CAPTURES, `${l.nom}.png`), join(CAPTURES, SOUS_DOSSIER_ECRANS, `ecran-${l.nom}.png`)]) {
      assert.ok(existsSync(f), `${f} absent`);
      const entete = readFileSync(f).subarray(0, 26);
      assert.equal(entete.subarray(12, 16).toString('latin1'), 'IHDR');
      assert.deepEqual([entete.readUInt32BE(16), entete.readUInt32BE(20)], [1290, 2796], `${f} : taille`);
      // Type de couleur 2 : RVB, sans couche de transparence.
      assert.equal(entete[25], 2, `${f} : type de couleur`);
    }
  }
});

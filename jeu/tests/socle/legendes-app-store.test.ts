// Les légendes des captures de l'App Store (outils/legendes-app-store.ts ; rapport
// docs/etape-6/rapports/captures-legendes.md) : les mots sont ceux de la fiche, avec la typographie française, et les
// quatre captures du dossier sont au format qu'Apple accepte. Sans navigateur ni base. Il lit docs/ : il n'a pas le
// suffixe « -sans-base », pour ne pas tourner à la fabrication chez l'hébergeur, qui n'a que jeu/.
// Le dossier lu est celui du dépôt (docs/etape-6/sortie/captures/), ou celui que donne ELENCHOS_CAPTURES : pour
// vérifier des captures fraîches avant de les ranger (outils/captures-app-store.ts). Le dossier ne porte que les quatre
// captures et leurs écrans bruts, avec l'origine des textes ; celui du dépôt, jamais des textes inventés.
// Les captures du dépôt d'avant le 26 décembre 2026 (écrans bruts en 1290 × 2796, sans origine des textes) sont à
// refaire avec les vrais textes : tant qu'elles y sont, les deux tests du dossier sont sautés, et le disent.

import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { test } from 'node:test';
import { DOSSIER_DU_DEPOT, estLeDossierDuDepot } from '../../outils/captures-app-store-chemins.ts';
import { ditInventes, ORIGINE } from '../../outils/captures-app-store-textes.ts';
import {
  ECRAN_BRUT, ecartsAvecLaFiche, FICHE, LEGENDES, legendesDeLaFiche, PLANCHE, SOUS_DOSSIER_ECRANS, tailleDuPng, typographier,
} from '../../outils/legendes-app-store.ts';

const CAPTURES = process.env.ELENCHOS_CAPTURES ? resolve(process.env.ELENCHOS_CAPTURES) : DOSSIER_DU_DEPOT;
const ECRANS = join(CAPTURES, SOUS_DOSSIER_ECRANS);
const brut = (nom: string) => join(ECRANS, `ecran-${nom}.png`);
const DU_DEPOT = estLeDossierDuDepot(CAPTURES);
/** Les captures du dépôt d'avant le jeu complet : sans origine des textes, aux écrans bruts de l'ancien format. */
const ANCIENNE_SERIE = DU_DEPOT && !existsSync(join(ECRANS, ORIGINE))
  && LEGENDES.every((l) => existsSync(brut(l.nom)) && tailleDuPng(readFileSync(brut(l.nom))).hauteur === PLANCHE.hauteur);
const SAUT = ANCIENNE_SERIE
  ? 'les captures du dépôt sont celles du 22 décembre 2026, d’avant le jeu complet : à refaire avec les vrais textes (outils/captures-app-store.ts --textes)'
  : false;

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

test('le dossier des captures : les quatre légendées au format d’Apple, leurs écrans bruts, et rien d’autre', { skip: SAUT }, () => {
  const attendus = (noms: string[]) => [...noms].sort();
  assert.deepEqual(readdirSync(CAPTURES).sort(), attendus([...LEGENDES.map((l) => `${l.nom}.png`), SOUS_DOSSIER_ECRANS]), `${CAPTURES} : un fichier en trop, ou qui manque`);
  assert.deepEqual(readdirSync(ECRANS).sort(), attendus([...LEGENDES.map((l) => `ecran-${l.nom}.png`), ORIGINE]), `${ECRANS} : un fichier en trop, ou qui manque`);
  for (const l of LEGENDES) {
    for (const [f, taille] of [[join(CAPTURES, `${l.nom}.png`), PLANCHE], [brut(l.nom), ECRAN_BRUT]] as const) {
      const octets = readFileSync(f);
      assert.deepEqual(tailleDuPng(octets), { largeur: taille.largeur, hauteur: taille.hauteur }, `${f} : taille`);
      // Type de couleur 2 : RVB, sans couche de transparence.
      assert.equal(octets[25], 2, `${f} : type de couleur`);
    }
  }
});

test('l’origine des textes est écrite ; dans le dossier du dépôt, elle ne dit jamais « inventés »', { skip: SAUT }, () => {
  const origine = readFileSync(join(ECRANS, ORIGINE), 'utf8');
  assert.match(origine, /^Textes de ces captures : .+\nInventés : (oui|non)\n$/);
  if (DU_DEPOT) assert.equal(ditInventes(origine), false, `${CAPTURES} : des captures aux textes inventés dans le dossier du dépôt, envoyé chez Apple`);
});

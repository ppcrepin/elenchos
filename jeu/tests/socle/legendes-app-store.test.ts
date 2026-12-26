// Les légendes des captures de l'App Store (outils/legendes-app-store.ts ; rapport
// docs/etape-6/rapports/captures-legendes.md) : les mots sont ceux de la fiche, avec la typographie française, et les
// quatre captures du dossier sont au format qu'Apple accepte. Sans navigateur ni base. Il lit docs/ : il n'a pas le
// suffixe « -sans-base », pour ne pas tourner à la fabrication chez l'hébergeur, qui n'a que jeu/.
// Le dossier lu est celui du dépôt (docs/etape-6/sortie/captures/), ou celui que donne ELENCHOS_CAPTURES : pour
// vérifier des captures fraîches avant de les ranger (outils/captures-app-store.ts). Le dossier ne porte que les quatre
// captures et leurs écrans bruts, avec l'origine des textes ; celui du dépôt, jamais des textes inventés.
// Les captures du dépôt du 22 décembre 2026, d'avant le jeu complet, sont à refaire avec les vrais textes. Elles sont
// reconnues à l'empreinte SHA-256 de leurs quatre écrans bruts, sans origine des textes (seconde revue de code,
// docs/etape-6/rapports/captures-jeu-complet-revue-de-code-2.md, constat H). Tant qu'elles y sont, le format et l'origine
// sont sautés, et le disent ; un fichier en trop fait toujours échouer. Le saut se retire quand la vraie série est rangée.

import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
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
/** Les empreintes SHA-256 des quatre écrans bruts du 22 décembre 2026, dans l'ordre des captures. */
const EMPREINTES_DE_L_ANCIENNE_SERIE: readonly string[] = [
  '891a9f71d7add26cbc0e2483dfdc1613f18521eaca946218842f0fc1bf904dd7',
  'e10cd989eb39c0b5022fcda8159cc043a1102583510fe47d13fc63a12c202172',
  'ff4159d28bb7904b001e6d1a6ea282d2cc1376f7d62ecb72be593deed2a5e320',
  'cca2dc3e3e0ef03ae3fd746f82e0fd5971006820c0dcbf0dd8d350501108a1c4',
];
const empreinte = (f: string) => createHash('sha256').update(readFileSync(f)).digest('hex');
/** Les captures du dépôt du 22 décembre 2026 : leurs quatre écrans bruts, à l'octet près, et pas d'origine des textes. */
const ANCIENNE_SERIE = DU_DEPOT && !existsSync(join(ECRANS, ORIGINE))
  && LEGENDES.every((l, i) => existsSync(brut(l.nom)) && empreinte(brut(l.nom)) === EMPREINTES_DE_L_ANCIENNE_SERIE[i]);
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

test('le dossier des captures : les quatre légendées, leurs écrans bruts, l’origine, et rien d’autre', () => {
  const attendus = (noms: string[]) => [...noms].sort();
  // L'ancienne série n'a pas d'origine des textes : c'est à quoi on la reconnaît.
  const dansEcrans = [...LEGENDES.map((l) => `ecran-${l.nom}.png`), ...(ANCIENNE_SERIE ? [] : [ORIGINE])];
  assert.deepEqual(readdirSync(CAPTURES).sort(), attendus([...LEGENDES.map((l) => `${l.nom}.png`), SOUS_DOSSIER_ECRANS]), `${CAPTURES} : un fichier en trop, ou qui manque`);
  assert.deepEqual(readdirSync(ECRANS).sort(), attendus(dansEcrans), `${ECRANS} : un fichier en trop, ou qui manque`);
});

test('le dossier des captures : les quatre légendées au format d’Apple, et leurs écrans bruts au format de la série', { skip: SAUT }, () => {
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

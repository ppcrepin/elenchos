// Les interrupteurs de l'interface qui ne s'allument pas seuls, vérifiés à chaque fabrication (`npm run build`), sans
// base (revue des phases 3 et 4 du lot 7 écrans, remarque 7) :
// - « Qui, durée, droits » en pages (`QDD_EN_PAGES`, public/ecrans/droits-pages.js ; D-115, point 2) ne s'allume
//   qu'avec ses onze parties ouvertes, condition de Juridique (rapports/qui-duree-droits-pages-juridique.md, 1.2 et
//   1.4) : un titre du sommaire qui ne mène nulle part rendrait sa partie inaccessible (RGPD, articles 12.1 et 13). Il
//   est livré allumé depuis l'intégration 3, avec le texte de la partie 10.1 du fichier des mots ;
// - les points A et C de « Quitter un cercle » (`QUITTER_POINT_A`, `QUITTER_POINT_C`, public/ecrans/reglages.js) : le
//   point A dit au dernier à partir que le cercle vide est effacé avec son histoire, et le point C, à qui quitte son
//   dernier cercle, que Le Mesuré et Le Tranché partent avec lui. Le porteur a retenu les deux (D-121 points 2 et 3 :
//   « L'écran de départ le prévient ») : ils sont livrés allumés avec la mise en ligne de « Quitter », comme
//   l'effacement des cercles vides du serveur (tests/socle/cercles-vides-sans-base.test.ts). Éteints, le serveur
//   effacerait sans que l'écran ait prévenu.
// tests/interface/textes.test.ts vérifie déjà le premier, mais ne tourne pas à la fabrication.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { interfaceJs } from '../interface/aides.ts';

test('« Qui, durée, droits » en pages : livré allumé (intégration 3), jamais avec moins de onze parties qui s’ouvrent', async () => {
  const { QDD_EN_PAGES, PARTIES_CONSTRUITES } = await interfaceJs<{ QDD_EN_PAGES: boolean; PARTIES_CONSTRUITES: number }>('ecrans/droits-pages.js');
  const { TEXTES } = await interfaceJs<{ TEXTES: { reglages: { n6: { sections: readonly unknown[] } } } }>('textes.js');
  const parties = TEXTES.reglages.n6.sections.length;
  assert.equal(QDD_EN_PAGES, true, 'livré allumé, avec le texte de la partie 10.1');
  if (QDD_EN_PAGES) {
    assert.ok(PARTIES_CONSTRUITES >= 11, `QDD_EN_PAGES allumé avec ${PARTIES_CONSTRUITES} parties sur 11 : chaque partie doit s'ouvrir (Juridique, qui-duree-droits-pages-juridique.md, 1.2 et 1.4)`);
    assert.ok(PARTIES_CONSTRUITES >= parties, `QDD_EN_PAGES allumé avec ${PARTIES_CONSTRUITES} parties sur les ${parties} de N6`);
  }
});

test('« Quitter un cercle » : les points A et C sont allumés, comme l’effacement des cercles vides (D-121 points 2 et 3)', async () => {
  const { QUITTER_POINT_A, QUITTER_POINT_C } = await interfaceJs<{ QUITTER_POINT_A: boolean; QUITTER_POINT_C: boolean }>('ecrans/reglages.js');
  const { EFFACER_LES_CERCLES_VIDES } = await import('../../src/base/effacement.ts');
  assert.equal(QUITTER_POINT_A, true, 'le point A : le dernier à partir est prévenu que le cercle vide est effacé (D-121 point 2)');
  assert.equal(QUITTER_POINT_A, EFFACER_LES_CERCLES_VIDES, 'le point A et l’effacement des cercles vides vont ensemble : jamais l’un sans l’autre');
  assert.equal(QUITTER_POINT_C, true, 'le point C : qui quitte son dernier cercle est prévenu que Le Mesuré et Le Tranché partent (D-121 point 3), que le serveur efface déjà');
});

// Les interrupteurs de l'interface qui ne s'allument pas seuls, vérifiés à chaque fabrication (`npm run build`), sans
// base (revue des phases 3 et 4 du lot 7 écrans, remarque 7) :
// - « Qui, durée, droits » en pages (`QDD_EN_PAGES`, public/ecrans/droits-pages.js ; D-115, point 2) ne s'allume
//   qu'avec ses onze parties ouvertes, condition de Juridique (rapports/qui-duree-droits-pages-juridique.md, 1.2 et
//   1.4) : un titre du sommaire qui ne mène nulle part rendrait sa partie inaccessible (RGPD, articles 12.1 et 13) ;
// - les points A et C de « Quitter un cercle » (`QUITTER_POINT_A`, `QUITTER_POINT_C`, public/ecrans/reglages.js)
//   attendent la réponse du porteur (D-115, « En attente du porteur ») : le point A efface pour de bon le cercle vide et
//   son histoire, et le point C Le Mesuré et Le Tranché avec le dernier cercle, deux effacements de données de joueurs
//   que D-102, point 3, lui réserve sans exception. Ils restent éteints tant qu'il n'a pas répondu ; ce test s'en va,
//   point par point, avec sa réponse.
// tests/interface/textes.test.ts vérifie déjà le premier, mais ne tourne pas à la fabrication.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { interfaceJs } from '../interface/aides.ts';

test('« Qui, durée, droits » en pages : jamais allumé avec moins de onze parties qui s’ouvrent', async () => {
  const { QDD_EN_PAGES, PARTIES_CONSTRUITES } = await interfaceJs<{ QDD_EN_PAGES: boolean; PARTIES_CONSTRUITES: number }>('ecrans/droits-pages.js');
  const { TEXTES } = await interfaceJs<{ TEXTES: { reglages: { n6: { sections: readonly unknown[] } } } }>('textes.js');
  const parties = TEXTES.reglages.n6.sections.length;
  assert.equal(typeof QDD_EN_PAGES, 'boolean');
  if (QDD_EN_PAGES) {
    assert.ok(PARTIES_CONSTRUITES >= 11, `QDD_EN_PAGES allumé avec ${PARTIES_CONSTRUITES} parties sur 11 : chaque partie doit s'ouvrir (Juridique, qui-duree-droits-pages-juridique.md, 1.2 et 1.4)`);
    assert.ok(PARTIES_CONSTRUITES >= parties, `QDD_EN_PAGES allumé avec ${PARTIES_CONSTRUITES} parties sur les ${parties} de N6`);
  }
});

test('« Quitter un cercle » : les points A et C restent éteints, en attente du porteur (D-102, point 3 ; D-115, « En attente du porteur »)', async () => {
  const { QUITTER_POINT_A, QUITTER_POINT_C } = await interfaceJs<{ QUITTER_POINT_A: boolean; QUITTER_POINT_C: boolean }>('ecrans/reglages.js');
  assert.equal(QUITTER_POINT_A, false, 'le point A (le cercle vide effacé, avec son histoire) attend la réponse du porteur : D-102, point 3, lui réserve ce qui efface pour de bon des données de joueurs');
  assert.equal(QUITTER_POINT_C, false, 'le point C (Le Mesuré et Le Tranché effacés avec le dernier cercle) attend la réponse du porteur : D-102, point 3');
});

// L'interrupteur des cercles vides, tel qu'il est livré (src/base/effacement.ts, `EFFACER_LES_CERCLES_VIDES` ; revue de
// code du lot 7, troisième tour, constat 2). Sans base : ce fichier tourne aussi dans `npm run build`, chez Scalingo,
// avant chaque installation ; s'il échoue, l'installation échoue et l'ancienne version continue.
//
// Ce qui est vérifié : l'interrupteur est livré éteint. Effacer un cercle quitté par son dernier membre efface pour de bon
// des données de joueurs (ses titres passés compris) : D-102, point 3, le réserve au porteur, et D-115 (« En attente du
// porteur », point A) attend sa réponse. Les autres tests allument ou éteignent l'interrupteur pour eux-mêmes
// (`basculerLesCerclesVides`) : aucun ne lit sa valeur livrée, sauf celui-ci.
//
// Le jour où le porteur répond « Effacer le cercle vide », ce test change avec la constante, dans la même livraison que
// `QUITTER_POINT_A` des écrans (la ligne « Si personne d'autre n'est dans ce cercle, il est effacé, avec ses titres. »).

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cerclesVidesEffaces, EFFACER_LES_CERCLES_VIDES } from '../../src/base/effacement.ts';

test('l’effacement des cercles restés vides est livré éteint, en attente du porteur (D-102 point 3 ; D-115, point A)', () => {
  assert.equal(EFFACER_LES_CERCLES_VIDES, false,
    'D-102 point 3 et D-115 point A : l’effacement d’un cercle vide attend la réponse du porteur ; ne l’allumer qu’avec elle');
  assert.equal(cerclesVidesEffaces(), false, 'sans bascule de test, le serveur lit la valeur livrée');
});

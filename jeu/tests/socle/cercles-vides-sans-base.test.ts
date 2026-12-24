// L'interrupteur des cercles vides, tel qu'il est livré (src/base/effacement.ts, `EFFACER_LES_CERCLES_VIDES` ; revue de
// code du lot 7, troisième tour, constat 2). Sans base : ce fichier tourne aussi dans `npm run build`, chez Scalingo,
// avant chaque installation ; s'il échoue, l'installation échoue et l'ancienne version continue.
//
// Ce qui est vérifié : l'interrupteur est livré allumé. Effacer un cercle quitté par son dernier membre efface pour de bon
// des données de joueurs (ses titres passés compris) : D-102, point 3, le réservait au porteur, qui a retenu « Effacer le
// cercle vide » (D-121 point 2) ; l'effacement s'allume avec la mise en ligne de « Quitter », pas avant (D-121, « Ce qui
// en découle »). Les autres tests allument ou éteignent l'interrupteur pour eux-mêmes (`basculerLesCerclesVides`) : aucun
// ne lit sa valeur livrée, sauf celui-ci.
//
// Il va avec `QUITTER_POINT_A` des écrans, allumé dans la même livraison (la ligne « Personne d’autre n’est dans ce
// cercle : il est effacé, avec ses titres. Tes réponses restent dans ton compte. ») : tests/socle/interrupteurs-sans-base.test.ts.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cerclesVidesEffaces, EFFACER_LES_CERCLES_VIDES } from '../../src/base/effacement.ts';

test('l’effacement des cercles restés vides est livré allumé, avec « Quitter » (D-121 point 2)', () => {
  assert.equal(EFFACER_LES_CERCLES_VIDES, true,
    'D-121 point 2 : le cercle vide est effacé, et l’effacement s’allume avec la mise en ligne de « Quitter »');
  assert.equal(cerclesVidesEffaces(), true, 'sans bascule de test, le serveur lit la valeur livrée');
});

// `POST /api/proche`, l'écran d'un proche (4.3 ; CONTRAT.md, 2.10). Seul auteur : le lot 4 du jeu entier
// (docs/etape-6/plan-jeu-entier-avant-sortie.md, partie A).
//
// FORME MINIMALE, posée par le lot 0 (le socle) : la version du lot 4 remplace ce fichier en entier. Le branchement
// (routes.ts) n'exige que ceci :
//
//   export function creerProche(d: DependancesRoutes): { table: TableDuModule<'proche'> }
//
// - `table` ne peut servir que `POST /api/proche` (le registre, routes/index.ts). Vide, la route répond `introuvable`,
//   comme toute route du contrat pas encore servie (CONTRAT.md, partie 6) ;
// - l'objet rendu peut porter d'autres parties : routes.ts ne lit que `table` ;
// - un paramètre de plus (une partie d'un autre module) demande une ligne de routes.ts : le lot 4 la donne dans son
//   rapport, et l'intégration l'écrit (seuls le lot 0 et l'intégration écrivent routes.ts).
// Une fois la route servie, sa ligne part de la liste des routes pas encore servies (tests/socle/serveur-http.test.ts).

import type { DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';

export function creerProche(_d: DependancesRoutes): { table: TableDuModule<'proche'> } {
  return { table: {} };
}

// `POST /api/cercle/quitter`, quitter un cercle (5.7 ; règle 4 ; CONTRAT.md, 2.6), et la partie « premier cercle » de
// `GET /api/etat` (2.1, `Parcours`). Seul auteur : le lot 7 du jeu entier
// (docs/etape-6/plan-jeu-entier-avant-sortie.md, partie A).
//
// FORME MINIMALE, posée par le lot 0 (le socle) : la version du lot 7 remplace ce fichier en entier. Le branchement
// (routes.ts) n'exige que ceci :
//
//   export function creerQuitter(d: DependancesRoutes, parties: { avantDepart: AvantDepart }): {
//     table: TableDuModule<'quitter'>;
//     premierCercle(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<boolean>;
//   }
//
// - `parties.avantDepart` : l'accroche des départs de Deviner (routes/deviner.ts), la même que reçoit « Tout effacer »
//   (routes/reglages.ts, type `AvantDepart`). À appeler au nom du partant, sous le module du jeu, dans la transaction
//   qui efface sa place, AVANT de l'effacer, avec le seul cercle quitté (son quatrième paramètre) ;
// - `table` ne peut servir que `POST /api/cercle/quitter` (le registre, routes/index.ts). Vide, la route répond
//   `introuvable`, comme toute route du contrat pas encore servie (CONTRAT.md, partie 6) ;
// - `premierCercle`, pour `GET /api/etat` (routes/etat.ts), appelée seulement pour un compte sans aucun cercle : faux
//   s'il en a quitté un (l'écran 5.1 dit alors autre chose). Elle venait de moi.ts jusqu'au lot 0. Toujours vrai ici,
//   comme avant : aucune marque de départ n'est encore gardée (la migration de Quitter, réservée au lot 7 ; numéro :
//   DECISIONS-TECHNIQUES.md, en tête) ;
// - l'objet rendu peut porter d'autres parties ; un paramètre de plus demande une ligne de routes.ts : le lot 7 la
//   donne dans son rapport, et l'intégration l'écrit (seuls le lot 0 et l'intégration écrivent routes.ts).
// Une fois la route servie, sa ligne part de la liste des routes pas encore servies (tests/socle/serveur-http.test.ts).

import type pg from 'pg';
import type { ContexteAvecSession } from '../transaction.ts';
import type { DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';
import type { AvantDepart } from './reglages.ts';

export function creerQuitter(_d: DependancesRoutes, _parties: { avantDepart: AvantDepart }): {
  table: TableDuModule<'quitter'>;
  premierCercle(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<boolean>;
} {
  return { table: {}, premierCercle: async () => true };
}

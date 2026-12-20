// Moi (le portrait, les titres, l'historique), l'écran d'un proche, les titres passés d'un cercle, quitter un cercle
// (CONTRAT.md, 2.6, 2.10, 2.11). Étape 3 ; « Quitter un cercle » peut venir plus tôt, avec 2-14 si la voie rapide est
// retenue (plan-etape2.md, partie 9). Seul auteur : le travail qui le construit.
//
// Routes à servir ici : `GET /api/moi`, `GET /api/moi/titres`, `GET /api/moi/historique`, `POST /api/proche`,
// `POST /api/cercle/titres`, `POST /api/cercle/quitter`.
//
// Parties fournies aux assemblages :
// - `premierCercle`, pour `GET /api/etat` (etat.ts) : vrai tant que « Quitter » n'existe pas (aucune date de départ
//   n'est gardée : la marque viendra avec 2-14, migration 0007 réservée, src/base/LISEZMOI.md) ;
// - `vu`, pour `POST /api/vu` (vu.ts) : l'objet `barre_pleine`.

import type pg from 'pg';
import type { ContexteAvecSession } from '../transaction.ts';
import type { DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';
import type { GestesVu } from './vu.ts';

export function creerMoi(_d: DependancesRoutes): {
  table: TableDuModule<'moi'>;
  premierCercle(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<boolean>;
  vu: GestesVu<'barre_pleine'>;
} {
  const table: TableDuModule<'moi'> = {};
  return { table, premierCercle: async () => true, vu: {} };
}

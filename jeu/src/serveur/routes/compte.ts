// Le compte et la connexion, l'écran Rejoindre (CONTRAT.md, 2.5). Travail 2-3 : seul auteur de ce fichier, et de
// ../connexion.ts, pendant l'étape 2.
//
// Routes servies : `POST /api/connexion/debut` et `POST /api/connexion/apple` (étape 1, ../connexion.ts). À servir
// ici : `GET /api/compte`, `POST /api/compte/pseudo`, `POST /api/connexion/echanger`, `POST /api/compte/email`,
// `POST /api/compte/code`, `GET /api/rejoindre`, `POST /api/rejoindre`.
//
// Partie fournie à `GET /api/etat` (etat.ts) : `defi`, le défi d'un autre cercle en cours pour un compte (règle 15).
// Null tant que 2-3 ne l'a pas construit : aucun défi d'un joueur inscrit ne peut encore exister.

import type pg from 'pg';
import type { DefiEnCours } from '../../contrat.ts';
import { creerConnexion } from '../connexion.ts';
import type { ContexteAvecSession } from '../transaction.ts';
import type { DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';

export function creerCompte(d: DependancesRoutes): {
  table: TableDuModule<'compte'>;
  defi(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<DefiEnCours | null>;
} {
  const connexion = creerConnexion(d);
  const table: TableDuModule<'compte'> = {
    'POST /api/connexion/debut': connexion.debut,
    'POST /api/connexion/apple': connexion.apple,
  };
  return { table, defi: async () => null };
}

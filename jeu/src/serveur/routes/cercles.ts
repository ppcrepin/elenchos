// Les cercles, l'invitation, l'annonce d'arrivée et le miroir (CONTRAT.md, 2.6 et 2.7). Travail 2-4 : seul auteur de
// ce fichier pendant l'étape 2.
//
// Routes à servir ici : `GET /api/cercles`, `POST /api/cercle`, `POST /api/cercle/voir`, `POST /api/inviter/voir`,
// `POST /api/inviter`, `GET /api/miroir`, `POST /api/miroir/parier`. (`POST /api/cercle/titres`, `/quitter` et
// `POST /api/proche` sont au module « moi », étape 3 et 2-14.)
//
// Parties fournies aux assemblages :
// - `annonces`, pour `GET /api/etat` (etat.ts) : vide tant que 2-4 ne l'a pas construit, ce qui est vrai à l'étape 1
//   (aucun compte d'invité ne peut encore exister) ;
// - `journee`, pour `GET /api/aujourdhui` (aujourdhui.ts) : le bandeau « Il faut trois joueurs pour deviner. » et
//   l'arrivée « Tu as rejoint {nom}. ». Tant qu'elle n'est pas construite (`partieAConstruire`), Aujourd'hui n'est pas
//   montée et répond `introuvable` (jamais un écran faux) ;
// - `vu`, pour `POST /api/vu` (vu.ts) : les objets `arrivee`, `cercle_lance`, `annonces`.

import type pg from 'pg';
import type { AnnonceArrivee, Aujourdhui } from '../../contrat.ts';
import type { ContexteAvecSession } from '../transaction.ts';
import { partieAConstruire, type DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';
import type { GestesVu } from './vu.ts';

export type PartieJournee = (c: pg.PoolClient, ctx: ContexteAvecSession) => Promise<Pick<Aujourdhui, 'bandeau' | 'arrivee'>>;

export function creerCercles(_d: DependancesRoutes): {
  table: TableDuModule<'cercles'>;
  annonces(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<readonly AnnonceArrivee[]>;
  journee: PartieJournee;
  vu: GestesVu<'arrivee' | 'cercle_lance' | 'annonces'>;
} {
  const table: TableDuModule<'cercles'> = {};
  return {
    table,
    annonces: async () => [],
    journee: partieAConstruire<PartieJournee>('Aujourd’hui : bandeau et arrivée (2-4)'),
    vu: {},
  };
}

// La révélation de 18h et les titres du dimanche, la fiche d'un texte (CONTRAT.md, 2.9 ; règles 10 à 14 ; D-011,
// D-024, D-025, D-067 ; E3, E4, E5). Travail 2-7 : seul auteur de ce fichier pendant l'étape 2.
//
// Routes à servir ici : `GET /api/revelation`, `POST /api/revelation/etape`, `POST /api/fiche`.
//
// Parties fournies aux assemblages :
// - `aOuvrir`, pour `GET /api/etat` (etat.ts) : faux tant que 2-7 ne l'a pas construite, ce qui est vrai à l'étape 1
//   (aucune manche ne peut encore exister) ;
// - `revoir`, pour `GET /api/aujourdhui` (aujourdhui.ts) : la ligne « Finir / Revoir la révélation › » ; tant qu'elle
//   n'est pas construite, Aujourd'hui répond `introuvable` ;
// - `vu`, pour `POST /api/vu` (vu.ts) : l'objet `revelation`, avec les compteurs « révélation ouverte » et « le soir
//   même » (../mesures.ts, `ouverteLeSoirMeme`).
//
// Aides à prendre : ../phrases.ts (`voteAffiche`, `proposePar`, `taRaison`, `deputeDeLaFiche`, `reveleLe`,
// `voteEtAuteursA`) ; l'aide des transactions, avec `figerUnCalcul` pour les titres écrits à la première lecture après
// 18h (CONTRAT.md, partie 3 ; ../transaction.ts).

import type pg from 'pg';
import type { ContexteAvecSession } from '../transaction.ts';
import type { PartieRevoir } from './aujourdhui.ts';
import { partieAConstruire, type DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';
import type { GestesVu } from './vu.ts';

export function creerRevelation(_d: DependancesRoutes): {
  table: TableDuModule<'revelation'>;
  aOuvrir(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<boolean>;
  revoir: PartieRevoir;
  vu: GestesVu<'revelation'>;
} {
  const table: TableDuModule<'revelation'> = {};
  return {
    table,
    aOuvrir: async () => false,
    revoir: partieAConstruire<PartieRevoir>('Aujourd’hui : la ligne de la révélation (2-7)'),
    vu: {},
  };
}

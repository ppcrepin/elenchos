// Deviner (CONTRAT.md, 2.8, « Deviner » ; règles 3, 8 à 10). Travail 2-5 : seul auteur de ce fichier pendant
// l'étape 2. Le travail le plus délicat de l'étape : R8, R3, R4, la carte « qui et pourquoi » en dernier, le brouillon
// gardé à chaque geste, 18h qui ferme la manche telle qu'elle est.
//
// Routes à servir ici : `POST /api/deviner/ouvrir`, `/poser`, `/pourquoi`, `/passer`, `/valider`, `POST /api/geste`.
//
// Partie fournie à `GET /api/aujourdhui` (aujourdhui.ts) : `partie`, la manche à jouer et le repère de Deviner. Tant
// qu'elle n'est pas construite (`partieAConstruire`), `GET /api/aujourdhui` n'est pas montée et répond `introuvable`.

import type { PartieDeviner } from './aujourdhui.ts';
import { partieAConstruire, type DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';

export function creerDeviner(_d: DependancesRoutes): { table: TableDuModule<'deviner'>; partie: PartieDeviner } {
  const table: TableDuModule<'deviner'> = {};
  return {
    table,
    partie: partieAConstruire<PartieDeviner>('Aujourd’hui : Deviner (2-5)'),
  };
}

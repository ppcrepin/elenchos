// Répondre et l'attente de 18h (CONTRAT.md, 2.8, « Répondre » et « En attendant » ; règles 3, 6, 18 ; R1, R10).
// Travail 2-6 : seul auteur de ce fichier pendant l'étape 2.
//
// Routes à servir ici : `POST /api/repondre/ouvrir`, `POST /api/repondre` (réponse en retard comprise jusqu'à 18h10),
// `POST /api/duree-raison`.
//
// Parties fournies à `GET /api/aujourdhui` (aujourdhui.ts) : `partie` (le texte du jour, s'il n'a pas encore de
// réponse) et `enAttendant` (la phrase du jour, le compte à rebours, « Déjà joué aujourd'hui »). Tant qu'elles ne sont
// pas construites (`partieAConstruire`), `GET /api/aujourdhui` n'est pas montée et répond `introuvable`.

import type { PartieEnAttendant, PartieRepondre } from './aujourdhui.ts';
import { partieAConstruire, type DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';

export function creerRepondre(_d: DependancesRoutes): {
  table: TableDuModule<'repondre'>;
  partie: PartieRepondre;
  enAttendant: PartieEnAttendant;
} {
  const table: TableDuModule<'repondre'> = {};
  return {
    table,
    partie: partieAConstruire<PartieRepondre>('Aujourd’hui : Répondre (2-6)'),
    enAttendant: partieAConstruire<PartieEnAttendant>('Aujourd’hui : En attendant (2-6)'),
  };
}

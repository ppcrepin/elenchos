// Les compteurs des pages web et de l'application ouverte sur un iPad ou un Mac (`POST /api/compteur`, CONTRAT.md,
// 2.15). Travail 2-10 : seul auteur de ce fichier pendant l'étape 2. Les navigations web (la page publique, la
// confidentialité, la page d'invitation, le fichier d'association, le retour de Google : CONTRAT.md, 2.14) ne sont pas
// des routes JSON : elles se branchent dans ../serveur.ts, à la place de la réponse 404 sans corps, par 2-10 (et 2-3
// pour le retour de Google).
//
// Route à servir ici : `POST /api/compteur`. D'ici là, l'application l'envoie déjà à chaque ouverture sur un iPad ou un
// Mac et reçoit `introuvable`, sans conséquence (CONTRAT.md, 2.17).

import type { DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';

export function creerWeb(_d: DependancesRoutes): { table: TableDuModule<'web'> } {
  const table: TableDuModule<'web'> = {};
  return { table };
}

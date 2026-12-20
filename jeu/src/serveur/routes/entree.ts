// Le lien, la carte de consentement, le défi des trois textes (CONTRAT.md, 2.2 à 2.4). Travail 2-2 : seul auteur de ce
// fichier pendant l'étape 2.
//
// Routes à servir ici (registre : routes/index.ts) : `POST /api/lien`, `GET /api/accord`, `POST /api/accord`,
// `GET /api/entree`, `POST /api/entree/repondre`, `GET /api/entree/bilan`. Tant qu'une route n'est pas dans la table,
// elle répond `introuvable` (CONTRAT.md, partie 6).
//
// Partie fournie à `GET /api/etat` (etat.ts) : `parcoursProvisoire`, le parcours d'un joueur provisoire. Ce qui suit
// est le code de l'étape 1, déplacé tel quel ; il reste à 2-2 de dire où garder le lien entre l'accord et la
// première réponse (CONTRAT.md, partie 9, point 11) : d'ici là, cette branche répond `introuvable`.
//
// Aides à prendre : l'aide des transactions (../transaction.ts), les phrases du vote et des auteurs (../phrases.ts :
// `voteAffiche`, `proposePar`, `taRaison`), l'accord à jour (etat.ts, `accordAJour`).

import type pg from 'pg';
import type { Parcours, Visage } from '../../contrat.ts';
import { PasEncoreConstruit } from '../routeur.ts';
import type { ContexteAvecSession } from '../transaction.ts';
import type { DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';

export function creerEntree(_d: DependancesRoutes): {
  table: TableDuModule<'entree'>;
  parcoursProvisoire(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<Parcours>;
} {
  /** Le joueur provisoire du défi (option B) : son lien, son invitant, ses réponses d'entrée. */
  async function parcoursProvisoire(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<Parcours> {
    const joueur = ctx.session.joueur;
    const faits = (await c.query<{ n: number }>(
      "SELECT count(*)::int AS n FROM reponse WHERE joueur_id = $1 AND moment = 'entree'", [joueur])).rows[0]?.n ?? 0;
    const lien = (await c.query<{ sorte: 'createur' | 'invite'; membre: string | null; rond: string | null; pseudo: string | null }>(
      `SELECT i.sorte, m.id AS membre, m.rond, j.pseudo
         FROM invitation i LEFT JOIN membre m ON m.id = i.invitant_membre_id LEFT JOIN joueur j ON j.id = m.joueur_id
        WHERE i.invite_joueur_id = $1 ORDER BY i.lie_le DESC LIMIT 1`, [joueur])).rows[0];
    // Avant sa première réponse, le lien n'est pas encore lié au joueur (P-29) : où le garder entre l'accord et cette
    // réponse se décide avec `POST /api/accord` (2-2).
    if (!lien) throw new PasEncoreConstruit('état d’un joueur provisoire avant sa première réponse');
    const mode = lien.sorte === 'createur' ? 'createur' : 'invite';
    if (faits >= 3) return { etape: 'entree_finie', mode };
    const invitant: Visage | null = lien.membre && lien.rond && lien.pseudo ? { id: lien.membre, pseudo: lien.pseudo, rond: lien.rond } : null;
    return { etape: 'entree', mode, invitant, faits: faits as 0 | 1 | 2 };
  }

  const table: TableDuModule<'entree'> = {};
  return { table, parcoursProvisoire };
}

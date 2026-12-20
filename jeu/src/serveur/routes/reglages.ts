// Réglages, droits, effacement, déconnexion (CONTRAT.md, 2.12). Travail 2-9 : seul auteur de ce fichier pendant
// l'étape 2.
//
// Routes servies (étape 1) : `POST /api/message` (couper ou rallumer le message de 18h pour tous ses appareils, D-029)
// et `POST /api/deconnexion` (la session de cet appareil et son abonnement partent, P-41). À servir ici :
// `GET /api/reglages`, `GET /api/droits`, `POST /api/tout-effacer` (avec la révocation chez Apple : `config.revocation`),
// et les trois routes nouvelles que 2-9 fera ajouter au contrat par son gardien (refus des mesures, « Emporter mes
// données », « Changer de pseudo » ; plan-etape2.md, 4.2).

import { champsExacts } from '../routeur.ts';
import { fermerSession } from '../sessions.ts';
import { avecSession, commeLeJoueur } from '../transaction.ts';
import type { DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';

export function creerReglages(d: DependancesRoutes): { table: TableDuModule<'reglages'> } {
  const table: TableDuModule<'reglages'> = {
    'POST /api/message': {
      lire(corps) {
        if (!champsExacts(corps, ['actif']) || typeof corps.actif !== 'boolean') return undefined;
        return { actif: corps.actif };
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        await commeLeJoueur(d.pools.jeu, ctx, (c) => c.query(
          e.actif ? 'DELETE FROM message_coupe WHERE joueur_id = $1'
            : 'INSERT INTO message_coupe (joueur_id) VALUES ($1) ON CONFLICT (joueur_id) DO NOTHING', [ctx.session.joueur]));
        return { donnees: { actif: e.actif } };
      },
    },

    'POST /api/deconnexion': {
      lire(corps) {
        return corps === null || champsExacts(corps, []) ? null : undefined;
      },
      async traiter(ctx) {
        if (ctx.session !== null) await fermerSession(d.pools.comptes, ctx.session.id);
        return { donnees: { deconnecte: true } };
      },
    },
  };
  return { table };
}

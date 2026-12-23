// `GET /api/etat` (CONTRAT.md, 2.1), assemblé à partir des parties des autres modules (étape 2, travail 2-0).
// Ce module écrit l'enveloppe de l'état et ce que l'étape 1 savait déjà (session, accord à jour, voies, message,
// prolongation de la session) ; chaque autre morceau vient du module qui le connaît, et ce module ne change pas
// quand un travail remplit sa partie :
//   parcoursProvisoire  entree.ts (2-2)     `entree`, `entree_finie` ou `defi_arrete` (lot 7) d'un joueur provisoire
//   defi                compte.ts (2-3)     le défi d'un autre cercle en cours, pour un compte (règle 15)
//   annonces            cercles.ts (2-4)    les annonces d'arrivée (1.10)
//   revelationAOuvrir   revelation.ts (2-7) la première ouverture après 18h (E3)
//   premierCercle       quitter.ts (lot 7)  faux quand le joueur a quitté son dernier cercle (la marque `cercle_quitte`)
//   finDuTest           reglages.ts (2-9)   le mois avant l'arrêt (31 jours), tant que l'écran n'est pas vu (ajout de 2-9)
// Une lecture : sa transaction est en lecture seule (transaction.ts). Seule la prolongation de la session s'écrit, à
// part, au plus une fois par jour (sessions.ts ; CONTRAT.md, 1.5).

import type pg from 'pg';
import type { AnnonceArrivee, DefiEnCours, Etat, Parcours } from '../../contrat.ts';
import { voiesOffertes } from '../connexion.ts';
import { rien } from '../routeur.ts';
import { prolongerSession } from '../sessions.ts';
import { commeLeJoueur, type ContexteAvecSession } from '../transaction.ts';
import type { DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';

export type PartiesEtat = {
  parcoursProvisoire(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<Parcours>;
  defi(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<DefiEnCours | null>;
  annonces(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<readonly AnnonceArrivee[]>;
  revelationAOuvrir(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<boolean>;
  premierCercle(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<boolean>;
  finDuTest(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<string | null>;
};

/** Le joueur a-t-il accepté la dernière carte qui demande un nouvel accord (P-34) ? Même règle que la base
 *  (`reponse_avant_ecriture`, migration 0002). Servira aussi à 2-2 (`POST /api/accord`) et 2-6 (`POST /api/repondre`). */
export async function accordAJour(c: pg.ClientBase, joueur: string): Promise<boolean> {
  const r = await c.query<{ a_jour: boolean }>(
    `SELECT EXISTS (SELECT 1 FROM consentement c WHERE c.joueur_id = $1 AND c.donne_le <= instant_du_jeu()
       AND c.version >= coalesce((SELECT max(a.version) FROM carte_accord a WHERE a.nouvel_accord), 0)) AS a_jour`, [joueur]);
  return r.rows[0]?.a_jour === true;
}

export function creerEtat(d: DependancesRoutes, parties: PartiesEtat): { table: TableDuModule<'etat'> } {
  const table: TableDuModule<'etat'> = {
    'GET /api/etat': {
      lire: rien,
      async traiter(ctx) {
        const communs = {
          voies: voiesOffertes(d, ctx.porte), // les trois voies (2-3, connexion.ts) ; jamais Apple sur la porte web
          // La porte web (CONTRAT.md, partie 12, C5) : le message par le navigateur, avec la clé publique d'envoi quand
          // les deux clés VAPID sont posées. L'application reçoit exactement ce qu'elle recevait (règle 0).
          message: ctx.porte === 'web'
            ? (d.config.vapid === null ? { disponible: false } : { disponible: true, cleWeb: d.config.vapid.publique })
            : { disponible: d.config.apns !== null },
        };
        if (ctx.session === null) {
          const dehors: Etat = {
            session: 'aucune', parcours: { etape: 'dehors' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
            finDuTest: null, ...communs,
          };
          return { donnees: dehors };
        }
        const c0: ContexteAvecSession = { ...ctx, session: ctx.session };
        const s = c0.session;
        const etat = await commeLeJoueur(d.pools.jeu, c0, async (c): Promise<Etat> => {
          const accord = await accordAJour(c, s.joueur);
          if (s.etat === 'provisoire') {
            return {
              session: 'provisoire', parcours: await parties.parcoursProvisoire(c, c0), accordAJour: accord,
              revelationAOuvrir: false, annonces: [], defi: null, finDuTest: null, ...communs,
            };
          }
          const n = (await c.query<{ n: number }>('SELECT count(*)::int AS n FROM membre WHERE joueur_id = $1', [s.joueur])).rows[0]?.n ?? 0;
          const parcours: Parcours = n > 0 ? { etape: 'jeu' } : { etape: 'nommer_cercle', premierCercle: await parties.premierCercle(c, c0) };
          return {
            session: 'compte', parcours, accordAJour: accord,
            revelationAOuvrir: n > 0 ? await parties.revelationAOuvrir(c, c0) : false,
            annonces: n > 0 ? await parties.annonces(c, c0) : [],
            defi: await parties.defi(c, c0),
            finDuTest: await parties.finDuTest(c, c0),
            ...communs,
          };
        });
        // L'ouverture prolonge la session (au plus une fois par jour : sessions.ts).
        await prolongerSession(d.pools.comptes, s, ctx.maintenant, d.config.finDuTest);
        return { donnees: etat };
      },
    },
  };
  return { table };
}

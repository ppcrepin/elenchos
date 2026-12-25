// `POST /api/vu { objet, cercle }` (CONTRAT.md, 1.5, 2.7, 2.9 ; `OBJETS_VU`, contrat.ts) : ce que le joueur a vu, pour
// ne le montrer qu'une fois. Étape 2, travail 2-0 : ce module lit la demande, ouvre la transaction au nom du joueur et
// passe l'objet au module qui le connaît ; il ne change pas quand un travail ajoute le sien :
//   revelation                        revelation.ts (2-7)  et les compteurs « révélation ouverte » (D-066, point 4)
//   arrivee, cercle_lance, annonces   cercles.ts (2-4)
//   barre_pleine                      moi.ts (« Moi, réduit », 23 décembre 2026)
//   fin_du_test, carte                reglages.ts (2-9 ; `carte` : lot 7, troisième tour)
// Un objet que son module ne sait pas encore noter répond `introuvable`, comme une route pas encore construite ; tant
// qu'aucun module ne sait en noter un seul, la route n'est pas montée du tout.

import type pg from 'pg';
import { OBJETS_VU, type IdCercle, type ObjetVu } from '../../contrat.ts';
import { champsExacts, PasEncoreConstruit } from '../routeur.ts';
import { avecSession, commeLeJoueur, type ContexteAvecSession } from '../transaction.ts';
import type { DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';

/** Noter un objet vu, dans la transaction du joueur. `introuvable` : le cercle n'est pas le sien, ou l'objet n'a pas de
 *  sens pour lui (la route répond alors comme un cercle inconnu, CONTRAT.md, partie 6). */
export type GesteVu = (c: pg.PoolClient, ctx: ContexteAvecSession, cercle: IdCercle | null) => Promise<'note' | 'introuvable'>;
export type GestesVu<O extends ObjetVu> = { readonly [K in O]?: GesteVu };

/** Un numéro de cercle tel que l'application le renvoie (tiré au hasard par le serveur) ; sa forme exacte est celle
 *  que 2-4 tire. */
const NUMERO = /^[A-Za-z0-9_-]{1,64}$/;

export function creerVu(d: DependancesRoutes, gestes: GestesVu<ObjetVu>): { table: TableDuModule<'vu'> } {
  if (Object.values(gestes).every((g) => g === undefined)) return { table: {} };
  const table: TableDuModule<'vu'> = {
    'POST /api/vu': {
      lire(corps) {
        if (!champsExacts(corps, ['objet', 'cercle'])) return undefined;
        const { objet, cercle } = corps;
        if (typeof objet !== 'string' || !(OBJETS_VU as readonly string[]).includes(objet)) return undefined;
        if (cercle !== null && (typeof cercle !== 'string' || !NUMERO.test(cercle))) return undefined;
        return { objet: objet as ObjetVu, cercle };
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        const geste = gestes[e.objet];
        if (geste === undefined) throw new PasEncoreConstruit(`objet vu : ${e.objet}`);
        const issue = await commeLeJoueur(d.pools.jeu, ctx, (c) => geste(c, ctx, e.cercle));
        return issue === 'note' ? { donnees: { note: true } } : { erreur: 'introuvable' };
      },
    },
  };
  return { table };
}

// Les compteurs des pages web et de l'application ouverte sur un Mac (`POST /api/compteur`, CONTRAT.md,
// 2.15). Travail 2-10 : seul auteur de ce fichier pendant l'étape 2. Les navigations web (la page publique, la
// confidentialité, la page d'invitation : CONTRAT.md, 2.14) ne sont pas des routes JSON : elles sont servies par
// ../pages.ts, branché dans ../serveur.ts (le fichier d'association, par 2-11 ; le retour de Google, par 2-3).
//
// `POST /api/compteur { sorte }`, sans session le plus souvent : la page d'invitation (pages/invitation.js) dit sur quel
// appareil elle s'est affichée (`iphone_sans_application` sur un iPhone ou un iPad, `android`, `ordinateur`), et
// l'application ouverte sur un Mac envoie `ipad` (CONTRAT.md, 2.1 ; sur un iPad, elle se joue : D-077, point 2). Le serveur ajoute 1 au compteur du jour de jeu de cette sorte,
// un total sans personne (D-066, point 4), et ne garde rien d'autre : ni appareil, ni adresse, ni heure (P-07). Avec une
// session, la transaction déclare le joueur : la base écarte alors celui qui a refusé qu'on compte ses gestes, et le
// joueur d'un cercle de démonstration (migration 0009). Ces compteurs comptent des visites, pas des joueurs distincts
// (CONTRAT.md, 2.15 : dit franchement).

import type pg from 'pg';
import { SORTES_COMPTEUR, type SorteCompteur } from '../../contrat.ts';
import { ajouterCompteur } from '../../base/totaux.ts';
import { jourDeJeu } from '../horloge.ts';
import { champsExacts } from '../routeur.ts';
import { aLHeure, avecSession, commeLeJoueur } from '../transaction.ts';
import type { DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';

export function creerWeb(d: DependancesRoutes): { table: TableDuModule<'web'> } {
  const table: TableDuModule<'web'> = {
    'POST /api/compteur': {
      lire(corps) {
        if (!champsExacts(corps, ['sorte']) || typeof corps.sorte !== 'string'
          || !(SORTES_COMPTEUR as readonly string[]).includes(corps.sorte)) return undefined;
        return { sorte: corps.sorte as SorteCompteur };
      },
      async traiter(ctx, e) {
        const jour = jourDeJeu(ctx.maintenant);
        const compter = (c: pg.PoolClient) => ajouterCompteur(c, e.sorte, jour);
        if (avecSession(ctx)) await commeLeJoueur(d.pools.jeu, ctx, compter);
        else await aLHeure(d.pools.jeu, ctx, compter);
        return { donnees: { note: true } };
      },
    },
  };
  return { table };
}

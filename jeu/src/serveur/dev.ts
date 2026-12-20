// Les deux routes du développement local (CONTRAT.md, partie 5 ; étape 2, travail 2-0) : la connexion d'essai par
// code et l'horloge qu'on fait sauter. Elles servent aux tests de bout en bout dans Chromium (le harnais,
// tests/navigateur/) et aux captures ; jamais au porteur, qui se connecte avec ses propres comptes (D-059, point 1).
//
// Refusées en ligne de trois façons, comme `IGNORER_HORAIRES` du test de 18h :
// 1. le serveur refuse de démarrer si l'un de leurs réglages (`CODES_ESSAI_LOCAUX`, `HORLOGE_VITESSE`,
//    `HORLOGE_DEPART`) est présent dans un environnement protégé, chez Scalingo ou sur GitHub (config.ts) ;
// 2. elles ne sont montées qu'en local : `creerRoutesDev` ne rend rien dans un environnement protégé, et le serveur
//    répond `introuvable` à toute adresse `/dev/` dans un environnement protégé, avant même de chercher la route
//    (serveur.ts) ;
// 3. un test le vérifie dans la configuration en ligne (tests/socle/dev.test.ts).
//
// `POST /dev/connexion { code }` → `{ jeton }` : le jeton d'une session de compte pour un joueur inventé de la base
// locale. Le code doit figurer dans `CODES_ESSAI_LOCAUX` ; le joueur est retrouvé par l'empreinte de son identité
// d'essai (`empreinteEssai`), que l'outil des joueurs inventés pose (outils/joueurs-inventes.ts). Sinon : `code_faux`.
//
// `POST /dev/horloge { aller }` → `{ instant }` : l'horloge du serveur saute au prochain 18h (`bascule`), à dix
// secondes avant (`dix_secondes_avant`), ou au prochain dimanche 18h (`dimanche_bascule`). Elle continue ensuite à sa
// vitesse (`HORLOGE_VITESSE`). En local, aucun message ne part vers Apple (principal.ts).

import type { EnvoiHorloge } from '../contrat.ts';
import { normaliserCode } from './config.ts';
import { empreinteIdentite } from './crypto.ts';
import { dimancheDeLaSemaine, fermetureDuJour, jourDeJeu } from './horloge.ts';
import { champsExacts } from './routeur.ts';
import type { DependancesRoutes } from './routes/commun.ts';
import type { TableDuModule } from './routes/index.ts';
import { echeanceCompte, ouvrirSession } from './sessions.ts';
import { aLHeure } from './transaction.ts';

/** La voie sous laquelle un joueur inventé a son identité d'essai : l'e-mail, comme le dit le contrat (« adresses au
 *  domaine réservé `exemple.invalid` », CONTRAT.md, partie 5). Jamais une vraie voie : l'empreinte porte un préfixe
 *  qu'aucune vraie identité n'a (`essai:`). */
export const VOIE_ESSAI = 'email';

/** L'empreinte de l'identité d'essai d'un code (`essai:{code normalisé}`), avec la clé des identités. */
export function empreinteEssai(cleIdentites: Buffer, code: string): string {
  return empreinteIdentite(cleIdentites, 'identite', `essai:${normaliserCode(code)}`);
}

const ALLERS = ['bascule', 'dix_secondes_avant', 'dimanche_bascule'] as const;

/** L'instant où saute l'horloge (CONTRAT.md, partie 5). */
export function instantDuSaut(maintenant: Date, aller: EnvoiHorloge['aller']): Date {
  const jour = jourDeJeu(maintenant);
  if (aller === 'dimanche_bascule') return fermetureDuJour(dimancheDeLaSemaine(jour));
  const bascule = fermetureDuJour(jour);
  return aller === 'bascule' ? bascule : new Date(bascule.getTime() - 10_000);
}

export function creerRoutesDev(d: DependancesRoutes): { table: TableDuModule<'dev'> } {
  if (d.config.protege) return { table: {} };
  const table: TableDuModule<'dev'> = {
    'POST /dev/connexion': {
      lire(corps) {
        if (!champsExacts(corps, ['code']) || typeof corps.code !== 'string' || corps.code.length < 1 || corps.code.length > 80) return undefined;
        return { code: corps.code };
      },
      async traiter(ctx, e) {
        const codes = d.config.local.codesEssai;
        const cle = d.config.cleIdentites;
        const secret = d.config.secretSession;
        if (codes === null || cle === null || secret === null || !codes.includes(normaliserCode(e.code))) return { erreur: 'code_faux' };
        const jeton = await aLHeure(d.pools.comptes, ctx, async (c) => {
          const j = (await c.query<{ joueur_id: string }>(
            `SELECT i.joueur_id FROM identite i JOIN joueur j ON j.id = i.joueur_id
              WHERE i.voie = $1 AND i.empreinte = $2 AND j.etat = 'compte'`, [VOIE_ESSAI, empreinteEssai(cle, e.code)])).rows[0];
          return j ? ouvrirSession(c, secret, j.joueur_id, echeanceCompte(ctx.maintenant, d.config.finDuTest)) : null;
        });
        return jeton === null ? { erreur: 'code_faux' } : { donnees: { jeton } };
      },
    },

    'POST /dev/horloge': {
      lire(corps) {
        if (!champsExacts(corps, ['aller']) || typeof corps.aller !== 'string' || !(ALLERS as readonly string[]).includes(corps.aller)) return undefined;
        return { aller: corps.aller as EnvoiHorloge['aller'] };
      },
      async traiter(ctx, e) {
        if (d.horlogeReglable === undefined) return { erreur: 'introuvable' };
        const vers = instantDuSaut(ctx.maintenant, e.aller);
        d.horlogeReglable.regler(vers);
        return { donnees: { instant: vers.toISOString() } };
      },
    },
  };
  return { table };
}

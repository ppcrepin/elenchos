// L'aide unique des transactions d'une demande (étape 2, travail 2-0 ; DECISIONS-TECHNIQUES 1.6 ; CONTRAT.md, 1.5 et
// partie 3). Toute route du jeu passe par elle pour parler à la base ; `npm run controle` refuse qu'un fichier de
// `src/serveur/routes/` importe `enTransaction` directement (outils/controle.ts).
//
// Ce qu'elle garantit, à chaque transaction, sans que la route ait à y penser :
// - **le joueur** : `SET LOCAL elenchos.joueur`, celui de la session. Sans lui, les règles de cloisonnement ne voient
//   personne et la base ne rend rien (P-25) ;
// - **l'heure** : `SET LOCAL elenchos.instant`, l'heure du serveur à l'arrivée de la demande (`ctx.maintenant`), la
//   même pour toutes les transactions d'une demande. La base juge avec elle « avant ou après 18h » (`instant_du_jeu`,
//   migration 0002) : l'horloge accélérée du développement local et les tests la suivent ;
// - **la lecture seule** pour une lecture (`ctx.lecture`, posé par le serveur d'après `LECTURES`, routes/index.ts) :
//   la transaction s'ouvre en `READ ONLY`, et une écriture oubliée dans une lecture échoue au lieu de passer (CONTRAT.md,
//   1.5 : « Un GET ne modifie jamais la base »). Seule exception permise, dite par la route : `figerUnCalcul`, pour un
//   calcul écrit une seule fois à la première lecture et identique ensuite (les titres du dimanche, CONTRAT.md,
//   partie 3) ; rejouée, la lecture ne change toujours rien.
//
// Trois formes, selon qui fait la demande :
// - `commeLeJoueur` : au nom du joueur de la session (le cas ordinaire) ;
// - `commeJoueurDesigne` : au nom d'un joueur que la demande vient de créer ou de retrouver (une connexion, un accord) ;
// - `aLHeure` : sans joueur, à l'heure de la demande (les modules des comptes et de l'envoi ; un lien pas encore lié,
//   avec l'empreinte de son jeton, P-29).
//
// Exemple, dans une route :
//   if (!avecSession(ctx)) return { erreur: 'non_connecte' };
//   const n = await commeLeJoueur(d.pools.jeu, ctx, (c) => compterSesCercles(c, ctx.session.joueur));

import type pg from 'pg';
import { enTransaction } from '../base/connexion.ts';
import type { Contexte } from './routeur.ts';
import type { SessionLue } from './sessions.ts';

/** Un contexte dont la session est sûre : celui que `avecSession` laisse passer. */
export type ContexteAvecSession = Contexte & { readonly session: SessionLue };

export type Travail<T> = (c: pg.PoolClient) => Promise<T>;

export type OptionsAide = {
  /** L'empreinte du jeton d'un lien (64 caractères hexadécimaux), pour ce que la base laisse lire par un lien (P-29). */
  readonly jeton?: string;
  /** Une lecture qui fige un calcul fait une seule fois (titres du dimanche) : elle peut écrire. À dire dans la route. */
  readonly figerUnCalcul?: true;
};

/** Vrai si la demande porte une session (provisoire ou compte). */
export function avecSession(ctx: Contexte): ctx is ContexteAvecSession {
  return ctx.session !== null;
}

function lectureSeule(ctx: Contexte, o: OptionsAide): boolean {
  return ctx.lecture && o.figerUnCalcul !== true;
}

/** Au nom du joueur de la session, à l'heure de la demande. */
export function commeLeJoueur<T>(pool: pg.Pool, ctx: ContexteAvecSession, travail: Travail<T>, o: OptionsAide = {}): Promise<T> {
  return enTransaction(pool, { joueur: ctx.session.joueur, instant: ctx.maintenant, ...(o.jeton === undefined ? {} : { jeton: o.jeton }) },
    travail, { lectureSeule: lectureSeule(ctx, o) });
}

/** Au nom d'un joueur que la demande vient de créer ou de retrouver, à l'heure de la demande. */
export function commeJoueurDesigne<T>(pool: pg.Pool, ctx: Contexte, joueur: string, travail: Travail<T>, o: OptionsAide = {}): Promise<T> {
  return enTransaction(pool, { joueur, instant: ctx.maintenant, ...(o.jeton === undefined ? {} : { jeton: o.jeton }) },
    travail, { lectureSeule: lectureSeule(ctx, o) });
}

/** Sans joueur, à l'heure de la demande. */
export function aLHeure<T>(pool: pg.Pool, ctx: Contexte, travail: Travail<T>, o: OptionsAide = {}): Promise<T> {
  return enTransaction(pool, { instant: ctx.maintenant, ...(o.jeton === undefined ? {} : { jeton: o.jeton }) },
    travail, { lectureSeule: lectureSeule(ctx, o) });
}

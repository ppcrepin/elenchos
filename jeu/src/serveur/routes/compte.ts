// Le compte et la connexion, l'écran Rejoindre (CONTRAT.md, 2.5). Travail 2-3 : seul auteur de ce fichier, et de
// ../connexion.ts, ../google.ts et ../email.ts, pendant l'étape 2.
//
// Routes servies : `GET /api/compte`, `POST /api/compte/pseudo`, `GET /api/rejoindre`, `POST /api/rejoindre` (ici) ;
// `POST /api/connexion/debut`, `/apple`, `/echanger`, `POST /api/compte/email`, `/code` (../connexion.ts).
// Navigation fournie à serveur.ts, par routes.ts : `POST /connexion/google/retour` (`retourGoogle`).
// Parties fournies à `GET /api/etat` (etat.ts) : `defi`, le défi d'un autre cercle en cours pour un compte (règle 15 ;
// `defiEnCours`, routes/entree.ts) ; `voies`, les voies de connexion offertes.
//
// Ce que ce module fait pour la connexion, côté jeu (`CrochetsCompte`, ../connexion.ts) :
// - l'ENTRÉE d'un invité devenu compte dans le cercle de son lien, au nom de l'invité, en une transaction du jeu : sa
//   place (son rond, le premier libre : `insererPlace`, 2-4), puis l'annonce d'arrivée à son invitant
//   (`arrivee.noter`, 2-4), et le message, après tout le reste (`arrivee.envoyer`). La base refuse un cercle de dix
//   (EL001) et un pseudo déjà pris dans le cercle (EL003) : la connexion le rend (`cercle_complet`, `pseudo_pris`) ;
// - la FUSION d'un joueur provisoire dans un compte retrouvé (CONTRAT.md, 2.5 ; migration 0008) : ses réponses aux
//   textes que le compte n'avait pas donnés, rouvertes puis rechiffrées pour le compte (une réponse chiffrée est liée à
//   sa ligne, crypto.ts) ; les autres sont écartées, la réponse du compte, plus ancienne, reste définitive (règle 7) ;
//   son accord, s'il est plus récent que celui du compte, avec sa date d'origine (P-34) ; son lien d'invitation, avec
//   son score (`cloison_reprendre_le_lien`), qui devient le défi en cours du compte, fini par l'écran Rejoindre.
//
// Rejoindre (règle 15 ; mots d'UX, `mots-etape2.md`, partie 6) : un joueur inscrit au bout du défi d'un autre cercle
// garde son pseudo, ou en choisit un autre s'il est pris dans ce cercle, qui vaut alors pour tous ses cercles (P-03 a).
// Les obstacles : déjà membre (une fusion dans un compte qui y était déjà : Rejoindre le dit, et le défi s'arrête),
// trois cercles, cercle complet ; tant qu'un obstacle dure, le défi reste en cours, 7 jours au plus après la liaison du
// lien (ménage) : quitter un cercle (étape 3) ou une place libérée le rouvre.
//
// À chaque entrée (l'invité devenu compte, Rejoindre), juste après la place : une réponse déjà donnée au texte encore
// ouvert compte aussi pour Le Fidèle de ce cercle (`compterLaReponseDejaDonnee`, routes/repondre.ts ; correction 5 de
// Game design, etape2-lectures-gd.md, 2-6 lecture 12).

import { randomUUID } from 'node:crypto';
import type pg from 'pg';
import type { CercleCourt, EcranCompte, EcranRejoindre, IdTexte, Visage } from '../../contrat.ts';
import { pseudoComparaison } from '../../regles/cercle.ts';
import { pseudoAcceptable } from '../config.ts';
import { creerConnexion, type CrochetsCompte } from '../connexion.ts';
import { chiffrerReponse, dechiffrerReponse, type ReponseClaire } from '../crypto.ts';
import { typeErreur } from '../journal.ts';
import { champsExacts, rien, type Contexte } from '../routeur.ts';
import { avecSession, commeJoueurDesigne, commeLeJoueur, type ContexteAvecSession } from '../transaction.ts';
import { insererPlace, type AnnonceAEnvoyer, type ArriveeDansUnCercle } from './cercles.ts';
import type { DependancesRoutes } from './commun.ts';
import { defiEnCours, finirLeDefi } from './entree.ts';
import type { TableDuModule } from './index.ts';
import { compterLaReponseDejaDonnee } from './repondre.ts';

/** L'accroche de l'annonce d'arrivée (routes/cercles.ts, 2-4), passée par routes.ts. */
export type Arrivee = {
  noter(c: pg.PoolClient, ctx: ContexteAvecSession, a: ArriveeDansUnCercle): Promise<AnnonceAEnvoyer | null>;
  envoyer(annonce: AnnonceAEnvoyer, maintenant: Date): Promise<void>;
};

/** Un pseudo tel qu'on le garde : forme normale (NFC), espaces resserrés ; null s'il ne convient pas (1 à 24 caractères,
 *  sans « @ / : < > » ni adresse IP : config.ts, `pseudoAcceptable`, et la base, migration 0001). Servira aussi à
 *  « Changer de pseudo » (2-9). */
export function pseudoPropre(brut: string): string | null {
  const p = brut.normalize('NFC').replace(/\s+/g, ' ').trim();
  return pseudoAcceptable(p) ? p : null;
}

/** Un refus dit dans une transaction qui a peut-être déjà écrit : levé, il l'annule tout entière. */
class Refus<E extends string> extends Error {
  override name = 'Error';
  readonly code: E;
  constructor(code: E) {
    super('refus');
    this.code = code;
  }
}

/** Les refus de la base à l'entrée dans un cercle (migration 0002), dits par leur code. */
function refusDeLaBase(e: unknown): 'cercle_complet' | 'trois_cercles' | 'pseudo_pris' | null {
  const code = typeErreur(e);
  return code === 'EL001' ? 'cercle_complet' : code === 'EL002' ? 'trois_cercles' : code === 'EL003' ? 'pseudo_pris' : null;
}

/** Le lien lié à un joueur depuis moins de 7 jours (le plus récent) : celui de son défi. */
type LienLie = {
  readonly invitation: string;
  readonly empreinte: string;
  readonly sorte: 'createur' | 'invite';
  readonly cercle: string | null;
  readonly invitant: Visage | null;
};

async function lienLie(c: pg.ClientBase, joueur: string): Promise<LienLie | null> {
  const l = (await c.query<{ id: string; empreinte: string; sorte: 'createur' | 'invite'; cercle: string | null; membre: string | null;
    rond: string | null; pseudo: string | null }>(
    `SELECT i.id, i.empreinte_jeton AS empreinte, i.sorte, i.cercle_id AS cercle, m.id AS membre, m.rond, j.pseudo
       FROM invitation i LEFT JOIN membre m ON m.id = i.invitant_membre_id LEFT JOIN joueur j ON j.id = m.joueur_id
      WHERE i.invite_joueur_id = $1 AND i.lie_le > instant_du_jeu() - interval '7 days'
      ORDER BY i.lie_le DESC LIMIT 1`, [joueur])).rows[0];
  if (!l) return null;
  const invitant = l.membre !== null && l.rond !== null ? { id: l.membre, pseudo: l.pseudo ?? '', rond: l.rond } : null;
  return { invitation: l.id, empreinte: l.empreinte, sorte: l.sorte, cercle: l.cercle, invitant };
}

/** Ce que la base dit d'un cercle où le joueur n'est pas encore entré (migration 0008) : complet, pseudo pris. */
async function entreeDuLien(c: pg.ClientBase, empreinte: string, comparaison: string | null): Promise<{ complet: boolean; pseudoPris: boolean } | null> {
  const l = (await c.query<{ complet: boolean; pseudo_pris: boolean }>('SELECT complet, pseudo_pris FROM cloison_entree_du_lien($1, $2)',
    [empreinte, comparaison])).rows[0];
  return l ? { complet: l.complet, pseudoPris: l.pseudo_pris } : null;
}

async function reponsesDEntree(c: pg.ClientBase, joueur: string): Promise<number> {
  return (await c.query<{ n: number }>("SELECT count(*)::int AS n FROM reponse WHERE joueur_id = $1 AND moment = 'entree'", [joueur])).rows[0]?.n ?? 0;
}

async function sesCercles(c: pg.ClientBase, joueur: string): Promise<number> {
  return (await c.query<{ n: number }>('SELECT count(*)::int AS n FROM membre WHERE joueur_id = $1', [joueur])).rows[0]?.n ?? 0;
}

/** Le défi d'un compte à rejoindre : sa ligne de défi en cours, et le lien lié à lui depuis moins de 7 jours. */
type DefiARejoindre = {
  readonly empreinte: string;
  readonly faits: number;
  readonly invitation: string;
  readonly cercle: CercleCourt;
  readonly invitant: Visage;
  readonly membre: boolean;
};

async function defiARejoindre(c: pg.ClientBase, joueur: string): Promise<DefiARejoindre | 'echu' | null> {
  const l = (await c.query<{ empreinte: string; faits: number; invitation: string; cercle: string; nom: string | null; im: string;
    rond: string; pseudo: string | null; membre: boolean }>(
    `SELECT d.empreinte_jeton AS empreinte, d.faits, i.id AS invitation, i.cercle_id AS cercle, ce.intitule AS nom,
            m.id AS im, m.rond, j.pseudo,
            EXISTS (SELECT 1 FROM membre x WHERE x.cercle_id = i.cercle_id AND x.joueur_id = $1) AS membre
       FROM defi_en_cours d
       JOIN invitation i ON i.empreinte_jeton = d.empreinte_jeton AND i.invite_joueur_id = $1 AND i.sorte = 'invite'
                        AND i.lie_le > instant_du_jeu() - interval '7 days'
       JOIN cercle ce ON ce.id = i.cercle_id
       JOIN membre m ON m.id = i.invitant_membre_id
       JOIN joueur j ON j.id = m.joueur_id
      WHERE d.joueur_id = $1`, [joueur])).rows[0];
  if (!l) {
    const ligne = await c.query('SELECT 1 FROM defi_en_cours WHERE joueur_id = $1', [joueur]);
    return (ligne.rowCount ?? 0) > 0 ? 'echu' : null;
  }
  return {
    empreinte: l.empreinte, faits: l.faits, invitation: l.invitation, cercle: { id: l.cercle, nom: l.nom ?? '' },
    invitant: { id: l.im, pseudo: l.pseudo ?? '', rond: l.rond }, membre: l.membre,
  };
}

/** Le contexte d'une demande, au nom d'un joueur que la connexion vient de faire compte (pour `arrivee.noter`, qui ne
 *  lit que le joueur de la session). */
function contexteDe(ctx: Contexte, joueur: string): ContexteAvecSession {
  return { ...ctx, session: { id: ctx.session?.id ?? randomUUID(), joueur, etat: 'compte', expireLe: ctx.maintenant } };
}

export function creerCompte(d: DependancesRoutes, parties: { arrivee: Arrivee }): {
  table: TableDuModule<'compte'>;
  defi: typeof defiEnCours;
  retourGoogle(parametres: URLSearchParams, maintenant: Date): Promise<string>;
  voies: ReturnType<typeof creerConnexion>['voies'];
} {
  const { jeu } = d.pools;
  const { arrivee } = parties;
  const cleReponses = (): Buffer => {
    if (d.config.cleReponses === null) throw new Error('clé des réponses absente');
    return d.config.cleReponses;
  };

  const crochets: CrochetsCompte = {
    async entrer(ctx, joueur) {
      try {
        const annonce = await commeJoueurDesigne(jeu, ctx, joueur, async (c) => {
          const lien = await lienLie(c, joueur);
          if (lien === null || lien.sorte !== 'invite' || lien.cercle === null) throw new Refus('etape' as const);
          const pseudo = (await c.query<{ pseudo: string | null }>('SELECT pseudo FROM joueur WHERE id = $1', [joueur])).rows[0]?.pseudo;
          if (!pseudo) throw new Refus('etape' as const);
          const place = await insererPlace(c, { cercle: lien.cercle, joueur, pseudo, createur: false });
          await compterLaReponseDejaDonnee(c, place.membre, ctx.maintenant);
          const a = await arrivee.noter(c, contexteDe(ctx, joueur), { invitation: lien.invitation, membre: place.membre });
          await finirLeDefi(c, joueur);
          return a;
        });
        return { apres: async () => { if (annonce !== null) await arrivee.envoyer(annonce, ctx.maintenant); } };
      } catch (e) {
        if (e instanceof Refus) return { refus: 'etape' as const };
        const r = refusDeLaBase(e);
        if (r === 'cercle_complet' || r === 'pseudo_pris') return { refus: r };
        if (r === 'trois_cercles') return { refus: 'etape' as const };
        throw e;
      }
    },

    async fondre(ctx, provisoire, compte) {
      const cle = cleReponses();
      // Ce qu'a le joueur provisoire : ses réponses, rouvertes ; son accord le plus récent.
      const lu = await commeJoueurDesigne(jeu, ctx, provisoire, async (c) => {
        const rs = (await c.query<{ texte: string; moment: 'entree' | 'jour'; chiffre: Buffer }>(
          'SELECT texte_id AS texte, moment, chiffre FROM reponse WHERE joueur_id = $1', [provisoire])).rows;
        const reponses = rs.map((l) => {
          const r = dechiffrerReponse(cle, provisoire, l.texte, l.chiffre);
          if (r === null) throw new Error('réponse illisible');
          return { texte: l.texte as IdTexte, moment: l.moment, r };
        });
        const accord = (await c.query<{ version: number; donne_le: Date }>(
          'SELECT version, donne_le FROM consentement WHERE joueur_id = $1 ORDER BY version DESC, donne_le DESC LIMIT 1', [provisoire])).rows[0] ?? null;
        return { reponses, accord };
      });
      // Ce que le compte en garde, en son nom.
      await commeJoueurDesigne(jeu, ctx, compte, async (c) => {
        if (lu.accord !== null) {
          const deja = await c.query('SELECT 1 FROM consentement WHERE joueur_id = $1 AND version >= $2', [compte, lu.accord.version]);
          if ((deja.rowCount ?? 0) === 0) {
            await c.query('INSERT INTO consentement (id, joueur_id, version, donne_le, quinze_ans_et_plus) VALUES ($1, $2, $3, $4, true)',
              [randomUUID(), compte, lu.accord.version, lu.accord.donne_le]);
          }
        }
        const accord = (await c.query<{ id: string }>(
          'SELECT id FROM consentement WHERE joueur_id = $1 AND donne_le <= instant_du_jeu() ORDER BY version DESC, donne_le DESC LIMIT 1',
          [compte])).rows[0];
        if (accord) {
          for (const x of lu.reponses) {
            const r: ReponseClaire = x.r;
            await c.query(
              `INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, $3, $4, $5)
               ON CONFLICT (joueur_id, texte_id) DO NOTHING`,
              [compte, x.texte, x.moment, chiffrerReponse(cle, compte, x.texte, r), accord.id]);
          }
        }
        const h = (await c.query<{ h: string | null }>('SELECT cloison_reprendre_le_lien($1) AS h', [provisoire])).rows[0]?.h ?? null;
        if (h !== null) {
          const trio = (await c.query<{ e1: string; e2: string; e3: string }>(
            `SELECT ce.entree_1 AS e1, ce.entree_2 AS e2, ce.entree_3 AS e3 FROM invitation i JOIN cercle ce ON ce.id = i.cercle_id
              WHERE i.empreinte_jeton = $1`, [h])).rows[0];
          const textes = new Set(trio ? [trio.e1, trio.e2, trio.e3] : []);
          const faits = Math.min(3, lu.reponses.filter((x) => x.moment === 'entree' && textes.has(x.texte)).length);
          // Un défi à la fois : celui qu'il vient de jouer prend la place d'un autre.
          await finirLeDefi(c, compte);
          await c.query('INSERT INTO defi_en_cours (joueur_id, empreinte_jeton, faits) VALUES ($1, $2, $3)', [compte, h, faits]);
        }
      });
    },
  };

  const connexion = creerConnexion(d, crochets);

  const table: TableDuModule<'compte'> = {
    'POST /api/connexion/debut': connexion.debut,
    'POST /api/connexion/apple': connexion.apple,
    'POST /api/connexion/echanger': connexion.echanger,
    'POST /api/compte/email': connexion.email,
    'POST /api/compte/code': connexion.code,

    // 1.8 (N7), N15 second moment, « Retrouver ton compte » (mots-etape2.md, 11 b).
    'GET /api/compte': {
      lire: rien,
      async traiter(ctx) {
        const voies = connexion.voies(ctx.porte); // jamais Apple sur la porte web (CONTRAT.md, partie 12, C5)
        const enConnexion: EcranCompte = { but: 'connexion', pour: null, invitant: null, pseudo: null, voies, cercleComplet: false };
        if (!avecSession(ctx) || ctx.session.etat === 'compte') return { donnees: enConnexion };
        const joueur = ctx.session.joueur;
        const r = await commeLeJoueur(jeu, ctx, async (c): Promise<EcranCompte | null> => {
          const lien = await lienLie(c, joueur);
          if (lien === null || (await reponsesDEntree(c, joueur)) < 3) return null;
          const pseudo = (await c.query<{ pseudo: string | null }>('SELECT pseudo FROM joueur WHERE id = $1', [joueur])).rows[0]?.pseudo ?? null;
          const complet = lien.sorte === 'invite' ? ((await entreeDuLien(c, lien.empreinte, null))?.complet ?? false) : false;
          return { but: 'creation', pour: lien.sorte, invitant: lien.sorte === 'invite' ? lien.invitant : null, pseudo, voies, cercleComplet: complet };
        });
        return { donnees: r ?? enConnexion };
      },
    },

    'POST /api/compte/pseudo': {
      lire(corps) {
        if (!champsExacts(corps, ['pseudo']) || typeof corps.pseudo !== 'string' || corps.pseudo.length > 200) return undefined;
        return { pseudo: corps.pseudo };
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        if (ctx.session.etat !== 'provisoire') return { erreur: 'etape_incorrecte' };
        const pseudo = pseudoPropre(e.pseudo);
        if (pseudo === null) return { erreur: 'pseudo_invalide' };
        const joueur = ctx.session.joueur;
        const r = await commeLeJoueur(jeu, ctx, async (c): Promise<'etape_incorrecte' | 'pseudo_pris' | null> => {
          const lien = await lienLie(c, joueur);
          if (lien === null || (await reponsesDEntree(c, joueur)) < 3) return 'etape_incorrecte';
          const comparaison = pseudoComparaison(pseudo);
          // E7 : comparé dans le cercle de l'invitant, que l'invité ne voit pas encore (migration 0008).
          if (lien.sorte === 'invite' && (await entreeDuLien(c, lien.empreinte, comparaison))?.pseudoPris === true) return 'pseudo_pris';
          await c.query('UPDATE joueur SET pseudo = $2, pseudo_comparaison = $3 WHERE id = $1', [joueur, pseudo, comparaison]);
          return null;
        });
        return r === null ? { donnees: { accepte: true } } : { erreur: r };
      },
    },

    // Rejoindre (règle 15) : l'écran, puis l'entrée.
    'GET /api/rejoindre': {
      lire: rien,
      async traiter(ctx) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        if (ctx.session.etat !== 'compte') return { erreur: 'etape_incorrecte' };
        const joueur = ctx.session.joueur;
        const r = await commeLeJoueur(jeu, ctx, async (c): Promise<EcranRejoindre | null> => {
          const dr = await defiARejoindre(c, joueur);
          if (dr === null || dr === 'echu' || dr.faits < 3) return null;
          const moi = (await c.query<{ pseudo: string; comparaison: string }>(
            'SELECT pseudo, pseudo_comparaison AS comparaison FROM joueur WHERE id = $1', [joueur])).rows[0];
          if (!moi) return null;
          const entree = dr.membre ? null : await entreeDuLien(c, dr.empreinte, moi.comparaison);
          const obstacle = dr.membre ? 'deja_membre' : (await sesCercles(c, joueur)) >= 3 ? 'trois_cercles' : entree?.complet ? 'cercle_complet' : null;
          return { invitant: dr.invitant, pseudo: moi.pseudo, pseudoPris: !dr.membre && entree?.pseudoPris === true, obstacle };
        });
        return r === null ? { erreur: 'etape_incorrecte' } : { donnees: r };
      },
    },

    'POST /api/rejoindre': {
      lire(corps) {
        if (!champsExacts(corps, ['pseudo'])) return undefined;
        const { pseudo } = corps;
        if (pseudo !== null && (typeof pseudo !== 'string' || pseudo.length > 200)) return undefined;
        return { pseudo: pseudo as string | null };
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        if (ctx.session.etat !== 'compte') return { erreur: 'etape_incorrecte' };
        let nouveau: string | null = null;
        if (e.pseudo !== null) {
          nouveau = pseudoPropre(e.pseudo);
          if (nouveau === null) return { erreur: 'pseudo_invalide' };
        }
        const joueur = ctx.session.joueur;
        type Code = 'etape_incorrecte' | 'lien_expire' | 'trois_cercles' | 'cercle_complet' | 'pseudo_pris';
        try {
          const r = await commeLeJoueur(jeu, ctx, async (c) => {
            const dr = await defiARejoindre(c, joueur);
            if (dr === 'echu') throw new Refus<Code>('lien_expire');
            if (dr === null || dr.faits < 3) throw new Refus<Code>('etape_incorrecte');
            // Déjà membre (une fusion dans un compte qui y était) : il y retrouve sa place, et le défi s'arrête.
            if (dr.membre) {
              await finirLeDefi(c, joueur);
              await c.query('UPDATE invitation SET score_entree = NULL WHERE id = $1 AND score_entree IS NOT NULL', [dr.invitation]);
              return { cercle: dr.cercle, annonce: null };
            }
            if ((await sesCercles(c, joueur)) >= 3) throw new Refus<Code>('trois_cercles');
            // Un pseudo nouveau vaut pour tous ses cercles (P-03 a) : la base refuse qu'il soit pris dans l'un d'eux
            // (EL003, migration 0002), puis, à l'entrée, dans celui-ci.
            if (nouveau !== null) {
              await c.query('UPDATE joueur SET pseudo = $2, pseudo_comparaison = $3 WHERE id = $1', [joueur, nouveau, pseudoComparaison(nouveau)]);
            }
            const pseudo = (await c.query<{ pseudo: string }>('SELECT pseudo FROM joueur WHERE id = $1', [joueur])).rows[0]?.pseudo ?? '';
            const place = await insererPlace(c, { cercle: dr.cercle.id, joueur, pseudo, createur: false });
            await compterLaReponseDejaDonnee(c, place.membre, ctx.maintenant);
            const annonce = await arrivee.noter(c, ctx, { invitation: dr.invitation, membre: place.membre });
            await finirLeDefi(c, joueur);
            return { cercle: dr.cercle, annonce };
          });
          if (r.annonce !== null) void arrivee.envoyer(r.annonce, ctx.maintenant);
          return { donnees: { cercle: r.cercle } };
        } catch (err) {
          if (err instanceof Refus) return { erreur: err.code as Code };
          const b = refusDeLaBase(err);
          if (b !== null) return { erreur: b };
          throw err;
        }
      },
    },
  };

  return { table, defi: defiEnCours, retourGoogle: connexion.retourGoogle, voies: connexion.voies };
}

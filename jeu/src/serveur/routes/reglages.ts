// Réglages, droits, effacement, déconnexion (CONTRAT.md, 2.12 ; partie 9, point 11). Travail 2-9 : seul auteur de ce
// fichier pendant l'étape 2, avec ../revocation.ts et ../emporter.ts.
//
// Routes servies :
// - `GET /api/reglages` (5.7) : le pseudo, la voie, les cercles, le message de 18h, le refus des mesures, la date de fin ;
// - `POST /api/message` (étape 1) : couper ou rallumer le message de 18h pour tous ses appareils (D-029) ;
// - `GET /api/droits` : les trois blancs de « Qui, durée, droits » (N6), réglés chez l'hébergeur ;
// - `POST /api/tout-effacer` (N14 ; « Effacer mes réponses » en session provisoire) : l'effacement d'abord, puis la
//   révocation chez Apple ;
// - `POST /api/deconnexion` (étape 1) : la session de cet appareil et son abonnement partent (P-41) ;
// - les trois routes nouvelles : `POST /api/reglages/pseudo` (« Changer de pseudo », P-03 a, E7),
//   `POST /api/reglages/mesures` (le refus des mesures, D-066 point 3), `GET /api/reglages/donnees` (« Emporter mes
//   données », P-36).
// Parties fournies aux assemblages : `finDuTest`, pour `GET /api/etat` (l'écran d'arrêt « Elenchos s'arrête le … ») ; `vu`,
// pour `POST /api/vu` (les objets `fin_du_test` et `carte`, la nouvelle carte d'accord montrée sans être acceptée : elle
// retient le message de 18h, réglé ici avec `POST /api/message`).
//
// « TOUT EFFACER », dans cet ordre (P-33, P-38 ; règle 4 ; CONTRAT.md, 2.12) :
// 1. lire, sous le module des comptes, la voie du compte et ses empreintes Apple : elles partent avec lui, et la
//    révocation (point 4) en a besoin pour ne jamais révoquer le lien d'un autre compte Apple ;
// 2. sous le module du jeu, au nom du joueur, en UNE transaction : d'abord le verrou de chacun de ses cercles, en
//    ordre croissant, puis le sien (l'ordre des verrous du lot 3, ajout du lot 7 ; src/base/effacement.ts) ; puis
//    l'accroche des départs de Deviner
//    (`deviner.avantDepart`, travail 2-5 : elle retire des comptes de la semaine les cartes du jour où il était auteur ou
//    posé, avant que la base ne les vide), puis le départ de toutes ses places (`DELETE FROM membre`, que la base
//    permet au joueur pour les siennes ; le déclencheur membre_avant_depart fait le reste de la règle 4). Le ménage n'a
//    pas le droit d'écrire les comptes de la semaine (roles.ts) : d'où ce premier temps ;
// 3. sous le module du ménage, en une transaction : les verrous des cercles qu'il vient de quitter, puis le joueur
//    lui-même, et tout ce qui porte son identifiant (src/base/effacement.ts). Rejouée une fois si elle échoue : les deux temps sont sans effet la seconde fois ;
// 4. seulement ensuite, la révocation chez Apple (../revocation.ts), qui ne bloque jamais l'effacement.
// Aucun message au cercle (D-045). L'application efface ensuite le jeton du trousseau.

import type pg from 'pg';
import type { CercleCourt, Droits, Reglages, ToutEfface, Voie } from '../../contrat.ts';
import { pseudoComparaison } from '../../regles/cercle.ts';
import { cerclesDe, toutEffacer, verrouillerLesCercles } from '../../base/effacement.ts';
import { fichierDuJoueur } from '../emporter.ts';
import { accordAJour } from './etat.ts';
import { ajouterJours, partiesParis } from '../horloge.ts';
import { typeErreur } from '../journal.ts';
import { dateCourte, dateLongue, jourEnMots, typographier } from '../phrases.ts';
import { CODE_AUTORISATION, revoquerChezApple } from '../revocation.ts';
import { champsExacts, rien } from '../routeur.ts';
import { fermerSession } from '../sessions.ts';
import { aLHeure, avecSession, commeLeJoueur, type ContexteAvecSession } from '../transaction.ts';
import type { DependancesRoutes } from './commun.ts';
import { pseudoPropre } from './compte.ts';
import type { TableDuModule } from './index.ts';
import type { GestesVu } from './vu.ts';

/** L'accroche des départs de Deviner (routes/deviner.ts, `avantDepart`), passée par routes.ts. */
export type AvantDepart = (c: pg.ClientBase, joueur: string, maintenant: Date, cercles?: readonly string[]) => Promise<void>;

/**
 * Combien de jours avant le jour `FIN_DU_TEST` l'écran d'arrêt « Elenchos s'arrête le … » se montre : 31, pour tenir la
 * promesse de N6 et de D-077 (point 7), « on te prévient dans le jeu au moins un mois avant » (sortie/juridique.md, 2.3,
 * point 1). Il ne la tient que si `FIN_DU_TEST` est posé au moins 31 jours à l'avance : le serveur ne peut pas le vérifier
 * à sa place (un redémarrage pendant ce mois est normal).
 */
export const JOURS_AVANT_LA_FIN = 31;

/** Les blancs de N6 en local, comme la carte de consentement (accord.ts) : les crochets de l'annexe. En ligne, jamais. */
export const DROITS_LOCAUX: Droits = { responsable: '[Prénom Nom]', prenom: '[Prénom]', contact: '[adresse e-mail]' };

/** La voie du compte : la première de ses identités (il n'en a qu'une pendant le test). */
const ORDRE_DES_VOIES: readonly Voie[] = ['apple', 'google', 'email'];

export function creerReglages(d: DependancesRoutes, parties: { avantDepart: AvantDepart }): {
  table: TableDuModule<'reglages'>;
  finDuTest(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<string | null>;
  vu: GestesVu<'fin_du_test' | 'carte'>;
} {
  const fin = d.config.finDuTest;

  /** Vrai pendant le mois qui précède l'arrêt : du jour J − 31 (heure de Paris) au dernier jour J compris. */
  function dernierMois(maintenant: Date): boolean {
    if (fin === null) return false;
    const aujourdhui = partiesParis(maintenant).dateISO;
    return aujourdhui >= ajouterJours(fin, -JOURS_AVANT_LA_FIN) && aujourdhui <= fin;
  }

  /** `Etat.finDuTest` : « mercredi 31 mars », pour un compte, pendant le dernier mois, tant que l'écran n'est pas vu. */
  async function finDuTest(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<string | null> {
    if (fin === null || ctx.session.etat !== 'compte' || !dernierMois(ctx.maintenant)) return null;
    const vu = await c.query("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'fin_du_test'", [ctx.session.joueur]);
    return (vu.rowCount ?? 0) > 0 ? null : typographier(`${jourEnMots(fin)} ${dateCourte(fin)}`);
  }

  const vu: GestesVu<'fin_du_test' | 'carte'> = {
    async fin_du_test(c, ctx, cercle) {
      if (cercle !== null || ctx.session.etat !== 'compte') return 'introuvable';
      await c.query("INSERT INTO vu (joueur_id, objet) VALUES ($1, 'fin_du_test') ON CONFLICT DO NOTHING", [ctx.session.joueur]);
      return 'note';
    },
    // La nouvelle carte d'accord, montrée et pas acceptée (Juridique : docs/etape-6/rapports/message-18h-refus-carte-
    // juridique.md, point 3, et carte-refusee-compte-sans-accord-juridique.md ; décidé par délégation). L'écran la note
    // quand il la montre ; tant qu'elle est là et que l'accord n'est pas à jour, le message de 18h ne part pas vers ce
    // joueur (planificateur.ts), pour qu'il ne le ramène pas chaque soir devant une demande qu'il a refusée.
    // - Seulement pour un compte qui a déjà donné un accord, qui n'est plus à jour : jamais sans accord antérieur. Un
    //   nouvel entrant qui refuse n'a ni session ni joueur (l'accord crée le joueur provisoire) : rien n'est posé.
    // - Jamais pour un joueur provisoire : son abonnement ne reçoit jamais le message (il n'est membre d'aucun cercle,
    //   EL006, et le message ne part qu'à qui a un cercle), et part avec sa session quand il devient un compte
    //   (connexion.ts, `remplacerLesSessions` ; clé étrangère de l'abonnement). La marque n'aurait rien à retenir.
    // - Sous la clé « carte: » du joueur, que prend aussi le déclencheur qui l'efface à l'accord (migration des départs,
    //   partie 5) : un accord donné au même instant sur un autre appareil passe avant ou après, jamais entre la lecture
    //   et l'écriture ; la marque ne reste jamais après l'accord. Aucun autre verrou n'est pris dans cette transaction.
    async carte(c, ctx, cercle) {
      if (cercle !== null || ctx.session.etat !== 'compte') return 'introuvable';
      const joueur = ctx.session.joueur;
      await c.query("SELECT pg_advisory_xact_lock(hashtextextended('carte:' || $1::uuid::text, 0))", [joueur]);
      const deja = await c.query('SELECT 1 FROM consentement WHERE joueur_id = $1 AND donne_le <= instant_du_jeu()', [joueur]);
      if ((deja.rowCount ?? 0) === 0 || (await accordAJour(c, joueur))) return 'introuvable';
      await c.query("INSERT INTO vu (joueur_id, objet) VALUES ($1, 'carte') ON CONFLICT DO NOTHING", [joueur]);
      return 'note';
    },
  };

  /** La voie et les empreintes Apple d'un joueur, sous le module des comptes (le seul qui lit les identités, P-01). */
  async function identites(ctx: ContexteAvecSession): Promise<{ voie: Voie | null; apple: string[] }> {
    const lignes = await aLHeure(d.pools.comptes, ctx, async (c) => (await c.query<{ voie: Voie; empreinte: string }>(
      'SELECT voie, empreinte FROM identite WHERE joueur_id = $1', [ctx.session.joueur])).rows);
    const voie = ORDRE_DES_VOIES.find((v) => lignes.some((l) => l.voie === v)) ?? null;
    return { voie, apple: lignes.filter((l) => l.voie === 'apple').map((l) => l.empreinte) };
  }

  const table: TableDuModule<'reglages'> = {
    'GET /api/reglages': {
      lire: rien,
      async traiter(ctx) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        if (ctx.session.etat !== 'compte') return { erreur: 'etape_incorrecte' };
        const joueur = ctx.session.joueur;
        const { voie } = await identites(ctx);
        if (voie === null) throw new Error('réglages : compte sans identité');
        const r = await commeLeJoueur(d.pools.jeu, ctx, async (c) => {
          const pseudo = (await c.query<{ pseudo: string | null }>('SELECT pseudo FROM joueur WHERE id = $1', [joueur])).rows[0]?.pseudo ?? '';
          const cercles = (await c.query<{ id: string; nom: string | null }>(
            `SELECT m.cercle_id AS id, c.intitule AS nom FROM membre m JOIN cercle c ON c.id = m.cercle_id
              WHERE m.joueur_id = $1 ORDER BY m.arrive_le, m.id`, [joueur])).rows.map((l): CercleCourt => ({ id: l.id, nom: l.nom ?? '' }));
          const coupe = ((await c.query('SELECT 1 FROM message_coupe WHERE joueur_id = $1', [joueur])).rowCount ?? 0) > 0;
          const refus = ((await c.query('SELECT 1 FROM mesures_refusees WHERE joueur_id = $1', [joueur])).rowCount ?? 0) > 0;
          // La nouvelle carte d'accord, vue sans être acceptée : la règle même du filtre des messages (`cloison_carte_refusee`,
          // migration des départs, partie 5 : sa marque, et aucun accord à jour à cet instant), lue ici sous le joueur, sur
          // ses seules lignes ; `accordAJour` est la même requête que la seconde moitié de la fonction (lot 7, cinquième tour).
          const marque = ((await c.query("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'carte'", [joueur])).rowCount ?? 0) > 0;
          const carteRefusee = marque && !(await accordAJour(c, joueur));
          return { pseudo, cercles, coupe, refus, carteRefusee };
        });
        const donnees: Reglages = {
          pseudo: r.pseudo, voie, cercles: r.cercles, message: { actif: !r.coupe }, mesures: { compter: !r.refus },
          finDuTest: fin === null ? null : typographier(dateLongue(fin)), carteRefusee: r.carteRefusee,
        };
        return { donnees };
      },
    },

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

    'GET /api/droits': {
      lire: rien,
      async traiter() {
        const { responsable, prenom, contact, protege } = d.config;
        if (responsable !== null && prenom !== null && contact !== null) return { donnees: { responsable, prenom, contact } };
        // En ligne, sans les trois réglages, N6 n'a pas ses blancs : jamais un texte à moitié rempli.
        if (protege) return { erreur: 'indisponible' };
        return { donnees: { responsable: responsable ?? DROITS_LOCAUX.responsable, prenom: prenom ?? DROITS_LOCAUX.prenom, contact: contact ?? DROITS_LOCAUX.contact } };
      },
    },

    'POST /api/tout-effacer': {
      lire(corps) {
        if (!champsExacts(corps, ['confirmation', 'apple']) || corps.confirmation !== 'tout-effacer') return undefined;
        const a = corps.apple;
        if (a === null) return { confirmation: 'tout-effacer', apple: null };
        if (a === undefined || typeof a !== 'object' || Array.isArray(a)) return undefined;
        const o = a as Record<string, unknown>;
        if (!champsExacts(o, ['codeAutorisation']) || typeof o.codeAutorisation !== 'string' || !CODE_AUTORISATION.test(o.codeAutorisation)) return undefined;
        return { confirmation: 'tout-effacer', apple: { codeAutorisation: o.codeAutorisation } };
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        const menage = d.pools.menage;
        if (menage === undefined) throw new Error('tout effacer : module du ménage absent');
        const joueur = ctx.session.joueur;
        const provisoire = ctx.session.etat === 'provisoire';
        // 1. Ce qui part avec lui, et dont la révocation a besoin.
        const avant = await identites(ctx);
        const voie: Voie | null = provisoire ? null : avant.voie;
        // 2 et 3. Le départ de ses places, puis le joueur, et les cercles restés sans membre (le ménage seul peut les
        // effacer : il reçoit ceux que le joueur vient de quitter). Rejoués une fois : la seconde fois, l'accroche n'a plus
        // rien à retirer, et le ménage reprend là où il s'était arrêté.
        const quittes = new Set<string>();
        const effacer = async () => {
          await commeLeJoueur(d.pools.jeu, ctx, async (c) => {
            // L'ordre des verrous (lot 3 ; src/base/effacement.ts) : chacun de ses cercles, en ordre croissant, puis le
            // joueur (la seconde clé de l'entrée, membre_avant_entree, prise après celle du cercle), avant toute écriture,
            // l'accroche des départs de Deviner comprise. Sous le verrou du joueur, aucune entrée ne se glisse plus ; une
            // entrée finie entre la lecture et ce verrou, dans un cercle pas encore pris, fait recommencer l'effacement.
            const cercles = await verrouillerLesCercles(c, await cerclesDe(c, [joueur]));
            await c.query("SELECT pg_advisory_xact_lock(hashtextextended('joueur:' || $1::uuid::text, 0))", [joueur]);
            if ((await cerclesDe(c, [joueur])).some((k) => !cercles.includes(k))) throw new Error('tout effacer : une entrée pendant le départ');
            await parties.avantDepart(c, joueur, ctx.maintenant);
            const partis = await c.query<{ cercle: string }>('DELETE FROM membre WHERE joueur_id = $1 RETURNING cercle_id AS cercle', [joueur]);
            for (const l of partis.rows) quittes.add(l.cercle);
          });
          await toutEffacer(menage, joueur, ctx.maintenant, [...quittes]);
        };
        try {
          await effacer();
        } catch (err) {
          d.journal.ecrire({ evenement: 'effacement', erreur: typeErreur(err) });
          await effacer();
        }
        d.journal.ecrire({ evenement: 'effacement', detail: provisoire ? 'provisoire efface' : 'compte efface' });
        // 4. La révocation, pour un compte Apple qui a confirmé dans la feuille d'Apple.
        let revoque = false;
        if (voie === 'apple' && e.apple !== null) {
          const issue = await revoquerChezApple({
            reglages: d.config.revocation, cleIdentites: d.config.cleIdentites, code: e.apple.codeAutorisation,
            empreintes: avant.apple, maintenant: ctx.maintenant, ...(d.fetchExterne ? { fetch: d.fetchExterne } : {}),
          });
          revoque = issue.revoque;
          d.journal.ecrire(issue.revoque ? { evenement: 'effacement', detail: 'revocation faite' }
            : { evenement: 'effacement', detail: 'revocation echouee', erreur: issue.raison });
        }
        const donnees: ToutEfface = { efface: true, voie, revoque };
        return { donnees };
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

    // « Changer de pseudo » : le nouveau vaut pour tous ses cercles (P-03 a) ; la base refuse qu'il soit pris dans l'un
    // d'eux (EL003, migration 0002 : `joueur_avant_pseudo`), comparé sans majuscules, accents ni lettres qui imitent (E7).
    'POST /api/reglages/pseudo': {
      lire(corps) {
        if (!champsExacts(corps, ['pseudo']) || typeof corps.pseudo !== 'string' || corps.pseudo.length > 200) return undefined;
        return { pseudo: corps.pseudo };
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        if (ctx.session.etat !== 'compte') return { erreur: 'etape_incorrecte' };
        const pseudo = pseudoPropre(e.pseudo);
        if (pseudo === null) return { erreur: 'pseudo_invalide' };
        try {
          await commeLeJoueur(d.pools.jeu, ctx, (c) => c.query('UPDATE joueur SET pseudo = $2, pseudo_comparaison = $3 WHERE id = $1',
            [ctx.session.joueur, pseudo, pseudoComparaison(pseudo)]));
        } catch (err) {
          if (typeErreur(err) === 'EL003') return { erreur: 'pseudo_pris' };
          throw err;
        }
        return { donnees: { pseudo } };
      },
    },

    // Le refus des mesures (droit d'opposition, art. 21 ; D-066, point 3) : tant que la ligne existe, les fonctions des
    // totaux n'ajoutent rien pour lui (migration 0003). Ce qui était déjà compté reste (P-23).
    'POST /api/reglages/mesures': {
      lire(corps) {
        if (!champsExacts(corps, ['compter']) || typeof corps.compter !== 'boolean') return undefined;
        return { compter: corps.compter };
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        if (ctx.session.etat !== 'compte') return { erreur: 'etape_incorrecte' };
        await commeLeJoueur(d.pools.jeu, ctx, (c) => c.query(
          e.compter ? 'DELETE FROM mesures_refusees WHERE joueur_id = $1'
            : 'INSERT INTO mesures_refusees (joueur_id) VALUES ($1) ON CONFLICT (joueur_id) DO NOTHING', [ctx.session.joueur]));
        return { donnees: { compter: e.compter } };
      },
    },

    // « Emporter mes données » : une lecture (rien ne change dans la base), sous la seule session du joueur.
    'GET /api/reglages/donnees': {
      lire: rien,
      async traiter(ctx) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        if (ctx.session.etat !== 'compte') return { erreur: 'etape_incorrecte' };
        const cleReponses = d.config.cleReponses;
        if (cleReponses === null) throw new Error('emporter : clé des réponses absente');
        const c0 = ctx;
        const donnees = await fichierDuJoueur({
          pools: d.pools, cleReponses, lire: (pool, travail) => commeLeJoueur(pool, c0, travail),
        }, ctx.session.joueur, ctx.maintenant);
        return { donnees };
      },
    },
  };
  return { table, finDuTest, vu };
}

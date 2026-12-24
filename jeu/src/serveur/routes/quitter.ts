// Quitter un cercle (règle 4 ; CONTRAT.md, 2.6 ; maquette 5.7, puis 5.1 sans cercle). Lot 7 du jeu entier
// (docs/etape-6/plan-jeu-entier-avant-sortie.md, partie A) : seul auteur de ce fichier.
//
// Route servie : `POST /api/cercle/quitter { cercle, confirmation: 'quitter' }` → `{ quitte: true }`.
// Partie fournie à `GET /api/etat` (etat.ts) : `premierCercle`, qui vient d'ici et non plus de moi.ts.
// Pour la restauration d'une sauvegarde (src/serveur/restauration.ts) : `partir`, le départ lui-même.
//
// C'est un départ (règle 4), dans ce cercle seulement (P-37), distinct de « Tout effacer » : le joueur garde son compte,
// ses réponses, son portrait et ses autres cercles. L'ordre suit celui de « Tout effacer » (routes/reglages.ts) :
// 1. sous le module du jeu, au nom du joueur, en UNE transaction :
//    - les verrous : celui de ce cercle et celui du joueur, les mêmes et dans le même ordre que pour une entrée
//      (membre_avant_entree, migration de cloisonnement), puis les manches du jour de ce cercle, comme les prend un geste de Deviner
//      (routes/deviner.ts) : un geste sur la carte du partant attend la fin du départ, et deux « Quitter » envoyés
//      ensemble ne retirent pas deux fois la même carte des comptes ;
//    - le cercle doit être le sien : sinon `introuvable`, comme un cercle qui n'existe pas (CONTRAT.md, partie 6) ;
//    - l'accroche des départs de Deviner, pour ce seul cercle (`deviner.avantDepart`) : elle retire des comptes de la
//      semaine ses cartes du jour pas encore révélées, avant que la base ne les emporte ;
//    - si c'est son dernier cercle, ses tempéraments de la personne (Le Mesuré, Le Tranché) : plus aucun calcul du
//      dimanche ne les rejugerait, et s'il revenait des mois plus tard, l'ancien s'afficherait sous son visage dès son
//      arrivée (constat 3 de la revue du lot 1, docs/etape-6/rapports/lot1-revue-code.md). Le dimanche qui suit son
//      retour les recalcule (règle 13). C'est aussi ce qui garde le moins de données ;
//    - le départ de sa seule place dans ce cercle (`DELETE FROM membre`, que la base permet au joueur pour les siennes).
//      Le déclencheur membre_avant_depart fait le reste de la règle 4 : une carte où son visage était posé redevient
//      vide (avant 18h, « vidée par un départ ») ; son Pas de Côté de ce cercle s'efface (D-066, point 1) ; ses autres
//      titres restent, sous « un ancien membre » (D-045, point 2) ; ce qu'il avait « déjà vu » dans ce cercle s'efface ;
//      le lien qui l'y avait fait entrer ne le désigne plus, perd son score (P-25) et l'heure où il a servi (le 1er
//      janvier 1970 pour tous ; Juridique, constat 4 ; `…-departs.sql`, partie 3), et reste servi. Les clés étrangères emportent sa
//      carte, ses manches, ses comptes de la semaine, ses tempéraments de ce cercle (L'Original, Le Pont) et les liens
//      qu'il y avait envoyés ;
//    - sa ligne au journal des départs (le joueur, le cercle, le jour ; migration `…-departs.sql`) : si une
//      sauvegarde est restaurée, `rejouerLesDeparts` (src/serveur/restauration.ts) refait ce départ (P-32 élargi aux
//      départs ; src/base/LISEZMOI.md, « Restaurer une sauvegarde ») ;
//    - s'il part de son dernier cercle, la marque `cercle_quitte` (la migration de « Quitter », `…-quitter.sql`), sans
//      jour ni cercle : elle seule dira, sans cercle, que 5.1 n'est pas son premier cercle. La base l'efface dès qu'il
//      est de nouveau dans un cercle (migration des départs, partie 2) : aucun joueur qui a un cercle ne la porte ;
// 2. sous le module du ménage : le cercle, s'il est resté sans membre, part avec son histoire (src/base/effacement.ts,
//    `effacerCercleQuitte` ; CONTRAT.md, 2.6), sous le verrou du cercle : une entrée au même instant finit d'abord, et
//    le cercle reste (revue de code du lot 7, constat 1). Le jeu n'a pas le droit d'effacer un cercle (roles.ts). Rejoué une fois
//    s'il échoue : il est sans effet la seconde fois. S'il échoue encore, le départ reste fait et la réponse dit
//    `quitte` ; le ménage de chaque jour efface le cercle resté vide (constat 2).
// Aucun message au cercle (D-045) ; rien au journal que la ligne de la requête, et le type d'une erreur du ménage.
//
// LECTURE À TRANCHER : SES TITRES D'UN CERCLE QUITTÉ (règle 14 ; option A de Game design,
// docs/etape-6/rapports/titres-cercle-quitte-game-design.md ; Juridique, puis le porteur). Ils restent au cercle, sous
// « un ancien membre », et ne sont plus à lui : ni dans Mes titres, ni dans « Emporter mes données ». Ce fichier n'en
// fait rien lui-même : la base coupe le lien au départ (`titre.membre_id`, ON DELETE SET NULL, migration des tables),
// et toute lecture de ses titres passe par ses places. L'Original et Le Pont de ce cercle quittent Moi dès le départ
// (clé étrangère) ; Le Mesuré et Le Tranché, de la personne, restent tant qu'il garde un cercle. Un seul test tient cette lecture
// (tests/socle/quitter.test.ts, « option A, à trancher »). L'option B (une trace chez lui, sans le nom du cercle)
// ne tiendrait pas en une ligne : elle demande de garder un lien que la base coupe aujourd'hui, donc une migration, et
// l'avis de Juridique sur cette donnée nouvelle.

import type pg from 'pg';
import { effacerCercleQuitte } from '../../base/effacement.ts';
import { jourDeJeu, partiesParis } from '../horloge.ts';
import { typeErreur } from '../journal.ts';
import { champsExacts } from '../routeur.ts';
import { avecSession, commeLeJoueur, type ContexteAvecSession } from '../transaction.ts';
import { maPlace } from './cercles.ts';
import type { DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';
import type { AvantDepart } from './reglages.ts';

/** L'objet « déjà vu » qui marque un départ (la migration de « Quitter », `…-quitter.sql`). Pas un `ObjetVu` : le
 *  téléphone ne peut pas l'écrire par `POST /api/vu` ; seul ce départ le pose. */
export const MARQUE_QUITTE = 'cercle_quitte';

/** Un numéro de cercle tel que l'application le renvoie (cercles.ts et vu.ts : la même forme). */
const NUMERO = /^[A-Za-z0-9_-]{1,64}$/;
/** Un numéro de cercle qui en est un : un uuid écrit avec ses tirets, en minuscules ou en majuscules. */
const UUID_TOUTE_CASSE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Une ligne du journal des départs (la migration des départs, `…-departs.sql`) : la place quittée (l'identifiant de
 *  sa ligne de `membre`), le partant, le cercle quitté, et le jour civil du départ à Paris (« AAAA-MM-JJ »). */
export type Depart = { readonly membre: string; readonly joueur: string; readonly cercle: string; readonly le: string };

/** Le départ lui-même (premier temps, plus haut), dans une transaction du module du jeu déjà ouverte au nom du joueur,
 *  l'instant `instant` déjà déclaré (`elenchos.instant`) : les verrous, l'accroche de Deviner, ses tempéraments de la
 *  personne s'il part de son dernier cercle, sa place, sa ligne au journal des départs (sa place, datée `jour`),
 *  puis, s'il part de son dernier cercle, la marque.
 *  `membre` : pour le rejeu seulement, la place notée au journal ; le départ ne se refait que si sa place dans ce
 *  cercle est celle-là (revue de code du second tour, constat 1 : un joueur revenu par un lien a une autre place).
 *  Rend le numéro du cercle quitté, tel que la base l'écrit, ou null s'il n'en est pas membre, ou plus sous cette place
 *  (rien n'a bougé). Sert à la route, et au rejeu des départs après une restauration (`rejouerLesDeparts`,
 *  src/serveur/restauration.ts). */
export async function partir(c: pg.ClientBase, p: { joueur: string; cercle: string; instant: Date; jour: string; membre?: string },
  avantDepart: AvantDepart): Promise<string | null> {
  if (!UUID_TOUTE_CASSE.test(p.cercle)) return null;
  // La clé sur la forme que la base écrit (`::uuid::text`, en minuscules) : la même que celle de l'entrée
  // (`membre_avant_entree`), du figeage et du ménage, quelle que soit la casse reçue (lot 1, rapport du verrou,
  // « Pour le lot 7 »). L'ordre des verrous (lot 3 ; src/base/effacement.ts) : le cercle d'abord, avant toute
  // écriture, l'accroche des départs de Deviner comprise. Puis le joueur : la seconde clé de l'entrée, qu'elle prend
  // après celle du cercle ; ce n'est pas le verrou des joueurs du figeage (ses tempéraments, une autre classe de clés),
  // qu'aucun départ ne prend.
  await c.query("SELECT pg_advisory_xact_lock(hashtextextended('cercle:' || $1::uuid::text, 0))", [p.cercle]);
  await c.query("SELECT pg_advisory_xact_lock(hashtextextended('joueur:' || $1::uuid::text, 0))", [p.joueur]);
  const place = await maPlace(c, p.joueur, p.cercle.toLowerCase());
  if (place === null || (p.membre !== undefined && place.membre !== p.membre)) return null;
  await c.query('SELECT id FROM manche WHERE cercle_id = $1 AND jour = $2 ORDER BY id FOR UPDATE', [place.cercle.id, jourDeJeu(p.instant)]);
  await avantDepart(c, p.joueur, p.instant, [place.cercle.id]);
  // Son dernier cercle : ses tempéraments de la personne partent aussi, avant sa place (la base ne les montre en
  // écriture qu'à ses proches, dont il n'est plus sans cercle). Sous le verrou du joueur, une entrée ailleurs ne peut
  // pas se glisser entre ce compte et le départ.
  const dernier = (await c.query('SELECT 1 FROM membre WHERE joueur_id = $1', [p.joueur])).rowCount === 1;
  if (dernier) await c.query('DELETE FROM temperament WHERE joueur_id = $1', [p.joueur]);
  await c.query('DELETE FROM membre WHERE id = $1 AND joueur_id = $2', [place.membre, p.joueur]);
  // Sans cible : le jeu n'a que le droit d'écrire cette ligne, et une cible lui demanderait de lire la table.
  await c.query('INSERT INTO depart (membre_id, joueur_id, cercle_id, parti_le) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING',
    [place.membre, p.joueur, place.cercle.id, p.jour]);
  // La marque, au départ qui le laisse sans cercle seulement (relecture de D-115, correction 1).
  if (dernier) await c.query('INSERT INTO vu (joueur_id, objet) VALUES ($1, $2) ON CONFLICT DO NOTHING', [p.joueur, MARQUE_QUITTE]);
  return place.cercle.id;
}

export function creerQuitter(d: DependancesRoutes, parties: { avantDepart: AvantDepart }): {
  table: TableDuModule<'quitter'>;
  premierCercle(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<boolean>;
} {
  /** `Parcours.premierCercle` (5.1) : faux si le joueur est sans cercle pour avoir quitté le dernier. Lu seulement pour
   *  un compte sans cercle (etat.ts) ; la marque n'existe d'ailleurs que chez lui. */
  async function premierCercle(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<boolean> {
    const r = await c.query('SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = $2', [ctx.session.joueur, MARQUE_QUITTE]);
    return (r.rowCount ?? 0) === 0;
  }

  const table: TableDuModule<'quitter'> = {
    'POST /api/cercle/quitter': {
      lire(corps) {
        if (!champsExacts(corps, ['cercle', 'confirmation']) || corps.confirmation !== 'quitter') return undefined;
        if (typeof corps.cercle !== 'string' || !NUMERO.test(corps.cercle)) return undefined;
        return { cercle: corps.cercle, confirmation: 'quitter' };
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        const menage = d.pools.menage;
        if (menage === undefined) throw new Error('quitter : module du ménage absent');
        const joueur = ctx.session.joueur;
        // 1. Le départ, au nom du joueur.
        const quitte = await commeLeJoueur(d.pools.jeu, ctx, (c) =>
          partir(c, { joueur, cercle: e.cercle, instant: ctx.maintenant, jour: partiesParis(ctx.maintenant).dateISO }, parties.avantDepart));
        if (quitte === null) return { erreur: 'introuvable' };
        // 2. Le cercle resté vide, par le ménage. Le départ est déjà validé : une panne ici ne le défait pas, et la
        // réponse le dit (revue de code du lot 7, constat 2). Rejoué une fois ; s'il échoue encore, le ménage de chaque
        // jour efface le cercle resté vide (src/base/menage.ts). Au journal, le type de l'erreur seul, sans identifiant.
        // L'interrupteur des cercles vides éteint (src/base/effacement.ts), le cercle reste.
        const effacer = async (): Promise<boolean> => {
          try {
            await effacerCercleQuitte(menage, quitte, ctx.maintenant);
            return true;
          } catch (err) {
            d.journal.ecrire({ evenement: 'effacement', erreur: typeErreur(err) });
            return false;
          }
        };
        if (!(await effacer())) await effacer();
        return { donnees: { quitte: true } };
      },
    },
  };

  return { table, premierCercle };
}

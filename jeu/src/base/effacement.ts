// « Tout effacer » (P-33, P-38) : un effacement immédiat, en une transaction, sous le rôle du ménage. Le ménage
// quotidien efface de la même façon les joueurs provisoires à 7 jours (menage.ts). « Quitter un cercle » (règle 4 ;
// lot 7, src/serveur/routes/quitter.ts) y efface le cercle resté sans membre (`effacerCercleQuitte`, en fin de fichier).
// Le principe vient de test-18h/outils/effacer.ts : effacer, puis vérifier qu'il ne reste rien.
//
// Effacer la ligne du joueur suffit, ou presque : les clés étrangères emportent tout ce qui porte son identifiant
// (identités, sessions, accords, réponses, abonnements et envois, places dans les cercles, manches, cartes dont il est
// l'auteur, compteurs, tempéraments, lecture du dimanche, « vu », refus des mesures, verrous des totaux). Une seule
// chose ne porte pas son identifiant et s'efface d'abord : le score de son défi d'entrée, gardé sur le lien qui l'avait
// fait entrer (CONTRAT.md, 2.12 : « ses réponses et son score sont effacés » ; P-38). Le départ de chacune de ses
// places fait le reste (déclencheur membre_avant_depart, migration 0002) :
// - ses badges Le Pas de Côté s'effacent (D-066, point 1) ; ses autres titres passés restent, sous « un ancien
//   membre » (D-045, point 2) : la clé du titulaire devient vide ;
// - une carte où un proche avait posé son visage redevient vide (règle 4) : avant 18h, avec la marque « vidée par un
//   départ » et sans verdict ; après 18h, la manche est jouée, seul le visage se vide, et un « jumeau » devient
//   « juste » (D-067) ;
// - le lien qui l'avait fait entrer reste « servi », sans plus le désigner ni porter son score ni l'heure où il a servi
//   (le 1er janvier 1970 pour tous, migration `…-departs.sql`, partie 3) : il ne s'ouvre pas à
//   un autre (P-29), et l'invitant voit toujours le même nombre de liens envoyés (CONTRAT.md, 2.12).
// Restent aussi : les totaux déjà anonymes (P-23) ; l'identifiant tiré au hasard, au journal des effacements (P-32),
// pour rejouer l'effacement après une restauration. Ses lignes au journal des départs (« Quitter », lot 7) partent,
// elles : après une restauration, l'effacement rejoué emporte aussi les places qu'elles servaient à refaire partir, et
// les cercles que ces places laissent vides, sauf ceux qui étaient encore en service (`garder` : un cercle quitté puis
// laissé vide, l'interrupteur éteint, avant « Tout effacer » ; revue de code du lot 7, sixième tour, constat 1).
// Un cercle resté sans membre est effacé avec son histoire (carte des données, « Titres passés »).
// Aucun message au cercle (D-045).
//
// Ce que ce module ne fait pas : retirer des comptes de la semaine une carte de l'effacé servie mais pas encore révélée
// (règle 4, « elle ne compte ni juste ni fausse »). Le ménage n'a pas le droit d'écrire ces comptes : `POST
// /api/tout-effacer` (src/serveur/routes/reglages.ts, travail 2-9) appelle d'abord, sous le module du jeu, l'accroche des
// départs de Deviner, puis efface les places du joueur, et seulement ensuite le joueur, ici.

import type pg from 'pg';
import { partiesParis } from '../serveur/horloge.ts';
import { CARTE, TABLES_SANS_JOUEUR } from './carte.ts';

export type BilanEffacement = { joueurEfface: boolean; cerclesEffaces: number };

/**
 * L'ORDRE DES VERROUS, un seul pour tout le jeu (lot 3, docs/etape-6/rapports/lot3-construit.md, « Ce que le lot 7 doit
 * respecter ») : d'abord les joueurs (les verrous des tempéraments, que seul le figeage du dimanche prend), puis les
 * cercles, puis les lignes. Un départ (« Quitter », « Tout effacer », le ménage d'un cercle resté vide) prend donc
 * d'abord le verrou de chacun de ses cercles, en ordre croissant, avant toute écriture, l'accroche des départs de Deviner
 * comprise. La clé est celle du lot 1, sur la forme que la base écrit (`::uuid::text`, en minuscules) : celle de l'entrée
 * (membre_avant_entree, migration de cloisonnement), du figeage et de « Quitter ». Les cercles s'ordonnent par
 * identifiant, en texte, comme au figeage. Rend la liste prise, dans cet ordre. Reprendre un verrou déjà tenu ne
 * l'attend pas.
 * La clé « carte: » d'un joueur (la carte d'accord montrée et pas acceptée, lot 7 ; migration `…-departs.sql`, partie 5)
 * se prend en dernier : après les cercles et la clé « joueur: » qu'une transaction tiendrait déjà, et aucun verrou ne
 * se prend après elle. Le geste de la carte (`POST /api/vu`, src/serveur/routes/reglages.ts) ne prend qu'elle ; le
 * déclencheur de l'accord la prend à l'insertion d'un accord (l'accord de l'entrée, celui d'une session, l'accord repris
 * à Rejoindre), et ces transactions ne prennent ensuite aucun verrou de cercle ni de joueur (revue de code du lot 7,
 * troisième tour, remarque 1). Une seule exception, sans cycle possible : la naissance d'un cercle de démonstration
 * (`demonstration_naitre`, migration de la démonstration) pose l'accord de chaque joueur inventé, puis sa place, donc
 * les clés de ce cercle neuf ; ces joueurs et ce cercle sont tirés au hasard dans la transaction, et personne d'autre ne
 * peut tenir leurs clés.
 */
export async function verrouillerLesCercles(client: pg.ClientBase, cercles: Iterable<string>): Promise<string[]> {
  const liste = [...new Set([...cercles].map((k) => k.toLowerCase()))].sort();
  for (const cercle of liste) {
    await client.query("SELECT pg_advisory_xact_lock(hashtextextended('cercle:' || $1::uuid::text, 0))", [cercle]);
  }
  return liste;
}

/** Les cercles où ces joueurs ont une place, lus dans la transaction (sous le module du jeu, le joueur lit les siennes). */
export async function cerclesDe(client: pg.ClientBase, joueurs: readonly string[]): Promise<string[]> {
  if (joueurs.length === 0) return [];
  return (await client.query<{ cercle: string }>('SELECT DISTINCT cercle_id AS cercle FROM membre WHERE joueur_id = ANY ($1::uuid[])', [joueurs]))
    .rows.map((l) => l.cercle);
}

/** Efface des joueurs dans une transaction déjà ouverte, sous le module du ménage, l'instant déjà déclaré
 *  (`elenchos.instant`). `jour` : la date du journal des effacements. `cerclesQuittes` : les cercles dont ces joueurs
 *  viennent de partir, dans une transaction précédente (« Tout effacer », travail 2-9, efface d'abord les places sous le
 *  module du jeu) ; ceux qui sont restés sans membre partent aussi. `dejaVerrouilles` : les cercles de ces joueurs, que
 *  l'appelant a déjà lus et verrouillés dans cette transaction, avec d'autres, en ordre croissant (la passe du ménage) :
 *  ils ne sont ni relus ni repris dans un autre ordre (revue de code du lot 7, second tour, constat 6). `garder` : des
 *  cercles qui restent, même vides (le rejeu des effacements après une restauration : ceux qui étaient encore en
 *  service, src/serveur/restauration.ts). Rend les joueurs effacés et le nombre de cercles restés vides, effacés avec
 *  eux. */
export async function effacerJoueurs(client: pg.ClientBase, joueurs: string[], jour: string, cerclesQuittes: readonly string[] = [],
  dejaVerrouilles?: readonly string[], garder: readonly string[] = []): Promise<{ effaces: string[]; cerclesEffaces: number }> {
  if (joueurs.length === 0) return { effaces: [], cerclesEffaces: 0 };
  // Les verrous de ses cercles, avant toute écriture (« L'ORDRE DES VERROUS », plus haut), sauf s'ils sont déjà pris.
  const cercles = dejaVerrouilles !== undefined ? [...dejaVerrouilles, ...cerclesQuittes]
    : await verrouillerLesCercles(client, [...(await cerclesDe(client, joueurs)), ...cerclesQuittes]);
  await client.query('UPDATE invitation SET score_entree = NULL WHERE invite_joueur_id = ANY ($1::uuid[]) AND score_entree IS NOT NULL',
    [joueurs]);
  const effaces = (await client.query<{ id: string }>('DELETE FROM joueur WHERE id = ANY ($1::uuid[]) RETURNING id', [joueurs]))
    .rows.map((l) => l.id);
  const gardes = new Set(garder);
  const cerclesEffaces = await effacerCerclesVides(client, cercles.filter((k) => !gardes.has(k)));
  await client.query('DELETE FROM depart WHERE joueur_id = ANY ($1::uuid[])', [joueurs]);
  if (effaces.length > 0) {
    await client.query(
      'INSERT INTO effacement (joueur_id, efface_le) SELECT j, $2 FROM unnest($1::uuid[]) AS j ON CONFLICT (joueur_id) DO NOTHING',
      [effaces, jour]);
  }
  return { effaces, cerclesEffaces };
}

/** Parmi ces cercles, efface ceux qui n'ont plus aucun membre, avec leur histoire (clés étrangères : titres, manches,
 *  cartes, liens, journées, comptes de la semaine et du texte, « déjà vu » de ce cercle). Rend leur nombre. Sous le
 *  module du ménage, seul à pouvoir effacer un cercle (roles.ts), dans une transaction déjà ouverte, à l'isolement par
 *  défaut (chaque requête voit ce qui est validé à son début). Un cercle qui a encore un membre ne bouge pas.
 *  Tous ces cercles sont d'abord verrouillés, en ordre croissant, avant le premier effacement (« L'ORDRE DES VERROUS »,
 *  plus haut ; sans attente pour ceux que l'appelant tient déjà) : une entrée en cours finit avant que le cercle ne soit
 *  jugé vide, et la requête qui suit le verrou la voit. Sans lui, la requête jugeait le cercle vide, attendait la fin de
 *  l'entrée, puis l'effaçait quand même, avec la place du nouveau venu (revue de code du lot 7, constat 1,
 *  docs/etape-6/rapports/lot7-revue-code.md). */
async function effacerCerclesVides(client: pg.ClientBase, cercles: readonly string[]): Promise<number> {
  let n = 0;
  for (const cercle of await verrouillerLesCercles(client, cercles)) {
    const vide = await client.query(
      'DELETE FROM cercle c WHERE c.id = $1 AND NOT EXISTS (SELECT 1 FROM membre m WHERE m.cercle_id = c.id)', [cercle]);
    n += vide.rowCount ?? 0;
  }
  return n;
}

/** Les cercles restés sans aucun membre, dans l'ordre de leurs numéros. Un cercle naît avec son créateur, dans la même
 *  transaction (routes/cercles.ts) : aucun cercle vivant n'est jamais vide. */
export async function cerclesSansMembre(client: pg.ClientBase): Promise<string[]> {
  return (await client.query<{ id: string }>(
    'SELECT c.id FROM cercle c WHERE NOT EXISTS (SELECT 1 FROM membre m WHERE m.cercle_id = c.id) ORDER BY c.id')).rows.map((l) => l.id);
}

/** Le ménage de chaque jour (menage.ts) : les cercles restés sans aucun membre (`vides`, déjà lus et verrouillés par la
 *  passe ; sinon, lus ici), effacés avec leur histoire, tous verrouillés avant le premier effacement
 *  (`effacerCerclesVides`). Il rattrape un cercle que le second temps de « Quitter » ou de « Tout
 *  effacer » n'a pas effacé (le ménage en panne, ou le serveur arrêté entre les deux temps : revue de code du lot 7,
 *  constat 2 ; Juridique, docs/etape-6/rapports/qui-duree-droits-forme-juridique.md, partie 1.2). Dans une transaction
 *  déjà ouverte, sous le module du ménage. Rend leur nombre. */
export async function effacerLesCerclesVides(client: pg.ClientBase, vides?: readonly string[]): Promise<number> {
  return effacerCerclesVides(client, vides ?? await cerclesSansMembre(client));
}

/** `pool` : le module du ménage. `instant` : l'heure de l'horloge du serveur (horloge.ts) ; elle dit à la base si les
 *  manches du jour sont encore ouvertes (avant 18h), et donne la date du journal des effacements. `cerclesQuittes` :
 *  voir `effacerJoueurs`. */
export async function toutEffacer(pool: pg.Pool, joueur: string, instant: Date, cerclesQuittes: readonly string[] = []): Promise<BilanEffacement> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query("SELECT set_config('elenchos.instant', $1, true)", [instant.toISOString()]);
    const r = await effacerJoueurs(client, [joueur], partiesParis(instant).dateISO, cerclesQuittes);
    await client.query('COMMIT');
    return { joueurEfface: r.effaces.length === 1, cerclesEffaces: r.cerclesEffaces };
  } catch (e) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw e;
  } finally {
    client.release();
  }
}

/**
 * L'INTERRUPTEUR DES CERCLES VIDES (D-115, « En attente du porteur », point A ; D-102, point 3 ; revue de code du lot 7,
 * second tour, constat 7). Il coupe les deux seuls chemins nouveaux du lot 7 qui effacent un cercle resté sans membre :
 * le second temps de « Quitter » (`effacerCercleQuitte`, plus bas) et la passe du ménage (menage.ts). **Allumé** depuis
 * la version qui met « Quitter » en ligne : le porteur a retenu « Effacer le cercle vide » (D-121 point 2), et
 * l'effacement « s'allume avec elle, pas avant » (D-121, « Ce qui en découle »). Éteint, un cercle quitté par son
 * dernier membre restait, vide, avec son histoire (titres passés, manches, comptes) ; aucun lien n'y mène (les liens
 * partent avec la place de qui les a envoyés). Allumé, le ménage qui suit efface aussi ceux qui étaient restés vides
 * avant, quelle qu'en soit la cause (un second temps de « Tout effacer » qui a échoué, par exemple). Il ne touche pas
 * l'effacement d'un cercle laissé vide par un joueur effacé (« Tout effacer », un joueur provisoire échu :
 * `effacerJoueurs`), qui existait avant le lot 7.
 * Une constante du code, pas un réglage de l'hébergeur : l'éteindre ou l'allumer est un changement relu et livré, en
 * même temps que `QUITTER_POINT_A` des écrans (public/ecrans/reglages.js), qui montre au joueur seul dans le cercle les
 * lignes `REGLAGES.quitter.texteVide` (« Personne d’autre n’est dans ce cercle : il est effacé, avec ses titres. Tes
 * réponses restent dans ton compte. »), puis `gardeVide` ou `gardeSeulVide`.
 */
export const EFFACER_LES_CERCLES_VIDES = true;
let cerclesVidesAllumes: boolean = EFFACER_LES_CERCLES_VIDES;
/** La position de l'interrupteur, que lisent ses deux chemins. */
export function cerclesVidesEffaces(): boolean {
  return cerclesVidesAllumes;
}
/** Pour les tests seulement, qui jouent les deux positions ; le serveur ne l'appelle jamais. Rend la position d'avant. */
export function basculerLesCerclesVides(allume: boolean): boolean {
  const avant = cerclesVidesAllumes;
  cerclesVidesAllumes = allume;
  return avant;
}

/** « Quitter un cercle » (règle 4 ; CONTRAT.md, 2.6 : « un cercle dont le dernier membre part est effacé avec son
 *  histoire ») : le second temps, sur le modèle de « Tout effacer ». Le premier, sous le module du jeu, au nom du partant,
 *  a fait l'accroche des départs de Deviner puis effacé sa place (src/serveur/routes/quitter.ts) ; le joueur, lui, reste.
 *  Ici, sous le module du ménage, en une transaction, l'instant déclaré comme pour un effacement : le cercle part s'il
 *  n'a plus aucun membre. Sans effet si quelqu'un y est encore, ou s'il est déjà parti (un cercle de démonstration est
 *  rangé par la base dès le départ de sa dernière vraie personne, migration 0009) : rejouée, elle ne change rien.
 *  Rend vrai si le cercle vient d'être effacé. `pool` : le module du ménage. L'interrupteur éteint, rien (plus haut). */
export async function effacerCercleQuitte(pool: pg.Pool, cercle: string, instant: Date): Promise<boolean> {
  if (!cerclesVidesAllumes) return false;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query("SELECT set_config('elenchos.instant', $1, true)", [instant.toISOString()]);
    const n = await effacerCerclesVides(client, [cercle]);
    await client.query('COMMIT');
    return n === 1;
  } catch (e) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw e;
  } finally {
    client.release();
  }
}

/** Les colonnes de la carte qui désignent un joueur (forme « reference » nommée joueur_id ou invite_joueur_id). */
const COLONNES_JOUEUR: [string, string][] = Object.entries(CARTE)
  .filter(([table]) => !TABLES_SANS_JOUEUR.includes(table) && table !== 'effacement')
  .flatMap(([table, t]) => Object.keys(t.colonnes)
    .filter((c) => c === 'joueur_id' || c === 'invite_joueur_id' || (table === 'joueur' && c === 'id'))
    .map((c): [string, string] => [table, c]));

/** Vérifie qu'aucune ligne ne désigne encore ce joueur. Rend les tables où il en reste (vide : rien ne reste).
 *  `pool` : le module du ménage, qui voit tout. */
export async function restesDuJoueur(pool: pg.Pool, joueur: string): Promise<string[]> {
  const restes: string[] = [];
  for (const [table, colonne] of COLONNES_JOUEUR) {
    const r = await pool.query<{ n: string }>(`SELECT count(*)::text AS n FROM "${table}" WHERE "${colonne}" = $1`, [joueur]);
    if (Number(r.rows[0]?.n ?? '1') !== 0) restes.push(table);
  }
  return restes;
}

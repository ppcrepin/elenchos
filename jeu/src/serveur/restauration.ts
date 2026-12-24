// Restaurer une sauvegarde : les gestes qui lisent puis rejouent les deux journaux (P-32 ; pour les départs, Juridique,
// docs/etape-6/rapports/qui-duree-droits-forme-juridique.md, partie 1.4, point 3 ; lot 7). La procédure, dans l'ordre,
// est dans src/base/LISEZMOI.md, « Restaurer une sauvegarde » :
// 0. couper le jeu, avant le geste 1, jusqu'après le geste 4 ;
// 1. avant de restaurer, lire les deux journaux de la base actuelle (`lireLesJournaux`, sous le rôle propriétaire) et
//    les numéros de ses cercles (`lireLesCerclesEnService`, sous le module du ménage), et les garder hors de la base ;
// 2. restaurer la copie, puis lire les cercles qui y ont un membre (`lireLesCerclesHabites`, sous le ménage) ;
// 3. rejouer les effacements (`rejouerLesEffacements`), puis les départs (`rejouerLesDeparts`) ; puis, seulement si le
//    geste 1 a été fait, viser les cercles restés vides que la base actuelle n'avait plus (`viserLesCerclesDisparus`,
//    un passage à blanc), et effacer ceux-là, confirmés (`effacerLesCerclesDisparus`) ;
// 4. vérifier (`restesDuJoueur`, src/base/effacement.ts ; un nouveau passage à blanc ne rend rien), puis effacer les
//    listes gardées.
// L'outil qui fait ces gestes pour le porteur, chez l'hébergeur, viendra avec le pas-à-pas de restauration (P-32) ; ils
// sont essayés sur une base inventée, avec une vraie sauvegarde et une vraie restauration (tests/socle/quitter.test.ts).
// Aucune ligne au journal du serveur : les journaux de la base ne contiennent que des identifiants tirés au hasard et
// des jours, et rien de cela n'en sort.

import type pg from 'pg';
import { enTransaction } from '../base/connexion.ts';
import { cerclesSansMembre, effacerCercleQuitte, effacerJoueurs, effacerLesCerclesVides } from '../base/effacement.ts';
import { partiesParis } from './horloge.ts';
import { partir, type Depart } from './routes/quitter.ts';
import type { AvantDepart } from './routes/reglages.ts';

/** Une ligne du journal des effacements : le joueur effacé, et le jour de son effacement (« AAAA-MM-JJ »). */
export type Effacement = { readonly joueur: string; readonly le: string };

/** Geste 1 : les deux journaux de la base actuelle, AVANT de restaurer (une copie restaurée les remplace par leur
 *  ancienne version). `proprietaire` : le module du propriétaire, seul à les lire. */
export async function lireLesJournaux(proprietaire: pg.Pool): Promise<{ effacements: Effacement[]; departs: Depart[] }> {
  return enTransaction(proprietaire, {}, async (c) => ({
    effacements: (await c.query<Effacement>('SELECT joueur_id AS joueur, efface_le::text AS le FROM effacement ORDER BY 2, 1')).rows
      .map((l) => ({ joueur: l.joueur, le: l.le })),
    departs: (await c.query<Depart>(
      'SELECT membre_id AS membre, joueur_id AS joueur, cercle_id AS cercle, parti_le::text AS le FROM depart ORDER BY 4, 2, 3, 1')).rows
      .map((l) => ({ membre: l.membre, joueur: l.joueur, cercle: l.cercle, le: l.le })),
  }), { lectureSeule: true });
}

/** La garde des gestes sur les cercles (revue de code du quatrième tour, constat 1). Sous un autre module que le
 *  ménage, la base ne montre pas tous les cercles : le propriétaire n'en voit aucun, et en mode « repli » chaque module
 *  ne voit que ce que ses règles lui montrent, sans erreur. Une liste vide ou partielle ferait effacer, au dernier geste,
 *  des cercles encore en service, avec leur histoire. Lève une erreur : rien n'est lu ni effacé. */
async function exigerLeMenage(c: pg.ClientBase, geste: string): Promise<void> {
  const m = (await c.query<{ m: string }>('SELECT module_courant() AS m')).rows[0]?.m;
  if (m !== 'menage') throw new Error(`restauration : ${geste} se fait sous le module du ménage`);
}

/** Geste 1, aussi : les numéros des cercles de la base actuelle, AVANT de restaurer. Un cercle de la copie qui n'y est
 *  plus avait été effacé depuis la copie ; s'il est vide après les deux rejeux, le dernier geste l'efface
 *  (`effacerLesCerclesDisparus`). `menage` : le module du ménage, qui voit tous les cercles ; sous un autre, elle lève
 *  une erreur (`exigerLeMenage`). Seulement des identifiants tirés au hasard, rien d'autre (ni nom, ni membre). */
export async function lireLesCerclesEnService(menage: pg.Pool): Promise<string[]> {
  return enTransaction(menage, {}, async (c) => {
    await exigerLeMenage(c, 'la liste des cercles en service');
    return (await c.query<{ id: string }>('SELECT id FROM cercle ORDER BY id')).rows.map((l) => l.id);
  }, { lectureSeule: true });
}

/** Geste 2, aussitôt la copie restaurée, avant tout rejeu : les numéros des cercles de la copie qui ont au moins un
 *  membre. Le dernier geste ne vise qu'eux : l'interrupteur éteint, un cercle déjà vide dans la copie n'a pas pu être
 *  effacé en service depuis, et une liste `enService` fausse ne peut donc pas le faire effacer (revue du quatrième tour,
 *  constat 1, l'option). `menage` : le module du ménage ; sous un autre, une erreur. */
export async function lireLesCerclesHabites(menage: pg.Pool): Promise<string[]> {
  return enTransaction(menage, {}, async (c) => {
    await exigerLeMenage(c, 'la liste des cercles habités de la copie');
    return (await c.query<{ id: string }>('SELECT DISTINCT cercle_id AS id FROM membre ORDER BY 1')).rows.map((l) => l.id);
  }, { lectureSeule: true });
}

/** Geste 3, d'abord : chaque ligne du journal des effacements revient avec sa date d'origine (sa durée court toujours
 *  depuis l'effacement), puis chaque joueur est effacé comme par « Tout effacer », en une transaction du ménage, à
 *  l'heure `instant`. Rejoué, sans effet. `menage` : le module du ménage. Rend les joueurs effacés de nouveau. */
export async function rejouerLesEffacements(menage: pg.Pool, effacements: readonly Effacement[], instant: Date): Promise<string[]> {
  return enTransaction(menage, { instant }, async (c) => {
    await c.query(
      `INSERT INTO effacement (joueur_id, efface_le) SELECT l.joueur, l.le FROM unnest($1::uuid[], $2::date[]) AS l (joueur, le)
       ON CONFLICT (joueur_id) DO NOTHING`,
      [effacements.map((l) => l.joueur), effacements.map((l) => l.le)]);
    return (await effacerJoueurs(c, effacements.map((l) => l.joueur), partiesParis(instant).dateISO)).effaces;
  });
}

/** Geste 3, ensuite : refait les départs du journal lu au geste 1, après le rejeu des effacements. Chaque ligne revient
 *  au journal avec sa date d'origine, sauf celle d'un joueur effacé (le journal des effacements la remplace). Puis
 *  chaque départ dont la copie restaurée contient la place notée est refait, comme par « Quitter » (`partir`), au nom
 *  du joueur et à l'heure `instant` : cette place-là seulement (revue de code du second tour, constat 1 ; Juridique,
 *  docs/etape-6/rapports/heure-du-depart-juridique.md). Un joueur revenu dans le cercle par un lien, après son départ, y
 *  a une autre place : le rejeu la laisse. Sans effet pour une place que la copie ne contient pas : rejoué, le rejeu ne
 *  change rien. Un cercle resté sans membre part avec son histoire, l'interrupteur des cercles vides allumé
 *  (src/base/effacement.ts) : comme le ménage, sur l'état de la base, sans rien de noté. `pools` : les modules du jeu
 *  et du ménage. `avantDepart` : l'accroche des départs de Deviner, comme pour la route. Rend le nombre de départs
 *  refaits et de cercles effacés. */
export async function rejouerLesDeparts(pools: { jeu: pg.Pool; menage: pg.Pool }, departs: readonly Depart[], instant: Date,
  avantDepart: AvantDepart): Promise<{ refaits: number; cerclesEffaces: number }> {
  await enTransaction(pools.menage, { instant }, (c) => c.query(
    `INSERT INTO depart (membre_id, joueur_id, cercle_id, parti_le)
       SELECT l.membre, l.joueur, l.cercle, l.le
         FROM unnest($1::uuid[], $2::uuid[], $3::uuid[], $4::date[]) AS l (membre, joueur, cercle, le)
        WHERE NOT EXISTS (SELECT 1 FROM effacement e WHERE e.joueur_id = l.joueur)
     ON CONFLICT DO NOTHING`,
    [departs.map((l) => l.membre), departs.map((l) => l.joueur), departs.map((l) => l.cercle), departs.map((l) => l.le)]));
  let refaits = 0;
  let cerclesEffaces = 0;
  for (const l of [...departs].sort((x, y) => x.le.localeCompare(y.le))) {
    const quitte = await enTransaction(pools.jeu, { joueur: l.joueur, instant }, (c) =>
      partir(c, { joueur: l.joueur, cercle: l.cercle, instant, jour: l.le, membre: l.membre }, avantDepart));
    if (quitte === null) continue;
    refaits += 1;
    if (await effacerCercleQuitte(pools.menage, quitte, instant)) cerclesEffaces += 1;
  }
  return { refaits, cerclesEffaces };
}

/** Ce que compare le dernier geste. `enService` : les cercles de la base perdue, lus au geste 1 ; `habites` : ceux de la
 *  copie qui avaient un membre avant les rejeux, lus au geste 2. `enServiceVide` : la demande expresse d'accepter une
 *  liste `enService` vide (une base en service qui n'avait aucun cercle) ; sans elle, une liste vide est refusée. */
export type ListesDesCercles = { readonly enService: readonly string[]; readonly habites: readonly string[]; readonly enServiceVide?: true };

const en = (liste: readonly string[]) => new Set(liste.map((k) => k.toLowerCase()));

/** Les cercles que vise le dernier geste : vides maintenant, absents de `enService`, présents dans `habites`. Dans une
 *  transaction du ménage déjà ouverte. */
async function cerclesVises(c: pg.ClientBase, listes: ListesDesCercles): Promise<string[]> {
  await exigerLeMenage(c, 'le dernier geste');
  if (listes.enService.length === 0 && listes.enServiceVide !== true) {
    throw new Error('restauration : la liste des cercles en service est vide ; sans demande expresse, rien n’est visé');
  }
  const enService = en(listes.enService);
  const habites = en(listes.habites);
  return (await cerclesSansMembre(c)).filter((k) => !enService.has(k.toLowerCase()) && habites.has(k.toLowerCase()));
}

/** Geste 3, enfin, le passage à blanc : rend les numéros des cercles que le dernier geste effacerait, sans rien
 *  effacer (transaction en lecture seule). L'opérateur les relit, puis les confirme à `effacerLesCerclesDisparus`. */
export async function viserLesCerclesDisparus(menage: pg.Pool, listes: ListesDesCercles): Promise<string[]> {
  return enTransaction(menage, {}, (c) => cerclesVises(c, listes), { lectureSeule: true });
}

/** Geste 3, enfin, après les deux rejeux et le passage à blanc : efface chaque cercle de la copie restaurée qui est
 *  vide, que la base actuelle n'avait plus (`enService`, lus au geste 1) et qui avait un membre dans la copie
 *  (`habites`, lus au geste 2), avec son histoire, comme le ménage. `confirmes` : la liste rendue par le passage à blanc
 *  (`viserLesCerclesDisparus`), relue par l'opérateur. Si les cercles visés ne sont plus exactement ceux-là, le geste
 *  lève une erreur et n'efface rien ; une liste `enService` vide est refusée de même, sauf demande expresse ; sous un
 *  autre module que le ménage, aussi (revue de code du quatrième tour, constat 1). Ces cercles avaient
 *  déjà été effacés : ce geste ne dépend pas de l'interrupteur des cercles vides (src/base/effacement.ts). Exemple (revue
 *  de code du troisième tour, constat 1) : la copie contient le cercle d'Eve et de Quentin ; depuis, Quentin l'a quitté,
 *  puis Eve, seule, a tout effacé, et le cercle est parti avec elle. Le rejeu des effacements efface Eve, et le cercle
 *  reste, Quentin y étant encore ; le rejeu des départs retire Quentin, et le cercle, vide, resterait, l'interrupteur
 *  éteint. Un cercle vide encore en service (« Quitter », l'interrupteur éteint) reste, comme dans la base actuelle ; un
 *  cercle disparu qui a encore un membre reste aussi : rien ne dit de l'effacer. En une transaction du ménage, à l'heure
 *  `instant`, tous les cercles visés verrouillés avant le premier effacement (« L'ORDRE DES VERROUS »). Rejoué, le
 *  passage à blanc ne vise plus rien, et le geste, confirmé sur cette liste vide, n'efface rien. `menage` : le module du
 *  ménage. Rend le nombre de cercles effacés. */
export async function effacerLesCerclesDisparus(menage: pg.Pool, listes: ListesDesCercles & { readonly confirmes: readonly string[] },
  instant: Date): Promise<number> {
  return enTransaction(menage, { instant }, async (c) => {
    const vises = await cerclesVises(c, listes);
    const confirmes = en(listes.confirmes);
    if (confirmes.size !== vises.length || vises.some((k) => !confirmes.has(k.toLowerCase()))) {
      throw new Error('restauration : les cercles visés ne sont plus ceux du passage à blanc ; rien n’est effacé');
    }
    return vises.length === 0 ? 0 : effacerLesCerclesVides(c, vises);
  });
}

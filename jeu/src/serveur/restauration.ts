// Restaurer une sauvegarde : les gestes qui lisent puis rejouent les deux journaux (P-32 ; pour les départs, Juridique,
// docs/etape-6/rapports/qui-duree-droits-forme-juridique.md, partie 1.4, point 3 ; lot 7). La procédure, dans l'ordre,
// est dans src/base/LISEZMOI.md, « Restaurer une sauvegarde » :
// 1. avant de restaurer, lire les deux journaux de la base actuelle (`lireLesJournaux`, sous le rôle propriétaire) et
//    les garder hors de la base ;
// 2. restaurer la copie ;
// 3. rejouer les effacements (`rejouerLesEffacements`), puis les départs (`rejouerLesDeparts`) ;
// 4. vérifier (`restesDuJoueur`, src/base/effacement.ts), puis effacer les listes gardées.
// L'outil qui fait ces gestes pour le porteur, chez l'hébergeur, viendra avec le pas-à-pas de restauration (P-32) ; ils
// sont essayés sur une base inventée, avec une vraie sauvegarde et une vraie restauration (tests/socle/quitter.test.ts).
// Aucune ligne au journal du serveur : les journaux de la base ne contiennent que des identifiants tirés au hasard et
// des jours, et rien de cela n'en sort.

import type pg from 'pg';
import { enTransaction } from '../base/connexion.ts';
import { effacerCercleQuitte, effacerJoueurs } from '../base/effacement.ts';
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

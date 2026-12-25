// Ce qui attend chaque joueur au prochain 18h (E1 ; CONTRAT.md, 2.13 et partie 3 ; D-043). Travail 2-8 : seul auteur
// de ce fichier pendant l'étape 2.
//
// UNE SEULE RÈGLE, trois lecteurs (lecture de Game design, etape2-lectures-gd.md, 2-6 lecture 6) :
// - le compte à rebours d'En attendant (2.5, 1.13 ; 2-6, routes/repondre.ts) : « Révélation à 18h, dans … » si quelque
//   chose se révèle ce soir-là, « Nouveau texte à 18h, dans … » sinon (`compteARebours`) ; et, depuis le 24 décembre
//   2026 (lot A), la question de la carte du soir, qui dit quoi : des cartes, le vote ou les titres (`ceSoir`) ;
// - le message de 18h (planificateur.ts) : un des six textes de `MESSAGES_18H`, selon ce qui attend (`formeMessage18h`,
//   le moteur) ;
// - la révélation (2-7, routes/revelation.ts) : elle applique les mêmes conditions (E1) aux mêmes faits, lus après 18h ;
//   `rien_a_reveler` tombe exactement quand rien n'attendait. Un test le vérifie sur chaque forme
//   (tests/socle/attente.test.ts). Seuls des faits nouveaux entre 18h00 et la lecture (une réponse en retard au texte du
//   dimanche, qui peut faire un Fidèle ; un départ) peuvent les séparer : la règle est la même, les faits ont bougé.
//
// CE QUI ATTEND, tous cercles confondus, au 18h qui clôt le jour de jeu d (celui qui révèle le texte du jour d − 1) :
// - des cartes : une manche du jour d, dans un de ses cercles, avec au moins une carte dont la réponse est encore là
//   (une manche jamais ouverte n'a pas de cartes : R10) ;
// - le vote : sa réponse au texte du jour d − 1, s'il est encore dans un cercle (la révélation n'existe que pour qui en
//   a un) ;
// - les titres : le dimanche, un titre avec un titulaire dans un de ses cercles (`titresCeSoir`, 2-7 : le calcul même de
//   18h, sur les comptes tenus jusque-là, sans rien écrire).
//
// NOTÉ AU MOMENT DES GESTES, SEULEMENT LU À 18H (D-043 : rien ne se calcule à 18h pile). Rien n'est préparé d'avance :
// ce qui attend se lit dans ce que les gestes de la journée ont écrit, au moment où ils ont eu lieu — la manche et ses
// cartes à l'ouverture de Deviner (2-5), la réponse à Répondre (2-6), les comptes de la semaine à chaque geste (2-5,
// 2-6). Un joueur qui ouvre Deviner à 17h change donc ce qui l'attend, et le message dit ce qui attend vraiment (E1).
// À 18h, le planificateur lit ces faits tels qu'ils étaient au dernier instant du jour de jeu (`veilleDe18h`) : une
// lecture, en lecture seule, au nom du joueur, sous le module du jeu. Aucune table de plus, aucune migration.

import type pg from 'pg';
import type { EtapeEnAttendant } from '../contrat.ts';
import type { Hasard } from '../regles/index.ts';
import { ajouterJours, fermetureDuJour, jourDeJeu } from './horloge.ts';
import type { Attente, CeQuiAttend } from './planificateur.ts';
import type { GardeDesBadges } from './badges.ts';
import { titresCeSoir } from './routes/revelation.ts';
import { commeJoueurDesigne } from './transaction.ts';

/**
 * Les cartes et le vote qui se révèlent au 18h qui clôt le jour de jeu en cours à `maintenant` (E1 ; CONTRAT.md, 2.13).
 * Des lectures, au nom du joueur : sa manche du jour et ses cartes (la base les montre à tout membre de ses cercles), les
 * réponses de leurs auteurs au texte deviné (fermé depuis la veille : la base les rend), sa propre réponse.
 */
export async function ceQuiSeRevele(c: pg.ClientBase, joueur: string, maintenant: Date): Promise<{ avaitDesCartes: boolean; avaitReponduAuTexteRevele: boolean }> {
  const jour = jourDeJeu(maintenant);
  const r = (await c.query<{ cartes: boolean; vote: boolean }>(
    `SELECT EXISTS (SELECT 1 FROM manche m JOIN membre mb ON mb.id = m.devineur_membre_id
                      JOIN carte k ON k.manche_id = m.id JOIN membre a ON a.id = k.auteur_membre_id
                      JOIN reponse ra ON ra.joueur_id = a.joueur_id AND ra.texte_id = m.texte_id
                     WHERE mb.joueur_id = $1 AND m.jour = $2) AS cartes,
            EXISTS (SELECT 1 FROM reponse r JOIN calendrier k ON k.texte_id = r.texte_id
                     WHERE r.joueur_id = $1 AND r.moment = 'jour' AND k.jour = $3)
              AND EXISTS (SELECT 1 FROM membre WHERE joueur_id = $1) AS vote`,
    [joueur, jour, ajouterJours(jour, -1)])).rows[0];
  return { avaitDesCartes: r?.cartes === true, avaitReponduAuTexteRevele: r?.vote === true };
}

/** Tout ce qui attend le joueur au prochain 18h, vu à `maintenant` (avant ce 18h) : les cartes, le vote, les titres.
 *  `garde` : la garde des badges rares (badges.ts, en tête), comme pour la révélation, qui en dépend. */
export async function ceQuiAttend(c: pg.ClientBase, hasard: Hasard, joueur: string, maintenant: Date, garde: GardeDesBadges): Promise<Attente> {
  const { avaitDesCartes, avaitReponduAuTexteRevele } = await ceQuiSeRevele(c, joueur, maintenant);
  return { avaitDesCartes, avaitReponduAuTexteRevele, titresCeSoir: await titresCeSoir(c, hasard, joueur, maintenant, garde) };
}

/** Quelque chose se révèle ce soir-là : des cartes, un vote ou des titres. */
export function seRevele(a: Attente): boolean {
  return a.avaitDesCartes || a.avaitReponduAuTexteRevele || a.titresCeSoir;
}

/** Le compte à rebours (E1 ; `produit.md` §5, « En attendant 18h ») : « Nouveau texte à 18h, dans … » seulement les soirs
 *  où rien ne sera révélé. */
export function compteARebours(a: Attente): EtapeEnAttendant['compteARebours'] {
  return seRevele(a) ? 'revelation' : 'nouveau_texte';
}

/** Ce qui se révèle ce soir-là, pour la question de la carte du soir (2.5) : des cartes d'abord, puis le vote, puis les
 *  titres, l'ordre du message de 18h (`formeMessage18h`) ; null exactement quand `compteARebours` dit « Nouveau texte ». */
export function ceSoir(a: Attente): NonNullable<EtapeEnAttendant['ceSoir']> | null {
  return a.avaitDesCartes ? 'cartes' : a.avaitReponduAuTexteRevele ? 'vote' : a.titresCeSoir ? 'titres' : null;
}

/** Le dernier instant du jour de jeu `jour` (« AAAA-MM-JJ », le jour civil de son 18h) : 17:59:59,999 à Paris. Ce qui
 *  attend à ce 18h est ce que les gestes avaient noté à cet instant. */
export function veilleDe18h(jour: string): Date {
  return new Date(fermetureDuJour(jour).getTime() - 1);
}

/** Ce qui attend, pour le planificateur (`DependancesPlanificateur.ceQuiAttend`) : lu à 18h, tel qu'au dernier instant
 *  du jour de jeu, dans une transaction en lecture seule au nom du joueur de l'abonnement, sous le module du jeu. */
export function creerCeQuiAttend(d: { pool: pg.Pool; hasard: () => Hasard; garde: GardeDesBadges }): CeQuiAttend {
  return (joueur, jour) => {
    const veille = veilleDe18h(jour);
    return commeJoueurDesigne(d.pool, { maintenant: veille, session: null, lecture: true }, joueur,
      (c) => ceQuiAttend(c, d.hasard(), joueur, veille, d.garde));
  };
}

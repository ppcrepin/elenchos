// Le cercle de démonstration, pour la personne d'Apple qui relit le jeu (CONTRAT.md, 2.16 ; DECISIONS-TECHNIQUES 1.16 ;
// docs/etape-6/donnees.md, P-19 a ; D-065, point 3 ; migration 0009). Étape 2, travail 2-10 (Back-end, avec Game design
// pour les membres inventés et leurs réponses).
//
// LE PARCOURS. Le porteur fabrique un lien de relecture avec son outil (outils/lien-relecture.ts) et le colle dans le
// formulaire d'Apple. Le relecteur l'ouvre, accepte la carte et relève le défi comme tout invité (routes/entree.ts). À sa
// première réponse, et seulement alors (ouvrir un lien n'écrit rien, P-29), un cercle neuf naît (`naitreCercleDeDemonstration`) :
// quatre proches inventés, au compte ouvert sans identité ni session, avec leurs réponses d'entrée ; l'un d'eux l'a
// « invité », par un lien ordinaire, déjà lié à lui. Il finit son défi, crée son compte avec Apple (routes/compte.ts), et
// entre dans ce cercle comme n'importe quel invité. Chaque ouverture du lien donne un cercle neuf : deux relecteurs ne se
// voient jamais (P-19 a).
//
// L'ARBITRAGE A (plan-etape2.md, 2-10 ; à ratifier par le porteur) : le cercle naît avec les réponses de ses membres au
// texte de la veille, et ses membres sont arrivés à l'ouverture de ce texte, donc avant sa fermeture. Le relecteur trouve
// ainsi une manche à deviner dès son premier jour, comme un nouveau venu dans un cercle qui joue déjà (D-039), au lieu de
// « Rien à deviner ». Sans l'arrivée avant la fermeture, D-052 (point 1) retirerait ces membres des visages proposés, et
// D-065 (point 4) de l'avis du cercle. Les membres répondent aussi, dès la naissance, au texte du jour s'il est ouvert ;
// puis chaque matin (`matinDeLaDemonstration`, appelé par le planificateur dans le créneau du ménage, de 4h à 17h30) au
// texte du jour. Ils ne devinent pas : le relecteur n'est deviné par personne, ce qui ne change rien à ce qu'il voit.
//
// QUELS TEXTES (point ouvert, plan-etape2.md, partie 11 ; D-072) : ce module ne choisit pas. Il prend « le texte de la
// veille » et « le texte du jour » du calendrier du serveur, quel qu'il soit : un petit lot à part, mis en ligne pour
// l'étape 2 (voie a) ; le vrai lot, avec un calendrier qui repartira de zéro à l'arrivée des amis (voie b) ou qui
// continuera (voie c). Le choix se règle par le lot et `PREMIER_JOUR` (travail 2-1, textes.ts), jamais ici. Sans texte la
// veille (premier jour du calendrier, ou calendrier pas encore commencé), le cercle naît sans rien à deviner ce jour-là.
//
// L'ARBITRAGE B (le porteur joue dans un cercle de démonstration) attend sa ratification : il n'est PAS actif.
// `DEMONSTRATION_POUR_UN_COMPTE` le dit au code : un compte qui ouvre le lien de relecture reçoit « inconnu »
// (routes/entree.ts), la base n'accepte la naissance que pour un joueur provisoire (`demonstration_naitre`) et la fusion
// d'un joueur provisoire dans un compte existant ne passe jamais le lien d'un cercle de démonstration (migration 0009,
// point 7). Ce qu'il faudrait pour l'activer est écrit au rapport du travail (docs/etape-6/rapports/
// etape2-2-10-pages-demonstration.md) : la route du défi d'un joueur inscrit, la base, la limite de 30 jours.
//
// LES BORNES (P-19 a) : la marque ne se pose que par ce lien ; aucune invitation ne part d'un cercle marqué
// (routes/cercles.ts) ; rien n'entre dans un total (la base : `totaux_refuses`, migrations 0009 et 0022) ; le compte
// du relecteur part à la fin de la relecture (l'outil) et au plus 30 jours après la naissance de son cercle
// (`matinDeLaDemonstration`), même s'il l'a quitté depuis : une marque posée à cette naissance le garde (migration
// 0022) ; quand il part, son cercle et ses membres inventés partent avec lui (la base : `demonstration_ranger`).

import { randomBytes, randomUUID } from 'node:crypto';
import type pg from 'pg';
import type { CodeTension, IdTexte, Visage } from '../contrat.ts';
import { enTransaction } from '../base/connexion.ts';
import { effacerJoueurs } from '../base/effacement.ts';
import { pseudoComparaison } from '../regles/cercle.ts';
import { creerTirage } from '../regles/tirage.ts';
import { chiffrerReponse, type Position, type Raison, type ReponseClaire } from './crypto.ts';
import { ajouterJours, jourDeJeu, ouvertureDuJour, partiesParis } from './horloge.ts';
import { lireTexte, raisonsDansLOrdre, texteDuJour, texteOuvert, type TexteGarde } from './textes.ts';

// --- Les réglages ---------------------------------------------------------------------------------------------------

/** L'arbitrage B (le porteur dans un cercle de démonstration) n'est pas ratifié : faux. Ne pas le passer à vrai sans
 *  l'entrée du journal des décisions qui le ratifie, et sans ce que demande le rapport du travail 2-10. */
export const DEMONSTRATION_POUR_UN_COMPTE = false;

/** P-19 a : le compte du relecteur part au plus 30 jours après sa création (la naissance de son cercle la précède de
 *  quelques minutes). */
export const DUREE_DU_RELECTEUR_MS = 30 * 24 * 3_600_000;

// --- Les membres inventés (Game design) ------------------------------------------------------------------------------
//
// Quatre proches, pour qu'un relecteur joue une vraie partie en une ou deux séances : le défi, une manche à deviner, la
// révélation de 18h avec l'avis du cercle (dès 3 réponses, règle 10). Ce qui les rend jouables :
// - des prénoms épicènes, sans marque de genre (D-011), qui ne sont ni ceux des maquettes ni ceux des tests ;
// - sur chaque tension, deux d'entre eux penchent d'un côté et deux de l'autre (Camille et Sacha s'opposent partout,
//   Alex et Morgan aussi) : chaque texte partage le cercle, et le côté d'une carte ne suffit jamais à nommer son auteur ;
// - quatre façons de répondre, faciles à reconnaître d'un jour à l'autre : Camille tranche (souvent « Très … »), Sacha
//   reste mesuré (souvent « Neutre »), Alex nuance (« Favorable », « Défavorable »), Morgan varie, et va parfois contre
//   son penchant. C'est la matière de la déduction : « Très favorable, c'est sûrement Camille » ;
// - quatre penchants sur huit de chaque côté, mêlés autrement chez chacun : aucun ne dessine la ligne d'un parti (§9 ;
//   les textes eux-mêmes sont de vrais textes, choisis par Contenu).
// Les réponses sont tirées une fois pour toutes, du numéro du cercle et du texte (« un tirage fixe », CONTRAT.md, 2.16) :
// relancé, le tirage redonne la même réponse ; deux cercles ont des réponses différentes.
// Proposé par Game design ; les prénoms et le nom du cercle sont des mots à l'écran : à relire par UX.

/** Le nom du cercle de démonstration (visible : « Tu as rejoint Cercle de démonstration. »). Proposé, à relire par UX. */
export const NOM_DU_CERCLE = 'Cercle de démonstration';

export type Style = 'tranche' | 'mesure' | 'nuance' | 'variable';

export type Personnage = {
  readonly pseudo: string;
  readonly rond: string;
  readonly style: Style;
  /** Le pôle vers lequel il penche, tension par tension (0 ou 1 : `TENSIONS`, contrat.ts). */
  readonly penchants: Readonly<Record<CodeTension, 0 | 1>>;
};

/** Les quatre, dans l'ordre d'arrivée. Le premier a créé le cercle et a invité le relecteur. */
export const PERSONNAGES: readonly [Personnage, Personnage, Personnage, Personnage] = [
  { pseudo: 'Camille', rond: 'C', style: 'tranche', penchants: { S: 1, EM: 0, SR: 0, P: 1, T: 1, SO: 0, EP: 1, L: 0 } },
  { pseudo: 'Sacha', rond: 'S', style: 'mesure', penchants: { S: 0, EM: 1, SR: 1, P: 0, T: 0, SO: 1, EP: 0, L: 1 } },
  { pseudo: 'Alex', rond: 'A', style: 'nuance', penchants: { S: 0, EM: 0, SR: 1, P: 1, T: 0, SO: 1, EP: 1, L: 0 } },
  { pseudo: 'Morgan', rond: 'M', style: 'variable', penchants: { S: 1, EM: 1, SR: 0, P: 0, T: 1, SO: 0, EP: 0, L: 1 } },
];

/** L'invitant tel que le relecteur le voit avant la naissance du cercle (« Défi de Camille »), quand le cercle n'existe
 *  pas encore : le visage du premier personnage, sous un numéro sans aucun sens (le vrai membre naît à la première
 *  réponse, avec le même pseudo et le même rond). */
export const INVITANT_AVANT_LA_NAISSANCE: Visage = {
  id: '00000000-0000-0000-0000-000000000000', pseudo: PERSONNAGES[0].pseudo, rond: PERSONNAGES[0].rond,
};

/** Pour chaque style, l'écart à la position neutre, compté vers son penchant, et sa part sur 100 (seuils cumulés) :
 *  2 = « Très … », 1 = « Favorable » ou « Défavorable », 0 = « Neutre », −1 et −2 = contre son penchant. */
const ECARTS: Readonly<Record<Style, readonly (readonly [number, -2 | -1 | 0 | 1 | 2])[]>> = {
  tranche: [[70, 2], [90, 1], [97, 0], [100, -1]],
  mesure: [[5, 2], [35, 1], [90, 0], [100, -1]],
  nuance: [[15, 2], [75, 1], [88, 0], [100, -1]],
  variable: [[30, 2], [55, 1], [70, 0], [90, -1], [100, -2]],
};
/** Sur 100, la part de « aucune des quatre raisons ». */
const AUCUNE: Readonly<Record<Style, number>> = { tranche: 5, mesure: 20, nuance: 10, variable: 10 };
/** Sur 100, la part des fois où il prend une raison qui sert son penchant, quand le côté qu'il a choisi en a une. */
const ATTENDUE = 75;

/** La réponse inventée d'un personnage à un texte, tirée de la graine du cercle : la même graine et le même texte
 *  redonnent la même réponse. Sans base. */
export function reponseInventee(graine: string, rang: 1 | 2 | 3 | 4, t: TexteGarde): ReponseClaire {
  const p = PERSONNAGES[rang - 1] as Personnage;
  const tirage = creerTirage(graine);
  const u = (quoi: string) => tirage.t(`${rang}:${t.id}:${quoi}`).n % 100;
  // Être favorable sert le pôle `sens` du texte (FORMAT.md, partie 3).
  const versSonPenchant = p.penchants[t.tension] === t.sens ? 1 : -1;
  const v = u('position');
  const ecart = (ECARTS[p.style].find(([seuil]) => v < seuil) ?? [100, 0])[1];
  const position = (3 + versSonPenchant * ecart) as Position;
  if (u('aucune') < AUCUNE[p.style]) return { position, raison: 0 };
  const raisons = raisonsDansLOrdre(t);
  const duCote = position === 3 ? raisons : raisons.filter((r) => r.cote === (position > 3 ? 'pour' : 'contre'));
  const siennes = duCote.filter((r) => r.pole === p.penchants[t.tension]);
  const parmi = siennes.length > 0 && u('attendue') < ATTENDUE ? siennes : duCote;
  const choisie = parmi[tirage.t(`${rang}:${t.id}:raison`).n % parmi.length];
  return { position, raison: (choisie?.rang ?? 0) as Raison };
}

/** La graine du tirage d'un cercle : son numéro, tiré au hasard à sa naissance. */
export function graineDuCercle(cercle: string): string {
  return `demonstration:${cercle}`;
}

// --- La naissance ---------------------------------------------------------------------------------------------------

/** Les heures d'arrivée des membres inventés : à l'ouverture du texte de la veille (18h l'avant-veille du jour de jeu en
 *  cours), une minute d'écart entre chacun, pour l'ordre d'arrivée (arbitrage A). Toujours avant `maintenant`. */
export function arriveesDesInventes(maintenant: Date): [Date, Date, Date, Date] {
  const ouverture = ouvertureDuJour(ajouterJours(jourDeJeu(maintenant), -1)).getTime();
  return [1, 2, 3, 4].map((k) => new Date(ouverture + k * 60_000)) as [Date, Date, Date, Date];
}

/** Écrit une réponse inventée, chiffrée comme toute réponse (P-02). Rend vrai si elle est nouvelle. */
async function ecrireReponse(c: pg.ClientBase, cle: Buffer, joueur: string, t: TexteGarde, moment: 'entree' | 'jour', r: ReponseClaire): Promise<boolean> {
  const l = (await c.query<{ ok: boolean }>('SELECT demonstration_repondre($1, $2, $3, $4) AS ok',
    [joueur, t.id, moment, chiffrerReponse(cle, joueur, t.id, r)])).rows[0];
  return l?.ok === true;
}

/**
 * La naissance d'un cercle de démonstration, dans la transaction de la première réponse du joueur provisoire déclaré
 * (routes/entree.ts), qui a accepté la carte avec le lien de relecture `relecture` (son empreinte). Écrit le cercle, ses
 * membres inventés et leurs réponses (entrée, veille, jour), puis le lien neuf qui l'a « invité », lié à lui. Rend
 * l'empreinte de ce lien neuf, que la suite du défi lit comme celle de tout lien ; null si le lien de relecture ne vaut
 * plus (échu, retiré), ou si le joueur n'est pas un joueur provisoire qui l'a accepté : rien n'est écrit.
 */
export async function naitreCercleDeDemonstration(c: pg.ClientBase, o: {
  readonly relecture: string; readonly cle: Buffer; readonly maintenant: Date;
  readonly entree: readonly [IdTexte, IdTexte, IdTexte]; readonly accordInvitant: number;
}): Promise<string | null> {
  const cercle = randomUUID();
  const empreinte = randomBytes(32).toString('hex'); // un lien sans jeton : personne d'autre ne peut l'ouvrir
  const arrivees = arriveesDesInventes(o.maintenant);
  const membres = PERSONNAGES.map((p, i) => ({
    joueur: randomUUID(), membre: randomUUID(), consentement: randomUUID(), pseudo: p.pseudo, comparaison: pseudoComparaison(p.pseudo),
    rond: p.rond, arrivee: (arrivees[i] as Date).toISOString(),
  }));
  const ne = (await c.query<{ ok: boolean }>('SELECT demonstration_naitre($1, $2::jsonb) AS ok', [o.relecture, JSON.stringify({
    cercle, intitule: NOM_DU_CERCLE, entree: o.entree, accord_invitant: o.accordInvitant, invitation: randomUUID(), empreinte, membres,
  })])).rows[0];
  if (ne?.ok !== true) return null;

  // Les réponses : les trois d'entrée ; le texte de la veille (arbitrage A) ; le texte du jour, déjà ouvert.
  const graine = graineDuCercle(cercle);
  const entree: TexteGarde[] = [];
  for (const id of o.entree) {
    const t = await lireTexte(c, id);
    if (t === null) throw new Error('texte d’entrée introuvable');
    entree.push(t);
  }
  const jour = jourDeJeu(o.maintenant);
  const veille = await texteDuJour(c, ajouterJours(jour, -1));
  const duJour = await texteDuJour(c, jour);
  for (const [i, m] of membres.entries()) {
    const rang = (i + 1) as 1 | 2 | 3 | 4;
    for (const t of entree) await ecrireReponse(c, o.cle, m.joueur, t, 'entree', reponseInventee(graine, rang, t));
    if (veille !== null) await ecrireReponse(c, o.cle, m.joueur, veille, 'jour', reponseInventee(graine, rang, veille));
    if (duJour !== null && texteOuvert(jour, o.maintenant)) {
      await ecrireReponse(c, o.cle, m.joueur, duJour, 'jour', reponseInventee(graine, rang, duJour));
    }
  }
  return empreinte;
}

// --- Ce que les autres modules demandent -------------------------------------------------------------------------------

/** Vrai si ce cercle, un des siens (le joueur est déclaré dans la transaction), est un cercle de démonstration. La base
 *  ne lui montre que la marque de ses propres cercles (migration 0009). */
export async function estUnCercleDeDemonstration(c: pg.ClientBase, cercle: string): Promise<boolean> {
  return (await c.query('SELECT 1 FROM demonstration_cercle WHERE cercle_id = $1', [cercle])).rowCount === 1;
}

// --- Le départ des relecteurs -----------------------------------------------------------------------------------------

/** Efface, comme « Tout effacer », les vraies personnes des cercles de démonstration nés avant `neesAvant` (tous si
 *  null) : leurs membres qui ne sont pas inventés, les joueurs provisoires liés à leurs liens, et les relecteurs marqués
 *  à la naissance de leur premier cercle (`demonstration_relecteur`, migration 0022), même partis de ce cercle depuis :
 *  « Quitter » range le cercle et ses membres inventés, et seule la marque dit encore que ce compte est celui d'un
 *  relecteur. Dans une transaction du module du ménage, l'instant déclaré. Rend le nombre de joueurs effacés ; leurs
 *  cercles et leurs membres inventés partent avec eux (la base, `demonstration_ranger`), et leur marque aussi (clé
 *  étrangère). Sert au module du matin (30 jours) et à l'outil du porteur (outils/lien-relecture.ts, à la fin d'une
 *  relecture). */
export async function effacerLesRelecteurs(c: pg.ClientBase, o: { readonly neesAvant: Date | null; readonly maintenant: Date }): Promise<number> {
  const joueurs = (await c.query<{ joueur: string }>(
    `SELECT DISTINCT x.joueur FROM (
       SELECT m.joueur_id AS joueur FROM membre m JOIN demonstration_cercle k ON k.cercle_id = m.cercle_id
        WHERE ($1::timestamptz IS NULL OR k.nait_le <= $1) AND NOT EXISTS (SELECT 1 FROM demonstration_joueur i WHERE i.joueur_id = m.joueur_id)
       UNION
       SELECT v.invite_joueur_id FROM invitation v JOIN demonstration_cercle k ON k.cercle_id = v.cercle_id
        WHERE ($1::timestamptz IS NULL OR k.nait_le <= $1) AND v.invite_joueur_id IS NOT NULL
       UNION
       SELECT r.joueur_id FROM demonstration_relecteur r WHERE ($1::timestamptz IS NULL OR r.nait_le <= $1)) x`,
    [o.neesAvant])).rows.map((l) => l.joueur);
  return (await effacerJoueurs(c, joueurs, partiesParis(o.maintenant).dateISO)).effaces.length;
}

// --- Le matin ----------------------------------------------------------------------------------------------------------

export type BilanDuMatin = { readonly reponses: number; readonly relecteursEffaces: number };

/**
 * Le module du matin, une fois par jour dans le créneau du ménage (planificateur.ts) ; relancé, il ne fait rien de plus :
 * 1. il efface, comme « Tout effacer », les vraies personnes des cercles de démonstration nés il y a 30 jours ou plus
 *    (P-19 a) ; leurs cercles et leurs membres inventés partent avec elles (la base) ;
 * 2. il fait répondre les membres inventés de chaque cercle de démonstration au texte du jour, s'il est ouvert.
 * `pools.menage` pour le premier, `pools.jeu` pour le second ; `cle` : CLE_REPONSES.
 */
export async function matinDeLaDemonstration(d: {
  readonly pools: { readonly jeu: pg.Pool; readonly menage: pg.Pool }; readonly cle: Buffer; readonly maintenant: Date;
}): Promise<BilanDuMatin> {
  const relecteursEffaces = await enTransaction(d.pools.menage, { instant: d.maintenant }, (c) =>
    effacerLesRelecteurs(c, { neesAvant: new Date(d.maintenant.getTime() - DUREE_DU_RELECTEUR_MS), maintenant: d.maintenant }));

  const reponses = await enTransaction(d.pools.jeu, { instant: d.maintenant }, async (c) => {
    const jour = jourDeJeu(d.maintenant);
    const t = await texteDuJour(c, jour);
    if (t === null || !texteOuvert(jour, d.maintenant)) return 0;
    const a = (await c.query<{ o_joueur: string; o_cercle: string; o_rang: number }>(
      'SELECT o_joueur, o_cercle, o_rang FROM demonstration_a_repondre($1)', [t.id])).rows;
    let n = 0;
    for (const l of a) {
      const rang = l.o_rang as 1 | 2 | 3 | 4;
      if (await ecrireReponse(c, d.cle, l.o_joueur, t, 'jour', reponseInventee(graineDuCercle(l.o_cercle), rang, t))) n += 1;
    }
    return n;
  });
  return { reponses, relecteursEffaces };
}

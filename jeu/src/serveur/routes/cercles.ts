// Les cercles, l'invitation, l'annonce d'arrivée et le miroir (CONTRAT.md, 2.6 et 2.7). Travail 2-4 : seul auteur de
// ce fichier pendant l'étape 2. Le cercle vu (les barres, les tempéraments, les titres passés) : lot 4 du jeu entier
// (docs/etape-6/plan-jeu-entier-avant-sortie.md, partie A).
//
// Routes servies : `GET /api/cercles`, `POST /api/cercle`, `POST /api/cercle/voir`, `POST /api/cercle/titres`,
// `POST /api/inviter/voir`, `POST /api/inviter`, `GET /api/miroir`, `POST /api/miroir/parier`. (`POST /api/proche` est
// au module « proche », routes/proche.ts, qui lit ici le cercle vu ; `POST /api/cercle/quitter` n'est pas servi ici.)
//
// Parties fournies aux assemblages (routes.ts) :
// - `annonces`, pour `GET /api/etat` : les annonces d'arrivée faites à l'invitant (1.10), avec le score à l'écran ;
// - `journee`, pour `GET /api/aujourdhui` : « Il faut trois joueurs pour deviner. » et « Tu as rejoint {nom}. » ;
// - `vu`, pour `POST /api/vu` : `arrivee`, `cercle_lance`, `annonces` (ce dernier efface aussi les scores du défi, et
//   avec eux le miroir : migration 0006) ;
// - `arrivee`, l'accroche du travail 2-3 (le compte d'un invité, Rejoindre) : `noter`, dans la transaction de l'entrée,
//   juste après la place de l'invité ; puis `envoyer`, après cette transaction. 2-3 la reçoit par routes.ts.
//
// Les règles tenues ici, et leurs sources :
// - l'annonce part à l'entrée d'un invité après laquelle le cercle a encore moins de trois membres : le deuxième, la
//   première fois, et de nouveau si le deuxième est parti entre-temps (D-006, point 4, lu avec `produit.md` §5 : « Dès
//   trois membres, il ne reste que le message de 18h », et les maquettes 1.10 et 1.15 ; correction de Game design,
//   etape2-lectures-gd.md, 2-4 lecture 1). Le troisième lance le cercle, sans message ni annonce. Elle va à son
//   invitant ; à l'écran avec le score (D-011), ou, à 0 ou 1 réponse trouvée, la phrase des surprises (E10, D-030 ;
//   même lecture, 2-4 lecture 7) ; en message sans le score (`MESSAGES_ARRIVEE`, D-061), si l'invitant reçoit les
//   messages, ne les a pas coupés, et n'a pas une nouvelle carte d'accord en attente (lot 7, Juridique ; plus bas,
//   `envoyer`). Une entrée non annoncée efface aussitôt le score du défi : il ne sert plus ;
// - le créateur devine son premier invité quand ils sont deux (D-006, D-011), dans chaque cercle qu'il crée
//   (CONTRAT.md, 2.7, proposé) ; jugé sur le côté (D-011) ; bilan « 2 sur 3 », ou les surprises à 0 ou 1 (E10) ; non
//   conservé (D-006) : le miroir part avec le score ;
// - trois cercles au plus (règle 3), dix membres au plus (règle 1), le cercle lancé à trois (D-006) ; les membres par
//   ordre d'arrivée (E10) ; deux pseudos ni deux ronds semblables dans un cercle (E7) ;
// - aucun lien sans la phrase d'accord de l'invitant (P-35), un lien de 7 jours (règle 2), son jeton jamais gardé
//   (P-29 : l'empreinte seulement) et jamais dans une adresse lue par un serveur (P-08 : après « # ») ;
// - le cloisonnement (P-25) : un cercle qui n'est pas le sien répond comme un cercle qui n'existe pas (`introuvable`) ;
//   rien d'un autre cercle n'entre dans une réponse (testé, tests/socle/cercles.test.ts).
//
// Le cercle vu (lot 4), et ses sources :
// - les huit barres « Où chacun se place » (4.2) : le moteur (`vueDuCercle`) sur le portrait que voit le cercle, celui de
//   chaque membre, le joueur compris, d'après son entrée et ses seules réponses déjà révélées (règle 19, lecture A ;
//   P-27 a ; `portraitsVus`, ../portrait-du-joueur.ts, la même lecture que l'écran d'un proche et que R3 dans Deviner).
//   Dans Moi et sur l'écran d'un proche, on voit son propre portrait entier ; ici, ce que voit le cercle ;
// - sous chaque visage, après les titres et les badges, les tempéraments de la table (règle 13 ; leur seul lecteur,
//   `temperamentsDuCercle`, src/serveur/temperaments.ts) : L'Original et Le Pont de ce cercle, Le Mesuré et Le Tranché
//   de la personne, jamais un tempérament d'un autre cercle, ni un tempérament daté d'un dimanche dont le 18h n'est pas
//   passé ;
// - les titres passés (5.5) : ceux des semaines closes, c'est-à-dire jusqu'au dernier dimanche dont le 18h est passé,
//   semaine par semaine, chaque titre et badge avec ses titulaires présents et « aucun », « un » ou « plusieurs »
//   anciens membres, jamais leur nombre (le moteur, `titresPasses` ; D-045 point 2, règle 4), sans total (R7). Le Pas de
//   Côté d'un partant est déjà effacé (D-066).
// Vu annoncé (D-115 point 22) : ce que la révélation annonce (les titres de la semaine, la surprise de la semaine, Le
// Sans-Faute, Le Pas de Côté) ne se montre sous les visages, ici et sur l'écran d'un proche, qu'une fois que ce joueur
// l'a vu annoncé, ou au plus tard au 18h suivant. Dans les titres passés, chaque ligne suit sa propre borne (D-140
// point 7) : celle d'un jour d'avant le jour révélé y entre à 18h, quand elle quitte les visages ; celle du jour révélé
// (le dimanche), une fois vue annoncée, et sa semaine aussi, ou au 18h suivant. La marque est l'étape vue la plus
// avancée de sa révélation (D-116 point 4 a ; `ceQueLeJoueurAVu`, routes/revelation.ts), lue une fois par demande au
// plus, et seulement s'il reste une ligne du jour révélé à juger (`vuALaDemande`). Les tempéraments, qui ne sont pas
// annoncés, ne passent pas par elle.
// La pause et le sommeil (règle 5 ; lot 2, `membresActifs`, eveil.ts) : le bandeau « Il faut trois joueurs pour
// deviner. », dans Le Cercle comme dans Aujourd'hui, compte les membres hors pause ; tout le reste compte les membres.
// Un membre en pause garde sa place sur les barres et sous son visage, sans marque : rien n'est annoncé au cercle.
//
// Le numéro d'un cercle (`IdCercle`) est l'identifiant tiré au hasard à sa création (`cercle.id`), comme celui d'un
// membre (`membre.id`, migration 0001). `contrat.ts` dit « jamais l'identifiant du cercle en base » : la base n'a pas
// d'autre numéro. Lecture à trancher par le gardien du contrat (2-0) ; `maPlace` est le seul endroit qui le lit.

import { randomUUID } from 'node:crypto';
import type pg from 'pg';
import {
  MESSAGES_ARRIVEE, type AnnonceArrivee, type Aujourdhui, type Badge, type BarreTension, type BilanDefi, type Cercle,
  type CercleCourt, type Distinction, type EcranInviter, type MembreDuCercle, type MessageApns, type MesCercles, type Miroir,
  type MiroirRevele, type Position, type ReponseAffichee, type Titre, type TitresPasses, type Visage,
} from '../../contrat.ts';
import { REGLES } from '../../regles/constantes.ts';
import { pseudoComparaison, squelette } from '../../regles/cercle.ts';
import { bilanDefi, devinetteEntreeJuste } from '../../regles/entree.ts';
import { jourDeJeu as jourDuMoteur } from '../../regles/heure.ts';
import { vueDuCercle } from '../../regles/portrait.ts';
import { ORDRE_TENSIONS } from '../../regles/tensions.ts';
import { titresPasses, type TitrePasse } from '../../regles/titres.ts';
import type { Niveau, Portrait } from '../../regles/types.ts';
import type { EnvoyeurApns } from '../apns.ts';
import { dechiffrerReponse, empreinte, jetonAuHasard } from '../crypto.ts';
import { milliemes } from '../curseurs.ts';
import { estUnCercleDeDemonstration } from '../demonstration.ts';
import { membresActifs } from '../eveil.ts';
import { ajouterJours, dateDeJour, dimancheDeLaSemaine, jourDeDateISO, jourDeJeu, partiesParis } from '../horloge.ts';
import { typeErreur } from '../journal.ts';
import { messageWeb } from '../message-web.ts';
import { portraitsVus } from '../portrait-du-joueur.ts';
import { semaineDu, typographier } from '../phrases.ts';
import { champsExacts, rien } from '../routeur.ts';
import { temperamentsDuCercle } from '../temperaments.ts';
import { lireTexte, raisonsAffichees, textesDEntree, texteNomme } from '../textes.ts';
import { aLHeure, avecSession, commeLeJoueur, type ContexteAvecSession } from '../transaction.ts';
import type { DependancesRoutes } from './commun.ts';
import { compterLaReponseDejaDonnee } from './repondre.ts';
import { vuALaDemande, type Annonce, type CeQueLeJoueurAVu, type VuALaDemande } from './revelation.ts';
import type { TableDuModule } from './index.ts';
import type { GestesVu } from './vu.ts';

export type PartieJournee = (c: pg.PoolClient, ctx: ContexteAvecSession) => Promise<Pick<Aujourdhui, 'bandeau' | 'arrivee'>>;

// --- Les règles du cercle, sans base ---------------------------------------------------------------------------------

/** La phrase d'accord de l'invitant (P-35 ; onboarding.md, « Parcours de Thomas » ; maquette 1.14), servie avec sa
 *  version : c'est elle que `POST /api/inviter` enregistre avec le lien. Une nouvelle phrase prend une nouvelle
 *  version ; l'ancienne reçoit alors `accord_perime`. */
export const ACCORD_INVITANT = Object.freeze({
  version: 1,
  phrase: 'Tu envoies tes 3 réponses à la personne que tu invites. Ce lien est pour elle seule.',
});

/** Règle 2 : un lien d'invitation vaut 7 jours (`REGLES.lienInvitationMs`). */
export const DUREE_LIEN_MS = REGLES.lienInvitationMs;

/** Le nom d'un cercle tel qu'on le garde : NFC, espaces ramenés à un seul, sans espace au bord ; null s'il ne convient
 *  pas. Mêmes limites que la base (migration 0001) : 1 à 40 caractères, ni « @ », « / », « : », « < », « > », ni
 *  caractère de contrôle ou invisible, ni adresse IP. */
export function normaliserNom(brut: string): string | null {
  const nom = brut.normalize('NFC').replace(/\s+/gu, ' ').trim();
  const longueur = [...nom].length;
  if (longueur < 1 || longueur > 40) return null;
  if (/[@/:<>]/.test(nom) || /[\p{Cc}\p{Cf}\p{Co}\p{Cs}]/u.test(nom) || /[0-9]+([.][0-9]+){3}/.test(nom)) return null;
  return nom;
}

/** Les ronds possibles d'un membre, dans l'ordre où on les essaie (E7 ; maquettes 1.15, 4.2) : l'initiale de son
 *  pseudo, puis deux lettres (« Ma » à côté de « M »), puis toute autre. Les lettres sont celles du squelette du pseudo
 *  (sans accents, les lettres qui imitent les nôtres ramenées aux nôtres : regles/cercle.ts), pour que la base les
 *  accepte toujours ; une majuscule, puis une minuscule. */
export function candidatsRond(pseudo: string): string[] {
  const lettres = [...squelette(pseudo)].filter((x) => x >= 'a' && x <= 'z');
  const alphabet = [...'abcdefghijklmnopqrstuvwxyz'];
  const p = lettres[0] ?? 'x';
  const tous = [p, ...lettres.slice(1).map((l) => p + l), ...alphabet.map((l) => p + l), ...alphabet,
    ...alphabet.flatMap((a) => alphabet.map((b) => a + b))];
  return [...new Set(tous)].map((r) => r.charAt(0).toUpperCase() + r.slice(1));
}

/** Le premier rond libre parmi ceux qu'on connaît (deux ronds qui ne diffèrent que par la casse comptent pour un).
 *  Exemple : `rondLibre('Élodie', ['E'])` vaut « El ». */
export function rondLibre(pseudo: string, pris: readonly string[]): string {
  const deja = new Set(pris.map((r) => r.toLowerCase()));
  return candidatsRond(pseudo).find((r) => !deja.has(r.toLowerCase())) ?? 'X';
}

/** Entrer dans un cercle : la place du joueur, avec le premier rond libre (E7), dans la transaction de l'entrée, au nom
 *  du joueur. Avant d'entrer, un invité ne voit pas les membres du cercle (P-25 : par le lien, seulement l'invitant) :
 *  on essaie donc les ronds dans l'ordre, et la base refuse celui qui est pris (EL004, migration 0002), sans rien dire
 *  de plus. Les autres refus de la base passent tels quels : cercle complet (EL001), trois cercles (EL002), pseudo pris
 *  dans ce cercle (EL003). Sert à la création d'un cercle ici, et à l'entrée d'un invité (2-3). */
export async function insererPlace(c: pg.ClientBase, p: { cercle: string; joueur: string; pseudo: string; createur: boolean }): Promise<{ membre: string; rond: string }> {
  for (const rond of candidatsRond(p.pseudo)) {
    const membre = randomUUID();
    await c.query('SAVEPOINT place_dans_le_cercle');
    try {
      await c.query(
        'INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES ($1, $2, $3, $4, $5, instant_du_jeu())',
        [membre, p.cercle, p.joueur, rond, p.createur]);
      await c.query('RELEASE SAVEPOINT place_dans_le_cercle');
      return { membre, rond };
    } catch (e) {
      await c.query('ROLLBACK TO SAVEPOINT place_dans_le_cercle');
      if (typeErreur(e) !== 'EL004') throw e;
    }
  }
  throw new Error('aucun rond libre');
}

/** Les phrases de l'annonce à l'écran (maquette 1.10, D-011, D-014 ; E10, D-030). Sans genre (D-011). */
const ANNONCE = Object.freeze({
  score: '{pseudo} a trouvé {n} de tes 3 réponses.',
  surprises: 'Tu as réussi à surprendre {pseudo} {fois}.',
  fois: Object.freeze({ 2: 'deux fois', 3: 'trois fois' } as Record<number, string>),
  aDeviner: ' À ton tour de deviner {pseudo}.',
});

/** L'annonce à l'écran : à 2 ou 3 réponses trouvées, « Marie a trouvé 2 de tes 3 réponses. » (D-011, maquette 1.10) ;
 *  à 1, « Tu as réussi à surprendre Marie deux fois. », à 0, « … trois fois. » (la phrase des surprises remplace le
 *  score, comme au bilan d'entrée et à celui du miroir : E10, D-030 ; lecture de Game design, etape2-lectures-gd.md,
 *  2-4 lecture 7) ; puis « À ton tour de deviner Marie. » si le miroir est dû. La forme est celle du moteur (`bilanDefi`,
 *  rejoué comme pour le miroir). Typographiée par le serveur, sans jamais toucher au pseudo. */
export function texteAnnonce(pseudo: string, trouves: number, aDeviner: boolean): string {
  const b = bilanDefi([1, 2, 3].map((i): Niveau => (i <= trouves ? 3 : 1)), [3, 3, 3]);
  const premiere = b.surprises === null
    ? ANNONCE.score.replace('{n}', String(b.justes))
    : ANNONCE.surprises.replace('{fois}', ANNONCE.fois[b.surprises] as string);
  const gabarit = premiere + (aDeviner ? ANNONCE.aDeviner : '');
  return gabarit.split('{pseudo}').map(typographier).join(pseudo);
}

/** Le message d'arrivée envoyé à l'invitant : un des deux textes de `MESSAGES_ARRIVEE`, sans le score (D-061). */
export function messageArrivee(pseudo: string, aDeviner: boolean): string {
  return (MESSAGES_ARRIVEE[aDeviner ? 0 : 1] as string).split('{pseudo}').join(pseudo);
}

/** Les titres et badges sous un visage, dans l'ordre de E10 et R9 : titres de la semaine, puis badges. Les tempéraments
 *  les suivent, dans l'ordre que rend leur lecteur (`temperamentsDuCercle`, règle 13). C'est aussi l'ordre des lignes
 *  des titres passés. */
const ORDRE_DISTINCTIONS: readonly (Titre | Badge)[] = ['devin', 'mystere', 'fidele', 'sans_faute', 'pas_de_cote'];

/** Les jours de jeu dont les titres et badges sont « de la semaine » à cet instant : depuis le dernier dimanche dont le
 *  18h est passé, jusqu'au jour de jeu en cours, exclu (« jusqu'aux titres suivants », règles 12 et 14). Un titre ou un
 *  badge est rangé sous le jour de jeu à la fin duquel il s'annonce (18h) : un titre du dimanche sous ce dimanche, un
 *  Pas de Côté sous le jour de sa révélation (à tenir par 2-7). Rien d'annoncé plus tard n'y entre (P-26). */
export function fenetreDesTitres(maintenant: Date): { depuis: string; avant: string } {
  const jour = jourDeJeu(maintenant);
  return { depuis: ajouterJours(dimancheDeLaSemaine(jour), -7), avant: jour };
}

// --- Les lectures communes -------------------------------------------------------------------------------------------

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** Un numéro de cercle tel que l'application le renvoie (vu.ts : la même forme). */
const NUMERO = /^[A-Za-z0-9_-]{1,64}$/;
const ID_TEXTE = /^T[0-9]{2,4}$/;

/** Ma place dans un cercle désigné par son numéro : null s'il n'est pas un des miens (il répond alors comme un cercle
 *  qui n'existe pas). */
export type Place = { readonly membre: string; readonly cercle: CercleCourt; readonly createur: boolean };

export async function maPlace(c: pg.ClientBase, joueur: string, cercle: string): Promise<Place | null> {
  if (!UUID.test(cercle)) return null;
  const l = (await c.query<{ membre: string; nom: string | null; createur: boolean }>(
    `SELECT m.id AS membre, c.intitule AS nom, m.createur FROM membre m JOIN cercle c ON c.id = m.cercle_id
      WHERE m.cercle_id = $1 AND m.joueur_id = $2`, [cercle, joueur])).rows[0];
  return l ? { membre: l.membre, cercle: { id: cercle, nom: l.nom ?? '' }, createur: l.createur } : null;
}

/** Mes cercles, dans l'ordre d'entrée (règle 3). */
async function mesPlaces(c: pg.ClientBase, joueur: string): Promise<(Place & { arrive: Date; membres: number })[]> {
  const r = await c.query<{ membre: string; cercle: string; nom: string | null; createur: boolean; arrive: Date; membres: number }>(
    `SELECT m.id AS membre, m.cercle_id AS cercle, c.intitule AS nom, m.createur, m.arrive_le AS arrive,
            (SELECT count(*) FROM membre x WHERE x.cercle_id = m.cercle_id)::int AS membres
       FROM membre m JOIN cercle c ON c.id = m.cercle_id WHERE m.joueur_id = $1 ORDER BY m.arrive_le, m.id`, [joueur]);
  return r.rows.map((l) => ({ membre: l.membre, cercle: { id: l.cercle, nom: l.nom ?? '' }, createur: l.createur, arrive: l.arrive, membres: l.membres }));
}

/** Les trois textes d'entrée d'un nouveau cercle (règle 15) : pendant le test, le trio commun du lot (D-065, point 2 ;
 *  FORMAT.md, partie 3), dans l'ordre du défi (`textesDEntree`, 2-1), le même pour tous les cercles et pour le défi
 *  du créateur. Ce sont donc ceux auxquels le créateur a répondu (CONTRAT.md, 2.6). */
export async function trioDEntree(c: pg.ClientBase): Promise<[string, string, string]> {
  const ids = (await textesDEntree(c)).map((t) => t.id);
  if (ids.length !== 3) throw new Error('trio d’entrée introuvable dans le lot');
  return ids as [string, string, string];
}

export const visageDe = (l: { membre: string; pseudo: string | null; rond: string }): Visage => ({ id: l.membre, pseudo: l.pseudo ?? '', rond: l.rond });

// --- Le cercle vu (lot 4) : ses membres, leurs portraits vus, ce qui s'écrit sous leurs visages, les titres passés ----
// Lu aussi par l'écran d'un proche (routes/proche.ts), qui montre les mêmes choses du même proche.

/** Un membre actuel d'un cercle, lu au nom du joueur. `joueur` ne sert qu'au serveur, pour lire ses réponses : il ne
 *  part jamais au téléphone (un visage ne porte que le numéro de membre, le pseudo et le rond, P-27). */
export type MembreLu = {
  readonly membre: string;
  readonly joueur: string;
  readonly pseudo: string | null;
  readonly rond: string;
  readonly moi: boolean;
  readonly arrive: Date;
};

/** Les membres actuels d'un cercle, par ordre d'arrivée (E10) ; aucun si le joueur déclaré n'en est pas membre. La base
 *  laisse un invité lié, pas encore entré, lire la place de celui qui l'invite : sans cette garde, il recevrait une
 *  entrée pour lui (revue du lot 1, constat 5). Tout le cercle vu part de cette liste : les barres, ce qui s'écrit sous
 *  les visages, les titres passés, l'écran d'un proche. Les routes vérifient déjà la place (`maPlace`) : c'est une
 *  seconde garde. */
export async function membresDuCercle(c: pg.ClientBase, cercle: string, joueur: string): Promise<MembreLu[]> {
  const membres = (await c.query<MembreLu>(
    `SELECT m.id AS membre, m.joueur_id AS joueur, j.pseudo, m.rond, (m.joueur_id = $2) AS moi, m.arrive_le AS arrive
       FROM membre m JOIN joueur j ON j.id = m.joueur_id WHERE m.cercle_id = $1 ORDER BY m.arrive_le, m.id`,
    [cercle, joueur])).rows;
  return membres.some((m) => m.moi) ? membres : [];
}

/** Les huit barres « Où chacun se place » (4.2 ; règle 19), dans l'ordre des tensions (règle 16) : sur chacune, les
 *  membres dont le curseur vu est net, à son centre en millièmes ; les autres dans « Encore flou », dans l'ordre
 *  d'arrivée (le moteur, `vueDuCercle`). */
export function barresDuCercle(membres: readonly MembreLu[], vus: ReadonlyMap<string, Portrait>): BarreTension[] {
  const parMembre = new Map<string, Portrait>();
  for (const m of membres) {
    const p = vus.get(m.joueur);
    if (p !== undefined) parMembre.set(m.membre, p);
  }
  const vue = vueDuCercle(membres.map((m) => ({ id: m.membre, jourArrivee: jourDuMoteur(m.arrive.getTime()) })), parMembre);
  return ORDRE_TENSIONS.map((tension): BarreTension => ({
    tension,
    nets: vue[tension].nets.map((n) => ({ membre: n.membre, centre: milliemes(n.c) })),
    flous: vue[tension].flous,
  }));
}

/** Ce que le joueur a vu de ce que la révélation annonce, lu une fois par demande (routes/revelation.ts). */
export type LireLeVu = (c: pg.ClientBase, joueur: string, maintenant: Date) => Promise<CeQueLeJoueurAVu>;

/** Ce qui s'écrit sous chaque visage (E10, R9), par membre, et la surprise de la semaine :
 *  - les titres et badges de la semaine (`fenetreDesTitres`), et la surprise de la semaine, chacun une fois que le
 *    joueur l'a vu annoncé, ou au plus tard au 18h suivant (`vu`, D-115 point 22 ; voir l'en-tête) ;
 *  - puis les tempéraments, par leur seul lecteur (`temperamentsDuCercle`, src/serveur/temperaments.ts ; règle 13) :
 *    L'Original et Le Pont de ce cercle seulement (la base laisse aussi lire ceux de mes autres cercles), Le Mesuré et
 *    Le Tranché de la personne, montrés dans chacun de ses cercles. Ils se lisent dans la table que tient le calcul du
 *    dimanche, fait sur les seules réponses déjà révélées (CONTRAT.md, 1.4 et partie 8). Comme un titre, un tempérament
 *    n'y entre que si le 18h du jour dont il date (`depuis`, son dimanche) est passé : rien d'annoncé plus tard (P-26). */
export async function sousLesVisages(c: pg.ClientBase, cercle: string, membres: readonly MembreLu[], maintenant: Date,
  vu: VuALaDemande): Promise<{ readonly distinctions: ReadonlyMap<string, readonly Distinction[]>; readonly surprise: string | null }> {
  // Aucun membre (le joueur déclaré n'en est pas, `membresDuCercle`) : rien du cercle.
  if (membres.length === 0) return { distinctions: new Map(), surprise: null };
  const f = fenetreDesTitres(maintenant);
  const lues = (await c.query<{ sorte: Exclude<Annonce, 'titres'>; jour: string; membre: string | null; texte: string | null }>(
    `SELECT t.sorte, t.jour::text AS jour, t.membre_id AS membre, t.texte_id AS texte FROM titre t
      WHERE t.cercle_id = $1 AND t.jour >= $2::date AND t.jour < $3::date AND fin_du_jour_de_jeu(t.jour) <= instant_du_jeu()`,
    [cercle, f.depuis, f.avant])).rows;
  const lu = await vu(lues.map((t) => t.jour));
  const titres = lues.filter((t) => lu.annonce(cercle, t.jour, t.sorte));
  const temperaments = await temperamentsDuCercle(c, cercle, membres);
  const distinctions = new Map<string, readonly Distinction[]>();
  for (const m of membres) {
    const siens = new Set(titres.filter((t) => t.membre === m.membre).map((t) => t.sorte));
    distinctions.set(m.membre, [...ORDRE_DISTINCTIONS.filter((x) => siens.has(x)), ...(temperaments.get(m.membre) ?? [])]);
  }
  return { distinctions, surprise: titres.find((t) => t.sorte === 'surprise' && t.texte !== null)?.texte ?? null };
}

/** Les titres passés d'un cercle (5.5 ; CONTRAT.md, 2.6), semaine par semaine, de la plus récente à la plus ancienne :
 *  - ceux des semaines closes seulement, jusqu'au dernier dimanche dont le 18h est passé (« Titres des semaines
 *    passées »). La semaine en cours n'en est pas une, même si un Pas de Côté y est déjà annoncé : il est sous le
 *    visage, et entre ici avec sa semaine. Un badge est rangé dans la semaine du jour où il s'annonce. Chaque ligne suit
 *    sa propre borne (D-140 point 7, qui modifie la lettre de D-115 point 22) : une ligne d'un jour d'avant le jour
 *    révélé entre à 18h, quand elle quitte les visages, et un badge déjà vu ne quitte donc jamais Le Cercle ; une ligne
 *    du jour révélé (le dimanche : ses titres, ses badges) entre une fois vue annoncée (`vu.annonce`), et sa semaine
 *    aussi (`vu.semaine`), ou au plus tard au 18h suivant. Ce dernier point est un petit écart, voulu : Le Pas de Côté
 *    gagné ce dimanche peut paraître sous le visage quelques minutes avant d'entrer ici, le temps du dernier titre du
 *    cercle ;
 *  - dans chaque semaine, les titres puis les badges, dans l'ordre de E10 ; pour chacun, ses titulaires présents dans
 *    l'ordre d'arrivée, et s'il revenait aussi à « aucun », « un » ou « plusieurs » anciens membres, jamais leur nombre,
 *    qui aiderait à deviner qui (le moteur, `titresPasses` : la base vide la place d'un membre parti, son titre va à
 *    « un ancien membre » ; deux anciens membres ne se distinguent pas, règle 4, D-045 point 2). Le Pas de Côté d'un
 *    partant est effacé par la base (D-066, point 1) ;
 *  - la surprise de la semaine n'est pas un titre : elle n'y est pas. Aucun total (R7). */
export async function titresPassesDuCercle(c: pg.ClientBase, cercle: string, membres: readonly MembreLu[], maintenant: Date,
  vu: VuALaDemande): Promise<TitresPasses['semaines']> {
  if (membres.length === 0) return [];
  const lues = (await c.query<{ sorte: TitrePasse['titre']; jour: string; membre: string | null }>(
    `SELECT t.sorte, t.jour::text AS jour, t.membre_id AS membre FROM titre t
      WHERE t.cercle_id = $1 AND t.sorte = ANY ($2::text[]) AND t.jour <= $3::date AND fin_du_jour_de_jeu(t.jour) <= instant_du_jeu()`,
    [cercle, ORDRE_DISTINCTIONS, fenetreDesTitres(maintenant).depuis])).rows;
  // La liste donne `l.jour` ; `semaine` n'est demandée que pour une ligne du jour révélé, qui est son propre dimanche
  // (une ligne d'avant sort par `l.jour < vue.jour`). Qui retirerait ce court-circuit devrait donner aussi
  // `dimancheDeLaSemaine(l.jour)` (revue des dernières corrections de l'intégration 3, partie 4, remarque 1).
  const vue = await vu(lues.map((l) => l.jour));
  const lignes = lues.filter((l) => l.jour < vue.jour || (vue.semaine(cercle, dimancheDeLaSemaine(l.jour)) && vue.annonce(cercle, l.jour, l.sorte)));
  // Une place vidée (null) n'est celle d'aucun membre actuel : le moteur la rend « un ancien membre ».
  const passes = titresPasses(
    lignes.map((l): TitrePasse => ({ dimanche: jourDeDateISO(dimancheDeLaSemaine(l.jour)), titre: l.sorte, titulaire: l.membre ?? '' })),
    new Set(membres.map((m) => m.membre)));
  const dimanches = [...new Set(passes.map((p) => p.dimanche))].sort((a, b) => b - a);
  return dimanches.map((dimanche) => {
    const deLaSemaine = passes.filter((p) => p.dimanche === dimanche);
    return {
      semaine: semaineDu(dateDeJour(dimanche)),
      lignes: ORDRE_DISTINCTIONS.flatMap((distinction) => {
        const ici = deLaSemaine.filter((p) => p.titre === distinction);
        if (ici.length === 0) return [];
        const anciens = ici.filter((p) => p.titulaire === 'ancien_membre').length;
        return [{
          distinction,
          titulaires: membres.filter((m) => ici.some((p) => p.titulaire === m.membre)).map(visageDe),
          anciensMembres: anciens === 0 ? 'aucun' : anciens === 1 ? 'un' : 'plusieurs',
        }];
      }),
    };
  });
}

// --- L'annonce d'arrivée, à l'entrée d'un invité (l'accroche de 2-3) ---------------------------------------------------

/** Ce que 2-3 donne à `noter` : le lien qui a fait entrer l'invité, et sa place toute neuve dans le cercle. */
export type ArriveeDansUnCercle = { readonly invitation: string; readonly membre: string };
/** Ce que `noter` rend quand un message est à envoyer, pour `envoyer` après la transaction. */
export type AnnonceAEnvoyer = { readonly invitant: string; readonly texte: string };

/** Le message d'arrivée tel qu'il part chez Apple : le même habit que celui de 18h (planificateur.ts). */
export function messageApnsArrivee(texte: string, envoi: string): MessageApns {
  return { aps: { alert: { title: 'Elenchos', body: texte }, sound: 'default', 'mutable-content': 1 }, envoi };
}

// --- Le module -----------------------------------------------------------------------------------------------------

/** `ceQueLeJoueurAVu` : celui de la révélation de l'assemblage (routes.ts). Obligatoire (revue de « vu annoncé »,
 *  remarque d) : un oubli dans routes.ts se voit au typage, au lieu d'une seconde révélation créée ici en silence. Les
 *  tests qui créent ce module seul lui en donnent une (tests/socle/aides-serveur.ts, `avecSaRevelation`). */
export function creerCercles(d: DependancesRoutes, o: { readonly ceQueLeJoueurAVu: LireLeVu }): {
  table: TableDuModule<'cercles'>;
  annonces(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<readonly AnnonceArrivee[]>;
  journee: PartieJournee;
  vu: GestesVu<'arrivee' | 'cercle_lance' | 'annonces'>;
  arrivee: {
    noter(c: pg.PoolClient, ctx: ContexteAvecSession, a: ArriveeDansUnCercle): Promise<AnnonceAEnvoyer | null>;
    envoyer(annonce: AnnonceAEnvoyer, maintenant: Date): Promise<void>;
  };
} {
  const lireCercle = (corps: Record<string, unknown> | null): { readonly cercle: string } | undefined =>
    champsExacts(corps, ['cercle']) && typeof corps.cercle === 'string' && NUMERO.test(corps.cercle) ? { cercle: corps.cercle } : undefined;

  const cleReponses = (): Buffer => {
    if (d.config.cleReponses === null) throw new Error('cercle vu : clé des réponses absente');
    return d.config.cleReponses;
  };

  const lireLeVu: LireLeVu = o.ceQueLeJoueurAVu;

  /** Le Cercle (4.2, 1.15, 5.9, 5.13). */
  async function cercleVu(c: pg.PoolClient, ctx: ContexteAvecSession, place: Place): Promise<Cercle> {
    const membres = await membresDuCercle(c, place.cercle.id, ctx.session.joueur);
    const vu = vuALaDemande(lireLeVu, c, ctx.session.joueur, ctx.maintenant);
    const sous = await sousLesVisages(c, place.cercle.id, membres, ctx.maintenant, vu);
    const surprise = sous.surprise === null ? null : await lireTexte(c, sous.surprise);
    const vus = await portraitsVus(c, cleReponses(), membres.map((m) => m.joueur), ctx.maintenant);
    const passes = await titresPassesDuCercle(c, place.cercle.id, membres, ctx.maintenant, vu);
    const vuLance = (await c.query<{ vu: boolean }>(
      `SELECT EXISTS (SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'cercle_lance' AND cercle_id = $2) AS vu`,
      [ctx.session.joueur, place.cercle.id])).rows[0]?.vu === true;
    const n = membres.length;
    const lance = n >= REGLES.membresMin;
    return {
      cercle: place.cercle,
      membres: membres.map((m): MembreDuCercle => ({ visage: visageDe(m), moi: m.moi, distinctions: sous.distinctions.get(m.membre) ?? [] })),
      surpriseSemaine: surprise === null ? null : texteNomme(surprise),
      barres: barresDuCercle(membres, vus),
      lance,
      complet: n >= REGLES.membresMax,
      // « Vous êtes trois : le cercle est lancé. » se dit une fois, et seulement quand c'est vrai mot pour mot : trois
      // membres. Arrivé à quatre avant de l'avoir lu, on ne le lit pas.
      bandeau: ((await membresActifs(c, [place.cercle.id], ctx.maintenant)).get(place.cercle.id) ?? 0) < REGLES.membresEveilles ? 'cercle_incomplet' : n === REGLES.membresMin && !vuLance ? 'cercle_lance' : null,
      titresPasses: passes.length > 0,
    };
  }

  /** Le défi en miroir en cours du créateur (le premier, dans l'ordre d'entrée dans ses cercles). Il vit avec le score
   *  du défi, au plus 7 jours après la liaison du lien : le ménage n'efface le score qu'à son premier passage après
   *  (4h), et la lecture borne d'elle-même (CONTRAT.md, 2.3 et 2.7 ; revue de code du lot 7, cinquième tour, constat 5). */
  async function miroirEnCours(c: pg.PoolClient, joueur: string, cercle: string | null) {
    return (await c.query<{
      invitation: string; cercle: string; nom: string | null; faits: number; trouves: number; e1: string; e2: string; e3: string;
      membre: string; rond: string; pseudo: string | null; invite: string;
    }>(
      `SELECT mi.invitation_id AS invitation, mi.cercle_id AS cercle, c.intitule AS nom, mi.faits, mi.trouves,
              c.entree_1 AS e1, c.entree_2 AS e2, c.entree_3 AS e3, inv.id AS membre, inv.rond, j.pseudo, inv.joueur_id AS invite
         FROM miroir mi
         JOIN membre moi ON moi.id = mi.devineur_membre_id
         JOIN cercle c ON c.id = mi.cercle_id
         JOIN invitation i ON i.id = mi.invitation_id
         JOIN membre inv ON inv.cercle_id = mi.cercle_id AND inv.joueur_id = i.invite_joueur_id
         JOIN joueur j ON j.id = inv.joueur_id
        WHERE moi.joueur_id = $1 AND i.score_entree IS NOT NULL AND i.lie_le > instant_du_jeu() - interval '7 days'
          AND ($2::uuid IS NULL OR mi.cercle_id = $2::uuid)
        ORDER BY moi.arrive_le, mi.invitation_id LIMIT 1`, [joueur, cercle])).rows[0];
  }

  const table: TableDuModule<'cercles'> = {
    'GET /api/cercles': {
      lire: rien,
      async traiter(ctx) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        if (ctx.session.etat !== 'compte') return { erreur: 'etape_incorrecte' };
        const places = await commeLeJoueur(d.pools.jeu, ctx, (c) => mesPlaces(c, ctx.session.joueur));
        const donnees: MesCercles = { cercles: places.map((p) => p.cercle), peutCreer: places.length < REGLES.cerclesMax };
        return { donnees };
      },
    },

    'POST /api/cercle': {
      lire(corps) {
        if (!champsExacts(corps, ['nom']) || typeof corps.nom !== 'string' || corps.nom.length > 400) return undefined;
        return { nom: corps.nom };
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        if (ctx.session.etat !== 'compte') return { erreur: 'etape_incorrecte' };
        const nom = normaliserNom(e.nom);
        if (nom === null) return { erreur: 'nom_invalide' };
        try {
          const r = await commeLeJoueur(d.pools.jeu, ctx, async (c): Promise<CercleCourt | 'trois_cercles'> => {
            const moi = (await c.query<{ pseudo: string | null }>('SELECT pseudo FROM joueur WHERE id = $1', [ctx.session.joueur])).rows[0];
            const places = await mesPlaces(c, ctx.session.joueur);
            // Un renvoi après une coupure (CONTRAT.md, 1.7) ne crée pas un second cercle : un cercle du même nom, créé par
            // lui, est rendu tel quel.
            const meme = places.find((p) => p.createur && pseudoComparaison(p.cercle.nom) === pseudoComparaison(nom));
            if (meme) return meme.cercle;
            if (places.length >= REGLES.cerclesMax) return 'trois_cercles';
            const [e1, e2, e3] = await trioDEntree(c);
            const id = randomUUID();
            await c.query('INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, $3, $4, $5)', [id, nom, e1, e2, e3]);
            const place = await insererPlace(c, { cercle: id, joueur: ctx.session.joueur, pseudo: moi?.pseudo ?? '', createur: true });
            // Sa réponse au texte encore ouvert compte aussi pour Le Fidèle de ce cercle (règle 12 ; routes/repondre.ts).
            await compterLaReponseDejaDonnee(c, place.membre, ctx.maintenant);
            return { id, nom };
          });
          return r === 'trois_cercles' ? { erreur: 'trois_cercles' } : { donnees: { cercle: r } };
        } catch (err) {
          // Deux créations en même temps : la base garde la règle des trois cercles (EL002, migration 0002).
          if (typeErreur(err) === 'EL002') return { erreur: 'trois_cercles' };
          throw err;
        }
      },
    },

    'POST /api/cercle/voir': {
      lire: lireCercle,
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        const r = await commeLeJoueur(d.pools.jeu, ctx, async (c) => {
          const place = await maPlace(c, ctx.session.joueur, e.cercle);
          return place === null ? null : cercleVu(c, ctx, place);
        });
        return r === null ? { erreur: 'introuvable' } : { donnees: r };
      },
    },

    'POST /api/cercle/titres': {
      lire: lireCercle,
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        const r = await commeLeJoueur(d.pools.jeu, ctx, async (c): Promise<TitresPasses | null> => {
          const place = await maPlace(c, ctx.session.joueur, e.cercle);
          if (place === null) return null;
          const membres = await membresDuCercle(c, place.cercle.id, ctx.session.joueur);
          const vu = vuALaDemande(lireLeVu, c, ctx.session.joueur, ctx.maintenant);
          return { cercle: place.cercle, semaines: await titresPassesDuCercle(c, place.cercle.id, membres, ctx.maintenant, vu) };
        });
        return r === null ? { erreur: 'introuvable' } : { donnees: r };
      },
    },

    'POST /api/inviter/voir': {
      lire: lireCercle,
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        const r = await commeLeJoueur(d.pools.jeu, ctx, async (c): Promise<EcranInviter | null> => {
          const place = await maPlace(c, ctx.session.joueur, e.cercle);
          if (place === null) return null;
          const l = (await c.query<{ membres: number; liens: number }>(
            `SELECT (SELECT count(*) FROM membre WHERE cercle_id = $1)::int AS membres,
                    (SELECT count(*) FROM invitation WHERE invitant_membre_id = $2 AND sorte = 'invite' AND lie_le IS NULL
                        AND expire_le > instant_du_jeu())::int AS liens`, [place.cercle.id, place.membre])).rows[0];
          const membres = l?.membres ?? 0;
          return {
            cercle: place.cercle,
            accord: { version: String(ACCORD_INVITANT.version), phrase: typographier(ACCORD_INVITANT.phrase) },
            liensEnvoyes: l?.liens ?? 0,
            lance: membres >= REGLES.membresMin,
            complet: membres >= REGLES.membresMax,
            // Aucune invitation ne part d'un cercle de démonstration (CONTRAT.md, 2.16 ; travail 2-10) : l'écran le dit.
            demonstration: await estUnCercleDeDemonstration(c, place.cercle.id),
          };
        });
        return r === null ? { erreur: 'introuvable' } : { donnees: r };
      },
    },

    'POST /api/inviter': {
      lire(corps) {
        if (!champsExacts(corps, ['cercle', 'accordVersion']) || typeof corps.cercle !== 'string' || !NUMERO.test(corps.cercle)
          || typeof corps.accordVersion !== 'string' || corps.accordVersion.length > 16) return undefined;
        return { cercle: corps.cercle, accordVersion: corps.accordVersion };
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        const secret = d.config.secretSession;
        if (secret === null) throw new Error('secret de session absent');
        const r = await commeLeJoueur(d.pools.jeu, ctx, async (c): Promise<string | 'introuvable' | 'accord_perime' | 'cercle_complet'> => {
          const place = await maPlace(c, ctx.session.joueur, e.cercle);
          if (place === null) return 'introuvable';
          // Un cercle de démonstration répond comme un cercle inconnu : aucune invitation n'en part (CONTRAT.md, 2.16 ;
          // P-19 a ; travail 2-10).
          if (await estUnCercleDeDemonstration(c, place.cercle.id)) return 'introuvable';
          if (e.accordVersion !== String(ACCORD_INVITANT.version)) return 'accord_perime';
          const n = (await c.query<{ n: number }>('SELECT count(*)::int AS n FROM membre WHERE cercle_id = $1', [place.cercle.id])).rows[0]?.n ?? 0;
          if (n >= REGLES.membresMax) return 'cercle_complet';
          // Le jeton ne vit que dans le lien (après « # ») ; la base n'en garde que l'empreinte (P-29), la même que
          // celle par laquelle `POST /api/lien` le retrouve (2-2).
          const jeton = jetonAuHasard();
          await c.query(
            `INSERT INTO invitation (id, sorte, empreinte_jeton, cercle_id, invitant_membre_id, accord_invitant_version,
               accord_invitant_le, expire_le) VALUES ($1, 'invite', $2, $3, $4, $5, instant_du_jeu(), $6)`,
            [randomUUID(), empreinte(secret, 'jeton-invitation', jeton), place.cercle.id, place.membre, ACCORD_INVITANT.version,
              new Date(ctx.maintenant.getTime() + DUREE_LIEN_MS)]);
          return jeton;
        });
        if (r === 'introuvable' || r === 'accord_perime' || r === 'cercle_complet') return { erreur: r };
        return { donnees: { lien: `${d.config.adressePublique}/invitation#lien=${r}` } };
      },
    },

    'GET /api/miroir': {
      lire: rien,
      async traiter(ctx) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        const r = await commeLeJoueur(d.pools.jeu, ctx, async (c): Promise<Miroir | null> => {
          const m = await miroirEnCours(c, ctx.session.joueur, null);
          if (!m) return null;
          const cercle: CercleCourt = { id: m.cercle, nom: m.nom ?? '' };
          const invite = visageDe(m);
          if (m.faits >= 3) {
            const b = bilanDuMiroir(m.trouves, invite);
            return { etat: 'bilan', cercle, ...b };
          }
          const texte = await lireTexte(c, [m.e1, m.e2, m.e3][m.faits] as string);
          if (texte === null) throw new Error('texte d’entrée introuvable');
          return { etat: 'texte', cercle, invite, rang: (m.faits + 1) as 1 | 2 | 3, texte: texteNomme(texte) };
        });
        return r === null ? { erreur: 'rien_a_deviner' } : { donnees: r };
      },
    },

    'POST /api/miroir/parier': {
      lire(corps) {
        if (!champsExacts(corps, ['cercle', 'texte', 'pari']) || typeof corps.cercle !== 'string' || !NUMERO.test(corps.cercle)
          || typeof corps.texte !== 'string' || !ID_TEXTE.test(corps.texte)
          || typeof corps.pari !== 'number' || !Number.isInteger(corps.pari) || corps.pari < 1 || corps.pari > 5) return undefined;
        return { cercle: corps.cercle, texte: corps.texte, pari: corps.pari as Position };
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        const cle = d.config.cleReponses;
        if (cle === null) throw new Error('clé des réponses absente');
        const r = await commeLeJoueur(d.pools.jeu, ctx, async (c): Promise<MiroirRevele | 'introuvable' | 'rien_a_deviner' | 'etape_incorrecte'> => {
          const place = await maPlace(c, ctx.session.joueur, e.cercle);
          if (place === null) return 'introuvable';
          const m = await miroirEnCours(c, ctx.session.joueur, place.cercle.id);
          if (!m) return 'rien_a_deviner';
          // Un seul pari par texte, dans l'ordre : un renvoi, ou un écran resté sur un texte déjà parié, relit le miroir.
          const attendu = [m.e1, m.e2, m.e3][m.faits];
          if (attendu === undefined || e.texte !== attendu) return 'etape_incorrecte';
          const l = (await c.query<{ chiffre: Buffer }>(
            "SELECT chiffre FROM reponse WHERE joueur_id = $1 AND texte_id = $2 AND moment = 'entree'", [m.invite, attendu])).rows[0];
          const reponse = l ? dechiffrerReponse(cle, m.invite, attendu, l.chiffre) : null;
          const texte = await lireTexte(c, attendu);
          if (reponse === null || texte === null) throw new Error('réponse d’entrée de l’invité illisible');
          const juste = devinetteEntreeJuste(e.pari, reponse.position);
          const maj = await c.query(
            'UPDATE miroir SET faits = faits + 1, trouves = trouves + $2 WHERE invitation_id = $1 AND faits = $3',
            [m.invitation, juste ? 1 : 0, m.faits]);
          if (maj.rowCount !== 1) return 'etape_incorrecte';
          let raison: ReponseAffichee['raison'] = 'aucune';
          if (reponse.raison !== 0) {
            const r = raisonsAffichees(texte)[reponse.raison - 1];
            if (r === undefined) throw new Error('raison introuvable dans le lot');
            raison = r;
          }
          return {
            rang: (m.faits + 1) as 1 | 2 | 3,
            pari: { position: e.pari, verdict: juste ? 'juste' : 'faux' },
            reponseInvite: { position: reponse.position, raison },
          };
        });
        if (r === 'introuvable' || r === 'rien_a_deviner' || r === 'etape_incorrecte') return { erreur: r };
        return { donnees: r };
      },
    },
  };

  /** Le bilan du créateur (1.11) : sa forme est celle du moteur (« 2 sur 3 », ou les surprises à 0 ou 1 ; D-006, E10).
   *  Les paris ne sont pas gardés, seulement combien étaient justes : on rejoue le moteur avec autant de devinettes
   *  justes (Neutre contre Neutre) et le reste fausses (Très défavorable contre Neutre). */
  function bilanDuMiroir(trouves: number, autre: Visage): BilanDefi {
    const b = bilanDefi([1, 2, 3].map((i): Niveau => (i <= trouves ? 3 : 1)), [3, 3, 3]);
    return {
      autre, forme: b.surprises === null ? 'score' : 'surprises',
      trouves: b.justes as 0 | 1 | 2 | 3, surprises: (b.sur - b.justes) as 0 | 1 | 2 | 3,
    };
  }

  /** Les annonces d'arrivée faites à ce joueur, cercle par cercle dans l'ordre d'entrée, puis par arrivée. Une annonce
   *  vit tant que le score du défi reste sur le lien, et au plus 7 jours après la liaison du lien (CONTRAT.md, 2.3, 2.4
   *  et 2.7) : le ménage n'efface le score qu'à son premier passage après (4h), et la lecture borne d'elle-même (revue
   *  de code du lot 7, cinquième tour, constat 5). Elle ne parle que d'une entrée après laquelle
   *  le cercle avait encore moins de trois membres, le deuxième (le serveur efface le score des autres à l'entrée :
   *  `noter`). Le filtre de la requête en est la garde : un seul membre arrivé avant l'invité encore là. */
  async function annonces(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<readonly AnnonceArrivee[]> {
    const r = await c.query<{ cercle: string; nom: string | null; score: number; membre: string; rond: string; pseudo: string | null; a_deviner: boolean }>(
      `SELECT i.cercle_id AS cercle, c.intitule AS nom, i.score_entree AS score, inv.id AS membre, inv.rond, j.pseudo,
              (mi.invitation_id IS NOT NULL) AS a_deviner
         FROM membre moi
         JOIN invitation i ON i.invitant_membre_id = moi.id AND i.sorte = 'invite' AND i.score_entree IS NOT NULL
         JOIN membre inv ON inv.cercle_id = i.cercle_id AND inv.joueur_id = i.invite_joueur_id
         JOIN joueur j ON j.id = inv.joueur_id
         JOIN cercle c ON c.id = i.cercle_id
         LEFT JOIN miroir mi ON mi.invitation_id = i.id
        WHERE moi.joueur_id = $1 AND i.lie_le > instant_du_jeu() - interval '7 days'
          AND (SELECT count(*) FROM membre x WHERE x.cercle_id = i.cercle_id AND x.arrive_le < inv.arrive_le) < $2
        ORDER BY moi.arrive_le, inv.arrive_le, inv.id`, [ctx.session.joueur, REGLES.membresMin - 1]);
    return r.rows.map((l) => ({
      cercle: { id: l.cercle, nom: l.nom ?? '' },
      visage: visageDe(l),
      texte: texteAnnonce(l.pseudo ?? '', l.score, l.a_deviner),
      aDeviner: l.a_deviner,
    }));
  }

  const journee: PartieJournee = async (c, ctx) => {
    const places = await mesPlaces(c, ctx.session.joueur);
    const vus = new Set((await c.query<{ cercle: string }>(
      "SELECT cercle_id AS cercle FROM vu WHERE joueur_id = $1 AND objet = 'arrivee' AND cercle_id IS NOT NULL",
      [ctx.session.joueur])).rows.map((l) => l.cercle));
    // « Tu as rejoint {nom}. », une fois (1.12) : le dernier cercle où il est entré par une invitation.
    const rejoint = [...places].reverse().find((p) => !p.createur && !vus.has(p.cercle.id));
    return {
      bandeau: [...(await membresActifs(c, places.map((p) => p.cercle.id), ctx.maintenant)).values()].some((n) => n >= REGLES.membresEveilles) ? null : 'cercle_incomplet',
      arrivee: rejoint ? { cercle: rejoint.cercle } : null,
    };
  };

  /** Un objet vu qui porte son cercle (`arrivee`, `cercle_lance`). */
  const vuDansLeCercle = (objet: 'arrivee' | 'cercle_lance') => async (c: pg.PoolClient, ctx: ContexteAvecSession, cercle: string | null) => {
    if (cercle === null) return 'introuvable' as const;
    const place = await maPlace(c, ctx.session.joueur, cercle);
    if (place === null) return 'introuvable' as const;
    await c.query('INSERT INTO vu (joueur_id, objet, cercle_id) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING',
      [ctx.session.joueur, objet, place.cercle.id]);
    return 'note' as const;
  };

  const vu: GestesVu<'arrivee' | 'cercle_lance' | 'annonces'> = {
    arrivee: vuDansLeCercle('arrivee'),
    cercle_lance: vuDansLeCercle('cercle_lance'),
    // Les annonces vues (`cercle: null`, toutes ; ou celles d'un de ses cercles) : leurs scores s'effacent (CONTRAT.md,
    // 2.4 et 2.7), et le miroir qu'ils portaient avec eux (déclencheur, migration 0006).
    async annonces(c, ctx, cercle) {
      let cercles: string[];
      if (cercle === null) cercles = (await mesPlaces(c, ctx.session.joueur)).map((p) => p.cercle.id);
      else {
        const place = await maPlace(c, ctx.session.joueur, cercle);
        if (place === null) return 'introuvable';
        cercles = [place.cercle.id];
      }
      for (const id of cercles) await c.query('SELECT oublier_scores($1)', [id]);
      return 'note';
    },
  };

  /** L'entrée d'un invité, dans la transaction de 2-3, au nom de l'invité, juste après l'insertion de sa place : décide
   *  si l'arrivée s'annonce (après elle, le cercle a encore moins de trois membres : le deuxième), prépare le miroir si
   *  le créateur doit le deviner (le premier invité, quand ils sont deux), et efface le score d'une arrivée qui ne
   *  s'annonce pas (le troisième, qui lance le cercle, et les suivants). Rend le message à envoyer après la
   *  transaction, ou null. */
  async function noter(c: pg.PoolClient, ctx: ContexteAvecSession, a: ArriveeDansUnCercle): Promise<AnnonceAEnvoyer | null> {
    const l = (await c.query<{ cercle: string; invitant: string; createur: boolean; invitant_joueur: string; score: number | null; avant: number; pseudo: string | null }>(
      `SELECT i.cercle_id AS cercle, i.invitant_membre_id AS invitant, im.createur, im.joueur_id AS invitant_joueur, i.score_entree AS score,
              (SELECT count(*) FROM membre x WHERE x.cercle_id = i.cercle_id AND x.id <> $2)::int AS avant,
              (SELECT pseudo FROM joueur WHERE id = $3) AS pseudo
         FROM invitation i JOIN membre im ON im.id = i.invitant_membre_id
         JOIN membre moi ON moi.id = $2 AND moi.cercle_id = i.cercle_id AND moi.joueur_id = $3
        WHERE i.id = $1 AND i.sorte = 'invite' AND i.invite_joueur_id = $3`, [a.invitation, a.membre, ctx.session.joueur])).rows[0];
    if (!l || l.score === null) return null;
    // `avant` compte les membres déjà là : après l'entrée, le cercle en compte un de plus.
    if (l.avant + 1 >= REGLES.membresMin) {
      await c.query('UPDATE invitation SET score_entree = NULL WHERE id = $1', [a.invitation]);
      return null;
    }
    const aDeviner = l.avant === 1 && l.createur;
    if (aDeviner) {
      await c.query('INSERT INTO miroir (invitation_id, cercle_id, devineur_membre_id) VALUES ($1, $2, $3)', [a.invitation, l.cercle, l.invitant]);
    }
    return { invitant: l.invitant_joueur, texte: messageArrivee(l.pseudo ?? '', aDeviner) };
  }

  /** Après la transaction de l'entrée : le message d'arrivée, vers chaque appareil de l'invitant abonné au message (deux
   *  comptes sur un même iPhone : un seul message), sauf s'il l'a coupé dans les Réglages, ou s'il a vu une nouvelle
   *  carte d'accord sans l'accepter (lot 7 ; Juridique, docs/etape-6/rapports/message-arrivee-carte-refusee-juridique.md ;
   *  la marque et son filtre : migration `…-departs.sql`, partie 5, `cloison_carte_refusee`, lus à l'heure de l'envoi).
   *  Dans ce cas, rien ne part, ni par Apple ni par le web, et rien n'est gardé pour plus tard : l'annonce, elle, reste
   *  dans `Etat.annonces`, avec son score, tant que le score est gardé (au plus 7 jours après la liaison du lien :
   *  CONTRAT.md, 2.3 et 2.4), et s'affiche s'il donne son accord dans ce délai. Sans envoyeur (pas de clé des messages,
   *  ou en local), rien ne part. Un abonnement qu'Apple déclare inactif est retiré, comme à 18h. Les envois ne sont
   *  gardés que 7 jours (ménage) ; ils ne comptent pas dans « message envoyé » ni « message reçu », qui ne mesurent que
   *  le message de 18h (CONTRAT.md, 2.13). Ne lève jamais : un message manqué ne défait pas une entrée.
   *  La porte web (CONTRAT.md, partie 12, C8) : le même message part aussi vers chaque navigateur abonné, dans une file à
   *  part, lancée d'abord et jamais attendue par celle d'Apple.
   *  La coupure (CONTRAT.md, partie 13 ; revue de code de l'intégration 1, constat 4) : chaque file la revoit avant de
   *  lire les abonnements, avant chaque appareil (avant sa ligne `envoi`), et juste avant chaque envoi. Jeu coupé, aucun
   *  envoi de plus ne commence ; coupé entre la ligne et l'envoi, la ligne reste sans réponse, et le ménage l'efface avec
   *  les autres au bout de 7 jours. Un envoi déjà remis à Apple ou au service du navigateur va au bout, sa réponse notée.
   *  Ce que la coupure arrête ne part plus, même rouvert : l'annonce reste à l'écran de l'invitant. */
  async function envoyer(annonce: AnnonceAEnvoyer, maintenant: Date): Promise<void> {
    const parLeWeb = envoyerParLeWeb(annonce, maintenant);
    await envoyerAApple(annonce, maintenant);
    await parLeWeb;
  }

  /** Vrai si le jeu est coupé, revu à l'instant (`DependancesRoutes.estCoupe`). */
  const coupe = (): boolean => d.estCoupe();

  async function envoyerAApple(annonce: AnnonceAEnvoyer, maintenant: Date): Promise<void> {
    const envoyeur: EnvoyeurApns | null | undefined = d.envoyeur;
    if (!envoyeur || coupe()) return;
    const ctx = { maintenant, session: null, lecture: false };
    try {
      const abonnements = await aLHeure(d.pools.envoi, ctx, async (c) => (await c.query<{ id: string; jeton: string }>(
        `SELECT DISTINCT ON (a.jeton) a.id, a.jeton FROM abonnement a
          WHERE a.joueur_id = $1 AND NOT EXISTS (SELECT 1 FROM message_coupe m WHERE m.joueur_id = a.joueur_id)
            AND NOT cloison_carte_refusee(a.joueur_id, $2)
          ORDER BY a.jeton, a.id`, [annonce.invitant, maintenant])).rows);
      const jour = partiesParis(maintenant).dateISO;
      for (const ab of abonnements) {
        if (coupe()) return;
        const id = randomUUID();
        await aLHeure(d.pools.envoi, ctx, (c) => c.query(
          "INSERT INTO envoi (id, abonnement_id, sorte, jour, envoye_a) VALUES ($1, $2, 'arrivee', $3, $4)", [id, ab.id, jour, maintenant]));
        if (coupe()) return;
        const r = await envoyeur.envoyer(ab.jeton, messageApnsArrivee(annonce.texte, id));
        await aLHeure(d.pools.envoi, ctx, async (c) => {
          await c.query('UPDATE envoi SET reponse_code = $2 WHERE id = $1', [id, r.statut]);
          if (r.retirer) await c.query('DELETE FROM abonnement WHERE id = $1', [ab.id]);
        });
        d.journal.ecrire({ evenement: 'envoi', statut: r.statut ?? 0, ...(r.retirer ? { detail: 'abonnement retire' as const } : {}),
          ...(r.raison ? { erreur: r.raison } : {}) });
      }
    } catch (e) {
      d.journal.ecrire({ evenement: 'erreur', detail: 'envoi interrompu', erreur: typeErreur(e) });
    }
  }

  /** Le message d'arrivée vers les navigateurs de l'invitant (deux comptes dans un même navigateur : un seul message),
   *  sauf s'il l'a coupé, ou s'il a vu une nouvelle carte d'accord sans l'accepter (comme par Apple, plus haut). Sans
   *  envoyeur web (pas de clés VAPID, en local), ou réglage éteint même avec un envoyeur (des abonnements peuvent rester
   *  en base après l'extinction), rien. Un abonnement que le service déclare inconnu ou expiré (404, 410) est retiré.
   *  Ne lève jamais. */
  async function envoyerParLeWeb(annonce: AnnonceAEnvoyer, maintenant: Date): Promise<void> {
    const envoyeurWeb = d.envoyeurWeb;
    if (!envoyeurWeb || !d.config.voieWeb || coupe()) return;
    const ctx = { maintenant, session: null, lecture: false };
    try {
      const abonnements = await aLHeure(d.pools.envoi, ctx, async (c) => (await c.query<{ id: string; jeton_web: string; p256dh: string; auth: string }>(
        `SELECT DISTINCT ON (a.jeton_web) a.id, a.jeton_web, a.cle_publique AS p256dh, a.cle_auth AS auth FROM abonnement_web a
          WHERE a.joueur_id = $1 AND NOT EXISTS (SELECT 1 FROM message_coupe m WHERE m.joueur_id = a.joueur_id)
            AND NOT cloison_carte_refusee(a.joueur_id, $2)
          ORDER BY a.jeton_web, a.id`, [annonce.invitant, maintenant])).rows);
      const jour = partiesParis(maintenant).dateISO;
      for (const ab of abonnements) {
        if (coupe()) return;
        const id = randomUUID();
        await aLHeure(d.pools.envoi, ctx, (c) => c.query(
          "INSERT INTO envoi_web (id, abonnement_web_id, sorte, jour, envoye_a) VALUES ($1, $2, 'arrivee', $3, $4)", [id, ab.id, jour, maintenant]));
        if (coupe()) return;
        const r = await envoyeurWeb.envoyer({ jetonWeb: ab.jeton_web, p256dh: ab.p256dh, auth: ab.auth },
          messageWeb(annonce.texte, id, d.config.adressePublique));
        await aLHeure(d.pools.envoi, ctx, async (c) => {
          await c.query('UPDATE envoi_web SET reponse_code = $2 WHERE id = $1', [id, r.statut]);
          if (r.retirer) await c.query('DELETE FROM abonnement_web WHERE id = $1', [ab.id]);
        });
        d.journal.ecrire({ evenement: 'envoi', statut: r.statut ?? 0, detail: r.retirer ? 'abonnement web retire' : 'arrivee web',
          ...(r.raison ? { erreur: r.raison } : {}) });
      }
    } catch (e) {
      d.journal.ecrire({ evenement: 'erreur', detail: 'envoi interrompu', erreur: typeErreur(e) });
    }
  }

  return { table, annonces, journee, vu, arrivee: { noter, envoyer } };
}

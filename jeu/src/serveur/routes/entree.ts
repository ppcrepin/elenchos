// Le lien, la carte de consentement, le défi des trois textes (CONTRAT.md, 2.2 à 2.4). Travail 2-2 : seul auteur de ce
// fichier pendant l'étape 2.
//
// Routes servies : `POST /api/lien`, `POST /api/creer`, `GET /api/accord`, `POST /api/accord`, `GET /api/entree`,
// `POST /api/entree/repondre`, `GET /api/entree/bilan`.
// `POST /api/creer` (corrections de la revue de code, 21 décembre 2026, A1 ; D-075) : « Créer mon cercle », à
// l'accueil. Le serveur tire un lien de créateur, comme l'outil du porteur (outils/lien-createur.ts), et le rend une
// seule fois ; l'application l'ouvre aussitôt par `POST /api/lien`, et le parcours du créateur suit, sans rien de neuf.
// Partie fournie à `GET /api/etat` (etat.ts) : `parcoursProvisoire`, le parcours d'un joueur provisoire.
// Aides exportées pour 2-3 (le compte d'un invité, Rejoindre, `Etat.defi`) : `defiEnCours`, `finirLeDefi`.
//
// Le parcours, et où vit chaque chose (CONTRAT.md, partie 9, point 11) :
// 1. Ouvrir un lien n'écrit rien (P-29) : `POST /api/lien` est une lecture. L'application garde le jeton dans sa mémoire,
//    le temps de l'écran (P-11).
// 2. L'accord crée le joueur provisoire (option B, DECISIONS-TECHNIQUES, partie 3) : sa ligne, son accord (version de la
//    carte, donc l'empreinte du texte lu, heure du serveur, 15 ans et plus : P-34), sa session de 7 jours au plus, et
//    son défi en cours (migration 0007) : l'empreinte du jeton, jamais le jeton. Le lien n'est ni lié ni consommé :
//    « Non merci » n'envoie rien, et l'accord seul ne prend pas le lien à un autre (P-29).
// 3. La première réponse enregistrée lie le lien au joueur (P-29) : provisoire, ou compte d'un joueur inscrit (règle
//    15), qui envoie alors le jeton avec elle (`EnvoiReponseEntree.jeton`, ajouté au contrat par 2-2 : un compte ne passe
//    pas par la carte). Le score du défi naît sur le lien, à 0, puis avance à chaque pari juste : c'est lui que lisent
//    l'annonce d'arrivée et le miroir de 2-4 (`invitation.score_entree`). Un autre appareil reçoit ensuite `deja_servi`.
// 4. Une réponse et son pari arrivent ensemble (`POST /api/entree/repondre`) : la réponse de l'invitant n'existe que dans
//    la réponse à ce POST, après le pari (P-29) ; l'ordre « pari, puis réponse de Thomas » ne se contourne pas. Une
//    devinette est juste si elle trouve le bon côté (D-011).
// 5. Le bilan (1.7, N16) : la forme et les deux nombres (E10), les curseurs que l'entrée a touchés, la barre.
//
// Lectures de 2-2, proposées (rapport `docs/etape-6/rapports/etape2-2-2-entree.md`) :
// - un joueur provisoire dont le lien a disparu (son invitant a quitté le cercle ou tout effacé avant sa première
//   réponse : le lien part avec lui) est « dehors » : l'application montre N1, qui dit de toucher le lien reçu ; s'il
//   a déjà des réponses d'entrée, il est `defi_arrete` (lot 7 : l'écran du défi arrêté lui offre de les effacer) ;
// - un compte qui ouvre un lien de créateur reçoit `ouvert`, `createur`, `dejaInscrit` : il n'a rien à y relever
//   (l'écran le dit, mots à écrire ; il crée un cercle depuis Le Cercle), et rien n'est lié ;
// - un lien dont le cercle s'est rempli après son ouverture reste jouable jusqu'au bout du défi (règle 2) : N15 vient
//   ensuite, avec le compte (2-3) ou Rejoindre.

import { randomUUID } from 'node:crypto';
import type pg from 'pg';
import type {
  BilanEntree, CodeTension, Entree, IdTexte, LienOuvert, Parcours, Position, ReponseAffichee,
  RevelationEntree, Visage, DefiEnCours, ChoixRaison,
} from '../../contrat.ts';
import { ordreMoi, barre as barreDuPortrait } from '../../regles/portrait.ts';
import { bilanDefi, devinetteEntreeJuste } from '../../regles/entree.ts';
import type { Curseur, Niveau } from '../../regles/types.ts';
import { compterReponse } from '../../base/totaux.ts';
import { carteDuJour, responsableDeLaCarte } from '../accord.ts';
import { chiffrerReponse, dechiffrerReponse, empreinte, jetonAuHasard, type ReponseClaire } from '../crypto.ts';
import { proposePar, taRaison, voteAffiche } from '../phrases.ts';
import { champsExacts, rien, type Contexte } from '../routeur.ts';
import { finDuTest, ouvrirSession } from '../sessions.ts';
import { lireTexte, lireTextes, raisonDeRang, raisonsAffichees, texteARepondre, type TexteGarde } from '../textes.ts';
import { curseurAffiche } from '../curseurs.ts';
import { portraitDuJoueur } from '../portrait-du-joueur.ts';
import { aLHeure, avecSession, commeJoueurDesigne, commeLeJoueur, type ContexteAvecSession } from '../transaction.ts';
import { DEMONSTRATION_POUR_UN_COMPTE, INVITANT_AVANT_LA_NAISSANCE, naitreCercleDeDemonstration } from '../demonstration.ts';
import { ACCORD_INVITANT, trioDEntree } from './cercles.ts';
import type { DependancesRoutes } from './commun.ts';
import { accordAJour } from './etat.ts';
import type { TableDuModule } from './index.ts';

// --- Les formes reçues -------------------------------------------------------------------------------------------------

/** Le jeton d'un lien, tel que l'application le lit après « # » : base64url, 16 à 128 caractères (le serveur en tire
 *  43 ; ecran.js, `jetonDuLien`). */
const JETON_LIEN = /^[A-Za-z0-9_-]{16,128}$/;
const ID_TEXTE = /^T[0-9]{2,4}$/;
const HEX64 = /^[0-9a-f]{64}$/;

/** Un refus dit dans une transaction qui a peut-être déjà écrit : levé, il l'annule tout entière (rien de la liaison,
 *  ni de la réponse, ne reste), puis devient l'erreur de la route. */
class Refus<E extends string> extends Error {
  override name = 'Error';
  readonly code: E;
  constructor(code: E) {
    super('refus');
    this.code = code;
  }
}

/** Un lien de créateur vaut 7 jours (CONTRAT.md, partie 9, point 6), qu'il vienne de l'outil du porteur ou de
 *  `POST /api/creer` (migration 0011 : la base n'en accepte pas de plus long). */
export const DUREE_LIEN_CREATEUR_MS = 7 * 24 * 3_600_000;

/** La première fabrication de l'application qui sait montrer `defi_arrete` (revue de code du lot 7, second tour,
 *  constat 3). Une application installée avant ne connaît pas cet état : elle ne montrerait aucun écran. Elle reçoit
 *  donc `dehors`, ce qu'elle recevait avant lui, et montre l'accueil. 25 : le prochain numéro d'exécution
 *  d'`app-testflight.yml` au 25 décembre 2026 (la 24 est la dernière) ; la première fabrication qui porte ces écrans a
 *  ce numéro ou un plus grand (null tant qu'aucune ne les portait). Le numéro s'écrit ici, dans un changement relu,
 *  quand la fabrication qui porte les écrans du lot 7 part sur TestFlight, jamais avant (Juridique) ; ses numéros ne
 *  font que monter (`.github/workflows/app-testflight.yml`), donc toutes les suivantes le connaissent aussi. Sur la
 *  liste du départ d'une fabrication : DECISIONS-TECHNIQUES.md, 1.10. */
export const PREMIERE_FABRICATION_DEFI_ARRETE: number | null = 25;

/** La première génération des écrans de la porte web (en-tête `Elenchos-Ecrans`, CONTRAT.md, partie 12, C3) qui
 *  connaît `defi_arrete` : celle de cette version (`GENERATION_DES_ECRANS_WEB`, public/client.js ; ses écrans montrent
 *  « Ce lien ne marche plus » : public/ecran.js, ecrans/defi-arrete.js). Une page Chrome restée ouverte sur une version d'avant tourne
 *  avec les écrans de son chargement, pas avec ceux de ce serveur : elle n'envoie pas cet en-tête, et reçoit `dehors`,
 *  comme l'application d'avant (Back-end, annonce-integration3-backend.md, question 5). */
export const PREMIERS_ECRANS_WEB_DEFI_ARRETE = 1;

/** Vrai si cette demande vient d'un écran qui connaît `defi_arrete` : une page de la porte web dont la génération des
 *  écrans (`Elenchos-Ecrans`) est au moins `premiersEcransWeb`, ou une application dont le numéro de fabrication
 *  (en-tête `Elenchos-Fabrication`) est au moins `premiere`. Sans l'un ou l'autre, faux. */
export function connaitDefiArrete(ctx: Pick<Contexte, 'porte' | 'fabrication' | 'ecrans'>,
  premiere: number | null = PREMIERE_FABRICATION_DEFI_ARRETE, premiersEcransWeb: number = PREMIERS_ECRANS_WEB_DEFI_ARRETE): boolean {
  if (ctx.porte === 'web') return ctx.ecrans !== undefined && ctx.ecrans >= premiersEcransWeb;
  return premiere !== null && ctx.fabrication !== undefined && ctx.fabrication >= premiere;
}

/** Un joueur provisoire vit 7 jours au plus (DECISIONS-TECHNIQUES, partie 3), sa session aussi. */
export const DUREE_PROVISOIRE_MS = 7 * 24 * 3_600_000;

function lirePosition(v: unknown): Position | undefined {
  return typeof v === 'number' && Number.isInteger(v) && v >= 1 && v <= 5 ? (v as Position) : undefined;
}

function lireRaison(v: unknown): ChoixRaison | undefined {
  if (v === 'aucune') return 'aucune';
  return typeof v === 'number' && Number.isInteger(v) && v >= 1 && v <= 4 ? (v as 1 | 2 | 3 | 4) : undefined;
}

// --- Les règles, sans base ---------------------------------------------------------------------------------------------

// `milliemes` et `curseurAffiche` vivent dans ../curseurs.ts (revue du lot 4, constat 8) ; réexportés ici pour leurs
// lecteurs d'avant (moi.ts, emporter.ts, des tests).
export { curseurAffiche, milliemes } from '../curseurs.ts';

/** Le bilan d'un défi (E10) : « 2 sur 3 » à 2 ou 3 trouvées, les surprises à 0 ou 1 (D-006), d'après le moteur. */
export function formeDuBilan(trouves: number): { forme: 'score' | 'surprises'; trouves: 0 | 1 | 2 | 3; surprises: 0 | 1 | 2 | 3 } {
  const b = bilanDefi([1, 2, 3].map((i): Niveau => (i <= trouves ? 3 : 1)), [3, 3, 3]);
  return { forme: b.surprises === null ? 'score' : 'surprises', trouves: b.justes as 0 | 1 | 2 | 3, surprises: (b.sur - b.justes) as 0 | 1 | 2 | 3 };
}

/** Une réponse telle qu'on la montre (position, raison), d'après sa forme gardée (raison 0 : « aucune »). */
function reponseAffichee(t: TexteGarde, r: ReponseClaire): ReponseAffichee {
  if (r.raison === 0) return { position: r.position, raison: 'aucune' };
  const raison = raisonsAffichees(t)[r.raison - 1];
  if (raison === undefined) throw new Error('raison introuvable dans le lot');
  return { position: r.position, raison };
}

// --- Les lectures communes ---------------------------------------------------------------------------------------------

/** L'empreinte d'un jeton de lien (P-29) : la même que celle que garde `POST /api/inviter` (2-4) et l'outil du lien de
 *  créateur (outils/lien-createur.ts). */
export function empreinteDuLien(secret: Buffer, jeton: string): string {
  return empreinte(secret, 'jeton-invitation', jeton);
}

/** Déclare le jeton d'un lien dans la transaction en cours : la base laisse alors lire ce lien, son cercle et son
 *  invitant exactement comme à qui tient le jeton (migration 0002). Permis dans une lecture : ce n'est pas une
 *  écriture. */
async function declarerLeLien(c: pg.ClientBase, h: string): Promise<void> {
  if (!HEX64.test(h)) throw new TypeError('jeton illisible');
  await c.query("SELECT set_config('elenchos.jeton', $1, true)", [h]);
}

type EtatLien = 'inconnu' | 'a_moi' | 'servi' | 'expire' | 'deja_membre' | 'complet' | 'ouvert';
/** La sorte d'un lien ; « relecture » : le lien de relecture d'Apple (travail 2-10, migration 0009). */
type SorteLien = 'createur' | 'invite' | 'relecture';

/** L'état d'un lien (migration 0007, `cloison_etat_lien` ; le lien de relecture, migration 0009). */
async function etatDuLien(c: pg.ClientBase, h: string): Promise<{ etat: EtatLien; sorte: SorteLien | null; invitant: string | null; cercle: string | null }> {
  const l = (await c.query<{ etat: EtatLien; sorte: SorteLien | null; invitant: string | null; cercle: string | null }>(
    'SELECT etat, sorte, invitant, cercle FROM cloison_etat_lien($1)', [h])).rows[0];
  if (!l) throw new Error('état du lien illisible');
  return l;
}

/** Un défi : son lien, son invitant, ses trois textes, où en est le joueur. */
type Defi = {
  readonly empreinte: string;
  readonly invitation: string;
  readonly sorte: 'createur' | 'invite';
  /** Un lien de relecture (travail 2-10) : pas encore de cercle ; sa première réponse en fait naître un, avec un lien
   *  ordinaire déjà lié au joueur (demonstration.ts). Il se joue comme une invitation. */
  readonly relecture: boolean;
  readonly cercle: string | null;
  readonly invitant: Visage | null;
  readonly invitantJoueur: string | null;
  readonly lie: boolean;
  readonly score: number | null;
  readonly textes: readonly [IdTexte, IdTexte, IdTexte];
};

/** Le lien d'empreinte `h`, lisible dans la transaction (déclaré, ou lié au joueur). */
async function lireLeLien(c: pg.ClientBase, h: string): Promise<Defi | null> {
  const l = (await c.query<{
    id: string; sorte: SorteLien; cercle: string | null; lie: boolean; score: number | null;
    e1: string | null; e2: string | null; e3: string | null; membre: string | null; rond: string | null; joueur: string | null; pseudo: string | null;
  }>(
    `SELECT i.id, i.sorte, i.cercle_id AS cercle, (i.lie_le IS NOT NULL) AS lie, i.score_entree AS score,
            c.entree_1 AS e1, c.entree_2 AS e2, c.entree_3 AS e3, m.id AS membre, m.rond, m.joueur_id AS joueur, j.pseudo
       FROM invitation i
       LEFT JOIN cercle c ON c.id = i.cercle_id
       LEFT JOIN membre m ON m.id = i.invitant_membre_id
       LEFT JOIN joueur j ON j.id = m.joueur_id
      WHERE i.empreinte_jeton = $1`, [h])).rows[0];
  if (!l) return null;
  // Le lien de relecture (travail 2-10) : le défi d'un invité, sur le trio commun (D-065, point 2), face à l'invitant
  // que la naissance du cercle fera exister, à la première réponse (demonstration.ts).
  if (l.sorte === 'relecture') {
    return {
      empreinte: h, invitation: l.id, sorte: 'invite', relecture: true, cercle: null, invitant: INVITANT_AVANT_LA_NAISSANCE,
      invitantJoueur: null, lie: false, score: null, textes: await trioDEntree(c),
    };
  }
  let textes: readonly [IdTexte, IdTexte, IdTexte];
  if (l.sorte === 'createur') textes = await trioDEntree(c);
  else {
    if (l.e1 === null || l.e2 === null || l.e3 === null) return null;
    textes = [l.e1, l.e2, l.e3];
  }
  const invitant: Visage | null = l.sorte === 'invite' && l.membre !== null && l.rond !== null
    ? { id: l.membre, pseudo: l.pseudo ?? '', rond: l.rond } : null;
  if (l.sorte === 'invite' && invitant === null) return null;
  return {
    empreinte: h, invitation: l.id, sorte: l.sorte, relecture: false, cercle: l.cercle, invitant, invitantJoueur: l.joueur, lie: l.lie,
    score: l.score, textes,
  };
}

/** Le défi d'un joueur provisoire : le lien lié à lui (après sa première réponse), sinon celui de son accord. */
async function defiProvisoire(c: pg.ClientBase, joueur: string): Promise<Defi | null> {
  const lie = (await c.query<{ empreinte: string }>(
    'SELECT empreinte_jeton AS empreinte FROM invitation WHERE invite_joueur_id = $1 ORDER BY lie_le DESC LIMIT 1', [joueur])).rows[0];
  const h = lie?.empreinte ?? (await c.query<{ empreinte: string }>(
    'SELECT empreinte_jeton AS empreinte FROM defi_en_cours WHERE joueur_id = $1', [joueur])).rows[0]?.empreinte;
  if (h === undefined) return null;
  if (!lie) await declarerLeLien(c, h);
  return lireLeLien(c, h);
}

/** Pourquoi un joueur provisoire n'a plus de défi : son lien a servi à un autre appareil entre son accord et sa
 *  première réponse (P-29 : le premier qui répond le prend), il a expiré, ou il a disparu avec son invitant. */
async function refusDuLienEnAttente(c: pg.ClientBase, joueur: string): Promise<'lien_deja_servi' | 'lien_expire' | 'etape_incorrecte'> {
  const h = (await c.query<{ empreinte: string }>('SELECT empreinte_jeton AS empreinte FROM defi_en_cours WHERE joueur_id = $1', [joueur]))
    .rows[0]?.empreinte;
  if (h === undefined) return 'etape_incorrecte';
  const e = (await etatDuLien(c, h)).etat;
  return e === 'servi' ? 'lien_deja_servi' : 'lien_expire';
}

/** Le défi en cours d'un compte (règle 15) : sa ligne, et le lien lié à lui il y a moins de 7 jours, dans un cercle dont
 *  il n'est pas membre. Au-delà, le lien ne se lit plus (migration 0002) : il n'y a plus de défi. */
async function defiDuCompte(c: pg.ClientBase, joueur: string): Promise<(Defi & { readonly faits: number }) | null> {
  const ligne = (await c.query<{ empreinte: string; faits: number }>(
    'SELECT empreinte_jeton AS empreinte, faits FROM defi_en_cours WHERE joueur_id = $1', [joueur])).rows[0];
  if (!ligne) return null;
  const d = await lireLeLien(c, ligne.empreinte);
  if (d === null || !d.lie || d.sorte !== 'invite' || d.cercle === null) return null;
  const lieAMoi = (await c.query('SELECT 1 FROM invitation WHERE id = $1 AND invite_joueur_id = $2', [d.invitation, joueur])).rowCount === 1;
  const membre = (await c.query('SELECT 1 FROM membre WHERE cercle_id = $1 AND joueur_id = $2', [d.cercle, joueur])).rowCount === 1;
  return lieAMoi && !membre ? { ...d, faits: ligne.faits } : null;
}

/** Combien des textes du défi le joueur a déjà répondus (un joueur provisoire n'a pas d'autres réponses). */
async function reponsesDEntree(c: pg.ClientBase, joueur: string, textes: readonly IdTexte[]): Promise<Set<IdTexte>> {
  const r = await c.query<{ texte: string }>(
    "SELECT texte_id AS texte FROM reponse WHERE joueur_id = $1 AND texte_id = ANY ($2::text[]) AND moment = 'entree'", [joueur, textes]);
  return new Set(r.rows.map((l) => l.texte));
}

/** Sa propre réponse à un texte, ouverte ; null s'il n'y a pas répondu. */
async function maReponse(c: pg.ClientBase, cle: Buffer, joueur: string, texte: IdTexte): Promise<ReponseClaire | null> {
  const l = (await c.query<{ chiffre: Buffer }>('SELECT chiffre FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [joueur, texte])).rows[0];
  if (!l) return null;
  const r = dechiffrerReponse(cle, joueur, texte, l.chiffre);
  if (r === null) throw new Error('réponse illisible');
  return r;
}

/** Le texte d'un défi, ou une panne (le lot importé porte toujours ses textes d'entrée). */
async function texteDuDefi(c: pg.ClientBase, id: IdTexte): Promise<TexteGarde> {
  const t = await lireTexte(c, id);
  if (t === null) throw new Error('texte d’entrée introuvable');
  return t;
}

/** Le nombre de ses cercles. */
async function sesCercles(c: pg.ClientBase, joueur: string): Promise<number> {
  return (await c.query<{ n: number }>('SELECT count(*)::int AS n FROM membre WHERE joueur_id = $1', [joueur])).rows[0]?.n ?? 0;
}

// --- Les aides pour 2-3 ------------------------------------------------------------------------------------------------

/** `Etat.defi` (CONTRAT.md, 2.1 ; règle 15), pour la partie `defi` de compte.ts (2-3) : le défi d'un autre cercle en
 *  cours, pour un compte ; null sinon. À appeler dans la transaction de `GET /api/etat`. */
export async function defiEnCours(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<DefiEnCours | null> {
  if (ctx.session.etat !== 'compte') return null;
  const d = await defiDuCompte(c, ctx.session.joueur);
  return d === null || d.invitant === null ? null : { invitant: d.invitant, faits: Math.min(3, d.faits) as 0 | 1 | 2 | 3 };
}

/** Le défi d'un compte est fini (Rejoindre, travail 2-3) : sa ligne part, dans la transaction de l'entrée. */
export async function finirLeDefi(c: pg.ClientBase, joueur: string): Promise<void> {
  await c.query('DELETE FROM defi_en_cours WHERE joueur_id = $1', [joueur]);
}

// --- Le module ----------------------------------------------------------------------------------------------------------

export function creerEntree(d: DependancesRoutes): {
  table: TableDuModule<'entree'>;
  parcoursProvisoire(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<Parcours>;
} {
  const secret = (): Buffer => {
    if (d.config.secretSession === null) throw new Error('secret de session absent');
    return d.config.secretSession;
  };
  const cleReponses = (): Buffer => {
    if (d.config.cleReponses === null) throw new Error('clé des réponses absente');
    return d.config.cleReponses;
  };
  const responsable = responsableDeLaCarte(d.config);

  /** Le parcours d'un joueur provisoire (`GET /api/etat`). Plus de défi, et des réponses d'entrée : `defi_arrete`, sans
   *  dire pourquoi (son invitant a quitté le cercle ou tout effacé, et le lien est parti avec sa place ; ou un lien de
   *  créateur est échu). Ses réponses restent jusqu'à l'effacement du joueur provisoire, à 7 jours (ménage), ou jusqu'à
   *  son « Effacer mes réponses » (`POST /api/tout-effacer`). Seulement à qui connaît cet état ; aux autres, `dehors`,
   *  comme avant lui (`connaitDefiArrete`, plus bas). */
  async function parcoursProvisoire(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<Parcours> {
    const defi = await defiProvisoire(c, ctx.session.joueur);
    if (defi === null) {
      const reponses = await c.query("SELECT 1 FROM reponse WHERE joueur_id = $1 AND moment = 'entree' LIMIT 1", [ctx.session.joueur]);
      return reponses.rowCount === 0 || !connaitDefiArrete(ctx) ? { etape: 'dehors' } : { etape: 'defi_arrete' };
    }
    const faits = (await reponsesDEntree(c, ctx.session.joueur, defi.textes)).size;
    const mode = defi.sorte === 'createur' ? 'createur' : 'invite';
    if (faits >= 3) return { etape: 'entree_finie', mode };
    return { etape: 'entree', mode, invitant: defi.invitant, faits: faits as 0 | 1 | 2 };
  }

  /** La révélation immédiate (1.6), dans la transaction de la réponse : le verdict du pari, la réponse de l'invitant,
   *  le vote, les auteurs. Le score du défi avance d'un pari juste. */
  async function reveler(c: pg.PoolClient, defi: Defi, t: TexteGarde, rang: 1 | 2 | 3, mienne: ReponseClaire, pari: Position | null): Promise<RevelationEntree> {
    let r: RevelationEntree['pari'] = null;
    let reponseInvitant: ReponseAffichee | null = null;
    if (defi.sorte === 'invite' && pari !== null) {
      if (defi.invitantJoueur === null) throw new Error('invitant introuvable');
      const l = (await c.query<{ chiffre: Buffer }>(
        "SELECT chiffre FROM reponse WHERE joueur_id = $1 AND texte_id = $2 AND moment = 'entree'", [defi.invitantJoueur, t.id])).rows[0];
      const sienne = l ? dechiffrerReponse(cleReponses(), defi.invitantJoueur, t.id, l.chiffre) : null;
      if (sienne === null) throw new Error('réponse d’entrée de l’invitant illisible');
      const juste = devinetteEntreeJuste(pari, sienne.position);
      if (juste) await c.query('UPDATE invitation SET score_entree = coalesce(score_entree, 0) + 1 WHERE id = $1', [defi.invitation]);
      r = { position: pari, verdict: juste ? 'juste' : 'faux' };
      reponseInvitant = reponseAffichee(t, sienne);
    }
    return {
      rang, pari: r, reponseInvitant, vote: voteAffiche(t.vote), auteurTexte: proposePar(t.auteur),
      taRaison: mienne.raison === 0 ? null : taRaison(raisonDeRang(t, mienne.raison)),
    };
  }

  /** Lie le lien au joueur, à sa première réponse (P-29) : le score du défi naît, à 0, pour une invitation. Rend la
   *  raison d'un refus, ou null. */
  async function lier(c: pg.PoolClient, joueur: string, h: string): Promise<null | 'lien_deja_servi' | 'lien_expire'> {
    const r = await c.query(
      `UPDATE invitation SET invite_joueur_id = $1, lie_le = instant_du_jeu(),
              score_entree = CASE sorte WHEN 'invite' THEN 0 ELSE NULL END
        WHERE empreinte_jeton = $2 AND lie_le IS NULL AND expire_le > instant_du_jeu()`, [joueur, h]);
    if ((r.rowCount ?? 0) === 1) return null;
    const e = await etatDuLien(c, h);
    return e.etat === 'servi' ? 'lien_deja_servi' : e.etat === 'a_moi' ? null : 'lien_expire';
  }

  /** Enregistre une réponse d'entrée, liée à son dernier accord (P-34). Rend faux si elle existait déjà (un renvoi). */
  async function enregistrer(c: pg.PoolClient, joueur: string, texte: IdTexte, r: ReponseClaire): Promise<boolean> {
    const accord = (await c.query<{ id: string }>(
      'SELECT id FROM consentement WHERE joueur_id = $1 AND donne_le <= instant_du_jeu() ORDER BY version DESC, donne_le DESC LIMIT 1',
      [joueur])).rows[0];
    if (!accord) return false;
    const ins = await c.query(
      `INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, 'entree', $3, $4)
       ON CONFLICT (joueur_id, texte_id) DO NOTHING`,
      [joueur, texte, chiffrerReponse(cleReponses(), joueur, texte, r), accord.id]);
    if ((ins.rowCount ?? 0) !== 1) return false;
    await compterReponse(c, texte, r.raison === 0);
    return true;
  }

  const table: TableDuModule<'entree'> = {
    // --- 2.2 : le lien ----------------------------------------------------------------------------------------------
    'POST /api/lien': {
      lire(corps) {
        if (!champsExacts(corps, ['jeton']) || typeof corps.jeton !== 'string' || corps.jeton.length > 256) return undefined;
        return { jeton: corps.jeton };
      },
      async traiter(ctx, e) {
        if (!JETON_LIEN.test(e.jeton)) return { donnees: { etat: 'inconnu' } };
        const h = empreinteDuLien(secret(), e.jeton);
        const travail = async (c: pg.PoolClient): Promise<LienOuvert> => {
          const joueur = ctx.session?.joueur ?? null;
          // Une entrée déjà en cours sur cet appareil, ou un défi déjà en cours sur ce compte : on la reprend. Un joueur
          // provisoire dont le lien a disparu (son invitant est parti) relève ce lien comme un nouveau venu, carte
          // comprise (`POST /api/accord` lui rattache le défi).
          const provisoire = ctx.session?.etat === 'provisoire';
          if (provisoire && joueur !== null && (await defiProvisoire(c, joueur)) !== null) return { etat: 'entree_en_cours' };
          if (ctx.session?.etat === 'compte' && joueur !== null && (await defiDuCompte(c, joueur)) !== null) return { etat: 'entree_en_cours' };
          const inscrit = ctx.session?.etat === 'compte' ? joueur : null;
          const l = await etatDuLien(c, h);
          switch (l.etat) {
            case 'inconnu': return { etat: 'inconnu' };
            case 'servi': case 'a_moi': return { etat: 'deja_servi', invitant: l.invitant };
            case 'expire': return { etat: 'expire', invitant: l.invitant };
            case 'deja_membre': {
              const nom = (await c.query<{ nom: string | null }>('SELECT intitule AS nom FROM cercle WHERE id = $1', [l.cercle])).rows[0]?.nom;
              return { etat: 'deja_membre', cercle: { id: l.cercle ?? '', nom: nom ?? '' } };
            }
            default: break;
          }
          // Un compte qui ouvre le lien de relecture : l'arbitrage B (le porteur dans un cercle de démonstration) n'est pas
          // ratifié ; le lien ne lui ouvre rien (travail 2-10 ; demonstration.ts).
          if (l.sorte === 'relecture' && inscrit !== null && !DEMONSTRATION_POUR_UN_COMPTE) return { etat: 'inconnu' };
          if (inscrit !== null && (await sesCercles(c, inscrit)) >= 3) return { etat: 'trois_cercles' };
          if (l.etat === 'complet') return { etat: 'complet', invitant: l.invitant ?? '' };
          const defi = await lireLeLien(c, h);
          if (defi === null) return { etat: 'inconnu' };
          const premier = await texteDuDefi(c, defi.textes[0]);
          const reprise = inscrit !== null ? await maReponse(c, cleReponses(), inscrit, premier.id) : null;
          return {
            etat: 'ouvert', mode: defi.sorte === 'createur' ? 'createur' : 'invite', invitant: defi.invitant,
            dejaInscrit: inscrit !== null, premierTexte: texteARepondre(premier),
            reprise: reprise === null ? null : reponseAffichee(premier, reprise),
          };
        };
        const r = avecSession(ctx)
          ? await commeLeJoueur(d.pools.jeu, ctx, travail, { jeton: h })
          : await aLHeure(d.pools.jeu, ctx, travail, { jeton: h });
        return { donnees: r };
      },
    },

    // « Créer mon cercle » (A1) : un lien de créateur neuf, sans cercle ni invitant ; seule son empreinte est rangée
    // (P-29). Un compte crée son cercle depuis Le Cercle (`POST /api/cercle`, trois cercles au plus) ; un joueur
    // provisoire dont le défi est en cours le finit d'abord. Un joueur provisoire sans défi (son lien a disparu) peut
    // repartir d'ici : `POST /api/accord` lui rattache le nouveau lien. La cadence est tenue par le limiteur
    // (serveur.ts : par client, et en tout).
    'POST /api/creer': {
      lire: rien,
      async traiter(ctx) {
        // Dans le navigateur, on n'entre que par un lien d'invitation ou une session déjà ouverte (D-094, point 3 ;
        // CONTRAT.md, partie 12, C11) : jamais de lien de créateur sur la porte web.
        if (ctx.porte === 'web') return { erreur: 'etape_incorrecte' };
        if (ctx.session?.etat === 'compte') return { erreur: 'etape_incorrecte' };
        if (avecSession(ctx)) {
          const enCours = await commeLeJoueur(d.pools.jeu, ctx, async (c) => (await defiProvisoire(c, ctx.session.joueur)) !== null);
          if (enCours) return { erreur: 'etape_incorrecte' };
        }
        const jeton = jetonAuHasard();
        const h = empreinteDuLien(secret(), jeton);
        await aLHeure(d.pools.jeu, ctx, (c) => c.query(
          "INSERT INTO invitation (id, sorte, empreinte_jeton, expire_le) VALUES ($1, 'createur', $2, $3)",
          [randomUUID(), h, new Date(ctx.maintenant.getTime() + DUREE_LIEN_CREATEUR_MS)]), { jeton: h });
        return { donnees: { jeton } };
      },
    },

    // --- 2.3 : la carte ---------------------------------------------------------------------------------------------
    'GET /api/accord': {
      lire: rien,
      async traiter(ctx) {
        const carte = await aLHeure(d.pools.jeu, ctx, (c) => carteDuJour(c, responsable));
        // Sans carte rangée (pas de RESPONSABLE en ligne), aucun accord n'est possible : c'est une panne de réglage, que le
        // démarrage a déjà dite au journal.
        if (carte === null) throw new Error('carte de consentement absente');
        return { donnees: carte };
      },
    },

    'POST /api/accord': {
      lire(corps) {
        if (!champsExacts(corps, ['version', 'empreinte', 'quinzeAnsEtPlus', 'jeton'])) return undefined;
        const { version, empreinte: emp, quinzeAnsEtPlus, jeton } = corps;
        if (typeof version !== 'string' || !/^[0-9]{1,5}$/.test(version) || typeof emp !== 'string' || !HEX64.test(emp)
          || quinzeAnsEtPlus !== true || (jeton !== null && (typeof jeton !== 'string' || jeton.length > 256))) return undefined;
        return { version, empreinte: emp, quinzeAnsEtPlus: true, jeton: jeton as string | null };
      },
      async traiter(ctx, e) {
        const carte = await aLHeure(d.pools.jeu, ctx, (c) => carteDuJour(c, responsable));
        if (carte === null) throw new Error('carte de consentement absente');
        if (e.version !== carte.version || e.empreinte !== carte.empreinte) return { erreur: 'accord_perime' };
        const version = Number(carte.version);

        const nouvelAccord = async (c: pg.PoolClient, joueur: string): Promise<void> => {
          const deja = await c.query('SELECT 1 FROM consentement WHERE joueur_id = $1 AND version = $2', [joueur, version]);
          if (deja.rowCount === 0) {
            await c.query(
              'INSERT INTO consentement (id, joueur_id, version, donne_le, quinze_ans_et_plus) VALUES ($1, $2, $3, instant_du_jeu(), true)',
              [randomUUID(), joueur, version]);
          }
        };
        const lienRefuse = (etat: EtatLien): 'lien_deja_servi' | 'lien_expire' | null =>
          etat === 'servi' || etat === 'a_moi' ? 'lien_deja_servi' : etat === 'ouvert' || etat === 'complet' ? null : 'lien_expire';

        // Le nouvel accord d'un joueur qui a déjà une session (une nouvelle version de la carte, ou un compte sans
        // accord) : rien d'autre ne change. Seule exception : un joueur provisoire dont le lien a disparu, qui relève un
        // autre lien (`POST /api/lien` le lui a ouvert) : ce lien devient son défi.
        if (avecSession(ctx)) {
          const joueur = ctx.session.joueur;
          if (e.jeton === null) {
            await commeLeJoueur(d.pools.jeu, ctx, (c) => nouvelAccord(c, joueur));
            return { donnees: { jeton: null } };
          }
          if (ctx.session.etat !== 'provisoire' || !JETON_LIEN.test(e.jeton)) return { erreur: 'etape_incorrecte' };
          const h = empreinteDuLien(secret(), e.jeton);
          const r = await commeLeJoueur(d.pools.jeu, ctx, async (c): Promise<'etape_incorrecte' | 'lien_deja_servi' | 'lien_expire' | null> => {
            if ((await defiProvisoire(c, joueur)) !== null) return 'etape_incorrecte';
            const refus = lienRefuse((await etatDuLien(c, h)).etat);
            if (refus !== null) return refus;
            await nouvelAccord(c, joueur);
            // Le défi d'avant, dont le lien a servi à un autre ou disparu, cède la place.
            await finirLeDefi(c, joueur);
            await c.query('INSERT INTO defi_en_cours (joueur_id, empreinte_jeton) VALUES ($1, $2)', [joueur, h]);
            return null;
          }, { jeton: h });
          return r === null ? { donnees: { jeton: null } } : { erreur: r };
        }

        // Le premier accord : le joueur provisoire, son accord, son défi en cours ; puis sa session.
        if (e.jeton === null || !JETON_LIEN.test(e.jeton)) return { erreur: e.jeton === null ? 'etape_incorrecte' : 'lien_expire' };
        const h = empreinteDuLien(secret(), e.jeton);
        const refus = lienRefuse((await aLHeure(d.pools.jeu, ctx, (c) => etatDuLien(c, h), { jeton: h })).etat);
        if (refus !== null) return { erreur: refus };
        const joueur = randomUUID();
        await commeJoueurDesigne(d.pools.jeu, ctx, joueur, async (c) => {
          await c.query("INSERT INTO joueur (id, etat, cree_le) VALUES ($1, 'provisoire', instant_du_jeu())", [joueur]);
          await c.query(
            'INSERT INTO consentement (id, joueur_id, version, donne_le, quinze_ans_et_plus) VALUES ($1, $2, $3, instant_du_jeu(), true)',
            [randomUUID(), joueur, version]);
          await c.query('INSERT INTO defi_en_cours (joueur_id, empreinte_jeton) VALUES ($1, $2)', [joueur, h]);
        }, { jeton: h });
        const borne = finDuTest(d.config.finDuTest);
        const voulue = new Date(ctx.maintenant.getTime() + DUREE_PROVISOIRE_MS);
        const expire = borne !== null && borne < voulue ? borne : voulue;
        const jeton = await aLHeure(d.pools.comptes, ctx, (c) => ouvrirSession(c, secret(), joueur, expire));
        return { donnees: { jeton } };
      },
    },

    // --- 2.4 : le défi ----------------------------------------------------------------------------------------------
    'GET /api/entree': {
      lire: rien,
      async traiter(ctx) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        const r = await commeLeJoueur(d.pools.jeu, ctx, async (c): Promise<Entree | null> => {
          const joueur = ctx.session.joueur;
          let defi: Defi | null;
          let faits: number;
          if (ctx.session.etat === 'provisoire') {
            defi = await defiProvisoire(c, joueur);
            faits = defi === null ? 0 : (await reponsesDEntree(c, joueur, defi.textes)).size;
          } else {
            const dc = await defiDuCompte(c, joueur);
            defi = dc;
            faits = dc?.faits ?? 0;
          }
          if (defi === null) return null;
          if (faits >= 3) return { etat: 'finie' };
          const t = await texteDuDefi(c, defi.textes[faits] as IdTexte);
          const reprise = ctx.session.etat === 'compte' ? await maReponse(c, cleReponses(), joueur, t.id) : null;
          return {
            etat: 'texte', mode: defi.sorte === 'createur' ? 'createur' : 'invite', invitant: defi.invitant,
            rang: (faits + 1) as 1 | 2 | 3, texte: texteARepondre(t), reprise: reprise === null ? null : reponseAffichee(t, reprise),
          };
        });
        return r === null ? { erreur: 'etape_incorrecte' } : { donnees: r };
      },
    },

    'POST /api/entree/repondre': {
      lire(corps) {
        if (!champsExacts(corps, ['texte', 'reponse', 'pari', 'jeton'])) return undefined;
        const { texte, reponse, pari, jeton } = corps;
        if (typeof texte !== 'string' || !ID_TEXTE.test(texte)) return undefined;
        let r: { position: Position; raison: ChoixRaison } | null = null;
        if (reponse !== null) {
          if (typeof reponse !== 'object' || Array.isArray(reponse)) return undefined;
          const o = reponse as Record<string, unknown>;
          if (!champsExacts(o, ['position', 'raison'])) return undefined;
          const position = lirePosition(o.position);
          const raison = lireRaison(o.raison);
          if (position === undefined || raison === undefined) return undefined;
          r = { position, raison };
        }
        const p = pari === null ? null : lirePosition(pari);
        if (p === undefined) return undefined;
        if (jeton !== null && (typeof jeton !== 'string' || jeton.length > 256)) return undefined;
        return { texte, reponse: r, pari: p, jeton: jeton as string | null };
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        const joueur = ctx.session.joueur;
        const compte = ctx.session.etat === 'compte';
        type Code = 'accord_requis' | 'deja_repondu' | 'etape_incorrecte' | 'lien_expire' | 'lien_deja_servi';
        let hJeton: string | undefined;
        if (e.jeton !== null) {
          if (!compte) return { erreur: 'etape_incorrecte' };
          if (!JETON_LIEN.test(e.jeton)) return { erreur: 'lien_expire' };
          hJeton = empreinteDuLien(secret(), e.jeton);
        }
        try {
          const r = await commeLeJoueur(d.pools.jeu, ctx, async (c): Promise<RevelationEntree> => {
            const refuser = (code: Code): never => { throw new Refus(code); };
            // 1. Le défi, et où en est le joueur, sans rien écrire.
            let defi: Defi | null;
            let faits: number;
            let premier = false;
            if (!compte) {
              defi = await defiProvisoire(c, joueur);
              if (defi === null) return refuser(await refusDuLienEnAttente(c, joueur));
              faits = (await reponsesDEntree(c, joueur, defi.textes)).size;
            } else {
              const dc = await defiDuCompte(c, joueur);
              if (dc !== null) {
                if (hJeton !== undefined && hJeton !== dc.empreinte) return refuser('etape_incorrecte');
                defi = dc;
                faits = dc.faits;
              } else {
                // Le premier texte du défi d'un joueur inscrit (règle 15) : son lien se liera à lui avec cette réponse.
                if (hJeton === undefined) return refuser('etape_incorrecte');
                const l = await etatDuLien(c, hJeton);
                if (l.etat === 'servi' || l.etat === 'a_moi') return refuser('lien_deja_servi');
                if (l.etat === 'inconnu' || l.etat === 'expire') return refuser('lien_expire');
                if ((l.etat !== 'ouvert' && l.etat !== 'complet') || l.sorte !== 'invite') return refuser('etape_incorrecte');
                if ((await sesCercles(c, joueur)) >= 3) return refuser('etape_incorrecte');
                defi = await lireLeLien(c, hJeton);
                if (defi === null) return refuser('lien_expire');
                faits = 0;
                premier = true;
              }
            }
            if (!(await accordAJour(c, joueur))) return refuser('accord_requis');
            if (faits >= 3 || e.texte !== defi.textes[faits]) {
              return refuser(defi.textes.slice(0, faits).includes(e.texte) ? 'deja_repondu' : 'etape_incorrecte');
            }
            if ((defi.sorte === 'invite') !== (e.pari !== null)) return refuser('etape_incorrecte');
            const t = await texteDuDefi(c, e.texte);
            // La réponse : nouvelle, ou reprise pour un joueur inscrit qui avait déjà répondu à ce texte (règle 15).
            const reprise = compte ? await maReponse(c, cleReponses(), joueur, t.id) : null;
            let mienne: ReponseClaire;
            if (reprise !== null) {
              if (e.reponse !== null) return refuser('deja_repondu');
              mienne = reprise;
            } else {
              if (e.reponse === null) return refuser('etape_incorrecte');
              mienne = { position: e.reponse.position, raison: e.reponse.raison === 'aucune' ? 0 : e.reponse.raison };
            }

            // 2. Les écritures : la liaison du lien à la première réponse (P-29), la réponse, où en est le défi.
            if (!defi.lie && defi.relecture) {
              // Le lien de relecture ne se lie jamais : cette première réponse fait naître un cercle de démonstration neuf,
              // et un lien ordinaire de ce cercle, déjà lié à ce joueur ; le défi continue sur lui (travail 2-10 ;
              // demonstration.ts ; P-19 a). Le joueur provisoire n'a plus besoin de son défi en cours.
              const neuf = await naitreCercleDeDemonstration(c, {
                relecture: defi.empreinte, cle: cleReponses(), maintenant: ctx.maintenant, entree: defi.textes, accordInvitant: ACCORD_INVITANT.version,
              });
              if (neuf === null) {
                // Un renvoi arrivé pendant la première réponse : le cercle est né par elle, le lien neuf est à ce joueur.
                const ne = (await c.query('SELECT 1 FROM invitation WHERE invite_joueur_id = $1', [joueur])).rowCount === 1;
                return refuser(ne ? 'deja_repondu' : 'lien_expire');
              }
              defi = await lireLeLien(c, neuf);
              if (defi === null) throw new Error('cercle de démonstration illisible');
              await finirLeDefi(c, joueur);
            } else if (!defi.lie) {
              const refus = await lier(c, joueur, defi.empreinte);
              if (refus !== null) return refuser(refus);
              // Le joueur provisoire n'a plus besoin de son défi en cours : le lien est à lui. Le compte en garde un,
              // neuf, qui remplace un défi plus ancien et échu (un seul défi à la fois).
              await finirLeDefi(c, joueur);
              if (premier) await c.query('INSERT INTO defi_en_cours (joueur_id, empreinte_jeton) VALUES ($1, $2)', [joueur, defi.empreinte]);
            }
            if (reprise === null && !(await enregistrer(c, joueur, t.id, mienne))) return refuser('deja_repondu');
            if (compte) {
              const avance = await c.query('UPDATE defi_en_cours SET faits = faits + 1 WHERE joueur_id = $1 AND faits = $2', [joueur, faits]);
              if ((avance.rowCount ?? 0) !== 1) return refuser('deja_repondu');
            }
            return reveler(c, defi, t, (faits + 1) as 1 | 2 | 3, mienne, e.pari);
          }, hJeton === undefined ? {} : { jeton: hJeton });
          return { donnees: r };
        } catch (err) {
          if (err instanceof Refus) return { erreur: err.code as Code };
          throw err;
        }
      },
    },

    'GET /api/entree/bilan': {
      lire: rien,
      async traiter(ctx) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        const r = await commeLeJoueur(d.pools.jeu, ctx, async (c): Promise<BilanEntree | null> => {
          const joueur = ctx.session.joueur;
          let defi: Defi | null;
          let faits: number;
          if (ctx.session.etat === 'provisoire') {
            defi = await defiProvisoire(c, joueur);
            faits = defi === null ? 0 : (await reponsesDEntree(c, joueur, defi.textes)).size;
          } else {
            const dc = await defiDuCompte(c, joueur);
            defi = dc;
            faits = dc?.faits ?? 0;
          }
          if (defi === null || faits < 3) return null;

          // Le portrait du joueur, toutes ses réponses (un joueur provisoire n'a que ses trois réponses d'entrée) : les
          // curseurs des tensions que le défi a touchées, dans l'ordre de Moi (règle 19), et la barre (règle 18). Le
          // calcul est celui de Moi (../portrait-du-joueur.ts, « Moi, réduit », 23 décembre 2026).
          const { portrait: p, reponses } = await portraitDuJoueur(c, cleReponses(), joueur);
          const touchees = new Set([...(await lireTextes(c, defi.textes)).values()].map((t) => t.tension));
          const sous: Partial<Record<CodeTension, Curseur>> = {};
          for (const x of touchees) sous[x] = p[x];
          const curseurs = ordreMoi(sous).map((x) => curseurAffiche(x, p[x]));
          const b = barreDuPortrait(reponses);
          const barre = b.pleine ? null : { crans: b.crans, total: b.sur };
          if (defi.sorte === 'createur') return { mode: 'createur', curseurs, barre };
          if (defi.invitant === null || defi.score === null) return null;
          return { mode: 'invite', curseurs, barre, autre: defi.invitant, ...formeDuBilan(defi.score) };
        });
        return r === null ? { erreur: 'etape_incorrecte' } : { donnees: r };
      },
    },
  };
  return { table, parcoursProvisoire };
}

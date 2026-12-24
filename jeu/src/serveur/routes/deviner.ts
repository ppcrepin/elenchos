// Deviner (CONTRAT.md, 2.8, « Deviner » ; règles 3, 4, 8 à 11 ; R3, R4, R8, R10 ; D-011, D-024, D-038, D-052, D-065
// point 1). Travail 2-5 : seul auteur de ce fichier pendant l'étape 2. Le moteur des règles (src/regles/) fait les
// calculs ; ce module les branche sur la base, et ne réécrit aucune règle.
//
// Routes servies : `POST /api/deviner/ouvrir`, `/poser`, `/pourquoi`, `/passer`, `/valider`, `POST /api/geste`.
// Partie fournie à `GET /api/aujourdhui` (aujourdhui.ts) : `partie`, la manche à jouer et le repère de Deviner.
// Fonction fournie à Répondre (2-6) : `rejugerApresUnRetard`, à l'acceptation d'une réponse en retard.
// Accroche fournie aux départs (2-9 « Tout effacer », 2-14 « Quitter ») : `avantDepart`, à appeler au nom du partant,
// sous le module du jeu, dans la transaction qui efface ses places, AVANT de les effacer. Le ménage n'a pas le droit
// d'écrire les comptes de la semaine (roles.ts) : « Tout effacer » efface donc d'abord les places du joueur dans une
// transaction du jeu (`avantDepart`, puis `DELETE FROM membre WHERE joueur_id = …`, que la base permet au joueur pour
// les siennes), puis le joueur lui-même par le ménage (src/base/effacement.ts). Un compte effacé pour inactivité n'a
// plus de manche du jour : rien à retirer.
//
// LA JOURNÉE D'UN JOUEUR QUI DEVINE, pendant le jour de jeu d (de 18h la veille à 18h ; CONTRAT.md, partie 3) :
// - il devine les réponses au texte du jour d − 1, fermé à 18h la veille, dans chacun de ses cercles éveillés, une manche
//   par cercle, dans l'ordre où il y est entré (règle 3) ;
// - le plan du jour (quelles cartes, quels visages) est celui du moteur, `servirLaJournee` : R8 (un proche partagé n'est
//   servi, et proposé, qu'une fois par jour), R3 (dès quatre réponses possibles, deux parmi les plus inattendues, et une
//   au hasard), R4 (jamais deux réponses identiques ensemble si une autre peut prendre la place), la carte « qui et
//   pourquoi » tirée au sort parmi celles qui ont une raison, et toujours en dernier (règle 9, D-038), un membre arrivé
//   après la fermeture du texte jamais proposé (D-052). Le plan se recalcule à chaque demande, avec le même tirage : il
//   ne dépend que de la graine (un secret du serveur, P-26) et de clés faites des identifiants (tirage.ts) ;
// - une manche n'existe qu'à l'ouverture de son écran (`POST /api/deviner/ouvrir`, R10) : ses cartes sont alors tirées,
//   avec les curseurs des auteurs tels que le joueur peut les voir (règle 19, lecture A), et écrites une fois pour
//   toutes, chacune avec un numéro tiré au hasard (P-26). Les visages proposés ne sont pas gardés : ils se recalculent
//   (un départ retire un visage, règle 4) ;
// - chaque geste est jugé tout de suite, comme le dit CONTRAT.md (partie 3 : « rien ne se calcule à 18h pile ») : le
//   verdict de chaque carte de la manche est écrit, et les comptes de la semaine (`compte_semaine`) et du texte
//   (`compte_texte_cercle`) suivent, dans la même transaction, par différence entre l'apport de la manche avant le geste
//   et son apport après. L'apport d'une manche est ce qu'elle donnerait si 18h sonnait maintenant : une carte vide est
//   passée (règle 10). Une réponse en retard acceptée (18h00 à 18h10) fait rejuger, dans sa transaction, les manches
//   déjà ouvertes sur son texte dans les cercles de son auteur, validées ou non (`rejugerApresUnRetard`, appelée par
//   Répondre ; lecture de Game design, etape2-lectures-gd.md, 2-5 lecture 7) : aucun verdict écrit ne diffère de la
//   règle 11 jugée avec toutes les réponses ;
// - 18h ferme la manche telle qu'elle est : un geste arrivé à 18:00:00 sur une carte de la veille reçoit `manche_fermee`.
//
// LE VERDICT ÉCRIT SUR CHAQUE CARTE (pour 2-7) : `juste`, `juste_et_raison`, `jumeau`, `jumeau_et_raison`, `faux` ou
// `passe` (carte vide ou passée) ; NULL pour une carte vidée par un départ avant 18h (déclencheur membre_avant_depart),
// qui ne compte ni comme une passe ni contre Le Sans-Faute. Avec deux cartes identiques servies ensemble, le verdict est
// déjà celui de la redistribution (R4, règle 11 : `redistribuer`).
//
// LES COMPTES DE LA SEMAINE (pour 2-7 et les titres) : la semaine d'une manche est celle de son jour de jeu (le dimanche
// qui la clôt). Pour le joueur qui devine : `points` (justes et jumeaux), `raisons_trouvees` (R5), `erreurs_faites`,
// `passes_faites` (passes qui comptent contre Le Sans-Faute), `jours_avec_cartes` (une manche ouverte qui a des cartes).
// Pour l'auteur de chaque carte, après redistribution : `tentatives_subies` (passes exclues), `erreurs_subies` (un jumeau
// n'en est jamais une). Pour le texte, dans le cercle : `attributions` (passes exclues), `fausses`. `textes_repondus` est
// à 2-6.
//
// Lectures tranchées ici (proposées, à relire par Game design) :
// - « éveillé » (règle 5, la pause et le sommeil) : le jugement de 18h la veille, que tient ../eveil.ts (lot 2 du jeu
//   entier) : au moins trois membres hors pause parmi ceux arrivés avant la fermeture du texte d − 1 (le décor des
//   journées de regles.md : « Amis », créé le mercredi, n'a sa première manche que le jeudi). Il se fige dans la ligne
//   de `journee_cercle` à la première lecture d'Aujourd'hui à partir de 18h11, à l'ouverture d'une manche, et juste
//   avant un départ (`avantDepart`). Une manche déjà ouverte reste jouable même si un départ fait passer le cercle sous
//   trois membres dans la journée ;
// - une manche ouverte dont un départ a retiré toutes les cartes n'a plus rien à jouer : elle est sautée (« rien »), ou
//   « fait » si elle était validée ;
// - si les cercles du joueur changent dans la journée (il rejoint un cercle, un proche en quitte un), le plan peut
//   changer : un proche dont une carte est déjà écrite dans une manche ouverte n'est ni servi ni proposé ailleurs ce
//   jour-là, et il reste proposé dans la manche de sa carte (« une fois par jour », R8) ;
// - `POST /api/deviner/ouvrir` prend le verrou du cercle avant de lire la journée, comme « Quitter » et l'entrée
//   (lot 7, constat 5) : une manche ne se tire jamais avec un proche en train de partir. Les autres gestes tiennent la
//   manche (`FOR UPDATE`), que le départ prend aussi. « Tout effacer » prend lui aussi le verrou de chacun de ses
//   cercles, en ordre croissant, dès son premier temps (reglages.ts, src/base/effacement.ts) : une manche ne se tire
//   pas non plus avec un joueur en train de tout effacer ;
// - `POST /api/deviner/ouvrir` est sans effet sur une manche déjà ouverte (deux appareils, un renvoi). `/valider` sur un
//   cercle dont la manche du jour n'existe pas répond `manche_fermee` si la manche de la veille existait (l'écran est
//   resté sur la veille), `introuvable` sinon ; il n'ouvre jamais une manche qui ne s'est pas affichée (R10) ;
// - le « pourquoi » sur une carte qui n'est pas la carte « qui et pourquoi » répond `carte_inconnue` (l'écran ne permet
//   pas ce geste ; le contrat ne donne pas d'autre erreur à cette route).

import { randomUUID } from 'node:crypto';
import type pg from 'pg';
import {
  GESTES, type Aujourdhui, type CarteADeviner, type CercleCourt, type EtapeDeviner, type Geste as GesteContrat, type Repere,
  type Visage,
} from '../../contrat.ts';
import { ajouterCompteur } from '../../base/totaux.ts';
import {
  appliquerDepart, appliquerGeste, creerTirage, jourDeJeu as jourDuMoteur, redistribuer, revelerManche,
  servirLaJournee, type CarteEnJeu, type CarteServie, type CercleDuJour, type Curseur, type EtatManche, type Geste,
  type Hasard, type Jour, type MancheServie, type RangRaison, type RefusGeste, type ReponseDuJour,
  type ReponseMoteur, type TexteMoteur, type Verdict,
} from '../../regles/index.ts';
import { chiffrerPourquoi, dechiffrerPourquoi, dechiffrerReponse, deriverCle } from '../crypto.ts';
import { eveilsDuJour, figerAvantDepart, figerLesEveils } from '../eveil.ts';
import { ajouterJours, dimancheDeLaSemaine, jourDeDateISO, jourDeJeu } from '../horloge.ts';
import { portraitsVus } from '../portrait-du-joueur.ts';
import { champsExacts, PasEncoreConstruit, type Contexte } from '../routeur.ts';
import { raisonsAffichees, texteCourt, texteDuJour, texteMoteur, type TexteGarde } from '../textes.ts';
import { avecSession, commeLeJoueur, type ContexteAvecSession } from '../transaction.ts';
import type { LireAujourdhui, PartieDeviner, ResultatDeviner } from './aujourdhui.ts';
import type { DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';


// --- Les formes reçues -------------------------------------------------------------------------------------------

/** Un numéro tiré par le serveur, tel que l'application le renvoie (cercle, carte, membre). */
const NUMERO = /^[A-Za-z0-9_-]{1,64}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const estNumero = (v: unknown): v is string => typeof v === 'string' && NUMERO.test(v);

// --- Ce que la base garde, lu pour une journée -----------------------------------------------------------------------

type MembreLu = { readonly membre: string; readonly joueur: string; readonly pseudo: string; readonly rond: string; readonly jourArrivee: Jour };
type CercleLu = {
  readonly id: string;
  readonly nom: string;
  /** Ma place dans ce cercle. */
  readonly moi: string;
  /** Les membres actuels, dans l'ordre d'arrivée. */
  readonly membres: readonly MembreLu[];
  readonly eveille: boolean;
};
type CarteLue = {
  readonly id: string;
  readonly ordre: number;
  readonly auteur: string; // membre
  readonly cachee: boolean;
  readonly visage: string | null; // membre
  readonly pourquoi: Buffer | null;
  readonly passee: boolean;
  readonly videe: boolean;
  readonly verdict: Verdict | null;
};
type MancheLue = { readonly id: string; readonly cercle: string; readonly validee: boolean; readonly cartes: readonly CarteLue[] };

/** Tout ce qu'il faut pour la journée d'un joueur qui devine, lu dans sa transaction. */
type Journee = {
  readonly maintenant: Date; // l'heure déclarée de la demande, d'où viennent `jour` et `D`
  readonly jour: string; // jour de jeu en cours (DateCivile)
  readonly D: Jour;
  readonly moi: string; // joueur
  readonly texte: TexteGarde | null; // le texte de la veille
  readonly moteur: TexteMoteur | null;
  readonly cercles: readonly CercleLu[]; // ordre d'entrée
  /** Les réponses des personnes de mes cercles au texte de la veille (retard compris), par joueur. */
  readonly reponses: ReadonlyMap<string, ReponseDuJour>;
  readonly manches: ReadonlyMap<string, MancheLue>; // par cercle, les manches ouvertes aujourd'hui
};

function reponseMoteur(position: number, raison: number): ReponseMoteur {
  return { niveau: position as ReponseMoteur['niveau'], raison: raison === 0 ? 'aucune' : (raison as RangRaison) };
}

const jourMoteurDe = (instant: Date): Jour => jourDuMoteur(instant.getTime());

async function lireJournee(c: pg.ClientBase, cle: Buffer, joueur: string, maintenant: Date): Promise<Journee> {
  const jour = jourDeJeu(maintenant);
  const D = jourDeDateISO(jour);
  const hier = ajouterJours(jour, -1);
  const places = (await c.query<{ membre: string; cercle: string; nom: string | null }>(
    `SELECT m.id AS membre, m.cercle_id AS cercle, c.intitule AS nom FROM membre m JOIN cercle c ON c.id = m.cercle_id
      WHERE m.joueur_id = $1 ORDER BY m.arrive_le, m.id`, [joueur])).rows;
  const ids = places.map((p) => p.cercle);
  const membres = (await c.query<{ membre: string; cercle: string; joueur: string; pseudo: string | null; rond: string; arrive: Date }>(
    `SELECT m.id AS membre, m.cercle_id AS cercle, m.joueur_id AS joueur, j.pseudo, m.rond, m.arrive_le AS arrive
       FROM membre m JOIN joueur j ON j.id = m.joueur_id WHERE m.cercle_id = ANY ($1::uuid[]) ORDER BY m.arrive_le, m.id`,
    [ids])).rows;
  // L'éveil du jour (règle 5) : la ligne figée, sinon le jugement calculé ici, sans rien écrire (../eveil.ts).
  const eveils = await eveilsDuJour(c, ids, jour, maintenant, false);
  const cercles: CercleLu[] = places.map((p) => {
    const ms = membres.filter((m) => m.cercle === p.cercle).map((m): MembreLu => ({
      membre: m.membre, joueur: m.joueur, pseudo: m.pseudo ?? '', rond: m.rond, jourArrivee: jourMoteurDe(m.arrive),
    }));
    return { id: p.cercle, nom: p.nom ?? '', moi: p.membre, membres: ms, eveille: eveils.get(p.cercle) ?? false };
  });

  const texte = await texteDuJour(c, hier);
  const reponses = new Map<string, ReponseDuJour>();
  if (texte !== null) {
    const personnes = [...new Set(membres.map((m) => m.joueur))];
    const lignes = (await c.query<{ joueur: string; chiffre: Buffer; en_retard: boolean }>(
      'SELECT joueur_id AS joueur, chiffre, en_retard FROM reponse WHERE texte_id = $1 AND joueur_id = ANY ($2::uuid[])',
      [texte.id, personnes])).rows;
    for (const l of lignes) {
      const r = dechiffrerReponse(cle, l.joueur, texte.id, l.chiffre);
      if (r === null) throw new Error('deviner : une réponse ne s’ouvre pas');
      reponses.set(l.joueur, { reponse: reponseMoteur(r.position, r.raison), tardive: l.en_retard });
    }
  }

  const manches = new Map<string, MancheLue>();
  const lues = (await c.query<{ id: string; cercle: string; validee: boolean }>(
    'SELECT id, cercle_id AS cercle, validee FROM manche WHERE devineur_membre_id = ANY ($1::uuid[]) AND jour = $2',
    [places.map((p) => p.membre), jour])).rows;
  if (lues.length > 0) {
    const cartes = (await c.query<{
      id: string; manche: string; ordre: number; auteur: string; cachee: boolean; visage: string | null; pourquoi: Buffer | null;
      passee: boolean; videe: boolean; verdict: Verdict | null;
    }>(
      `SELECT id, manche_id AS manche, ordre, auteur_membre_id AS auteur, qui_et_pourquoi AS cachee, visage_membre_id AS visage,
              pourquoi, passee, videe_par_depart AS videe, verdict
         FROM carte WHERE manche_id = ANY ($1::uuid[]) ORDER BY ordre`, [lues.map((m) => m.id)])).rows;
    // Une carte dont la réponse n'est plus là (son auteur l'a effacée sans quitter le cercle) sort de la manche, comme au
    // départ de son auteur (règle 4) : elle ne bloque jamais la manche des autres.
    const joueurDe = new Map(membres.map((m) => [m.membre, m.joueur]));
    for (const m of lues) {
      manches.set(m.cercle, {
        id: m.id, cercle: m.cercle, validee: m.validee,
        cartes: cartes.filter((k) => k.manche === m.id && reponses.has(joueurDe.get(k.auteur) ?? '')),
      });
    }
  }
  return { maintenant, jour, D, moi: joueur, texte, moteur: texte === null ? null : texteMoteur(texte), cercles, reponses, manches };
}

/** Les curseurs des auteurs possibles sur la tension du texte, tels que le joueur qui devine les voit pendant le jour D
 *  (règle 19, lecture A : l'entrée et les réponses déjà révélées, jusqu'au texte du jour D − 2). C'est la lecture du
 *  Cercle et de l'écran d'un proche (`portraitsVus`, ../portrait-du-joueur.ts), pour que R3 compte avec le même curseur
 *  que celui qu'on voit sous la barre (règle 8 ; revue du lot 4, constat 5 ; intégration 2). Une réponse ne touche que
 *  la tension de son texte (règle 17) : prendre celle du texte d'hier dans le portrait entier, c'est le curseur que
 *  lisait l'ancienne requête, bornée à cette tension. */
async function lireCurseursVus(c: pg.ClientBase, cle: Buffer, j: Journee, personnes: readonly string[]): Promise<Map<string, Curseur>> {
  const vus = new Map<string, Curseur>();
  if (j.moteur === null || personnes.length === 0) return vus;
  const portraits = await portraitsVus(c, cle, personnes, j.maintenant);
  for (const p of personnes) {
    const portrait = portraits.get(p);
    if (portrait === undefined) throw new Error('deviner : un auteur possible sans portrait vu');
    vus.set(p, portrait[j.moteur.tension]);
  }
  return vus;
}

// --- Le plan du jour, recomposé avec ce qui est déjà écrit ---------------------------------------------------------

type VueManche = {
  readonly cercle: CercleLu;
  /** `endormi` : pas de manche (règle 5) ; `rien` : rien à deviner dans ce cercle aujourd'hui ; `cartes` : une manche. */
  readonly statut: 'endormi' | 'rien' | 'cartes';
  /** Les cartes du plan (pour une manche pas encore ouverte). */
  readonly plan: readonly CarteServie[];
  /** Les visages proposés, par joueur, dans l'ordre d'arrivée. */
  readonly visages: readonly string[];
  readonly lue: MancheLue | null;
  /** Les réponses possibles de ce cercle après R8 (pour lire leurs curseurs à l'ouverture). */
  readonly possibles: readonly string[];
};

function membreDe(cercle: CercleLu, joueur: string): MembreLu {
  const m = cercle.membres.find((x) => x.joueur === joueur);
  if (!m) throw new Error('deviner : membre introuvable');
  return m;
}
function joueurDuMembre(cercle: CercleLu, membre: string): string | null {
  return cercle.membres.find((x) => x.membre === membre)?.joueur ?? null;
}

/** Le plan du moteur (`servirLaJournee`), puis ce qui est déjà écrit : les cartes d'une manche ouverte sont les siennes,
 *  et un proche dont une carte est déjà écrite n'est ni servi ni proposé dans un autre cercle ce jour-là. */
function composer(j: Journee, hasard: Hasard, curseursVus: ReadonlyMap<string, Curseur> = new Map()): VueManche[] {
  if (j.moteur === null) {
    return j.cercles.map((cercle) => ({ cercle, statut: cercle.eveille ? 'rien' : 'endormi', plan: [], visages: [], lue: j.manches.get(cercle.id) ?? null, possibles: [] }));
  }
  const cerclesMoteur: CercleDuJour[] = j.cercles.map((c) => ({
    id: c.id, membres: c.membres.map((m) => ({ id: m.joueur, jourArrivee: m.jourArrivee })),
    // Une manche déjà ouverte reste jouable (lecture tranchée en tête de fichier).
    eveille: c.eveille || j.manches.has(c.id),
  }));
  const plan: MancheServie[] = servirLaJournee({
    devineur: j.moi, jour: j.D, texte: j.moteur, cercles: cerclesMoteur, reponses: j.reponses, curseursVus, hasard,
  });
  // Les auteurs déjà écrits, par joueur : le cercle de leur carte.
  const ecrits = new Map<string, string>();
  for (const c of j.cercles) {
    const m = j.manches.get(c.id);
    for (const k of m?.cartes ?? []) {
      const p = joueurDuMembre(c, k.auteur);
      if (p !== null) ecrits.set(p, c.id);
    }
  }
  const ailleurs = (p: string, cercle: string): boolean => {
    const ou = ecrits.get(p);
    return ou !== undefined && ou !== cercle;
  };
  return j.cercles.map((cercle, i): VueManche => {
    const s = plan[i] as MancheServie;
    const lue = j.manches.get(cercle.id) ?? null;
    const proposables = new Set(cercle.membres.filter((m) => m.joueur !== j.moi && m.jourArrivee <= j.D - 1).map((m) => m.joueur));
    const auteursIci = (lue?.cartes ?? []).map((k) => joueurDuMembre(cercle, k.auteur)).filter((p): p is string => p !== null);
    const visages = cercle.membres.map((m) => m.joueur)
      .filter((p) => (s.visages.includes(p) || (auteursIci.includes(p) && proposables.has(p))) && !ailleurs(p, cercle.id));
    const possibles = [...(s.detail?.possibles.keys() ?? [])].filter((p) => !ailleurs(p, cercle.id));
    if (lue !== null) {
      return { cercle, statut: lue.cartes.length > 0 ? 'cartes' : 'rien', plan: [], visages, lue, possibles };
    }
    if (s.statut === 'endormi') return { cercle, statut: 'endormi', plan: [], visages: [], lue: null, possibles: [] };
    const cartes = s.cartes.filter((k) => !ailleurs(k.auteur, cercle.id));
    return { cercle, statut: cartes.length > 0 ? 'cartes' : 'rien', plan: cartes, visages, lue: null, possibles };
  });
}

// --- L'apport d'une manche aux comptes de la semaine ---------------------------------------------------------------

/** Une carte telle que les comptes la lisent : son auteur servi, sa réponse, le visage posé, son verdict. */
type CarteComptee = { readonly auteur: string; readonly reponse: ReponseMoteur; readonly designe: string | null; readonly verdict: Verdict | null; readonly videe: boolean };

type Apport = {
  points: number; raisons: number; erreurs: number; passes: number; jours: number;
  /** Par auteur compté (après redistribution, R4) : tentatives (passes exclues) et erreurs. */
  auteurs: Map<string, { tentatives: number; erreurs: number }>;
  attributions: number; fausses: number;
};

const juste = (v: Verdict): boolean => v === 'juste' || v === 'juste_et_raison' || v === 'jumeau' || v === 'jumeau_et_raison';

/** Ce que la manche donnerait si 18h sonnait maintenant : une carte vide est passée ; une carte vidée par un départ ne
 *  compte ni comme une passe ni contre Le Sans-Faute (règle 4). */
export function apportDeLaManche(cartes: readonly CarteComptee[], ordreArrivee: readonly string[]): Apport {
  const a: Apport = { points: 0, raisons: 0, erreurs: 0, passes: 0, jours: cartes.length > 0 ? 1 : 0, auteurs: new Map(), attributions: 0, fausses: 0 };
  const comptes = redistribuer(cartes.map((k) => ({ auteur: k.auteur, reponse: k.reponse, designe: k.designe })), ordreArrivee);
  cartes.forEach((k, i) => {
    const v = k.verdict ?? 'passe';
    if (v === 'passe') {
      if (!k.videe) a.passes += 1;
      return;
    }
    const auteur = comptes[i] as string;
    const x = a.auteurs.get(auteur) ?? { tentatives: 0, erreurs: 0 };
    x.tentatives += 1;
    a.attributions += 1;
    if (juste(v)) {
      a.points += 1;
      if (v.endsWith('_et_raison')) a.raisons += 1;
    } else {
      a.erreurs += 1;
      a.fausses += 1;
      x.erreurs += 1;
    }
    a.auteurs.set(auteur, x);
  });
  return a;
}

const VIDE: Apport = { points: 0, raisons: 0, erreurs: 0, passes: 0, jours: 0, auteurs: new Map(), attributions: 0, fausses: 0 };

/** Ajoute aux comptes la différence `apres − avant`, au plus petit (une ligne n'est touchée que si elle change). Les
 *  comptes ne descendent jamais sous zéro (filet : la base le refuserait, et le geste échouerait). */
async function ajouterLaDifference(c: pg.ClientBase, m: {
  cercle: CercleLu; devineur: string | null; semaine: string; texte: string; avant: Apport; apres: Apport;
}): Promise<void> {
  const { avant, apres } = m;
  const d = {
    points: apres.points - avant.points, raisons: apres.raisons - avant.raisons, erreurs: apres.erreurs - avant.erreurs,
    passes: apres.passes - avant.passes, jours: apres.jours - avant.jours,
  };
  if (m.devineur !== null && Object.values(d).some((x) => x !== 0)) {
    await c.query(
      `INSERT INTO compte_semaine (cercle_id, membre_id, semaine, points, raisons_trouvees, erreurs_faites, passes_faites, jours_avec_cartes)
       VALUES ($1, $2, $3, GREATEST(0, $4), GREATEST(0, $5), GREATEST(0, $6), GREATEST(0, $7), GREATEST(0, $8))
       ON CONFLICT (membre_id, semaine) DO UPDATE SET
         points = GREATEST(0, compte_semaine.points + $4), raisons_trouvees = GREATEST(0, compte_semaine.raisons_trouvees + $5),
         erreurs_faites = GREATEST(0, compte_semaine.erreurs_faites + $6), passes_faites = GREATEST(0, compte_semaine.passes_faites + $7),
         jours_avec_cartes = GREATEST(0, compte_semaine.jours_avec_cartes + $8)`,
      [m.cercle.id, m.devineur, m.semaine, d.points, d.raisons, d.erreurs, d.passes, d.jours]);
  }
  for (const auteur of new Set([...avant.auteurs.keys(), ...apres.auteurs.keys()])) {
    const x = apres.auteurs.get(auteur) ?? { tentatives: 0, erreurs: 0 };
    const y = avant.auteurs.get(auteur) ?? { tentatives: 0, erreurs: 0 };
    const dt = x.tentatives - y.tentatives;
    const de = x.erreurs - y.erreurs;
    const membre = m.cercle.membres.find((z) => z.joueur === auteur)?.membre;
    if ((dt === 0 && de === 0) || membre === undefined) continue;
    await c.query(
      `INSERT INTO compte_semaine (cercle_id, membre_id, semaine, tentatives_subies, erreurs_subies)
       VALUES ($1, $2, $3, GREATEST(0, $4), GREATEST(0, $5))
       ON CONFLICT (membre_id, semaine) DO UPDATE SET
         tentatives_subies = GREATEST(0, compte_semaine.tentatives_subies + $4), erreurs_subies = GREATEST(0, compte_semaine.erreurs_subies + $5)`,
      [m.cercle.id, membre, m.semaine, dt, de]);
  }
  const da = apres.attributions - avant.attributions;
  const df = apres.fausses - avant.fausses;
  if (da !== 0 || df !== 0) {
    await c.query(
      `INSERT INTO compte_texte_cercle (cercle_id, texte_id, attributions, fausses) VALUES ($1, $2, GREATEST(0, $3), GREATEST(0, $4))
       ON CONFLICT (cercle_id, texte_id) DO UPDATE SET
         attributions = GREATEST(0, compte_texte_cercle.attributions + $3), fausses = GREATEST(0, compte_texte_cercle.fausses + $4)`,
      [m.cercle.id, m.texte, da, df]);
  }
}

// --- Une réponse en retard : les manches déjà ouvertes sont rejugées ------------------------------------------------

/**
 * Une réponse en retard vient d'être acceptée (de 18h00 à 18h10, règle 6 ; `POST /api/repondre`, 2-6) : dans la même
 * transaction, les manches déjà ouvertes sur ce texte, aujourd'hui, dans les cercles de son auteur, sont rejugées,
 * validées ou non. Le principe : aucun verdict écrit ne diffère de celui que donne la règle 11 à 18h, une fois connues
 * toutes les réponses au texte, retard compris (lecture de Game design, etape2-lectures-gd.md, 2-5 lecture 7 ; D-024).
 * « Valider » fige les gestes du joueur, pas le jugement.
 *
 * Exemple (inventé) : Marie ouvre sa manche à 18h02 et pose Inès sur la carte « Défavorable · R3 » d'Hugo : c'est faux,
 * Inès n'a pas répondu. À 18h04, la réponse en retard d'Inès arrive, « Défavorable · R3 » : la carte devient un jumeau,
 * et les comptes suivent (Marie y gagne un point, Hugo n'a plus subi d'erreur, le texte une attribution fausse de moins).
 *
 * Ce qui est rejugé : les verdicts, puis les comptes de la semaine et du texte, par différence, comme au geste
 * (`ajouterLaDifference`). Le hasard de la manche n'est pas gardé en base : rien d'autre à refaire. Une réponse en retard
 * n'est jamais servie (règle 6) : les cartes et les visages ne changent pas ; seul un visage posé sur une carte de même
 * réponse peut changer de verdict, d'un faux vers un jumeau, jamais l'inverse.
 *
 * Le cloisonnement (P-25) : tout se lit et s'écrit au nom de l'auteur de la réponse, dans ses seuls cercles, comme la base
 * le permet à tout membre (manches, cartes et comptes d'un cercle : migration 0002) ; rien d'un autre cercle n'est lu,
 * et rien de ce qui est rejugé ne revient dans la réponse qu'il reçoit. Les manches sont verrouillées comme pour un geste,
 * dans un ordre fixe : un geste de Deviner en même temps attend, puis relit les verdicts rejugés.
 *
 * Rend le nombre de cartes dont le verdict a changé (pour les tests ; le journal n'en reçoit rien).
 */
export async function rejugerApresUnRetard(c: pg.ClientBase, cle: Buffer, joueur: string, texte: string, maintenant: Date): Promise<number> {
  const jour = jourDeJeu(maintenant);
  const D = jourDeDateISO(jour);
  const manches = (await c.query<{ id: string; cercle: string; devineur: string; validee: boolean }>(
    `SELECT m.id, m.cercle_id AS cercle, m.devineur_membre_id AS devineur, m.validee FROM manche m
      WHERE m.jour = $2 AND m.texte_id = $3
        AND m.cercle_id IN (SELECT cercle_id FROM membre WHERE joueur_id = $1)
        AND m.devineur_membre_id NOT IN (SELECT id FROM membre WHERE joueur_id = $1)
      ORDER BY m.id FOR UPDATE`, [joueur, jour, texte])).rows;
  let changees = 0;
  for (const cercle of [...new Set(manches.map((m) => m.cercle))]) {
    const membres = (await c.query<{ membre: string; joueur: string; arrive: Date }>(
      'SELECT id AS membre, joueur_id AS joueur, arrive_le AS arrive FROM membre WHERE cercle_id = $1 ORDER BY arrive_le, id', [cercle])).rows;
    const lu: CercleLu = {
      id: cercle, nom: '', moi: '', eveille: true,
      membres: membres.map((m) => ({ membre: m.membre, joueur: m.joueur, pseudo: '', rond: '', jourArrivee: jourMoteurDe(m.arrive) })),
    };
    const reponses = new Map<string, ReponseMoteur>();
    const lignes = (await c.query<{ joueur: string; chiffre: Buffer }>(
      'SELECT joueur_id AS joueur, chiffre FROM reponse WHERE texte_id = $1 AND joueur_id = ANY ($2::uuid[])',
      [texte, membres.map((m) => m.joueur)])).rows;
    for (const l of lignes) {
      const r = dechiffrerReponse(cle, l.joueur, texte, l.chiffre);
      if (r === null) throw new Error('deviner : une réponse ne s’ouvre pas');
      reponses.set(l.joueur, reponseMoteur(r.position, r.raison));
    }
    const ordre = ordreArrivee(lu);
    for (const m of manches.filter((x) => x.cercle === cercle)) {
      const devineur = joueurDuMembre(lu, m.devineur);
      if (devineur === null) continue;
      const cartes = (await c.query<{
        id: string; auteur: string; cachee: boolean; visage: string | null; pourquoi: Buffer | null; passee: boolean; videe: boolean; verdict: Verdict | null;
      }>(
        `SELECT id, auteur_membre_id AS auteur, qui_et_pourquoi AS cachee, visage_membre_id AS visage, pourquoi, passee,
                videe_par_depart AS videe, verdict FROM carte WHERE manche_id = $1 ORDER BY ordre`, [m.id])).rows
        // Comme Deviner : une carte dont la réponse n'est plus là sort de la manche (lireJournee).
        .filter((k) => reponses.has(joueurDuMembre(lu, k.auteur) ?? ''));
      if (cartes.length === 0) continue;
      const etat: EtatManche = {
        cercle, ouverte: true, validee: m.validee, visages: [],
        cartes: cartes.map((k): CarteEnJeu => {
          const auteur = joueurDuMembre(lu, k.auteur) as string;
          return {
            auteur, reponse: reponses.get(auteur) as ReponseMoteur, cachee: k.cachee,
            visage: k.visage === null ? null : joueurDuMembre(lu, k.visage), passee: k.passee, videeParDepart: k.videe,
            pourquoi: k.pourquoi === null ? null : dechiffrerPourquoi(cle, k.id, k.pourquoi),
          };
        }),
      };
      // Les verdicts de la règle 11, avec toutes les réponses du cercle (la même lecture que `verdictsDe`).
      const r = revelerManche({ etat, jour: D, texte, devineur, reponses, ordreArrivee: ordre });
      const nouveaux = etat.cartes.map((k, i) => (k.videeParDepart && k.visage === null ? null : (r.cartes[i]?.verdict ?? 'passe')));
      if (nouveaux.every((v, i) => v === (cartes[i] as { verdict: Verdict | null }).verdict)) continue;
      for (const [i, k] of cartes.entries()) {
        if (nouveaux[i] === k.verdict) continue;
        await c.query('UPDATE carte SET verdict = $2 WHERE id = $1', [k.id, nouveaux[i] ?? null]);
        changees += 1;
      }
      const lues = (verdicts: readonly (Verdict | null)[]): CarteComptee[] => etat.cartes.map((k, i) => ({
        auteur: k.auteur, reponse: k.reponse, designe: k.visage, verdict: verdicts[i] ?? null, videe: k.videeParDepart,
      }));
      await ajouterLaDifference(c, {
        cercle: lu, devineur: m.devineur, semaine: dimancheDeLaSemaine(jour), texte,
        avant: apportDeLaManche(lues(cartes.map((k) => k.verdict)), ordre), apres: apportDeLaManche(lues(nouveaux), ordre),
      });
    }
  }
  return changees;
}

// --- La manche, entre la base et le moteur -------------------------------------------------------------------------

/** L'état d'une manche ouverte pour le moteur (identifiants : les joueurs). */
function etatDeLaManche(cle: Buffer, j: Journee, v: VueManche): EtatManche {
  const lue = v.lue as MancheLue;
  return {
    cercle: v.cercle.id,
    cartes: lue.cartes.map((k): CarteEnJeu => {
      const auteur = joueurDuMembre(v.cercle, k.auteur) as string;
      const r = j.reponses.get(auteur);
      if (r === undefined) throw new Error('deviner : la réponse d’une carte manque');
      const pourquoi = k.pourquoi === null ? null : dechiffrerPourquoi(cle, k.id, k.pourquoi);
      return {
        auteur, reponse: r.reponse, cachee: k.cachee, visage: k.visage === null ? null : joueurDuMembre(v.cercle, k.visage),
        pourquoi, passee: k.passee, videeParDepart: k.videe,
      };
    }),
    visages: v.visages, ouverte: true, validee: lue.validee,
  };
}

const ordreArrivee = (cercle: CercleLu): string[] => cercle.membres.map((m) => m.joueur);

function reponsesDuCercle(j: Journee, cercle: CercleLu): Map<string, ReponseMoteur> {
  const r = new Map<string, ReponseMoteur>();
  for (const m of cercle.membres) {
    const x = j.reponses.get(m.joueur);
    if (x !== undefined) r.set(m.joueur, x.reponse);
  }
  return r;
}

/** Les cartes d'une manche telles que les comptes les lisent, d'après ce qui est écrit (verdicts écrits). */
function comptees(j: Journee, v: VueManche): CarteComptee[] {
  const lue = v.lue as MancheLue;
  return lue.cartes.map((k) => {
    const auteur = joueurDuMembre(v.cercle, k.auteur) as string;
    return {
      auteur, reponse: (j.reponses.get(auteur) as ReponseDuJour).reponse,
      designe: k.visage === null ? null : joueurDuMembre(v.cercle, k.visage), verdict: k.verdict, videe: k.videe,
    };
  });
}

/** Les verdicts d'un état, jugés maintenant (règles 10 et 11 ; D-024 ; R4, R5). Une carte vidée par un départ et pas
 *  retouchée garde un verdict vide. */
function verdictsDe(j: Journee, v: VueManche, etat: EtatManche): (Verdict | null)[] {
  const r = revelerManche({
    etat, jour: j.D, texte: (j.texte as TexteGarde).id, devineur: j.moi, reponses: reponsesDuCercle(j, v.cercle),
    ordreArrivee: ordreArrivee(v.cercle),
  });
  return etat.cartes.map((k, i) => (k.videeParDepart && k.visage === null ? null : (r.cartes[i]?.verdict ?? 'passe')));
}

// --- Ce que voit le joueur -----------------------------------------------------------------------------------------

function visageDe(cercle: CercleLu, joueur: string): Visage {
  const m = membreDe(cercle, joueur);
  return { id: m.membre, pseudo: m.pseudo, rond: m.rond };
}

function etapeOuverte(cle: Buffer, j: Journee, v: VueManche, rang: number, total: number): EtapeDeviner {
  const t = j.texte as TexteGarde;
  const lue = v.lue as MancheLue;
  const raisons = raisonsAffichees(t);
  const cartes = lue.cartes.map((k): CarteADeviner => {
    const auteur = joueurDuMembre(v.cercle, k.auteur) as string;
    const r = (j.reponses.get(auteur) as ReponseDuJour).reponse;
    const raison: CarteADeviner['raison'] = k.cachee ? 'cachee' : r.raison === 'aucune' ? 'aucune' : (raisons[r.raison - 1] as CarteADeviner['raison']);
    return {
      id: k.id, position: r.niveau, raison, pose: k.visage,
      pourquoi: k.cachee && k.pourquoi !== null ? dechiffrerPourquoi(cle, k.id, k.pourquoi) : null, passee: k.passee,
    };
  });
  return {
    type: 'deviner', ouverte: true, cercle: { id: v.cercle.id, nom: v.cercle.nom }, rang, total, texteHier: texteCourt(t), cartes,
    proposes: v.visages.map((p) => visageDe(v.cercle, p)),
    raisonsHier: lue.cartes.some((k) => k.cachee) ? raisons : null,
  };
}

function resultat(cle: Buffer, j: Journee, vues: readonly VueManche[]): ResultatDeviner {
  const jouables = vues.filter((v) => v.statut === 'cartes');
  const total = jouables.length;
  const courante = jouables.find((v) => !(v.lue?.validee ?? false)) ?? null;
  let etape: EtapeDeviner | null = null;
  if (courante !== null) {
    const rang = jouables.indexOf(courante) + 1;
    const cercle: CercleCourt = { id: courante.cercle.id, nom: courante.cercle.nom };
    etape = courante.lue === null ? { type: 'deviner', ouverte: false, cercle, rang, total } : etapeOuverte(cle, j, courante, rang, total);
  }
  const faitSansCarte = vues.some((v) => v.statut === 'rien' && v.lue?.validee === true);
  const deviner: Repere['deviner'] = total === 0 ? (faitSansCarte ? 'fait' : 'rien') : courante === null ? 'fait' : 'en_cours';
  const visibles = vues.filter((v) => v.statut !== 'endormi');
  const cercles: Repere['cercles'] = visibles.length < 2 ? [] : visibles.map((v) => ({
    nom: v.cercle.nom,
    etat: v.statut === 'rien' ? (v.lue?.validee ? 'fait' : 'rien') : v.lue?.validee ? 'fait' : v === courante ? 'en_cours' : 'a_venir',
  }));
  return { etape, repere: { deviner, cercles } };
}

// --- Le module -----------------------------------------------------------------------------------------------------

/** Les refus du moteur, traduits en erreurs du contrat. */
const REFUS: Record<RefusGeste, 'deja_validee' | 'carte_inconnue' | 'visage_non_propose' | 'visage_deja_pose' | 'pourquoi_sans_visage'> = {
  deja_validee: 'deja_validee', carte_inconnue: 'carte_inconnue', visage_non_propose: 'visage_non_propose',
  visage_deja_pose: 'visage_deja_pose', pourquoi_sans_visage: 'pourquoi_sans_visage', pas_de_pourquoi_ici: 'carte_inconnue',
};

type Echec = { readonly erreur: 'manche_fermee' | 'deja_validee' | 'carte_inconnue' | 'visage_non_propose' | 'visage_deja_pose' | 'pourquoi_sans_visage' | 'introuvable' | 'etape_incorrecte' };
class Refus extends Error {
  readonly code: Echec['erreur'];
  constructor(code: Echec['erreur']) { super(code); this.code = code; }
}

export type OptionsDeviner = {
  /** Aujourd'hui, assemblé (aujourdhui.ts) : chaque geste de Deviner le rend. routes.ts le passe par une référence
   *  tardive, comme à Répondre (2-6). Absent, chaque geste répond `introuvable`. */
  readonly aujourdhui?: LireAujourdhui;
  /** Le tirage : par défaut, celui du serveur, dont la graine est tirée du secret de session (crypto.ts, « tirage »).
   *  Les tests des journées de regles.md donnent le leur, écrit d'avance. */
  readonly hasard?: Hasard;
};

export function creerDeviner(d: DependancesRoutes, o: OptionsDeviner = {}): {
  table: TableDuModule<'deviner'>;
  partie: PartieDeviner;
  /** L'accroche des départs : à appeler AVANT d'effacer la place (ou les places) du partant, dans la même transaction. */
  avantDepart(c: pg.ClientBase, joueur: string, maintenant: Date, cercles?: readonly string[]): Promise<void>;
} {
  const lireAujourdhui: LireAujourdhui = o.aujourdhui ?? (() => Promise.reject(new PasEncoreConstruit('Aujourd’hui')));
  let tirage: Hasard | null = o.hasard ?? null;
  const hasard = (): Hasard => {
    if (tirage !== null) return tirage;
    if (d.config.secretSession === null) throw new Error('deviner : secret de session absent');
    tirage = creerTirage(deriverCle(d.config.secretSession, 'tirage').toString('hex'));
    return tirage;
  };
  const cle = (): Buffer => {
    if (d.config.cleReponses === null) throw new Error('deviner : clé des réponses absente');
    return d.config.cleReponses;
  };

  /** La partie Deviner d'Aujourd'hui : une lecture, sans rien écrire. */
  const partie: PartieDeviner = async (c, ctx) => {
    const j = await lireJournee(c, cle(), ctx.session.joueur, ctx.maintenant);
    return resultat(cle(), j, composer(j, hasard()));
  };

  /** Ouvre la manche d'un cercle (R10) : tire ses cartes, une fois, avec les curseurs vus, et les écrit. Sans effet si
   *  elle existe déjà. */
  async function ouvrir(c: pg.PoolClient, j: Journee, cercle: string): Promise<'ouverte' | 'deja'> {
    const vues = composer(j, hasard());
    const v = vues.find((x) => x.cercle.id === cercle);
    if (v === undefined) throw new Refus('introuvable');
    if (v.lue !== null) return 'deja';
    if (v.statut !== 'cartes') throw new Refus('etape_incorrecte');
    const curseurs = await lireCurseursVus(c, cle(), j, v.possibles);
    const vraie = composer(j, hasard(), curseurs).find((x) => x.cercle.id === cercle) as VueManche;
    if (vraie.plan.length === 0) throw new Refus('etape_incorrecte');
    const id = randomUUID();
    const creee = await c.query(
      `INSERT INTO manche (id, cercle_id, devineur_membre_id, jour, texte_id) VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (devineur_membre_id, jour) DO NOTHING RETURNING id`,
      [id, cercle, vraie.cercle.moi, j.jour, (j.texte as TexteGarde).id]);
    if (creee.rowCount !== 1) return 'deja';
    const cartes: CarteComptee[] = [];
    for (const [i, k] of vraie.plan.entries()) {
      await c.query(
        `INSERT INTO carte (id, manche_id, cercle_id, ordre, auteur_membre_id, qui_et_pourquoi, verdict)
         VALUES ($1, $2, $3, $4, $5, $6, 'passe')`,
        [randomUUID(), id, cercle, i + 1, membreDe(vraie.cercle, k.auteur).membre, k.cachee]);
      cartes.push({ auteur: k.auteur, reponse: k.reponse, designe: null, verdict: 'passe', videe: false });
    }
    await ajouterLaDifference(c, {
      cercle: vraie.cercle, devineur: vraie.cercle.moi, semaine: dimancheDeLaSemaine(j.jour), texte: (j.texte as TexteGarde).id,
      avant: VIDE, apres: apportDeLaManche(cartes, ordreArrivee(vraie.cercle)),
    });
    return 'ouverte';
  }

  /** Un geste sur une manche ouverte : appliqué par le moteur, jugé, écrit, compté. */
  async function jouer(c: pg.PoolClient, ctx: ContexteAvecSession, cible: { carte: string } | { cercle: string },
    faire: (etat: EtatManche, index: number, cercle: CercleLu) => Geste | Refus): Promise<void> {
    const maintenant = ctx.maintenant;
    const jour = jourDeJeu(maintenant);
    // La manche visée, et son jour : une carte d'une manche d'avant 18h reçoit `manche_fermee`.
    let manche: { id: string; cercle: string; jour: string } | undefined;
    if ('carte' in cible) {
      if (!UUID.test(cible.carte)) throw new Refus('carte_inconnue');
      manche = (await c.query<{ id: string; cercle: string; jour: string }>(
        `SELECT m.id, m.cercle_id AS cercle, m.jour::text AS jour FROM carte k JOIN manche m ON m.id = k.manche_id
           JOIN membre me ON me.id = m.devineur_membre_id
          WHERE k.id = $1 AND me.joueur_id = $2`, [cible.carte, ctx.session.joueur])).rows[0];
      if (manche === undefined) throw new Refus('carte_inconnue');
    } else {
      if (!UUID.test(cible.cercle)) throw new Refus('introuvable');
      const lignes = (await c.query<{ id: string; cercle: string; jour: string }>(
        `SELECT m.id, m.cercle_id AS cercle, m.jour::text AS jour FROM manche m JOIN membre me ON me.id = m.devineur_membre_id
          WHERE me.joueur_id = $1 AND m.cercle_id = $2 AND m.jour >= $3::date - 1 ORDER BY m.jour DESC`,
        [ctx.session.joueur, cible.cercle, jour])).rows;
      manche = lignes.find((l) => l.jour === jour);
      // Pas de manche aujourd'hui dans ce cercle : l'écran est resté sur celle de la veille (18h est passé), ou il n'y a
      // rien à valider. « Valider » n'ouvre jamais une manche qui ne s'est pas affichée (R10).
      if (manche === undefined) throw new Refus(lignes.length > 0 ? 'manche_fermee' : 'introuvable');
    }
    if (manche.jour !== jour) throw new Refus('manche_fermee');
    // Deux appareils en même temps : un geste à la fois par manche.
    await c.query('SELECT id FROM manche WHERE id = $1 FOR UPDATE', [manche.id]);
    const j = await lireJournee(c, cle(), ctx.session.joueur, maintenant);
    const v = composer(j, hasard()).find((x) => x.cercle.id === manche.cercle);
    if (v === undefined || v.lue === null) throw new Refus('carte_inconnue');
    const avant = etatDeLaManche(cle(), j, v);
    const index = 'carte' in cible ? v.lue.cartes.findIndex((k) => k.id === cible.carte) : -1;
    if ('carte' in cible && index < 0) throw new Refus('carte_inconnue');
    const geste = faire(avant, index, v.cercle);
    if (geste instanceof Refus) throw geste;
    const r = appliquerGeste(avant, geste);
    if ('refus' in r) throw new Refus(REFUS[r.refus]);
    const apres = r.etat;
    const verdicts = verdictsDe(j, v, apres);
    const lue = v.lue;
    for (const [i, k] of lue.cartes.entries()) {
      const x = apres.cartes[i] as CarteEnJeu;
      const visage = x.visage === null ? null : membreDe(v.cercle, x.visage).membre;
      const pourquoi = x.pourquoi === null ? null : chiffrerPourquoi(cle(), k.id, x.pourquoi);
      await c.query(
        'UPDATE carte SET visage_membre_id = $2, pourquoi = $3, passee = $4, videe_par_depart = $5, verdict = $6 WHERE id = $1',
        [k.id, visage, pourquoi, x.passee, x.videeParDepart, verdicts[i] ?? null]);
    }
    if (apres.validee && !lue.validee) await c.query('UPDATE manche SET validee = true WHERE id = $1', [lue.id]);
    await ajouterLaDifference(c, {
      cercle: v.cercle, devineur: v.cercle.moi, semaine: dimancheDeLaSemaine(j.jour), texte: (j.texte as TexteGarde).id,
      avant: apportDeLaManche(comptees(j, v), ordreArrivee(v.cercle)),
      apres: apportDeLaManche(apres.cartes.map((x, i) => ({
        auteur: x.auteur, reponse: x.reponse, designe: x.visage, verdict: verdicts[i] ?? null, videe: x.videeParDepart,
      })), ordreArrivee(v.cercle)),
    });
  }

  /** Fait un geste, puis rend le nouvel Aujourd'hui, dans la même transaction. Un refus que la route n'a pas dans le
   *  contrat est un défaut du code : il lève. Tant qu'une partie d'Aujourd'hui manque, la lecture lève
   *  `PasEncoreConstruit` : le geste répond `introuvable`, et sa transaction est annulée. */
  async function geste<E extends Echec['erreur']>(ctx: Contexte, permises: readonly E[],
    travail: (c: pg.PoolClient, ctx: ContexteAvecSession) => Promise<void>): Promise<{ donnees: Aujourdhui } | { erreur: E | 'non_connecte' }> {
    if (!avecSession(ctx)) return { erreur: 'non_connecte' };
    try {
      const a = await commeLeJoueur(d.pools.jeu, ctx, async (c) => {
        await travail(c, ctx);
        return lireAujourdhui(c, ctx);
      });
      if (a === null) throw new Error('deviner : Aujourd’hui vide après un geste');
      return { donnees: a };
    } catch (e) {
      if (e instanceof Refus && (permises as readonly string[]).includes(e.code)) return { erreur: e.code as E };
      throw e;
    }
  }

  const lireCercle = (corps: Record<string, unknown> | null) => (champsExacts(corps, ['cercle']) && estNumero(corps.cercle) ? { cercle: corps.cercle } : undefined);
  const lireCarte = (corps: Record<string, unknown> | null) => (champsExacts(corps, ['carte']) && estNumero(corps.carte) ? { carte: corps.carte } : undefined);

  const table: TableDuModule<'deviner'> = {
    'POST /api/deviner/ouvrir': {
      lire: lireCercle,
      async traiter(ctx, e) {
        if (avecSession(ctx) && ctx.session.etat !== 'compte') return { erreur: 'etape_incorrecte' };
        return geste(ctx, ['introuvable', 'etape_incorrecte'], async (c, x) => {
          if (!UUID.test(e.cercle)) throw new Refus('introuvable');
          // Le verrou du cercle, avant de lire la journée (revue de code du lot 7, constat 5) : un départ de ce cercle
          // (« Quitter », qui le prend en premier) finit d'abord, et la manche se tire sans le partant ; ou elle est écrite
          // d'abord, et le départ l'attend. Seulement dans un cercle dont il est membre.
          const membre = await c.query('SELECT 1 FROM membre WHERE cercle_id = $1 AND joueur_id = $2', [e.cercle, x.session.joueur]);
          if (membre.rowCount !== 1) throw new Refus('introuvable');
          await c.query("SELECT pg_advisory_xact_lock(hashtextextended('cercle:' || $1::uuid::text, 0))", [e.cercle]);
          // La manche s'ouvre sur l'éveil du jour : à partir de 18h11, il se fige ici s'il ne l'est pas déjà (../eveil.ts).
          // Après le verrou, jamais avant (intégration 3) : un départ de ce cercle prend le verrou, puis écrit la même
          // ligne de l'éveil (`figerAvantDepart`) ; écrite ici avant le verrou, chacun attendrait l'autre.
          await figerLesEveils(c, x.session.joueur, x.maintenant);
          const j = await lireJournee(c, cle(), x.session.joueur, x.maintenant);
          if (!j.cercles.some((k) => k.id === e.cercle)) throw new Refus('introuvable');
          // Deux appareils qui ouvrent ensemble : la base n'écrit la manche qu'une fois (ON CONFLICT), et le second relit.
          await ouvrir(c, j, e.cercle);
        });
      },
    },
    'POST /api/deviner/poser': {
      lire(corps) {
        if (!champsExacts(corps, ['carte', 'visage']) || !estNumero(corps.carte)) return undefined;
        if (corps.visage !== null && !estNumero(corps.visage)) return undefined;
        return { carte: corps.carte, visage: corps.visage };
      },
      async traiter(ctx, e) {
        return geste(ctx, ['manche_fermee', 'deja_validee', 'carte_inconnue', 'visage_non_propose', 'visage_deja_pose'],
          (c, x) => jouer(c, x, { carte: e.carte }, (_etat, i, cercle) => {
            if (e.visage === null) return { type: 'retirer', carte: i };
            // Le visage est un numéro de membre de ce cercle ; un autre numéro n'est pas proposé (le moteur le dit aussi).
            const p = UUID.test(e.visage) ? joueurDuMembre(cercle, e.visage) : null;
            return p === null ? new Refus('visage_non_propose') : { type: 'poser', carte: i, visage: p };
          }));
      },
    },
    'POST /api/deviner/pourquoi': {
      lire(corps) {
        if (!champsExacts(corps, ['carte', 'raison']) || !estNumero(corps.carte)) return undefined;
        const r = corps.raison;
        return r === 1 || r === 2 || r === 3 || r === 4 ? { carte: corps.carte, raison: r } : undefined;
      },
      async traiter(ctx, e) {
        return geste(ctx, ['manche_fermee', 'deja_validee', 'carte_inconnue', 'pourquoi_sans_visage'],
          (c, x) => jouer(c, x, { carte: e.carte }, (_etat, i) => ({ type: 'pourquoi', carte: i, raison: e.raison })));
      },
    },
    'POST /api/deviner/passer': {
      lire: lireCarte,
      async traiter(ctx, e) {
        return geste(ctx, ['manche_fermee', 'deja_validee', 'carte_inconnue'],
          (c, x) => jouer(c, x, { carte: e.carte }, (_etat, i) => ({ type: 'passer', carte: i })));
      },
    },
    'POST /api/deviner/valider': {
      lire: lireCercle,
      async traiter(ctx, e) {
        return geste(ctx, ['introuvable', 'manche_fermee', 'deja_validee'],
          (c, x) => jouer(c, x, { cercle: e.cercle }, () => ({ type: 'valider' })));
      },
    },
    'POST /api/geste': {
      lire(corps) {
        return champsExacts(corps, ['geste']) && typeof corps.geste === 'string' && (GESTES as readonly string[]).includes(corps.geste)
          ? { geste: corps.geste as GesteContrat } : undefined;
      },
      async traiter(ctx) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        if (ctx.session.etat === 'compte') {
          // `cercle_pendant_deviner` : Le Cercle (ou l'écran d'un proche) ouvert pendant une manche ouverte et pas encore
          // validée ; compté une fois par manche (le verrou `cercle_regarde`), dans un total du jour sans personne.
          await commeLeJoueur(d.pools.jeu, ctx, async (c) => {
            const jour = jourDeJeu(ctx.maintenant);
            const r = await c.query(
              `UPDATE manche SET cercle_regarde = true WHERE id = (
                 SELECT m.id FROM manche m JOIN membre me ON me.id = m.devineur_membre_id
                  WHERE me.joueur_id = $1 AND m.jour = $2 AND NOT m.validee AND EXISTS (SELECT 1 FROM carte k WHERE k.manche_id = m.id)
                  ORDER BY me.arrive_le, me.id LIMIT 1) AND NOT cercle_regarde RETURNING id`,
              [ctx.session.joueur, jour]);
            if (r.rowCount === 1) await ajouterCompteur(c, 'cercle_pendant_deviner', jour);
          });
        }
        return { donnees: { note: true } };
      },
    },
  };

  /** L'accroche des départs (règle 4) : avant que la base ne vide les cartes où le partant était posé et n'emporte ses
   *  cartes et ses manches (déclencheur membre_avant_depart, clés étrangères), retire leur apport des comptes de la
   *  semaine. Seules les manches pas encore révélées changent (le jour de jeu en cours) : après 18h, les points restent
   *  (« scores figés », D-067). Sous le module du jeu, au nom du partant, avant d'effacer ses places (en tête de
   *  fichier). `cercles` : les seuls cercles qu'il quitte (absent : tous). */
  async function avantDepart(c: pg.ClientBase, joueur: string, maintenant: Date, cercles?: readonly string[]): Promise<void> {
    const jour = jourDeJeu(maintenant);
    const places = (await c.query<{ membre: string; cercle: string }>(
      'SELECT id AS membre, cercle_id AS cercle FROM membre WHERE joueur_id = $1', [joueur])).rows
      .filter((p) => cercles === undefined || cercles.includes(p.cercle));
    // L'éveil du jour et celui du dernier dimanche se figent avant que le départ ne change les membres (../eveil.ts).
    await figerAvantDepart(c, places.map((p) => p.cercle), maintenant);
    for (const p of places) {
      const manches = (await c.query<{ id: string; devineur: string; texte: string }>(
        `SELECT DISTINCT m.id, m.devineur_membre_id AS devineur, m.texte_id AS texte FROM manche m LEFT JOIN carte k ON k.manche_id = m.id
          WHERE m.cercle_id = $1 AND m.jour = $2 AND (m.devineur_membre_id = $3 OR k.auteur_membre_id = $3 OR k.visage_membre_id = $3)`,
        [p.cercle, jour, p.membre])).rows;
      if (manches.length === 0) continue;
      const membres = (await c.query<{ membre: string; joueur: string; pseudo: string | null; rond: string; arrive: Date }>(
        `SELECT m.id AS membre, m.joueur_id AS joueur, j.pseudo, m.rond, m.arrive_le AS arrive FROM membre m JOIN joueur j ON j.id = m.joueur_id
          WHERE m.cercle_id = $1 ORDER BY m.arrive_le, m.id`, [p.cercle])).rows;
      const cercle: CercleLu = {
        id: p.cercle, nom: '', moi: p.membre, eveille: true,
        membres: membres.map((m) => ({ membre: m.membre, joueur: m.joueur, pseudo: m.pseudo ?? '', rond: m.rond, jourArrivee: jourMoteurDe(m.arrive) })),
      };
      for (const m of manches) {
        const cartes = (await c.query<{ id: string; auteur: string; visage: string | null; cachee: boolean; videe: boolean; verdict: Verdict | null; passee: boolean }>(
          `SELECT id, auteur_membre_id AS auteur, visage_membre_id AS visage, qui_et_pourquoi AS cachee, videe_par_depart AS videe, verdict, passee
             FROM carte WHERE manche_id = $1 ORDER BY ordre`, [m.id])).rows;
        const auteurs = cartes.map((k) => joueurDuMembre(cercle, k.auteur) as string);
        const lignes = (await c.query<{ joueur: string; chiffre: Buffer }>(
          'SELECT joueur_id AS joueur, chiffre FROM reponse WHERE texte_id = $1 AND joueur_id = ANY ($2::uuid[])', [m.texte, auteurs])).rows;
        const reponses = new Map<string, ReponseMoteur>();
        for (const l of lignes) {
          const r = dechiffrerReponse(cle(), l.joueur, m.texte, l.chiffre);
          if (r !== null) reponses.set(l.joueur, reponseMoteur(r.position, r.raison));
        }
        const enJeu: (CarteEnJeu & { verdict: Verdict | null })[] = cartes.flatMap((k, i) => {
          const reponse = reponses.get(auteurs[i] as string);
          if (reponse === undefined) return [];
          return [{
            auteur: auteurs[i] as string, reponse, cachee: k.cachee, visage: k.visage === null ? null : joueurDuMembre(cercle, k.visage),
            pourquoi: null, passee: k.passee, videeParDepart: k.videe, verdict: k.verdict,
          }];
        });
        const ordre = ordreArrivee(cercle);
        const avant = apportDeLaManche(enJeu.map((k) => ({ auteur: k.auteur, reponse: k.reponse, designe: k.visage, verdict: k.verdict, videe: k.videeParDepart })), ordre);
        let apres: Apport = VIDE;
        if (m.devineur !== p.membre) {
          const etat: EtatManche = { cercle: p.cercle, cartes: enJeu, visages: [], ouverte: true, validee: false };
          // Chaque auteur n'a qu'une carte par manche : le verdict écrit se retrouve par l'auteur.
          const verdictDe = new Map(enJeu.map((k) => [k.auteur, k.verdict]));
          apres = apportDeLaManche(appliquerDepart(etat, joueur).cartes.map((k) => ({
            auteur: k.auteur, reponse: k.reponse, designe: k.visage, videe: k.videeParDepart,
            verdict: k.videeParDepart && k.visage === null ? null : (verdictDe.get(k.auteur) ?? null),
          })), ordre.filter((x) => x !== joueur));
        }
        await ajouterLaDifference(c, {
          cercle, devineur: m.devineur === p.membre ? null : m.devineur, semaine: dimancheDeLaSemaine(jour), texte: m.texte, avant, apres,
        });
      }
    }
  }

  return {
    table, partie, avantDepart,
  };
}

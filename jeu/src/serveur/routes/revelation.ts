// La révélation de 18h et les titres du dimanche, la fiche d'un texte (CONTRAT.md, 2.9 ; règles 4, 10 à 12 ; D-011,
// D-024, D-025, D-065 point 4, D-067 ; R4, R5, R6 ; E1, E3, E4, E5). Travail 2-7 : seul auteur de ce fichier pendant
// l'étape 2. Le moteur des règles (src/regles/) fait les calculs (`redistribuer`, `avisDuCercle`, `titresDuDimanche`) ;
// ce module les branche sur la base, et ne réécrit aucune règle.
//
// Routes servies : `GET /api/revelation`, `POST /api/revelation/etape`, `POST /api/fiche`.
// Parties fournies aux assemblages :
// - `aOuvrir`, pour `GET /api/etat` (etat.ts) : une révélation attend, et n'a pas encore été ouverte (E3) ;
// - `revoir`, pour `GET /api/aujourdhui` (aujourdhui.ts) : « Finir la révélation › », « Revoir la révélation › » ;
// - `vu`, pour `POST /api/vu` (vu.ts) : l'objet `revelation`, avec les compteurs « révélation ouverte » et « le soir
//   même » (D-066, point 4 ; ../mesures.ts).
// Et, pour le planificateur : `figerLesTitresEnAttente`, qui fige les titres du dernier dimanche avant le lundi 18h,
// même si personne n'ouvre le jeu (CONTRAT.md, partie 9, point 11).
//
// CE QUI SE RÉVÈLE, ET À QUI. La révélation tombée à 18h le jour d vaut du 18h au 18h suivant (CONTRAT.md, partie 3). Elle
// révèle les manches du jour de jeu d, qui devinaient le texte du jour de jeu d − 1 (« X »), fermé à 18h la veille. Elle
// a des étapes, dans l'ordre de D-011 et de la règle 10, ou n'existe pas (`rien_a_reveler`) :
// 1. les attributions, cercle par cercle, dans l'ordre d'entrée : les cartes de sa manche du jour d, si elle a été
//    ouverte (une manche jamais ouverte n'a pas de ligne en base, donc pas d'étape : R10) ;
// 2. le vote, si le joueur avait des cartes ou avait répondu à X (E1), avec l'avis de chacun de ses cercles qui compte
//    au moins trois réponses (D-025, règle 10, D-065 point 4) ;
// 3. les auteurs, dans le même cas ;
// 4. les badges rares (3.2 ; règle 14), cercle par cercle : Le Pas de Côté, avec le vote et les auteurs, dans chaque
//    cercle où l'avis se montre ; le dimanche, Le Sans-Faute, dans chaque cercle dont les titres tombent ;
// 5. le dimanche, les titres de la semaine de chacun de ses cercles : Le Devin, Le Mystère, Le Fidèle, puis la surprise
//    de la semaine ; un titre sans titulaire n'a pas d'étape (R6) ;
// 6. le dimanche, la phrase de la semaine (3.3e ; règle 18), pour lui seul, après tout le reste ; pas d'étape les
//    dimanches sans phrase. Elle s'ajoute à une révélation qui a déjà une étape, et n'en fait pas une à elle seule.
// Le Pas de Côté et la phrase se calculent dans ../badges.ts (lot 3 du jeu entier), qui dit ses lectures.
//
// Lectures tranchées ici (Game design ; proposées, à faire relire) :
// - « Un texte se répond, se devine et se révèle entre les mêmes personnes » (CONTRAT.md, partie 3), appliqué à ce que
//   montre la révélation. L'avis d'un cercle se montre à qui en était membre à la fermeture de X, ou y a deviné X (le
//   nouveau venu de D-039, qui joue la manche du jour de son arrivée). Les titres d'un cercle se montrent à qui en était
//   membre à 18h le dimanche. Sans cela, un joueur qui crée son compte le lundi matin tomberait, avant sa première
//   manche, sur les titres d'une semaine qu'il n'a pas jouée ;
// - les verdicts sont ceux que Deviner a écrits au geste (2-5 ; CONTRAT.md, partie 3), jamais rejugés ici : un départ
//   après 18h les a déjà ajustés dans la base (D-067 : un « jumeau » devient « juste ») ;
// - une carte dont le membre désigné est parti après 18h garde son verdict, et son pari vaut `parti` : ni pseudo, ni
//   « un ancien membre », ni « … avait répondu la même chose. » (D-067) ;
// - les points du jour se comptent sur les cartes encore là ; ceux de la semaine viennent des comptes tenus au geste
//   (`compte_semaine.points`), moins la part de la manche en cours, pas encore révélée (`pointsReveles` ; revue de code,
//   B2 : sinon le total bougerait avec chaque visage posé après 18h). Si l'auteur d'une carte révélée part après 18h,
//   sa carte part avec lui (règle 4 : « ses réponses partent avec lui ») et le point du jour disparaît de l'écran ;
//   celui de la semaine reste (« scores figés ») ;
// - les titres se figent à la première lecture de la révélation à partir de 18h11, et non 18h : une réponse en retard au
//   texte du dimanche, jusqu'à 18h10, compte pour Le Fidèle (règles 6 et 12), et la minute de plus laisse s'écrire celle
//   arrivée à 18:09:59 (revue du lot 2 : le même instant pour l'éveil). Entre 18h et 18h11, ils se calculent de la même
//   façon, sans être écrits ; seul Le Fidèle peut encore y gagner un titulaire. Le Sans-Faute se fige avec eux,
//   dans la même prise (règle 14 : « annoncé le dimanche avec la révélation, avant les titres, puis vit comme un
//   titre ») ; la phrase de la semaine garde sa lecture au même moment (../badges.ts) ; les tempéraments de chaque
//   cercle se figent dans la même prise (règle 13 ; ../temperaments.ts, à part : leur échec ne retient pas les titres).
//   Le planificateur les fige au plus tard avant le ménage du lundi (`figerLesTitresEnAttente`), le ménage du mardi
//   effaçant les comptes d'attributions par texte. Le tirage des départages est celui du serveur : rejoué, il rend le
//   même titulaire (R6) ;
// - « éveillé » le dimanche, pause comprise : la ligne de `journee_cercle` si elle existe (../eveil.ts, lot 2, l'écrit
//   avec la pause, à la première lecture d'Aujourd'hui à partir du samedi 18h11), sinon le jugement de samedi 18h
//   (règle 5), calculé par `eveilleLeDimanche` (../eveil.ts), celui de Deviner. Un cercle qui dormait n'a pas de titres (règle 5), Le Fidèle compris, ni de Sans-Faute
//   (le moteur les calcule ensemble, `titresDuDimanche`) ; il a ses tempéraments ;
// - Le Fidèle se lit dans les comptes tenus à chaque réponse (`compte_semaine.textes_repondus`, 2-6), qui ne comptent un
//   texte que dans les cercles où le joueur était membre à sa fermeture : « tous les textes de la semaine » (règle 12),
//   ce sont ceux que le calendrier a eus, du lundi au dimanche ; six, s'il y a eu un jour sans texte (D-077 point 3) ;
//   une semaine sans aucun texte n'a pas de Fidèle (Game design, 23 décembre, partie 3, décidé par délégation) ;
// - l'identifiant d'une étape dit ce qui la place (le cercle et le rang de la carte, ou le titre), pour qu'une étape
//   disparue (un départ) se remplace par la suivante (E3 ; CONTRAT.md, 2.9). Il ne dit rien que le joueur ne sache déjà ;
// - « Finir la révélation › » tant que la révélation n'a pas été lue jusqu'à 2.7f ; « Revoir la révélation › » ensuite.
//   La marque (`reprise_revelation`) garde l'étape vue la plus avancée : elle ne recule pas quand « Revoir » repart du
//   début, ni sous un appareil resté sur une étape d'avant. « Finir » reprend donc au plus loin, et une révélation lue
//   jusqu'à la fin le reste. C'est elle qui dit ce que le joueur a vu annoncé, ou le verdict d'une de ses cartes
//   (`aVuLAnnonce`, `aVuLeVerdict` ; Game design, 23 décembre, partie 4, et lot 4, lectures 3 et 4) ;
//
// La fiche d'un texte (5.4) : un texte du calendrier déjà ouvert, ou un texte d'entrée auquel le joueur a répondu, se
// lit ; avant la révélation, seulement le texte et la réponse du joueur (P-26). Un texte à venir ou de réserve :
// `pas_encore_revele` ; un identifiant inconnu : `introuvable`.

import type pg from 'pg';
import type {
  AvisCercle, Badge, CarteRevelee, CercleCourt, EtapeRevelation, Fiche, IdTexte, Position, RaisonAffichee, RangRaison, ReponseAffichee,
  Revelation, Titre, Verdict, Visage,
} from '../../contrat.ts';
import { badgesDuJour, pasDeCoteDuCercle, phraseDuDimanche, verrouillerLeCercle, type GardeDesBadges } from '../badges.ts';
import { eveilleLeDimanche, MARGE_APRES_LE_RETARD_MS } from '../eveil.ts';
import { figerLesTemperaments } from '../temperaments.ts';
import { ajouterCompteur } from '../../base/totaux.ts';
import { REGLES } from '../../regles/constantes.ts';
import { jourDeJeu as jourDuMoteur, jourSemaine } from '../../regles/heure.ts';
import {
  avisDuCercle, creerTirage, redistribuer, titresDuDimanche, type ComptesAuteur, type ComptesDevineur, type ComptesTexte,
  type Hasard, type Jour, type MembreCercle, type Niveau, type ReponseMoteur,
} from '../../regles/index.ts';
import { dechiffrerPourquoi, dechiffrerReponse, deriverCle } from '../crypto.ts';
import { ajouterJours, dimancheDeLaSemaine, fermetureDuJour, jourDeDateISO, jourDeJeu, partiesParis } from '../horloge.ts';
import { typeErreur, type Journal } from '../journal.ts';
import { ouverteLeSoirMeme } from '../mesures.ts';
import {
  dateCourte, deputeDeLaFiche, pourCommencer, proposePar, reveleLe, taRaison, typographier, voteAffiche, voteEtAuteursA,
} from '../phrases.ts';
import { champsExacts, rien, type Contexte } from '../routeur.ts';
import {
  jourARepondre, jourDuTexte, lireTexte, raisonDeRang, raisonsAffichees, raisonsDansLOrdre, revelationDuTexte, texteDuJour,
  texteNomme, texteSOuvreLe, type TexteGarde,
} from '../textes.ts';
import { aLHeure, avecSession, commeJoueurDesigne, commeLeJoueur, type ContexteAvecSession } from '../transaction.ts';
import type { PartieRevoir } from './aujourdhui.ts';
import type { DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';
import type { GestesVu } from './vu.ts';

const ID_TEXTE = /^T[0-9]{2,4}$/;
const UUID = '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}';
/** Une étape telle que l'application la renvoie (la forme de `reprise_revelation.etape`, migration 0001). */
const ETAPE = /^[A-Za-z0-9_-]{1,64}$/;
/** Un jour de jeu, tel que `Revelation.jour` le donne. */
const JOUR_ISO = /^\d{4}-\d{2}-\d{2}$/;
const TITRES: readonly Titre[] = ['devin', 'mystere', 'fidele'];
/** Les badges rares d'un cercle, dans l'ordre de la révélation (CONTRAT.md, 2.9, étape 4). */
const BADGES: readonly Badge[] = ['pas_de_cote', 'sans_faute'];

// --- Les applications d'avant ---------------------------------------------------------------------------------------

/** La première fabrication de l'application qui sait dessiner la phrase de la semaine sans curseur (`curseur: null`, le
 *  portrait encore flou, règle 18, forme 3 ; Front-end, annonce-integration3-frontend.md, partie 2). Une application
 *  installée avant dessine toujours un curseur : sans lui, le dessin de l'étape échoue (le « Suivant » qui y mène ne fait
 *  rien, « Finir la révélation » attend sans fin). Elle ne reçoit donc pas l'étape de la phrase quand le curseur manque ;
 *  elle la reçoit quand il y en a un. 25 : le prochain numéro d'exécution d'`app-testflight.yml` au 25 décembre
 *  2026 (la 24 est la dernière) ; la première fabrication qui porte ces écrans a ce numéro ou un plus grand (null
 *  tant qu'aucune ne les portait). Le numéro s'écrit ici, dans un changement relu, quand la fabrication qui porte les
 *  écrans de cette version part sur TestFlight, jamais avant (Juridique) ; ses numéros ne font que monter
 *  (`.github/workflows/app-testflight.yml`), donc toutes les suivantes le savent aussi. Sur le modèle de
 *  `PREMIERE_FABRICATION_DEFI_ARRETE` (entree.ts), et sur la même liste du départ d'une fabrication
 *  (DECISIONS-TECHNIQUES.md, 1.10). */
export const PREMIERE_FABRICATION_PHRASE_SANS_CURSEUR: number | null = 25;

/** La première génération des écrans de la porte web (en-tête `Elenchos-Ecrans`, CONTRAT.md, partie 12, C3) qui sait
 *  dessiner la phrase sans curseur : celle de cette version (`GENERATION_DES_ECRANS_WEB`, public/client.js). Une page
 *  Chrome restée ouverte sur une version d'avant lit le curseur sans le tester : elle n'envoie pas cet en-tête, et ne
 *  reçoit pas l'étape sans curseur, comme l'application d'avant (Back-end, annonce-integration3-backend.md, question 5). */
export const PREMIERS_ECRANS_WEB_PHRASE_SANS_CURSEUR = 1;

/** Vrai si cette demande vient d'un écran qui sait dessiner la phrase sans curseur : une page de la porte web dont la
 *  génération des écrans (`Elenchos-Ecrans`) est au moins `premiersEcransWeb`, ou une application dont le numéro de
 *  fabrication (en-tête `Elenchos-Fabrication`) est au moins `premiere`. Sans l'un ou l'autre, faux. */
export function connaitPhraseSansCurseur(ctx: Pick<Contexte, 'porte' | 'fabrication' | 'ecrans'>,
  premiere: number | null = PREMIERE_FABRICATION_PHRASE_SANS_CURSEUR, premiersEcransWeb: number = PREMIERS_ECRANS_WEB_PHRASE_SANS_CURSEUR): boolean {
  if (ctx.porte === 'web') return ctx.ecrans !== undefined && ctx.ecrans >= premiersEcransWeb;
  return premiere !== null && ctx.fabrication !== undefined && ctx.fabrication >= premiere;
}

// --- Le moment ---------------------------------------------------------------------------------------------------

/** Le jour de jeu dont les manches se révèlent à cet instant : celui qui a fini au dernier 18h. */
export function jourRevele(maintenant: Date): string {
  return ajouterJours(jourDeJeu(maintenant), -1);
}

/** La réponse quand rien ne se révèle (`rien_a_reveler`, aux deux routes qui la rendent) : le code, et `sansTexte`, vrai
 *  quand aucun texte ne s'est ouvert au 18h de `jour` (celui de `jourRevele`), comme `Revelation.sansTexte`. La fin
 *  seule (2.7f) dit alors « Pas de nouveau texte pour l'instant. » (D-198 point 5 ; revue de code des écrans du soir sans
 *  texte, constat 1). Vrai jusqu'au 18h suivant : le gel des soirs vides garde ce que l'écran a dit. Une requête. */
export async function rienAReveler(c: pg.ClientBase, jour: string): Promise<{ readonly erreur: 'rien_a_reveler'; readonly sansTexte: boolean }> {
  return { erreur: 'rien_a_reveler', sansTexte: !(await texteSOuvreLe(c, jour)) };
}

/** Vrai si le jour de jeu (« AAAA-MM-JJ ») est un dimanche : ses titres tombent à sa fin (règle 12). */
const estDimanche = (jour: string): boolean => jourSemaine(jourDeDateISO(jour)) === 6;

/** Les titres d'un dimanche se figent à partir de 18h11 : la fin du retard permis au texte du dimanche (règle 6), et
 *  la minute de marge de l'éveil (`MARGE_APRES_LE_RETARD_MS`, eveil.ts) : une réponse en retard arrivée à 18:09:59
 *  s'écrit dans sa propre transaction, qui peut finir après 18h10 ; figer une minute plus tard la compte, très
 *  probablement (sans borne sur la durée de cette transaction, ce n'est pas une garantie : revue du lot 3, constat 5).
 *  Le Sans-Faute et les tempéraments se figent avec eux. (La lecture de la phrase, elle, se garde dès 18h, ../badges.ts.) */
export function titresFigeables(dimanche: string, maintenant: Date): boolean {
  return maintenant.getTime() >= fermetureDuJour(dimanche).getTime() + REGLES.retardMs + MARGE_APRES_LE_RETARD_MS;
}

/**
 * L'ORDRE DES VERROUS, l'ordre complet du serveur (précisé par le lot 7 serveur, accepté par délégation) :
 *   1. joueurs, classe 1811 ;
 *   2. cercles, en ordre croissant, sur la clé canonique `hashtextextended('cercle:' || $1::uuid::text, 0)` ;
 *   3. la clé `'joueur:'` du déclencheur d'entrée ;
 *   4. les lignes.
 * Ce qui se fige ici les prend ainsi. 1 : les joueurs dont les tempéraments peuvent s'écrire
 * (`verrouillerLesTemperaments`, en ordre croissant). 2 : les cercles où la transaction écrit (`verrouillerLeCercle`,
 * la clé du déclencheur d'entrée, de « Quitter » et de « Tout effacer »). 3 : jamais, car rien ici n'écrit un membre ;
 * c'est la seconde clé du déclencheur `membre_avant_entree` (migration 0002), que « Quitter » et « Tout effacer »
 * prennent aussi, après le cercle ; la prendre avant créerait un cycle. 4 : les lignes de `journee_cercle` (le jour,
 * puis le cercle, comme eveil.ts, revue du lot 2), des titres, des tempéraments, de `portrait_dimanche`.
 * Aucun verrou ne se prend après une ligne, sauf à se reprendre (sans attendre). Ainsi deux lectures, le planificateur
 * et un départ ne peuvent s'attendre en cycle. D'où les deux temps de `GET /api/revelation` : un calcul sans rien
 * écrire qui relève ce qu'il y aurait à écrire, puis, s'il y en a, les verrous dans l'ordre et le même calcul, qui
 * écrit. Les autres demandes ne prennent ces verrous qu'une à la fois : le planificateur, un cercle par transaction
 * (les joueurs, puis le cercle) ; un départ, ses cercles (en ordre croissant, s'il en quitte plusieurs), puis sa clé
 * `'joueur:'`, avant toute écriture, `avantDepart` compris.
 * Les cercles s'ordonnent par identifiant, en texte (la forme canonique, en minuscules) : c'est l'ordre de la base
 * (uuid), celui d'eveil.ts et celui des départs.
 */
const parCercle = <T extends { readonly id: string }>(l: readonly T[]): T[] => [...l].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

/** Les erreurs de la base après lesquelles `GET /api/revelation` se rejoue une fois : un interblocage, une clé étrangère
 *  disparue (un départ pendant l'écriture d'un badge). */
const REJOUABLES: ReadonlySet<string> = new Set(['40P01', '23503']);
const codeSql = (e: unknown): string | null =>
  (e !== null && typeof e === 'object' && 'code' in e && typeof e.code === 'string' ? e.code : null);

/** La classe du verrou à deux clés (`pg_advisory_xact_lock(int, int)`, un espace à part des verrous à une clé du
 *  serveur) que prend, par joueur, toute transaction qui va figer les tempéraments d'un cercle. */
const VERROU_DES_TEMPERAMENTS = 1811;

/** Ce qu'une lecture qui fige aurait à écrire : les cercles (Le Pas de Côté, les titres), les joueurs dont les
 *  tempéraments s'écriraient, la lecture gardée de la phrase. */
export type Besoins = { readonly cercles: Set<string>; readonly joueurs: Set<string>; phrase: boolean };

/** Les membres dont un figeage du dimanche écrit les tempéraments : ceux du cercle à 18h ce dimanche (temperaments.ts). */
const presentsAuDimanche = (membres: readonly MembreLu[], dimanche: string): string[] =>
  membres.filter((m) => m.arrive.getTime() < fermetureDuJour(dimanche).getTime()).map((m) => m.joueur);

/**
 * Verrouille chacun des joueurs dont les tempéraments peuvent s'écrire (classe 1811, le premier de « L'ORDRE DES
 * VERROUS ») : avant les cercles, la clé `'joueur:'` du déclencheur d'entrée et toute ligne. Le Mesuré et Le Tranché sont des lignes par personne, que la prise de chacun de ses
 * cercles écrit (temperaments.ts) : sans ce verrou, une lecture qui fige deux cercles tiendrait les lignes de Marie
 * après le premier et attendrait le second, qu'une autre lecture tiendrait en attendant les lignes de Marie. Les clés
 * se prennent en ordre croissant. Deux joueurs qui partagent une clé (32 bits de leur identifiant) partagent un verrou :
 * une attente de plus, jamais un cycle. Un membre arrivé après le dimanche 18h n'en a pas besoin : ses tempéraments ne
 * s'écrivent pas ce soir-là, et la liste relue après le verrou du cercle ne peut donc pas en demander un nouveau.
 */
async function verrouillerLesTemperaments(c: pg.ClientBase, joueurs: Iterable<string>): Promise<void> {
  const cles = [...new Set([...joueurs].map((j) => Number.parseInt(j.replace(/-/g, '').slice(0, 8), 16) | 0))].sort((a, b) => a - b);
  for (const k of cles) await c.query('SELECT pg_advisory_xact_lock($1::int, $2::int)', [VERROU_DES_TEMPERAMENTS, k]);
}

/** Le tirage du serveur, celui de Deviner : sa graine vient du secret de session (crypto.ts, « tirage » ; P-26). */
export function tirageDuServeur(secretSession: Buffer | null): Hasard {
  if (secretSession === null) throw new Error('révélation : secret de session absent');
  return creerTirage(deriverCle(secretSession, 'tirage').toString('hex'));
}

// --- Ce que la base garde, lu pour la révélation -----------------------------------------------------------------

type MembreLu = { readonly membre: string; readonly joueur: string; readonly pseudo: string; readonly rond: string; readonly arrive: Date };
type CercleLu = {
  readonly id: string;
  readonly nom: string;
  /** Ma place dans ce cercle, et son arrivée. */
  readonly moi: string;
  readonly monArrivee: Date;
  /** Les membres actuels, dans l'ordre d'arrivée. */
  readonly membres: readonly MembreLu[];
};

const jourArrivee = (arrive: Date): Jour => jourDuMoteur(arrive.getTime());
const visageDe = (m: MembreLu): Visage => ({ id: m.membre, pseudo: m.pseudo, rond: m.rond });
const cercleCourt = (k: CercleLu): CercleCourt => ({ id: k.id, nom: k.nom });

/** Mes cercles, dans l'ordre d'entrée (règle 3), avec leurs membres actuels dans l'ordre d'arrivée. */
async function lireMesCercles(c: pg.ClientBase, joueur: string): Promise<CercleLu[]> {
  const places = (await c.query<{ membre: string; cercle: string; nom: string | null; arrive: Date }>(
    `SELECT m.id AS membre, m.cercle_id AS cercle, k.intitule AS nom, m.arrive_le AS arrive FROM membre m JOIN cercle k ON k.id = m.cercle_id
      WHERE m.joueur_id = $1 ORDER BY m.arrive_le, m.id`, [joueur])).rows;
  if (places.length === 0) return [];
  const membres = (await lireMembres(c, places.map((p) => p.cercle)));
  return places.map((p) => ({
    id: p.cercle, nom: p.nom ?? '', moi: p.membre, monArrivee: p.arrive, membres: membres.filter((m) => m.cercle === p.cercle),
  }));
}

async function lireMembres(c: pg.ClientBase, cercles: readonly string[]): Promise<(MembreLu & { cercle: string })[]> {
  return (await c.query<{ membre: string; cercle: string; joueur: string; pseudo: string | null; rond: string; arrive: Date }>(
    `SELECT m.id AS membre, m.cercle_id AS cercle, m.joueur_id AS joueur, j.pseudo, m.rond, m.arrive_le AS arrive
       FROM membre m JOIN joueur j ON j.id = m.joueur_id WHERE m.cercle_id = ANY ($1::uuid[]) ORDER BY m.arrive_le, m.id`,
    [cercles])).rows.map((m) => ({ ...m, pseudo: m.pseudo ?? '' }));
}

const reponseMoteur = (r: { position: number; raison: number }): ReponseMoteur => ({
  niveau: r.position as Niveau, raison: r.raison === 0 ? 'aucune' : (r.raison as RangRaison),
});

/** Les réponses à un texte des personnes données, par joueur, déchiffrées. La base ne rend celles des proches qu'après
 *  la fermeture du texte (P-26, migration 0002) : avant, elles manquent simplement. */
async function lireReponses(c: pg.ClientBase, cle: Buffer, texte: string, personnes: readonly string[]): Promise<Map<string, ReponseMoteur>> {
  const r = new Map<string, ReponseMoteur>();
  if (personnes.length === 0) return r;
  const lignes = (await c.query<{ joueur: string; chiffre: Buffer }>(
    'SELECT joueur_id AS joueur, chiffre FROM reponse WHERE texte_id = $1 AND joueur_id = ANY ($2::uuid[])', [texte, personnes])).rows;
  for (const l of lignes) {
    const x = dechiffrerReponse(cle, l.joueur, texte, l.chiffre);
    if (x === null) throw new Error('révélation : une réponse ne s’ouvre pas');
    r.set(l.joueur, reponseMoteur(x));
  }
  return r;
}

// --- Les titres du dimanche --------------------------------------------------------------------------------------

/** Les titres d'un cercle pour un dimanche : figés (écrits) ou calculés (pas encore écrits). Membres : identifiants de
 *  membre. null : le cercle dormait (règle 5). */
type TitresDuCercle = {
  readonly devin: string | null;
  readonly mystere: string | null;
  readonly fideles: readonly string[];
  readonly surprise: string | null;
  /** Le Sans-Faute (règle 14) : tous ceux qui le décrochent, dans l'ordre d'arrivée ; il se fige avec les titres. */
  readonly sansFaute: readonly string[];
};

/** Les comptes de la semaine d'un cercle, tels que Deviner (2-5) et Répondre (2-6) les ont tenus au geste, et le calcul
 *  du moteur (règle 12). */
async function calculerLesTitres(c: pg.ClientBase, hasard: Hasard, cercle: string, membres: readonly MembreLu[], dimanche: string,
  eveille: boolean): Promise<TitresDuCercle | null> {
  const D = jourDeDateISO(dimanche);
  const semaine = (await c.query<{
    membre: string; points: number; raisons: number; tentatives: number; erreursSubies: number; jours: number; erreurs: number;
    passes: number; repondus: number;
  }>(
    `SELECT membre_id AS membre, points, raisons_trouvees AS raisons, tentatives_subies AS tentatives,
            erreurs_subies AS "erreursSubies", jours_avec_cartes AS jours, erreurs_faites AS erreurs, passes_faites AS passes,
            textes_repondus AS repondus
       FROM compte_semaine WHERE cercle_id = $1 AND semaine = $2`, [cercle, dimanche])).rows;
  // Les textes devinés pendant la semaine : ceux des jours de jeu du dimanche d'avant au samedi (calendrier.jour + 1).
  // « Tous les textes de la semaine » (règle 12) : ceux du calendrier, du lundi au dimanche (dimancheDeLaSemaine).
  const textesDeLaSemaine = (await c.query<{ n: number }>(
    'SELECT count(*)::int AS n FROM calendrier WHERE jour BETWEEN $1::date - 6 AND $1::date', [dimanche])).rows[0]?.n ?? 0;
  const textes = (await c.query<{ texte: string; attributions: number; fausses: number }>(
    `SELECT t.texte_id AS texte, t.attributions, t.fausses FROM compte_texte_cercle t JOIN calendrier k ON k.texte_id = t.texte_id
      WHERE t.cercle_id = $1 AND k.jour BETWEEN $2::date - 7 AND $2::date - 1`, [cercle, dimanche])).rows;
  const parDevineur = new Map<string, ComptesDevineur>();
  const parAuteur = new Map<string, ComptesAuteur>();
  const repondus = new Map<string, number>();
  for (const l of semaine) {
    parDevineur.set(l.membre, { joursAvecCartes: l.jours, justes: l.points, erreurs: l.erreurs, passes: l.passes, raisonsTrouvees: l.raisons });
    parAuteur.set(l.membre, { tentatives: l.tentatives, erreurs: l.erreursSubies });
    repondus.set(l.membre, l.repondus);
  }
  const parTexte = new Map<string, ComptesTexte>(textes.map((t) => [t.texte, { attributions: t.attributions, fausses: t.fausses }]));
  const t = titresDuDimanche({
    cercle, dimanche: D, eveilleDimanche: eveille,
    membres: membres.map((m): MembreCercle => ({ id: m.membre, jourArrivee: jourArrivee(m.arrive) })),
    comptes: { parDevineur, parAuteur, parTexte },
    // Tous les textes de la semaine, comptés au moment de chaque réponse (2-6) ; aucun, s'il n'y en a pas eu. Le moteur
    // le demande jour par jour : la réponse est la même chaque jour.
    aRepondu: (m) => textesDeLaSemaine > 0 && (repondus.get(m) ?? 0) >= textesDeLaSemaine,
    hasard,
  });
  if (t === null) return null;
  return { devin: t.devin.titulaire, mystere: t.mystere.titulaire, fideles: t.fideles, surprise: t.surprise.texte, sansFaute: t.sansFaute };
}

/** Les titres figés d'un cercle, ou null s'ils ne le sont pas encore. */
async function lireTitresFiges(c: pg.ClientBase, cercle: string, dimanche: string): Promise<TitresDuCercle | null | 'pas_encore'> {
  const fige = (await c.query<{ fige: boolean; eveille: boolean }>(
    'SELECT titres_calcules AS fige, eveille FROM journee_cercle WHERE cercle_id = $1 AND jour = $2', [cercle, dimanche])).rows[0];
  if (fige === undefined || !fige.fige) return 'pas_encore';
  const lignes = (await c.query<{ sorte: string; membre: string | null; texte: string | null }>(
    `SELECT sorte, membre_id AS membre, texte_id AS texte FROM titre
      WHERE cercle_id = $1 AND jour = $2 AND sorte IN ('devin', 'mystere', 'fidele', 'surprise', 'sans_faute')`, [cercle, dimanche])).rows;
  if (!fige.eveille && lignes.length === 0) return null;
  // Un titulaire parti : membre_id vide (« un ancien membre », D-045) ; il n'a plus d'étape (R6).
  const un = (sorte: string): string | null => lignes.find((l) => l.sorte === sorte)?.membre ?? null;
  const tous = (sorte: string): string[] => lignes.filter((l) => l.sorte === sorte && l.membre !== null).map((l) => l.membre as string);
  return {
    devin: un('devin'), mystere: un('mystere'), fideles: tous('fidele'),
    surprise: lignes.find((l) => l.sorte === 'surprise')?.texte ?? null, sansFaute: tous('sans_faute'),
  };
}

/**
 * Les titres d'un cercle pour un dimanche, Le Sans-Faute compris : figés s'ils le sont ; sinon calculés, et écrits si
 * `figer` est donné (à partir de 18h11 ; il porte la clé des réponses, que demandent les tempéraments, et le journal).
 * null : calculer sans rien écrire. L'écriture passe par la ligne de `journee_cercle`, prise une fois : deux lectures
 * en même temps n'écrivent qu'une fois (la seconde attend la première, puis relit ce qu'elle a écrit). Avant elle, les
 * verrous des membres (`verrouillerLesTemperaments`) ; une lecture de plusieurs cercles les a déjà tous pris.
 * `garde` : la garde des badges rares (../badges.ts, en tête) ; un dimanche dont la révélation n'a pas été servie à 18h
 * par cette version n'a pas de Sans-Faute, ni calculé, ni écrit. Les titres, eux, se calculent comme avant.
 */
async function titresDuCercle(c: pg.ClientBase, hasard: Hasard, cercle: string, membresLus: readonly MembreLu[], dimanche: string,
  maintenant: Date, figer: { readonly cle: Buffer; readonly journal: Journal; readonly rejeu?: boolean } | null,
  garde: GardeDesBadges): Promise<TitresDuCercle | null> {
  const lus = await lireTitresFiges(c, cercle, dimanche);
  if (lus !== 'pas_encore') return lus;
  let membres = membresLus;
  if (figer !== null) {
    // Les joueurs, puis le cercle (« L'ORDRE DES VERROUS » ; déjà pris par la lecture, ils se reprennent sans attendre).
    // Un départ attendu ici est fait : les membres se relisent.
    await verrouillerLesTemperaments(c, presentsAuDimanche(membresLus, dimanche));
    await verrouillerLeCercle(c, cercle);
    membres = await lireMembres(c, [cercle]);
  }
  // L'éveil du jour de jeu du dimanche, pause comprise (règle 5 ; lot 2, eveil.ts) : la ligne du dimanche si elle
  // existe ; sinon le jugement de samedi 18h, écrit ici seulement quand les titres se figent (la ligne garde l'éveil).
  const eveille = await eveilleLeDimanche(c, cercle, dimanche, maintenant, figer !== null);
  const tous = await calculerLesTitres(c, hasard, cercle, membres, dimanche, eveille);
  const calcules = tous !== null && !(await badgesDuJour(c, dimanche, garde)) ? { ...tous, sansFaute: [] } : tous;
  if (figer === null) return calcules;
  const pris = await c.query(
    `INSERT INTO journee_cercle (cercle_id, jour, eveille, titres_calcules) VALUES ($1, $2, $3, true)
     ON CONFLICT (cercle_id, jour) DO UPDATE SET titres_calcules = true WHERE NOT journee_cercle.titres_calcules
     RETURNING cercle_id`, [cercle, dimanche, eveille]);
  if (pris.rowCount !== 1) {
    const relus = await lireTitresFiges(c, cercle, dimanche);
    return relus === 'pas_encore' ? calcules : relus;
  }
  if (calcules !== null) {
    const ecrire = (sorte: string, membre: string | null, texte: string | null) => c.query(
      'INSERT INTO titre (id, cercle_id, sorte, jour, membre_id, texte_id) VALUES (gen_random_uuid(), $1, $2, $3, $4, $5)',
      [cercle, sorte, dimanche, membre, texte]);
    if (calcules.devin !== null) await ecrire('devin', calcules.devin, null);
    if (calcules.mystere !== null) await ecrire('mystere', calcules.mystere, null);
    for (const f of calcules.fideles) await ecrire('fidele', f, null);
    if (calcules.surprise !== null) await ecrire('surprise', null, calcules.surprise);
    for (const m of calcules.sansFaute) await ecrire('sans_faute', m, null);
  }
  // Les tempéraments (règle 13 ; lot 1, temperaments.ts) se figent ici, une fois par cercle et par dimanche, dans la
  // prise et la transaction des titres, au nom du même membre, à la première lecture comme au planificateur ; que des
  // titres existent ou non, que le cercle ait dormi ou non (« chaque dimanche » ; temperaments.ts, en-tête, F).
  // Seulement pour le dernier dimanche du cercle : leur table ne garde que l'état courant, et figer un dimanche plus
  // ancien défairait le plus récent (garantie 1 de temperaments.ts, qui lève au dimanche suivant 18h). La révélation et
  // le planificateur ne figent que le dernier dimanche révélé ; une horloge d'essai qui revient en arrière, si.
  // À part, derrière un point de reprise : s'ils échouent (une réponse qui ne s'ouvre pas), les tempéraments de la
  // semaine d'avant restent, les titres se figent quand même, et le journal reçoit une ligne sans identifiant ni position
  // (revue du lot 1, constat 4). La prise ne se refait pas : ce dimanche-là, ils ne se refigeront pas. Sauf un
  // interblocage ou une place effacée (`REJOUABLES`) : l'erreur remonte, toute la transaction s'annule, et la lecture se
  // rejoue entière (`GET /api/revelation`) ; au planificateur, le cercle se reprend au passage suivant (revue du lot 3,
  // second tour, constat 6). Au rejeu (`rejeu`), même ces deux-là sont avalées, comme avant : la révélation du dimanche
  // ne tombe jamais pour eux (troisième tour, F, décidé par délégation). Limite (quatrième tour, J) : `rejeu` dit
  // « seconde lecture », pas « ce point a déjà échoué ». Une première lecture tombée sur un titre, puis un premier
  // interblocage ici au rejeu : il est avalé sans avoir été rejoué, et les tempéraments restent ceux de la semaine
  // d'avant jusqu'au dimanche suivant (la prise ne se refait pas). La ligne de la phrase (`lecture_gardee`, plus bas) a
  // le même cas, en plus court : la lecture suivante du joueur la réécrit.
  const plusRecent = await c.query('SELECT 1 FROM journee_cercle WHERE cercle_id = $1 AND jour > $2 AND titres_calcules', [cercle, dimanche]);
  if (maintenant.getTime() < fermetureDuJour(ajouterJours(dimanche, 7)).getTime() && plusRecent.rowCount === 0) {
    await c.query('SAVEPOINT temperaments');
    try {
      await figerLesTemperaments(c, cercle, dimanche, figer.cle);
      await c.query('RELEASE SAVEPOINT temperaments');
    } catch (e) {
      await c.query('ROLLBACK TO SAVEPOINT temperaments');
      const code = codeSql(e);
      if (code !== null && REJOUABLES.has(code) && figer.rejeu !== true) throw e;
      figer.journal.ecrire({ evenement: 'erreur', erreur: `temperaments:${typeErreur(e)}` });
    }
  }
  return calcules;
}

// --- Les étapes --------------------------------------------------------------------------------------------------

/** La place d'une étape, pour retrouver la suivante quand une étape a disparu (un départ, E3). */
function placeDe(id: string, cercles: readonly string[]): number[] | null {
  const rang = (k: string): number => { const i = cercles.indexOf(k); return i < 0 ? Number.MAX_SAFE_INTEGER : i; };
  if (id === 'vote') return [2];
  if (id === 'auteurs') return [3];
  let m = new RegExp(`^a-(${UUID})-([1-3])$`).exec(id);
  if (m) return [1, rang(m[1] as string), Number(m[2])];
  m = new RegExp(`^t-(${UUID})-(devin|mystere|fidele)$`).exec(id);
  if (m) return [5, rang(m[1] as string), TITRES.indexOf(m[2] as Titre)];
  m = new RegExp(`^s-(${UUID})$`).exec(id);
  if (m) return [5, rang(m[1] as string), 3];
  m = new RegExp(`^b-(${UUID})-(pas_de_cote|sans_faute)$`).exec(id);
  if (m) return [4, rang(m[1] as string), m[2] === 'pas_de_cote' ? 0 : 1];
  if (id === 'phrase') return [6];
  return null;
}

/** Une étape qui a pu exister dans la révélation de ce joueur : sa forme est connue, et son cercle est un des siens. */
function desMiens(id: string, cercles: readonly string[]): boolean {
  const place = placeDe(id, cercles);
  return place !== null && (place.length === 1 || (place[1] as number) < cercles.length);
}

const avant = (a: readonly number[], b: readonly number[]): boolean => {
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const x = a[i] ?? -1;
    const y = b[i] ?? -1;
    if (x !== y) return x < y;
  }
  return false;
};

/** La place de la marque gardée. Une étape d'un cercle qui n'est plus dans la révélation du moment (`presente`, vrai
 *  pour les étapes de cette révélation) n'a plus de rang sûr : elle se place avant tous les cercles de sa sorte, pour ne jamais
 *  faire croire vu ce qui ne l'est pas. Un cercle quitté, bien sûr ; mais aussi un cercle quitté puis retrouvé le même
 *  soir : il passe au dernier rang (le rang d'un cercle est sa place dans l'ordre d'arrivée), et sa marque, restée à
 *  son ancien rang, ferait croire vus les titres des cercles d'avant lui (revue du lot 3, second tour, constat 5). Une
 *  étape partie d'un cercle resté (un titulaire parti) se place de même : la révélation peut alors redire comme non vu
 *  ce qui l'était, jamais l'inverse. */
function placeDeLaMarque(vue: string, cercles: readonly string[], presente: (id: string) => boolean): number[] | null {
  const place = placeDe(vue, cercles);
  if (place === null || place.length === 1 || (desMiens(vue, cercles) && presente(vue))) return place;
  return [place[0] as number, -1];
}

/** La marque ne recule pas : `nouvelle` remplace `gardee` si elle est au moins aussi loin. « fin » reste. `presente` :
 *  vrai pour les étapes de la révélation du moment (`placeDeLaMarque`). */
export function remplaceLaMarque(nouvelle: string, gardee: string, cercles: readonly string[], presente: (id: string) => boolean): boolean {
  if (gardee === 'fin') return false;
  if (nouvelle === 'fin') return true;
  const g = placeDeLaMarque(gardee, cercles, presente);
  const n = placeDe(nouvelle, cercles);
  if (g === null) return true;
  return n !== null && !avant(n, g);
}

/** Ce que la révélation annonce, et qui ne se montre ailleurs qu'une fois vu annoncé (`aVuLAnnonce`). */
export type Annonce = 'devin' | 'mystere' | 'fidele' | 'titres' | 'surprise' | 'sans_faute' | 'pas_de_cote';

/** Les étapes qui annoncent `quoi` dans ce cercle. `titres` : les trois titres de la semaine ensemble (vus à la dernière
 *  de leurs étapes). */
function annonce(id: string, cercle: string, quoi: Annonce): boolean {
  switch (quoi) {
    case 'devin': case 'mystere': case 'fidele': return id === `t-${cercle}-${quoi}`;
    case 'titres': return TITRES.some((t) => id === `t-${cercle}-${t}`);
    case 'surprise': return id === `s-${cercle}`;
    case 'sans_faute': return id === `b-${cercle}-sans_faute`;
    case 'pas_de_cote': return id === `b-${cercle}-pas_de_cote`;
  }
}

/** Ce que la semaine close d'un dimanche annonce dans un cercle, pour les titres passés : ses titres, sa surprise, Le
 *  Sans-Faute, ceux qu'elle a (une semaine peut n'avoir qu'une surprise, ou qu'un Sans-Faute). Le Pas de Côté est d'un
 *  texte, pas de la semaine : il se demande pour son jour (`pas_de_cote`). */
const SEMAINE: readonly Annonce[] = ['titres', 'surprise', 'sans_faute'];

/** Ce que le joueur a vu de ce que la révélation annonce (`ceQueLeJoueurAVu`), interrogé sans rien relire. */
export type CeQueLeJoueurAVu = {
  /** Le jour révélé à cet instant. */
  readonly jour: string;
  /** Ce que `quoi` nomme dans ce cercle, annoncé par la révélation de `jour`, vu. */
  annonce(cercle: string, jour: string, quoi: Annonce): boolean;
  /** La semaine close le dimanche `jour` dans ce cercle, vue : tout ce qu'elle annonce (`SEMAINE`), pour les titres passés,
   *  au même moment que sous les visages. */
  semaine(cercle: string, jour: string): boolean;
  /** Le verdict de sa carte `ordre` (1 à 3) de sa manche de `jour` dans ce cercle, vu. */
  verdict(cercle: string, jour: string, ordre: number): boolean;
};

/** `ceQueLeJoueurAVu`, lu seulement s'il le faut (revue de « vu annoncé », constat 3). On lui donne les jours des lignes à
 *  juger. Si aucune n'est du jour révélé, la marque ne change aucune réponse (`auJour`, dans `ceQueLeJoueurAVu` : avant ce
 *  jour, vu ; après, pas vu) : la révélation ne se recalcule pas, et les réponses viennent de cette seule borne. Sinon,
 *  elle se lit, une fois au plus par demande, même pour plusieurs listes (Le Cercle : sous les visages, puis les titres
 *  passés). Une ligne du jour révélé oubliée dans la liste ne fuirait pas : elle serait cachée jusqu'au 18h suivant. */
export type VuALaDemande = (jours: readonly string[]) => Promise<CeQueLeJoueurAVu>;

export function vuALaDemande(lire: (c: pg.ClientBase, joueur: string, maintenant: Date) => Promise<CeQueLeJoueurAVu>,
  c: pg.ClientBase, joueur: string, maintenant: Date): VuALaDemande {
  const revele = jourRevele(maintenant);
  const parLaBorne = (_cercle: string, jour: string): boolean => jour < revele;
  const sansLaMarque: CeQueLeJoueurAVu = { jour: revele, annonce: parLaBorne, semaine: parLaBorne, verdict: parLaBorne };
  let lu: Promise<CeQueLeJoueurAVu> | null = null;
  return async (jours) => (jours.includes(revele) ? (lu ??= lire(c, joueur, maintenant)) : sansLaMarque);
}

/** Le cercle d'une étape qui en porte un (une attribution, un titre, une surprise, un badge), sinon null. */
const cercleDeLEtape = (id: string): string | null => new RegExp(`^[atsb]-(${UUID})(?:-|$)`).exec(id)?.[1] ?? null;

/** Où reprendre (E3) : la dernière étape vue ; si elle a disparu, la suivante (ou la dernière) ; null au début, et après
 *  la fin (« Revoir » reprend au début).
 *  Quand le cercle de l'étape disparue n'a plus aucune étape dans la révélation (un cercle quitté, ou quitté puis
 *  retrouvé le même soir, qui passe alors au dernier rang), son ancien rang ne dit plus rien : la reprise repart au
 *  premier écran de la même sorte, par exemple le premier titre du premier cercle. Revoir un écran déjà vu ne coûte
 *  rien ; en sauter un, c'est une fuite, car l'écran suivant le ferait compter comme vu (revue du lot 3, second tour,
 *  constat 5 ; D-115, point 22). Avant : « on reprend au vote » pour les attributions d'un cercle quitté. */
export function repriseDans(vue: string | null, etapes: readonly EtapeRevelation[], cercles: readonly string[]): string | null {
  if (vue === null || vue === 'fin') return null;
  if (etapes.some((e) => e.id === vue)) return vue;
  const exacte = placeDe(vue, cercles);
  if (exacte === null) return null;
  const sonCercle = cercleDeLEtape(vue);
  const sansEtape = sonCercle !== null && !etapes.some((e) => cercleDeLEtape(e.id) === sonCercle);
  const place = sansEtape ? [exacte[0] as number, -1] : exacte;
  const suivante = etapes.find((e) => { const p = placeDe(e.id, cercles); return p !== null && avant(place, p); });
  return suivante?.id ?? etapes.at(-1)?.id ?? null;
}

const juste = (v: Verdict): boolean => v === 'juste' || v === 'juste_et_raison' || v === 'jumeau' || v === 'jumeau_et_raison';

/**
 * Les points de la semaine d'un membre, tels qu'ils étaient à la dernière révélation (revue de code du 21 décembre 2026,
 * B2 ; CONTRAT.md, 1.4). `compte_semaine.points` est tenu au geste (Deviner, 2-5) : après 18h, il porte déjà les points
 * de la manche en cours, pas encore révélée. Le lire tel quel ferait de « · 1 cette semaine » un oracle : poser un
 * visage, relire la révélation, voir si le total a monté. On en retire donc la part de la manche en cours (jour de manche
 * après le jour révélé, dans la même semaine) : ses cartes justes, comptées comme Deviner les compte (une carte dont la
 * réponse manque n'est pas dans la manche). Une seule requête, donc une seule photographie de la base : un geste qui
 * arrive en même temps ne peut pas se lire dans la différence.
 *
 * Pourquoi pas la somme des seules cartes révélées : une carte révélée dont l'auteur part après 18h part avec lui, mais
 * son point reste à la semaine (règle 4, « scores figés » ; en-tête). Le compte tenu au geste le garde ; la soustraction
 * aussi.
 */
export async function pointsReveles(c: pg.ClientBase, membre: string, jourRevele: string): Promise<number> {
  const r = await c.query<{ points: number }>(
    `SELECT GREATEST(0,
              coalesce((SELECT points FROM compte_semaine WHERE membre_id = $1 AND semaine = $2::date), 0)
              - (SELECT count(*) FROM carte k JOIN manche m ON m.id = k.manche_id
                  WHERE m.devineur_membre_id = $1 AND m.jour > $3::date AND m.jour <= $2::date
                    AND k.verdict IN ('juste', 'juste_et_raison', 'jumeau', 'jumeau_et_raison')
                    AND EXISTS (SELECT 1 FROM reponse r JOIN membre a ON a.joueur_id = r.joueur_id
                                 WHERE a.id = k.auteur_membre_id AND r.texte_id = m.texte_id)))::int AS points`,
    [membre, dimancheDeLaSemaine(jourRevele), jourRevele]);
  return r.rows[0]?.points ?? 0;
}

type CarteLue = {
  readonly id: string; readonly manche: string; readonly ordre: number; readonly auteur: string; readonly cachee: boolean;
  readonly visage: string | null; readonly pourquoi: Buffer | null; readonly verdict: Verdict | null;
};

/** Ce que le calcul rend : la révélation (null si elle n'a aucune étape), et ce que la reprise et « vu » lisent. */
type Calcul = {
  readonly jour: string; readonly revelation: Revelation | null; readonly fin: boolean; readonly cercles: readonly string[];
  /** La marque gardée, telle quelle (`reprise_revelation`). */
  readonly vue: string | null;
  /** Les cercles où Le Pas de Côté peut se montrer : ceux où l'avis se montre (règle 14). Calculés sans `badges`. */
  readonly pasDeCoteIci: ReadonlySet<string>;
};

export type OptionsRevelation = {
  /** Le tirage des départages : par défaut, celui du serveur (`tirageDuServeur`). Les tests des journées donnent le leur. */
  readonly hasard?: Hasard;
};

export function creerRevelation(d: DependancesRoutes, o: OptionsRevelation = {}): {
  table: TableDuModule<'revelation'>;
  aOuvrir(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<boolean>;
  revoir: PartieRevoir;
  vu: GestesVu<'revelation'>;
  /** Ce que le joueur a vu de ce que la révélation annonce, en une lecture (D-115 point 22). Branché à l'intégration 3 :
   *  Le Cercle (sous les visages, la surprise de la semaine, les titres passés), l'écran d'un proche (ses distinctions,
   *  ses surprises) et Mes titres (routes/cercles.ts, proche.ts, moi.ts). */
  ceQueLeJoueurAVu(c: pg.ClientBase, joueur: string, maintenant: Date): Promise<CeQueLeJoueurAVu>;
  aVuLAnnonce(c: pg.ClientBase, joueur: string, cercle: string, jour: string, quoi: Annonce, maintenant: Date): Promise<boolean>;
  aVuLeVerdict(c: pg.ClientBase, joueur: string, cercle: string, jour: string, ordre: number, maintenant: Date): Promise<boolean>;
} {
  let tirage: Hasard | null = o.hasard ?? null;
  const hasard = (): Hasard => (tirage ??= tirageDuServeur(d.config.secretSession));
  const cle = (): Buffer => {
    if (d.config.cleReponses === null) throw new Error('révélation : clé des réponses absente');
    return d.config.cleReponses;
  };

  /** La révélation du joueur à cet instant. `figer` : écrire les titres du dimanche, Le Sans-Faute, Le Pas de Côté et la
   *  lecture de la phrase s'ils ne le sont pas encore, les titres à partir de 18h11, la lecture de la phrase dès 18h
   *  (seulement dans une lecture qui le dit : `GET /api/revelation`). `badges` : calculer aussi Le Pas de Côté et la phrase de la semaine,
   *  qui lisent toutes les réponses passées. Sans eux, la révélation existe ou non de la même façon (l'un vient avec le
   *  vote, l'autre s'ajoute à une révélation qui a déjà une étape), et leurs étapes se reconnaissent à leur forme
   *  (`desMiens`) : « vu », la reprise et « Finir / Revoir » n'en ont pas besoin. `besoins` (sans `figer`) relève ce
   *  qu'une lecture qui fige aurait à écrire, et les verrous qu'elle devrait prendre d'abord (« L'ORDRE DES VERROUS »). */
  async function calculer(c: pg.ClientBase, joueur: string, maintenant: Date,
    o: { readonly figer: boolean; readonly badges: boolean; readonly besoins?: Besoins; readonly rejeu?: boolean;
      readonly phraseSansCurseur: boolean }): Promise<Calcul> {
    const { figer } = o;
    const jour = jourRevele(maintenant);
    const jourTexte = ajouterJours(jour, -1);
    const fermeture = fermetureDuJour(jourTexte);
    const cercles = await lireMesCercles(c, joueur);
    const reprise = (await c.query<{ etape: string }>('SELECT etape FROM reprise_revelation WHERE joueur_id = $1 AND jour = $2', [joueur, jour])).rows[0]?.etape ?? null;
    const ids = cercles.map((k) => k.id);
    if (cercles.length === 0) return { jour, revelation: null, fin: false, cercles: ids, vue: reprise, pasDeCoteIci: new Set() };
    const texte = await texteDuJour(c, jourTexte);
    const etapes: EtapeRevelation[] = [];
    const personnes = [...new Set(cercles.flatMap((k) => k.membres.map((m) => m.joueur)))];
    const reponses = texte === null ? new Map<string, ReponseMoteur>() : await lireReponses(c, cle(), texte.id, personnes);
    const raisons = texte === null ? [] : raisonsAffichees(texte);
    const raisonAffichee = (r: RangRaison): RaisonAffichee => raisons[r - 1] as RaisonAffichee;

    // 1. Les attributions, cercle par cercle.
    const avecCartes = new Set<string>();
    if (texte !== null) {
      const manches = (await c.query<{ id: string; cercle: string }>(
        'SELECT id, cercle_id AS cercle FROM manche WHERE devineur_membre_id = ANY ($1::uuid[]) AND jour = $2',
        [cercles.map((k) => k.moi), jour])).rows;
      const cartes = manches.length === 0 ? [] : (await c.query<CarteLue>(
        `SELECT id, manche_id AS manche, ordre, auteur_membre_id AS auteur, qui_et_pourquoi AS cachee, visage_membre_id AS visage,
                pourquoi, verdict FROM carte WHERE manche_id = ANY ($1::uuid[]) ORDER BY ordre`, [manches.map((m) => m.id)])).rows;
      for (const k of cercles) {
        const manche = manches.find((m) => m.cercle === k.id);
        if (manche === undefined) continue;
        const parMembre = new Map(k.membres.map((m) => [m.membre, m]));
        // Une carte dont l'auteur n'est plus là est partie avec lui (clé étrangère) ; une carte dont la réponse manque
        // sort de la manche, comme dans Deviner (2-5).
        const ici = cartes.filter((x) => x.manche === manche.id && reponses.has(parMembre.get(x.auteur)?.joueur ?? ''));
        if (ici.length === 0) continue;
        avecCartes.add(k.id);
        const reponseDe = (x: CarteLue): ReponseMoteur => reponses.get((parMembre.get(x.auteur) as MembreLu).joueur) as ReponseMoteur;
        // R4 et règle 11 : entre cartes identiques servies ensemble, l'auteur montré est celui de la redistribution.
        const auteurs = redistribuer(ici.map((x) => ({
          auteur: (parMembre.get(x.auteur) as MembreLu).joueur, reponse: reponseDe(x),
          designe: x.visage === null ? null : (parMembre.get(x.visage)?.joueur ?? null),
        })), k.membres.map((m) => m.joueur));
        const parJoueur = new Map(k.membres.map((m) => [m.joueur, m]));
        const points = ici.filter((x) => x.verdict !== null && juste(x.verdict)).length;
        const semaine = await pointsReveles(c, k.moi, jour);
        ici.forEach((x, i) => {
          const r = reponseDe(x);
          const verdict: Verdict = x.verdict ?? 'passe';
          const designe = x.visage === null ? null : (parMembre.get(x.visage) ?? null);
          let pari: CarteRevelee['pari'] = null;
          if (designe !== null) {
            const rang = x.cachee && x.pourquoi !== null ? dechiffrerPourquoi(cle(), x.id, x.pourquoi) : null;
            pari = { visage: visageDe(designe), pourquoi: rang === null ? null : raisonAffichee(rang) };
          } else if (verdict !== 'passe') {
            // Le membre désigné est parti après 18h : le verdict et le point restent, le pari ne se montre plus (D-067).
            pari = 'parti';
          }
          const carte: CarteRevelee = {
            position: r.niveau as Position,
            raison: x.cachee ? 'cachee' : r.raison === 'aucune' ? 'aucune' : raisonAffichee(r.raison),
            pari,
            auteur: visageDe(parJoueur.get(auteurs[i] as string) as MembreLu),
            verdict,
            // R5 : « Sa raison : « … » » sur la carte cachée, sauf si la personne et la raison sont trouvées.
            saRaison: x.cachee && !verdict.endsWith('_et_raison') && r.raison !== 'aucune' ? raisonAffichee(r.raison) : null,
          };
          etapes.push({
            id: `a-${k.id}-${x.ordre}`, type: 'attribution', cercle: cercleCourt(k), rang: i + 1, total: ici.length, carte,
            points: i === ici.length - 1 ? { aujourdhui: points, semaine } : null,
          });
        });
      }
    }

    // 2 et 3. Le vote et les auteurs, s'il avait des cartes ou avait répondu (E1).
    const maReponse = reponses.get(joueur) ?? null;
    const voteEtAuteurs = texte !== null && (avecCartes.size > 0 || maReponse !== null);
    /** Le Pas de Côté de chaque cercle où l'avis se montre (règle 14, ../badges.ts). */
    const pasDeCote = new Map<string, readonly string[]>();
    const pasDeCoteIci = new Set<string>();
    if (texte !== null && voteEtAuteurs) {
      const avis: { cercle: CercleCourt; avis: AvisCercle }[] = [];
      // Montré à qui était membre à la fermeture, ou a deviné ce texte ici (en-tête).
      const montre = (k: CercleLu) => k.monArrivee.getTime() < fermeture.getTime() || avecCartes.has(k.id);
      for (const k of cercles) if (montre(k)) pasDeCoteIci.add(k.id);
      // Le Pas de Côté d'abord, cercle par cercle dans l'ordre des verrous (`parCercle`).
      if (o.badges) {
        for (const k of parCercle(cercles.filter(montre))) {
          pasDeCote.set(k.id, await pasDeCoteDuCercle(c, cle(), {
            cercle: k.id, membres: k.membres, texte, jourTexte, jourRevele: jour, reponsesAuTexte: reponses, figer, garde: d.gardeDesBadges,
            ...(o.besoins ? { besoin: () => o.besoins?.cercles.add(k.id) } : {}),
          }));
        }
      }
      for (const k of cercles) {
        if (!montre(k)) continue;
        // Règle 10 et D-065, point 4 : les membres actuels qui l'étaient déjà à la fermeture, réponses en retard comprises.
        // La phrase suit le mot sous le trait (D-134 point 5) et dit « aussi » quand ce mot est du côté du vote que
        // l'écran écrit au-dessus (D-130 point 3). Elle lit `texte.vote.issue`, le champ même que `voteAffiche` écrit
        // (« Texte adopté. », « Texte rejeté. »), du même `texte`, dans ce même calcul : le dernier vote enregistré, à
        // chaque lecture, jamais une version datée (`texteAu` n'y sert pas), et rien n'en est rangé en base (Back-end,
        // regle-10-aussi-vote-backend.md, partie 3 ; tests/socle/avis-du-cercle.test.ts).
        const niveaux = k.membres.filter((m) => m.arrive.getTime() < fermeture.getTime())
          .map((m) => reponses.get(m.joueur)?.niveau).filter((n): n is Niveau => n !== undefined);
        const a = avisDuCercle(niveaux, texte.vote.issue);
        if (a !== null) avis.push({ cercle: cercleCourt(k), avis: { ligne: typographier(a.phrase), comptes: a.comptes, milieu: a.milieu as Position[] } });
      }
      etapes.push({ id: 'vote', type: 'vote', vote: voteAffiche(texte.vote), avis });
      const raison = maReponse === null || maReponse.raison === 'aucune' ? null : raisonDeRang(texte, maReponse.raison);
      etapes.push({ id: 'auteurs', type: 'auteurs', auteurTexte: proposePar(texte.auteur), taRaison: taRaison(raison) });
    }

    // Le dimanche, les titres de la semaine de chaque cercle où le joueur était à 18h (en-tête), et leur Sans-Faute.
    const dimanche = estDimanche(jour);
    const aFiger = dimanche && titresFigeables(jour, maintenant);
    const figeable = figer && aFiger;
    const titres = new Map<string, TitresDuCercle>();
    if (dimanche) {
      const presents = parCercle(cercles.filter((k) => k.monArrivee.getTime() < fermetureDuJour(jour).getTime()));
      const prise = figeable ? { cle: cle(), journal: d.journal, rejeu: o.rejeu === true } : null;
      if (o.besoins && aFiger) {
        // Chaque cercle encore à figer : son verrou, et ceux de ses membres de 18h (« L'ORDRE DES VERROUS »).
        const figes = new Set((await c.query<{ cercle: string }>(
          'SELECT cercle_id AS cercle FROM journee_cercle WHERE jour = $1 AND cercle_id = ANY ($2::uuid[]) AND titres_calcules',
          [jour, presents.map((k) => k.id)])).rows.map((l) => l.cercle));
        for (const k of presents.filter((x) => !figes.has(x.id))) {
          o.besoins.cercles.add(k.id);
          for (const j of presentsAuDimanche(k.membres, jour)) o.besoins.joueurs.add(j);
        }
      }
      for (const k of presents) {
        const t = await titresDuCercle(c, hasard(), k.id, k.membres, jour, maintenant, prise, d.gardeDesBadges);
        if (t !== null) titres.set(k.id, t);
      }
    }
    const titulaires = (k: CercleLu, ids: readonly (string | null)[]): Visage[] => k.membres.filter((m) => ids.includes(m.membre)).map(visageDe);

    // 4. Les badges rares, cercle par cercle : Le Pas de Côté, puis Le Sans-Faute (CONTRAT.md, 2.9 ; règle 14).
    for (const k of cercles) {
      const badges: Record<Badge, Visage[]> = {
        pas_de_cote: titulaires(k, pasDeCote.get(k.id) ?? []), sans_faute: titulaires(k, titres.get(k.id)?.sansFaute ?? []),
      };
      for (const badge of BADGES) {
        if (badges[badge].length > 0) etapes.push({ id: `b-${k.id}-${badge}`, type: 'badge', badge, cercle: cercleCourt(k), titulaires: badges[badge] });
      }
    }

    // 5. Le dimanche, les titres de la semaine, cercle par cercle.
    for (const k of cercles) {
      const t = titres.get(k.id);
      if (t === undefined) continue;
      const listes: Record<Titre, Visage[]> = {
        devin: titulaires(k, [t.devin]), mystere: titulaires(k, [t.mystere]), fidele: titulaires(k, t.fideles),
      };
      for (const titre of TITRES) {
        if (listes[titre].length > 0) etapes.push({ id: `t-${k.id}-${titre}`, type: 'titre', cercle: cercleCourt(k), titre, titulaires: listes[titre] });
      }
      if (t.surprise !== null) {
        const s = await lireTexte(c, t.surprise);
        if (s !== null) etapes.push({ id: `s-${k.id}`, type: 'surprise_semaine', cercle: cercleCourt(k), texte: texteNomme(s) });
      }
    }

    // 6. Le dimanche, la phrase de la semaine, pour lui seul, ajoutée à une révélation qui a déjà une étape (en-tête).
    // Sa lecture se garde à chaque lecture qui montre la révélation, dès 18h, phrase ou non : la première garde la ligne
    // de ce dimanche, les suivantes en retirent les tensions qui ne sont plus nettes, sans jamais en ajouter (../badges.ts ;
    // revue du lot 3, second tour, constat 1 ; D-122 ; Game design, 24 décembre, option 1). Sans autre étape, pas de révélation : rien n'est gardé, et rien n'avance (D-122,
    // point 1). Derrière un point de reprise, comme les tempéraments : si elle échoue (un droit retiré par un
    // code d'avant qui a démarré après celui-ci, une erreur 42501), la révélation est servie, la ligne ne bouge pas, et le
    // journal reçoit une ligne sans identifiant ; relue, la phrase reste la même. Un interblocage ou une place effacée
    // remonte, et la lecture se rejoue (constats 2 et 6) ; au rejeu, il est avalé aussi (troisième tour, F).
    if (dimanche && o.badges && etapes.length > 0) {
      const ph = await phraseDuDimanche(c, cle(), joueur, jour);
      if (ph.garde !== null && o.besoins) o.besoins.phrase = true;
      if (ph.garde !== null && figer) {
        await c.query('SAVEPOINT lecture_gardee');
        try {
          await c.query(ph.garde.texte, [...ph.garde.valeurs]);
          await c.query('RELEASE SAVEPOINT lecture_gardee');
        } catch (e) {
          await c.query('ROLLBACK TO SAVEPOINT lecture_gardee');
          const code = codeSql(e);
          if (code !== null && REJOUABLES.has(code) && o.rejeu !== true) throw e;
          d.journal.ecrire({ evenement: 'erreur', erreur: `lecture_gardee:${typeErreur(e)}` });
        }
      }
      // Une application d'avant cette version ne sait pas dessiner la phrase sans curseur : elle ne reçoit pas l'étape
      // (`phraseSansCurseur` faux, `connaitPhraseSansCurseur`). Seul l'envoi change : la lecture de ce dimanche se garde
      // comme pour tout autre écran, et la reprise se cale sur les étapes servies (`repriseDans`). Servie sans curseur
      // seulement si l'option vaut `true`, et chaque appelant la passe (revue de code de l'intégration 3, partie 3,
      // remarque d) : un appelant qui l'oublierait ne la servirait à personne, au lieu de la servir à tous.
      if (ph.phrase !== null && (ph.curseur !== null || o.phraseSansCurseur === true)) {
        etapes.push({ id: 'phrase', type: 'phrase_semaine', phrase: typographier(ph.phrase), curseur: ph.curseur });
      }
    }

    if (etapes.length === 0) return { jour, revelation: null, fin: false, cercles: ids, vue: reprise, pasDeCoteIci };
    return {
      jour,
      cercles: ids,
      revelation: {
        texte: texte !== null && voteEtAuteurs ? texteNomme(texte) : null,
        etapes,
        reprise: repriseDans(reprise, etapes, ids),
        jour,
        // Aucun texte ne s'est ouvert au 18h de cette révélation : le dernier écran le dit (D-198 point 5).
        sansTexte: !(await texteSOuvreLe(c, jour)),
      },
      fin: reprise === 'fin',
      vue: reprise,
      pasDeCoteIci,
    };
  }

  /** Les lectures qui n'écrivent rien : « vu », la reprise, l'état et Aujourd'hui. Sans `badges`, pas de phrase de la
   *  semaine : l'option est sans effet ici. */
  const SANS_ECRIRE = { figer: false, badges: false, phraseSansCurseur: false } as const;

  /** Une révélation attend, et n'a pas encore été ouverte (E3). Une lecture. */
  async function aOuvrir(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<boolean> {
    const jour = jourRevele(ctx.maintenant);
    const vu = (await c.query("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'revelation' AND jour = $2", [ctx.session.joueur, jour])).rowCount === 1;
    if (vu) return false;
    return (await calculer(c, ctx.session.joueur, ctx.maintenant, SANS_ECRIRE)).revelation !== null;
  }

  /**
   * Ce que le joueur a vu de ce que la révélation annonce (D-115 point 22 ; Game design, 23 décembre, partie 4 ; lot 4,
   * lectures 3 et 4), pour chaque cercle et chaque jour, en une seule lecture : sa révélation du moment, recalculée sans
   * rien écrire, une fois. Les cinq endroits de la règle (sous les visages, la surprise dans Le Cercle, l'écran d'un
   * proche, Mes titres, les titres passés) la demandent une fois par demande, puis l'interrogent autant qu'il faut.
   *
   * Un jour d'avant le jour révélé : tout est vu (le 18h suivant est passé). Un jour d'après : rien. Le jour révélé,
   * selon sa marque (l'étape vue la plus avancée, ou « fin ») par rapport à la dernière étape qui le montre dans sa
   * révélation : l'atteindre suffit pour une annonce (l'application signale une étape quand elle l'affiche, et les
   * écrans des titres et des badges n'ont rien à retourner) ; pour un verdict, il faut l'avoir passée (l'étape d'une
   * carte se signale carte fermée, et « Suivant » la retourne avant d'aller plus loin). Ce que sa révélation ne montre
   * pas : faux jusqu'au 18h suivant, à la lettre de la règle (Le Pas de Côté d'un proche, pour qui n'a pas répondu au
   * texte ; tout, pour qui est arrivé dans le cercle après le 18h du jour ; ce qui n'existe pas, sans effet).
   *
   * Limite acceptée (revue du lot 3, constat 6) : Le Fidèle arrivé entre 18h00 et 18h11 se voit sans annonce. Lue
   * jusqu'à la fin à 18h03 (« fin » : tout est vu), la révélation n'avait pas encore Le Fidèle que la réponse en retard
   * d'un proche, à 18h08, lui donne ; figé à 18h11, il paraît sous son visage sans avoir été annoncé, et « Finir » ne le
   * montre pas. Le fermer demanderait de n'annoncer les titres qu'à 18h11 : un choix de jeu.
   */
  async function ceQueLeJoueurAVu(c: pg.ClientBase, joueur: string, maintenant: Date): Promise<CeQueLeJoueurAVu> {
    const revele = jourRevele(maintenant);
    // Une lecture interne, servie à aucun écran : comme avant la remarque d, elle compte toutes les étapes qu'un écran
    // de cette version peut montrer, la phrase sans curseur comprise. Rien de ce qu'elle rend n'en dépend : la phrase
    // est la dernière étape, n'annonce rien et n'est le verdict de personne.
    const r = await calculer(c, joueur, maintenant, { figer: false, badges: true, phraseSansCurseur: true });
    const etapes = r.revelation?.etapes ?? [];
    const ici = new Set(etapes.map((e) => e.id));
    const vue = r.vue === null ? null : placeDeLaMarque(r.vue, r.cercles, (id) => ici.has(id));
    const atteinte = (estLEtape: (id: string) => boolean, passee: boolean): boolean => {
      const derniere = etapes.filter((e) => estLEtape(e.id)).at(-1);
      if (derniere === undefined) return false;
      if (r.fin) return true;
      const cible = placeDe(derniere.id, r.cercles);
      if (vue === null || cible === null) return false;
      return passee ? avant(cible, vue) : !avant(vue, cible);
    };
    const auJour = (jour: string, leJourRevele: () => boolean): boolean => (jour < revele ? true : jour > revele ? false : leJourRevele());
    return {
      jour: revele,
      annonce: (cercle, jour, quoi) => auJour(jour, () => atteinte((id) => annonce(id, cercle, quoi), false)),
      semaine: (cercle, jour) => auJour(jour, () => atteinte((id) => SEMAINE.some((q) => annonce(id, cercle, q)), false)),
      verdict: (cercle, jour, ordre) => auJour(jour, () => atteinte((id) => id === `a-${cercle}-${ordre}`, true)),
    };
  }

  /** Une seule question à `ceQueLeJoueurAVu` : ce que `quoi` nomme pour ce cercle, dans la révélation de `jour`. */
  async function aVuLAnnonce(c: pg.ClientBase, joueur: string, cercle: string, jour: string, quoi: Annonce, maintenant: Date): Promise<boolean> {
    return (await ceQueLeJoueurAVu(c, joueur, maintenant)).annonce(cercle, jour, quoi);
  }

  /** Une seule question à `ceQueLeJoueurAVu` : le verdict de sa carte `ordre` (`carte.ordre`, de 1 à 3) dans sa manche de
   *  `jour` dans ce cercle (une surprise du soir sur l'écran d'un proche, lot 4, lecture 4). */
  async function aVuLeVerdict(c: pg.ClientBase, joueur: string, cercle: string, jour: string, ordre: number, maintenant: Date): Promise<boolean> {
    return (await ceQueLeJoueurAVu(c, joueur, maintenant)).verdict(cercle, jour, ordre);
  }

  const revoir: PartieRevoir = async (c, ctx) => {
    const r = await calculer(c, ctx.session.joueur, ctx.maintenant, SANS_ECRIRE);
    if (r.revelation === null) return null;
    return r.fin ? 'revoir' : 'finir';
  };

  const vu: GestesVu<'revelation'> = {
    async revelation(c, ctx, cercle) {
      if (cercle !== null) return 'introuvable';
      const r = await calculer(c, ctx.session.joueur, ctx.maintenant, SANS_ECRIRE);
      if (r.revelation === null) return 'introuvable';
      // « Déjà vu », sans heure (D-066, point 4) ; la première ouverture seulement compte, au jour de la révélation.
      const note = await c.query(
        "INSERT INTO vu (joueur_id, objet, jour, cercle_id) VALUES ($1, 'revelation', $2, NULL) ON CONFLICT DO NOTHING", [ctx.session.joueur, r.jour]);
      if (note.rowCount === 1) {
        await ajouterCompteur(c, 'revelation_ouverte', r.jour);
        if (ouverteLeSoirMeme(ctx.maintenant, r.jour)) await ajouterCompteur(c, 'revelation_ouverte_le_soir', r.jour);
      }
      return 'note';
    },
  };

  /** La fiche d'un texte (5.4) : avant la révélation, le texte et la réponse du joueur seulement (P-26). */
  async function fiche(c: pg.ClientBase, joueur: string, maintenant: Date, id: IdTexte): Promise<Fiche | 'pas_encore_revele' | 'introuvable'> {
    const t = await lireTexte(c, id);
    if (t === null) return 'introuvable';
    const ligne = (await c.query<{ chiffre: Buffer }>('SELECT chiffre FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [joueur, id])).rows[0];
    let taReponse: ReponseAffichee | null = null;
    if (ligne !== undefined) {
      const r = dechiffrerReponse(cle(), joueur, id, ligne.chiffre);
      if (r === null) throw new Error('fiche : une réponse ne s’ouvre pas');
      taReponse = { position: r.position, raison: r.raison === 0 ? 'aucune' : (raisonsAffichees(t)[r.raison - 1] as RaisonAffichee) };
    }
    const tete = { id: t.id, titre: typographier(t.titre), lignes: lignesDe(t) };
    if (t.role === 'reserve') return 'pas_encore_revele';
    if (t.role === 'entree') {
      // Révélé à l'entrée, aussitôt la réponse donnée (D-006) : seulement pour qui y a répondu. Le jour écrit est celui
      // de son premier accord, qui précède de peu sa première réponse (« Pour commencer · 4 mars », E6).
      if (taReponse === null) return 'pas_encore_revele';
      const accord = (await c.query<{ jour: Date | null }>('SELECT min(donne_le) AS jour FROM consentement WHERE joueur_id = $1', [joueur])).rows[0]?.jour ?? null;
      return { ...tete, taReponse, revelation: { faite: true, quand: accord === null ? typographier('Pour commencer') : pourCommencer(partiesParis(accord).dateISO), ...apres(t) } };
    }
    const jour = await jourDuTexte(c, id);
    if (jour === null || jourDeDateISO(jour) > jourDeDateISO(jourARepondre(maintenant))) return 'pas_encore_revele';
    if (maintenant.getTime() < revelationDuTexte(jour).getTime()) return { ...tete, taReponse, revelation: { faite: false, quand: voteEtAuteursA(jour) } };
    return { ...tete, taReponse, revelation: { faite: true, quand: reveleLe(jour), ...apres(t) } };
  }

  const table: TableDuModule<'revelation'> = {
    'GET /api/revelation': {
      lire: rien,
      async traiter(ctx) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        // Une lecture qui fige un calcul (transaction.ts) : les titres du dimanche et Le Sans-Faute, écrits une fois, à la
        // première lecture à partir de 18h11, puis relus tels quels ; de même Le Pas de Côté, dès 18h. La lecture de la
        // phrase de la semaine se garde dès 18h ; ensuite, une relecture en retire seulement les tensions qui ne sont plus
        // nettes (../badges.ts). Rejouée, la lecture n'écrit plus rien.
        // En deux temps (« L'ORDRE DES VERROUS ») : le calcul sans rien écrire ; s'il y a à écrire, les verrous des joueurs,
        // puis des cercles, chacun en ordre croissant, puis le même calcul, qui écrit. Le plus souvent, rien n'est à écrire.
        // Une écriture qui croise un départ (tant que les départs ne prennent pas le verrou du cercle, lot 7) ou un état
        // changé entre les deux temps peut finir en interblocage (40P01) ou sur une place effacée (23503) : la base annule
        // tout ; la lecture se rejoue une fois, et le journal le dit, sans rien du joueur (revue du lot 3, constat 3).
        // La phrase sans curseur, seulement à un écran qui sait la dessiner (`connaitPhraseSansCurseur`).
        const phraseSansCurseur = connaitPhraseSansCurseur(ctx);
        // Rien à révéler : la réponse dit aussi, dans la même transaction, si un texte s'est ouvert à ce 18h
        // (`rienAReveler`).
        const servir = async (c: pg.ClientBase, lu: Calcul) => (lu.revelation === null ? rienAReveler(c, lu.jour) : { donnees: lu.revelation });
        const lire = (rejeu: boolean) => commeLeJoueur(d.pools.jeu, ctx, async (c) => {
          const besoins: Besoins = { cercles: new Set(), joueurs: new Set(), phrase: false };
          const lu = await calculer(c, ctx.session.joueur, ctx.maintenant, { figer: false, badges: true, besoins, phraseSansCurseur });
          if (besoins.cercles.size === 0 && !besoins.phrase) return servir(c, lu);
          await verrouillerLesTemperaments(c, besoins.joueurs);
          for (const k of [...besoins.cercles].sort()) await verrouillerLeCercle(c, k);
          return servir(c, await calculer(c, ctx.session.joueur, ctx.maintenant, { figer: true, badges: true, rejeu, phraseSansCurseur }));
        }, { figerUnCalcul: true });
        let r: Awaited<ReturnType<typeof lire>>;
        try {
          r = await lire(false);
        } catch (e) {
          const code = codeSql(e);
          if (code === null || !REJOUABLES.has(code)) throw e;
          d.journal.ecrire({ evenement: 'erreur', route: 'GET /api/revelation', erreur: `rejouee:${code}` });
          r = await lire(true);
        }
        return r;
      },
    },
    'POST /api/revelation/etape': {
      lire(corps) {
        // `{ etape }` (une application d'avant la revue du lot 3) ou `{ etape, jour }` ; rien d'autre.
        const cles = corps === null ? '' : Object.keys(corps).sort().join(',');
        const etape = corps?.etape;
        if ((cles !== 'etape' && cles !== 'etape,jour') || typeof etape !== 'string' || !(etape === 'fin' || ETAPE.test(etape))) return undefined;
        if (cles === 'etape') return { etape };
        const jour = corps?.jour;
        return typeof jour === 'string' && JOUR_ISO.test(jour) ? { etape, jour } : undefined;
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        const issue = await commeLeJoueur(d.pools.jeu, ctx, async (c) => {
          const r = await calculer(c, ctx.session.joueur, ctx.maintenant, SANS_ECRIRE);
          if (r.revelation === null) return rienAReveler(c, r.jour);
          // Le signal d'une révélation d'un autre jour (restée ouverte à travers 18h : Marie touche « Suivant » à 18h00:30
          // sur celle d'hier) ne déplace pas la reprise de celle du jour (revue du lot 3, constat 2).
          if (e.jour !== undefined && e.jour !== r.jour) return 'note' as const;
          // Une étape qui vient de disparaître (un départ) se garde quand même, si elle est de ses cercles : la reprise
          // donnera la suivante. Une autre forme n'est pas gardée.
          const connue = e.etape === 'fin' || r.revelation.etapes.some((x) => x.id === e.etape) || desMiens(e.etape, r.cercles);
          // La marque ne recule pas (`remplaceLaMarque`) : la gardée se relit sous verrou, pour que deux signaux en même
          // temps (deux « Suivant » rapides) ne la fassent pas reculer.
          if (connue) {
            const posee = await c.query(
              `INSERT INTO reprise_revelation (joueur_id, jour, etape) VALUES ($1, $2, $3) ON CONFLICT (joueur_id, jour) DO NOTHING`,
              [ctx.session.joueur, r.jour, e.etape]);
            if (posee.rowCount === 0) {
              const gardee = (await c.query<{ etape: string }>(
                'SELECT etape FROM reprise_revelation WHERE joueur_id = $1 AND jour = $2 FOR UPDATE', [ctx.session.joueur, r.jour])).rows[0]?.etape;
              // Cette lecture ne calcule pas Le Pas de Côté (`SANS_ECRIRE`) : le sien se prend à son rang s'il peut se montrer
              // dans son cercle (`pasDeCoteIci`), sinon avant tous les cercles, comme une étape absente ; « vu »
              // (`ceQueLeJoueurAVu`) le calcule, lui. Ainsi la marque restée sur Le Pas de Côté d'un cercle quitté puis
              // retrouvé le même soir cède aux badges des autres cercles (troisième tour, C). Limite (quatrième tour, I) : Le
              // Pas de Côté d'un titulaire parti, dans un cercle resté. Le cercle est dans `pasDeCoteIci`, mais l'étape n'existe
              // plus : la marque garde son rang ici, alors que « vu » la place avant tous les cercles. Les badges des cercles
              // d'avant, remontrés par la reprise, ne la remplacent pas, et restent « non vus » jusqu'au premier titre ou à
              // « fin ». C'est le sens sûr ; le fermer demanderait de calculer les badges ici.
              const ici = new Set(r.revelation.etapes.map((x) => x.id));
              const presente = (id: string) => ici.has(id) || (id.endsWith('-pas_de_cote') && r.pasDeCoteIci.has(cercleDeLEtape(id) ?? ''));
              if (gardee !== undefined && remplaceLaMarque(e.etape, gardee, r.cercles, presente)) {
                await c.query('UPDATE reprise_revelation SET etape = $3 WHERE joueur_id = $1 AND jour = $2', [ctx.session.joueur, r.jour, e.etape]);
              }
            }
          }
          return 'note' as const;
        });
        return issue === 'note' ? { donnees: { note: true } } : issue;
      },
    },
    'POST /api/fiche': {
      lire(corps) {
        return champsExacts(corps, ['texte']) && typeof corps.texte === 'string' && ID_TEXTE.test(corps.texte) ? { texte: corps.texte } : undefined;
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        const r = await commeLeJoueur(d.pools.jeu, ctx, (c) => fiche(c, ctx.session.joueur, ctx.maintenant, e.texte));
        return typeof r === 'string' ? { erreur: r } : { donnees: r };
      },
    },
  };

  return { table, aOuvrir, revoir, vu, ceQueLeJoueurAVu, aVuLAnnonce, aVuLeVerdict };
}

// --- Le dimanche, avant 18h : des titres ce soir ? -----------------------------------------------------------------

/**
 * Des titres tomberont-ils ce soir dans un de ses cercles ? Le dimanche, avant 18h, pour ce qui attend le joueur à 18h :
 * le compte à rebours (« Révélation dans … », E1 ; 2-6) et le message de 18h (« Ce soir, aussi : les titres de la
 * semaine. » ; 2-8, D-043 : préparé avant 18h, seulement lu à 18h). Calculé comme à 18h (`titresDuCercle`), sur les comptes
 * tenus jusqu'ici, sans rien écrire : une seule règle pour les trois, ils ne peuvent pas se contredire (lecture de Game
 * design, etape2-lectures-gd.md, 2-6 lecture 6). Faux un autre jour. Dans une transaction déjà ouverte au nom du joueur.
 */
export async function titresCeSoir(c: pg.ClientBase, hasard: Hasard, joueur: string, maintenant: Date,
  garde: GardeDesBadges): Promise<boolean> {
  const dimanche = jourDeJeu(maintenant);
  if (!estDimanche(dimanche)) return false;
  for (const k of await lireMesCercles(c, joueur)) {
    const t = await titresDuCercle(c, hasard, k.id, k.membres, dimanche, maintenant, null, garde);
    if (t !== null && (t.devin !== null || t.mystere !== null || t.fideles.length > 0 || t.surprise !== null || t.sansFaute.length > 0)) return true;
  }
  return false;
}

// --- La fiche, après la révélation ---------------------------------------------------------------------------------

function lignesDe(t: TexteGarde): Fiche['lignes'] {
  const [a, b, c] = t.lignes;
  return [typographier(a), typographier(b), typographier(c)];
}

/** Ce que la fiche montre après 18h (5.4 ; E4, E5) : le vote daté, l'auteur, les quatre raisons et leurs députés, le
 *  lien du scrutin, et la ligne d'erratum (règle 20 ; jamais pour une erreur d'étiquette, qui ne se montre pas). */
function apres(t: TexteGarde): Omit<Extract<Fiche['revelation'], { faite: true }>, 'faite' | 'quand'> {
  return {
    vote: voteAffiche(t.vote),
    auteurTexte: proposePar(t.auteur),
    raisons: raisonsDansLOrdre(t).map((r) => ({ texte: typographier(r.texte), depute: deputeDeLaFiche(r.depute) })),
    lienScrutin: t.lienScrutin,
    erratum: ligneErratum(t.erratum),
  };
}

/** « Corrigé le 12 novembre : le vote a eu lieu le 3 juin, pas le 3 mai. » (CONTRAT.md, partie 11, « Texte corrigé »). */
export function ligneErratum(e: TexteGarde['erratum']): string | null {
  if (e === null || e.sorte === 'etiquette') return null;
  const ce = e.texte.endsWith('.') ? e.texte : `${e.texte}.`;
  return typographier(`Corrigé le ${dateCourte(e.date)} : ${ce}`);
}

// --- Les titres figés avant le lundi 18h, et Le Pas de Côté de la veille, par le planificateur ----------------------

/** Le dernier dimanche dont les titres sont tombés à cet instant (à 18h11 au moins). */
export function dernierDimanche(maintenant: Date): string {
  const d = jourRevele(maintenant);
  const z = jourDeDateISO(d);
  let dimanche = ajouterJours(d, -((jourSemaine(z) + 1) % 7));
  if (!titresFigeables(dimanche, maintenant)) dimanche = ajouterJours(dimanche, -7);
  return dimanche;
}

/**
 * Fige les titres du dernier dimanche dans chaque cercle où ils ne le sont pas encore (CONTRAT.md, partie 9, point 11).
 * Appelé par le planificateur chaque jour, avant le ménage (planificateur.ts) : au plus tard le lundi, avant que le
 * ménage du mardi n'efface les comptes d'attributions par texte. Le ménage lit quels cercles attendent ; chaque cercle se
 * fige ensuite au nom d'un de ses membres, sous le module du jeu, exactement comme à sa première lecture : le serveur ne
 * voit rien d'un autre cercle, et rien n'est écrit qu'un membre n'aurait écrit en ouvrant la révélation. Rend le nombre
 * de cercles figés ; le journal ne reçoit aucun identifiant (P-07).
 */
export async function figerLesTitresEnAttente(x: {
  pools: { jeu: pg.Pool; menage: pg.Pool };
  hasard: Hasard;
  journal: Journal;
  maintenant: Date;
  /** La clé des réponses (`config.cleReponses`) : les tempéraments la demandent (`titresDuCercle`), et
   *  Le Pas de Côté de la dernière révélation se fige ici aussi (`figerLesPasDeCoteEnAttente`). */
  cle: Buffer;
  /** La garde des badges rares (../badges.ts, en tête) : obligatoire, comme pour la révélation. */
  garde: GardeDesBadges;
}): Promise<number> {
  const dimanche = dernierDimanche(x.maintenant);
  const ctx: Contexte = { maintenant: x.maintenant, session: null, lecture: false };
  const attente = await aLHeure(x.pools.menage, ctx, async (c) => (await c.query<{ cercle: string; joueur: string }>(
    `SELECT k.id AS cercle, (SELECT m.joueur_id FROM membre m WHERE m.cercle_id = k.id ORDER BY m.arrive_le, m.id LIMIT 1) AS joueur
       FROM cercle k
      WHERE NOT EXISTS (SELECT 1 FROM journee_cercle j WHERE j.cercle_id = k.id AND j.jour = $1 AND j.titres_calcules)
        AND EXISTS (SELECT 1 FROM membre m WHERE m.cercle_id = k.id AND m.arrive_le < $2)`,
    [dimanche, fermetureDuJour(dimanche)])).rows);
  let figes = 0;
  for (const a of attente) {
    try {
      await commeJoueurDesigne(x.pools.jeu, ctx, a.joueur, async (c) => {
        const membres = await lireMembres(c, [a.cercle]);
        await titresDuCercle(c, x.hasard, a.cercle, membres, dimanche, x.maintenant, { cle: x.cle, journal: x.journal }, x.garde);
      });
      figes += 1;
    } catch (e) {
      x.journal.ecrire({ evenement: 'erreur', erreur: typeErreur(e) });
    }
  }
  await figerLesPasDeCoteEnAttente({ pools: x.pools, cle: x.cle, journal: x.journal, maintenant: x.maintenant, garde: x.garde });
  return figes;
}

/** Les révélations d'avant la dernière que le planificateur rattrape : un serveur arrêté deux ou trois jours (revue du
 *  lot 3, constat 10). */
const PAS_DE_COTE_RATTRAPES = 3;

/**
 * Fige Le Pas de Côté de la dernière révélation dans chaque cercle (règle 14 : « ensuite, il vit comme un titre ») :
 * sous les visages, dans Mes titres et dans les titres passés, même si personne du cercle n'a ouvert la révélation
 * avant le 18h suivant. Appelé avec les titres, chaque jour avant le ménage (le matin : la révélation de la veille vaut
 * encore jusqu'à 18h). Rattrape aussi les trois révélations d'avant (`PAS_DE_COTE_RATTRAPES`), si le planificateur n'a
 * pas tourné : déjà figées, elles se relisent sans rien écrire. Comme pour les titres, chaque cercle se calcule au nom
 * d'un de ses membres, exactement comme à sa première lecture : le calcul rend ce que la révélation a montré ou
 * montrera (../badges.ts, « tel qu'il était »). C'est vrai aussi autour d'une mise en ligne : une révélation que cette
 * version n'a pas servie dès 18h n'a pas de Pas de Côté, ni ici ni dans la révélation (`garde` ; ../badges.ts, « les
 * jours des badges rares »). Rend le nombre de cercles où un Pas de Côté de la dernière révélation est
 * écrit ou déjà là ; le journal ne reçoit aucun identifiant (P-07).
 */
export async function figerLesPasDeCoteEnAttente(x: {
  pools: { jeu: pg.Pool; menage: pg.Pool };
  cle: Buffer;
  journal: Journal;
  maintenant: Date;
  /** La garde des badges rares (../badges.ts, en tête). */
  garde: GardeDesBadges;
}): Promise<number> {
  let derniere = 0;
  for (let k = 0; k <= PAS_DE_COTE_RATTRAPES; k++) {
    const n = await figerLesPasDeCoteDuJour(x, ajouterJours(jourRevele(x.maintenant), -k));
    if (k === 0) derniere = n;
  }
  return derniere;
}

/** Les Pas de Côté de la révélation du jour `jour` (celle du texte de la veille), dans chaque cercle. */
async function figerLesPasDeCoteDuJour(x: Parameters<typeof figerLesPasDeCoteEnAttente>[0], jour: string): Promise<number> {
  const jourTexte = ajouterJours(jour, -1);
  const ctx: Contexte = { maintenant: x.maintenant, session: null, lecture: false };
  const cercles = await aLHeure(x.pools.menage, ctx, async (c) => (await c.query<{ cercle: string; joueur: string }>(
    `SELECT k.id AS cercle, (SELECT m.joueur_id FROM membre m WHERE m.cercle_id = k.id ORDER BY m.arrive_le, m.id LIMIT 1) AS joueur
       FROM cercle k
      WHERE EXISTS (SELECT 1 FROM calendrier WHERE jour = $2)
        AND EXISTS (SELECT 1 FROM membre m WHERE m.cercle_id = k.id AND m.arrive_le < $1)`,
    [fermetureDuJour(jourTexte), jourTexte])).rows);
  let avec = 0;
  for (const a of cercles) {
    try {
      const n = await commeJoueurDesigne(x.pools.jeu, ctx, a.joueur, async (c) => {
        const texte = await texteDuJour(c, jourTexte);
        if (texte === null) return 0;
        const membres = await lireMembres(c, [a.cercle]);
        const reponses = await lireReponses(c, x.cle, texte.id, membres.map((m) => m.joueur));
        return (await pasDeCoteDuCercle(c, x.cle, {
          cercle: a.cercle, membres, texte, jourTexte, jourRevele: jour, reponsesAuTexte: reponses, figer: true, garde: x.garde,
        })).length;
      });
      if (n > 0) avec += 1;
    } catch (e) {
      x.journal.ecrire({ evenement: 'erreur', erreur: typeErreur(e) });
    }
  }
  return avec;
}

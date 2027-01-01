// Les textes du jeu dans le serveur (étape 2, travail 2-1 ; jeu/textes/FORMAT.md ; contrat.ts, partie 14) : l'import
// du lot au démarrage, le calendrier, et la lecture des textes pour les autres travaux.
//
// 1. L'import, au démarrage (principal.ts), au nom du propriétaire des tables, seul à pouvoir écrire `texte` et
//    `calendrier` (migration 0002). Le chemin va dans un seul sens : le dépôt, puis la base (FORMAT.md, « En bref »).
//    - Le fichier passe d'abord les contrôles C1 à C29 (controles-textes.ts), avec les confirmations de Contenu
//      (`confirmations.json`, à côté du lot), puis C26 et C27 avec la date du premier jour. C21 lit aussi le registre des
//      entrées (`entrees.json`, à côté du lot ; D-162) : sans lui, ou s'il est illisible, la règle sur le lot entier.
//      Avec lui, l'import refuse un lot `final` dont le registre est en retard (une ligne manque, ou n'a plus le rang ou
//      la clé du texte, `textesEnRetard` ; seconde revue, D7), et vérifie, dans la transaction, que le registre et le
//      calendrier de la base disent les mêmes textes sautés (`desaccordsDesSautes`).
//    - En ligne, un lot `provisoire` ou `exemple` est refusé (C31).
//    - Puis, dans une seule transaction, sous un verrou (deux conteneurs qui démarrent ensemble pendant une mise en
//      ligne n'importent pas deux fois) : C30 et C32 contre ce que la base a déjà.
//    - Un refus laisse la base telle qu'elle était : le serveur démarre avec le lot précédent, et le journal ne dit
//      que le numéro du contrôle (P-07). Relancer l'import d'un lot inchangé ne change rien.
// 2. Le calendrier : le texte du jour de rang k s'ouvre à 18h, heure de Paris, le k-ième jour du test, à partir de
//    `PREMIER_JOUR`, réglé chez l'hébergeur par le porteur. Il est donc le texte du jour de jeu P + k (le jour de jeu
//    porte le nom du jour où il finit, CONTRAT.md partie 3) : `calendrier.jour` = P + k. Exemple : avec
//    PREMIER_JOUR=2027-02-15, le texte de rang 1 s'ouvre le lundi 15 février à 18h, se ferme le mardi 16 à 18h, se
//    devine le mercredi et se révèle le mercredi 17 à 18h.
// 3. « Déjà ouvert » (C30) : un texte du jour dont 18h, la veille de son jour de jeu, est passé ; un texte d'entrée dès
//    qu'il est dans la base, car il peut être servi à tout moment, avant même le premier jour (le défi, le relecteur
//    d'Apple). Un texte ouvert ne change qu'avec un erratum nouveau, et ne quitte ni son rôle, ni son rang, ni son jour.
//    Le lot s'allonge en fin de calendrier sans toucher aux textes ouverts. Un soir vide que l'écran a pu annoncer reste
//    vide (le gel des soirs vides, `soirFigeVide`, D-198 point 7).
// 4. La lecture : les autres travaux lisent les textes par les fonctions de la fin de ce fichier, dans leur propre
//    transaction (module du jeu, qui a le droit de lire `texte` et `calendrier`). Les fonctions qui font un type du
//    contrat posent la typographie d'affichage (phrases.ts, E10) et ne prennent que les champs permis avant 18h :
//    jamais le vote, l'auteur, la tension, le sens, les députés ni les extraits (P-26, FORMAT.md partie 4).
// 5. Les versions remplacées (la migration des versions ; Back-end, 24 décembre 2026, second avis, voie (c)). Un texte
//    ouvert corrigé par un erratum (règle 20) change sur place dans `texte` ; l'import range d'abord la version qu'il
//    remplace dans `texte_version`, datée du jour de jeu de l'import : une ligne par version, et, pour deux corrections
//    le même jour de jeu, la première version remplacée. Les fonctions de lecture rendent chaque texte avec ses
//    versions remplacées (`versions`, de la plus ancienne à la plus récente) ; `texteAu` (badges.ts) y choisit celle
//    d'un jour. Tout calcul daté (un jour de jeu passé) lit ses textes par `texteAu`, jamais par `texteMoteur`, qui
//    rend la version d'aujourd'hui : un calcul daté qui lirait le texte d'aujourd'hui casserait « tel qu'il était »
//    sans que rien ne le signale (Back-end, second avis, piège 3). Moi, « Emporter mes données », Deviner et la phrase
//    du jour lisent la version d'aujourd'hui, par `texteMoteur`.
//
// Ce que la base garde d'un texte (`texte.contenu`) : le texte du lot tel quel, sans les champs qui ont leur colonne
// (`id`, `role`, `tension`, `sens`, `empreinte`, `erratum`), plus `ordreRaisons`, l'ordre d'affichage calculé à
// l'import (C32 le compare au suivant). Des données publiques de l'Assemblée (P-14), aucune donnée de joueur.
//
// Les réglages lus ici (et non dans config.ts, pour ne pas changer ce que signalent ses tests) :
// - `PREMIER_JOUR` (« AAAA-MM-JJ ») : sans lui, aucun calendrier ; les textes d'entrée sont importés quand même, et
//   un calendrier déjà en base fait refuser l'import (il ne se reconstruit pas sans sa date) ;
// - `FICHIER_TEXTES`, en local seulement (refusé chez l'hébergeur et sur GitHub, comme les réglages de
//   développement) : le chemin d'un lot, relatif à jeu/ ou absolu. Par défaut, en local, `textes/exemple.json` : un
//   agent qui lance le serveur sur sa machine ne charge jamais le vrai lot sans le demander. En ligne, toujours
//   `textes/a-ne-pas-ouvrir/lot-test.json` (D-070).

import { existsSync, readFileSync } from 'node:fs';
import { dirname, isAbsolute, join } from 'node:path';
import type pg from 'pg';
import type {
  DateCivile, IdTexte, RaisonAffichee, RaisonDuTexte, RangRaison, TexteARepondre, TexteCourt, TexteDuLot,
  TexteNomme,
} from '../contrat.ts';
import { creerPoolModule, enTransaction } from '../base/connexion.ts';
import { retraitPermis } from '../regles/heure.ts';
import type { TexteMoteur } from '../regles/types.ts';
import type { ModeRoles } from './config.ts';
import {
  controlerFichierTextes, estBloquant, jourDeJeuDuRang, jsonCanonique, lireConfirmations, lireEntrees, ordreDesRaisons, textesEnRetard,
  textesSautes, LEGISLATURE_INVENTEE,
  type Constat, type Controle, type Motif, type RegistreDesEntrees, type Verdict,
} from './controles-textes.ts';
import { environnementProtege } from './garde-horaires.ts';
import { ajouterJours, fermetureDuJour, jourDeDateISO, jourDeJeu, ouvertureDuJour, partiesParis, type Horloge } from './horloge.ts';
import type { Journal } from './journal.ts';
import { typographier } from './phrases.ts';

// --- Les réglages ------------------------------------------------------------------------------------------------------

/** Le dossier jeu/ : les chemins des lots s'y rapportent. */
export const RACINE_DU_JEU = join(import.meta.dirname, '..', '..');
/** Le vrai lot (D-070), le seul que le serveur lise en ligne. */
export const LOT_EN_LIGNE = 'textes/a-ne-pas-ouvrir/lot-test.json';
/** Le lot par défaut en local : l'exemple inventé de FORMAT.md, partie 9. */
export const LOT_LOCAL = 'textes/exemple.json';
/** Le fichier des confirmations de Contenu, à côté du lot (controles-textes.ts, sorte « à confirmer »). */
export const NOM_CONFIRMATIONS = 'confirmations.json';
/** Le registre des entrées, à côté du lot (controles-textes.ts, C21 ; D-162). */
export const NOM_ENTREES = 'entrees.json';

export type ReglagesTextes = {
  /** Le chemin absolu du lot. */
  readonly fichier: string;
  /** Le chemin absolu du fichier des confirmations (il peut ne pas exister). */
  readonly confirmations: string;
  /** Le chemin absolu du registre des entrées (il peut ne pas exister). */
  readonly entrees: string;
  readonly premierJour: DateCivile | null;
  /** Les NOMS des réglages absents ou illisibles, jamais leur valeur. */
  readonly manquants: readonly string[];
  /** Les NOMS des réglages refusés ici (FICHIER_TEXTES chez l'hébergeur ou sur GitHub) : le serveur ne démarre pas. */
  readonly refuses: readonly string[];
};

export function lireReglagesTextes(env: NodeJS.ProcessEnv, o: { readonly enLigne: boolean }): ReglagesTextes {
  const manquants: string[] = [];
  const refuses: string[] = [];
  const val = (nom: string): string | null => (env[nom] === undefined || env[nom]!.trim() === '' ? null : env[nom]!.trim());
  let premierJour: DateCivile | null = null;
  const p = val('PREMIER_JOUR');
  if (p === null) manquants.push('PREMIER_JOUR');
  else {
    try {
      jourDeDateISO(p);
      premierJour = p;
    } catch {
      manquants.push('PREMIER_JOUR');
    }
  }
  const demande = val('FICHIER_TEXTES');
  if (demande !== null && (o.enLigne || environnementProtege(env))) refuses.push('FICHIER_TEXTES');
  const relatif = o.enLigne ? LOT_EN_LIGNE : (demande ?? LOT_LOCAL);
  const fichier = isAbsolute(relatif) ? relatif : join(RACINE_DU_JEU, relatif);
  return {
    fichier, confirmations: join(dirname(fichier), NOM_CONFIRMATIONS), entrees: join(dirname(fichier), NOM_ENTREES), premierJour, manquants,
    refuses,
  };
}

// --- Le calendrier ----------------------------------------------------------------------------------------------------

/** Le jour de jeu du texte du jour de rang k : P + k (FORMAT.md, partie 3). Défini dans controles-textes.ts, qui reste
 *  sans base et compte l'âge des votes depuis ce jour-là (C27) : le calendrier et le contrôle ont la même source. */
export { jourDeJeuDuRang };

/** Le rang du texte du jour de jeu d : d − P (0 ou moins : avant le premier texte). */
export function rangDuJourDeJeu(premierJour: DateCivile, jour: DateCivile): number {
  return jourDeDateISO(jour) - jourDeDateISO(premierJour);
}

/** Le texte du jour de jeu d s'ouvre à 18h, heure de Paris, le jour civil d − 1. */
export function ouvertureDuTexte(jour: DateCivile): Date {
  return ouvertureDuJour(jour);
}

/** … et se ferme à 18h le jour d (18h10 pour une réponse en retard, règle 6 : `reponseAcceptee`, regles/heure.ts). */
export function fermetureDuTexte(jour: DateCivile): Date {
  return fermetureDuJour(jour);
}

/** … et se révèle à 18h le jour d + 1 (lecture A, D-010). */
export function revelationDuTexte(jour: DateCivile): Date {
  return fermetureDuJour(ajouterJours(jour, 1));
}

/** Vrai si le texte du jour de jeu d est ouvert à cet instant (18h00 pile compte : 17:59:59 ne l'est pas). */
export function texteOuvert(jour: DateCivile, maintenant: Date): boolean {
  return maintenant.getTime() >= ouvertureDuTexte(jour).getTime();
}

/** Le gel des soirs vides (D-198 point 7 ; FORMAT.md, partie 10, C30). Un soir sans texte que l'écran a pu annoncer reste
 *  sans texte, pour qu'aucun import ne démente l'annonce :
 *  - ce soir, dès 18h la veille (« Pas de nouveau texte à 18h. ») ;
 *  - demain soir, quand ce soir a un texte (« {Jour} à 18h, pas de nouveau texte. », pendant tout le jour de jeu qui le
 *    précède ; l'annonce ne se fait que devant le premier soir vide d'une série).
 *  Le texte qu'un lot met ensuite à ce rang est rangé, jamais servi : il est sauté, comme celui d'un jour déjà ouvert resté
 *  vide (D-075), et le registre des entrées le déclare sauté. Le gel compte depuis le jour de jeu en cours une demi-heure
 *  plus tard (`MARGE_DU_GEL_MS`) : un import qui démarre à 17h45 ne remplit pas un soir que l'écran dira vide à 18h, et la
 *  lecture du calendrier que le planificateur fait à 17h45 n'est plus démentie (D-198 point 2). Le gel ne retient que
 *  l'absence : un texte pas encore ouvert peut toujours quitter le lot (un retrait pour une erreur de fond n'attend
 *  jamais, D-164 point 3), et son soir devient vide sans annonce, comme avant. La règle d'exploitation, et son exemple,
 *  mot pour mot de FORMAT.md (partie 7, le registre des entrées) : « un texte nouveau est sauté si son soir a déjà pu
 *  être annoncé vide : ce soir, ou demain soir quand ce soir a un texte ; après 17h30, compter depuis demain. » Exemple :
 *  le dernier texte s'ouvre le mercredi à 18h. Importé le mardi à 10h, l'allongement voit son texte du jeudi 18h servi.
 *  Importé le mardi à 17h45, ce texte est sauté (l'écran annonce « Jeudi à 18h, pas de nouveau texte. » dès 18h), et
 *  celui du vendredi 18h est servi. */
export const MARGE_DU_GEL_MS = 30 * 60_000;

/** Le jour de jeu depuis lequel le gel compte : celui qui sera en cours dans une demi-heure. */
export function jourDuGel(maintenant: Date): DateCivile {
  return jourDeJeu(new Date(maintenant.getTime() + MARGE_DU_GEL_MS));
}

/** Vrai si le jour de jeu `jour` (son texte s'ouvre le soir `jour` − 1), sans ligne au calendrier, n'en recevra plus :
 *  son soir a pu s'annoncer vide (`MARGE_DU_GEL_MS`, en tête). `aUnTexte` : la ligne d'un jour de jeu existe. Vrai aussi
 *  pour un jour déjà ouvert, que C30 garde de toute façon. */
export function soirFigeVide(jour: DateCivile, aUnTexte: (jour: DateCivile) => boolean, maintenant: Date): boolean {
  const g = jourDuGel(maintenant);
  const ecart = jourDeDateISO(jour) - jourDeDateISO(g);
  return ecart <= 1 || (ecart === 2 && aUnTexte(ajouterJours(g, 1)));
}

/** Le jour de jeu dont on répond au texte à cet instant (le jour de jeu en cours). */
export function jourARepondre(maintenant: Date): DateCivile {
  return jourDeJeu(maintenant);
}

/** Le jour de jeu dont on devine le texte à cet instant (la veille du jour de jeu en cours). */
export function jourADeviner(maintenant: Date): DateCivile {
  return ajouterJours(jourDeJeu(maintenant), -1);
}

// --- Ce que la base garde ------------------------------------------------------------------------------------------------

export type IdRaison = RaisonDuTexte['id'];

/** Une version d'un texte ouvert qu'une correction a remplacée (`texte_version`, la migration des versions) : le texte
 *  tel qu'il était jusqu'à la veille du jour de jeu `remplaceeLe`, l'ordre de ses raisons compris. */
export type VersionRemplacee = {
  readonly remplaceeLe: DateCivile;
  readonly texte: TexteDuLot & { readonly ordreRaisons: readonly IdRaison[] };
};

/** Un texte tel que la base le garde : le texte du lot, l'ordre d'affichage de ses raisons, la date de son retrait des
 *  portraits (règle 20 : un erratum `repondu`), et ses versions remplacées, de la plus ancienne à la plus récente. Un
 *  calcul daté ne le lit que par `texteAu` (badges.ts), qui choisit la version de son jour (en tête, point 5). */
export type TexteGarde = TexteDuLot & {
  readonly ordreRaisons: readonly IdRaison[];
  readonly retireDesPortraitsLe: DateCivile | null;
  readonly versions: readonly VersionRemplacee[];
};

type LigneTexte = {
  id: string; role: TexteDuLot['role']; tension: TexteDuLot['tension']; sens: number; contenu: Record<string, unknown>;
  empreinte: string; erratum: TexteDuLot['erratum']; retire: string | null;
};
const COLONNES = 'id, role, tension, sens, contenu, empreinte, erratum, retire_des_portraits_le::text AS retire';

/** Le texte du lot rangé dans une ligne de `texte` ou de `texte_version` : ses colonnes, et son contenu. */
function texteDeLaLigne(l: Omit<LigneTexte, 'retire'>): TexteDuLot & { readonly ordreRaisons: readonly IdRaison[] } {
  const { ordreRaisons, ...reste } = l.contenu as { ordreRaisons: IdRaison[] } & Record<string, unknown>;
  return {
    ...(reste as Omit<TexteDuLot, 'id' | 'role' | 'tension' | 'sens' | 'empreinte' | 'erratum'>),
    id: l.id, role: l.role, tension: l.tension, sens: l.sens as 0 | 1, erratum: l.erratum, empreinte: l.empreinte,
    ordreRaisons,
  };
}

function depuisLaLigne(l: LigneTexte, versions: readonly VersionRemplacee[]): TexteGarde {
  return { ...texteDeLaLigne(l), retireDesPortraitsLe: l.retire, versions };
}

/** Les versions remplacées des textes donnés, par texte, de la plus ancienne à la plus récente (en tête, point 5). */
async function lireVersions(c: pg.ClientBase, lignes: readonly LigneTexte[]): Promise<Map<string, VersionRemplacee[]>> {
  const parTexte = new Map<string, VersionRemplacee[]>();
  if (lignes.length === 0) return parTexte;
  const role = new Map(lignes.map((l) => [l.id, l.role]));
  const v = (await c.query<Omit<LigneTexte, 'retire' | 'role'> & { le: string }>(
    `SELECT texte_id AS id, remplacee_le::text AS le, tension, sens, contenu, empreinte, erratum FROM texte_version
      WHERE texte_id = ANY ($1::text[]) ORDER BY texte_id, remplacee_le`, [[...role.keys()]])).rows;
  for (const l of v) {
    const liste = parTexte.get(l.id) ?? [];
    liste.push({ remplaceeLe: l.le, texte: texteDeLaLigne({ ...l, role: role.get(l.id) as TexteDuLot['role'] }) });
    parTexte.set(l.id, liste);
  }
  return parTexte;
}

/** Les lignes lues, chacune avec ses versions remplacées. */
async function avecVersions(c: pg.ClientBase, lignes: readonly LigneTexte[]): Promise<TexteGarde[]> {
  const versions = await lireVersions(c, lignes);
  return lignes.map((l) => depuisLaLigne(l, versions.get(l.id) ?? []));
}

function versLaBase(t: TexteDuLot): Record<string, unknown> {
  const { id: _i, role: _r, tension: _t, sens: _s, empreinte: _e, erratum: _er, ...contenu } = t;
  return { ...contenu, ordreRaisons: ordreDesRaisons(t.id, t.raisons.map((r) => r.id)) };
}

// --- L'import --------------------------------------------------------------------------------------------------------------

/** Ce que l'import a fait. `refuse` laisse la base telle qu'elle était. */
export type ResultatImport =
  /** `sautes` : les jours déjà ouverts restés vides, et ceux que le gel des soirs vides garde vides (`soirFigeVide`),
   *  dont le texte n'est jamais servi (D-075 ; D-198 point 7 ; C30, FORMAT.md, partie 10). */
  | { readonly issue: 'importe'; readonly textes: number; readonly calendrier: number; readonly sautes: number; readonly verdict: Verdict }
  | { readonly issue: 'inchange'; readonly sautes: number; readonly verdict: Verdict }
  | { readonly issue: 'refuse'; readonly controle: Controle | 'fichier'; readonly motif: Motif | null; readonly verdict: Verdict | null };

export type EntreeImport = {
  /** Le fichier du lot, octets compris. */
  readonly octets: Uint8Array;
  /** Les confirmations de Contenu ; null si leur fichier est illisible (aucune confirmation n'est alors retenue). */
  readonly confirmations: ReadonlySet<string> | null;
  /** Le registre des entrées (C21, D-162) : absent, la règle sur le lot entier ; null s'il est illisible (la même règle). */
  readonly entrees?: RegistreDesEntrees | null;
  readonly premierJour: DateCivile | null;
  readonly maintenant: Date;
  /** Vrai dans un conteneur de l'hébergeur : C31 s'applique. */
  readonly enLigne: boolean;
};

/** Le verrou de l'import (pg_advisory_xact_lock) : une constante propre à ce module. */
const VERROU_IMPORT = '7301911222001';

class Refus extends Error {
  readonly controle: Controle;
  readonly motif: Motif;
  constructor(controle: Controle, motif: Motif) {
    super('refus');
    this.controle = controle;
    this.motif = motif;
  }
}

const egal = (a: unknown, b: unknown): boolean => jsonCanonique(a) === jsonCanonique(b);

/** Ce qu'un erratum laisse changer dans un texte déjà ouvert (C30) : on masque ces champs des deux côtés, et le reste
 *  doit être identique. `etiquette` : `pole` et `sens` ; `revele` : `auteur`, `vote` et les groupes des députés ;
 *  `repondu` : tout, sauf l'identifiant, le rôle et le rang (le texte n'est plus resservi). */
function horsErratum(t: TexteDuLot, sorte: 'revele' | 'repondu' | 'etiquette'): unknown {
  // Ce que la base ajoute au texte (`TexteGarde`) n'entre pas dans la comparaison.
  const { empreinte: _e, erratum: _er, ordreRaisons: _o, retireDesPortraitsLe: _r, versions: _v, ...reste } =
    structuredClone(t) as TexteDuLot & { ordreRaisons?: unknown; retireDesPortraitsLe?: unknown; versions?: unknown } & Record<string, unknown>;
  if (sorte === 'repondu') return { id: t.id, role: t.role, rang: t.rang };
  const copie = reste as unknown as { sens: number; auteur?: unknown; vote?: unknown; raisons: { pole: unknown; depute: { groupe: unknown } }[] };
  if (sorte === 'etiquette') {
    copie.sens = 0;
    for (const r of copie.raisons) r.pole = 0;
  } else {
    delete copie.auteur;
    delete copie.vote;
    for (const r of copie.raisons) r.depute.groupe = null;
  }
  return copie;
}

/** L'étiquette d'un texte, ce que le moteur en lit : la tension, le sens, et le pôle de chaque raison, par identifiant. */
function etiquetteDuTexte(t: TexteDuLot): unknown {
  return { tension: t.tension, sens: t.sens, poles: [...t.raisons].sort((a, b) => (a.id < b.id ? -1 : 1)).map((r) => [r.id, r.pole]) };
}

/** Contrôle le lot (C1 à C29, C31, puis C26 et C27), puis l'importe en une transaction (C30, C32). Ne lève que pour une
 *  panne de la base ; un refus est une issue. */
export async function importerLot(pool: pg.Pool, e: EntreeImport): Promise<ResultatImport> {
  const jourImport = partiesParis(e.maintenant).dateISO;
  const verdict = controlerFichierTextes(e.octets, {
    confirmations: e.confirmations ?? new Set(), premierJour: e.premierJour, jourImport, entrees: e.entrees,
    jourDeJeuImport: jourDeJeu(e.maintenant), jourDuGel: jourDuGel(e.maintenant),
  });
  const lot = verdict.lot;
  if (lot !== null && e.enLigne && (lot.lot.exemple || lot.lot.etat !== 'final')) {
    return { issue: 'refuse', controle: 'C31', motif: lot.lot.exemple ? 'lot d’exemple' : 'lot provisoire', verdict };
  }
  // La législature inventée des tests (C27) ne part jamais en ligne, même dans un lot final.
  if (lot !== null && e.enLigne && (lot.textes.some((t) => t.scrutin.legislature === LEGISLATURE_INVENTEE)
    || lot.groupes.some((g) => g.legislature === LEGISLATURE_INVENTEE))) {
    return { issue: 'refuse', controle: 'C31', motif: 'législature inventée', verdict };
  }
  if (!verdict.ok || lot === null) {
    const premier: Constat | undefined = verdict.constats.find(estBloquant);
    return { issue: 'refuse', controle: premier?.controle ?? 'C1', motif: premier?.motif ?? null, verdict };
  }
  // Un registre en retard sur le lot (seconde revue, D7) : un texte sans sa ligne serait importé, jugé ici mais jamais
  // inscrit ; une fois servi, aucune commande de l'outil ne lui donnerait plus sa ligne. Le jeu garde le lot précédent.
  if (e.entrees && !lot.lot.exemple && lot.lot.etat === 'final' && textesEnRetard(lot, e.entrees).length > 0) {
    return { issue: 'refuse', controle: 'C21', motif: 'registre des entrées en retard', verdict };
  }
  try {
    return await enTransaction(pool, { instant: e.maintenant }, async (c) => {
      await c.query('SELECT pg_advisory_xact_lock($1::bigint)', [VERROU_IMPORT]);
      // L'import ne compare que la version d'aujourd'hui : il ne lit pas les versions remplacées.
      const enBase = new Map((await c.query<LigneTexte>(`SELECT ${COLONNES} FROM texte`)).rows.map((l) => [l.id, depuisLaLigne(l, [])]));
      const calBase = new Map((await c.query<{ jour: string; texte_id: string }>('SELECT jour::text AS jour, texte_id FROM calendrier'))
        .rows.map((l) => [l.jour, l.texte_id]));
      const jourEnBase = new Map([...calBase].map(([j, id]) => [id, j]));
      const ouvert = (jour: string) => texteOuvert(jour, e.maintenant);
      const nouveaux = new Map(lot.textes.map((t) => [t.id, t]));

      // Le calendrier voulu : P + rang pour chaque texte du jour.
      if (e.premierJour === null && calBase.size > 0) throw new Refus('C30', 'premier jour absent');
      const calVoulu = new Map<string, string>();
      if (e.premierJour !== null) for (const t of lot.textes) if (t.role === 'jour') calVoulu.set(jourDeJeuDuRang(e.premierJour, t.rang), t.id);
      const jourVoulu = new Map([...calVoulu].map(([j, id]) => [id, j]));

      // C30 : les textes déjà ouverts.
      const ouverts = new Set<string>();
      for (const [id, t] of enBase) {
        const j = jourEnBase.get(id);
        if (t.role === 'entree' || (j !== undefined && ouvert(j))) ouverts.add(id);
      }
      let retraitDemande = false;
      for (const id of ouverts) {
        const avant = enBase.get(id)!;
        const apres = nouveaux.get(id);
        if (!apres) throw new Refus('C30', 'texte ouvert retiré');
        if (apres.role !== avant.role || apres.rang !== avant.rang || jourVoulu.get(id) !== jourEnBase.get(id)) {
          throw new Refus('C30', 'texte ouvert déplacé');
        }
        const empreinte = verdict.empreintes.get(id);
        if (empreinte === avant.empreinte) continue;
        const ancien = avant.erratum;
        const nouveau = apres.erratum;
        if (nouveau === null || (ancien !== null && egal(ancien, nouveau))) throw new Refus('C30', 'texte ouvert changé sans erratum');
        if (ancien?.sorte === 'repondu' && nouveau.sorte !== 'repondu') throw new Refus('C30', 'erratum repondu changé de sorte');
        if (!egal(horsErratum(avant, nouveau.sorte), horsErratum(apres, nouveau.sorte))) throw new Refus('C30', 'champ hors de l’erratum');
        // Une correction `repondu` garde l'étiquette du texte servi : sa tension, son sens, et le pôle de chaque raison,
        // repérée par son identifiant (tout ce que le moteur lit d'un texte). On a répondu à ce texte-là, et la version
        // corrigée n'est jamais resservie (règle 20 ; Contenu, 24 décembre, corrections du lundi ; Back-end, second avis,
        // partie 3). Le côté d'une raison n'y entre pas.
        if (nouveau.sorte === 'repondu' && !egal(etiquetteDuTexte(avant), etiquetteDuTexte(apres))) {
          throw new Refus('C30', 'étiquette changée par un repondu');
        }
        if (nouveau.sorte !== 'revele') retraitDemande = true;
      }
      // Le retrait des portraits et le recalcul des curseurs : hors de 15h–19h, jamais le dimanche (règle 20).
      if (retraitDemande && !retraitPermis(e.maintenant.getTime())) throw new Refus('C30', 'heure du retrait');
      // Un jour déjà ouvert ne reçoit pas de texte après coup, sauf au tout premier import (calendrier vide). Un jour
      // ouvert resté VIDE (le lot s'était épuisé avant son allongement, D-075) reste vide : son texte est rangé, jamais
      // servi, et les jours suivants reçoivent les leurs (`sautes`). Un jour ouvert qui avait un texte le garde (refus).
      // De même un jour pas encore ouvert dont le soir, vide, a pu s'annoncer (le gel, `soirFigeVide`, D-198 point 7) :
      // il reste vide, et son texte est sauté.
      const sautes = new Set<string>();
      if (calBase.size > 0) {
        const aUnTexte = (j: string) => calBase.has(j);
        for (const [j, id] of calVoulu) {
          if (calBase.get(j) === id) continue;
          if (ouvert(j)) {
            if (calBase.has(j)) throw new Refus('C30', 'jour déjà ouvert');
            sautes.add(j);
          } else if (!calBase.has(j) && soirFigeVide(j, aUnTexte, e.maintenant)) sautes.add(j);
        }
      } else if (e.entrees) {
        // Une base neuve (calendrier vide) reproduit la production : les jours ouverts que le registre dit sautés restent
        // vides (D-166 point 3 ; revue, I2), et ceux que le gel a pu figer (deux jours de jeu au plus après celui du gel,
        // la règle même du contrôle, `OptionsControle.jourDuGel`). Sinon, elle refuserait à jamais un registre qui porte
        // un texte sauté.
        const gel = jourDeDateISO(jourDuGel(e.maintenant));
        for (const id of textesSautes(lot, e.entrees)) {
          const j = jourVoulu.get(id);
          if (j !== undefined && (ouvert(j) || jourDeDateISO(j) - gel <= 2)) sautes.add(j);
        }
      }
      // C21 contre la base (D-162 ; D-164 point 1) : le registre dit quels textes sont sautés, le calendrier aussi.
      if (e.entrees) {
        const desaccord = desaccordsDesSautes(textesSautes(lot, e.entrees), sautes, calVoulu);
        if (desaccord !== null) throw new Refus('C21', desaccord);
      }

      // C32 : l'ordre d'affichage des raisons, recalculé, est celui du précédent import.
      for (const [id, avant] of enBase) {
        const apres = nouveaux.get(id);
        if (apres && !egal(avant.ordreRaisons, ordreDesRaisons(id, apres.raisons.map((r) => r.id)))) throw new Refus('C32', 'ordre des raisons changé');
      }

      // Les écritures, dans l'ordre que demandent les références : le calendrier qui part, les textes qui partent, les
      // textes nouveaux ou changés, le calendrier qui arrive.
      let textes = 0;
      let calendrier = 0;
      for (const [j, id] of calBase) {
        if (!ouvert(j) && calVoulu.get(j) !== id) {
          await c.query('DELETE FROM calendrier WHERE jour = $1', [j]);
          calendrier += 1;
        }
      }
      for (const id of enBase.keys()) {
        if (!nouveaux.has(id)) {
          await c.query('DELETE FROM texte WHERE id = $1', [id]);
          textes += 1;
        }
      }
      // Le retrait des portraits et la version remplacée sont datés du jour de jeu de l'import, qui finit à 18h, pas du
      // jour civil (Back-end, 24 décembre, second avis, piège 1) : une correction faite un lundi à 20h compte à partir
      // du mardi. Datée du lundi, elle changerait la révélation du lundi des cercles ouverts pour la première fois après
      // elle, pas celle des cercles lus à 18h05 : deux cercles, deux Pas de Côté différents pour la même réponse.
      const jourDeLImport = jourDeJeu(e.maintenant);
      for (const t of lot.textes) {
        const avant = enBase.get(t.id);
        const empreinte = verdict.empreintes.get(t.id)!;
        if (avant && avant.empreinte === empreinte) continue;
        const retire = avant?.retireDesPortraitsLe
          ?? (avant && ouverts.has(t.id) && t.erratum?.sorte === 'repondu' ? jourDeLImport : null);
        // Un texte ouvert corrigé : sa version remplacée se garde, datée elle aussi du jour de jeu (en tête, point 5).
        // Une ligne par version ; deux corrections le même jour de jeu gardent la première version remplacée.
        if (avant && ouverts.has(t.id)) {
          await c.query(
            `INSERT INTO texte_version (texte_id, remplacee_le, tension, sens, contenu, empreinte, erratum)
             SELECT id, $2, tension, sens, contenu, empreinte, erratum FROM texte WHERE id = $1
             ON CONFLICT (texte_id, remplacee_le) DO NOTHING`, [t.id, jourDeLImport]);
        }
        await c.query(
          `INSERT INTO texte (id, role, tension, sens, contenu, empreinte, erratum, retire_des_portraits_le)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
           ON CONFLICT (id) DO UPDATE SET role = EXCLUDED.role, tension = EXCLUDED.tension, sens = EXCLUDED.sens,
             contenu = EXCLUDED.contenu, empreinte = EXCLUDED.empreinte, erratum = EXCLUDED.erratum,
             retire_des_portraits_le = EXCLUDED.retire_des_portraits_le`,
          [t.id, t.role, t.tension, t.sens, JSON.stringify(versLaBase(t)), empreinte, t.erratum === null ? null : JSON.stringify(t.erratum), retire]);
        textes += 1;
      }
      for (const [j, id] of calVoulu) {
        if (calBase.get(j) === id || sautes.has(j)) continue;
        await c.query('INSERT INTO calendrier (jour, texte_id) VALUES ($1, $2)', [j, id]);
        calendrier += 1;
      }
      return textes === 0 && calendrier === 0 ? { issue: 'inchange', sautes: sautes.size, verdict } as const
        : { issue: 'importe', textes, calendrier, sautes: sautes.size, verdict } as const;
    });
  } catch (err) {
    if (err instanceof Refus) return { issue: 'refuse', controle: err.controle, motif: err.motif, verdict };
    // Un texte retiré du lot mais encore désigné par la base (clé étrangère) : il était donc servi.
    if (err && typeof err === 'object' && 'code' in err && err.code === '23503') return { issue: 'refuse', controle: 'C30', motif: 'texte ouvert retiré', verdict };
    throw err;
  }
}

/** C21 contre le calendrier de la base (D-162 ; D-164 point 1, qui distingue un texte servi d'un texte sauté).
 *  Le contrôle, sans base, tient pour sautés les textes que le registre marque `saute` ; l'import sait, par la base, quels
 *  jours ouverts restent vides (C30, `sautes`). Les deux doivent dire la même chose, sinon l'import refuse : une erreur
 *  produit un refus, jamais un passage. `joursSautes` : les jours ouverts laissés vides ; `calVoulu` : le jour de chaque
 *  texte du jour. Rend le motif du premier désaccord, ou null. */
export function desaccordsDesSautes(sautesDuRegistre: ReadonlySet<string>, joursSautes: ReadonlySet<string>,
  calVoulu: ReadonlyMap<string, string>): Motif | null {
  for (const j of joursSautes) {
    const id = calVoulu.get(j);
    if (id !== undefined && !sautesDuRegistre.has(id)) return 'texte sauté non déclaré';
  }
  const sautesVoulus = new Set([...joursSautes].map((j) => calVoulu.get(j)));
  for (const id of sautesDuRegistre) if (!sautesVoulus.has(id)) return 'texte servi déclaré sauté';
  return null;
}

/** L'import au démarrage du serveur (principal.ts) : lit le lot et ses confirmations, importe au nom du propriétaire,
 *  puis écrit une ligne au journal, avec le seul numéro du contrôle en cas de refus. */
export async function importerAuDemarrage(d: {
  readonly urlBase: string; readonly modeRoles: ModeRoles; readonly reglages: ReglagesTextes; readonly enLigne: boolean;
  readonly horloge: Horloge; readonly journal: Journal; readonly schema?: string;
}): Promise<ResultatImport> {
  let octets: Uint8Array;
  try {
    octets = readFileSync(d.reglages.fichier);
  } catch {
    d.journal.ecrire({ evenement: 'demarrage', detail: 'textes refuses', erreur: 'fichier' });
    return { issue: 'refuse', controle: 'fichier', motif: null, verdict: null };
  }
  const confirmations = existsSync(d.reglages.confirmations) ? lireConfirmations(readFileSync(d.reglages.confirmations)) : new Set<string>();
  // Un registre que le système ne sait pas lire (droits, dossier à sa place) est illisible : la règle d'avant et une
  // note, pas un arrêt du serveur (D-166 point 3 ; revue, I4).
  let entrees: RegistreDesEntrees | null | undefined;
  try {
    entrees = existsSync(d.reglages.entrees) ? lireEntrees(readFileSync(d.reglages.entrees)) : undefined;
  } catch {
    entrees = null;
  }
  const pool = creerPoolModule(d.urlBase, 'proprietaire', d.modeRoles, { max: 1, ...(d.schema === undefined ? {} : { schema: d.schema }) });
  try {
    const r = await importerLot(pool, {
      octets, confirmations, entrees, premierJour: d.reglages.premierJour, maintenant: d.horloge.maintenant(), enLigne: d.enLigne,
    });
    if (r.issue === 'importe') d.journal.ecrire({ evenement: 'demarrage', detail: 'textes importes', nombre: r.textes + r.calendrier });
    else if (r.issue === 'inchange') d.journal.ecrire({ evenement: 'demarrage', detail: 'textes inchanges' });
    else d.journal.ecrire({ evenement: 'demarrage', detail: 'textes refuses', erreur: r.controle, ...(r.motif ? { motif: r.motif } : {}) });
    if (r.issue !== 'refuse' && r.sautes > 0) d.journal.ecrire({ evenement: 'demarrage', detail: 'jours sautes', nombre: r.sautes });
    return r;
  } finally {
    await pool.end();
  }
}

// --- La lecture, pour les autres travaux -----------------------------------------------------------------------------------

/** Les jours du calendrier dont le texte ne s'est pas encore ouvert à cet instant (D-075 : le planificateur prévient
 *  chaque jour quand il en reste moins de sept, `JOURS_D_AVANCE`). */
export async function joursAServir(c: pg.ClientBase, maintenant: Date): Promise<number> {
  const jours = (await c.query<{ jour: string }>('SELECT jour::text AS jour FROM calendrier')).rows;
  return jours.filter((l) => !texteOuvert(l.jour, maintenant)).length;
}

/** En dessous de ce nombre de jours à servir, le journal le dit chaque jour (« jours bientot epuises »). */
export const JOURS_D_AVANCE = 7;

/** Vrai si un texte du jour s'ouvre à 18h le jour civil `jour` : celui du jour de jeu `jour` + 1 (partie 2). */
export async function texteSOuvreLe(c: pg.ClientBase, jour: DateCivile): Promise<boolean> {
  return ((await c.query('SELECT 1 FROM calendrier WHERE jour = $1', [ajouterJours(jour, 1)])).rowCount ?? 0) > 0;
}

/** Les soirs autour du jour de jeu en cours à `maintenant` (D-198 ; les écrans d'un soir sans texte) : `jourDeJeu`, ce
 *  jour de jeu (il finit à 18h le jour civil du même nom) ; `aujourdhui`, il a un texte (ouvert la veille à 18h) ;
 *  `ceSoir`, un texte s'ouvre à son 18h ; `demain`, un texte s'ouvre au 18h suivant. Ce que les écrans disent vide l'est
 *  pour de bon : le gel des soirs vides (`soirFigeVide`) le garde (ce soir, et demain soir quand ce soir a un texte). Une
 *  lecture, une requête. */
export type SoirsAutour = {
  readonly jourDeJeu: DateCivile; readonly aujourdhui: boolean; readonly ceSoir: boolean; readonly demain: boolean;
};

export async function soirsAutour(c: pg.ClientBase, maintenant: Date): Promise<SoirsAutour> {
  const g = jourDeJeu(maintenant);
  const jours = new Set((await c.query<{ jour: string }>(
    'SELECT jour::text AS jour FROM calendrier WHERE jour BETWEEN $1 AND $2', [g, ajouterJours(g, 2)])).rows.map((l) => l.jour));
  return { jourDeJeu: g, aujourdhui: jours.has(g), ceSoir: jours.has(ajouterJours(g, 1)), demain: jours.has(ajouterJours(g, 2)) };
}

/** Un texte par son identifiant, ou null. */
export async function lireTexte(c: pg.ClientBase, id: IdTexte): Promise<TexteGarde | null> {
  const l = (await c.query<LigneTexte>(`SELECT ${COLONNES} FROM texte WHERE id = $1`, [id])).rows[0];
  return l ? (await avecVersions(c, [l]))[0] as TexteGarde : null;
}

/** Plusieurs textes par leurs identifiants (ceux qui manquent ne sont pas dans la table rendue). */
export async function lireTextes(c: pg.ClientBase, ids: readonly IdTexte[]): Promise<Map<IdTexte, TexteGarde>> {
  const lignes = (await c.query<LigneTexte>(`SELECT ${COLONNES} FROM texte WHERE id = ANY($1::text[])`, [ids])).rows;
  return new Map((await avecVersions(c, lignes)).map((t) => [t.id, t]));
}

/** Le texte du jour de jeu d (calendrier), ou null s'il n'y en a pas. Il peut ne pas être encore ouvert : c'est à
 *  l'appelant de comparer l'heure (`texteOuvert`). */
export async function texteDuJour(c: pg.ClientBase, jour: DateCivile): Promise<TexteGarde | null> {
  const l = (await c.query<LigneTexte>(
    `SELECT ${COLONNES.split(', ').map((x) => `t.${x}`).join(', ')} FROM calendrier k JOIN texte t ON t.id = k.texte_id WHERE k.jour = $1`,
    [jour])).rows[0];
  return l ? (await avecVersions(c, [l]))[0] as TexteGarde : null;
}

/** Le jour de jeu d'un texte du jour, ou null (texte d'entrée, de réserve, ou inconnu). */
export async function jourDuTexte(c: pg.ClientBase, id: IdTexte): Promise<DateCivile | null> {
  return (await c.query<{ jour: string }>('SELECT jour::text AS jour FROM calendrier WHERE texte_id = $1', [id])).rows[0]?.jour ?? null;
}

/** Les textes d'entrée, dans l'ordre du défi (rang 1 à 3). Pendant le test, un seul trio sert à tous les cercles
 *  (D-065, point 2). */
export async function textesDEntree(c: pg.ClientBase): Promise<TexteGarde[]> {
  const lignes = await avecVersions(c, (await c.query<LigneTexte>(`SELECT ${COLONNES} FROM texte WHERE role = 'entree'`)).rows);
  return lignes.sort((a, b) => a.rang - b.rang);
}

/** Les raisons dans l'ordre d'affichage, avec leur rang (1 à 4). */
export function raisonsDansLOrdre(t: TexteGarde): (RaisonDuTexte & { readonly rang: RangRaison })[] {
  return t.ordreRaisons.map((id, i) => {
    const r = t.raisons.find((x) => x.id === id);
    if (!r) throw new Error('texte: ordre des raisons incomplet');
    return { ...r, rang: (i + 1) as RangRaison };
  });
}

/** La raison de rang k (1 à 4) d'un texte. */
export function raisonDeRang(t: TexteGarde, rang: RangRaison): RaisonDuTexte {
  const r = raisonsDansLOrdre(t)[rang - 1];
  if (!r) throw new Error('texte: rang de raison inconnu');
  return r;
}

/** Les raisons telles qu'elles s'affichent : rang et argument, typographiés, sans guillemets. */
export function raisonsAffichees(t: TexteGarde): RaisonAffichee[] {
  return raisonsDansLOrdre(t).map((r) => ({ rang: r.rang, texte: typographier(r.texte) }));
}

/** Le texte avant d'y répondre (1.2, 1.4, 2.3, 2.4) : ni auteur, ni tension, ni vote, ni lien officiel (P-26). */
export function texteARepondre(t: TexteGarde): TexteARepondre {
  return { id: t.id, titre: typographier(t.titre), lignes: lignesAffichees(t), raisons: raisonsAffichees(t) };
}

/** Un texte rappelé en tête d'un écran (« Hier : … »). */
export function texteCourt(t: TexteGarde): TexteCourt {
  return { id: t.id, titre: typographier(t.titre), lignes: lignesAffichees(t) };
}

/** Un texte désigné par son seul titre. */
export function texteNomme(t: TexteGarde): TexteNomme {
  return { id: t.id, titre: typographier(t.titre) };
}

function lignesAffichees(t: TexteGarde): TexteCourt['lignes'] {
  const [a, b, c] = t.lignes;
  return [typographier(a), typographier(b), typographier(c)];
}

/** Le texte tel que le moteur de règles le lit (src/regles/types.ts) : tension, sens, raisons rangées, et le retrait
 *  des portraits (règle 20). */
export function texteMoteur(t: TexteGarde): TexteMoteur {
  return {
    id: t.id, tension: t.tension, sens: t.sens,
    raisons: raisonsDansLOrdre(t).map((r) => ({ rang: r.rang, cote: r.cote, pole: r.pole })),
    ...(t.retireDesPortraitsLe !== null ? { retireDesPortraits: true } : {}),
  };
}

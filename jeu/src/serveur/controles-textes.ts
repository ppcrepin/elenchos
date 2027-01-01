// Les 32 contrôles du fichier des textes (jeu/textes/FORMAT.md, partie 7 ; étape 2, travail 2-1). Purs : ni base, ni
// horloge, ni réseau. Deux appelants, une seule source : le contrôle du code (`npm run controle`, par
// outils/controle-textes.ts) et l'import du lot au démarrage du serveur (src/serveur/textes.ts), qui y ajoute C30 à
// C32, propres à la base.
//
// Ce que rend un contrôle : des constats, jamais une valeur du fichier. Un constat dit le numéro du contrôle, sa sorte,
// le texte (« T12 ») et l'endroit (« raisons[2].texte »), et un motif d'une liste fermée (« trop long »). Ni titre, ni
// ligne, ni raison, ni nom, ni vote : sur le vrai lot, l'outil ne rend que des verdicts (plan-etape2.md, 2-1), et le
// journal du serveur n'en reçoit que le numéro du contrôle (P-07).
//
// Les trois sortes de FORMAT.md, partie 7 :
// - « bloquant » : le fichier est refusé ;
// - « à confirmer » : le contrôle relève ; Contenu confirme, constat par constat, dans le fichier des confirmations
//   (`confirmations.json`, à côté du lot) ; sans confirmation, c'est bloquant. La clé d'un constat porte les huit
//   premiers chiffres de l'empreinte recalculée du texte : un texte modifié perd ses confirmations ;
// - « note » : un relevé sans effet sur le verdict (C4 : jours couverts ; C20 : échanges avec la réserve ; C22 : nombre
//   de groupes pris dans le fichier ; une confirmation sans objet).
// Un lot `exemple: true` ne passe que les contrôles marqués « texte » (FORMAT.md, partie 7) : ni ceux du lot, ni ceux de
// l'import, ni la fidélité à l'open data.
//
// Lectures de Back-end, faites ici faute de source lisible par l'équipe qui construit, à confirmer par Contenu :
// - C9 : les combinaisons du vote sont celles écrites dans docs/essai/simulation.md (§7.9) et simulation-2.md (§7.10) ;
//   une motion est toujours `rejete`, avec l'étape `navette` ou `aucune`, comme un texte rejeté ;
// - C15 : sans copie locale de l'open data, un groupe est refusé s'il ressemble à un sigle (aucune minuscule, ou un
//   sigle connu des groupes de l'Assemblée et du Sénat) ; avec la copie (`organes`, format plus bas), le libellé de
//   chaque groupe permis est comparé à celui de son organe. L'appartenance de l'élu au groupe à la date du dépôt ou de
//   la séance n'est pas vérifiée ici : elle reste aux outils de Contenu ;
// - C17 : les mots de valeur sont reconnus avec leurs pluriels et leurs féminins, sans les mots dérivés ; « État » avec
//   sa majuscule seulement (« état » au sens de situation n'est pas relevé) ; passent les noms propres « Conseil
//   d'État », « États-Unis » et « Assemblée nationale » (ce dernier ajouté par Back-end) ;
// - C18 : les pays et les nationalités d'une liste fermée, France et « français » compris ;
// - C21 et C22 : un rejet de procédure n'entre dans aucun compte (comme C19 et C20) ; C22 ne compte que la législature
//   qui fournit le plus de raisons, les autres sont hors du compte (relevé en note) ; une raison d'un texte de
//   l'Assemblée précédente compte pour le groupe équivalent de l'Assemblée du lot (`EQUIVALENCES_DES_GROUPES`) ;
// - C15 et C22 : le groupe d'une raison se cherche dans la législature du scrutin ; un même libellé peut figurer une
//   fois par législature (D-197, point 2) ; un auteur emploie toutes les lignes de son libellé dans sa chambre ;
// - C26 : le délai entre le vote et le service (D-197, point 1) se compte depuis le jour où le texte est servi, comme
//   l'âge de C27 ; sans date du premier jour, depuis le jour de l'import, pour tous les textes ; et un vote du jour de
//   l'import ou d'après est refusé ;
// - C27 : l'âge d'un vote se compte depuis le jour où le texte est servi (D-074, point 2, « avant leur service ») ; un
//   texte d'entrée ou de réserve, qui n'a pas de jour dans le calendrier, compte depuis le premier jour. Une réserve
//   mise à la place d'un texte du jour (règle 20) prend son rang, et C27 la recompte à ce jour-là. Un texte de
//   l'Assemblée précédente (D-197, point 2) est marqué par `scrutin.legislature` = 16, jamais par sa seule date ; il
//   n'entre pas dans le cinquième des votes de plus de 18 mois, qui se compte sur les textes de l'Assemblée actuelle ;
// - C29 : un texte d'entrée ne partage avec un texte du jour ni son identifiant, ni son scrutin, ni son titre.
//
// Arbitrage de l'équipe (octobre 2026), écrit dans FORMAT.md, parties 3 et 7 : une résolution peut n'avoir aucune
// commission saisie au fond. `commission` vaut alors `null`, et seulement pour elle (`vote.objet` = `resolution`,
// contrôle C1). Au plafond par commission (C25), ces résolutions forment ensemble un groupe à part, sous le même
// plafond de six.
//
// Décision du porteur (D-074, point 3, 21 décembre 2026), écrite dans FORMAT.md, partie 7 (C25) : un septième texte
// par commission dans une fenêtre de 28 textes du jour, seulement si le plafond de six bloque une des quatre grandes
// tensions (`GRANDES_TENSIONS`). Le septième texte porte une grande tension et Contenu le désigne par une
// confirmation, dont la clé porte aussi les sept textes de la fenêtre ; jamais de huitième. Pas d'exception pour les
// résolutions sans commission (lecture de Back-end, FORMAT.md, partie 10, à confirmer par Contenu).
//
// Arbitrage de l'équipe (20 décembre 2026, relevé par Contenu), écrit dans FORMAT.md, partie 7 (C9) : un amendement
// adopté qui fait tomber le texte entier le jour même (la suppression d'un article unique, par exemple) porte la suite
// `texte_tombe`, comme un article rejeté ; la ligne du vote doit dire vrai. Avec `texte_tombe`, l'étape est `aucune`.
//
// Décision du porteur (D-162, 26 décembre 2026, qui répond à D-159 point 4 et étend D-155 point 1) : les trois formes de
// C21 (premier mot du titre, objet du vote, phrase fixe) sont jugées à l'entrée. « Une forme ne bloque jamais un texte
// qui ne la porte pas ; un texte qui porte une forme est jugé une fois, à son entrée. » La mémoire des entrées est un
// registre posé à côté du lot (`entrees.json`, `lireEntrees`), écrit par l'outil du serveur (outils/controle-textes.ts,
// `--inscrire-entrees`) et lu par ceux de Contenu (Back-end, `textes-formes-a-l-entree-backend.md`). Le registre porte
// aussi la phrase fixe, chaîne exacte donnée par Contenu : c'est la configuration de C21, pas une valeur du code. Sans
// registre lisible, C21 garde la règle d'avant, sur le lot entier : plus stricte pour le premier mot du titre et le type
// de texte, mais elle ne compte pas la phrase fixe, qu'elle ne connaît pas. Le détail est à `jugerLesEntrees` (lectures de
// D-164 points 1 à 3) ; les déclarations de Contenu (déplacements, textes sautés, retraits) à `declarer` (D-166 point 1).
//
// Décisions du porteur (D-197, points 1 et 2, 1er janvier 2027), écrites dans FORMAT.md, partie 7 (C26, C27) : des votes
// de janvier et février 2027, servis au moins `DELAI_DU_VOTE_AU_SERVICE` jours après leur vote ; des votes de
// l'Assemblée précédente (2022-2024), marqués `scrutin.legislature` = 16 et confirmés un par un par Contenu. Le détail
// est à `controlerLesDatesDImport`.

import { createHash } from 'node:crypto';
import type { CodeTension, FichierTextes, RaisonDuTexte, TexteDuLot } from '../contrat.ts';
import { TENSIONS } from '../contrat.ts';
import { controleGroupes, controleMelange, controleSens } from '../regles/contenu.ts';
import { REGLES } from '../regles/constantes.ts';
import type { Pole } from '../regles/types.ts';
import { ajouterJours, jourDeDateISO } from './horloge.ts';

// --- Les constats ------------------------------------------------------------------------------------------------

export const CONTROLES = [
  'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'C9', 'C10', 'C11', 'C12', 'C13', 'C14', 'C15', 'C16', 'C17', 'C18',
  'C19', 'C20', 'C21', 'C22', 'C23', 'C24', 'C25', 'C26', 'C27', 'C28', 'C29', 'C30', 'C31', 'C32',
] as const;
export type Controle = (typeof CONTROLES)[number];

export type Sorte = 'bloquant' | 'a_confirmer' | 'note';

/** Les motifs, liste fermée : ce qu'un constat dit de ce qui ne va pas, sans jamais citer la valeur. */
export const MOTIFS = [
  // C1, C2, C3
  'fichier illisible', 'pas en UTF-8', 'marque d’ordre des octets', 'clé en trop', 'clé manquante', 'type inattendu',
  'format inconnu', 'nombre de lignes', 'nombre de raisons', 'pas en NFC', 'espace au bord', 'espace double',
  'caractère de contrôle', 'caractère invisible', 'espace insécable', 'apostrophe courbe', 'marque de travail',
  'identifiant mal formé', 'identifiant en double', 'rang non contigu', 'raison en double', 'rôle inconnu',
  'commission absente',
  // C4 à C11
  'nombre de textes', 'trop long', 'deux-points', 'ponctuation finale', 'guillemets autour', 'adresse hors du site',
  'lien du scrutin', 'date invalide', 'dépôt après le vote', 'séance après le vote', 'combinaison du vote',
  'rejet de procédure', 'scrutin en double', 'titre en double', 'empreinte',
  // C12 à C18
  'tension inconnue', 'sens inconnu', 'côtés', 'pôle inconnu', 'aucune attendue', 'inattendues inégales',
  'groupes répétés', 'non-inscrits', 'groupe inconnu', 'commission inconnue', 'groupe inutilisé', 'commission inutilisée',
  'sénateur sans groupe', 'chambre du groupe', 'sigle', 'libellé de l’organe', 'organe inconnu', 'libellé en double',
  'identifiant d’organe', 'commission mal écrite', 'élision', 'nom en H ou Y', 'mot de valeur', 'pays ou nationalité',
  // C19 à C29
  'tensions d’entrée', 'aucun rejet à l’entrée', 'mélange du vote', 'forme qui annonce le vote', 'égalité des groupes',
  'équilibre des sens', 'répartition des tensions', 'même tension deux jours', 'plafond par commission',
  'septième texte de la commission', 'vote trop proche du service', 'vote de plus de 18 mois', 'vote de plus de 30 mois',
  'vote avant l’Assemblée actuelle', 'trop de votes de plus de 18 mois', 'réserve en défaut', 'entrée servie aussi le jour',
  // C27 et C15, l'Assemblée précédente (D-197, point 2)
  'vote avant l’Assemblée précédente', 'législature du scrutin', 'vote de l’Assemblée précédente', 'législature du groupe',
  'groupe sans équivalent', 'équivalent inconnu', 'vote après l’import',
  // C21, le registre des entrées (D-162)
  'entrée sans texte', 'entrée changée', 'sauté avant son jour', 'premier jour différent du registre',
  // Notes
  'jours couverts', 'lot de lancement', 'échanges hors bornes', 'groupes pris dans le fichier', 'autre législature',
  'confirmation sans objet', 'confirmations illisibles', 'copie de l’open data illisible',
  'forme vieillie', 'écart de deux textes ou plus', 'registre des entrées illisible', 'jour ouvert sans ligne', 'entrée rejugée',
  'plus d’un texte sur trois de l’Assemblée précédente',
  // C30 à C32 (import), et C21 contre le calendrier de la base
  'texte ouvert changé sans erratum', 'texte ouvert retiré', 'texte ouvert déplacé', 'erratum repondu changé de sorte',
  'champ hors de l’erratum', 'jour déjà ouvert', 'premier jour absent', 'lot provisoire', 'lot d’exemple', 'législature inventée',
  'ordre des raisons changé', 'heure du retrait', 'étiquette changée par un repondu',
  'texte sauté non déclaré', 'texte servi déclaré sauté', 'registre des entrées en retard',
] as const;
export type Motif = (typeof MOTIFS)[number];

export type Constat = {
  readonly controle: Controle;
  readonly sorte: Sorte;
  /** L'identifiant du texte (« T12 »), ou null pour un constat sur le lot. */
  readonly texte: string | null;
  /** L'endroit dans le texte ou dans le lot (« raisons[2].texte », « groupes[1] »), jamais une valeur. */
  readonly ou: string | null;
  readonly motif: Motif;
  /** La clé de confirmation, pour un constat « à confirmer ». */
  readonly cle: string | null;
  /** Vrai si la clé figure dans le fichier des confirmations. */
  readonly confirme: boolean;
};

export type Verdict = {
  /** Vrai si aucun constat bloquant, ni aucun constat « à confirmer » non confirmé. */
  readonly ok: boolean;
  readonly constats: readonly Constat[];
  /** Le fichier lu, si sa structure est sûre (C1 passé) : l'import n'utilise que lui. */
  readonly lot: FichierTextes | null;
  /** Les empreintes recalculées, texte par texte (C11). */
  readonly empreintes: ReadonlyMap<string, string>;
};

/** Un constat qui compte contre le verdict. */
export function estBloquant(c: Constat): boolean {
  return c.sorte === 'bloquant' || (c.sorte === 'a_confirmer' && !c.confirme);
}

// --- Les options ----------------------------------------------------------------------------------------------------

/** Une copie locale de l'open data, réduite aux organes « groupe » (format écrit par Back-end, à remplir par Contenu
 *  depuis sa copie d'AMO) : `{ "format": "elenchos-organes/1", "groupes": [{ "identifiant": "PO…", "libelle": "…",
 *  "chambre": "assemblee" | "senat", "legislature": 17 | null }] }`. */
export type Organes = {
  readonly groupes: readonly { readonly identifiant: string; readonly libelle: string; readonly chambre: 'assemblee' | 'senat'; readonly legislature: number | null }[];
};

export type OptionsControle = {
  /** Les clés confirmées par Contenu (fichier des confirmations). */
  readonly confirmations?: ReadonlySet<string>;
  /** La date du premier jour (« AAAA-MM-JJ »), connue à l'import : C26 et C27. */
  readonly premierJour?: string | null;
  /** Le jour de l'import (« AAAA-MM-JJ », à Paris) : C26, qui refuse un vote de ce jour ou d'après, et qui en fait le
   *  jour du service sans premier jour. Sans premier jour, C27 ne garde que ce qui ne dépend d'aucun jour (les bornes
   *  des deux Assemblées, le relevé de l'Assemblée précédente, la cible d'un sur trois) ; sans premier jour ni jour
   *  d'import, C26 ne tourne pas. L'import du serveur passe toujours les deux (textes.ts, `importerLot`). */
  readonly jourImport?: string | null;
  readonly organes?: Organes | null;
  /** La table d'équivalence des groupes (C22) : `EQUIVALENCES_DES_GROUPES` par défaut ; les tests en passent une
   *  inventée. */
  readonly equivalencesDesGroupes?: readonly EquivalenceDeGroupe[];
  /** Le registre des entrées (`lireEntrees`), pour C21 (D-162). Absent : la règle sur le lot entier. `null` : le fichier
   *  est là mais illisible ; la règle sur le lot entier aussi, et une note le dit. */
  readonly entrees?: RegistreDesEntrees | null;
  /** Le jour de jeu de l'import (horloge.ts, `jourDeJeu`) : un texte du jour dont le jour de jeu est celui-ci ou un plus
   *  ancien est déjà ouvert (textes.ts, partie 3). Avec le premier jour, C21 en tire les textes servis (`jugerLesEntrees`). */
  readonly jourDeJeuImport?: string | null;
  /** Le jour de jeu du gel des soirs vides (textes.ts, `jourDuGel` ; D-198 point 7) : un texte peut être déclaré sauté
   *  avant que son jour ne s'ouvre, si ce jour vient au plus deux jours de jeu après celui-ci (son soir, vide, a pu
   *  s'annoncer) ; l'import tranche avec le calendrier de la base (`desaccordsDesSautes`). Absent : un texte sauté doit
   *  avoir son jour ouvert, la règle d'avant le gel (les cas communs de C21 la gardent). */
  readonly jourDuGel?: string | null;
  /** Les lectures de C21 avec le registre (`LECTURES_DES_ENTREES` par défaut). */
  readonly lectures?: LecturesDesEntrees;
};

/** Une ligne du registre des entrées : un texte du jour entré au lot, son rang du moment, son rang d'entrée (le rang du
 *  socle, ou celui de son dernier jugement à l'entrée, D-166 point 1 : un décalage se compte depuis lui), sa clé de
 *  formes (`cleDeFormes`), et la marque `saute` : le texte est à un rang dont le jour s'est ouvert vide (D-075), ou dont le
 *  soir, vide, a pu s'annoncer (le gel, D-198 point 7) ; il n'est jamais servi (`jugerLesEntrees`). */
export type EntreeDuRegistre = {
  readonly id: string; readonly rang: number; readonly rangEntree: number; readonly cle: string; readonly saute: boolean;
};
/** Le registre des entrées : la phrase fixe avec laquelle ses clés sont calculées (une chaîne exacte, ou `null` si le
 *  serveur ne la compte pas, D-162 point 2), le premier jour du lot (« AAAA-MM-JJ », celui du réglage du serveur : une
 *  autre valeur est refusée, seconde revue, D6), et ses lignes, par identifiant de texte. `rangsRetires`, en mémoire
 *  seulement (ni lu ni écrit) : les rangs des lignes retirées par `declarer` dans la passe ; ils restent placés
 *  (`jugerLesEntrees` ; seconde revue, D1). */
export type RegistreDesEntrees = {
  readonly phraseFixe: string | null; readonly premierJour: string; readonly entrees: ReadonlyMap<string, EntreeDuRegistre>;
  readonly rangsRetires?: ReadonlySet<number>;
};

/** Deux lectures, tranchées par D-164 (points 1 et 2) dans le sens des valeurs par défaut, et gardées réglables (pour
 *  les cas communs avec les outils de Contenu, et si D-164 était renversé) :
 *  - `entreeChangee` : un texte qui a sa ligne au registre, mais à un autre rang ou avec une autre clé de formes (déplacé
 *    sans déclaration, issue ou forme changée). `rejugee` (D-164 point 2) : il est rejugé comme une entrée, et signalé ;
 *    `bloquee` (la lecture de Contenu avant D-164) : il est bloqué, sans jugement. Un déplacement déclaré met d'abord sa
 *    ligne à jour (`declarer`) ;
 *  - `servisExemptes` : vrai (D-164 point 1), un texte déjà servi n'est jamais jugé ; faux : il est jugé comme les
 *    autres (ce que voient les outils de Contenu, qui ne savent pas ce qui est servi, et ne bloquent donc pas). */
export type LecturesDesEntrees = { readonly entreeChangee: 'rejugee' | 'bloquee'; readonly servisExemptes: boolean };
export const LECTURES_DES_ENTREES: LecturesDesEntrees = { entreeChangee: 'rejugee', servisExemptes: true };

// --- Le JSON canonique et l'empreinte (FORMAT.md, partie 5) ------------------------------------------------------------

/** Le JSON canonique : clés triées dans l'ordre de leurs octets (toutes en ASCII), aucune espace hors des chaînes,
 *  entiers en décimal, chaînes en NFC échappées comme le fait `JSON.stringify`. */
export function jsonCanonique(v: unknown): string {
  if (v === null || typeof v === 'boolean') return JSON.stringify(v);
  if (typeof v === 'number') {
    if (!Number.isInteger(v)) throw new TypeError('nombre non entier dans un texte');
    return String(v);
  }
  if (typeof v === 'string') return JSON.stringify(v.normalize('NFC'));
  if (Array.isArray(v)) return `[${v.map(jsonCanonique).join(',')}]`;
  if (typeof v === 'object') {
    const o = v as Record<string, unknown>;
    const cles = Object.keys(o).filter((k) => o[k] !== undefined).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    return `{${cles.map((k) => `${JSON.stringify(k)}:${jsonCanonique(o[k])}`).join(',')}}`;
  }
  throw new TypeError('valeur hors du JSON');
}

/** L'empreinte d'un texte : SHA-256, en hexadécimal, du JSON canonique du texte privé de son champ `empreinte`. */
export function empreinteDuTexte(t: object): string {
  const { empreinte: _ignoree, ...reste } = t as Record<string, unknown>;
  return createHash('sha256').update(jsonCanonique(reste), 'utf8').digest('hex');
}

/** L'ordre d'affichage des raisons (FORMAT.md, partie 4) : les identifiants « r1 » à « r4 » rangés selon l'empreinte
 *  SHA-256 de « elenchos|ordre-raisons|{id du texte}|{id de la raison} », de la plus petite à la plus grande. Il ne
 *  dépend que des deux identifiants : il ne bouge pas quand le texte est corrigé, et chacun peut le refaire. */
export function ordreDesRaisons(idTexte: string, idsRaisons: readonly string[]): string[] {
  return idsRaisons
    .map((id) => ({ id, h: createHash('sha256').update(`elenchos|ordre-raisons|${idTexte}|${id}`, 'utf8').digest('hex') }))
    .sort((a, b) => (a.h < b.h ? -1 : a.h > b.h ? 1 : 0))
    .map((x) => x.id);
}

// --- C1 : la structure ------------------------------------------------------------------------------------------------

type Spec =
  | 'chaine' | 'entier' | 'booleen' | 'chaine_ou_null' | 'entier_ou_null' | 'pole'
  | { readonly objet: Readonly<Record<string, Spec>> }
  | { readonly tableau: Spec; readonly longueur?: number; readonly motif?: Motif }
  | { readonly auteur: true }
  | { readonly erratum: true }
  /** Une clé qui peut manquer ; présente, elle suit sa spécification (`lot.lancement`). */
  | { readonly facultatif: Spec };

const ELU: Record<string, Spec> = { nom: 'chaine', feminin: 'booleen', groupe: 'chaine_ou_null' };
const RAISON: Spec = {
  objet: {
    id: 'chaine', cote: 'chaine', pole: 'pole', texte: 'chaine',
    depute: { objet: { ...ELU, elision: 'chaine' } },
    source: { objet: { adresse: 'chaine', date: 'chaine', extrait: 'chaine' } },
  },
};
const TEXTE: Spec = {
  objet: {
    id: 'chaine', role: 'chaine', rang: 'entier', titre: 'chaine', lignes: { tableau: 'chaine', longueur: 3, motif: 'nombre de lignes' },
    tension: 'chaine', sens: 'entier', commission: 'chaine_ou_null', auteur: { auteur: true },
    vote: { objet: { objet: 'chaine', issue: 'chaine', etape: 'chaine', date: 'chaine', suite: 'chaine_ou_null', rejetDeProcedure: 'booleen' } },
    scrutin: { objet: { legislature: 'entier', numero: 'entier' } }, lienScrutin: 'chaine',
    raisons: { tableau: RAISON, longueur: 4, motif: 'nombre de raisons' }, erratum: { erratum: true }, empreinte: 'chaine',
  },
};
const FICHIER: Spec = {
  objet: {
    format: 'chaine',
    lot: { objet: { nom: 'chaine', exemple: 'booleen', etat: 'chaine', date: 'chaine', lancement: { facultatif: 'booleen' } } },
    groupes: { tableau: { objet: { libelle: 'chaine', chambre: 'chaine', legislature: 'entier_ou_null', identifiant: 'chaine' } } },
    commissions: { tableau: { objet: { libelle: 'chaine', identifiant: 'chaine' } } },
    textes: { tableau: TEXTE },
  },
};

type Probleme = { ou: string; motif: Motif };

function verifierSpec(v: unknown, s: Spec, ou: string, sortie: Probleme[]): void {
  const type = (ok: boolean) => { if (!ok) sortie.push({ ou, motif: 'type inattendu' }); };
  if (s === 'chaine') return type(typeof v === 'string');
  if (s === 'entier') return type(Number.isSafeInteger(v));
  if (s === 'booleen') return type(typeof v === 'boolean');
  if (s === 'chaine_ou_null') return type(v === null || typeof v === 'string');
  if (s === 'entier_ou_null') return type(v === null || Number.isSafeInteger(v));
  if (s === 'pole') return type(Number.isSafeInteger(v) || typeof v === 'string');
  if ('tableau' in s) {
    if (!Array.isArray(v)) return type(false);
    if (s.longueur !== undefined && v.length !== s.longueur) sortie.push({ ou, motif: s.motif ?? 'type inattendu' });
    v.forEach((x, i) => verifierSpec(x, s.tableau, `${ou}[${i}]`, sortie));
    return;
  }
  if ('auteur' in s) {
    if (!estObjet(v)) return type(false);
    const t = v.type;
    const champs: Record<string, Spec> = t === 'depute' || t === 'senateur' ? { type: 'chaine', ...ELU, depot: 'chaine' }
      : t === 'gouvernement' ? { type: 'chaine', depot: 'chaine' }
        : t === 'commission' ? { type: 'chaine', libelle: 'chaine', depot: 'chaine' } : {};
    if (Object.keys(champs).length === 0) { sortie.push({ ou: `${ou}.type`, motif: 'type inattendu' }); return; }
    return verifierSpec(v, { objet: champs }, ou, sortie);
  }
  if ('facultatif' in s) return verifierSpec(v, s.facultatif, ou, sortie);
  if ('erratum' in s) {
    if (v === null) return;
    if (!estObjet(v)) return type(false);
    verifierSpec(v, { objet: { date: 'chaine', sorte: 'chaine', texte: 'chaine' } }, ou, sortie);
    if (v.sorte !== 'revele' && v.sorte !== 'repondu' && v.sorte !== 'etiquette' && typeof v.sorte === 'string') {
      sortie.push({ ou: `${ou}.sorte`, motif: 'type inattendu' });
    }
    return;
  }
  if (!estObjet(v)) return type(false);
  for (const k of Object.keys(v)) if (!(k in s.objet)) sortie.push({ ou: chemin(ou, k), motif: 'clé en trop' });
  for (const [k, sk] of Object.entries(s.objet)) {
    if (!(k in v)) { if (typeof sk === 'string' || !('facultatif' in sk)) sortie.push({ ou: chemin(ou, k), motif: 'clé manquante' }); }
    else verifierSpec(v[k], sk, chemin(ou, k), sortie);
  }
}

function estObjet(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}
const chemin = (ou: string, k: string) => (ou === '' ? k : `${ou}.${k}`);

// --- Le collecteur ------------------------------------------------------------------------------------------------------

class Collecteur {
  readonly constats: Constat[] = [];
  readonly cles = new Set<string>();
  private readonly confirmations: ReadonlySet<string>;
  constructor(confirmations: ReadonlySet<string>) {
    this.confirmations = confirmations;
  }
  /** La clé de confirmation d'un constat « à confirmer » (FORMAT.md, partie 7), seul endroit où elle se calcule. Pour
   *  le septième texte de C25, l'endroit porte en plus l'empreinte des sept textes de la fenêtre (`empreinteDesSept`). */
  static cle(controle: Controle, texte: string | null, ou: string | null, empreinte8?: string): string {
    return [controle, texte ?? 'lot', empreinte8 ?? '-', ou ?? '-'].join(':');
  }
  /** Vrai si Contenu a confirmé ce constat, sans l'ajouter (C25, le septième texte d'une commission). */
  confirme(controle: Controle, texte: string | null, ou: string | null, empreinte8?: string): boolean {
    return this.confirmations.has(Collecteur.cle(controle, texte, ou, empreinte8));
  }
  ajouter(controle: Controle, sorte: Sorte, texte: string | null, ou: string | null, motif: Motif, empreinte8?: string): void {
    let cle: string | null = null;
    if (sorte === 'a_confirmer') {
      cle = Collecteur.cle(controle, texte, ou, empreinte8);
      this.cles.add(cle);
    }
    this.constats.push({ controle, sorte, texte, ou, motif, cle, confirme: cle !== null && this.confirmations.has(cle) });
  }
}

// --- Les listes fermées des contrôles -----------------------------------------------------------------------------------

const ROLES = ['entree', 'jour', 'reserve'] as const;
const CODES_TENSION = Object.keys(TENSIONS) as CodeTension[];

/** Les quatre grandes tensions du lot (D-074, point 5, arbitrage de l'équipe à ratifier ; `couvrir-les-textes.md`,
 *  partie 3, B1 : celles où le stock est le plus riche, sans valeur rare ; la cible de Game design,
 *  outils/simuler-portrait.ts, lot « b1 »). Elles ne servent qu'à l'exception de C25 (D-074, point 3). La liste est
 *  écrite ici et dans les outils de Contenu, pas dans FORMAT.md : le porteur joue (relecture du Vérificateur de
 *  `couvrir-les-textes.md`, point 11). Le même ensemble est dans `construire.py` (`GRANDES_TENSIONS`). */
export const GRANDES_TENSIONS: ReadonlySet<CodeTension> = new Set<CodeTension>(['S', 'SR', 'SO', 'EP']);

/** C7 : le seul lien de scrutin admis, un scrutin de l'Assemblée nationale ; tout autre lien est bloquant, et le lot
 *  est refusé au chargement (textes.ts, `importerLot`). La ligne datée du vote (phrases.ts, `LIEU_DU_VOTE`) dit « à
 *  l'Assemblée nationale » pour tout vote parce que ce contrôle n'admet que ce site : admettre ici une autre source,
 *  c'est récrire d'abord cette ligne, pour qu'elle suive la source du vote (voie C ;
 *  docs/etape-6/rapports/ligne-datee-18h-juridique.md, partie 1, point 2 à vérifier). */
export function lienDuScrutin(s: { readonly legislature: number; readonly numero: number }): string {
  return `https://www.assemblee-nationale.fr/dyn/${s.legislature}/scrutins/${s.numero}`;
}

/** C9 : les étapes permises pour chaque objet et chaque issue (docs/essai/simulation.md §7.9, simulation-2.md §7.10). */
const ETAPES_PERMISES: Readonly<Record<string, Readonly<Record<string, readonly string[]>>>> = {
  texte: { adopte: ['navette', 'definitif'], rejete: ['navette', 'aucune'] },
  article: { adopte: ['navette', 'aucune'], rejete: ['aucune'] },
  amendement: { adopte: ['navette', 'aucune'], rejete: ['aucune'] },
  motion: { rejete: ['navette', 'aucune'] },
  resolution: { adopte: ['aucune'], rejete: ['aucune'] },
};
/** C9 : la suite permise. `texte_tombe` : un article rejeté, ou un amendement adopté qui fait tomber le texte entier le
 *  jour même (la suppression d'un article unique, par exemple), toujours avec l'étape `aucune`, puisque le texte n'ira
 *  pas au Sénat ; `texte_retire` : un article ou un amendement. */
function suitePermise(objet: string, issue: string, etape: string, suite: string | null): boolean {
  if (suite === null) return true;
  if (suite === 'texte_tombe') {
    return etape === 'aucune' && ((objet === 'article' && issue === 'rejete') || (objet === 'amendement' && issue === 'adopte'));
  }
  if (suite === 'texte_retire') return objet === 'article' || objet === 'amendement';
  return false;
}

/** C15 : les sigles des groupes de l'Assemblée et du Sénat (législatures 16 et 17), écrits de mémoire par Back-end : un
 *  repli, pas une liste officielle. Un libellé sans aucune minuscule est aussi pris pour un sigle. */
const SIGLES = new Set(['RN', 'LFI', 'LFI-NFP', 'FI', 'EPR', 'RE', 'REN', 'ENS', 'SOC', 'DR', 'LR', 'ECO', 'ECOS', 'ECOLO',
  'DEM', 'MODEM', 'HOR', 'LIOT', 'GDR', 'GDR-NUPES', 'UDR', 'UDI', 'NI', 'NUPES', 'NFP', 'UC', 'RDPI', 'RDSE', 'CRCE',
  'CRCE-K', 'GEST', 'SER', 'LIRT', 'INDEP', 'LI', 'LIOT-NUPES']);

/** C17 : les mots de valeur (E2 ; tensions.md, partie 1), avec leurs pluriels et leurs féminins. */
const MOTS_DE_VALEUR: readonly RegExp[] = [
  'sécurités?', 'libertés?', 'égalités?', 'mérites?', 'solidarités?', 'responsabilités?', 'précautions?', 'innovations?',
  'traditions?', 'indépendances?', 'souverainetés?', 'ouvertures?', 'privée?s?', 'marchés?', 'changements?',
  'loca(l|le|les|ux)', 'nationa(l|le|les|ux)',
].map((m) => new RegExp(`(?<![\\p{L}\\p{N}])${m}(?![\\p{L}\\p{N}])`, 'iu'))
  .concat([/(?<![\p{L}\p{N}])[ÉE]tats?(?![\p{L}\p{N}])/u]);
/** C17 : les noms propres qui passent (liste fermée). */
const NOMS_PROPRES_PERMIS = ["Conseil d'État", "Conseil d'Etat", 'États-Unis', 'Etats-Unis', 'Assemblée nationale'];

/** C18 : pays (avec leur majuscule) et nationalités (toute casse), liste fermée écrite par Back-end. */
const PAYS = ['France', 'Allemagne', 'Belgique', 'Suisse', 'Luxembourg', 'Italie', 'Espagne', 'Portugal', 'Royaume-Uni',
  'Angleterre', 'Écosse', 'Irlande', 'Pays-Bas', 'Autriche', 'Pologne', 'Hongrie', 'Roumanie', 'Bulgarie', 'Grèce',
  'Croatie', 'Serbie', 'Albanie', 'Kosovo', 'Bosnie', 'Slovénie', 'Slovaquie', 'Tchéquie', 'Danemark', 'Suède',
  'Norvège', 'Finlande', 'Islande', 'Estonie', 'Lettonie', 'Lituanie', 'Ukraine', 'Russie', 'Biélorussie', 'Moldavie',
  'Géorgie', 'Arménie', 'Azerbaïdjan', 'Turquie', 'Chypre', 'Malte', 'Israël', 'Palestine', 'Gaza', 'Liban', 'Syrie',
  'Jordanie', 'Irak', 'Iran', 'Arabie', 'Qatar', 'Émirats', 'Yémen', 'Oman', 'Koweït', 'Égypte', 'Libye', 'Tunisie',
  'Algérie', 'Maroc', 'Mauritanie', 'Sénégal', 'Mali', 'Niger', 'Burkina', 'Tchad', 'Soudan', 'Éthiopie', 'Somalie',
  'Kenya', 'Nigeria', 'Ghana', 'Cameroun', 'Gabon', 'Congo', 'Rwanda', 'Burundi', 'Angola', 'Mozambique', 'Madagascar',
  'Comores', 'Mayotte', 'Guinée', 'Bénin', 'Togo', 'Côte d\'Ivoire', 'Afrique', 'Chine', 'Japon', 'Corée', 'Inde',
  'Pakistan', 'Afghanistan', 'Bangladesh', 'Vietnam', 'Viêt Nam', 'Cambodge', 'Laos', 'Thaïlande', 'Birmanie',
  'Indonésie', 'Philippines', 'Malaisie', 'Australie', 'Nouvelle-Zélande', 'Canada', 'Québec', 'États-Unis',
  'Etats-Unis', 'Amérique', 'Mexique', 'Cuba', 'Haïti', 'Brésil', 'Argentine', 'Chili', 'Pérou', 'Colombie',
  'Venezuela', 'Bolivie', 'Équateur', 'Uruguay', 'Paraguay', 'Groenland', 'Taïwan', 'Ouzbékistan', 'Kazakhstan'];
const NATIONALITES = ['français(e|es)?', 'allemand(e|s|es)?', 'belges?', 'suisses?', 'italien(s|ne|nes)?',
  'espagnol(e|s|es)?', 'portugais(e|es)?', 'britanniques?', 'anglais(e|es)?', 'irlandais(e|es)?', 'néerlandais(e|es)?',
  'polonais(e|es)?', 'hongrois(e|es)?', 'roumain(e|s|es)?', 'bulgares?', 'grec(s|que|ques)?', 'croates?', 'serbes?',
  'albanais(e|es)?', 'kosovar(e|s|es)?', 'danois(e|es)?', 'suédois(e|es)?', 'norvégien(s|ne|nes)?',
  'finlandais(e|es)?', 'ukrainien(s|ne|nes)?', 'russes?', 'géorgien(s|ne|nes)?', 'arménien(s|ne|nes)?',
  'turc(s)?', 'turques?', 'israélien(s|ne|nes)?', 'palestinien(s|ne|nes)?', 'libanais(e|es)?', 'syrien(s|ne|nes)?',
  'irakien(s|ne|nes)?', 'iranien(s|ne|nes)?', 'saoudien(s|ne|nes)?', 'qatari(e|s|es)?', 'égyptien(s|ne|nes)?',
  'libyen(s|ne|nes)?', 'tunisien(s|ne|nes)?', 'algérien(s|ne|nes)?', 'marocain(e|s|es)?', 'maghrébin(e|s|es)?',
  'sénégalais(e|es)?', 'malien(s|ne|nes)?', 'nigérien(s|ne|nes)?', 'nigérian(e|s|es)?', 'tchadien(s|ne|nes)?',
  'soudanais(e|es)?', 'éthiopien(s|ne|nes)?', 'somalien(s|ne|nes)?', 'camerounais(e|es)?', 'congolais(e|es)?',
  'rwandais(e|es)?', 'comorien(s|ne|nes)?', 'mahorais(e|es)?', 'guinéen(s|ne|nes)?', 'ivoirien(s|ne|nes)?',
  'africain(e|s|es)?', 'chinois(e|es)?', 'japonais(e|es)?', 'coréen(s|ne|nes)?', 'indien(s|ne|nes)?',
  'pakistanais(e|es)?', 'afghan(e|s|es)?', 'vietnamien(s|ne|nes)?', 'cambodgien(s|ne|nes)?', 'australien(s|ne|nes)?',
  'canadien(s|ne|nes)?', 'québécois(e|es)?', 'américain(e|s|es)?', 'mexicain(e|s|es)?', 'cubain(e|s|es)?',
  'haïtien(s|ne|nes)?', 'brésilien(s|ne|nes)?', 'argentin(e|s|es)?', 'chilien(s|ne|nes)?', 'colombien(s|ne|nes)?',
  'vénézuélien(s|ne|nes)?', 'ouïghours?', 'kurdes?', 'tchétchènes?', 'roms?'];
const RE_PAYS = PAYS.map((p) => new RegExp(`(?<![\\p{L}\\p{N}])${p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'u'));
const RE_NATIONALITES = NATIONALITES.map((n) => new RegExp(`(?<![\\p{L}\\p{N}])${n}(?![\\p{L}\\p{N}])`, 'iu'));

const VOYELLE = /^[aeiouàâäéèêëîïôöùûüæœ]/i;

// --- C2 : les chaînes -------------------------------------------------------------------------------------------------

const CONTROLE_CAR = /\p{Cc}/u;
const INVISIBLE = /[\p{Cf}\u034f\u115f\u1160\u17b4\u17b5\u180e\u3164\ufe00-\ufe0f\uffa0]/u;
const INSECABLE = /[\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]/u;
const APOSTROPHE_COURBE = /[\u2018\u2019\u02bc]/u;

function problemesDeChaine(s: string): Motif[] {
  const m: Motif[] = [];
  if (s !== s.normalize('NFC')) m.push('pas en NFC');
  if (s !== s.trim() || /^\s|\s$/u.test(s)) m.push('espace au bord');
  if (s.includes('  ')) m.push('espace double');
  if (CONTROLE_CAR.test(s)) m.push('caractère de contrôle');
  if (INVISIBLE.test(s)) m.push('caractère invisible');
  if (INSECABLE.test(s)) m.push('espace insécable');
  if (APOSTROPHE_COURBE.test(s)) m.push('apostrophe courbe');
  if (s.includes('A_ECRIRE') || s.includes('TODO') || s.includes('[') || s.includes(']')) m.push('marque de travail');
  return m;
}

/** Toutes les chaînes d'une valeur, avec leur chemin. */
function chaines(v: unknown, ou: string, sortie: [string, string][]): void {
  if (typeof v === 'string') sortie.push([ou, v]);
  else if (Array.isArray(v)) v.forEach((x, i) => chaines(x, `${ou}[${i}]`, sortie));
  else if (estObjet(v)) for (const [k, x] of Object.entries(v)) chaines(x, chemin(ou, k), sortie);
}

const longueur = (s: string): number => [...s].length;

/** C5 : les longueurs les plus grandes d'une fiche, en points de code. Exportées pour le calcul de la taille fixe des
 *  réponses (tests/socle/taille-fixe-sans-base.test.ts ; DECISIONS-TECHNIQUES.md, 1.18) : une borne relevée ici
 *  relève la plus grande réponse, et le test le voit. L'erratum n'en a pas encore (à fixer par Contenu). */
export const LONGUEURS_MAX = {
  titre: 60, ligne: 90, raison: 110, extrait: 600, nom: 60, groupe: 70,
  /** Le libellé d'une commission autrice, affiché à la révélation. */
  libelleAuteur: 320,
  /** La commission saisie, jamais affichée, et le libellé de la liste `commissions`. */
  commission: 400,
} as const;

/** Vrai pour une date valide écrite « AAAA-MM-JJ » (pas « 2027-02-30 », ni « 15-02-2027 »). */
export function dateValide(s: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  try {
    jourDeDateISO(s);
    return true;
  } catch {
    return false;
  }
}

// --- Les contrôles d'un texte -------------------------------------------------------------------------------------------

/** Ce qui sert le pôle du côté : `pour` sert `sens`, `contre` sert `1 − sens`. */
export function natureDeLaRaison(r: Pick<RaisonDuTexte, 'cote' | 'pole'>, sens: 0 | 1): 'attendue' | 'croisee' | 'pratique' {
  if (r.pole === 'aucun') return 'pratique';
  const servi = r.cote === 'pour' ? sens : 1 - sens;
  return r.pole === servi ? 'attendue' : 'croisee';
}

function controlerUnTexte(t: TexteDuLot, lot: FichierTextes, emp: string, c: Collecteur): void {
  const id = t.id;
  const e8 = emp.slice(0, 8);
  const commissions = new Set(lot.commissions.map((x) => x.libelle));

  // C3 : identifiant, rôle, raisons r1 à r4.
  if (!/^T[0-9]{2}$/.test(id)) c.ajouter('C3', 'bloquant', null, 'id', 'identifiant mal formé');
  if (!(ROLES as readonly string[]).includes(t.role)) c.ajouter('C3', 'bloquant', id, 'role', 'rôle inconnu');
  const idsRaisons: string[] = t.raisons.map((r) => r.id);
  if (new Set(idsRaisons).size !== 4 || !['r1', 'r2', 'r3', 'r4'].every((r) => idsRaisons.includes(r))) {
    c.ajouter('C3', 'bloquant', id, 'raisons', 'raison en double');
  }

  // C5 : longueurs.
  const trop = (s: string, n: number, ouCh: string, ctrl: Controle = 'C5') => { if (longueur(s) > n) c.ajouter(ctrl, 'bloquant', id, ouCh, 'trop long'); };
  trop(t.titre, LONGUEURS_MAX.titre, 'titre');
  t.lignes.forEach((l, i) => trop(l, LONGUEURS_MAX.ligne, `lignes[${i}]`));
  // La commission n'est jamais affichée au joueur : 400 points de code suffisent au libellé entier de l'organe
  // (arbitrage de l'équipe, 20 décembre 2026 ; les commissions spéciales ont des libellés très longs).
  if (t.commission !== null) trop(t.commission, LONGUEURS_MAX.commission, 'commission');
  if (t.auteur.type === 'depute' || t.auteur.type === 'senateur') {
    trop(t.auteur.nom, LONGUEURS_MAX.nom, 'auteur.nom');
    if (t.auteur.groupe !== null) trop(t.auteur.groupe, LONGUEURS_MAX.groupe, 'auteur.groupe');
  }
  // Une commission autrice garde son libellé entier, celui de la liste `commissions` (C15) : 320 points de code
  // (demande de Contenu, 21 décembre 2026 ; trois fiches dépassaient 80 avec des libellés de la liste). Celui-ci est
  // affiché à la révélation (« Proposé par la … »), d'où une limite plus basse que pour `commission`.
  if (t.auteur.type === 'commission') trop(t.auteur.libelle, LONGUEURS_MAX.libelleAuteur, 'auteur.libelle');
  t.raisons.forEach((r, i) => {
    trop(r.texte, LONGUEURS_MAX.raison, `raisons[${i}].texte`);
    trop(r.source.extrait, LONGUEURS_MAX.extrait, `raisons[${i}].source.extrait`);
    trop(r.depute.nom, LONGUEURS_MAX.nom, `raisons[${i}].depute.nom`);
    if (r.depute.groupe !== null) trop(r.depute.groupe, LONGUEURS_MAX.groupe, `raisons[${i}].depute.groupe`);
  });

  // C6 : titre sans « : » ; raison terminée par « . », « ? » ou « ! », sans guillemets autour.
  if (t.titre.includes(':')) c.ajouter('C6', 'bloquant', id, 'titre', 'deux-points');
  t.raisons.forEach((r, i) => {
    if (!/[.?!]$/u.test(r.texte)) c.ajouter('C6', 'bloquant', id, `raisons[${i}].texte`, 'ponctuation finale');
    if (/^[«"“]/u.test(r.texte) && /[»"”][.?!]?$/u.test(r.texte)) c.ajouter('C6', 'bloquant', id, `raisons[${i}].texte`, 'guillemets autour');
  });

  // C7 : les adresses. Le lien du scrutin est celui de l'Assemblée, et aucun autre (`lienDuScrutin`) : la ligne datée
  // du vote en dépend (phrases.ts, `LIEU_DU_VOTE`).
  if (t.lienScrutin !== lienDuScrutin(t.scrutin)) c.ajouter('C7', 'bloquant', id, 'lienScrutin', 'lien du scrutin');
  t.raisons.forEach((r, i) => {
    if (!/^https:\/\/www\.assemblee-nationale\.fr\/[A-Za-z0-9._~%/-]+(#[A-Za-z0-9._-]+)?$/.test(r.source.adresse)) {
      c.ajouter('C7', 'bloquant', id, `raisons[${i}].source.adresse`, 'adresse hors du site');
    }
  });

  // C8 : les dates.
  const dates: [string, string][] = [['auteur.depot', t.auteur.depot], ['vote.date', t.vote.date],
    ...t.raisons.map((r, i) => [`raisons[${i}].source.date`, r.source.date] as [string, string])];
  if (t.erratum !== null) dates.push(['erratum.date', t.erratum.date]);
  let datesSures = true;
  for (const [ouD, d] of dates) if (!dateValide(d)) { c.ajouter('C8', 'bloquant', id, ouD, 'date invalide'); datesSures = false; }
  if (datesSures) {
    if (t.auteur.depot > t.vote.date) c.ajouter('C8', 'bloquant', id, 'auteur.depot', 'dépôt après le vote');
    t.raisons.forEach((r, i) => { if (r.source.date > t.vote.date) c.ajouter('C8', 'bloquant', id, `raisons[${i}].source.date`, 'séance après le vote'); });
  }

  // C9 : les combinaisons du vote.
  const v = t.vote;
  const etapes = ETAPES_PERMISES[v.objet]?.[v.issue];
  if (etapes === undefined || !etapes.includes(v.etape) || !suitePermise(v.objet, v.issue, v.etape, v.suite)) {
    c.ajouter('C9', 'bloquant', id, 'vote', 'combinaison du vote');
  }
  if (v.rejetDeProcedure && !(v.objet === 'motion' && v.issue === 'rejete')) c.ajouter('C9', 'bloquant', id, 'vote.rejetDeProcedure', 'rejet de procédure');

  // C11 : l'empreinte.
  if (t.empreinte !== emp) c.ajouter('C11', 'bloquant', id, 'empreinte', 'empreinte');

  // C12 : tension et sens.
  if (!(CODES_TENSION as readonly string[]).includes(t.tension)) c.ajouter('C12', 'bloquant', id, 'tension', 'tension inconnue');
  const sensSur = t.sens === 0 || t.sens === 1;
  if (!sensSur) c.ajouter('C12', 'bloquant', id, 'sens', 'sens inconnu');

  // C13 : deux raisons de chaque côté ; au moins une attendue de chaque côté ; autant d'inattendues des deux côtés, 0 ou 1.
  const cotesSurs = t.raisons.every((r) => r.cote === 'pour' || r.cote === 'contre');
  const polesSurs = t.raisons.every((r) => r.pole === 0 || r.pole === 1 || r.pole === 'aucun');
  t.raisons.forEach((r, i) => {
    if (r.cote !== 'pour' && r.cote !== 'contre') c.ajouter('C13', 'bloquant', id, `raisons[${i}].cote`, 'côtés');
    if (r.pole !== 0 && r.pole !== 1 && r.pole !== 'aucun') c.ajouter('C13', 'bloquant', id, `raisons[${i}].pole`, 'pôle inconnu');
  });
  if (cotesSurs && t.raisons.filter((r) => r.cote === 'pour').length !== 2) c.ajouter('C13', 'bloquant', id, 'raisons', 'côtés');
  else if (cotesSurs && polesSurs && sensSur) {
    const inattendues: number[] = [];
    for (const cote of ['pour', 'contre'] as const) {
      const natures = t.raisons.filter((r) => r.cote === cote).map((r) => natureDeLaRaison(r, t.sens));
      if (!natures.includes('attendue')) c.ajouter('C13', 'bloquant', id, 'raisons', 'aucune attendue');
      inattendues.push(natures.filter((n) => n !== 'attendue').length);
    }
    if (inattendues[0] !== inattendues[1] || (inattendues[0] ?? 0) > 1) c.ajouter('C13', 'bloquant', id, 'raisons', 'inattendues inégales');
  }

  // C14 : quatre groupes différents ; un non-inscrit au plus.
  const gr = t.raisons.map((r) => r.depute.groupe);
  const inscrits = gr.filter((g): g is string => g !== null);
  if (new Set(inscrits).size !== inscrits.length) c.ajouter('C14', 'bloquant', id, 'raisons', 'groupes répétés');
  if (gr.length - inscrits.length > 1) c.ajouter('C14', 'bloquant', id, 'raisons', 'non-inscrits');

  // C15 (texte) : chaque groupe et chaque commission dans les listes fermées, de la bonne chambre ; un sénateur a un groupe.
  // Le groupe d'une raison est aussi de la législature du scrutin (`legislature`) : la raison est dite dans la séance du
  // vote (D-181, point 2), par un député de cette Assemblée-là. Un même libellé peut donc figurer deux fois dans
  // `groupes`, une fois par législature (D-197, point 2 : le groupe d'un vote de 2022-2024 s'écrit sous son nom d'alors ;
  // D-196, point 10 ; Juridique, partie 2, condition 2). Le groupe de l'auteur est celui du dépôt, qui peut être d'une
  // autre législature (un texte déposé en 2023, adopté, puis voté de nouveau en 2025) : n'importe laquelle passe.
  const groupeDe = (g: string | null, chambre: 'assemblee' | 'senat', ouG: string, legislature: number | null) => {
    if (g === null) return;
    const ps = lot.groupes.filter((x) => x.libelle === g);
    const deLaChambre = ps.filter((x) => x.chambre === chambre);
    if (ps.length === 0) c.ajouter('C15', 'bloquant', id, ouG, 'groupe inconnu');
    else if (deLaChambre.length === 0) c.ajouter('C15', 'bloquant', id, ouG, 'chambre du groupe');
    else if (legislature !== null && !deLaChambre.some((x) => x.legislature === legislature)) c.ajouter('C15', 'bloquant', id, ouG, 'législature du groupe');
  };
  if (t.auteur.type === 'depute') groupeDe(t.auteur.groupe, 'assemblee', 'auteur.groupe', null);
  if (t.auteur.type === 'senateur') {
    if (t.auteur.groupe === null) c.ajouter('C15', 'bloquant', id, 'auteur.groupe', 'sénateur sans groupe');
    groupeDe(t.auteur.groupe, 'senat', 'auteur.groupe', null);
  }
  t.raisons.forEach((r, i) => groupeDe(r.depute.groupe, 'assemblee', `raisons[${i}].depute.groupe`, t.scrutin.legislature));
  if (t.commission !== null && !commissions.has(t.commission)) c.ajouter('C15', 'bloquant', id, 'commission', 'commission inconnue');
  if (t.auteur.type === 'commission' && !commissions.has(t.auteur.libelle)) c.ajouter('C15', 'bloquant', id, 'auteur.libelle', 'commission inconnue');

  // C16 : l'élision (à confirmer pour un nom en H ou en Y).
  t.raisons.forEach((r, i) => {
    const ouE = `raisons[${i}].depute.elision`;
    if (r.depute.elision !== 'de' && r.depute.elision !== "d'") { c.ajouter('C16', 'bloquant', id, ouE, 'élision'); return; }
    if (/^[HhYy]/.test(r.depute.nom)) c.ajouter('C16', 'a_confirmer', id, ouE, 'nom en H ou Y', e8);
    else if ((r.depute.elision === "d'") !== VOYELLE.test(r.depute.nom)) c.ajouter('C16', 'a_confirmer', id, ouE, 'élision', e8);
  });

  // C17 : aucun mot de valeur dans une raison.
  t.raisons.forEach((r, i) => {
    let s = r.texte;
    for (const p of NOMS_PROPRES_PERMIS) s = s.split(p).join(' ');
    if (MOTS_DE_VALEUR.some((m) => m.test(s))) c.ajouter('C17', 'a_confirmer', id, `raisons[${i}].texte`, 'mot de valeur', e8);
  });

  // C18 : pays et nationalités dans le titre et les lignes.
  [['titre', t.titre] as const, ...t.lignes.map((l, i) => [`lignes[${i}]`, l] as const)].forEach(([ouP, s]) => {
    if (RE_PAYS.some((m) => m.test(s)) || RE_NATIONALITES.some((m) => m.test(s))) c.ajouter('C18', 'a_confirmer', id, ouP, 'pays ou nationalité', e8);
  });
}

// --- Les contrôles du lot -----------------------------------------------------------------------------------------------

/** Les fenêtres glissantes de `taille` éléments (le lot entier s'il est plus court). */
function fenetres<T>(xs: readonly T[], taille: number): T[][] {
  if (xs.length <= taille) return xs.length === 0 ? [] : [[...xs]];
  const f: T[][] = [];
  for (let i = 0; i + taille <= xs.length; i++) f.push(xs.slice(i, i + taille));
  return f;
}

const premierMot = (titre: string): string => (titre.split(' ')[0] ?? '').toLowerCase();
const compteRejet = (t: Pick<TexteDuLot, 'vote'>): 'adopte' | 'rejete' | null => (t.vote.rejetDeProcedure ? null : t.vote.issue);

/** C25 : l'empreinte des sept textes d'une commission dans une fenêtre, qui entre dans la clé du septième texte. Ce sont
 *  les huit premiers caractères du SHA-256 de leurs identifiants triés, joints par des virgules (« T04,T09,… »). Le
 *  même calcul est dans `construire.py` (`empreinte_des_sept`). */
function empreinteDesSept(ts: readonly TexteDuLot[]): string {
  return createHash('sha256').update(ts.map((t) => t.id).sort().join(','), 'utf8').digest('hex').slice(0, 8);
}

/** Le nombre minimal de textes du jour d'un lot de lancement (C4 ; D-075 : une semaine servie avant le premier ajout). */
export const JOURS_DU_LANCEMENT = 7;

// --- Ce qui reste possible, pour un lot de lancement plus court qu'une fenêtre --------------------------------------
// Chaque fonction dit s'il existe une suite, de `place` textes du jour au plus, qui ferait passer la première fenêtre
// complète. Chaque contrôle est jugé seul : la suite qui sauve l'un n'est pas cherchée pour tous à la fois (limite dite
// dans FORMAT.md, partie 1).

/** C20 : `r` rejets et `a` autres textes ; une fenêtre complète de `w` textes en compte entre w/3 et 2w/3. */
export function melangePossible(r: number, a: number, w: number): boolean {
  const place = w - r - a;
  return place >= 0 && 3 * r <= 2 * w && 3 * (r + place) >= w;
}

/** C21 : une forme vue `a` fois adoptée et `r` fois rejetée ; il faut, dès 3 occurrences, 2a ≥ r et 2r ≥ a. */
export function formePossible(a: number, r: number, place: number): boolean {
  if (a + r < 3) return true;
  const manque = r > 2 * a ? Math.ceil(r / 2) - a : a > 2 * r ? Math.ceil(a / 2) - r : 0;
  return manque <= place;
}

/** C22 : les raisons par groupe ; `textes` textes du jour peuvent encore s'ajouter, chacun au plus une raison par
 *  groupe et quatre en tout. Vrai s'il existe un total S et des comptes, chacun entre 2/3 et 4/3 de S / G, atteignables. */
export function groupesPossibles(comptes: ReadonlyMap<string, number>, textes: number): boolean {
  const cs = [...comptes.values()];
  const g = cs.length;
  if (g === 0) return true;
  const total = cs.reduce((x, y) => x + y, 0);
  const pMin = REGLES.groupesPartMin;
  const pMax = REGLES.groupesPartMax;
  for (let s = total; s <= total + 4 * Math.max(0, textes); s++) {
    // k ≥ pMin · s / g et k ≤ pMax · s / g, en entiers (fractions exactes).
    const bMin = pMin.d * BigInt(g);
    const bMax = pMax.d * BigInt(g);
    const bas = Number((pMin.n * BigInt(s) + bMin - 1n) / bMin);
    const haut = Number((pMax.n * BigInt(s)) / bMax);
    let somBas = 0;
    let somHaut = 0;
    let ok = true;
    for (const k of cs) {
      const lo = Math.max(k, bas);
      const hi = Math.min(k + textes, haut);
      if (lo > hi) { ok = false; break; }
      somBas += lo;
      somHaut += hi;
    }
    if (ok && somBas <= s && s <= somHaut) return true;
  }
  return false;
}

/** C23 : les sens par tension ; `place` textes du jour peuvent encore s'ajouter. Vrai si le nombre minimal de textes
 *  qui ferait passer chaque tension (exception de D-064 comprise, `controleSens`) tient dans `place`. */
export function sensPossibles(textes: readonly { readonly tension: CodeTension; readonly sens: Pole }[], place: number): boolean {
  const parTension = new Map<CodeTension, [number, number]>();
  for (const t of textes) {
    const x = parTension.get(t.tension) ?? [0, 0];
    x[t.sens === 0 ? 0 : 1] += 1;
    parTension.set(t.tension, x);
  }
  let besoin = 0;
  for (const [tension, [x0, x1]] of parTension) {
    let mini = Infinity;
    for (let k0 = 0; k0 <= place && mini > 0; k0++) {
      for (let k1 = 0; k0 + k1 <= place && k0 + k1 < mini; k1++) {
        const essai = [...Array(x0 + k0).fill(0), ...Array(x1 + k1).fill(1)].map((sens) => ({ tension, sens: sens as Pole }));
        if (controleSens(essai).length === 0) { mini = k0 + k1; break; }
      }
    }
    besoin += mini;
    if (besoin > place) return false;
  }
  return true;
}

// --- C21 : les formes, la clé de formes, le jugement à l'entrée (D-155 point 1, D-159 point 2, D-162, D-170) -----------

/** Vrai si le texte porte la phrase fixe des amendements de suppression (D-155) : l'une de ses trois lignes est
 *  exactement `phrase`, ligne entière, en NFC (reconnaissance donnée par Contenu, 26 décembre 2026). Une fonction à part :
 *  si Contenu change la façon de reconnaître la phrase, elle seule change. La chaîne n'est jamais écrite dans le code :
 *  elle vient du registre des entrées (`RegistreDesEntrees.phraseFixe`). Une phrase vide ne reconnaît rien. */
export function portePhraseFixe(t: Pick<TexteDuLot, 'lignes'>, phrase: string): boolean {
  const p = phrase.normalize('NFC');
  return p !== '' && t.lignes.some((l) => l.normalize('NFC') === p);
}

/** La clé de formes d'un texte du jour, pour le registre des entrées : les huit premiers caractères, en hexadécimal, du
 *  SHA-256 du JSON canonique (FORMAT.md, partie 5) du tableau
 *  `["elenchos-formes/1", premier mot du titre, objet du vote, issue comptée, porte la phrase fixe]` :
 *  - le premier mot : le titre coupé à la première espace (U+0020), mis en minuscules (`toLowerCase`) ;
 *  - l'issue comptée : "adopte" ou "rejete" ; `null` pour un rejet de procédure, qui n'entre dans aucun compte ;
 *  - la marque : `true` ou `false` (`portePhraseFixe` ; `false` si le registre ne compte pas la phrase).
 *  Exemple : un titre « Robots de l'essai », un texte adopté, sans la phrase : SHA-256 de
 *  `["elenchos-formes/1","robots","texte","adopte",false]`. Ce qui n'y entre pas (une coquille, une raison, l'auteur) ne
 *  fait pas rejuger le texte. Le même calcul est à faire dans les outils de Contenu (FORMAT.md, partie 7). */
export function cleDeFormes(t: Pick<TexteDuLot, 'titre' | 'lignes' | 'vote'>, phrase: string | null): string {
  const porte = phrase !== null && portePhraseFixe(t, phrase);
  return createHash('sha256').update(jsonCanonique(['elenchos-formes/1', premierMot(t.titre), t.vote.objet, compteRejet(t), porte]), 'utf8')
    .digest('hex').slice(0, 8);
}

/** Les formes que porte un texte du jour au sens de C21 : aucune pour un rejet de procédure, qui n'entre dans aucun compte
 *  et n'est donc jugé pour aucune (D-164 point 1 ; C9 s'applique toujours) ; sinon son premier mot
 *  de titre et l'objet de son vote, plus la phrase fixe s'il la porte (avec le registre seulement). */
function formesDuTexte(t: TexteDuLot, phrase: string | null): string[] {
  if (compteRejet(t) === null) return [];
  const f = [`titre:${premierMot(t.titre)}`, `objet:${t.vote.objet}`];
  if (phrase !== null && portePhraseFixe(t, phrase)) f.push('phrase');
  return f;
}

/** La sorte d'une forme, seule chose qu'un constat en dise. */
const sorteDeForme = (forme: string): string =>
  (forme.startsWith('titre:') ? 'premier mot du titre' : forme.startsWith('objet:') ? 'objet du vote' : 'phrase fixe');

/** C21 sur le lot écrit (la règle d'avant D-162) : chaque (forme, fenêtre) hors bornes, dans l'ordre des fenêtres puis
 *  des textes. Une fenêtre compte 28 textes du jour (le lot entier s'il est plus court) ; dès trois occurrences, chaque
 *  côté fait au moins un tiers. `place` : un lot de lancement plus court qu'une fenêtre ne bloque que si la première
 *  fenêtre complète échouera quoi qu'on ajoute (`formePossible`). */
function formesHorsBornes(jour: readonly TexteDuLot[], formesDe: (t: TexteDuLot) => readonly string[], place: number | null):
  { forme: string; fenetre: number; textes: readonly TexteDuLot[] }[] {
  const sortie: { forme: string; fenetre: number; textes: readonly TexteDuLot[] }[] = [];
  for (const [i, f] of fenetres(jour, REGLES.melangeFenetre).entries()) {
    const comptes = new Map<string, { a: number; r: number }>();
    for (const t of f) {
      const issue = compteRejet(t);
      if (issue === null) continue;
      for (const forme of formesDe(t)) {
        const x = comptes.get(forme) ?? { a: 0, r: 0 };
        if (issue === 'adopte') x.a += 1; else x.r += 1;
        comptes.set(forme, x);
      }
    }
    for (const [forme, x] of comptes) {
      const n = x.a + x.r;
      if (n < 3 || (3 * x.a >= n && 3 * x.a <= 2 * n)) continue;
      if (place !== null && formePossible(x.a, x.r, place)) continue;
      sortie.push({ forme, fenetre: i + 1, textes: f });
    }
  }
  return sortie;
}

/** D-155 point 1, en entiers : un texte qui entre passe-t-il une fenêtre où la forme qu'il porte compte, sans lui, `a0`
 *  adoptés et `r0` rejetés ? `adopte` : son issue comptée. */
export function entreePasse(a0: number, r0: number, adopte: boolean): boolean {
  const a = a0 + (adopte ? 1 : 0);
  const r = r0 + (adopte ? 0 : 1);
  const n = a + r;
  // 1. Avec lui, moins de trois textes à la forme : rien n'est exigé (seuil de produit.md).
  if (n < 3) return true;
  // 2. Avec lui, au moins un tiers d'adoptés et au moins un tiers de rejetés (un tiers exact suffit) : la fenêtre passe.
  if (3 * a >= n && 3 * r >= n) return true;
  // 3. Sinon, la part du côté qui manque doit être plus haute avec lui que sans lui : m / n > m0 / n0, soit m·n0 > m0·n.
  const n0 = a0 + r0;
  const [m, m0] = 3 * a < n ? [a, a0] : [r, r0];
  return n0 > 0 && m * n0 > m0 * n;
}

/** C21 avec le registre des entrées (D-162 ; D-155 point 1 ; D-159 point 2 ; D-164 points 1 à 3).
 *  Chaque texte du jour est, au moment du contrôle :
 *  - sauté : sa ligne porte `saute` à son rang (un rang dont le jour s'est ouvert vide, D-075 ; il n'est jamais servi).
 *    Il n'est pas jugé, et il ne compte dans aucune fenêtre des formes : sa fenêtre compte un texte de moins (D-164
 *    point 1 ; les règles du lot entier, C20, C23, C25, le comptent toujours). Avec le premier jour et le jour de jeu de l'import, son jour doit être ouvert (« sauté avant son
 *    jour ») ; l'import vérifie en plus que le calendrier de la base dit la même chose (textes.ts, `desaccordsDesSautes`) ;
 *  - servi : son jour est ouvert (premier jour et jour de jeu de l'import), et il n'est pas sauté. Il n'est jamais jugé,
 *    pour qu'une correction de la règle 20 puisse toujours partir (D-164 point 1), et il compte. S'il n'a pas de ligne
 *    à son rang, une note le signale (« jour ouvert sans ligne ») : c'est peut-être un texte sauté à déclarer ;
 *  - entré : sa ligne concorde (même rang, même clé de formes). Il n'est jamais jugé, et il compte ;
 *  - sinon, il entre (texte nouveau, réserve devenue texte du jour, texte déplacé ou dont une forme ou l'issue a changé ;
 *    `lectures.entreeChangee`). Il est jugé pour chaque forme qu'il porte (aucune pour un rejet de procédure). Un texte
 *    inscrit qui a changé est rejugé comme s'il entrait, et signalé par une note (« entrée rejugée », D-164 point 2).
 *  Les textes qui entrent sont jugés un par un, dans l'ordre des rangs. Pour une forme, chaque fenêtre de 28 rangs
 *  complète qui contient le sien est jugée (D-170 point 2 ; D-155 point 1, précisé). Une fenêtre [d, d + 27] est
 *  complète si elle commence au jour 1 ou après, et si elle finit au plus tard au dernier jour placé que voit le
 *  jugement : le dernier rang déjà placé avant la passe, ou le rang du texte jugé s'il est plus grand, car les textes
 *  qui entrent avec lui à un rang plus grand ne sont pas encore placés (D-170 point 2, précisé par Game design : chaque
 *  texte reçoit le verdict qu'il aurait si le groupe entrait texte par texte, dans l'ordre des rangs). Un rang déjà placé
 *  avant la passe : celui d'un texte qui n'entre pas (servi, entré, sauté : un jour sauté compte comme placé), ou un rang
 *  qui avait une ligne au registre, ou dont la ligne a été retirée dans la passe (`declarer`), et qui porte un texte du
 *  jour : il reste placé même si son texte est rejugé ou remplacé, et ce texte n'y compte pas, comme un jour sauté
 *  (seconde revue, D1). Les rangs du jour se suivent (C3) : aucun rang vide sous cette borne. Un texte qui entre à la fin du lot
 *  n'est donc jugé que sur la fenêtre qui finit à son rang ; au milieu du lot, sur toutes les fenêtres complètes qui
 *  contiennent son jour, et deux fenêtres contraires peuvent le refuser. Un lot de moins de 28 jours placés n'a aucune
 *  fenêtre complète : aucun texte n'y est jugé pour une forme. Une fenêtre compte les textes servis et entrés, quel que
 *  soit leur rang, et ceux qui entrent avec lui à un rang plus petit, jamais ceux d'un rang plus grand, ni les textes
 *  sautés (D-164 point 1). Le texte passe si toutes ses fenêtres passent (`entreePasse`). Un constat par texte et par
 *  sorte de forme, à la première fenêtre qui échoue (numérotée par son premier rang).
 *  Une ligne sans texte du jour est bloquante : un retrait est toujours explicite (`declarer`, D-164 point 3). Une
 *  fenêtre du lot écrit hors bornes, où aucun texte n'entre avec cette forme, donne une note (« forme vieillie », une par
 *  forme), pour la mesure du vieillissement (D-159 point 1 ; D-164 point 5) ; un écart de deux textes ou plus, sur les
 *  fenêtres de la mesure (D-170 point 3, `ecartsMaximaux`), une autre note. */
function jugerLesEntrees(jour: readonly TexteDuLot[], registre: RegistreDesEntrees, o: OptionsControle, c: Collecteur,
  placeDuLancement: number | null): void {
  const lectures = o.lectures ?? LECTURES_DES_ENTREES;
  const taille = REGLES.melangeFenetre;
  const phrase = registre.phraseFixe;
  const premierJour = o.premierJour && dateValide(o.premierJour) ? o.premierJour : null;
  const jourDeJeu = premierJour !== null && o.jourDeJeuImport && dateValide(o.jourDeJeuImport) ? o.jourDeJeuImport : null;
  const ouvert = (t: TexteDuLot): boolean => jourDeJeu !== null && premierJour !== null && jourDeJeuDuRang(premierJour, t.rang) <= jourDeJeu;
  // Le gel des soirs vides (D-198 point 7) : un jour pas encore ouvert peut déjà être sauté, s'il vient au plus deux jours
  // de jeu après celui du gel.
  const gel = premierJour !== null && o.jourDuGel && dateValide(o.jourDuGel) ? jourDeDateISO(o.jourDuGel) : null;
  const figeable = (t: TexteDuLot): boolean => gel !== null && premierJour !== null && jourDeDateISO(jourDeJeuDuRang(premierJour, t.rang)) - gel <= 2;

  // Le premier jour gardé au registre (seconde revue, D6) : un autre premier jour ferait tenir pour servis des textes
  // qui ne le sont pas (ou l'inverse). Le registre et le contrôle doivent dire le même.
  if (o.premierJour && o.premierJour !== registre.premierJour) c.ajouter('C21', 'bloquant', null, 'entrees', 'premier jour différent du registre');
  const ids = new Set(jour.map((t) => t.id));
  for (const e of registre.entrees.values()) if (!ids.has(e.id)) c.ajouter('C21', 'bloquant', e.id, 'entrees', 'entrée sans texte');

  const formes = new Map(jour.map((t) => [t.id, formesDuTexte(t, phrase)]));
  const formesDe = (t: TexteDuLot): readonly string[] => formes.get(t.id) ?? [];
  const comptes = new Set<string>();
  const sautes = new Set<string>();
  const entrants: TexteDuLot[] = [];
  for (const t of jour) {
    const e = registre.entrees.get(t.id);
    if (e !== undefined && e.saute && e.rang === t.rang) {
      sautes.add(t.id);
      if (jourDeJeu !== null && !ouvert(t) && !figeable(t)) c.ajouter('C21', 'bloquant', t.id, 'entrees', 'sauté avant son jour');
      continue;
    }
    if (lectures.servisExemptes && ouvert(t)) {
      // Servi, sauf s'il n'a jamais été inscrit à ce rang : c'est peut-être un texte sauté, à déclarer (`declarer`) ;
      // l'import tranche avec le calendrier de la base (textes.ts, `desaccordsDesSautes`).
      if (e === undefined || e.rang !== t.rang) c.ajouter('C21', 'note', t.id, 'entrees', 'jour ouvert sans ligne');
      comptes.add(t.id);
      continue;
    }
    if (e !== undefined && e.rang === t.rang && e.cle === cleDeFormes(t, phrase)) { comptes.add(t.id); continue; }
    if (e !== undefined) {
      // Un texte inscrit, pas encore servi, qui a changé de rang, de forme ou d'issue : rejugé comme s'il entrait, et
      // signalé (D-164 point 2), même devenu un rejet de procédure, qui n'a plus de forme à juger (D-166 point 2) ; ou
      // bloqué, avec la lecture `bloquee`.
      const ou = e.rang === t.rang ? 'entrees:cle' : 'entrees:rang';
      if (lectures.entreeChangee === 'bloquee' && formesDe(t).length > 0) {
        c.ajouter('C21', 'bloquant', t.id, ou, 'entrée changée');
        comptes.add(t.id);
        continue;
      }
      c.ajouter('C21', 'note', t.id, ou, 'entrée rejugée');
    }
    if (formesDe(t).length === 0) continue;
    entrants.push(t);
  }

  // Le dernier jour placé avant la passe (D-170 point 2 ; seconde revue, D1) : les textes qui n'entrent pas, et les rangs
  // qui avaient une ligne (ou dont la ligne a été retirée dans la passe) et portent encore un texte du jour.
  const rangsDuJour = new Set(jour.map((t) => t.rang));
  const occupesAvant = [...[...registre.entrees.values()].map((e) => e.rang), ...(registre.rangsRetires ?? [])].filter((r) => rangsDuJour.has(r));
  const placeAvant = Math.max(0, ...jour.filter((t) => comptes.has(t.id) || sautes.has(t.id)).map((t) => t.rang), ...occupesAvant);
  for (const x of entrants) {
    const fin = Math.max(placeAvant, x.rang);
    const adopte = compteRejet(x) === 'adopte';
    for (const forme of formesDe(x)) {
      for (let debut = Math.max(1, x.rang - taille + 1); debut <= Math.min(x.rang, fin - taille + 1); debut++) {
        let a0 = 0;
        let r0 = 0;
        for (const t of jour) {
          if (t.rang < debut || t.rang >= debut + taille) continue;
          if (t.id === x.id || !comptes.has(t.id) || !formesDe(t).includes(forme)) continue;
          if (compteRejet(t) === 'adopte') a0 += 1; else r0 += 1;
        }
        if (entreePasse(a0, r0, adopte)) continue;
        c.ajouter('C21', 'bloquant', x.id, `${sorteDeForme(forme)}:fenetre:${debut}`, 'forme qui annonce le vote');
        break;
      }
    }
    comptes.add(x.id);
  }

  const entrent = new Set(entrants.map((t) => t.id));
  const vieillies = new Set<string>();
  for (const x of formesHorsBornes(jour, (t) => (sautes.has(t.id) ? [] : formesDe(t)), placeDuLancement)) {
    if (vieillies.has(x.forme) || x.textes.some((t) => entrent.has(t.id) && formesDe(t).includes(x.forme))) continue;
    vieillies.add(x.forme);
    c.ajouter('C21', 'note', null, `${sorteDeForme(x.forme)}:fenetre:${x.fenetre}`, 'forme vieillie');
  }
  // L'écart de deux textes ou plus (D-164 point 5 ; D-166 point 2 ; D-170 point 3) : sur le lot tel qu'il est écrit,
  // sans les textes sautés, les fenêtres de la mesure (les complètes, et celles qui finissent au plus 7 jours après le
  // dernier jour écrit). Une note par forme, à la première fenêtre de son écart maximal, qui dit l'écart (un nombre).
  // Elle sert la mesure de Contenu ; elle ne change pas le verdict.
  for (const [forme, m] of ecartsMaximaux(jour, phrase, sautes)) {
    if (m.ecart >= 2) c.ajouter('C21', 'note', null, `${sorteDeForme(forme)}:fenetre:${m.fenetre}:ecart:${m.ecart}`, 'écart de deux textes ou plus');
  }
}

function controlerLeLot(lot: FichierTextes, empreintes: ReadonlyMap<string, string>, o: OptionsControle, c: Collecteur,
  textesSurs: ReadonlySet<string>): void {
  const tous = lot.textes;
  const parRole = (r: string) => tous.filter((t) => t.role === r).sort((a, b) => a.rang - b.rang);
  const entree = parRole('entree');
  const jour = parRole('jour');
  const reserve = parRole('reserve');
  // Un lot de lancement (D-075 ; FORMAT.md, partie 1) : il sera allongé par la fin, jours servis inchangés (C30). Une
  // fenêtre plus longue que lui n'est jugée que sur ce qui reste possible : le contrôle bloque seulement si la première
  // fenêtre complète échouera quoi qu'on ajoute (`lancementCourt`).
  const lancement = lot.lot.lancement === true;
  const lancementCourt = (taille: number) => lancement && jour.length < taille;

  // C4 : les nombres.
  if (entree.length !== 3) c.ajouter('C4', 'bloquant', null, 'entree', 'nombre de textes');
  if (jour.length < (lancement ? JOURS_DU_LANCEMENT : 56)) c.ajouter('C4', 'bloquant', null, 'jour', 'nombre de textes');
  if (!lancement && reserve.length < 3) c.ajouter('C4', 'bloquant', null, 'reserve', 'nombre de textes');
  if (o.premierJour) c.ajouter('C4', 'note', null, `jours:${jour.length}`, 'jours couverts');
  if (lancement) c.ajouter('C4', 'note', null, `lancement:jours:${jour.length}:reserve:${reserve.length}`, 'lot de lancement');

  // C10 : scrutins et titres distincts.
  const vus = new Map<string, string>();
  const titres = new Map<string, string>();
  for (const t of tous) {
    const k = `${t.scrutin.legislature}/${t.scrutin.numero}`;
    if (vus.has(k)) c.ajouter('C10', 'bloquant', t.id, 'scrutin', 'scrutin en double');
    vus.set(k, t.id);
    if (titres.has(t.titre)) c.ajouter('C10', 'bloquant', t.id, 'titre', 'titre en double');
    titres.set(t.titre, t.id);
  }

  // C15 (lot) : chaque ligne des deux tables sert ; libellés uniques, identifiants d'organe, sigles, open data. Un libellé
  // est unique dans sa chambre et sa législature (D-197, point 2). Une ligne sert si une raison l'emploie dans un texte de
  // sa législature, ou un auteur : toutes les lignes de ce libellé dans sa chambre, quelle que soit leur législature (un
  // dépôt peut être d'une autre législature que le vote, C15, texte ; le libellé seul ne dit pas laquelle). La copie de
  // l'open data écrit parfois l'apostrophe courbe ; le fichier, toujours la droite (C2) : la comparaison ne tient pas
  // compte de ce seul écart.
  const cleDuGroupe = (chambre: string, libelle: string, legislature: number | null | '*') => `${chambre}|${legislature ?? '-'}|${libelle}`;
  const employes = new Set<string>();
  const commissionsEmployees = new Set<string>();
  for (const t of tous) {
    const a = t.auteur;
    if (a.type === 'senateur' && a.groupe !== null) employes.add(cleDuGroupe('senat', a.groupe, null));
    if (a.type === 'depute' && a.groupe !== null) employes.add(cleDuGroupe('assemblee', a.groupe, '*'));
    if (a.type === 'commission') commissionsEmployees.add(a.libelle);
    for (const r of t.raisons) if (r.depute.groupe !== null) employes.add(cleDuGroupe('assemblee', r.depute.groupe, t.scrutin.legislature));
    if (t.commission !== null) commissionsEmployees.add(t.commission);
  }
  const libelles = new Set<string>();
  lot.groupes.forEach((g, i) => {
    const ouG = `groupes[${i}]`;
    const cle = cleDuGroupe(g.chambre, g.libelle, g.legislature);
    if (libelles.has(cle)) c.ajouter('C15', 'bloquant', null, ouG, 'libellé en double');
    libelles.add(cle);
    if (!employes.has(cle) && !employes.has(cleDuGroupe(g.chambre, g.libelle, '*'))) c.ajouter('C15', 'bloquant', null, ouG, 'groupe inutilisé');
    if (longueur(g.libelle) > LONGUEURS_MAX.groupe) c.ajouter('C5', 'bloquant', null, `${ouG}.libelle`, 'trop long');
    if (!/^PO[0-9]{1,10}$/.test(g.identifiant)) c.ajouter('C15', 'bloquant', null, `${ouG}.identifiant`, 'identifiant d’organe');
    if (g.chambre !== 'assemblee' && g.chambre !== 'senat') c.ajouter('C15', 'bloquant', null, `${ouG}.chambre`, 'chambre du groupe');
    else if ((g.chambre === 'assemblee') !== (g.legislature !== null)) c.ajouter('C15', 'bloquant', null, `${ouG}.legislature`, 'chambre du groupe');
    if (!/\p{Ll}/u.test(g.libelle) || SIGLES.has(g.libelle.toUpperCase())) c.ajouter('C15', 'bloquant', null, `${ouG}.libelle`, 'sigle');
    if (o.organes) {
      const org = o.organes.groupes.find((x) => x.identifiant === g.identifiant);
      if (!org) c.ajouter('C15', 'bloquant', null, ouG, 'organe inconnu');
      else if (org.libelle.replaceAll('’', "'") !== g.libelle || org.chambre !== g.chambre || org.legislature !== g.legislature) {
        c.ajouter('C15', 'bloquant', null, ouG, 'libellé de l’organe');
      }
    }
  });
  const libellesCommissions = new Set<string>();
  lot.commissions.forEach((x, i) => {
    const ouC = `commissions[${i}]`;
    if (libellesCommissions.has(x.libelle)) c.ajouter('C15', 'bloquant', null, ouC, 'libellé en double');
    libellesCommissions.add(x.libelle);
    if (!commissionsEmployees.has(x.libelle)) c.ajouter('C15', 'bloquant', null, ouC, 'commission inutilisée');
    if (longueur(x.libelle) > LONGUEURS_MAX.commission) c.ajouter('C5', 'bloquant', null, `${ouC}.libelle`, 'trop long');
    if (!x.libelle.startsWith('commission ')) c.ajouter('C15', 'bloquant', null, `${ouC}.libelle`, 'commission mal écrite');
    if (!/^PO[0-9]{1,10}$/.test(x.identifiant)) c.ajouter('C15', 'bloquant', null, `${ouC}.identifiant`, 'identifiant d’organe');
  });

  // Les contrôles qui suivent demandent des textes sûrs.
  if (![...entree, ...jour, ...reserve].every((t) => textesSurs.has(t.id))) return;

  // C19 : les trois textes d'entrée.
  if (new Set(entree.map((t) => t.tension)).size !== entree.length) c.ajouter('C19', 'bloquant', null, 'entree', 'tensions d’entrée');
  if (!entree.some((t) => compteRejet(t) === 'rejete')) c.ajouter('C19', 'bloquant', null, 'entree', 'aucun rejet à l’entrée');

  // C20 : sur 28 textes du jour glissants, 10 à 18 rejets (rejets de procédure non comptés) ; note : les échanges avec
  // la réserve qui sortiraient des bornes.
  const issues = (xs: readonly TexteDuLot[]) => xs.map((t) => (compteRejet(t) === 'rejete' ? 'rejete' : 'adopte') as 'adopte' | 'rejete');
  const melange = (xs: readonly TexteDuLot[]): number[] => {
    const is = issues(xs);
    if (is.length >= REGLES.melangeFenetre) return controleMelange(is);
    const r = is.filter((x) => x === 'rejete').length;
    if (lancement) return melangePossible(r, is.length - r, REGLES.melangeFenetre) ? [] : [0];
    return is.length > 0 && (3 * r < is.length || 3 * r > 2 * is.length) ? [0] : [];
  };
  for (const debut of melange(jour)) c.ajouter('C20', 'bloquant', null, `jour:rang:${debut + 1}`, 'mélange du vote');
  if (reserve.length > 0 && jour.length > 0) {
    let hors = 0;
    for (const r of reserve) {
      for (let i = 0; i < jour.length; i++) {
        const essai = [...jour];
        essai[i] = r;
        if (melange(essai).length > 0) hors += 1;
      }
    }
    if (hors > 0) c.ajouter('C20', 'note', null, `echanges:${hors}/${reserve.length * jour.length}`, 'échanges hors bornes');
  }

  // C21 : une forme reconnaissable n'annonce jamais le vote. Deux chemins (en tête du fichier, D-162) : avec le registre
  // des entrées, chaque texte qui entre est jugé une fois (`jugerLesEntrees`) ; sans lui (ou illisible), chaque
  // fenêtre du lot écrit, pour le premier mot du titre et l'objet du vote, comme avant D-162.
  // La forme elle-même (un premier mot de titre, la phrase) ne sort jamais d'ici : le constat dit sa sorte et sa fenêtre.
  const placeDuLancement = lancementCourt(REGLES.melangeFenetre) ? REGLES.melangeFenetre - jour.length : null;
  if (o.entrees === null) c.ajouter('C21', 'note', null, 'entrees', 'registre des entrées illisible');
  if (o.entrees) {
    jugerLesEntrees(jour, o.entrees, o, c, placeDuLancement);
  } else {
    const fautesForme = new Set<string>();
    for (const x of formesHorsBornes(jour, (t) => formesDuTexte(t, null), placeDuLancement)) {
      if (fautesForme.has(x.forme)) continue;
      fautesForme.add(x.forme);
      c.ajouter('C21', 'bloquant', null, `${sorteDeForme(x.forme)}:fenetre:${x.fenetre}`, 'forme qui annonce le vote');
    }
  }

  // C22 : l'égalité entre groupes, sur les textes d'entrée et du jour (lot entier, ou fenêtres de 84 textes du jour).
  // Le groupe d'une raison se lit dans la législature du scrutin (C15). Une raison d'un texte de l'Assemblée précédente
  // compte pour le groupe équivalent de l'Assemblée du lot (D-197, point 2 : la mesure de l'égalité, D-044 point 3, passe
  // par une table de correspondance des groupes tenue par Contenu, `EQUIVALENCES_DES_GROUPES`) ; un groupe sans équivalent
  // est refusé, sur tout texte de l'Assemblée précédente, réserve comprise ; un équivalent qui n'est pas un groupe de
  // l'Assemblée du lot (la copie de l'open data si elle est passée, sinon les lignes de `groupes` de cette législature)
  // est refusé une fois (« équivalent inconnu ») et n'entre pas dans le compte, où il ferait un groupe de plus. Les
  // autres législatures restent hors du compte (la note « autre législature »).
  const inconnus = new Set<string>();
  const groupeDeLaRaison = new Map(lot.groupes.filter((g) => g.chambre === 'assemblee').map((g) => [`${g.legislature}|${g.libelle}`, g]));
  const equivalences = new Map((o.equivalencesDesGroupes ?? EQUIVALENCES_DES_GROUPES).map((e) => [e.precedente, e.actuelle]));
  const equivalentDe = (t: TexteDuLot, r: RaisonDuTexte): string | undefined => {
    const g = r.depute.groupe === null ? undefined : groupeDeLaRaison.get(`${t.scrutin.legislature}|${r.depute.groupe}`);
    return g === undefined ? undefined : equivalences.get(g.identifiant);
  };
  for (const t of tous) {
    if (!deLAssembleePrecedente(t)) continue;
    t.raisons.forEach((r, k) => {
      // Un libellé absent de la législature 16 est déjà refusé en C15 (« législature du groupe »).
      if (r.depute.groupe === null || !groupeDeLaRaison.has(`${t.scrutin.legislature}|${r.depute.groupe}`)) return;
      if (equivalentDe(t, r) === undefined) c.ajouter('C22', 'bloquant', t.id, `raisons[${k}].depute.groupe`, 'groupe sans équivalent');
    });
  }
  const fen22 = jour.length > 84 ? fenetres(jour, 84).map((f, i) => (i === 0 ? [...entree, ...f] : f)) : [[...entree, ...jour]];
  for (const [i, f] of fen22.entries()) {
    const parLeg = new Map<number, Map<string, number>>();
    let horsLeg = 0;
    const equivalents: string[] = [];
    for (const t of f) {
      if (deLAssembleePrecedente(t)) {
        for (const r of t.raisons) { const e = equivalentDe(t, r); if (e !== undefined) equivalents.push(e); }
        continue;
      }
      for (const r of t.raisons) {
        if (r.depute.groupe === null) continue;
        const g = groupeDeLaRaison.get(`${t.scrutin.legislature}|${r.depute.groupe}`);
        if (!g || g.legislature === null) continue;
        const m = parLeg.get(g.legislature) ?? new Map<string, number>();
        m.set(g.identifiant, (m.get(g.identifiant) ?? 0) + 1);
        parLeg.set(g.legislature, m);
      }
    }
    const legislatures = [...parLeg.entries()].sort((a, b) => sommeMap(b[1]) - sommeMap(a[1]));
    const principale = legislatures[0];
    for (const [, m] of legislatures.slice(1)) horsLeg += sommeMap(m);
    if (!principale) horsLeg += equivalents.length;
    if (horsLeg > 0) c.ajouter('C22', 'note', null, `fenetre:${i + 1}:raisons:${horsLeg}`, 'autre législature');
    if (!principale) continue;
    const [leg, comptes] = principale;
    const duCompte = new Map<string, number>();
    if (o.organes) {
      for (const g of o.organes.groupes) if (g.chambre === 'assemblee' && g.legislature === leg) duCompte.set(g.identifiant, 0);
    } else {
      for (const g of lot.groupes) if (g.chambre === 'assemblee' && g.legislature === leg) duCompte.set(g.identifiant, 0);
      if (i === 0) c.ajouter('C22', 'note', null, `legislature:${leg}`, 'groupes pris dans le fichier');
    }
    const connus = new Set(duCompte.keys());
    for (const [g, n] of comptes) duCompte.set(g, (duCompte.get(g) ?? 0) + n);
    for (const e of equivalents) {
      if (connus.has(e)) duCompte.set(e, (duCompte.get(e) ?? 0) + 1);
      else if (!inconnus.has(e)) {
        inconnus.add(e);
        c.ajouter('C22', 'bloquant', null, `equivalent:${e}`, 'équivalent inconnu');
      }
    }
    // Lot de lancement plus court que la fenêtre de 84 : chaque texte du jour ajouté apporte au plus une raison par
    // groupe (C14) et quatre en tout.
    if (lancementCourt(84) && groupesPossibles(duCompte, 84 - jour.length)) continue;
    for (const g of controleGroupes(duCompte)) c.ajouter('C22', 'bloquant', null, `fenetre:${i + 1}:${g}`, 'égalité des groupes');
  }

  // C23 : l'équilibre des sens, par tension, sur 56 textes du jour glissants (D-064 pour « T »).
  const fautesSens = new Set<string>();
  for (const [i, f] of fenetres(jour, 56).entries()) {
    const sens = f.map((t) => ({ tension: t.tension, sens: t.sens }));
    if (lancementCourt(56) && sensPossibles(sens, 56 - jour.length)) continue;
    for (const tension of controleSens(sens)) {
      if (fautesSens.has(tension)) continue;
      fautesSens.add(tension);
      c.ajouter('C23', 'bloquant', null, `tension:${tension}:fenetre:${i + 1}`, 'équilibre des sens');
    }
  }

  // C24 : la répartition des tensions ; jamais la même tension deux jours de suite (à confirmer).
  const n = jour.length;
  if (n > 0) {
    const min = Math.floor(n / 8) - 1;
    const max = Math.ceil(n / 8) + 1;
    for (const code of CODES_TENSION) {
      const k = jour.filter((t) => t.tension === code).length;
      if (k < min || k > max) c.ajouter('C24', 'a_confirmer', null, `tension:${code}:${k}`, 'répartition des tensions');
    }
    for (let i = 1; i < n; i++) {
      const a = jour[i - 1];
      const b = jour[i];
      if (a && b && a.tension === b.tension) {
        c.ajouter('C24', 'a_confirmer', null, `suite:${a.id}-${b.id}`, 'même tension deux jours', `${(empreintes.get(a.id) ?? '').slice(0, 4)}${(empreintes.get(b.id) ?? '').slice(0, 4)}`);
      }
    }
  }

  // C25 : six textes au plus par commission sur 28 textes du jour glissants, les textes d'entrée comptés avec la première.
  // Les résolutions sans commission (`commission` à null) forment un groupe à part, sous le même plafond.
  // D-074, point 3 (décision du porteur, 21 décembre 2026) : « un septième texte par commission sur une fenêtre de
  // 28 jours, seulement si le plafond de six bloque une des quatre grandes tensions ». Une fenêtre à sept passe si l'un
  // des sept textes de la commission porte une grande tension et que Contenu l'a désigné comme septième (une clé
  // « septième texte de la commission »). Contenu ne le désigne que si la commission ne peut pas revenir à six textes
  // dans cette fenêtre, en remplaçant l'un de ses sept textes par celui d'une autre commission ou en le déplaçant dans
  // le calendrier, sans laisser une grande tension sans son texte ; le programme ne peut pas le voir, la clé l'atteste.
  // La clé porte l'empreinte du texte désigné et celle des sept textes (`empreinteDesSept`, dans l'endroit) : si les
  // sept changent, la désignation est redemandée ; deux fenêtres qui comptent les mêmes sept partagent la leur. Une
  // fenêtre à huit ne passe jamais, ni une fenêtre à sept sans aucun texte d'une grande tension. Les résolutions sans
  // commission n'ont pas d'exception (lecture de Back-end, FORMAT.md, partie 10, à confirmer par Contenu).
  const identDe = (com: string | null) => (com === null ? 'resolutions' : (lot.commissions.find((x) => x.libelle === com)?.identifiant ?? '?'));
  const e8 = (t: TexteDuLot) => (empreintes.get(t.id) ?? '').slice(0, 8);
  const fautesCommission = new Set<string | null>();
  // commission → empreinte des sept → les sept textes, dans l'ordre de la fenêtre (entrée, puis jours par rang)
  const aSept = new Map<string, Map<string, TexteDuLot[]>>();
  for (const [i, f] of fenetres(jour, REGLES.melangeFenetre).entries()) {
    const fenetre = i === 0 ? [...entree, ...f] : f;
    const parCommission = new Map<string | null, TexteDuLot[]>();
    for (const t of fenetre) parCommission.set(t.commission, [...(parCommission.get(t.commission) ?? []), t]);
    for (const [com, ts] of parCommission) {
      if (ts.length <= 6) continue;
      if (ts.length === 7 && com !== null && ts.some((t) => GRANDES_TENSIONS.has(t.tension))) {
        const parSept = aSept.get(com) ?? new Map<string, TexteDuLot[]>();
        parSept.set(empreinteDesSept(ts), ts);
        aSept.set(com, parSept);
        continue;
      }
      if (fautesCommission.has(com)) continue;
      fautesCommission.add(com);
      c.ajouter('C25', 'bloquant', null, `${identDe(com)}:fenetre:${i + 1}`, 'plafond par commission');
    }
  }
  // Chaque groupe de sept demande son septième texte désigné, sur une grande tension. Sans désignation, chaque texte
  // possible est proposé, avec sa clé ; Contenu en confirme un seul, et les autres disparaissent (l'outil n'en refuse
  // pas un second : Contenu n'en pose qu'un).
  for (const [com, parSept] of aSept) {
    for (const [sept, ts] of parSept) {
      const ou = `${identDe(com)}:septieme:${sept}`;
      const possibles = ts.filter((t) => GRANDES_TENSIONS.has(t.tension));
      const designes = possibles.filter((t) => c.confirme('C25', t.id, ou, e8(t)));
      for (const t of designes.length > 0 ? designes : possibles) c.ajouter('C25', 'a_confirmer', t.id, ou, 'septième texte de la commission', e8(t));
    }
  }

  // C28 : chaque texte de réserve passe tous les contrôles d'un texte du jour (les contrôles d'un texte tournent sur
  // tous les textes ; C28 relève la réserve en défaut).
  const enDefaut = new Set(c.constats.filter((x) => x.texte !== null && estBloquant(x)).map((x) => x.texte));
  for (const t of reserve) if (enDefaut.has(t.id)) c.ajouter('C28', 'bloquant', t.id, null, 'réserve en défaut');

  // C29 : aucun texte d'entrée ne sert aussi le jour.
  for (const t of entree) {
    if (jour.some((j) => j.id === t.id || j.titre === t.titre
      || (j.scrutin.legislature === t.scrutin.legislature && j.scrutin.numero === t.scrutin.numero))) {
      c.ajouter('C29', 'bloquant', t.id, null, 'entrée servie aussi le jour');
    }
  }
}

function sommeMap(m: ReadonlyMap<string, number>): number {
  let s = 0;
  for (const v of m.values()) s += v;
  return s;
}

/** Les deux Assemblées dont le jeu prend les votes (C27). Une Assemblée est une législature : le numéro de l'open data,
 *  que le lot porte dans `scrutin.legislature` et que C7 recoupe avec le lien du scrutin (`…/dyn/{legislature}/…`).
 *  Dates vérifiées par Contenu sur la copie de l'open data du 26 décembre 2026 (1er janvier 2027) :
 *  - l'Assemblée actuelle, la XVIIe législature : première séance le 18 juillet 2024. D-074, point 2 (décision du
 *    porteur, 21 décembre 2026) ; lecture : D-080, point 2. Seule définition de cette date dans le code ; à revoir si
 *    l'Assemblée est dissoute ;
 *  - l'Assemblée précédente, la XVIe législature : première séance le 28 juin 2022 ; dissoute le 9 juin 2024, jour où
 *    elle cesse de siéger. D-197, point 2 (décision du porteur, 1er janvier 2027 ; modifie D-074, point 2). */
export const DEBUT_DE_L_ASSEMBLEE_ACTUELLE = '2024-07-18';
export const ASSEMBLEE_PRECEDENTE = { legislature: 16, premiereSeance: '2022-06-28', fin: '2024-06-09' } as const;
/** Le numéro de l'Assemblée actuelle, et celui des lots inventés (tests, `exemple.json`), qui suit sa règle. `scrutin.
 *  legislature` est l'un des trois (C27, « législature du scrutin ») ; la législature inventée ne part jamais en ligne
 *  (C31, `importerLot`), comme un lot d'exemple ou provisoire. */
export const LEGISLATURE_ACTUELLE = 17;
export const LEGISLATURE_INVENTEE = 99;
const LEGISLATURES_PERMISES: ReadonlySet<number> = new Set([ASSEMBLEE_PRECEDENTE.legislature, LEGISLATURE_ACTUELLE, LEGISLATURE_INVENTEE]);

/** Un groupe de l'Assemblée précédente et son équivalent dans l'Assemblée actuelle, par leurs identifiants d'organe
 *  (« PO… », ceux de la liste `groupes` et de la copie de l'open data). */
export type EquivalenceDeGroupe = { readonly precedente: string; readonly actuelle: string };

/** C22, la table d'équivalence des groupes (D-197, point 2 : la mesure de l'égalité entre groupes, D-044 point 3, passe
 *  pour les textes de l'Assemblée précédente par une table de correspondance tenue par Contenu). Une ligne par organe de
 *  groupe de la XVIe législature, non-inscrits exceptés (ils sont hors du compte) : un groupe qui a changé de nom pendant
 *  la législature a deux organes, donc deux lignes, vers le même équivalent. Remplie par Contenu le 1er janvier 2027,
 *  depuis sa table de correspondance (`groupes-correspondance.json`), tirée de sa copie des élus et des organes du
 *  26 décembre 2026 : à refaire par Contenu si cette copie change. Une ligne s'écrit :
 *    { precedente: 'PO…', actuelle: 'PO…' }, // libellé de 2022-2024 → libellé actuel
 *  Un organe de 2022-2024 absent de la table : « groupe sans équivalent » ; un équivalent qui n'est pas un groupe de
 *  l'Assemblée du lot : « équivalent inconnu » (C22). Un test vérifie la forme des identifiants, qu'aucun organe n'a deux
 *  équivalents et qu'aucun équivalent n'est un organe de 2022-2024. Changer la table demande une mise en ligne du code. */
export const EQUIVALENCES_DES_GROUPES: readonly EquivalenceDeGroupe[] = [
  { precedente: 'PO800538', actuelle: 'PO845407' }, // Renaissance (2022-06-28 au 2024-06-09) → Ensemble pour la République
  { precedente: 'PO800520', actuelle: 'PO845401' }, // Rassemblement National (2022-06-28 au 2024-06-09) → Rassemblement National
  { precedente: 'PO800490', actuelle: 'PO845413' }, // La France insoumise - Nouvelle Union Populaire écologique et sociale (2022-06-28 au 2024-06-09) → La France insoumise - Nouveau Front Populaire
  { precedente: 'PO800508', actuelle: 'PO845425' }, // Les Républicains (2022-06-28 au 2024-06-09) → Droite Républicaine
  { precedente: 'PO800484', actuelle: 'PO845454' }, // Démocrate (MoDem et Indépendants) (2022-06-28 au 2024-06-09) → Les Démocrates
  { precedente: 'PO800496', actuelle: 'PO845419' }, // Socialistes et apparentés (membre de l'intergroupe NUPES) (2022-06-28 au 2023-10-18) → Socialistes et apparentés
  { precedente: 'PO800514', actuelle: 'PO845470' }, // Horizons et apparentés (2022-06-28 au 2024-06-09) → Horizons & Indépendants
  { precedente: 'PO830170', actuelle: 'PO845419' }, // Socialistes et apparentés (2023-10-19 au 2024-06-09) → Socialistes et apparentés
  { precedente: 'PO800502', actuelle: 'PO845514' }, // Gauche démocrate et républicaine - NUPES (2022-06-28 au 2024-06-09) → Gauche Démocrate et Républicaine
  { precedente: 'PO800532', actuelle: 'PO845485' }, // Libertés, Indépendants, Outre-mer et Territoires (2022-06-28 au 2024-06-09) → Libertés, Indépendants, Outre-mer et Territoires
  { precedente: 'PO800526', actuelle: 'PO845439' }, // Écologiste - NUPES (2022-06-28 au 2024-06-09) → Écologiste et Social
];

/** Un vote de l'Assemblée précédente, marqué comme tel dans le lot : `scrutin.legislature` vaut 16 (D-197, point 2).
 *  C'est la seule marque : la date seule ne fait jamais d'un texte un texte de l'Assemblée précédente ; C27 recoupe la
 *  marque avec la date, et refuse un désaccord. Tout autre numéro (17, ou 99 dans les lots inventés) suit la règle de
 *  l'Assemblée actuelle. */
export function deLAssembleePrecedente(t: Pick<TexteDuLot, 'scrutin'>): boolean {
  return t.scrutin.legislature === ASSEMBLEE_PRECEDENTE.legislature;
}

/** C26 : le délai, en jours, entre un vote et le jour où son texte est servi. D-197, point 1 (décision du porteur,
 *  1er janvier 2027 : « une à deux semaines après le vote ») ; D-196, point 8 ; Juridique
 *  (`docs/etape-6/rapports/sources-apres-jour-31-juridique.md`, partie 1, condition 1). 14 jours. 7 seulement si Contenu
 *  mesure, sur les votes de décembre, que les mises au point et le compte rendu définitif paraissent en moins de
 *  7 jours, avec un second contrôle la veille du service ; jamais moins de 7.
 *  **Pour passer à 7 : changer ce seul nombre.** Les tests le lisent ici ; l'un d'eux refuse toute autre valeur que 7
 *  ou 14, et vérifie qu'E11 tient (le texte du jour de jeu d s'ouvre la veille, d − 1 : 7 jours ou 14 laissent
 *  toujours le vote avant). FORMAT.md (partie 7, C26) dit la valeur : à changer avec lui. Un sens seulement sans autre
 *  travail : de 14 à 7. Revenir ensuite de 7 à 14 refuserait tout import suivant si un texte déjà servi avait été voté
 *  7 à 13 jours avant son service (un texte ouvert ne change pas, C30) : il faudrait d'abord en exempter les textes
 *  ouverts. */
export const DELAI_DU_VOTE_AU_SERVICE = 14;

/** C27, D-074, point 2 : un vote de plus de 18 mois avant son service est relevé, et les textes de l'Assemblée actuelle en
 *  comptent au plus un cinquième ; un vote de plus de 30 mois (« environ deux ans et demi ») est relevé à part, à
 *  confirmer. */
const MOIS_DU_RELEVE = 18;
const MOIS_AU_PLUS = 30;
/** C27, la cible de Game design pour l'Assemblée précédente (D-196, point 10 ; D-197, point 2) : au plus un texte sur
 *  trois, sur quatre semaines de textes du jour, soit 9 sur 28. Une cible souple, « dépassable plutôt que de laisser un
 *  soir vide » : une note, jamais un blocage ; chaque dépassement est dit au porteur en une ligne. Le seuil reste 9, même
 *  sur un lot plus court que 28 textes du jour : un lot de 2 textes dont 1 marqué ne sonne pas. */
const CIBLE_DE_L_ASSEMBLEE_PRECEDENTE = { fenetre: 28, unSur: 3 } as const;

/** Le jour de jeu du texte du jour de rang k : P + k (FORMAT.md, partie 3). Seule définition : le calendrier de l'import
 *  (textes.ts, qui la reprend), C26 et C27 s'en servent. */
export function jourDeJeuDuRang(premierJour: string, rang: number): string {
  return ajouterJours(premierJour, rang);
}

/** Le jour où un texte est servi, base de C26 et de C27 : son jour de jeu pour un texte du jour (il s'ouvre la veille à
 *  18h) ; le premier jour pour un texte d'entrée ou de réserve, qui n'a pas de jour dans le calendrier (lecture de
 *  Back-end, en tête du fichier). */
export function jourDuService(t: Pick<TexteDuLot, 'role' | 'rang'>, premierJour: string): string {
  return t.role === 'jour' ? jourDeJeuDuRang(premierJour, t.rang) : premierJour;
}

/** C26 et C27 (FORMAT.md, partie 7).
 *  - C26, D-197, point 1 (décision du porteur, 1er janvier 2027) : chaque vote précède d'au moins
 *    `DELAI_DU_VOTE_AU_SERVICE` jours le jour où son texte est servi (`jourDuService`), et non plus le premier jour.
 *    E11 tient : le texte du jour de jeu d s'ouvre à 18h le jour d − 1, après son vote. Sans premier jour, rien n'a de
 *    jour dans le calendrier : le jour de l'import sert de jour du service à tous les textes, le plus tôt où un texte
 *    d'entrée peut être servi (lecture de Back-end). Le jour de l'import connu (l'import du serveur le passe toujours,
 *    avec le premier jour), un vote de ce jour ou d'après est refusé, avec son propre motif (« vote après l'import ») :
 *    une date fausse, « 2027-02-01 » pour « 2027-01-02 », passerait sinon le délai d'un texte servi tard. Sans l'un ni
 *    l'autre, C26 ne tourne pas.
 *  - C27, D-074, point 2 (décision du porteur, 21 décembre 2026 ; modifie D-064) : « des textes de l'Assemblée actuelle
 *    jusqu'à environ deux ans et demi avant leur service, avec au plus un cinquième du lot voté il y a plus de 18 mois » ;
 *    modifié par D-197, point 2 (1er janvier 2027) : aussi des votes de l'Assemblée précédente (2022-2024).
 *    1. bloquant, avec ou sans premier jour : un numéro de législature autre que 16, 17 et 99 (« législature du
 *       scrutin ») ; un vote antérieur à la première séance de l'Assemblée précédente ; un
 *       texte marqué de l'Assemblée précédente (`deLAssembleePrecedente`) voté après sa dissolution (« législature du
 *       scrutin ») ; un texte non marqué voté avant la première séance de l'Assemblée actuelle ;
 *    2. à confirmer, avec ou sans premier jour : chaque texte de l'Assemblée précédente, un par un, avec son propre
 *       endroit (`vote.date:assemblee-precedente`). Contenu y atteste les conditions de D-196, point 10, et de Juridique
 *       (partie 2) : sort final vérifié (caducité, commission mixte paritaire, Conseil constitutionnel, abrogation), groupe
 *       sous son nom à la date du vote, etc. (FORMAT.md, partie 7). Ce relevé remplace ceux de 18 et de 30 mois ;
 *    3. à confirmer : un vote de l'Assemblée actuelle de plus de 30 mois avant le jour où le texte est servi. Arbitrage de
 *       l'équipe du 22 décembre 2026 (D-080, point 1, à ratifier) : D-074 dit « environ », et la recommandation qu'il
 *       suit (docs/etape-6/couvrir-les-textes.md, C2) dit « parfois un peu plus ». Sa clé a son propre endroit
 *       (`vote.date:30-mois`) : la confirmation d'un vote de plus de 18 mois ne la couvre pas, et un texte qui passe les
 *       30 mois est redemandé ;
 *    4. bloquant : plus d'un cinquième des textes de l'Assemblée actuelle (⌊n/5⌋ au plus, n comptant tous ses textes,
 *       entrée et réserve comprises) votés plus de 18 mois avant leur service, ceux de plus de 30 mois compris. Chacun de
 *       ces textes reste aussi relevé seul, à confirmer par Contenu, comme avant D-074 (une seule fois : au-delà de
 *       30 mois, le relevé de 30 mois remplace celui de 18). Les textes de l'Assemblée précédente ne comptent ni dans ces
 *       votes ni dans n (lecture de Back-end, qui précise D-080 point 4 ; elle ne change rien à un lot sans eux) ;
 *    5. note : plus d'un texte sur trois de l'Assemblée précédente dans quatre semaines de textes du jour
 *       (`CIBLE_DE_L_ASSEMBLEE_PRECEDENTE`), une note par suite de fenêtres en dépassement.
 *    La base des âges est le jour du service (`jourDuService`), et non le premier jour : D-074 le dit pour les deux ans
 *    et demi (« avant leur service ») ; pour le cinquième, c'est la lecture de l'équipe (D-080, point 3). Le texte du
 *    40e jour a 40 jours de plus qu'au premier jour. Elle ne dépend que du premier jour et du rang, jamais du jour de
 *    l'import : un même lot, avec le même premier jour, reçoit le même verdict quel que soit le jour où on l'importe. */
function controlerLesDatesDImport(lot: FichierTextes, empreintes: ReadonlyMap<string, string>, o: OptionsControle, c: Collecteur): void {
  const e8 = (t: TexteDuLot) => (empreintes.get(t.id) ?? '').slice(0, 8);
  const precedente = ASSEMBLEE_PRECEDENTE;
  // C27, points 1 et 2 : les bornes des deux Assemblées et la marque, avec ou sans premier jour.
  for (const t of lot.textes) {
    if (!LEGISLATURES_PERMISES.has(t.scrutin.legislature)) {
      c.ajouter('C27', 'bloquant', t.id, 'scrutin.legislature', 'législature du scrutin');
      continue;
    }
    if (!dateValide(t.vote.date)) continue;
    const d = t.vote.date;
    if (d < precedente.premiereSeance) c.ajouter('C27', 'bloquant', t.id, 'vote.date', 'vote avant l’Assemblée précédente');
    else if (deLAssembleePrecedente(t)) {
      if (d > precedente.fin) c.ajouter('C27', 'bloquant', t.id, 'scrutin.legislature', 'législature du scrutin');
      else c.ajouter('C27', 'a_confirmer', t.id, 'vote.date:assemblee-precedente', 'vote de l’Assemblée précédente', e8(t));
    } else if (d < DEBUT_DE_L_ASSEMBLEE_ACTUELLE) c.ajouter('C27', 'bloquant', t.id, 'vote.date', 'vote avant l’Assemblée actuelle');
  }
  // C27, point 5 : la cible d'un texte sur trois, sur les textes du jour dans l'ordre du calendrier.
  noterLaCibleDeLAssembleePrecedente(lot.textes.filter((t) => t.role === 'jour').sort((a, b) => a.rang - b.rang), c);

  // C26 : le délai entre le vote et le service.
  const premierJour = o.premierJour && dateValide(o.premierJour) ? o.premierJour : null;
  const jourImport = o.jourImport && dateValide(o.jourImport) ? o.jourImport : null;
  if (premierJour === null && jourImport === null) return;
  for (const t of lot.textes) {
    if (!dateValide(t.vote.date)) continue;
    // Un vote qui n'a pas encore eu lieu : refusé avec son propre motif, même servi assez tard pour le délai.
    if (jourImport !== null && t.vote.date >= jourImport) { c.ajouter('C26', 'bloquant', t.id, 'vote.date', 'vote après l’import'); continue; }
    const service = premierJour !== null ? jourDuService(t, premierJour) : jourImport as string;
    if (t.vote.date > ajouterJours(service, -DELAI_DU_VOTE_AU_SERVICE)) c.ajouter('C26', 'bloquant', t.id, 'vote.date', 'vote trop proche du service');
  }

  // C27, points 3 et 4 : l'âge des votes de l'Assemblée actuelle, depuis le jour du service.
  if (premierJour === null) return;
  const actuels = lot.textes.filter((t) => !deLAssembleePrecedente(t));
  let anciens = 0;
  for (const t of actuels) {
    if (!dateValide(t.vote.date)) continue;
    const service = jourDuService(t, premierJour);
    const ancien = t.vote.date < moisAvant(service, MOIS_DU_RELEVE);
    if (ancien) anciens += 1;
    if (t.vote.date < moisAvant(service, MOIS_AU_PLUS)) c.ajouter('C27', 'a_confirmer', t.id, 'vote.date:30-mois', 'vote de plus de 30 mois', e8(t));
    else if (ancien) c.ajouter('C27', 'a_confirmer', t.id, 'vote.date', 'vote de plus de 18 mois', e8(t));
  }
  const plafond = Math.floor(actuels.length / 5);
  if (anciens > plafond) {
    c.ajouter('C27', 'bloquant', null, `plus-de-18-mois:${anciens}:plafond:${plafond}`, 'trop de votes de plus de 18 mois');
  }
}

/** C27, point 5 : les fenêtres glissantes de 28 textes du jour (le lot entier s'il est plus court), et, dans chacune, au
 *  plus 9 textes de l'Assemblée précédente (⌊28/3⌋, même dans une fenêtre plus courte). Une note par suite de fenêtres voisines en dépassement :
 *  le rang où commence la première, le plus grand nombre de ces textes dans une fenêtre de la suite, et la taille des
 *  fenêtres (`precedente:rang:12:textes:11:sur:28`). Des nombres, jamais un texte. */
function noterLaCibleDeLAssembleePrecedente(jour: readonly TexteDuLot[], c: Collecteur): void {
  const { fenetre, unSur } = CIBLE_DE_L_ASSEMBLEE_PRECEDENTE;
  const taille = Math.min(fenetre, jour.length);
  const auPlus = Math.floor(fenetre / unSur);
  let suite: { rang: number; max: number } | null = null;
  const noter = (s: { rang: number; max: number }) =>
    c.ajouter('C27', 'note', null, `precedente:rang:${s.rang}:textes:${s.max}:sur:${taille}`, 'plus d’un texte sur trois de l’Assemblée précédente');
  for (const f of fenetres(jour, fenetre)) {
    const n = f.filter(deLAssembleePrecedente).length;
    if (n > auPlus) suite = suite === null ? { rang: (f[0] as TexteDuLot).rang, max: n } : { rang: suite.rang, max: Math.max(suite.max, n) };
    else if (suite !== null) { noter(suite); suite = null; }
  }
  if (suite !== null) noter(suite);
}

/** La date `mois` mois avant `date` (le dernier jour du mois s'il n'existe pas). */
export function moisAvant(date: string, mois: number): string {
  const [a, m, j] = date.split('-').map(Number) as [number, number, number];
  const total = a * 12 + (m - 1) - mois;
  const annee = Math.floor(total / 12);
  const moisNouveau = total - annee * 12 + 1;
  const dernier = new Date(Date.UTC(annee, moisNouveau, 0)).getUTCDate();
  return `${String(annee).padStart(4, '0')}-${String(moisNouveau).padStart(2, '0')}-${String(Math.min(j, dernier)).padStart(2, '0')}`;
}

// --- Le point d'entrée ----------------------------------------------------------------------------------------------------

/** Lit et contrôle un fichier des textes, octets compris (UTF-8 sans marque d'ordre). Ne lève jamais : un fichier
 *  illisible rend un verdict en échec. */
export function controlerFichierTextes(octets: Uint8Array, o: OptionsControle = {}): Verdict {
  const c = new Collecteur(o.confirmations ?? new Set());
  const echec = (motif: Motif): Verdict => {
    c.ajouter('C1', 'bloquant', null, null, motif);
    return { ok: false, constats: c.constats, lot: null, empreintes: new Map() };
  };
  if (octets.length >= 3 && octets[0] === 0xef && octets[1] === 0xbb && octets[2] === 0xbf) return echec('marque d’ordre des octets');
  let texte: string;
  try {
    texte = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(octets);
  } catch {
    return echec('pas en UTF-8');
  }
  let brut: unknown;
  try {
    brut = JSON.parse(texte);
  } catch {
    return echec('fichier illisible');
  }
  return controler(brut, o, c);
}

/** Contrôle un fichier déjà lu (une valeur JSON). */
export function controlerLot(brut: unknown, o: OptionsControle = {}): Verdict {
  return controler(brut, o, new Collecteur(o.confirmations ?? new Set()));
}

function controler(brut: unknown, o: OptionsControle, c: Collecteur): Verdict {
  // C1 : la structure, sans rien supposer.
  const problemes: Probleme[] = [];
  verifierSpec(brut, FICHIER, '', problemes);
  // `commission` à null : une résolution seulement (`vote.objet` = `resolution`). Un autre texte sans commission, ou
  // dont l'objet du vote est illisible, est refusé.
  if (estObjet(brut) && Array.isArray(brut.textes)) {
    brut.textes.forEach((t: unknown, i) => {
      if (estObjet(t) && t.commission === null && !(estObjet(t.vote) && t.vote.objet === 'resolution')) {
        problemes.push({ ou: `textes[${i}].commission`, motif: 'commission absente' });
      }
    });
  }
  const parTexte = (ou: string): string | null => {
    const m = /^textes\[(\d+)\]/.exec(ou);
    if (!m || !estObjet(brut) || !Array.isArray(brut.textes)) return null;
    const t: unknown = brut.textes[Number(m[1])];
    return estObjet(t) && typeof t.id === 'string' && /^T[0-9]{2}$/.test(t.id) ? t.id : null;
  };
  const relatif = (ou: string): string => ou.replace(/^textes\[\d+\]\.?/, '') || ou;
  for (const p of problemes) c.ajouter('C1', 'bloquant', parTexte(p.ou), relatif(p.ou), p.motif);
  if (estObjet(brut) && brut.format !== 'elenchos-textes/1') c.ajouter('C1', 'bloquant', null, 'format', 'format inconnu');
  if (estObjet(brut) && estObjet(brut.lot) && brut.lot.etat !== 'provisoire' && brut.lot.etat !== 'final') {
    c.ajouter('C1', 'bloquant', null, 'lot.etat', 'type inattendu');
  }

  // C2 : toutes les chaînes du fichier.
  const toutes: [string, string][] = [];
  chaines(brut, '', toutes);
  for (const [ou, s] of toutes) for (const motif of problemesDeChaine(s)) c.ajouter('C2', 'bloquant', parTexte(ou), relatif(ou), motif);

  const sansStructure = (): Verdict => ({ ok: false, constats: c.constats, lot: null, empreintes: new Map() });
  if (!estObjet(brut) || problemes.some((p) => !/^textes\[\d+\]/.test(p.ou))
    || c.constats.some((x) => x.controle === 'C1' && x.ou !== null && /^(format|lot)/.test(x.ou) && x.texte === null)) {
    return sansStructure();
  }
  const lot = brut as unknown as FichierTextes;
  const empreintes = new Map<string, string>();
  const surs = new Set<string>();
  const vusIds = new Set<string>();
  lot.textes.forEach((t, i) => {
    if (problemes.some((p) => p.ou.startsWith(`textes[${i}]`))) return;
    const emp = empreinteDuTexte(t);
    if (vusIds.has(t.id)) c.ajouter('C3', 'bloquant', t.id, 'id', 'identifiant en double');
    vusIds.add(t.id);
    empreintes.set(t.id, emp);
    const avant = c.constats.length;
    controlerUnTexte(t, lot, emp, c);
    if (!c.constats.slice(avant).some((x) => ['C3', 'C12', 'C13'].includes(x.controle) && x.sorte === 'bloquant')) surs.add(t.id);
  });

  // C3 : les rangs contigus dans chaque rôle.
  const structureSure = problemes.length === 0;
  if (structureSure) {
    for (const role of ROLES) {
      const rangs = lot.textes.filter((t) => t.role === role).map((t) => t.rang).sort((a, b) => a - b);
      if (rangs.some((r, i) => r !== i + 1)) c.ajouter('C3', 'bloquant', null, role, 'rang non contigu');
    }
  }

  // Les contrôles du lot et de l'import, sauf pour un exemple ; jamais sur un fichier dont un texte est mal formé.
  if (lot.lot.exemple !== true && structureSure) {
    controlerLeLot(lot, empreintes, o, c, surs);
    controlerLesDatesDImport(lot, empreintes, o, c);
  }
  for (const cle of o.confirmations ?? []) {
    if (c.cles.has(cle)) continue;
    const ctrl = cle.split(':')[0];
    c.ajouter((CONTROLES as readonly string[]).includes(ctrl ?? '') ? (ctrl as Controle) : 'C1', 'note', null, null, 'confirmation sans objet');
  }
  return { ok: !c.constats.some(estBloquant), constats: c.constats, lot, empreintes };
}

// --- Les fichiers d'à côté : confirmations et copie de l'open data ------------------------------------------------------------

/** Le fichier des confirmations de Contenu : `{ "format": "elenchos-confirmations/1", "confirmations": ["C17:T12:…"] }`.
 *  Illisible : null (aucune confirmation, et le constat le dit). */
export function lireConfirmations(octets: Uint8Array | null): ReadonlySet<string> | null {
  if (octets === null) return new Set();
  try {
    const v: unknown = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(octets));
    if (!estObjet(v) || v.format !== 'elenchos-confirmations/1' || !Array.isArray(v.confirmations) || Object.keys(v).length !== 2) return null;
    const cles = v.confirmations;
    if (!cles.every((k): k is string => typeof k === 'string' && /^C[0-9]{1,2}:[A-Za-z0-9]+:[0-9a-f-]{1,8}:[^\s]{1,120}$/.test(k))) return null;
    return new Set(cles);
  } catch {
    return null;
  }
}

/** La copie locale réduite de l'open data (`Organes`). Illisible : null. */
export function lireOrganes(octets: Uint8Array): Organes | null {
  try {
    const v: unknown = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(octets));
    if (!estObjet(v) || v.format !== 'elenchos-organes/1' || !Array.isArray(v.groupes)) return null;
    const ok = v.groupes.every((g) => estObjet(g) && typeof g.identifiant === 'string' && typeof g.libelle === 'string'
      && (g.chambre === 'assemblee' || g.chambre === 'senat') && (g.legislature === null || Number.isSafeInteger(g.legislature)));
    return ok ? { groupes: v.groupes as unknown as Organes['groupes'] } : null;
  } catch {
    return null;
  }
}

// --- Le registre des entrées (C21, D-162) -------------------------------------------------------------------------------

export const FORMAT_ENTREES = 'elenchos-entrees/1';

/** Le registre des entrées (`entrees.json`, à côté du lot ; FORMAT.md, partie 7) :
 *  `{ "format": "elenchos-entrees/1", "phraseFixe": "…" | null, "premierJour": "2027-02-15",
 *     "entrees": [{ "id": "T12", "rang": 9, "rangEntree": 9, "cle": "0123abcd" }] }`,
 *  une ligne par texte du jour entré, dans l'ordre des rangs, et `"saute": true` en plus pour un texte sauté.
 *  `phraseFixe` : la chaîne exacte de la phrase fixe, avec laquelle les clés sont calculées, ou `null` si le serveur ne
 *  la compte pas. `premierJour` : le premier jour du lot, donné à l'inscription (`--premier-jour`). Illisible (rend
 *  null) : pas du JSON en UTF-8, un autre format, une clé manquante ou en trop, une phrase vide, un premier jour qui n'est
 *  pas une date valide « AAAA-MM-JJ », un identifiant mal formé, un rang qui n'est pas un entier positif, une clé de
 *  formes qui n'a pas huit chiffres hexadécimaux, `saute` autre que `true`, ou deux lignes du même identifiant ou du même
 *  rang (un doublon). */
export function lireEntrees(octets: Uint8Array): RegistreDesEntrees | null {
  try {
    const v: unknown = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(octets));
    if (!estObjet(v) || Object.keys(v).sort().join(',') !== 'entrees,format,phraseFixe,premierJour' || v.format !== FORMAT_ENTREES
      || !Array.isArray(v.entrees) || typeof v.premierJour !== 'string' || !dateValide(v.premierJour)) return null;
    const phrase = v.phraseFixe;
    if (phrase !== null && (typeof phrase !== 'string' || phrase.normalize('NFC') === '')) return null;
    const entrees = new Map<string, EntreeDuRegistre>();
    const rangs = new Set<number>();
    for (const e of v.entrees) {
      if (!estObjet(e)) return null;
      const cles = Object.keys(e).sort().join(',');
      if (cles !== 'cle,id,rang,rangEntree' && cles !== 'cle,id,rang,rangEntree,saute') return null;
      const { id, rang, rangEntree, cle } = e;
      const rangValide = (x: unknown): x is number => typeof x === 'number' && Number.isSafeInteger(x) && x >= 1;
      if (typeof id !== 'string' || !/^T[0-9]{2}$/.test(id) || !rangValide(rang) || !rangValide(rangEntree)
        || typeof cle !== 'string' || !/^[0-9a-f]{8}$/.test(cle) || ('saute' in e && e.saute !== true)) return null;
      if (entrees.has(id) || rangs.has(rang)) return null;
      entrees.set(id, { id, rang, rangEntree, cle, saute: e.saute === true });
      rangs.add(rang);
    }
    return { phraseFixe: phrase === null ? null : phrase.normalize('NFC'), premierJour: v.premierJour, entrees };
  } catch {
    return null;
  }
}

/** Le fichier du registre (JSON, deux espaces, une fin de ligne), ses lignes dans l'ordre des rangs. */
export function ecrireEntrees(r: RegistreDesEntrees): string {
  const lignes = [...r.entrees.values()].sort((a, b) => a.rang - b.rang)
    .map((e) => ({ id: e.id, rang: e.rang, rangEntree: e.rangEntree, cle: e.cle, ...(e.saute ? { saute: true } : {}) }));
  return JSON.stringify({ format: FORMAT_ENTREES, phraseFixe: r.phraseFixe, premierJour: r.premierJour, entrees: lignes }, null, 2) + '\n';
}

/** Le registre d'un lot accepté : une ligne par texte du jour, à son rang, avec sa clé de formes. Une ligne `saute` du
 *  registre donné, au même rang, le reste. Le rang d'entrée (D-166 point 1) : celui de la ligne d'avant si le texte n'a
 *  pas été jugé à l'entrée (même rang, même clé, ou texte servi, `ouvert`) ; sinon son rang, celui de son jugement. Au
 *  socle (pas de registre d'avant), chaque texte repart de son rang, ceux du décalage du 23 décembre compris. Un lot
 *  `provisoire` n'est pas inscrit : une fiche en attente n'y entre qu'une fois acceptée (D-164 point 2 ; D-166 point 4).
 *  `reglage` : la phrase fixe et le premier jour, gardés au registre. Rend null si le verdict n'est pas bon ou si le lot
 *  est un exemple : rien ne s'inscrit alors (outils/controle-textes.ts, `--inscrire-entrees`). */
export function registreDuLot(v: Verdict, reglage: { readonly phraseFixe: string | null; readonly premierJour: string },
  precedent: RegistreDesEntrees | null, ouvert: (rang: number) => boolean = () => false): RegistreDesEntrees | null {
  const { phraseFixe, premierJour } = reglage;
  if (!v.ok || v.lot === null || v.lot.lot.exemple || v.lot.lot.etat !== 'final') return null;
  const entrees = new Map<string, EntreeDuRegistre>();
  for (const t of v.lot.textes.filter((x) => x.role === 'jour').sort((a, b) => a.rang - b.rang)) {
    const avant = precedent?.entrees.get(t.id);
    const cle = cleDeFormes(t, phraseFixe);
    const garde = avant !== undefined && avant.rang === t.rang && (avant.cle === cle || ouvert(t.rang));
    entrees.set(t.id, {
      id: t.id, rang: t.rang, rangEntree: garde ? avant.rangEntree : t.rang, cle, saute: avant !== undefined && avant.saute && avant.rang === t.rang,
    });
  }
  return { phraseFixe, premierJour, entrees };
}

/** Ce que Contenu déclare, appliqué au registre avant le contrôle (outils/controle-textes.ts) ; chaque déclaration se lit
 *  dans la sortie de l'outil et dans le diff du registre, que la revue contrôle. `ouvert` dit, quand on le sait, si le
 *  jour d'un rang est ouvert : un texte servi ne se déplace pas, et rien ne se déplace vers un jour ouvert.
 *  - un retrait (D-164 point 3 ; D-159 point 2) : la ligne d'un texte qui n'est plus un texte du jour (passé en réserve, ou
 *    sorti du lot) est retirée. Refusé si le texte est encore un texte du jour, ou n'a pas de ligne. Le retrait n'est
 *    jugé par aucune forme : il ne fait rejuger aucun texte ; le texte qui le remplace entre. Le rang retiré reste
 *    placé pour la passe (`rangsRetires` ; seconde revue, D1) ;
 *  - un déplacement dispensé de jugement (D-164 point 2 ; D-166 point 1). Pour chaque texte déclaré : une ligne, un texte
 *    du jour, pas sauté, ni servi ni déplacé vers un jour ouvert, la même clé de formes (un déplacement ne change aucune
 *    forme), et un rang différent de celui de sa ligne (sinon, il n'a pas bougé : refusé). Puis :
 *    - l'échange (D-159 point 3) : deux textes déclarés qui prennent chacun le rang de la ligne de l'autre, voisins
 *      compris (D-166 point 1, troisième tiret) ; passe si aucun compte de forme ne bouge, dans aucune fenêtre de 28 rangs,
 *      finie ou non (D-170 point 3 ; les autres comptes, D-028, tensions et commissions, restent à l'outil de Contenu).
 *      Chaque texte prend le rang d'entrée de l'autre (Game design, précision 1) ;
 *    - le décalage d'un rang (D-097 point 3 ; D-166 point 1) : le texte est à un rang au plus de son rang d'entrée (le
 *      retour au rang d'entrée en est un). Seule compte la distance au rang d'entrée, pas celle à la ligne : un texte
 *      décalé d'un côté peut passer de l'autre côté de son rang d'entrée en une seule déclaration (D-166 point 1, précisé
 *      le 26 décembre ; Game design). Avec `apresRetrait`, un second décalage dans le même sens est aussi un décalage
 *      s'il comble la case d'un retrait déclaré en même temps (D-164 point 3 ; Game design, précision 2) : un rang de
 *      plus que sa ligne, dans le sens de son premier décalage, vers le rang de la ligne retirée, sans le dépasser, et
 *      chaque rang entre son nouveau rang et la case, la case comprise, tenu par un décalage déclaré dans le même sens
 *      (seconde revue, D4). Tout autre déplacement est refusé, et revient à Game design. Les décalages déclarés ensemble
 *      passent la condition de D-166 point 1 (`conditionDuDecalage`). La ligne prend le nouveau rang ; le rang d'entrée ne change
 *      pas ;
 *  - un texte sauté (D-075 ; un texte placé à un rang dont le jour s'est ouvert vide, ou dont le soir, vide, a pu
 *    s'annoncer : le gel, D-198 point 7) : sa ligne est marquée `saute`, à son rang. Le contrôle vérifie que son jour est
 *    ouvert, ou au plus deux jours de jeu après celui du gel (`OptionsControle.jourDuGel`) ; l'import, que le calendrier de
 *    la base le dit sauté.
 *  Rend le registre changé, et une ligne par déclaration refusée (l'identifiant et la raison, jamais une valeur). */
export function declarer(registre: RegistreDesEntrees, lot: FichierTextes,
  d: {
    readonly deplacements?: readonly string[]; readonly sautes?: readonly string[]; readonly retraits?: readonly string[];
    readonly apresRetrait?: readonly string[];
  },
  ouvert: (rang: number) => boolean = () => false): { registre: RegistreDesEntrees; refus: string[]; stricte: string[] } {
  const refus: string[] = [];
  const entrees = new Map(registre.entrees);
  const duJour = new Map(lot.textes.filter((t) => t.role === 'jour').map((t) => [t.id, t]));
  const casesLibres: number[] = [];
  for (const id of d.retraits ?? []) {
    const e = entrees.get(id);
    if (duJour.has(id)) refus.push(`${id} : retrait déclaré d'un texte qui est encore un texte du jour`);
    else if (e === undefined) refus.push(`${id} : retrait déclaré d'un texte sans ligne au registre`);
    else { entrees.delete(id); casesLibres.push(e.rang); }
  }
  const apresRetrait = new Set(d.apresRetrait ?? []);
  const declares = new Map<string, { t: TexteDuLot; e: EntreeDuRegistre }>();
  for (const id of new Set([...(d.deplacements ?? []), ...apresRetrait])) {
    const t = duJour.get(id);
    const e = entrees.get(id);
    if (!t) refus.push(`${id} : déplacement déclaré d'un texte qui n'est pas un texte du jour`);
    else if (!e) refus.push(`${id} : déplacement déclaré d'un texte sans ligne au registre`);
    else if (e.saute) refus.push(`${id} : déplacement déclaré d'un texte sauté`);
    else if (ouvert(e.rang) || ouvert(t.rang)) refus.push(`${id} : déplacement déclaré d'un texte servi, ou vers un jour ouvert`);
    else if (e.cle !== cleDeFormes(t, registre.phraseFixe)) refus.push(`${id} : déplacement déclaré, mais une forme ou l'issue a changé`);
    else if (e.rang === t.rang) refus.push(`${id} : déplacement déclaré d'un texte qui n'a pas bougé depuis sa ligne`);
    else declares.set(id, { t, e });
  }
  const exclus = new Set([...registre.entrees.values()].filter((e) => e.saute).map((e) => e.id));
  for (const id of d.sautes ?? []) exclus.add(id);
  // L'échange d'abord : deux voisins qui échangent leurs rangs sont un échange, pas deux décalages.
  const echanges = new Set<string>();
  for (const [id, { t, e }] of declares) {
    if (echanges.has(id)) continue;
    const autre = [...declares.values()].find((x) => x.t.id !== id && !echanges.has(x.t.id) && x.e.rang === t.rang && x.t.rang === e.rang);
    if (!autre) continue;
    echanges.add(id).add(autre.t.id);
    if (!memesComptesDesFormes(lot, registre.phraseFixe, exclus, t, autre.t)) {
      for (const x of [id, autre.t.id]) refus.push(`${x} : échange déclaré qui fait bouger un compte de forme`);
      continue;
    }
    entrees.set(id, { ...e, rang: t.rang, rangEntree: autre.e.rangEntree });
    entrees.set(autre.t.id, { ...autre.e, rang: autre.t.rang, rangEntree: e.rangEntree });
  }
  // Un rang tenu par un texte déclaré, décalé d'un rang depuis sa ligne, dans le sens `pas` (hors échange).
  const tenuParUnDecalage = (rang: number, pas: number): boolean => [...declares.values()]
    .some((y) => y.t.rang === rang && !echanges.has(y.t.id) && y.t.rang - y.e.rang === pas);
  const decalages: { t: TexteDuLot; e: EntreeDuRegistre }[] = [];
  for (const [id, x] of declares) {
    if (echanges.has(id)) continue;
    const { t, e } = x;
    const depuisLEntree = t.rang - e.rangEntree;
    const pas = t.rang - e.rang;
    // Le second décalage qui comble la case d'un retrait (seconde revue, D4) : la case est à son nouveau rang, ou devant
    // lui, et chaque rang entre les deux, la case comprise, est tenu par un décalage déclaré dans le même sens.
    const comble = apresRetrait.has(id) && Math.abs(depuisLEntree) === 2 && Math.abs(pas) === 1 && Math.sign(depuisLEntree) === pas
      && casesLibres.some((c) => {
        if (c !== t.rang && Math.sign(c - t.rang) !== pas) return false;
        for (let r = t.rang; r !== c;) {
          r += pas;
          if (!tenuParUnDecalage(r, pas)) return false;
        }
        return true;
      });
    // Un décalage : un rang au plus depuis son rang d'entrée ; la distance à la ligne ne compte pas (D-166 point 1,
    // précisé le 26 décembre).
    if (Math.abs(depuisLEntree) <= 1 || comble) decalages.push(x);
    else refus.push(`${id} : déplacement déclaré qui n'est ni un décalage d'un rang depuis son rang d'entrée ni un échange déclaré`);
  }
  const { refuses, stricte } = conditionDuDecalage(lot, registre.phraseFixe, exclus, decalages);
  for (const { t, e } of decalages) {
    if (refuses.has(t.id)) refus.push(`${t.id} : décalage déclaré qui fait monter un écart de forme`);
    else entrees.set(t.id, { ...e, rang: t.rang });
  }
  for (const id of d.sautes ?? []) {
    const t = duJour.get(id);
    if (!t) refus.push(`${id} : texte déclaré sauté qui n'est pas un texte du jour`);
    else entrees.set(id, { id, rang: t.rang, rangEntree: t.rang, cle: cleDeFormes(t, registre.phraseFixe), saute: true });
  }
  const rangsRetires = new Set([...(registre.rangsRetires ?? []), ...casesLibres]);
  return { registre: { phraseFixe: registre.phraseFixe, premierJour: registre.premierJour, entrees, rangsRetires }, refus, stricte: [...stricte].sort() };
}

/** L'écart d'une fenêtre pour une forme (D-164 point 5) : avec `a` adoptés et `r` rejetés qui la portent, le minimum
 *  exigé de chaque côté est le tiers de leur nombre, arrondi à l'entier supérieur (deux pour six, quatre pour dix) ;
 *  l'écart est ce minimum moins le côté le moins nombreux, et zéro s'il est atteint. Sous trois textes, rien n'est
 *  exigé : zéro. Un écart de zéro est une fenêtre dans ses bornes (celles de C21). */
export function ecartDeForme(a: number, r: number): number {
  const n = a + r;
  if (n < 3) return 0;
  return Math.max(0, Math.ceil(n / 3) - Math.min(a, r));
}

/** Les fenêtres que lisent la mesure de l'écart (D-164 point 5), la condition du décalage (D-166 point 1) et la note du
 *  serveur (D-166 point 2) : les complètes, et celles qui finissent au plus `MARGE_DE_LA_MESURE` jours après le dernier
 *  jour écrit, soit au moins trois semaines écrites (D-170 point 3, au lieu de 27 jours). */
export const MARGE_DE_LA_MESURE = 7;

/** Le dernier début de fenêtre [d, d + 27] lu, sur le lot `jour` (le dernier jour écrit : le dernier rang, un texte
 *  sauté compris, qui compte comme placé) : `mesure`, les fenêtres de la mesure (D-170 point 3, deuxième tiret) ;
 *  `toutes`, toutes les fenêtres qui commencent à un rang écrit, finies ou non (l'échange, D-170 point 3, troisième
 *  tiret). Une fenêtre qui commence avant le jour 1 n'est jamais lue. */
function dernierDebut(jour: readonly TexteDuLot[], lecture: 'mesure' | 'toutes'): number {
  const dernier = Math.max(0, ...jour.map((t) => t.rang));
  return lecture === 'toutes' ? dernier : dernier + MARGE_DE_LA_MESURE - REGLES.melangeFenetre + 1;
}

/** Les comptes des formes, fenêtre par fenêtre : pour chaque fenêtre de 28 rangs [d, d + 27], d de 1 à `jusquA`
 *  (`dernierDebut`), sur les seuls rangs écrits, et pour chaque forme, les adoptés et les rejetés qui la portent. Les
 *  textes `exclus` (sautés) ne comptent pas ; `rangDe` place chaque texte. */
function comptesDesFenetres(jour: readonly TexteDuLot[], phrase: string | null, exclus: ReadonlySet<string>,
  rangDe: (t: TexteDuLot) => number, jusquA: number): Map<string, [number, number]> {
  const comptes = new Map<string, [number, number]>();
  for (const t of jour) {
    if (exclus.has(t.id)) continue;
    const rang = rangDe(t);
    const cote = compteRejet(t) === 'adopte' ? 0 : 1;
    for (const f of formesDuTexte(t, phrase)) {
      for (let debut = Math.max(1, rang - REGLES.melangeFenetre + 1); debut <= Math.min(rang, jusquA); debut++) {
        const cle = `${debut}\u0000${f}`;
        const n = comptes.get(cle) ?? [0, 0];
        n[cote] += 1;
        comptes.set(cle, n);
      }
    }
  }
  return comptes;
}

/** L'écart maximal de chaque forme du lot, sur les fenêtres de la mesure (D-164 point 5 ; D-166 point 2 ; D-170 point 3),
 *  et la première fenêtre où il est atteint. Les textes sautés n'y comptent pas (D-164 point 1). Un lot de moins de 21
 *  jours écrits n'a aucune fenêtre mesurée : la carte est vide. */
export function ecartsMaximaux(textes: readonly TexteDuLot[], phrase: string | null, exclus: ReadonlySet<string> = new Set()):
  Map<string, { ecart: number; fenetre: number }> {
  const jour = textes.filter((t) => t.role === 'jour');
  const max = new Map<string, { ecart: number; fenetre: number }>();
  const parFenetre = [...comptesDesFenetres(jour, phrase, exclus, (t) => t.rang, dernierDebut(jour, 'mesure'))]
    .map(([cle, [a, r]]) => { const [d, f] = cle.split('\u0000'); return { d: Number(d), f: f!, e: ecartDeForme(a, r) }; })
    .sort((x, y) => x.d - y.d);
  for (const { d, f, e } of parFenetre) {
    const m = max.get(f);
    if (m === undefined || e > m.ecart) max.set(f, { ecart: e, fenetre: d });
  }
  return max;
}

/** La condition du décalage d'un rang (D-166 point 1, premier tiret, option C de Game design) : le lot avant (les textes
 *  décalés au rang de leur ligne) et après (à leur rang) ; pour une forme que porte un texte décalé, et une fenêtre de la
 *  mesure (D-170 point 3, bornée par le lot tel qu'il est écrit) qui le contient avant ou après, le décalage est refusé
 *  si l'écart passe à deux ou plus, ou si un écart déjà de deux ou plus grandit. Rend les textes refusés, et ceux que
 *  refuserait la variante stricte (tout écart qui grandit, même de zéro à un), pour que Contenu compare les deux sur le
 *  vrai lot (D-166 point 1, dernier tiret) : elle ne décide rien ici. */
function conditionDuDecalage(lot: FichierTextes, phrase: string | null, exclus: ReadonlySet<string>,
  decalages: readonly { t: TexteDuLot; e: EntreeDuRegistre }[]): { refuses: Set<string>; stricte: Set<string> } {
  const refuses = new Set<string>();
  const stricte = new Set<string>();
  if (decalages.length === 0) return { refuses, stricte };
  const jour = lot.textes.filter((t) => t.role === 'jour');
  const ancien = new Map(decalages.map((x) => [x.t.id, x.e.rang]));
  const jusquA = dernierDebut(jour, 'mesure');
  const avant = comptesDesFenetres(jour, phrase, exclus, (t) => ancien.get(t.id) ?? t.rang, jusquA);
  const apres = comptesDesFenetres(jour, phrase, exclus, (t) => t.rang, jusquA);
  const ecart = (m: Map<string, [number, number]>, cle: string) => { const n = m.get(cle) ?? [0, 0]; return ecartDeForme(n[0], n[1]); };
  for (const { t, e } of decalages) {
    if (exclus.has(t.id)) continue;
    const fenetres = new Set<number>();
    for (const rang of [e.rang, t.rang]) {
      for (let d = Math.max(1, rang - REGLES.melangeFenetre + 1); d <= Math.min(rang, jusquA); d++) fenetres.add(d);
    }
    for (const f of formesDuTexte(t, phrase)) {
      for (const d of fenetres) {
        const cle = `${d}\u0000${f}`;
        const e0 = ecart(avant, cle);
        const e1 = ecart(apres, cle);
        if (e1 > e0) stricte.add(t.id);
        if ((e1 >= 2 && e0 < 2) || (e0 >= 2 && e1 > e0)) refuses.add(t.id);
      }
    }
  }
  return { refuses, stricte };
}

/** Vrai si, pour chaque forme, chaque fenêtre de 28 rangs, finie ou non (D-170 point 3, troisième tiret), compte les
 *  mêmes adoptés et les mêmes rejetés avec les deux textes à leurs rangs et avec leurs rangs échangés (D-159 point 3,
 *  pour les formes). Les textes sautés n'y comptent pas. */
function memesComptesDesFormes(lot: FichierTextes, phrase: string | null, exclus: ReadonlySet<string>, x: TexteDuLot, y: TexteDuLot): boolean {
  const jour = lot.textes.filter((t) => t.role === 'jour');
  const jusquA = dernierDebut(jour, 'toutes');
  const signature = (m: Map<string, [number, number]>) => [...m].map(([k, [a, r]]) => `${k}=${a}/${r}`).sort().join('|');
  return signature(comptesDesFenetres(jour, phrase, exclus, (t) => t.rang, jusquA))
    === signature(comptesDesFenetres(jour, phrase, exclus, (t) => (t.id === x.id ? y.rang : t.id === y.id ? x.rang : t.rang), jusquA));
}

/** Les textes du jour qui portent la phrase fixe au sens de C21 (un rejet de procédure n'est pas compté), « T12:5 »
 *  (identifiant et rang) : le socle du registre doit retrouver ceux du registre de Contenu (D-164 point 2). */
export function textesAPhrase(lot: FichierTextes, phrase: string): string[] {
  return lot.textes.filter((t) => t.role === 'jour' && formesDuTexte(t, phrase).includes('phrase')).sort((a, b) => a.rang - b.rang)
    .map((t) => `${t.id}:${t.rang}`);
}

/** Les textes du jour dont la ligne du registre manque, ou ne suit plus le lot (un autre rang, une autre clé de formes) :
 *  un registre en retard (revue, B2 ; seconde revue, D7). L'outil échoue sans `--inscrire-entrees`, et l'import refuse
 *  le lot (textes.ts, `importerLot`) : le registre part toujours avec le lot. Rend leurs identifiants, dans l'ordre des
 *  rangs. */
export function textesEnRetard(lot: FichierTextes, registre: RegistreDesEntrees): string[] {
  return lot.textes.filter((t) => {
    if (t.role !== 'jour') return false;
    const e = registre.entrees.get(t.id);
    return e === undefined || e.rang !== t.rang || e.cle !== cleDeFormes(t, registre.phraseFixe);
  }).sort((a, b) => a.rang - b.rang).map((t) => t.id);
}

/** Les textes du jour que le registre dit sautés (une ligne `saute` à leur rang). L'import les compare au calendrier de la
 *  base (textes.ts, `desaccordsDesSautes`). */
export function textesSautes(lot: FichierTextes, registre: RegistreDesEntrees): ReadonlySet<string> {
  const sautes = new Set<string>();
  for (const t of lot.textes) {
    const e = registre.entrees.get(t.id);
    if (t.role === 'jour' && e !== undefined && e.saute && e.rang === t.rang) sautes.add(t.id);
  }
  return sautes;
}

// --- Le résumé, sans aucune valeur -----------------------------------------------------------------------------------------

/** Les comptes d'un verdict : combien de constats, par contrôle et par sorte. Rien d'autre. */
export function comptesDuVerdict(v: Verdict): { textes: number; parControle: Map<Controle, { bloquants: number; aConfirmer: number; confirmes: number; notes: number }> } {
  const parControle = new Map<Controle, { bloquants: number; aConfirmer: number; confirmes: number; notes: number }>();
  for (const x of v.constats) {
    const e = parControle.get(x.controle) ?? { bloquants: 0, aConfirmer: 0, confirmes: 0, notes: 0 };
    if (x.sorte === 'bloquant') e.bloquants += 1;
    else if (x.sorte === 'note') e.notes += 1;
    else if (x.confirme) e.confirmes += 1;
    else e.aConfirmer += 1;
    parControle.set(x.controle, e);
  }
  return { textes: v.lot?.textes.length ?? 0, parControle };
}

/** Une ligne lisible pour un constat : numéro, sorte, texte, endroit, motif. Jamais une valeur du fichier. */
export function ligneDuConstat(x: Constat): string {
  const sorte = x.sorte === 'bloquant' ? 'bloquant' : x.sorte === 'note' ? 'note' : x.confirme ? 'confirmé' : 'à confirmer';
  const ou = [x.texte, x.ou].filter((s) => s !== null).join(' ');
  return `${x.controle} (${sorte}) ${ou ? ou + ' : ' : ''}${x.motif}${x.cle !== null && !x.confirme ? ` [clé ${x.cle}]` : ''}`;
}

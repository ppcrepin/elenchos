// La raison écrite, lot 3 : ce qui accompagne le brouillon de migration `0023-raison-ecrite.sql` (même dossier). Un
// BROUILLON, comme lui : rien dans le serveur n'importe ce module, et seuls les tests s'en servent
// (tests/socle/raison-ecrite-base.test.ts). Il entre dans le code en service avec la migration, dans la version qui
// met la raison écrite en service (D-153 point 1 ; D-157 ; D-161). À la fusion, chaque morceau va à sa place :
// - `droitsDeLaRaisonEcrite` dans `DROITS` (roles.ts) ; le test des droits (droits.test.ts) les compare alors ;
// - `CARTE_DE_LA_RAISON_ECRITE` dans `CARTE`, et `regles_ecrite` et `total_retrait_ecrite` dans `TABLES_SANS_JOUEUR`
//   (carte.ts) ; le commentaire de
//   la forme « chiffre » y nomme déjà la phrase (351 octets) et la trace (69 octets) : son renvoi à src/base/brouillons
//   se réécrit ;
// - `ecrite_masquee.auteur_id` dans `COLONNES_JOUEUR` (effacement.ts), qui ne prend aujourd'hui que `joueur_id`,
//   `invite_joueur_id` et `joueur.id` ; `restesDansLaRaisonEcrite` disparaît alors dans `restesDuJoueur` ;
// - `passerLeMenageDeLaRaisonEcrite` dans `ECHEANCES` et le bilan du ménage (menage.ts) ;
// - le journal des retraits dans `lireLesJournaux`, `rejouerLes…` et `verifierLaRestauration` (src/serveur/restauration.ts),
//   sorte « retraits », rejoué après les départs, et dans la procédure de src/base/LISEZMOI.md ;
// - les choix de blocage (masques, affichage coupé) dans `lireLesChoix`, `rejouerLesChoix` et la vérification
//   (restauration.ts), comme les trois refus : rejoués dans le seul sens qui protège ;
// - les réglages dans `lireConfig` (src/serveur/config.ts) ;
// - dans le LISEZMOI : `raison_ecrite_appelant()` recopie la table des rôles de `module_courant()`.
// « Tout effacer » n'a rien à gagner : les clés étrangères emportent tout ce qui porte le joueur, sauf la trace d'un an,
// qui ne le porte pas et doit rester (D-161 ; RGPD, art. 17.3.b).

import { createHash } from 'node:crypto';
import type pg from 'pg';
import type { Table } from '../carte.ts';
import { enTransaction, type Module } from '../connexion.ts';
import type { DroitsModule } from '../roles.ts';

// ---------------------------------------------------------------------------------------------------------------
// Les constantes et les réglages.

/** Combien de temps la phrase est gardée pour son auteur. `compte` : tant que son compte existe (plan, 1.4 ; D-157,
 *  lecture de Juridique, partie 2). `fenetre` : effacée à 18h deux jours après son texte, à la fin de sa lecture par
 *  les proches ; le ménage a alors une ligne de plus, et un droit d'effacer la phrase. Gardée éteinte. */
export type GardeDeLaPhrase = 'compte' | 'fenetre';
export const GARDE_DE_LA_PHRASE: GardeDeLaPhrase = 'compte';

/** Les trois réglages des retraits (D-153 point 1 ; D-154 point 2) : trois retraits sur signalement, dans une fenêtre
 *  de 90 jours glissants, donnent 30 jours sans écrire. Passés à la base à chaque retrait, et bornés par elle. */
export type ReglagesDesRetraits = { readonly seuil: number; readonly fenetreJours: number; readonly suspensionJours: number };

export const RETRAITS_PAR_DEFAUT: ReglagesDesRetraits = { seuil: 3, fenetreJours: 90, suspensionJours: 30 };

/** Les bornes, les mêmes que la base (`raison_ecrite_reglages_lisibles`). */
export const BORNES_DES_RETRAITS: { readonly [K in keyof ReglagesDesRetraits]: readonly [number, number] } = {
  seuil: [1, 20], fenetreJours: [1, 3650], suspensionJours: [1, 365],
};

/** Le nom de chaque réglage, chez l'hébergeur. */
export const NOMS_DES_REGLAGES: { readonly [K in keyof ReglagesDesRetraits]: string } = {
  seuil: 'RAISON_ECRITE_RETRAITS_AVANT_SUSPENSION',
  fenetreJours: 'RAISON_ECRITE_FENETRE_DES_RETRAITS',
  suspensionJours: 'RAISON_ECRITE_JOURS_DE_SUSPENSION',
};

/** Lit les trois réglages. Absent : la valeur par défaut. Illisible ou hors bornes : la valeur par défaut, et le nom
 *  signalé (comme `FABRICATION_MINIMALE`, config.ts). Un réglage se change par un redémarrage. */
export function lireLesReglagesDesRetraits(env: NodeJS.ProcessEnv): { reglages: ReglagesDesRetraits; signales: string[] } {
  const signales: string[] = [];
  const lire = (cle: keyof ReglagesDesRetraits): number => {
    const nom = NOMS_DES_REGLAGES[cle];
    const v = env[nom]?.trim() ?? '';
    if (v === '') return RETRAITS_PAR_DEFAUT[cle];
    const [min, max] = BORNES_DES_RETRAITS[cle];
    if (/^[0-9]{1,4}$/.test(v) && Number(v) >= min && Number(v) <= max) return Number(v);
    signales.push(nom);
    return RETRAITS_PAR_DEFAUT[cle];
  };
  return { reglages: { seuil: lire('seuil'), fenetreJours: lire('fenetreJours'), suspensionJours: lire('suspensionJours') }, signales };
}

/** Combien de jours le journal des retraits garde une ligne : la fenêtre du compte, la durée d'une suspension (pour la
 *  remettre après une restauration), et au moins la plus longue rotation des sauvegardes plus 5 jours (35 jours,
 *  comme le journal des départs ; P-32). */
export function joursDuJournal(r: ReglagesDesRetraits): number {
  return Math.max(r.fenetreJours, r.suspensionJours, 35);
}

/** Qui a fait partir une phrase, à son retrait (lu par l'auteur seul) et au journal (D-158 point 5) : un
 *  lecteur, par « Signaler » ; son auteur, par « Effacer ma phrase », avant la révélation (18h le lendemain du texte)
 *  ou après. Effacée par lui avant la révélation, la marque le dit (`raison_ecrite.effacee_avant_revelation`, lue
 *  comme la réponse) : sa réponse compte comme une réponse sans phrase pour le jumeau, et sa carte n'est jamais
 *  échangée (le moteur du lot 1 la lira). Seul `lecteur` compte vers la suspension. */
export type RetireePar = 'lecteur' | 'auteur_avant_revelation' | 'auteur_apres_revelation';
export const RETIREE_PAR: readonly RetireePar[] = ['lecteur', 'auteur_avant_revelation', 'auteur_apres_revelation'];

// ---------------------------------------------------------------------------------------------------------------
// Les droits (pour roles.ts).

/** Les droits des tables et des fonctions du brouillon, rôle par rôle. Les rôles des comptes, de l'envoi et des mesures
 *  n'ont rien. Aucun rôle ne lit la trace. Le ménage ne lit de la phrase que ses deux clés (compter ce qui reste d'un
 *  joueur), jamais son chiffré ; il ne l'efface que si la garde courte est allumée. En mode « repli », ces droits
 *  n'existent pas : seules les règles de lignes tiennent (carte des données). */
export function droitsDeLaRaisonEcrite(garde: GardeDeLaPhrase = GARDE_DE_LA_PHRASE): Record<Module, DroitsModule> {
  return {
    jeu: {
      tables: {
        regles_ecrite: ['SELECT'],
        regles_ecrite_acceptee: ['SELECT', 'INSERT'],
        raison_ecrite: ['SELECT'],
        raison_ecrite_retiree: ['SELECT', 'UPDATE(retrait_vu)'],
        raison_ecrite_texte: ['SELECT'],
        ecrite_masquee: ['SELECT', 'INSERT', 'DELETE'],
        ecrites_cachees: ['SELECT', 'INSERT', 'DELETE'],
        ecriture_suspendue: ['SELECT'],
        retrait_ecrite: ['SELECT'],
      },
      fonctions: [
        'cloison_ecrire_raison(text, smallint, bytea, uuid, bytea)', 'cloison_retirer_ecrite(uuid, integer, integer, integer)',
        'cloison_effacer_ma_phrase(text)', 'demonstration_ecrire(uuid, text, bytea)',
      ],
    },
    comptes: { tables: {}, fonctions: [] },
    envoi: { tables: {}, fonctions: [] },
    menage: {
      tables: {
        regles_ecrite_acceptee: ['SELECT'],
        raison_ecrite: ['SELECT'],
        raison_ecrite_retiree: ['SELECT(joueur_id, texte_id)'],
        raison_ecrite_texte: garde === 'fenetre' ? ['SELECT(joueur_id, texte_id)', 'DELETE'] : ['SELECT(joueur_id, texte_id)'],
        ecrite_masquee: ['SELECT'],
        ecrites_cachees: ['SELECT'],
        ecriture_suspendue: ['SELECT', 'DELETE'],
        retrait_ecrite: ['SELECT', 'DELETE'],
      },
      fonctions: ['cloison_rejouer_retrait(uuid, text, date, date, text, integer)', 'cloison_rejouer_masque(uuid, uuid)',
        'cloison_rejouer_cache(uuid)', 'cloison_purger_les_traces()'],
    },
    mesures: { tables: {}, fonctions: [] },
  };
}

/** `droits` (DROITS de roles.ts) augmentés de ceux du brouillon. Une table des deux listes à la fois lève une erreur. */
export function avecLaRaisonEcrite(droits: Record<Module, DroitsModule>, garde: GardeDeLaPhrase = GARDE_DE_LA_PHRASE): Record<Module, DroitsModule> {
  const brouillon = droitsDeLaRaisonEcrite(garde);
  const sortie = {} as Record<Module, DroitsModule>;
  for (const module of Object.keys(droits) as Module[]) {
    const ajout = brouillon[module];
    for (const table of Object.keys(ajout.tables)) {
      if (table in droits[module].tables) throw new Error('raison écrite : une table déjà dans les droits');
    }
    sortie[module] = { tables: { ...droits[module].tables, ...ajout.tables }, fonctions: [...droits[module].fonctions, ...ajout.fonctions] };
  }
  return sortie;
}

// ---------------------------------------------------------------------------------------------------------------
// La carte des données (pour carte.ts).

const GARDE_DES_PHRASES = 'Tant que le compte existe (plan, 1.4 ; D-157) ; « Tout effacer », l’effacement du compte, le retrait et « Effacer ma phrase » l’effacent ; lue par ses proches de 18h le jour du texte à 18h deux jours plus tard. Le ménage compte les lignes : en mode « roles », par les deux clés seulement, sans le chiffré ; en mode « repli » (celui de la mise en ligne), la règle de lignes seule tient, et elle lui laisse lire et effacer la ligne';

export const CARTE_DE_LA_RAISON_ECRITE: Record<string, Table> = {
  regles_ecrite: {
    usage: 'public', duree: 'Tant qu’une acceptation s’y rapporte : les versions des règles de l’étape « Avant d’écrire » et de la phrase sous le champ, une empreinte pour les deux',
    colonnes: { version: 'entier', empreinte: 'empreinte' },
  },
  regles_ecrite_acceptee: {
    usage: 1, duree: 'Tant que le compte existe : la version des règles d’écriture acceptée, et le jour (D-154 point 9 ; RGPD, art. 7.1)',
    colonnes: { joueur_id: 'reference', version: 'entier', acceptee_le: 'date' },
  },
  raison_ecrite: {
    usage: 1, duree: 'Comme la réponse, et lue comme elle : la marque « raison écrite », sans texte, pour que les verdicts ne changent pas, posée seulement sur une phrase qu’une autre vraie personne peut lire (D-169 point 2) ; et si son auteur a effacé la phrase avant la révélation (D-158 point 5)',
    colonnes: { joueur_id: 'reference', texte_id: 'texte_id', regles_version: 'entier', effacee_avant_revelation: 'booleen' },
  },
  raison_ecrite_retiree: {
    usage: 1, duree: 'Comme la réponse, lue par l’auteur seul : le jour où sa phrase est partie, qui l’a fait partir (un lecteur, sans dire lequel, ou lui, avant ou après la révélation), et s’il a vu l’annonce',
    colonnes: { joueur_id: 'reference', texte_id: 'texte_id', retiree_le: 'date', retiree_par: 'liste', retrait_vu: 'booleen' },
  },
  raison_ecrite_texte: {
    usage: 1, duree: GARDE_DES_PHRASES,
    colonnes: { joueur_id: 'reference', texte_id: 'texte_id', chiffre: 'chiffre', jamais_montree: 'booleen' },
  },
  trace_ecrite: {
    usage: 4, duree: 'Un an (ménage) ; une ligne par phrase d’une vraie personne montrée à une autre vraie personne (l’auteur membre d’au moins un vrai cercle, pas de démonstration ; D-167) ; reste après « Tout effacer », le retrait et « Effacer ma phrase » (D-161 ; RGPD, art. 17.3.b) ; aucun module du jeu ne la lit ; ouverte seulement sur demande de la justice ou d’une autorité que la loi désigne. Chiffrée : l’empreinte d’identifiant déjà gardée et l’heure à la seconde ; en clair, un numéro tiré au hasard et le jour',
    colonnes: { numero: 'identifiant', jour: 'date', chiffre: 'chiffre' },
  },
  ecrite_masquee: {
    usage: 1, duree: 'Tant que les deux comptes existent, ou jusqu’à ce que le joueur lève le masque',
    colonnes: { joueur_id: 'reference', auteur_id: 'reference' },
  },
  ecrites_cachees: {
    usage: 1, duree: 'Jusqu’à ce que le joueur rallume l’affichage, ou à l’effacement',
    colonnes: { joueur_id: 'reference' },
  },
  ecriture_suspendue: {
    usage: 1, duree: 'Jusqu’à la fin de la suspension (ménage, ce jour-là), ou à l’effacement',
    colonnes: { joueur_id: 'reference', jusqu_au: 'date' },
  },
  retrait_ecrite: {
    usage: 1, duree: 'La fenêtre du compte des retraits, la durée d’une suspension, et au moins la plus longue rotation des sauvegardes plus 5 jours (ménage) ; effacé avec le joueur par « Tout effacer » ; lu avant toute restauration ; ses lignes à lui, dans son fichier « Emporter mes données »',
    colonnes: { joueur_id: 'reference', texte_id: 'texte_id', retiree_le: 'date', suspension_le: 'date', retiree_par: 'liste' },
  },
  total_retrait_ecrite: {
    usage: 4, duree: 'Sans limite : anonyme (un total par année, sans personne : les retraits sur signalement, les suspensions, et les retraits faits sur un journal divergent ; D-158 point 3 ; D-169 point 4) ; lu par le propriétaire',
    colonnes: { annee: 'entier', sorte: 'liste', nombre: 'entier' },
  },
};

export const TABLES_SANS_JOUEUR_DE_LA_RAISON_ECRITE = ['regles_ecrite', 'total_retrait_ecrite'];

// ---------------------------------------------------------------------------------------------------------------
// L'effacement (pour effacement.ts).

/** Les colonnes qui désignent un joueur, dans les tables du brouillon : celles de `restesDuJoueur`, plus la personne
 *  masquée. La trace n'en a pas. */
export const COLONNES_DU_JOUEUR_DE_LA_RAISON_ECRITE: readonly (readonly [string, string])[] = [
  ...Object.entries(CARTE_DE_LA_RAISON_ECRITE)
    .filter(([table]) => !TABLES_SANS_JOUEUR_DE_LA_RAISON_ECRITE.includes(table))
    .flatMap(([table, t]) => Object.keys(t.colonnes).filter((c) => c === 'joueur_id').map((c) => [table, c] as const)),
  ['ecrite_masquee', 'auteur_id'],
];

/** Comme `restesDuJoueur` (effacement.ts), pour les tables du brouillon. `pool` : le module du ménage. */
export async function restesDansLaRaisonEcrite(pool: pg.Pool, joueur: string): Promise<string[]> {
  const restes: string[] = [];
  for (const [table, colonne] of COLONNES_DU_JOUEUR_DE_LA_RAISON_ECRITE) {
    const r = await pool.query<{ n: string }>(`SELECT count(*)::text AS n FROM "${table}" WHERE "${colonne}" = $1`, [joueur]);
    if (Number(r.rows[0]?.n ?? '1') !== 0) restes.push(`${table}.${colonne}`);
  }
  return restes;
}

// ---------------------------------------------------------------------------------------------------------------
// Le ménage (pour menage.ts).

export type BilanDeLaRaisonEcrite = { suspensionsEchues: number; retraitsPurges: number; tracesPurgees: number; phrasesEchues: number };

const AUJOURD_HUI = "(instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date";

/** Les lignes du ménage, dans une transaction du module du ménage déjà ouverte, l'instant déclaré : les suspensions
 *  finies (le jour où elles finissent), le journal des retraits au-delà de `joursDuJournal`, la trace au bout d'un an
 *  (par la fonction de la base, seule à la voir), et, si la garde courte est allumée, les phrases après leur fenêtre. */
export async function passerLeMenageDeLaRaisonEcrite(c: pg.ClientBase, reglages: ReglagesDesRetraits,
  garde: GardeDeLaPhrase = GARDE_DE_LA_PHRASE): Promise<BilanDeLaRaisonEcrite> {
  const suspensionsEchues = (await c.query(`DELETE FROM ecriture_suspendue WHERE jusqu_au <= ${AUJOURD_HUI}`)).rowCount ?? 0;
  const retraitsPurges = (await c.query(`DELETE FROM retrait_ecrite WHERE retiree_le <= ${AUJOURD_HUI} - $1::integer`,
    [joursDuJournal(reglages)])).rowCount ?? 0;
  const tracesPurgees = (await c.query<{ n: number }>('SELECT cloison_purger_les_traces() AS n')).rows[0]?.n ?? 0;
  const phrasesEchues = garde === 'fenetre'
    ? (await c.query(`DELETE FROM raison_ecrite_texte p USING calendrier c
                       WHERE c.texte_id = p.texte_id AND fin_du_jour_de_jeu(c.jour + 2) <= instant_du_jeu()`)).rowCount ?? 0
    : 0;
  return { suspensionsEchues, retraitsPurges, tracesPurgees, phrasesEchues };
}

// ---------------------------------------------------------------------------------------------------------------
// La restauration (pour src/serveur/restauration.ts) : le journal des retraits, lu avant de restaurer, rejoué après les
// départs, vérifié au geste 4.

/** Une ligne du journal : l'auteur, le texte, le jour du retrait, le jour de la suspension à laquelle il a compté (ou
 *  null), et qui a fait partir la phrase. */
export type Retrait = {
  readonly joueur: string; readonly texte: string; readonly le: string; readonly suspension: string | null; readonly par: RetireePar;
};

/** Le journal lu au geste 1, étiqueté comme les deux autres (restauration.ts, `JournalLu`) : sorte, date de lecture,
 *  nombre, empreinte (la même formule), lignes. */
export type JournalDesRetraits = {
  readonly sorte: 'retraits'; readonly lecture: string; readonly nombre: number; readonly empreinte: string; readonly lignes: readonly Retrait[];
};

const IDENTIFIANT = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const TEXTE = /^T[0-9]{2,4}$/;
const JOUR = /^\d{4}-\d{2}-\d{2}$/;
const INSTANT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;
const NOM = 'le journal des retraits';

function ligneEnTexte(l: Retrait): string {
  return [l.joueur, l.texte, l.le, l.suspension ?? '-', l.par].join(' ');
}

/** La formule de restauration.ts (`empreinteDe`), pour la sorte « retraits ». */
function empreinteDuJournal(lecture: string, lignes: readonly Retrait[]): string {
  return createHash('sha256')
    .update(['elenchos-restauration', 'retraits', lecture, String(lignes.length), ...lignes.map(ligneEnTexte).sort()].join('\n')).digest('hex');
}

function refuser(raison: string): never {
  throw new Error(`restauration : ${raison} ; rien n’est effacé`);
}

/** Geste 1 : le journal des retraits de la base perdue, AVANT de restaurer. `proprietaire` : le module du propriétaire. */
export async function lireLeJournalDesRetraits(proprietaire: pg.Pool, lecture: Date = new Date()): Promise<JournalDesRetraits> {
  const lignes = await enTransaction(proprietaire, {}, async (c) => (await c.query<{ joueur: string; texte: string; le: string; suspension: string | null; par: RetireePar }>(
    `SELECT joueur_id AS joueur, texte_id AS texte, retiree_le::text AS le, suspension_le::text AS suspension, retiree_par AS par
       FROM retrait_ecrite ORDER BY 3, 1, 2`)).rows.map((l): Retrait => ({ joueur: l.joueur, texte: l.texte, le: l.le, suspension: l.suspension, par: l.par })),
  { lectureSeule: true });
  const quand = lecture.toISOString();
  return { sorte: 'retraits', lecture: quand, nombre: lignes.length, empreinte: empreinteDuJournal(quand, lignes), lignes };
}

/** Vérifie un journal reçu : sa forme, chaque ligne, son nombre et son empreinte. Lève une erreur au premier défaut. */
export function verifierLeJournalDesRetraits(journal: unknown): JournalDesRetraits {
  if (journal === null || typeof journal !== 'object' || Array.isArray(journal)) refuser(`${NOM} n’est pas un journal étiqueté`);
  const j = journal as Record<string, unknown>;
  if (Object.keys(j).sort().join(',') !== 'empreinte,lecture,lignes,nombre,sorte') refuser(`${NOM} n’a pas la forme d’un journal étiqueté`);
  if (j.sorte !== 'retraits') refuser(`${NOM} attendu, un journal « ${String(j.sorte)} » reçu : deux journaux ont-ils été échangés ?`);
  const bonne = (x: unknown): boolean => {
    if (x === null || typeof x !== 'object' || Array.isArray(x)) return false;
    const l = x as Record<string, unknown>;
    return Object.keys(l).sort().join(',') === 'joueur,le,par,suspension,texte'
      && typeof l.joueur === 'string' && IDENTIFIANT.test(l.joueur) && typeof l.texte === 'string' && TEXTE.test(l.texte)
      && typeof l.le === 'string' && JOUR.test(l.le) && RETIREE_PAR.includes(l.par as RetireePar)
      && (l.suspension === null || (typeof l.suspension === 'string' && JOUR.test(l.suspension) && l.suspension >= l.le && l.par === 'lecteur'));
  };
  const lignes = j.lignes;
  if (!Array.isArray(lignes) || !lignes.every(bonne)) refuser(`${NOM} contient une ligne qui n’a pas la forme attendue`);
  const l = lignes as Retrait[];
  if (new Set(l.map((x) => `${x.joueur} ${x.texte}`)).size !== l.length) refuser(`${NOM} contient deux fois la même ligne`);
  const lecture = j.lecture;
  if (typeof lecture !== 'string' || !INSTANT.test(lecture) || new Date(lecture).toISOString() !== lecture) refuser(`${NOM} n’a pas une date de lecture lisible`);
  if (j.nombre !== l.length) refuser(`${NOM} annonce ${String(j.nombre)} lignes et en contient ${l.length} : a-t-il été coupé ?`);
  if (j.empreinte !== empreinteDuJournal(lecture, l)) refuser(`${NOM} ne correspond plus à son empreinte : il a changé depuis sa lecture`);
  return { sorte: 'retraits', lecture, nombre: l.length, empreinte: j.empreinte as string, lignes: l };
}

/** Geste 3, après le rejeu des départs, le jeu fermé : chaque ligne du journal rejouée à sens unique, à sa date
 *  d'origine (la phrase effacée, son retrait écrit, la ligne remise, la suspension qui court encore remise, le total de
 *  l'année pour ce qui est refait). Un joueur effacé depuis est passé : le rejeu des effacements l'a déjà emporté. Une
 *  ligne dont la copie n'a pas la réponse est passée aussi. Une ligne qui diverge de la base (un autre `retiree_par`, ou
 *  un autre jour) fait comme le cœur : la phrase part, la ligne et le retrait s'écrivent s'ils manquent, et rien
 *  d'autre (D-169 point 5) ; elle est comptée dans `divergents`, par son nombre seulement, et s'examine avant toute
 *  nouvelle restauration (procédure : en tête du brouillon SQL). Un refus de la base arrête tout, et dit le rang de
 *  la ligne et le code du refus. `menage` : le module du ménage. `instant` : l'heure du rejeu. Rend le nombre de lignes
 *  qui ont changé quelque chose, et celui des lignes divergentes. */
export async function rejouerLesRetraits(menage: pg.Pool, journal: JournalDesRetraits, instant: Date,
  reglages: ReglagesDesRetraits = RETRAITS_PAR_DEFAUT): Promise<{ refaits: number; divergents: number }> {
  const j = verifierLeJournalDesRetraits(journal);
  return enTransaction(menage, { instant }, async (c) => {
    let refaits = 0;
    let divergents = 0;
    for (const [i, l] of j.lignes.entries()) {
      try {
        const r = await c.query<{ issue: string }>('SELECT cloison_rejouer_retrait($1, $2, $3, $4, $5, $6) AS issue',
          [l.joueur, l.texte, l.le, l.suspension, l.par, reglages.suspensionJours]);
        if (r.rows[0]?.issue === 'refait') refaits += 1;
        if (r.rows[0]?.issue === 'divergent') divergents += 1;
      } catch (e) {
        // Le rang de la ligne et le code du refus, jamais ses identifiants ni son message (revue 4, D2) : pour tout refus
        // de la base, qui porte un code de cinq signes.
        const code = (e as { code?: unknown }).code;
        if (code === 'EL067') {
          throw new Error(`la base refuse la ligne ${i + 1} sur ${j.lignes.length} du journal des retraits (illisible, sans son joueur ou son texte, ou durée de suspension hors bornes) : rien n’est rejoué`);
        }
        if (typeof code === 'string' && /^[0-9A-Z]{5}$/.test(code)) {
          throw new Error(`la base refuse la ligne ${i + 1} sur ${j.lignes.length} du journal des retraits (${code}) : rien n’est rejoué`);
        }
        throw e;
      }
    }
    return { refaits, divergents };
  });
}

/** Geste 4, pour ce journal : les retraits revenus avec la copie, pour un joueur et une réponse encore là (une ligne
 *  sans réponse ne se remet pas : la copie ne l'a pas). Une ligne du journal dont la phrase est de nouveau en base, dont
 *  la ligne manque, ou dont le retrait manque (une ligne divergente les écrit aussi, comme le cœur). `ok` : aucun.
 *  Ne change rien. `menage` : le module du ménage. */
export async function verifierLesRetraits(menage: pg.Pool, journal: JournalDesRetraits): Promise<{ ok: boolean; retraitsRevenus: number }> {
  const j = verifierLeJournalDesRetraits(journal);
  const retraitsRevenus = await enTransaction(menage, {}, async (c) => {
    let n = 0;
    for (const l of j.lignes) {
      const r = await c.query<{ revenu: boolean }>(
        `SELECT EXISTS (SELECT 1 FROM reponse r WHERE r.joueur_id = $1 AND r.texte_id = $2) AND (
                  EXISTS (SELECT 1 FROM raison_ecrite_texte p WHERE p.joueur_id = $1 AND p.texte_id = $2)
               OR NOT EXISTS (SELECT 1 FROM retrait_ecrite t WHERE t.joueur_id = $1 AND t.texte_id = $2)
               OR NOT EXISTS (SELECT 1 FROM raison_ecrite_retiree t WHERE t.joueur_id = $1 AND t.texte_id = $2)) AS revenu`,
        [l.joueur, l.texte]);
      if (r.rows[0]?.revenu === true) n += 1;
    }
    return n;
  }, { lectureSeule: true });
  return { ok: retraitsRevenus === 0, retraitsRevenus };
}

// ---------------------------------------------------------------------------------------------------------------
// Les choix de blocage, lus avant de restaurer, rejoués après les départs (revue du lot 3, point 5.1) : comme les trois
// refus de la liste des choix (restauration.ts), dans le seul sens qui protège. Un masque ou l'affichage coupé posé
// depuis la copie revient ; un masque levé depuis la copie revient avec elle, et le joueur le lève de nouveau.

/** Les choix lus au geste 1, étiquetés comme la liste des choix : des numéros de joueurs seulement (tirés au hasard à
 *  leur création), « qui masque, qui est masqué » pour un masque. */
export type ChoixEcrits = {
  readonly sorte: 'choix_ecrits'; readonly lecture: string; readonly nombre: number; readonly empreinte: string;
  readonly masques: readonly { readonly joueur: string; readonly auteur: string }[]; readonly caches: readonly string[];
};

const NOM_DES_CHOIX = 'la liste des choix de la raison écrite';

function elementsDesChoix(masques: ChoixEcrits['masques'], caches: readonly string[]): string[] {
  return [...masques.map((m) => `masque ${m.joueur} ${m.auteur}`), ...caches.map((c) => `cache ${c}`)];
}

function empreinteDesChoix(lecture: string, elements: readonly string[]): string {
  return createHash('sha256')
    .update(['elenchos-restauration', 'choix_ecrits', lecture, String(elements.length), ...[...elements].sort()].join('\n')).digest('hex');
}

/** Geste 1 : les masques et les affichages coupés de la base perdue, AVANT de restaurer. `menage` : le module du ménage. */
export async function lireLesChoixEcrits(menage: pg.Pool, lecture: Date = new Date()): Promise<ChoixEcrits> {
  return enTransaction(menage, {}, async (c) => {
    const masques = (await c.query<{ joueur: string; auteur: string }>(
      'SELECT joueur_id AS joueur, auteur_id AS auteur FROM ecrite_masquee ORDER BY 1, 2')).rows.map((l) => ({ joueur: l.joueur, auteur: l.auteur }));
    const caches = (await c.query<{ j: string }>('SELECT joueur_id AS j FROM ecrites_cachees ORDER BY 1')).rows.map((l) => l.j);
    const quand = lecture.toISOString();
    const elements = elementsDesChoix(masques, caches);
    return { sorte: 'choix_ecrits', lecture: quand, nombre: elements.length, empreinte: empreinteDesChoix(quand, elements), masques, caches };
  }, { lectureSeule: true });
}

/** Vérifie une liste reçue : sa forme, chaque numéro, son nombre et son empreinte. Lève une erreur au premier défaut. */
export function verifierLesChoixEcrits(choix: unknown): ChoixEcrits {
  if (choix === null || typeof choix !== 'object' || Array.isArray(choix)) refuser(`${NOM_DES_CHOIX} n’est pas une liste étiquetée`);
  const l = choix as Record<string, unknown>;
  if (Object.keys(l).sort().join(',') !== 'caches,empreinte,lecture,masques,nombre,sorte') refuser(`${NOM_DES_CHOIX} n’a pas la forme d’une liste étiquetée`);
  if (l.sorte !== 'choix_ecrits') refuser(`${NOM_DES_CHOIX} attendue, une liste « ${String(l.sorte)} » reçue : deux listes ont-elles été échangées ?`);
  const masque = (x: unknown): boolean => x !== null && typeof x === 'object' && !Array.isArray(x)
    && Object.keys(x).sort().join(',') === 'auteur,joueur'
    && typeof (x as Record<string, unknown>).joueur === 'string' && IDENTIFIANT.test((x as Record<string, string>).joueur ?? '')
    && typeof (x as Record<string, unknown>).auteur === 'string' && IDENTIFIANT.test((x as Record<string, string>).auteur ?? '')
    && (x as Record<string, string>).joueur !== (x as Record<string, string>).auteur;
  if (!Array.isArray(l.masques) || !l.masques.every(masque)) refuser(`${NOM_DES_CHOIX} contient un masque qui n’a pas la forme attendue`);
  if (!Array.isArray(l.caches) || !l.caches.every((x) => typeof x === 'string' && IDENTIFIANT.test(x))) {
    refuser(`${NOM_DES_CHOIX} contient un numéro qui n’a pas la forme d’un identifiant`);
  }
  const masques = l.masques as ChoixEcrits['masques'];
  const caches = l.caches as string[];
  const elements = elementsDesChoix(masques, caches);
  if (new Set(elements).size !== elements.length) refuser(`${NOM_DES_CHOIX} contient deux fois le même choix`);
  const lecture = l.lecture;
  if (typeof lecture !== 'string' || !INSTANT.test(lecture) || new Date(lecture).toISOString() !== lecture) refuser(`${NOM_DES_CHOIX} n’a pas une date de lecture lisible`);
  if (l.nombre !== elements.length) refuser(`${NOM_DES_CHOIX} annonce ${String(l.nombre)} choix et en contient ${elements.length} : a-t-elle été coupée ?`);
  if (l.empreinte !== empreinteDesChoix(lecture, elements)) refuser(`${NOM_DES_CHOIX} ne correspond plus à son empreinte : elle a changé depuis sa lecture`);
  return { sorte: 'choix_ecrits', lecture, nombre: elements.length, empreinte: l.empreinte as string, masques, caches };
}

/** Geste 3, après le rejeu des départs : chaque masque et chaque affichage coupé de la liste remis, pour des joueurs
 *  encore là. Rend ce qui est remis, et le nombre de choix passés faute de joueur. Rejoué, sans effet. */
export async function rejouerLesChoixEcrits(menage: pg.Pool, choix: ChoixEcrits, instant: Date): Promise<{ masques: number; caches: number; sansJoueur: number }> {
  const l = verifierLesChoixEcrits(choix);
  return enTransaction(menage, { instant }, async (c) => {
    const la = new Set((await c.query<{ id: string }>('SELECT id FROM joueur WHERE id = ANY ($1::uuid[])',
      [[...new Set([...l.masques.flatMap((m) => [m.joueur, m.auteur]), ...l.caches])]])).rows.map((r) => r.id));
    // Chaque choix passe par la base, qui vérifie le module et ne remet rien pour un joueur absent.
    let masques = 0; let caches = 0; let sansJoueur = 0;
    for (const m of l.masques) {
      if (!la.has(m.joueur) || !la.has(m.auteur)) sansJoueur += 1;
      if ((await c.query<{ ok: boolean }>('SELECT cloison_rejouer_masque($1, $2) AS ok', [m.joueur, m.auteur])).rows[0]?.ok === true) masques += 1;
    }
    for (const j of l.caches) {
      if (!la.has(j)) sansJoueur += 1;
      if ((await c.query<{ ok: boolean }>('SELECT cloison_rejouer_cache($1) AS ok', [j])).rows[0]?.ok === true) caches += 1;
    }
    return { masques, caches, sansJoueur };
  });
}

/** Geste 4, pour ces choix : ceux d'un joueur encore là qui manquent. `ok` : aucun. Ne change rien. */
export async function verifierLesChoixEcritsRejoues(menage: pg.Pool, choix: ChoixEcrits): Promise<{ ok: boolean; manquants: number }> {
  const l = verifierLesChoixEcrits(choix);
  const manquants = await enTransaction(menage, {}, async (c) => {
    let n = 0;
    for (const m of l.masques) {
      const r = await c.query<{ manque: boolean }>(`SELECT EXISTS (SELECT 1 FROM joueur WHERE id = $1) AND EXISTS (SELECT 1 FROM joueur WHERE id = $2)
        AND NOT EXISTS (SELECT 1 FROM ecrite_masquee WHERE joueur_id = $1 AND auteur_id = $2) AS manque`, [m.joueur, m.auteur]);
      if (r.rows[0]?.manque === true) n += 1;
    }
    for (const j of l.caches) {
      const r = await c.query<{ manque: boolean }>(`SELECT EXISTS (SELECT 1 FROM joueur WHERE id = $1)
        AND NOT EXISTS (SELECT 1 FROM ecrites_cachees WHERE joueur_id = $1) AS manque`, [j]);
      if (r.rows[0]?.manque === true) n += 1;
    }
    return n;
  }, { lectureSeule: true });
  return { ok: manquants === 0, manquants };
}

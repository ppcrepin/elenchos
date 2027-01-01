// Le contrôle des fichiers de textes (jeu/textes/FORMAT.md, partie 7 ; étape 2, travail 2-1), en ligne de commande et
// dans le contrôle du code (`npm run controle`, outils/controle.ts). Les contrôles eux-mêmes sont dans
// src/serveur/controles-textes.ts : le serveur les rejoue à l'import, avec C30 à C32.
//
// Ce que l'outil écrit : des verdicts, des numéros de contrôle, des identifiants de texte (« T12 ») et des endroits
// (« raisons[2].texte »), jamais une valeur du fichier (ni titre, ni ligne, ni raison, ni nom, ni vote). Avec
// `--comptes`, il n'écrit que des nombres : combien de textes, combien de constats par contrôle.
//
// Usage :
//   node outils/controle-textes.ts [fichier …] [--premier-jour AAAA-MM-JJ] [--confirmations fichier]
//                                  [--organes fichier] [--comptes] [--lancement]
//                                  [--entrees fichier] [--inscrire-entrees] [--phrase-fixe "chaîne"]
//                                  [--deplacements T12,T15] [--sautes T35] [--retraits T32] [--apres-retrait T15]
//                                  [--phrase-attendue T12:9,T20:17]
//                                  [--mise-en-ligne AAAA-MM-JJTHH:MM --lot-en-ligne fichier|aucun]
// Sans fichier : `textes/exemple.json`, et le vrai lot s'il est là (`textes/a-ne-pas-ouvrir/lot-test.json`).
// Les confirmations de Contenu sont lues à côté de chaque lot (`confirmations.json`), sauf `--confirmations`.
// Le registre des entrées de C21 (D-162 ; controles-textes.ts, `lireEntrees`) est lu à côté de chaque lot
// (`entrees.json`), sauf `--entrees`. Absent : C21 juge le lot entier, comme avant D-162. Illisible : la même règle, et
// le contrôle échoue, pour qu'on le voie. Avec `--premier-jour`, l'horloge de la machine dit quels textes sont servis
// (leur jour est ouvert) : ils ne sont jamais jugés.
// `--inscrire-entrees` : si le verdict d'un lot `final` est bon (et que tout le contrôle passe), son registre est
// réécrit, une ligne par texte du jour, avec son rang, son rang d'entrée et sa clé de formes. L'inscription demande
// `--premier-jour`, une date valide « AAAA-MM-JJ » (pour savoir ce qui est servi) ; le registre le garde, et un autre
// premier jour est ensuite refusé (C21, « premier jour différent du registre ») ; l'outil écrit combien de textes il tient
// pour servis, et jusqu'à quel rang. Elle échoue si un texte d'un jour ouvert n'a pas de ligne à son rang (à déclarer
// sauté).
// Un premier jour mal donné au socle ne se corrige par aucune option : on efface le registre et on refait le socle,
// avec la valeur exacte du réglage PREMIER_JOUR de l'hébergeur, confirmée par le porteur.
// Pour un premier registre (le socle, Back-end, partie 1), `--phrase-fixe` donne
// la chaîne exacte de la phrase fixe (Contenu), mise en NFC, ou `--phrase-fixe null` si le serveur ne la compte pas ; une
// phrase vide est refusée ; ensuite, la phrase est celle du registre, et ne se change pas ici. Sans `--inscrire-entrees`,
// un registre qui ne suit pas le lot (une ligne manque, ou n'a plus le rang ou la clé du texte) fait échouer : le
// registre part toujours avec le lot. La phrase tapée en ligne de commande reste dans l'historique du shell. Le socle (D-164 point 2) est tout le lot déjà accepté sous la
// règle d'avant, en ligne ou pas encore, et rien d'autre : il se tire une fois, au changement de règle, du lot de travail
// tel qu'il passe ce contrôle sans registre, avec `--phrase-attendue`.
// `--deplacements` : les deux déplacements dispensés de jugement (D-164 point 2), que le registre reconnaît : le
// décalage d'un rang (D-097 point 3) et l'échange où aucun compte de forme ne bouge (D-159 point 3), deux textes déclarés
// qui prennent chacun le rang de l'autre ; leur ligne prend leur nouveau rang, et ils ne sont pas rejugés. Tout autre
// déplacement est refusé ; sans déclaration, un texte déplacé est rejugé. `--sautes` : des textes placés à un rang dont
// le jour s'est ouvert vide (D-075), ou dont le soir, vide, a pu s'annoncer (le gel des soirs vides, D-198 point 7 :
// ce soir, et demain soir quand ce soir a un texte ; l'outil, sans base, accepte jusqu'à deux jours de jeu après celui du
// gel, et l'import tranche) ; ils ne sont ni jugés ni comptés par C21. `--retraits` : des textes qui ne sont plus
// des textes du jour (D-164 point 3) ; leur ligne est retirée, et leur rang reste placé pour la passe (seconde revue,
// D1). `--apres-retrait` : des textes dont le second décalage dans le même sens comble la case d'un retrait urgent
// déclaré dans la même commande (D-166 point 1), par une chaîne de décalages déclarés dans le même sens jusqu'à la case
// (seconde revue, D4) ; Game design relit après coup les fenêtres touchées. Un décalage se compte depuis le rang
// d'entrée, pas depuis la ligne (D-166 point 1, précisé le 26 décembre), et passe la condition de D-166 point 1 (aucune
// fenêtre de la mesure ne passe à un écart de deux, aucun écart de deux ne grandit ; D-170 point 3). L'outil écrit
// chaque déclaration (identifiant seul).
// `--phrase-attendue` : les textes du jour qui portent la phrase fixe d'après le registre de Contenu (identifiant:rang) ;
// toute différence avec ce que reconnaît le serveur fait échouer (D-164 point 2, le socle).
// `--organes` : la copie réduite de l'open data (controles-textes.ts, `Organes`) pour C15 et C22.
// `--lancement` (D-075) : contrôle chaque lot comme s'il portait `"lancement": true` (FORMAT.md, partie 2), sans
// toucher au fichier : Contenu voit, avant la mise sous scellés, ce que donnerait le lot de lancement.
// `--mise-en-ligne` (la répétition, revue de code du soir sans texte, constat 3 ; FORMAT.md, partie 7) : l'heure prévue
// de la mise en ligne, heure de Paris, celle où le serveur démarre et importe ; tout le contrôle se fait à cette heure-là
// (textes servis, gel des soirs vides). Avec `--premier-jour` et `--lot-en-ligne` (le lot que la base sert aujourd'hui,
// ou « aucun » pour une base vide), l'outil rejoue le calcul des textes sautés, sans base : il écrit les textes que
// l'import sauterait à cette heure, et ceux que le registre (après les déclarations de la commande) déclare sautés ; s'ils
// diffèrent, l'import serait refusé (C21), et l'outil échoue. Il échoue aussi pour un texte nouveau posé sur un jour
// ouvert qui a déjà le sien (C30 : un texte ouvert ne se remplace pas), et pour une heure entre 17h15 et 18h05 quand un
// texte a un sort qui dépend de l'heure exacte (`textesALHeurePres`). Les autres refus de C30 et de C32 ne sont pas rejoués. Il écrit
// l'échéance de son résultat (le premier 17h30 ou 18h où il changerait, et ce qu'il faudrait alors déclarer), et avertit
// d'une heure déjà passée. Le calendrier de la base est déduit du lot en ligne, sans les textes que le registre y dit
// sautés à leur rang : un retrait fait en urgence hors de ce lot n'y est pas.
//
// Ce qui fait échouer : un exemple qui ne passe pas les contrôles d'un texte ; un lot `final` qui ne passe pas tous
// les siens. Un lot `provisoire` est seulement décrit : il n'est jamais mis en ligne (C31), et Contenu y travaille
// encore ; le bloquer arrêterait toute mise en ligne du serveur et toute fabrication de l'application.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  comptesDuVerdict, controlerFichierTextes, controlerLot, dateValide, declarer, ecrireEntrees, estBloquant, ligneDuConstat,
  lireConfirmations, lireEntrees, lireOrganes, registreDuLot, textesAPhrase, textesEnRetard, textesSautes, type LecturesDesEntrees, type Organes,
  type RegistreDesEntrees,
} from '../src/serveur/controles-textes.ts';
import { ajouterJours, instantParis, jourDeDateISO, jourDeJeu, partiesParis } from '../src/serveur/horloge.ts';
import {
  jourDeJeuDuRang, jourDuGel, LOT_EN_LIGNE, LOT_LOCAL, NOM_CONFIRMATIONS, NOM_ENTREES, RACINE_DU_JEU, soirFigeVide,
} from '../src/serveur/textes.ts';
import type { FichierTextes } from '../src/contrat.ts';

export type OptionsOutil = {
  readonly fichiers?: readonly string[];
  readonly premierJour?: string | null;
  readonly confirmations?: string | null;
  readonly organes?: string | null;
  /** Vrai : rien que des nombres. */
  readonly comptes?: boolean;
  /** Vrai : chaque lot est contrôlé comme un lot de lancement (`lot.lancement`), le fichier restant tel quel. */
  readonly lancement?: boolean;
  /** Le registre des entrées ; par défaut `entrees.json`, à côté de chaque lot. */
  readonly entrees?: string | null;
  /** Vrai : le registre de chaque lot accepté est préparé (`ResultatOutil.inscriptions`), puis écrit si tout passe. */
  readonly inscrireEntrees?: boolean;
  /** La phrase fixe d'un premier registre (`undefined` : non donnée ; `null` : le serveur ne la compte pas). */
  readonly phraseFixe?: string | null;
  readonly deplacements?: readonly string[];
  readonly sautes?: readonly string[];
  readonly retraits?: readonly string[];
  /** Des textes dont le second décalage dans le même sens comble la case d'un retrait déclaré en même temps (D-166
   *  point 1, précision 2 de Game design ; `declarer`). */
  readonly apresRetrait?: readonly string[];
  /** Les textes à phrase du registre de Contenu (« T12:9 ») ; `undefined` : pas de comparaison. */
  readonly phraseAttendue?: readonly string[];
  /** L'instant du contrôle, pour les textes servis (avec le premier jour) ; par défaut, l'horloge de la machine. */
  readonly maintenant?: Date;
  /** Les lectures de C21 (controles-textes.ts, `LECTURES_DES_ENTREES` par défaut). */
  readonly lectures?: LecturesDesEntrees;
  /** L'heure prévue de la mise en ligne, heure de Paris, « AAAA-MM-JJTHH:MM » (en tête) ; elle remplace `maintenant`. */
  readonly miseEnLigne?: string | null;
  /** Le lot que la base sert aujourd'hui (un chemin), ou « aucun » : une base vide. Avec `miseEnLigne`. */
  readonly lotEnLigne?: string | null;
};

/** `--mise-en-ligne` : « AAAA-MM-JJTHH:MM », heure de Paris ; null si mal écrit. */
export function lireHeureDeMiseEnLigne(texte: string): Date | null {
  const m = /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2})$/.exec(texte);
  if (m === null || !dateValide(m[1] as string) || Number(m[2]) > 23 || Number(m[3]) > 59) return null;
  return instantParis(m[1] as string, Number(m[2]), Number(m[3]));
}

/** Ce que l'import ferait des textes nouveaux à l'heure `quand` (en tête) : ceux qu'il sauterait, et ceux qu'il refuserait
 *  parce que leur jour est ouvert et a déjà son texte (C30 : le texte ouvert quitte le lot ou change de rang, « texte
 *  ouvert retiré » ou « déplacé », à défaut « jour déjà ouvert »). La base sert `enLigne` (null : base
 *  vide), sans les textes que `registre` y dit sautés à leur rang (`textesSautes`). Le même calcul que `importerLot`
 *  (textes.ts), sans base ; les autres refus de C30 et de C32 ne sont pas rejoués. */
function sortsALImport(lot: FichierTextes, enLigne: FichierTextes | null, registre: RegistreDesEntrees | null,
  premierJour: string, quand: Date): { sautes: string[]; surUnJourOuvert: string[] } {
  const g = jourDeJeu(quand);
  const ouvert = (rang: number) => jourDeJeuDuRang(premierJour, rang) <= g;
  const dejaSautes = enLigne !== null && registre !== null ? textesSautes(enLigne, registre) : new Set<string>();
  // Le calendrier de la base : un texte du jour du lot en ligne par rang, sauf ceux que le registre y dit sautés.
  const base = new Map<string, string>();
  for (const t of enLigne?.textes ?? []) {
    if (t.role === 'jour' && !dejaSautes.has(t.id)) base.set(jourDeJeuDuRang(premierJour, t.rang), t.id);
  }
  const jours = lot.textes.filter((t) => t.role === 'jour').map((t) => ({ t, j: jourDeJeuDuRang(premierJour, t.rang) }));
  const sautes: string[] = [];
  const surUnJourOuvert: string[] = [];
  if (base.size > 0) {
    for (const { t, j } of jours) {
      if (base.get(j) === t.id) continue;
      if (base.has(j)) { if (ouvert(t.rang)) surUnJourOuvert.push(t.id); continue; }
      if (ouvert(t.rang) || soirFigeVide(j, (x) => base.has(x), quand)) sautes.push(t.id);
    }
  } else if (registre) {
    const gel = jourDeDateISO(jourDuGel(quand));
    for (const { t, j } of jours) {
      const e = registre.entrees.get(t.id);
      if (e?.saute && e.rang === t.rang && (ouvert(t.rang) || jourDeDateISO(j) - gel <= 2)) sautes.push(t.id);
    }
  }
  return { sautes: sautes.sort(), surUnJourOuvert: surUnJourOuvert.sort() };
}

/** La répétition de l'import (en tête) : les identifiants des textes que l'import sauterait à l'heure `quand`. */
export function repeterLImport(lot: FichierTextes, enLigne: FichierTextes | null, registre: RegistreDesEntrees | null,
  premierJour: string, quand: Date): string[] {
  return sortsALImport(lot, enLigne, registre, premierJour, quand).sautes;
}

/** Les textes nouveaux que l'import refuserait à l'heure `quand` : leur jour est ouvert et la base lui sert déjà un autre
 *  texte (C30 : un texte ouvert ne se remplace pas). */
export function textesSurUnJourOuvert(lot: FichierTextes, enLigne: FichierTextes | null, registre: RegistreDesEntrees | null,
  premierJour: string, quand: Date): string[] {
  return sortsALImport(lot, enLigne, registre, premierJour, quand).surUnJourOuvert;
}

/** Le sort d'un texte à l'import, pour comparer deux heures : sauté, refusé (jour déjà ouvert), ou rien de cela. */
function sortDesTextes(lot: FichierTextes, enLigne: FichierTextes | null, registre: RegistreDesEntrees | null,
  premierJour: string, quand: Date): Map<string, string> {
  const s = sortsALImport(lot, enLigne, registre, premierJour, quand);
  return new Map([...s.sautes.map((id) => [id, 'saute'] as const), ...s.surUnJourOuvert.map((id) => [id, 'refuse'] as const)]);
}

/** Les textes dont le sort dépend de l'heure exacte quand la mise en ligne tombe entre 17h15 et 18h05 : sautés (ou
 *  refusés, leur jour s'ouvrant à 18h) d'un côté de 17h30 ou de 18h, servis de l'autre (FORMAT.md, partie 7 : « jamais
 *  entre 17h15 et 18h05 » pour un tel lot ; D-202 point 3). Vide hors de cette fenêtre. */
export function textesALHeurePres(lot: FichierTextes, enLigne: FichierTextes | null, registre: RegistreDesEntrees | null,
  premierJour: string, quand: Date): string[] {
  const { dateISO, heure, minute } = partiesParis(quand);
  const m = heure * 60 + minute;
  if (m < 17 * 60 + 15 || m >= 18 * 60 + 5) return [];
  const avant = sortDesTextes(lot, enLigne, registre, premierJour, instantParis(dateISO, 17, 15));
  const apres = sortDesTextes(lot, enLigne, registre, premierJour, instantParis(dateISO, 18, 5));
  return [...new Set([...avant.keys(), ...apres.keys()])].filter((id) => avant.get(id) !== apres.get(id)).sort();
}

/** L'échéance de la répétition (revue de code 2, A) : le premier instant après `quand` où l'import ne ferait plus la même
 *  chose, si la mise en ligne glisse jusque-là, et ce qu'il ferait alors. Le résultat ne bouge qu'à 17h30 (le gel avance
 *  d'un jour) et à 18h (un jour s'ouvre) ; null s'il ne bouge plus (aucun texte nouveau, ou tous déjà sautés). */
export function echeanceDeLaRepetition(lot: FichierTextes, enLigne: FichierTextes | null, registre: RegistreDesEntrees | null,
  premierJour: string, quand: Date): { jusquA: Date; sautes: string[]; surUnJourOuvert: string[] } | null {
  const cle = (s: { sautes: string[]; surUnJourOuvert: string[] }) => `${s.sautes.join(',')}|${s.surUnJourOuvert.join(',')}`;
  const ici = cle(sortsALImport(lot, enLigne, registre, premierJour, quand));
  const dernier = Math.max(jourDeDateISO(jourDeJeu(quand)),
    ...lot.textes.filter((t) => t.role === 'jour').map((t) => jourDeDateISO(jourDeJeuDuRang(premierJour, t.rang))));
  const depart = partiesParis(quand).dateISO;
  // Au-delà du dernier jour du lot, plus deux jours (le gel) et un de marge, plus rien ne change.
  for (let k = 0; jourDeDateISO(ajouterJours(depart, k)) <= dernier + 3; k += 1) {
    for (const [h, mn] of [[17, 30], [18, 0]] as const) {
      const t = instantParis(ajouterJours(depart, k), h, mn);
      if (t.getTime() <= quand.getTime()) continue;
      const s = sortsALImport(lot, enLigne, registre, premierJour, t);
      if (cle(s) !== ici) return { jusquA: t, ...s };
    }
  }
  return null;
}

/** Un registre à écrire : son chemin et son contenu. */
export type Inscription = { readonly fichier: string; readonly contenu: string };
export type ResultatOutil = { readonly problemes: string[]; readonly lignes: string[]; readonly inscriptions: Inscription[] };

const chemin = (f: string) => (isAbsolute(f) ? f : join(RACINE_DU_JEU, f));

/** `--lancement` : le lot lu, avec `lot.lancement` mis à vrai en mémoire. Un fichier illisible garde son verdict. */
function commeLancement(octets: Buffer, options: Parameters<typeof controlerLot>[1]) {
  const lu = controlerFichierTextes(octets, options);
  if (lu.lot === null) return lu;
  const brut = JSON.parse(octets.toString('utf8')) as { lot?: unknown };
  if (brut.lot === null || typeof brut.lot !== 'object' || Array.isArray(brut.lot)) return lu;
  return controlerLot({ ...brut, lot: { ...brut.lot, lancement: true } }, options);
}

/** Contrôle chaque fichier ; rend les problèmes (ce qui fait échouer) et les lignes du résumé. */
export function controlerLesTextes(o: OptionsOutil = {}): ResultatOutil {
  const fichiers = o.fichiers && o.fichiers.length > 0 ? o.fichiers.map(chemin)
    : [chemin(LOT_LOCAL), ...(existsSync(chemin(LOT_EN_LIGNE)) ? [chemin(LOT_EN_LIGNE)] : [])];
  const problemes: string[] = [];
  const lignes: string[] = [];
  const inscriptions: Inscription[] = [];
  // Une date mal écrite (« 15-02-2027 », « 2027-02-30 ») ne vaut pas « aucun premier jour » : elle est refusée, et rien
  // n'est contrôlé ni inscrit (seconde revue, D5).
  if (o.premierJour !== undefined && o.premierJour !== null && !dateValide(o.premierJour)) {
    return { problemes: ['textes : --premier-jour n’est pas une date valide (AAAA-MM-JJ)'], lignes, inscriptions };
  }
  // La répétition : l'heure prévue remplace l'horloge de la machine, pour tout le contrôle.
  let miseEnLigne: Date | null = null;
  if (o.miseEnLigne !== undefined && o.miseEnLigne !== null) {
    miseEnLigne = lireHeureDeMiseEnLigne(o.miseEnLigne);
    if (miseEnLigne === null) return { problemes: ['textes : --mise-en-ligne n’est pas une heure valide (AAAA-MM-JJTHH:MM, heure de Paris)'], lignes, inscriptions };
    if (!o.lotEnLigne || o.premierJour === undefined || o.premierJour === null) {
      return { problemes: ['textes : --mise-en-ligne demande --premier-jour et --lot-en-ligne (le lot que sert la base, ou « aucun »)'], lignes, inscriptions };
    }
  }
  const maintenant = miseEnLigne ?? o.maintenant ?? new Date();
  let organes: Organes | null = null;
  if (o.organes) {
    organes = existsSync(chemin(o.organes)) ? lireOrganes(readFileSync(chemin(o.organes))) : null;
    if (organes === null) problemes.push('textes : copie de l’open data illisible (--organes)');
  }
  for (const f of fichiers) {
    const rel = relative(RACINE_DU_JEU, f);
    const nom = rel === '' || rel.startsWith('..') ? f : rel;
    if (!existsSync(f)) { problemes.push(`textes, ${nom} : fichier introuvable`); continue; }
    const fConf = o.confirmations ? chemin(o.confirmations) : join(dirname(f), NOM_CONFIRMATIONS);
    const confirmations = existsSync(fConf) ? lireConfirmations(readFileSync(fConf)) : new Set<string>();
    if (confirmations === null) problemes.push(`textes, ${nom} : confirmations illisibles`);
    // Le registre des entrées (C21), et ce que Contenu déclare.
    const fEntrees = o.entrees ? chemin(o.entrees) : join(dirname(f), NOM_ENTREES);
    let entrees: RegistreDesEntrees | null | undefined = existsSync(fEntrees) ? lireEntrees(readFileSync(fEntrees)) : undefined;
    if (entrees === null) problemes.push(`textes, ${nom} : registre des entrées illisible`);
    const premierJour = o.premierJour ?? null;
    // La phrase donnée ici, en NFC ; une chaîne vide ou faite d'espaces est refusée plus bas (revue, B1).
    const phraseDonnee = typeof o.phraseFixe === 'string' ? (o.phraseFixe.trim() === '' ? '' : o.phraseFixe.normalize('NFC')) : o.phraseFixe;
    const jourDeJeuImport = premierJour === null ? null : jourDeJeu(maintenant);
    const ouvert = (rang: number) => premierJour !== null && jourDeJeuImport !== null && jourDeJeuDuRang(premierJour, rang) <= jourDeJeuImport;
    const declarations = (o.deplacements?.length ?? 0) + (o.sautes?.length ?? 0) + (o.retraits?.length ?? 0) + (o.apresRetrait?.length ?? 0);
    if (declarations > 0) {
      const lu = controlerFichierTextes(readFileSync(f)).lot;
      if (!entrees || lu === null) problemes.push(`textes, ${nom} : des déclarations sans registre des entrées lisible`);
      else {
        const d = declarer(entrees, lu, {
          deplacements: o.deplacements ?? [], sautes: o.sautes ?? [], retraits: o.retraits ?? [], apresRetrait: o.apresRetrait ?? [],
        }, ouvert);
        problemes.push(...d.refus.map((x) => `textes, ${nom} : ${o.comptes ? 'déclaration refusée' : x}`));
        entrees = d.registre;
        // Pour départager la condition de D-166 point 1 et sa variante stricte : rien n'en dépend ici.
        if (d.stricte.length > 0) {
          lignes.push(o.comptes ? `  Entrées : la variante stricte refuserait ${d.stricte.length} décalages.`
            : `  Entrées : la variante stricte refuserait les décalages [${d.stricte.join(', ')}].`);
        }
        const n = (l?: readonly string[]) => l?.length ?? 0;
        const ids = (l?: readonly string[]) => `[${(l ?? []).join(', ')}]`;
        lignes.push(o.comptes
          ? `  Entrées : ${n(o.deplacements)} déplacements, ${n(o.apresRetrait)} après un retrait, ${n(o.sautes)} textes sautés et ${n(o.retraits)} retraits déclarés.`
          : `  Entrées : déplacements déclarés ${ids(o.deplacements)}, après un retrait ${ids(o.apresRetrait)}, textes sautés déclarés `
            + `${ids(o.sautes)}, retraits déclarés ${ids(o.retraits)}.`);
      }
    }
    const options = {
      confirmations: confirmations ?? new Set<string>(), premierJour, organes, entrees,
      jourDeJeuImport,
      // Le gel des soirs vides (D-198 point 7) : un texte peut être déclaré sauté jusqu'à deux jours de jeu après celui
      // du gel ; l'import tranche avec la base.
      jourDuGel: premierJour === null ? null : jourDuGel(maintenant),
      ...(o.lectures ? { lectures: o.lectures } : {}),
    };
    const v = o.lancement ? commeLancement(readFileSync(f), options) : controlerFichierTextes(readFileSync(f), options);
    const etat = v.lot === null ? 'illisible' : v.lot.lot.exemple ? 'exemple' : v.lot.lot.etat;
    const bloquants = v.constats.filter(estBloquant);
    const { textes, parControle } = comptesDuVerdict(v);
    lignes.push(`Textes, ${nom} (${etat}${o.lancement ? ', comme lot de lancement' : ''}) : ${textes} textes, ${v.ok ? 'OK' : `ÉCHEC, ${bloquants.length} constats bloquants`}.`);
    for (const [ctrl, n] of [...parControle].sort((a, b) => Number(a[0].slice(1)) - Number(b[0].slice(1)))) {
      const morceaux = [n.bloquants && `${n.bloquants} bloquants`, n.aConfirmer && `${n.aConfirmer} à confirmer`,
        n.confirmes && `${n.confirmes} confirmés`, n.notes && `${n.notes} notes`].filter(Boolean);
      lignes.push(`  ${ctrl} : ${morceaux.join(', ')}`);
    }
    if (!o.comptes) for (const x of v.constats) lignes.push(`    ${ligneDuConstat(x)}`);
    const exigeant = v.lot === null || v.lot.lot.exemple || v.lot.lot.etat === 'final';
    if (!v.ok && exigeant) {
      problemes.push(o.comptes ? `textes, ${nom} : ${bloquants.length} constats bloquants`
        : `textes, ${nom} :\n    ${bloquants.map(ligneDuConstat).join('\n    ')}`);
    }
    if (!v.ok && !exigeant) lignes.push('  Lot provisoire : sans effet sur le contrôle du code (un lot provisoire ne part jamais en ligne, C31).');
    // Ce que l'outil tient pour servi, en nombres, pour que la procédure le vérifie (seconde revue, D6).
    if (premierJour !== null && v.lot !== null && !v.lot.lot.exemple) {
      const sautes = entrees ? textesSautes(v.lot, entrees) : new Set<string>();
      const ouverts = v.lot.textes.filter((t) => t.role === 'jour' && ouvert(t.rang));
      const servis = ouverts.filter((t) => !sautes.has(t.id)).length;
      lignes.push(`  Servis : ${servis} textes tenus pour servis, jusqu’au rang ${Math.max(0, ...ouverts.map((t) => t.rang))}, `
        + `et ${ouverts.length - servis} textes sautés, au premier jour donné et à l’heure du contrôle.`);
    }
    // La répétition de l'import, à l'heure prévue (en tête). Le registre est celui que l'import recevra : après les
    // déclarations de cette commande (revue de code 2, B).
    if (miseEnLigne !== null && premierJour !== null && v.lot !== null && !v.lot.lot.exemple) {
      const fEnLigne = o.lotEnLigne === 'aucun' ? null : chemin(o.lotEnLigne as string);
      const enLigne = fEnLigne === null ? null : existsSync(fEnLigne) ? controlerFichierTextes(readFileSync(fEnLigne)).lot : null;
      if (fEnLigne !== null && enLigne === null) problemes.push(`textes, ${nom} : lot en ligne introuvable ou illisible (--lot-en-ligne)`);
      else {
        const registre = entrees ?? null;
        const attendus = repeterLImport(v.lot, enLigne, registre, premierJour, miseEnLigne);
        const declares = [...(entrees ? textesSautes(v.lot, entrees) : new Set<string>())].sort();
        const { dateISO } = partiesParis(miseEnLigne);
        const heure = (o.miseEnLigne as string).slice(11);
        const liste = (l: readonly string[]) => `[${l.join(', ')}]`;
        lignes.push(o.comptes
          ? `  Mise en ligne prévue le ${dateISO} à ${heure} : ${attendus.length} textes sautés attendus, ${declares.length} déclarés au registre.`
          : `  Mise en ligne prévue le ${dateISO} à ${heure} (heure de Paris) : textes sautés attendus ${liste(attendus)}, `
            + `déclarés au registre ${liste(declares)}.`);
        // Une heure déjà passée est sans doute une faute de frappe sur la date (revue de code 2, D).
        if (miseEnLigne.getTime() < (o.maintenant ?? new Date()).getTime()) {
          lignes.push('  Attention : l’heure prévue est déjà passée ; vérifier la date de --mise-en-ligne.');
        }
        // Jusqu'à quand ce résultat vaut, si la mise en ligne glisse (revue de code 2, A).
        const e = echeanceDeLaRepetition(v.lot, enLigne, registre, premierJour, miseEnLigne);
        if (e === null) lignes.push('  Échéance : aucune ; ce résultat ne change pas si la mise en ligne glisse.');
        else {
          const quand = partiesParis(e.jusquA);
          const a = `${quand.dateISO} à ${String(quand.heure).padStart(2, '0')}h${String(quand.minute).padStart(2, '0')}`;
          const refus = e.surUnJourOuvert.length === 0 ? ''
            : o.comptes ? `, et ${e.surUnJourOuvert.length} textes qui remplacent un texte déjà ouvert (refus, C30)`
              : `, et l’import serait refusé : ${liste(e.surUnJourOuvert)} remplace un texte déjà ouvert (C30)`;
          lignes.push(o.comptes
            ? `  Échéance : ce résultat vaut jusqu’au ${a} ; au-delà, ${e.sautes.length} textes sautés attendus${refus}.`
            : `  Échéance : ce résultat vaut jusqu’au ${a} ; au-delà, déclarer ${liste(e.sautes)}${refus} ; répéter à la nouvelle heure.`);
        }
        if (entrees && attendus.join(',') !== declares.join(',')) {
          problemes.push(o.comptes ? `textes, ${nom} : à l’heure prévue, l’import serait refusé (C21, les textes sautés)`
            : `textes, ${nom} : à l’heure prévue, l’import serait refusé (C21) : sautés attendus ${liste(attendus)}, déclarés ${liste(declares)} ; déclarer (--sautes) ou changer l’heure`);
        }
        // Un texte nouveau sur un jour ouvert qui a déjà le sien : l'import refuse le lot (C30 ; revue de code 2, D).
        const surUnJourOuvert = textesSurUnJourOuvert(v.lot, enLigne, registre, premierJour, miseEnLigne);
        if (surUnJourOuvert.length > 0) {
          problemes.push(o.comptes ? `textes, ${nom} : à l’heure prévue, l’import serait refusé (C30), ${surUnJourOuvert.length} textes remplacent un texte déjà ouvert`
            : `textes, ${nom} : à l’heure prévue, l’import serait refusé (C30) : ${liste(surUnJourOuvert)} remplace un texte déjà ouvert`);
        }
        const aLHeurePres = textesALHeurePres(v.lot, enLigne, registre, premierJour, miseEnLigne);
        if (aLHeurePres.length > 0) {
          problemes.push(o.comptes ? `textes, ${nom} : mise en ligne entre 17h15 et 18h05, ${aLHeurePres.length} textes dont le sort dépend de l’heure exacte`
            : `textes, ${nom} : mise en ligne entre 17h15 et 18h05, avec des textes dont le sort dépend de l’heure exacte ${liste(aLHeurePres)} : choisir une autre heure`);
        }
      }
    }
    if (v.lot !== null && !v.lot.lot.exemple) {
      lignes.push(entrees ? `  Entrées : registre lu, ${entrees.entrees.size} lignes ; C21 juge les textes qui entrent.`
        : entrees === null ? '  Entrées : registre illisible ; C21 juge le lot entier.' : '  Entrées : aucun registre ; C21 juge le lot entier.');
    }
    if (o.phraseAttendue !== undefined && v.lot !== null && !v.lot.lot.exemple) {
      const phrase = entrees ? entrees.phraseFixe : phraseDonnee;
      if (typeof phrase !== 'string' || phrase === '') problemes.push(`textes, ${nom} : --phrase-attendue sans phrase fixe (registre ou --phrase-fixe)`);
      else {
        const trouves = new Set(textesAPhrase(v.lot, phrase));
        const attendus = new Set(o.phraseAttendue);
        const enTrop = [...trouves].filter((x) => !attendus.has(x));
        const manquants = [...attendus].filter((x) => !trouves.has(x));
        if (enTrop.length + manquants.length === 0) lignes.push(`  Phrase fixe : ${trouves.size} textes la portent, les mêmes, aux mêmes rangs, que le registre de Contenu.`);
        else {
          problemes.push(o.comptes ? `textes, ${nom} : phrase fixe, ${enTrop.length} textes de plus et ${manquants.length} de moins que le registre de Contenu`
            : `textes, ${nom} : phrase fixe, en plus [${enTrop.join(', ')}], en moins [${manquants.join(', ')}] par rapport au registre de Contenu`);
        }
      }
    }
    // Un registre qui ne suit pas le lot (une ligne manque, ou n'a plus le rang ou la clé du texte) : sans inscription,
    // l'outil échoue. Le registre part toujours avec le lot ; sinon un texte servi pourrait n'avoir jamais eu sa ligne,
    // et ressembler à un texte sauté (revue, B2).
    // L'import refuse le même lot (seconde revue, D7 ; `textesEnRetard`).
    if (entrees && !o.inscrireEntrees && v.lot !== null && !v.lot.lot.exemple && v.lot.lot.etat === 'final') {
      const enRetard = textesEnRetard(v.lot, entrees).length;
      if (enRetard > 0) problemes.push(`textes, ${nom} : registre des entrées pas à jour, ${enRetard} textes (relancer avec --inscrire-entrees)`);
    }
    if (o.inscrireEntrees && v.lot !== null && !v.lot.lot.exemple) {
      const phrase = entrees ? entrees.phraseFixe : phraseDonnee;
      if (phraseDonnee === '') {
        problemes.push(`textes, ${nom} : phrase fixe vide ou absente (--phrase-fixe "chaîne", ou --phrase-fixe null)`);
      } else if (entrees && phraseDonnee !== undefined && phraseDonnee !== entrees.phraseFixe) {
        problemes.push(`textes, ${nom} : la phrase fixe du registre ne se change pas ici`);
      } else if (phrase === undefined) {
        problemes.push(`textes, ${nom} : un premier registre demande la phrase fixe (--phrase-fixe)`);
      } else if (o.lancement) {
        problemes.push(`textes, ${nom} : aucune inscription avec --lancement (le fichier n'est pas celui contrôlé)`);
      } else if (v.lot.lot.etat !== 'final') {
        problemes.push(`textes, ${nom} : aucune inscription d'un lot provisoire (une fiche en attente n'entre qu'une fois acceptée)`);
      } else if (premierJour === null) {
        problemes.push(`textes, ${nom} : l'inscription demande --premier-jour, pour savoir quels textes sont servis et le garder au registre`);
      } else if (v.constats.some((x) => x.motif === 'jour ouvert sans ligne')) {
        problemes.push(`textes, ${nom} : un texte d'un jour ouvert n'a pas de ligne à son rang : à déclarer sauté (--sautes), rien n'est inscrit`);
      } else {
        const r = registreDuLot(v, { phraseFixe: phrase, premierJour }, entrees ?? null, ouvert);
        if (r === null) lignes.push('  Entrées : verdict en échec, rien à inscrire.');
        else {
          inscriptions.push({ fichier: fEntrees, contenu: ecrireEntrees(r) });
          lignes.push(`  Entrées : ${r.entrees.size} lignes à inscrire, si tout le contrôle passe.`);
        }
      }
    }
  }
  return { problemes, lignes, inscriptions };
}

/** Écrit les registres préparés par `controlerLesTextes` : à n'appeler que si le contrôle n'a aucun problème. */
export function ecrireLesInscriptions(r: ResultatOutil): number {
  if (r.problemes.length > 0) return 0;
  for (const i of r.inscriptions) writeFileSync(i.fichier, i.contenu);
  return r.inscriptions.length;
}

/** Les options de la ligne de commande (cet outil, et `npm run controle`, outils/controle.ts). */
export function optionsDeLaLigne(args: readonly string[]): OptionsOutil {
  const valeur = (nom: string): string | null => { const i = args.indexOf(nom); return i >= 0 ? (args[i + 1] ?? null) : null; };
  const avecValeur = new Set(['--premier-jour', '--confirmations', '--organes', '--entrees', '--phrase-fixe', '--deplacements', '--sautes',
    '--retraits', '--apres-retrait', '--phrase-attendue', '--mise-en-ligne', '--lot-en-ligne']);
  const liste = (nom: string): string[] => (valeur(nom) ?? '').split(',').map((x) => x.trim()).filter((x) => x !== '');
  // Une phrase fixe absente (rien après l'option, ou une autre option) ou vide vaut '' : l'outil la refuse. En NFC.
  const brute = valeur('--phrase-fixe');
  const phrase = brute === null || brute.startsWith('--') ? '' : brute.normalize('NFC');
  // Un premier jour absent après l'option vaut '' : l'outil le refuse, comme toute date mal écrite (seconde revue, D5).
  const premierJour = args.includes('--premier-jour') ? (valeur('--premier-jour') ?? '') : null;
  return {
    fichiers: args.filter((a, i) => !a.startsWith('--') && !avecValeur.has(args[i - 1] ?? '')),
    premierJour, confirmations: valeur('--confirmations'), organes: valeur('--organes'),
    comptes: args.includes('--comptes'), lancement: args.includes('--lancement'),
    entrees: valeur('--entrees'), inscrireEntrees: args.includes('--inscrire-entrees'),
    ...(args.includes('--phrase-fixe') ? { phraseFixe: phrase === 'null' ? null : phrase } : {}),
    deplacements: liste('--deplacements'), sautes: liste('--sautes'), retraits: liste('--retraits'), apresRetrait: liste('--apres-retrait'),
    ...(args.includes('--phrase-attendue') ? { phraseAttendue: liste('--phrase-attendue') } : {}),
    ...(args.includes('--mise-en-ligne') ? { miseEnLigne: valeur('--mise-en-ligne') ?? '', lotEnLigne: valeur('--lot-en-ligne') } : {}),
  };
}

if (process.argv[1] !== undefined && fileURLToPath(import.meta.url) === process.argv[1]) {
  const r = controlerLesTextes(optionsDeLaLigne(process.argv.slice(2)));
  process.stdout.write(r.lignes.join('\n') + '\n');
  if (r.problemes.length > 0) {
    process.stdout.write('Contrôle des textes : ÉCHEC\n- ' + r.problemes.join('\n- ') + '\n');
    if (r.inscriptions.length > 0) process.stdout.write('Entrées : rien n’est inscrit.\n');
    process.exit(1);
  }
  const n = ecrireLesInscriptions(r);
  if (n > 0) process.stdout.write(`Entrées : ${n} registres inscrits.\n`);
  process.stdout.write('Contrôle des textes : OK\n');
}

// Les cas communs de C21 avec le registre des entrées (D-162 ; D-170 ; Back-end, `textes-formes-a-l-entree-backend.md`,
// test 15).
// Chaque cas est un lot inventé (outils/lot-invente.ts), un registre, des réglages et le verdict de C21 attendu, écrit à
// la main et compté fenêtre par fenêtre dans le commentaire du cas. Les tests du serveur les rejouent
// (tests/socle/textes-entrees-sans-base.test.ts) ; le fichier JSON qu'en tire cet outil sert aux outils Python de
// Contenu, qui doivent rendre les mêmes verdicts et les mêmes clés de formes.
//
// Usage : node outils/cas-communs-c21.ts [sortie.json]   (par défaut tests/socle/c21-cas-communs.json)
//
// Rien d'un vrai lot : la phrase fixe des cas est inventée (`PHRASE_INVENTEE`), la vraie vient du registre de Contenu.
// Dans le lot inventé, le texte du jour de rang r a l'identifiant T(r + 3) ; un rang impair est adopté, un rang pair
// rejeté ; le premier mot du titre tourne sur sept mots, chacun adopté et rejeté à parts égales. Les cas posent le mot
// « Tramways » sur quelques rangs pour fabriquer une forme hors bornes.

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { FichierTextes, TexteDuLot } from '../src/contrat.ts';
import {
  cleDeFormes, controlerLot, declarer, ecartsMaximaux, ecrireEntrees, empreinteDuTexte, lireEntrees, textesSautes, type Constat,
  type EntreeDuRegistre, type LecturesDesEntrees, type RegistreDesEntrees,
} from '../src/serveur/controles-textes.ts';
import { ajouterJours, instantParis, jourDeJeu } from '../src/serveur/horloge.ts';
import { jourDeJeuDuRang, jourDuGel, RACINE_DU_JEU } from '../src/serveur/textes.ts';
import { lotDeLancement, lotInvente } from './lot-invente.ts';

export const P = '2027-02-15';
/** Une phrase fixe inventée : la vraie n'entre jamais dans le code ni dans les tests. */
export const PHRASE_INVENTEE = "Cette mesure inventée retirerait tout l'article de l'essai.";
export const FICHIER_DES_CAS = join(RACINE_DU_JEU, 'tests', 'socle', 'c21-cas-communs.json');
const COMPLET = lotInvente({ premierJour: P });

export const idDuRang = (rang: number): string => `T${String(rang + 3).padStart(2, '0')}`;

/** Les déclarations de Contenu, comme les options de l'outil (`--deplacements`, `--apres-retrait`, `--sautes`,
 *  `--retraits`). */
export type Declarations = {
  readonly deplacements: readonly string[]; readonly apresRetrait: readonly string[]; readonly sautes: readonly string[];
  readonly retraits: readonly string[];
};
/** Les déclarations d'un cas (seconde revue, D2) : le registre d'avant la passe (le texte du fichier), les déclarations,
 *  et ce qu'en tire `declarer` : ses refus, la variante stricte, les rangs retirés qui restent placés. */
export type DeclarationsDuCas = {
  readonly avant: string; readonly declarees: Declarations; readonly refus: readonly string[]; readonly stricte: readonly string[];
  readonly rangsRetires: readonly number[];
};

/** Un cas : le lot, le texte du registre que lit C21 (`null` : pas de registre ; avec des déclarations, celui qui sort de
 *  `declarer`, tel qu'il s'écrit), les réglages, et les constats de C21 attendus, chacun écrit
 *  « sorte|texte|endroit|motif » (texte vide pour un constat sur le lot), dans l'ordre où C21 les rend. */
export type Cas = {
  readonly nom: string;
  readonly explication: string;
  readonly jours: number;
  readonly reserves: number;
  readonly lot: FichierTextes;
  readonly entrees: string | null;
  readonly declarations: DeclarationsDuCas | null;
  readonly premierJour: string;
  readonly jourDeJeuImport: string | null;
  /** Le jour de jeu du gel des soirs vides (D-198 point 7 ; controles-textes.ts, `OptionsControle.jourDuGel`) ; absent :
   *  la règle d'avant, un texte sauté doit avoir son jour ouvert. */
  readonly jourDuGel?: string;
  readonly lectures?: LecturesDesEntrees;
  readonly attendu: readonly string[];
};

/** Les jours ouverts au jour de jeu de l'import, comme les compte l'outil (outils/controle-textes.ts). */
export const ouvertAu = (premierJour: string, jourDeJeuImport: string | null) => (rang: number): boolean =>
  jourDeJeuImport !== null && jourDeJeuDuRang(premierJour, rang) <= jourDeJeuImport;

/** Le registre que lit C21 pour un cas : avec des déclarations, celui que rend `declarer` appliqué au registre d'avant,
 *  comme le fait l'outil ; sinon celui du cas. */
export function registreDuCas(lot: FichierTextes, entrees: string | null,
  o: { readonly premierJour: string; readonly jourDeJeuImport: string | null; readonly declarations?: DeclarationsDuCas | null }) {
  if (o.declarations) {
    const avant = lireEntrees(Buffer.from(o.declarations.avant));
    if (avant === null) throw new Error('registre d’avant les déclarations illisible');
    return declarer(avant, lot, o.declarations.declarees, ouvertAu(o.premierJour, o.jourDeJeuImport));
  }
  return { registre: entrees === null ? null : lireEntrees(Buffer.from(entrees)), refus: [], stricte: [] };
}

/** Un constat de C21, comme les cas l'écrivent. */
export const ecrit = (x: Constat): string => `${x.sorte}|${x.texte ?? ''}|${x.ou ?? ''}|${x.motif}`;
const bloque = (rang: number, sorte: string, fenetre: number): string =>
  `bloquant|${idDuRang(rang)}|${sorte}:fenetre:${fenetre}|forme qui annonce le vote`;
const vieillie = (sorte: string, fenetre: number): string => `note||${sorte}:fenetre:${fenetre}|forme vieillie`;
/** La note d'un texte inscrit qui a changé, rejugé (D-164 point 2) ; `rang` : son rang a changé, sinon sa clé. */
const rejugee = (id: string, ou: 'rang' | 'cle'): string => `note|${id}|entrees:${ou}|entrée rejugée`;
/** La note d'un écart de deux textes ou plus (D-164 point 5 ; D-166 point 2), à la première fenêtre de l'écart maximal. */
const ecartDeDeux = (sorte: string, fenetre: number, ecart: number): string =>
  `note||${sorte}:fenetre:${fenetre}:ecart:${ecart}|écart de deux textes ou plus`;
const TITRE = 'premier mot du titre';

type Lot = { -readonly [K in keyof FichierTextes]: any };
function muter(lot: FichierTextes, f: (l: Lot) => void): FichierTextes {
  const copie = structuredClone(lot) as any;
  f(copie);
  for (const t of copie.textes) t.empreinte = empreinteDuTexte(t);
  return copie as FichierTextes;
}
const jour = (l: Lot, rang: number): any => l.textes.find((t: any) => t.role === 'jour' && t.rang === rang);
const parId = (l: Lot, id: string): any => l.textes.find((t: any) => t.id === id);
/** Le premier mot du titre devient « Tramways » (l'issue reste celle du rang). */
const tramways = (l: Lot, ...rangs: number[]) => { for (const r of rangs) jour(l, r).titre = `Tramways de l'essai numéro ${r}`; };
/** Un texte qui porte « Tramways » et l'issue voulue : un amendement, pour que l'objet « texte » garde ses parts. */
function amendement(l: Lot, rang: number, issue: 'adopte' | 'rejete', mot = 'Tramways'): void {
  const t = jour(l, rang);
  t.titre = `${mot} de l'essai numéro ${rang}`;
  Object.assign(t.vote, { objet: 'amendement', issue, etape: issue === 'adopte' ? 'navette' : 'aucune', suite: null, rejetDeProcedure: false });
}
const base = (jours: number, reserves = 0): FichierTextes => lotDeLancement(COMPLET, jours, { reserves });

/** Un registre où les textes du jour jusqu'au rang `jusquA` sont entrés, chacun avec sa clé de formes. */
export function registreDe(lot: FichierTextes, jusquA: number, phrase: string | null = PHRASE_INVENTEE,
  o: { readonly sans?: readonly string[]; readonly en_plus?: readonly EntreeDuRegistre[] } = {}): RegistreDesEntrees {
  const entrees = new Map<string, EntreeDuRegistre>();
  for (const t of lot.textes.filter((x) => x.role === 'jour' && x.rang <= jusquA).sort((a, b) => a.rang - b.rang)) {
    if (o.sans?.includes(t.id)) continue;
    entrees.set(t.id, { id: t.id, rang: t.rang, rangEntree: t.rang, cle: cleDeFormes(t, phrase), saute: false });
  }
  for (const e of o.en_plus ?? []) entrees.set(e.id, e);
  return { phraseFixe: phrase, premierJour: P, entrees };
}

/** Le lot de la fenêtre vieillie (cas 2) : « Tramways » aux rangs 1 (A), 2 (R), 3 (A), 4 (R) et 6 (R). La fenêtre
 *  [1..28] compte 2 adoptés pour 3 rejetés ; la fenêtre [2..29] n'a plus que 1 pour 3 : elle est vieillie. */
export const lotVieilli = (jours: number, reserves = 0): FichierTextes => muter(base(jours, reserves), (l) => tramways(l, 1, 2, 3, 4, 6));

const apres18h = (jourCivil: string): string => jourDeJeu(instantParis(jourCivil, 18, 5));
const avant18h = (jourCivil: string): string => jourDeJeu(new Date(instantParis(jourCivil, 17, 59).getTime() + 59_000));

export function casCommuns(): Cas[] {
  const cas: Cas[] = [];
  // Un cas avec des déclarations donne le registre d'avant (`avant`) et les déclarations ; le registre que lit C21 en est
  // tiré par `declarer`, comme dans l'outil.
  const ajouter = (c: Omit<Cas, 'jours' | 'reserves' | 'premierJour' | 'jourDeJeuImport' | 'entrees' | 'declarations'> & {
    readonly reserves?: number; readonly jourDeJeuImport?: string | null;
  } & ({ readonly entrees: RegistreDesEntrees | string | null } | { readonly avant: RegistreDesEntrees; readonly declarees: Partial<Declarations> })) => {
    const { reserves, jourDeJeuImport, ...reste } = c;
    const commun = {
      jours: c.lot.textes.filter((t) => t.role === 'jour').length, reserves: reserves ?? 0, premierJour: P, jourDeJeuImport: jourDeJeuImport ?? null,
    };
    if ('entrees' in reste) {
      const { entrees, ...r } = reste;
      cas.push({ ...r, ...commun, declarations: null, entrees: entrees === null || typeof entrees === 'string' ? entrees : ecrireEntrees(entrees) });
      return;
    }
    const { avant, declarees, ...r } = reste;
    const toutes: Declarations = {
      deplacements: declarees.deplacements ?? [], apresRetrait: declarees.apresRetrait ?? [], sautes: declarees.sautes ?? [],
      retraits: declarees.retraits ?? [],
    };
    const d = declarer(avant, c.lot, toutes, ouvertAu(P, commun.jourDeJeuImport));
    cas.push({
      ...r, ...commun, entrees: ecrireEntrees(d.registre),
      declarations: {
        avant: ecrireEntrees(avant), declarees: toutes, refus: d.refus, stricte: d.stricte,
        rangsRetires: [...(d.registre.rangsRetires ?? [])].sort((a, b) => a - b),
      },
    });
  };

  // 2. La fenêtre vieillie.
  const l29v = lotVieilli(29);
  ajouter({
    nom: '2-fenetre-vieillie', lot: l29v, entrees: registreDe(l29v, 28),
    explication: 'T32 (rang 29) entre sans porter « Tramways » : il passe. La fenêtre [2..29] (1 A pour 3 R) donne une note.',
    attendu: [vieillie(TITRE, 2)],
  });
  ajouter({
    nom: '2-sans-registre', lot: l29v, entrees: null,
    explication: 'Le même lot sans registre : la règle sur le lot entier le refuse, à la fenêtre [2..29].',
    attendu: ['bloquant||premier mot du titre:fenetre:2|forme qui annonce le vote'],
  });

  // 3. Le frein : « Tramways » à 3 (A) et à 2, 4, 6, 8, 10 (R) ; rangs 1 à 28 entrés.
  const frein = (issue: 'adopte' | 'rejete') => muter(base(29), (l) => { tramways(l, 2, 3, 4, 6, 8, 10); amendement(l, 29, issue); });
  const f1 = frein('rejete');
  ajouter({
    nom: '3-frein-cote-en-exces', lot: f1, entrees: registreDe(f1, 28),
    explication: 'T32 rejeté : [2..29] compte, avec lui, 1 A pour 6 R ; il est du côté en excès : bloqué. [1..28] est en écart sans entrée : note. [2..29], avec lui, a un écart de deux (minimum 3 sur 7, côté le moins nombreux 1).',
    attendu: [bloque(29, TITRE, 2), vieillie(TITRE, 1), ecartDeDeux(TITRE, 2, 2)],
  });
  const f2 = frein('adopte');
  ajouter({
    nom: '3-frein-cote-qui-manque', lot: f2, entrees: registreDe(f2, 28),
    explication: 'T32 adopté : [2..29] compte, avec lui, 2 A pour 5 R, sous le tiers, mais la part des adoptés monte (1/6 à 2/7) : il passe.',
    attendu: [vieillie(TITRE, 1)],
  });

  // 4. Le seuil.
  const s2 = muter(base(29), (l) => { tramways(l, 2); amendement(l, 29, 'rejete'); });
  ajouter({
    nom: '4-seuil-deux-occurrences', lot: s2, entrees: registreDe(s2, 28),
    explication: '« Tramways » à 2 (R) et T32 (R) : deux occurrences avec lui, rien n’est exigé.', attendu: [],
  });
  const s3 = muter(base(29), (l) => { tramways(l, 2, 4); amendement(l, 29, 'rejete'); });
  ajouter({
    nom: '4-seuil-trois-occurrences', lot: s3, entrees: registreDe(s3, 28),
    explication: '« Tramways » à 2 et 4 (R) et T32 (R) : trois rejetés sur trois, bloqué à [2..29].', attendu: [bloque(29, TITRE, 2)],
  });

  // 5. Le tiers exact.
  const t1 = muter(base(29), (l) => { tramways(l, 2, 3); amendement(l, 29, 'rejete'); });
  ajouter({
    nom: '5-tiers-exact', lot: t1, entrees: registreDe(t1, 28),
    explication: '« Tramways » à 2 (R), 3 (A) et T32 (R) : 1 A sur 3, un tiers exact, qui passe.', attendu: [],
  });
  const t2 = muter(base(29), (l) => { tramways(l, 2, 3, 4); amendement(l, 29, 'rejete'); });
  ajouter({
    nom: '5-sous-le-tiers', lot: t2, entrees: registreDe(t2, 28),
    explication: '« Tramways » à 2 (R), 3 (A), 4 (R) et T32 (R) : 1 A sur 4, bloqué à [2..29].', attendu: [bloque(29, TITRE, 2)],
  });

  // 6. Une fenêtre qui finit après le dernier rang (D-159 point 2, modifié par D-170 point 2).
  const d6 = muter(base(32), (l) => { tramways(l, 5, 7, 12, 14); amendement(l, 32, 'rejete'); });
  ajouter({
    nom: '6-fenetre-apres-le-dernier-rang', lot: d6, entrees: registreDe(d6, 31),
    explication: 'T35 (rang 32, R) entre à la fin du lot : seule la fenêtre complète qui finit à son rang est jugée, [5..32], qui passe (2 A pour 3 R avec lui). [6..33], qui finit après le dernier rang écrit et compterait 1 A pour 3 R, n’est pas jugée (D-170 point 2) ; la mesure la lit : écart de un, pas de note.',
    attendu: [],
  });
  ajouter({
    nom: '6-sans-registre', lot: d6, entrees: null,
    explication: 'Le même lot sans registre : la règle sur le lot entier ne voit que [5..32], qui passe.', attendu: [],
  });

  // 7. Un texte entré n'est jamais rejugé.
  ajouter({
    nom: '7-entre-jamais-rejuge', lot: l29v, entrees: registreDe(l29v, 29),
    explication: 'Tous les textes sont entrés : aucun n’est jugé ; la fenêtre vieillie [2..29] donne sa note.', attendu: [vieillie(TITRE, 2)],
  });
  ajouter({
    nom: '7-ligne-retiree', lot: l29v, entrees: registreDe(l29v, 29, PHRASE_INVENTEE, { sans: [idDuRang(6)] }),
    explication: 'Sans sa ligne, T09 (rang 6, « Tramways », R) est jugé : [2..29] compte 1 A pour 3 R, bloqué.',
    attendu: [bloque(6, TITRE, 2)],
  });

  // 8. Ce qui fait rejuger un texte, et ce qui ne le fait pas.
  const r29 = registreDe(l29v, 29);
  const echange = muter(l29v, (l) => { parId(l, idDuRang(6)).rang = 8; parId(l, idDuRang(8)).rang = 6; });
  ajouter({
    nom: '8-rang-change', lot: echange, entrees: r29,
    explication: 'T09 (« Tramways », R) et T11 échangent les rangs 6 et 8 : tous deux sont rejugés, et signalés ; T09 au rang 8 est bloqué à [2..29].',
    attendu: [rejugee(idDuRang(8), 'rang'), rejugee(idDuRang(6), 'rang'), `bloquant|${idDuRang(6)}|premier mot du titre:fenetre:2|forme qui annonce le vote`],
  });
  // Les deux dispenses de D-164 point 2, que le registre inscrit sans rejuger quand Contenu les déclare.
  const rienNeBouge = muter(l29v, (l) => { parId(l, idDuRang(4)).rang = 6; parId(l, idDuRang(6)).rang = 4; });
  ajouter({
    nom: '8-echange-non-declare', lot: rienNeBouge, entrees: r29,
    explication: 'T07 et T09, tous deux « Tramways » et rejetés, échangent les rangs 4 et 6, sans déclaration : rejugés ; T07 au rang 6 voit 1 A pour 3 R à [2..29].',
    attendu: [rejugee(idDuRang(6), 'rang'), rejugee(idDuRang(4), 'rang'), bloque(6, TITRE, 2).replace(idDuRang(6), idDuRang(4))],
  });
  ajouter({
    nom: '8-echange-declare', lot: rienNeBouge,
    avant: r29, declarees: { deplacements: [idDuRang(4), idDuRang(6)] },
    explication: 'Le même échange, déclaré : aucun compte de forme ne bouge ; les lignes prennent les nouveaux rangs, rien n’est rejugé.',
    attendu: [vieillie(TITRE, 2)],
  });
  const decalage = muter(l29v, (l) => { parId(l, idDuRang(6)).rang = 7; parId(l, idDuRang(7)).rang = 6; });
  ajouter({
    nom: '8-decalage-non-declare', lot: decalage, entrees: r29,
    explication: 'T09 (« Tramways », R) passe du rang 6 au rang 7, T10 du 7 au 6, sans déclaration : rejugés ; T09 est bloqué à [2..29].',
    attendu: [rejugee(idDuRang(7), 'rang'), rejugee(idDuRang(6), 'rang'), `bloquant|${idDuRang(6)}|premier mot du titre:fenetre:2|forme qui annonce le vote`],
  });
  ajouter({
    nom: '8-voisins-echange-declare', lot: decalage,
    avant: r29, declarees: { deplacements: [idDuRang(6), idDuRang(7)] },
    explication: 'Le même échange de voisins, déclaré : c’est un échange, pas deux décalages (D-166 point 1) ; un compte de forme bouge, la déclaration est refusée, les deux textes sont rejugés.',
    attendu: [rejugee(idDuRang(7), 'rang'), rejugee(idDuRang(6), 'rang'), `bloquant|${idDuRang(6)}|premier mot du titre:fenetre:2|forme qui annonce le vote`],
  });
  // Deux voisins identiques pour tout ce que C21 compte (« Tramways », type texte, rejetés) : l'échange où rien ne bouge.
  const voisins = muter(l29v, (l) => {
    jour(l, 5).titre = "Tramways de l'essai numéro 5";
    Object.assign(jour(l, 5).vote, { issue: 'rejete', etape: 'aucune' });
  });
  const voisinsEchanges = muter(voisins, (l) => { parId(l, idDuRang(4)).rang = 5; parId(l, idDuRang(5)).rang = 4; });
  ajouter({
    nom: '8-voisins-echange-ou-rien-ne-bouge', lot: voisinsEchanges,
    avant: registreDe(voisins, 29), declarees: { deplacements: [idDuRang(4), idDuRang(5)] },
    explication: 'T07 et T08, « Tramways », type texte, rejetés, échangent les rangs 4 et 5, déclarés : rien ne bouge, rien n’est rejugé. [2..29] (1 A pour 4 R) donne sa note.',
    attendu: [vieillie(TITRE, 2)],
  });
  // Le décalage d'un rang (D-097 point 3 ; D-166 point 1) : T32 passe du rang 29 au rang 30, T33, nouveau, prend le 29.
  const l30v = lotVieilli(30);
  const decale = muter(l30v, (l) => { parId(l, 'T32').rang = 30; parId(l, 'T33').rang = 29; });
  ajouter({
    nom: '8-decalage-declare', lot: decale, avant: r29, declarees: { deplacements: ['T32'] },
    explication: 'T32 (« Robots », A) décalé d’un rang, déclaré : aucun écart ne passe à deux, il n’est pas rejugé. T33 entre au rang 29 et passe. [2..29] donne sa note.',
    attendu: [vieillie(TITRE, 2)],
  });
  // Un décalage se compte depuis le rang d'entrée, pas depuis la ligne (D-166 point 1, précisé le 26 décembre ; la sonde
  // de la seconde revue, D3). T08, entré au rang 5 et déjà décalé au rang 4 (sa ligne), passe au rang 6 : à un rang de
  // son rang d'entrée, à deux de sa ligne. T07, entré au rang 4 et décalé au rang 5, revient au rang 4 ; T09 passe du
  // rang 6 au rang 5.
  const autreCote = (avecTramways: boolean) => {
    const avant = muter(base(33), (l) => {
      if (avecTramways) { tramways(l, 5, 7, 9); amendement(l, 32, 'adopte'); }
      parId(l, idDuRang(5)).rang = 4;
      parId(l, idDuRang(4)).rang = 5;
    });
    const lignes = (id: string, rang: number, rangEntree: number): EntreeDuRegistre =>
      ({ id, rang, rangEntree, cle: cleDeFormes(parId(avant as Lot, id), PHRASE_INVENTEE), saute: false });
    const registre = registreDe(avant, 33, PHRASE_INVENTEE, { en_plus: [lignes(idDuRang(5), 4, 5), lignes(idDuRang(4), 5, 4)] });
    const apres = muter(avant, (l) => { parId(l, idDuRang(4)).rang = 4; parId(l, idDuRang(6)).rang = 5; parId(l, idDuRang(5)).rang = 6; });
    return { registre, apres };
  };
  const ac = autreCote(false);
  ajouter({
    nom: '8-decalage-de-l-autre-cote', lot: ac.apres, avant: ac.registre, declarees: { deplacements: [idDuRang(4), idDuRang(5), idDuRang(6)] },
    explication: 'T08 (« Ponts », A), entré au rang 5 et décalé au rang 4, passe au rang 6, de l’autre côté de son rang d’entrée ; T07 revient au rang 4 ; T09 passe au rang 5. Les trois décalages déclarés sont à un rang au plus de leur rang d’entrée ; aucun écart ne passe à deux : acceptés, rien n’est rejugé.',
    attendu: [],
  });
  const acR = autreCote(true);
  ajouter({
    nom: '8-decalage-de-l-autre-cote-refuse', lot: acR.apres, avant: acR.registre, declarees: { deplacements: [idDuRang(5)] },
    explication: 'Le même mouvement, T08 portant « Tramways » (A), avec « Tramways » à 7, 9 et 32 (A) ; seul T08 est déclaré. [5..32] passe de 3 A (écart de un) à 4 A pour 0 R avec lui (écart de deux) : la condition C refuse le décalage. T08 garde sa ligne et il est rejugé, au rang 6 : [1..28] compte 3 A pour 0 R avec lui, bloqué. T07 et T09, non déclarés, sont rejugés à leurs rangs, et passent. La mesure note l’écart de deux à [5..32].',
    attendu: [
      rejugee(idDuRang(4), 'rang'), rejugee(idDuRang(6), 'rang'), rejugee(idDuRang(5), 'rang'), bloque(5, TITRE, 1), ecartDeDeux(TITRE, 5, 2),
    ],
  });
  ajouter({
    nom: '8-decalage-non-declare-rejuge', lot: decale, entrees: r29,
    explication: 'Le même décalage, sans déclaration : T32 entre à nouveau, au rang 30, après T33. T33 (rang 29) est jugé sans lui (rang plus grand), sur la seule fenêtre complète qui finit à son rang, [2..29] : type de texte 13 A pour 15 R, « Parkings » 2 A pour 2 R avec lui, il passe. T32 passe ensuite, sur [3..30]. [2..29] donne sa note.',
    attendu: [rejugee('T32', 'rang'), vieillie(TITRE, 2)],
  });
  const devenuRejet = muter(l29v, (l) => Object.assign(jour(l, 8).vote, { objet: 'motion', issue: 'rejete', etape: 'aucune', suite: null, rejetDeProcedure: true }));
  ajouter({
    nom: '8-devenu-rejet-de-procedure', lot: devenuRejet, entrees: r29,
    explication: 'T11 (rang 8) devient un rejet de procédure : il n’a plus de forme à juger, mais le changement est signalé (D-166 point 2).',
    attendu: [rejugee(idDuRang(8), 'cle'), vieillie(TITRE, 2)],
  });
  const mot = muter(l29v, (l) => tramways(l, 8));
  ajouter({
    nom: '8-premier-mot-change', lot: mot, entrees: r29,
    explication: 'T11 (rang 8, R) prend « Tramways » : rejugé, [2..29] compte 1 A pour 4 R, bloqué.',
    attendu: [rejugee(idDuRang(8), 'cle'), bloque(8, TITRE, 2)],
  });
  const issue = muter(l29v, (l) => Object.assign(jour(l, 3).vote, { issue: 'rejete', etape: 'aucune' }));
  ajouter({
    nom: '8-issue-changee', lot: issue, entrees: r29,
    explication: 'T06 (rang 3, « Tramways ») passe d’adopté à rejeté, pas encore servi : rejugé comme s’il entrait (D-164 point 2), [1..28] compte 1 A pour 4 R, bloqué. [2..29] compte 0 A pour 4 R : écart de deux (minimum 2, côté le moins nombreux 0).',
    attendu: [rejugee(idDuRang(3), 'cle'), bloque(3, TITRE, 1), ecartDeDeux(TITRE, 2, 2)],
  });
  const issueQuiPasse = muter(l29v, (l) => Object.assign(jour(l, 4).vote, { issue: 'adopte', etape: 'navette' }));
  ajouter({
    nom: '8-issue-changee-qui-passe', lot: issueQuiPasse, entrees: r29,
    explication: 'T07 (rang 4, « Tramways ») passe de rejeté à adopté : rejugé, il passe ([1..28] 3 A pour 2 R, [2..29] 2 A pour 2 R), et il est signalé.',
    attendu: [rejugee(idDuRang(4), 'cle')],
  });
  ajouter({
    nom: '8-issue-changee-lecture-de-contenu', lot: issue, entrees: r29, lectures: { entreeChangee: 'bloquee', servisExemptes: true },
    explication: 'La même issue changée, avec la lecture de Contenu : le texte est bloqué sans être jugé ; [1..28] donne sa note, [2..29] son écart de deux.',
    attendu: [`bloquant|${idDuRang(3)}|entrees:cle|entrée changée`, vieillie(TITRE, 1), ecartDeDeux(TITRE, 2, 2)],
  });
  const coquille = muter(l29v, (l) => { jour(l, 6).titre = "Tramways de l'essai numéro six"; });
  ajouter({
    nom: '8-coquille-corrigee', lot: coquille, entrees: r29,
    explication: 'Le titre de T09 change après son premier mot : sa clé est la même, il n’est pas rejugé.', attendu: [vieillie(TITRE, 2)],
  });

  // 9. Une réserve devenue texte du jour (D-159 point 2). T67 est la première réserve ; T32 (rang 29) lui laisse sa place.
  const avantPromotion = lotVieilli(29, 3);
  const promu = (titre: 'garde' | 'tramways') => muter(avantPromotion, (l) => {
    Object.assign(parId(l, 'T32'), { role: 'reserve', rang: 1 });
    Object.assign(parId(l, 'T67'), { role: 'jour', rang: 29 });
    if (titre === 'tramways') amendement(l, 29, 'rejete');
  });
  ajouter({
    nom: '9-reserve-promue-sans-retrait', lot: promu('garde'), reserves: 3, entrees: registreDe(avantPromotion, 29),
    explication: 'La ligne de T32 reste : un retrait doit être explicite, bloquant. T67 entre, sans « Tramways » : il passe.',
    attendu: ['bloquant|T32|entrees|entrée sans texte', vieillie(TITRE, 2)],
  });
  ajouter({
    nom: '9-reserve-promue-retrait-declare', lot: promu('garde'), reserves: 3,
    avant: registreDe(avantPromotion, 29), declarees: { retraits: ['T32'] },
    explication: 'Le retrait de T32 déclaré : sa ligne est retirée, rien n’est rejugé ; T67 entre et passe.', attendu: [vieillie(TITRE, 2)],
  });
  ajouter({
    nom: '9-reserve-promue-jugee', lot: promu('tramways'), reserves: 3,
    entrees: registreDe(avantPromotion, 29, PHRASE_INVENTEE, { sans: ['T32'] }),
    explication: 'La ligne de T32 retirée ; T67 entre au rang 29 avec « Tramways », rejeté : jugé, bloqué à [2..29].',
    attendu: ['bloquant|T67|premier mot du titre:fenetre:2|forme qui annonce le vote'],
  });

  // 10. Plusieurs entrées : l'ordre des rangs (Game design, lecture 2). « Tramways » à 10 et 12 (R) et à 13 (A).
  const ordre = (i29: 'adopte' | 'rejete', i30: 'adopte' | 'rejete') => muter(base(30), (l) => {
    tramways(l, 10, 12, 13);
    amendement(l, 29, i29);
    amendement(l, 30, i30);
  });
  const oA = ordre('adopte', 'rejete');
  ajouter({
    nom: '10-cote-qui-manque-d-abord', lot: oA, entrees: registreDe(oA, 28),
    explication: 'T32 (A) puis T33 (R) : T32 rééquilibre (2 A pour 2 R), T33 est jugé avec lui (2 A pour 3 R) : tous deux passent.',
    attendu: [],
  });
  const oB = ordre('rejete', 'adopte');
  ajouter({
    nom: '10-cote-en-exces-d-abord', lot: oB, entrees: registreDe(oB, 28),
    explication: 'Rangs inversés : T32 (R) est jugé d’abord, sans T33 : 1 A pour 3 R, bloqué ; T33 (A) passe.',
    attendu: [bloque(29, TITRE, 2)],
  });
  const melange = { ...oB, textes: [...oB.textes].reverse() };
  const rB = registreDe(oB, 28);
  ajouter({
    nom: '10-ordre-du-fichier', lot: melange, entrees: { ...rB, entrees: new Map([...rB.entrees].reverse()) },
    explication: 'Le même lot, textes et lignes du registre en ordre inverse : le même verdict.', attendu: [bloque(29, TITRE, 2)],
  });

  // 12. Un rejet de procédure n'est pas jugé (lecture 1).
  const procedure = (rejetDeProcedure: boolean) => muter(lotVieilli(30), (l) => {
    const t = jour(l, 30);
    t.titre = "Tramways de l'essai numéro 30";
    Object.assign(t.vote, { objet: 'motion', issue: 'rejete', etape: 'aucune', suite: null, rejetDeProcedure });
  });
  const pr = procedure(true);
  ajouter({
    nom: '12-rejet-de-procedure', lot: pr, entrees: registreDe(pr, 29),
    explication: 'T33 (rang 30) est un rejet de procédure qui porte « Tramways » : il n’entre dans aucun compte, il n’est pas jugé.',
    attendu: [vieillie(TITRE, 2)],
  });
  const mo = procedure(false);
  ajouter({
    nom: '12-motion-rejetee', lot: mo, entrees: registreDe(mo, 29),
    explication: 'La même motion, rejetée sans rejet de procédure : jugée, [3..30] compte 1 A pour 3 R, bloquée.',
    attendu: [bloque(30, TITRE, 3), vieillie(TITRE, 2)],
  });

  // 13. Un texte servi, corrigé par erratum (règle 20), n'est jamais jugé (lecture 3).
  const corrige = muter(l29v, (l) => {
    const t = jour(l, 10);
    t.titre = "Tramways de l'essai numéro 10";
    t.erratum = { date: ajouterJours(P, 12), sorte: 'repondu', texte: 'Le titre inventé est corrigé.' };
  });
  ajouter({
    nom: '13-servi-corrige', lot: corrige, entrees: r29, jourDeJeuImport: jourDeJeuDuRang(P, 12),
    explication: 'T13 (rang 10) prend « Tramways » par erratum ; son jour est ouvert : il n’est pas jugé. La fenêtre [2..29] donne sa note.',
    attendu: [vieillie(TITRE, 2)],
  });
  ajouter({
    nom: '13-pas-encore-ouvert', lot: corrige, entrees: r29, jourDeJeuImport: jourDeJeuDuRang(P, 9),
    explication: 'Le même lot, importé avant l’ouverture du jour de T13 : il est rejugé, bloqué à [2..29].',
    attendu: [rejugee(idDuRang(10), 'cle'), bloque(10, TITRE, 2)],
  });
  ajouter({
    nom: '13-servis-non-exemptes', lot: corrige, entrees: r29, jourDeJeuImport: jourDeJeuDuRang(P, 12),
    lectures: { entreeChangee: 'rejugee', servisExemptes: false },
    explication: 'La lecture de Contenu, qui ne sait pas ce qui est servi : T13 est rejugé, bloqué.',
    attendu: [rejugee(idDuRang(10), 'cle'), bloque(10, TITRE, 2)],
  });

  // La phrase fixe : la ligne entière, et seulement pour les textes qui la portent (D-155 point 1).
  const phrase = (porte: boolean) => muter(base(30), (l) => {
    for (const r of [2, 3, 4, 6]) jour(l, r).lignes[2] = PHRASE_INVENTEE;
    if (porte) jour(l, 30).lignes[2] = PHRASE_INVENTEE;
  });
  const ph = phrase(true);
  ajouter({
    nom: 'phrase-portee', lot: ph, entrees: registreDe(ph, 29),
    explication: 'La phrase aux rangs 2, 4, 6 (R) et 3 (A) ; T33 (rang 30, R) la porte : [3..30] compte 1 A pour 3 R, bloqué. [1..28] donne sa note.',
    attendu: [bloque(30, 'phrase fixe', 3), vieillie('phrase fixe', 1)],
  });
  const sansPh = phrase(false);
  ajouter({
    nom: 'phrase-non-portee', lot: sansPh, entrees: registreDe(sansPh, 29),
    explication: 'T33 ne porte pas la phrase : elle ne le bloque pas.', attendu: [vieillie('phrase fixe', 1)],
  });
  ajouter({
    nom: 'phrase-non-comptee', lot: ph, entrees: registreDe(ph, 29, null),
    explication: 'Un registre dont la phrase est null : le serveur ne la compte pas.', attendu: [],
  });
  const phRejet = muter(ph, (l) => Object.assign(jour(l, 30).vote, { objet: 'motion', issue: 'rejete', etape: 'aucune', suite: null, rejetDeProcedure: true }));
  ajouter({
    nom: 'phrase-rejet-de-procedure', lot: phRejet, entrees: registreDe(phRejet, 29),
    explication: 'T33 porte la phrase, mais c’est un rejet de procédure : il n’est ni compté ni jugé (D-164 point 1).',
    attendu: [vieillie('phrase fixe', 1)],
  });

  // Les minuscules et la coupe du premier mot (revue, B3 ; D-166 point 4) : le premier mot est coupé à la première espace
  // ordinaire (U+0020), mis en minuscules ; la clé passe le tout en NFC. Un titre en NFD a donc la même clé que le même en
  // NFC ; un titre dont la première espace est insécable a un premier mot plus long, et une autre clé. C2 refuse ces deux
  // titres (« pas en NFC », « espace insécable ») : ils ne peuvent pas entrer, mais les outils doivent rendre les mêmes
  // clés.
  for (const [nom, titre] of [['majuscule-accentuee', "Écluses de l'essai numéro 29"], ['titre-en-nfd', "E\u0301cluses de l'essai numéro 29"],
    ['espace-insecable', "Écluses\u00a0de l'essai numéro 29"]] as const) {
    const lot = muter(base(29), (l) => { jour(l, 29).titre = titre; });
    ajouter({
      nom: `premier-mot-${nom}`, lot, entrees: registreDe(lot, 28),
      explication: 'T32 entre avec un premier mot qu’aucun autre texte ne porte : rien n’est exigé. Le cas fixe sa clé de formes.',
      attendu: [],
    });
  }

  // 11. Le registre lui-même.
  ajouter({
    nom: '11-ligne-orpheline', lot: l29v,
    entrees: registreDe(l29v, 29, PHRASE_INVENTEE, { en_plus: [{ id: 'T99', rang: 99, rangEntree: 99, cle: '0123abcd', saute: false }] }),
    explication: 'Une ligne sans texte du jour : bloquante, pour qu’un retrait soit explicite.',
    attendu: ['bloquant|T99|entrees|entrée sans texte', vieillie(TITRE, 2)],
  });
  const doublon = ecrireEntrees(registreDe(l29v, 29)).replace(`"id": "${idDuRang(2)}"`, `"id": "${idDuRang(1)}"`);
  ajouter({
    nom: '11-doublon-illisible', lot: l29v, entrees: doublon,
    explication: 'Deux lignes du même identifiant : le registre est illisible, la règle sur le lot entier revient.',
    attendu: ['note||entrees|registre des entrées illisible', 'bloquant||premier mot du titre:fenetre:2|forme qui annonce le vote'],
  });

  // Le jour sauté (Back-end, partie 6 ; Game design, partie 5) : un lot fini au rang 31, puis T35 au rang 32, sauté, et
  // T36 au rang 33, importés après l'ouverture du jour 32. Deux passes, T35 adopté ou rejeté : le verdict de T36 est le
  // même, car un texte sauté n'est ni jugé ni compté. Configuration X : « Tramways » à 21 (A) et 24 (R) ; si T35 adopté
  // comptait, T36 verrait 3 A pour 1 R. Configuration Y : à 21 (A), 24 et 26 (R) ; si T35 rejeté était jugé, il verrait
  // 1 A pour 3 R.
  const ouvert32 = apres18h(ajouterJours(P, 31));
  const saute = (config: readonly number[], issue35: 'adopte' | 'rejete', issue36: 'adopte' | 'rejete' = 'adopte') => muter(base(33), (l) => {
    tramways(l, ...config);
    amendement(l, 32, issue35);
    amendement(l, 33, issue36);
  });
  for (const [nomConfig, config] of [['x', [21, 24]], ['y', [21, 24, 26]]] as const) {
    for (const issue35 of ['adopte', 'rejete'] as const) {
      const lot = saute(config, issue35);
      ajouter({
        nom: `saute-${nomConfig}-${issue35}`, lot, jourDeJeuImport: ouvert32,
        avant: registreDe(lot, 31), declarees: { sautes: [idDuRang(32)] },
        explication: `Configuration ${nomConfig.toUpperCase()}, T35 ${issue35 === 'adopte' ? 'adopté' : 'rejeté'} et déclaré sauté : T36 passe.`,
        attendu: [],
      });
    }
  }
  const ySaute = saute([21, 24, 26], 'rejete');
  ajouter({
    nom: 'saute-avant-son-jour', lot: ySaute, jourDeJeuImport: avant18h(ajouterJours(P, 31)),
    avant: registreDe(ySaute, 31), declarees: { sautes: [idDuRang(32)] },
    explication: 'Le même lot, contrôlé à 17h59 : le jour de T35 n’est pas ouvert, il ne peut pas être sauté.',
    attendu: [`bloquant|${idDuRang(32)}|entrees|sauté avant son jour`],
  });
  // Le gel des soirs vides (D-198 point 7 ; revue de code du soir sans texte, constat 5) : un texte déclaré sauté dont le
  // jour n'est pas ouvert passe s'il vient au plus deux jours de jeu après le jour du gel.
  ajouter({
    nom: 'saute-fige-par-le-gel', lot: ySaute, jourDeJeuImport: avant18h(ajouterJours(P, 31)),
    jourDuGel: jourDuGel(instantParis(ajouterJours(P, 31), 17, 59)),
    avant: registreDe(ySaute, 31), declarees: { sautes: [idDuRang(32)] },
    explication: 'Le même lot, contrôlé à 17h59 avec le jour du gel (« jourDuGel », le jour de jeu une demi-heure plus tard) : '
      + 'le soir de T35 est figé vide, sa déclaration passe, il n’est ni jugé ni compté ; T36 passe.',
    attendu: [],
  });
  ajouter({
    nom: 'saute-a-deux-jours-du-gel', lot: ySaute, jourDeJeuImport: jourDeJeu(instantParis(ajouterJours(P, 30), 10, 0)),
    jourDuGel: jourDuGel(instantParis(ajouterJours(P, 30), 10, 0)),
    avant: registreDe(ySaute, 31), declarees: { sautes: [idDuRang(32)] },
    explication: 'Le même lot, contrôlé à 10h la veille : le jour de T35 vient exactement deux jours de jeu après celui du gel, '
      + 'la borne, encore acceptée ; sa déclaration passe.',
    attendu: [],
  });
  ajouter({
    nom: 'saute-hors-du-gel', lot: ySaute, jourDeJeuImport: jourDeJeu(instantParis(ajouterJours(P, 29), 10, 0)),
    jourDuGel: jourDuGel(instantParis(ajouterJours(P, 29), 10, 0)),
    avant: registreDe(ySaute, 31), declarees: { sautes: [idDuRang(32)] },
    explication: 'Le même lot, contrôlé à 10h deux jours plus tôt : le jour de T35 vient trois jours de jeu après celui du gel, '
      + 'il ne peut pas encore être sauté.',
    attendu: [`bloquant|${idDuRang(32)}|entrees|sauté avant son jour`],
  });
  const yNonDeclare = saute([21, 24, 26], 'rejete');
  ajouter({
    nom: 'saute-juge-avant-ouverture', lot: yNonDeclare, jourDeJeuImport: avant18h(ajouterJours(P, 31)), entrees: registreDe(yNonDeclare, 31),
    explication: 'Configuration Y, contrôlée à 17h59, sans déclaration : T35 entre, jugé, [5..32] compte 1 A pour 3 R, bloqué ; T36 passe.',
    attendu: [bloque(32, TITRE, 5)],
  });
  const xNonDeclare = saute([21, 24], 'adopte');
  ajouter({
    nom: 'saute-non-declare', lot: xNonDeclare, jourDeJeuImport: ouvert32, entrees: registreDe(xNonDeclare, 31),
    explication: 'T35 non déclaré sauté passe pour servi (une note le signale) : il compte, et T36 voit 3 A pour 1 R, bloqué. L’import refuse ce cas (le calendrier dit T35 sauté).',
    attendu: [`note|${idDuRang(32)}|entrees|jour ouvert sans ligne`, bloque(33, TITRE, 6)],
  });

  // Les fenêtres complètes (D-170 point 2) : un texte qui porte une forme est jugé, à son entrée, sur les fenêtres de
  // 28 rangs complètes qui contiennent son jour ; une fenêtre [d, d + 27] est complète si d ≥ 1 et si elle finit au plus
  // tard au dernier jour placé avant la passe, ou au rang du texte jugé s'il est plus grand (des textes qui entrent
  // ensemble : chacun a le verdict qu'il aurait si le groupe entrait texte par texte, dans l'ordre des rangs). Un jour
  // sauté compte comme placé, et son texte n'entre dans aucun compte.
  const avantJour1 = muter(base(29), (l) => tramways(l, 1, 5, 10, 12));
  const jour1 = muter(avantJour1, (l) => tramways(l, 3));
  ajouter({
    nom: 'complete-avant-le-jour-1', lot: jour1, entrees: registreDe(avantJour1, 29),
    explication: 'T06 (rang 3, A) prend « Tramways », déjà à 1 et 5 (A), 10 et 12 (R) : rejugé. Ses fenêtres complètes, [1..28] (3 A pour 2 R avec lui) et [2..29] (2 A pour 2 R), passent. La fenêtre qui commence avant le jour 1 et finit au rang 5 (rangs 1 à 5 : 3 A, 0 R avec lui) le refuserait : elle n’est jamais jugée.',
    attendu: [rejugee(idDuRang(3), 'cle')],
  });
  const sauteComplete = saute([21, 24, 26], 'adopte', 'rejete');
  ajouter({
    nom: 'complete-jour-saute', lot: sauteComplete, jourDeJeuImport: ouvert32,
    avant: registreDe(sauteComplete, 31), declarees: { sautes: [idDuRang(32)] },
    explication: 'Configuration Y (« Tramways » à 21 A, 24 et 26 R), T35 (rang 32, « Tramways », A) déclaré sauté, T36 (rang 33, « Tramways », R) entre. Le jour sauté compte comme placé : [6..33] est complète, et jugée. T35 n’y compte pas : 1 A pour 3 R avec T36, bloqué. Si T35 comptait, 2 A pour 3 R passerait ; si le jour sauté rendait la fenêtre incomplète, T36 ne serait pas jugé.',
    attendu: [bloque(33, TITRE, 6)],
  });
  // Au milieu du lot, toutes les fenêtres complètes qui contiennent le jour : « Tramways » à 2, 4, 6 (R) et à 29, 31,
  // 33 (A) ; T20 (rang 17) le prend, rejugé, et deux fenêtres contraires le refusent, quelle que soit son issue.
  const avantMilieu = muter(base(33), (l) => tramways(l, 2, 4, 6, 29, 31, 33));
  for (const issue of ['adopte', 'rejete'] as const) {
    const lot = muter(avantMilieu, (l) => amendement(l, 17, issue));
    ajouter({
      nom: `complete-milieu-contraires-${issue}`, lot, entrees: registreDe(avantMilieu, 33),
      explication: issue === 'adopte'
        ? 'T20 (rang 17) prend « Tramways », adopté : ses fenêtres complètes sont [1..28] à [6..33]. [1..28] (1 A pour 3 R avec lui) passe, il est du côté qui manque ; [5..32] compte 3 A pour 1 R avec lui, du côté en excès : bloqué. La mesure lit [7..34], pas finie : 4 A pour 0 R, écart de deux.'
        : 'Le même texte, rejeté : [1..28] compte 0 A pour 4 R avec lui, bloqué. La mesure lit [1..28] : écart de deux.',
      attendu: [rejugee(idDuRang(17), 'cle'), bloque(17, TITRE, issue === 'adopte' ? 5 : 1), ecartDeDeux(TITRE, issue === 'adopte' ? 7 : 1, 2)],
    });
  }
  // Des textes qui entrent ensemble, à la fin du lot : chacun n'est jugé que sur la fenêtre complète qui finit à son rang.
  const groupe = muter(base(30), (l) => { amendement(l, 2, 'adopte'); tramways(l, 3, 4, 6); amendement(l, 29, 'rejete'); });
  ajouter({
    nom: 'complete-groupe-qui-entre-ensemble', lot: groupe, entrees: registreDe(groupe, 28),
    explication: 'T32 (rang 29, « Tramways », R) et T33 (rang 30) entrent ensemble ; « Tramways » à 2 et 3 (A), 4 et 6 (R). T32 n’est jugé que sur [2..29] (2 A pour 3 R avec lui) : il passe. [3..30] (1 A pour 3 R avec lui) finit au rang de T33, qui entre avec lui à un rang plus grand : elle n’est pas jugée pour T32. T33 est jugé sur [3..30], sans « Tramways » : il passe.',
    attendu: [],
  });
  // Un lot de moins de 28 jours placés n'a aucune fenêtre complète : aucun texte n'y est jugé pour une forme. La mesure
  // lit la fenêtre des jours 1 à 28 dès que trois semaines en sont écrites (D-170 point 3).
  for (const jours of [20, 21]) {
    const lot = muter(base(jours), (l) => { tramways(l, 2, 4, 6, 8); amendement(l, jours, 'rejete'); });
    ajouter({
      nom: `complete-lancement-${jours}-jours`, lot, entrees: registreDe(lot, jours - 1),
      explication: jours === 21
        ? 'Un lot de lancement de 21 jours ; T24 (rang 21, « Tramways », R) entre, avec « Tramways » à 2, 4, 6 et 8 (R) : aucune fenêtre complète, il n’est pas jugé. La mesure lit [1..28], écrite sur trois semaines : 0 A pour 5 R, écart de deux, une note.'
        : 'Le même lot sur 20 jours, T23 (rang 20) entre : il n’est pas jugé, et la mesure ne lit encore aucune fenêtre.',
      attendu: jours === 21 ? [ecartDeDeux(TITRE, 1, 2)] : [],
    });
  }

  // Un rang déjà placé avant la passe reste placé (seconde revue, D1) : même si son texte est rejugé, ou si sa ligne est
  // retirée et sa case reprise dans la même passe. Ce texte n'y compte pas, comme un jour sauté. 40 jours, tous inscrits ;
  // « Tramways » à 12 et 14 (R), 13 et 15 (A) ; T38 (rang 35, A) prend « Tramways ».
  const sonde = (reserves: number) => muter(base(40, reserves), (l) => tramways(l, 12, 13, 14, 15));
  const sondeSeul = muter(sonde(0), (l) => tramways(l, 35));
  ajouter({
    nom: 'complete-rang-place-seul', lot: sondeSeul, entrees: registreDe(sonde(0), 40),
    explication: 'T38 (rang 35, A) prend « Tramways », seul : ses fenêtres complètes vont de [8..35] à [13..40]. [13..40] compte 3 A pour 1 R avec lui : bloqué.',
    attendu: [rejugee(idDuRang(35), 'cle'), bloque(35, TITRE, 13)],
  });
  const sondeRejuge = muter(sondeSeul, (l) => { jour(l, 40).titre = "Lanternes de l'essai numéro 40"; });
  ajouter({
    nom: 'complete-rang-place-rejuge', lot: sondeRejuge, entrees: registreDe(sonde(0), 40),
    explication: 'Le même, pendant que T43 (rang 40) change de premier mot, rejugé dans la même passe. Le rang 40 était placé avant la passe : il le reste, et [13..40] est jugée pour T38 (T43 n’y compte pas) : bloqué. Si le rang 40 ne comptait plus comme placé, T38 ne serait jugé que jusqu’à [12..39] (3 A pour 2 R) et passerait.',
    attendu: [rejugee(idDuRang(35), 'cle'), rejugee(idDuRang(40), 'cle'), bloque(35, TITRE, 13)],
  });
  const sondeRetrait = muter(sonde(1), (l) => {
    tramways(l, 35);
    Object.assign(parId(l, idDuRang(40)), { role: 'reserve', rang: 1 });
    Object.assign(parId(l, 'T67'), { role: 'jour', rang: 40 });
  });
  ajouter({
    nom: 'complete-rang-place-retire', lot: sondeRetrait, reserves: 1, avant: registreDe(sonde(1), 40), declarees: { retraits: [idDuRang(40)] },
    explication: 'Le même, pendant que T43 (rang 40) est retiré, déclaré (« --retraits »), et que la réserve T67 prend sa case : le rang 40 était placé avant la passe, il le reste (« rangsRetires ») ; [13..40] est jugée pour T38 : bloqué. T67 entre au rang 40, et passe.',
    attendu: [rejugee(idDuRang(35), 'cle'), bloque(35, TITRE, 13)],
  });
  // Des textes qui entrent ensemble (Game design, partie 4) : chaque texte reçoit le verdict qu'il aurait si le groupe
  // entrait texte par texte, dans l'ordre des rangs.
  const milieu = muter(base(40), (l) => tramways(l, 6, 30, 31, 33));
  const milieuA = muter(milieu, (l) => tramways(l, 15));
  ajouter({
    nom: 'complete-deux-du-milieu-seul', lot: milieuA, entrees: registreDe(milieu, 40),
    explication: '« Tramways » à 6 et 30 (R), 31 et 33 (A), 40 jours tous inscrits. T18 (rang 15, A) le prend : [1..28] à [6..33] passent (au plus 3 A pour 2 R) ; [7..34] compte 3 A pour 1 R avec lui : bloqué.',
    attendu: [rejugee(idDuRang(15), 'cle'), bloque(15, TITRE, 7)],
  });
  const milieuAB = muter(milieuA, (l) => { jour(l, 34).titre = "Lanternes de l'essai numéro 34"; });
  ajouter({
    nom: 'complete-deux-du-milieu', lot: milieuAB, entrees: registreDe(milieu, 40),
    explication: 'Le même, pendant que T37 (rang 34) change de premier mot : deux entrées du milieu. [7..34] contient le rang 34 : elle est jugée pour T18, sans T37 : bloqué, comme seul. Si une fenêtre qui contient un texte du groupe d’un rang plus grand n’était pas jugée, T18 passerait.',
    attendu: [rejugee(idDuRang(15), 'cle'), rejugee(idDuRang(34), 'cle'), bloque(15, TITRE, 7)],
  });
  const avantFin = (jours: number) => muter(base(jours), (l) => { tramways(l, 3, 5, 12, 14); amendement(l, 4, 'adopte'); });
  const milieuEtFin = muter(avantFin(33), (l) => tramways(l, 10));
  ajouter({
    nom: 'complete-milieu-et-groupe-de-fin', lot: milieuEtFin, entrees: registreDe(avantFin(33), 30),
    explication: '« Tramways » à 3, 4 et 5 (A), 12 et 14 (R) ; 30 jours inscrits. T13 (rang 10, R) prend « Tramways », pendant que T34 à T36 (rangs 31 à 33) entrent. T13 n’est jugé que jusqu’au rang 30, le dernier des textes qui n’entrent pas : [1..28] à [3..30] comptent 3 A pour 3 R, il passe. Jugé jusqu’au rang 33, il serait bloqué à [5..32] (1 A pour 3 R). Le même verdict qu’en deux passes : T13 seul sur 30 jours, puis les trois textes de fin.',
    attendu: [rejugee(idDuRang(10), 'cle')],
  });
  const groupeProcedure = muter(base(30), (l) => {
    tramways(l, 2, 3, 5, 6, 29);
    Object.assign(jour(l, 30).vote, { objet: 'motion', issue: 'rejete', etape: 'aucune', suite: null, rejetDeProcedure: true });
  });
  ajouter({
    nom: 'complete-groupe-rejet-de-procedure', lot: groupeProcedure, entrees: registreDe(groupeProcedure, 28),
    explication: '« Tramways » à 2 et 6 (R), 3 et 5 (A). T32 (rang 29, A) le prend et T33 (rang 30), un rejet de procédure, entrent ensemble. Pour T32, la borne reste son rang : [2..29] (3 A pour 2 R) passe. Si le rejet de procédure comptait comme placé, [3..30] (3 A pour 1 R) le bloquerait. T33 n’est jugé pour aucune forme.',
    attendu: [],
  });

  // Les fenêtres de la mesure (D-170 point 3, deuxième tiret) : les complètes, et celles qui finissent au plus 7 jours
  // après le dernier jour écrit. Les deux lots sont entièrement inscrits : seules les notes changent.
  const pasFinie = muter(base(30), (l) => tramways(l, 1, 3, 4, 6, 8, 10));
  ajouter({
    nom: 'mesure-fenetre-pas-finie', lot: pasFinie, entrees: registreDe(pasFinie, 30),
    explication: '« Tramways » à 1 et 3 (A), 4, 6, 8 et 10 (R), sur 30 jours, tous entrés. [1..28] (2 A pour 4 R) est dans ses bornes ; [2..29] (1 A pour 4 R) en sort : note. [4..31], pas finie (un jour après le dernier), compte 0 A pour 4 R : écart de deux, une alerte.',
    attendu: [vieillie(TITRE, 2), ecartDeDeux(TITRE, 4, 2)],
  });
  const septJours = muter(base(30), (l) => { amendement(l, 10, 'adopte'); tramways(l, 22, 24, 26, 28); });
  ajouter({
    nom: 'mesure-sept-jours-au-plus', lot: septJours, entrees: registreDe(septJours, 30),
    explication: '« Tramways » à 10 (A), 22, 24, 26 et 28 (R), sur 30 jours, tous entrés. [10..37] finit 7 jours après le dernier : lue, 1 A pour 4 R, écart de un. [11..38] finit 8 jours après : 0 A pour 4 R, écart de deux, mais elle n’est pas lue, pas de note. [1..28] (1 A pour 4 R) sort de ses bornes : note.',
    attendu: [vieillie(TITRE, 1)],
  });

  // L'échange où rien ne bouge garde toutes les fenêtres, finies ou non (D-170 point 3, troisième tiret).
  const base30 = base(30);
  const echangeTard = muter(base30, (l) => { parId(l, idDuRang(26)).rang = 28; parId(l, idDuRang(28)).rang = 26; });
  ajouter({
    nom: 'echange-fenetre-pas-finie', lot: echangeTard,
    avant: registreDe(base30, 30), declarees: { deplacements: [idDuRang(26), idDuRang(28)] },
    explication: 'T29 (« Ponts », R) et T31 (« Kiosques », R) échangent les rangs 26 et 28, déclarés. Les comptes ne bougent que dans [27..54] et [28..55], pas finies et hors de la mesure : l’échange les lit, la déclaration est refusée, les deux textes sont rejugés à leurs nouveaux rangs, et passent.',
    attendu: [rejugee(idDuRang(28), 'rang'), rejugee(idDuRang(26), 'rang')],
  });
  return cas;
}

/** Un texte réduit à ce que C21 lit : identifiant, rôle, rang, titre, lignes, vote (objet, issue, rejet de procédure),
 *  erratum s'il y en a un. */
export function reduit(t: TexteDuLot): Record<string, unknown> {
  return {
    id: t.id, role: t.role, rang: t.rang, titre: t.titre, lignes: t.lignes,
    vote: { objet: t.vote.objet, issue: t.vote.issue, rejetDeProcedure: t.vote.rejetDeProcedure },
    ...(t.erratum === null ? {} : { erratum: t.erratum }),
  };
}
/** Le lot de base du fichier : le plus long des cas (40 jours, 3 réserves). Les textes d'un cas sont les textes du jour de
 *  rang 1 à `jours` et les réserves de rang 1 à `reserves` de ce lot, remplacés par ceux que le cas récrit. */
const JOURS_DE_BASE = 40;
const RESERVES_DE_BASE = 3;
const sansEntree = (l: FichierTextes) => l.textes.filter((t) => t.role !== 'entree');
const egalJson = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** Le cas tel que l'écrit le fichier JSON : ses textes récrits, réduits à ce que C21 lit, et ce qu'il attend. */
export function casEnJson(c: Cas): unknown {
  const registre = c.entrees === null ? null : lireEntrees(Buffer.from(c.entrees));
  const phrase = registre?.phraseFixe ?? null;
  const depart = new Map(sansEntree(base(c.jours, c.reserves)).map((t) => [t.id, reduit(t)]));
  const textes = sansEntree(c.lot);
  if (!egalJson([...depart.keys()].sort(), textes.map((t) => t.id).sort()) || c.jours > JOURS_DE_BASE || c.reserves > RESERVES_DE_BASE) {
    throw new Error(`${c.nom} : les textes du cas ne sont pas ceux du lot de base`);
  }
  const recrits = textes.filter((t) => !egalJson(reduit(t), depart.get(t.id))).sort((a, b) => (a.id < b.id ? -1 : 1));
  return {
    nom: c.nom, explication: c.explication, jours: c.jours, reserves: c.reserves, premierJour: c.premierJour,
    jourDeJeuImport: c.jourDeJeuImport, ...(c.jourDuGel === undefined ? {} : { jourDuGel: c.jourDuGel }),
    lectures: c.lectures ?? null, entrees: c.entrees === null ? null : JSON.parse(c.entrees),
    ...(c.declarations === null ? {} : { declarations: { avant: JSON.parse(c.declarations.avant), ...c.declarations.declarees } }),
    textes: recrits.map(reduit),
    attendu: {
      ...(c.declarations === null ? {} : {
        declarations: { refus: c.declarations.refus, stricte: c.declarations.stricte, rangsRetires: c.declarations.rangsRetires },
      }),
      cles: Object.fromEntries(recrits.filter((t) => t.role === 'jour').map((t) => [t.id, cleDeFormes(t, phrase)])),
      ecarts: Object.fromEntries([...ecartsMaximaux(c.lot.textes, phrase, registre ? textesSautes(c.lot, registre) : new Set())]
        .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).map(([f, m]) => [f, m.ecart])),
      c21: c.attendu,
    },
  };
}

/** Le fichier JSON des cas : l'en-tête, le lot de base et ses clés, puis un cas par ligne. */
export function fichierDesCas(): string {
  const lotDeBase = sansEntree(base(JOURS_DE_BASE, RESERVES_DE_BASE));
  for (const t of lotDeBase) if (cleDeFormes(t, PHRASE_INVENTEE) !== cleDeFormes(t, null)) throw new Error('un texte de base porte la phrase');
  const tete = {
    format: 'elenchos-cas-c21/1',
    explication: 'Cas communs de C21 avec le registre des entrées (D-162 ; D-164 ; D-166 ; D-170), tirés de outils/cas-communs-c21.ts. '
      + '« base » : les textes du lot de base, réduits à ce que C21 lit (le vote : objet, issue, rejet de procédure) ; « clesDeBase » : '
      + 'leurs clés de formes (aucun ne porte la phrase). Les textes d’un cas : ceux du jour de rang 1 à « jours » et les réserves '
      + 'de rang 1 à « reserves » du lot de base, remplacés, par identifiant, par ceux de « textes ». Chaque cas donne aussi le '
      + 'registre (le contenu du fichier entrees.json, en objet JSON, ou null), le premier jour, le jour de jeu de l’import, les lectures (null : '
      + 'celles par défaut), et ce qu’il attend : les clés de formes des textes récrits, l’écart maximal de chaque forme (D-164 '
      + 'point 5 ; D-170 point 3 : les fenêtres de 28 rangs [d, d + 27], d ≥ 1, qui finissent au plus 7 rangs après le dernier '
      + 'rang écrit, où un rang sauté compte comme écrit ; un texte sauté n’entre dans aucun compte ; aucune fenêtre sous 21 '
      + 'rangs écrits, et la carte est vide ; une forme s’écrit '
      + '« titre:<premier mot> », « objet:<objet> » ou « phrase ») et les constats de C21, « sorte|texte|endroit|motif », dans '
      + 'l’ordre. Un cas avec des déclarations de Contenu (« declarations », absente sinon ; seconde revue, D2) donne le registre '
      + 'd’avant la passe (« avant ») et les listes des options de l’outil (« deplacements », « apresRetrait », « sautes », '
      + '« retraits ») ; « entrees » est alors le registre qu’en tire la déclaration, tel qu’il s’écrit, et « attendu.declarations » '
      + 'ses refus (« identifiant : raison »), la variante stricte, et les rangs retirés dans la passe (« rangsRetires »), qui '
      + 'restent placés pour C21 sans être écrits au registre. Un outil qui rejoue la déclaration part de « avant » ; un outil qui '
      + 'ne la rejoue pas lit « entrees » et compte « rangsRetires » comme placés. Les jours ouverts sont ceux du jour de jeu de '
      + 'l’import. Un cas peut donner « jourDuGel » (absent sinon ; D-198 point 7, le gel des soirs vides) : un texte déclaré '
      + 'sauté dont le jour n’est pas ouvert passe alors s’il vient au plus deux jours de jeu après ce jour-là ; sans lui, il '
      + 'est « sauté avant son jour ». La phrase fixe est inventée.',
    base: lotDeBase.map(reduit),
    clesDeBase: Object.fromEntries(lotDeBase.filter((t) => t.role === 'jour').map((t) => [t.id, cleDeFormes(t, null)])),
  };
  return `${JSON.stringify(tete).slice(0, -1)},"cas":[\n${casCommuns().map((c) => JSON.stringify(casEnJson(c))).join(',\n')}\n]}\n`;
}

/** Le lot complet d'un cas lu dans le fichier JSON : le lot inventé de ses jours et réserves, ses textes récrits remplacés
 *  par ceux du cas. L'étape et la suite d'un texte récrit sont refaites (elles ne comptent pas pour C21 ; C9 les permet). */
export function lotDuCas(c: { jours: number; reserves: number; textes: readonly Partial<TexteDuLot>[] }): FichierTextes {
  const depart = base(c.jours, c.reserves);
  const recrits = new Map(c.textes.map((r) => [r.id, r]));
  const textes = depart.textes.map((avant) => {
    const r = recrits.get(avant.id);
    if (r === undefined) return avant;
    const v = { ...avant.vote, ...r.vote } as TexteDuLot['vote'];
    const vote = { ...v, etape: v.issue === 'adopte' && v.objet !== 'resolution' ? 'navette' : 'aucune', suite: null } as TexteDuLot['vote'];
    const t = { ...structuredClone(avant), ...r, vote, erratum: r.erratum ?? null } as TexteDuLot;
    return { ...t, empreinte: empreinteDuTexte(t) };
  });
  return { ...depart, textes };
}

/** Rejoue un cas : les constats de C21, écrits comme dans les cas. Avec des déclarations, elles s'appliquent d'abord au
 *  registre d'avant (`registreDuCas`), comme dans l'outil. */
export function rejouer(lot: FichierTextes, entrees: string | null,
  o: { premierJour: string; jourDeJeuImport: string | null; jourDuGel?: string | null; lectures?: LecturesDesEntrees | null;
    declarations?: DeclarationsDuCas | null }): string[] {
  const { registre } = registreDuCas(lot, entrees, o);
  const v = controlerLot(lot, {
    premierJour: o.premierJour, jourDeJeuImport: o.jourDeJeuImport, ...(o.lectures ? { lectures: o.lectures } : {}),
    ...(o.jourDuGel ? { jourDuGel: o.jourDuGel } : {}),
    ...(entrees === null && !o.declarations ? {} : { entrees: registre }),
  });
  return v.constats.filter((x) => x.controle === 'C21').map(ecrit);
}

if (process.argv[1] !== undefined && fileURLToPath(import.meta.url) === process.argv[1]) {
  const sortie = process.argv[2] ?? FICHIER_DES_CAS;
  writeFileSync(sortie, fichierDesCas());
  process.stdout.write(`Cas communs de C21 écrits : ${casCommuns().length} cas.\n`);
}

// La raison écrite, lot 2 : l'examen d'une phrase (D-142 point 2 ; D-154 points 11 et 12 ;
// docs/etape-6/rapports/raison-ecrite-plan-backend.md, parties 1.6 et 2.7 ; revue du lot,
// docs/etape-6/rapports/raison-ecrite-lot2-revue.md). Ni base, ni route : rien ne l'appelle encore, hors de ses tests
// (tests/socle/raison-ecrite-sans-base.test.ts). Le chiffrement de la phrase est dans crypto.ts (`chiffrerEcrite`), avec
// les autres lieux chiffrés par CLE_REPONSES.
//
// L'examen (`examinerPhrase`), une seule fois, avant tout chiffrement, dans cet ordre :
// 1. la forme normale, celle de l'écran (public/phrase-ecrite.js) : NFC, espaces resserrées. Vide, c'est « aucune »,
//    sans phrase ;
// 2. « longueur » : 80 signes (graphèmes) et 320 octets au plus ;
// 3. « lignes » : une seule ligne, rien d'invisible. Aucun caractère de contrôle, ni invisible, ni inverseur de sens, ni
//    le blanc braille U+2800. Le joint U+200D et le sélecteur U+FE0F ne sont permis que dans un émoji ou une touche
//    (« 1️⃣ ») : seuls, ou collés à une lettre, ils feraient une phrase qu'on ne voit pas. Les drapeaux de l'Angleterre,
//    de l'Écosse et du pays de Galles sont permis (leurs étiquettes sont invisibles, mais seulement dans cette forme) ;
// 4. « lien » : ni « http », ni « www », ni « :// », ni « @ », ni « mot.mot » (« exemple.fr ») ;
// 5. « chiffres » : aucune suite de 9 chiffres ou plus, le but étant le numéro de téléphone (« 06 12 34 56 78 »,
//    « 6 12 34 56 78 ») ; « 100 000 logements », « 2026-2027 » et « 1 500 000 » passent. Le plan disait 6 : le seuil
//    de 9 est le choix de l'orchestrateur après la revue (défaut 4) ;
// 6. « mot » : aucun mot ni aucune suite de mots de la liste (src/serveur/injures.ts ; D-154 point 11), mot entier par
//    mot entier ;
// 7. « pseudo » : aucun pseudo des cercles de l'auteur, le sien compris, mot entier par mot entier.
// Le premier motif trouvé est rendu.
//
// Les filtres 4 à 7 lisent une même forme, faite pour être difficile à tromper : le joint, les étiquettes et les
// cadres d'émoji retirés (« 0️⃣6️⃣ » devient « 06 »), les apostrophes rangées parmi les lettres (U+02BC, U+02BB)
// changées en apostrophe, puis NFKC (« ｗｗｗ » devient « www », « ① » devient « 1 »), puis `pseudoComparaison`
// (src/regles/cercle.ts : sans majuscules, sans accents, sans lettres imitées). La suite de chiffres se cherche aussi
// sur la forme d'avant `pseudoComparaison`, dont la table change des chiffres arabes, persans ou devanagari en lettres.
// Les filtres de mots (6 et 7) coupent la forme en mots : des lettres, des chiffres et « @ ».
// - Une apostrophe, droite ou courbe, un trait d'union, une espace séparent (Juridique, consigne 1 ; D-154 point 11) :
//   « l'enculé » donne « l » et « encule », « lèche-cul » donne « leche » et « cul ».
// - Les chiffres et « @ » restent dans le mot : « c0n » est un seul mot. Dans un mot qui a au moins une lettre, 0, 3,
//   4, @ et 5 se lisent o, e, a, a et s (plan, 2.7) ; « c0n » se lit « con ». Un nombre seul ne change pas : « 154
//   députés » ne devient pas « isa députés ».
// - Provisoire, D-154 point 12 : le 1 se lit des deux façons, i et l (« abrut1 », « sa1ope »). Chaque mot qui a un 1 est
//   lu deux fois, tous ses 1 en i, puis tous en l.
// - Provisoire, D-154 point 12 : une lettre écrite trois fois ou plus de suite se lit aussi bien une fois que deux
//   (« connnnard » se lit « connard », « saloooope » se lit « salope ») ; deux lettres restent deux (« salle » n'est pas
//   « sale »).
//
// Rien de la phrase n'est gardé (Juridique, consigne 2 ; D-154 point 11) : le module n'écrit dans aucun journal, ne
// compte rien, et aucune de ses erreurs ne la contient. Un refus ne rend que son motif.

import { compterSignes, longueurPermise, normaliserPhrase, signes } from '../../public/phrase-ecrite.js';
import { pseudoComparaison } from '../regles/cercle.ts';

// Sans `Intl.Segmenter`, le compte des signes se ferait en points de code, sans rien dire : le serveur s'arrête plutôt
// (revue du lot, défaut 5). Node 22 l'a toujours ; ce contrôle joue dès que le module est importé.
if (typeof Intl.Segmenter !== 'function') throw new Error('raison écrite : Intl.Segmenter manque, le compte des signes serait faux');

/** Les motifs d'un refus : une liste fermée (plan, 2.1), dans l'ordre où l'examen les cherche. */
export const MOTIFS_REFUS_ECRITE = ['longueur', 'lignes', 'lien', 'chiffres', 'mot', 'pseudo'] as const;
export type MotifRefusEcrite = (typeof MOTIFS_REFUS_ECRITE)[number];

/** Une phrase sortie de l'examen : normalisée, dans la limite, passée par les filtres. Seule forme que le
 *  chiffrement (crypto.ts, `chiffrerEcrite`) accepte : on ne chiffre jamais une phrase qui n'a pas été examinée. */
export type PhraseEcrite = string & { readonly __phraseEcrite: true };

/** `phrase: null` : la phrase était vide après nettoyage, la raison reste « aucune », sans phrase. */
export type ExamenDeLaPhrase =
  | { readonly ok: true; readonly phrase: PhraseEcrite | null }
  | { readonly ok: false; readonly motif: MotifRefusEcrite };

/** Ce que l'examen doit savoir de l'auteur. `proches` : les pseudos de tous les membres de tous ses cercles au moment
 *  d'écrire, puisque la phrase est lue partout (plan, 2.7). Son propre pseudo est à part, pour ne pas être oublié :
 *  sans lui, la carte « sans nom » porterait son nom. */
export type AuteurDeLaPhrase = { readonly pseudo: string; readonly proches: readonly string[] };

/** Une lecture d'un mot, en suites de signes identiques : « connard » donne c, o, n, a, r, d, et 1, 1, 2, 1, 1, 1 fois. */
export type LectureDuMot = { readonly signes: readonly string[]; readonly fois: readonly number[] };
/** Un mot du filtre : une lecture, ou deux s'il a un 1 (lu i, puis l). */
export type MotDuFiltre = { readonly lectures: readonly LectureDuMot[] };
/** Une liste de mots prête pour le filtre : chaque entrée, mot seul ou suite de mots, ramenée à la forme des mots. */
export type MotsInterdits = { readonly suites: readonly (readonly MotDuFiltre[])[] };

/** Un pseudo de moins de 3 signes (« Al », « Jo ») est ignoré : il refuserait des phrases ordinaires. */
export const PSEUDO_SIGNES_MIN = 3;

/** Au-delà, la phrase est trop longue sans même la lire : une forme normale de 320 octets n'a pas plus de 320 unités,
 *  et cette marge laisse les espaces en trop et les accents tapés en deux touches. Un garde-fou, pas une règle. */
const UNITES_MAX_AVANT_NORMALISATION = 4096;

const INTERDIT = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}\p{Cs}\p{Default_Ignorable_Code_Point}\u2800]/u;
const PERMIS = new Set(['\u200D', '\uFE0F']);
const JOINT_OU_SELECTEUR = /[\u200D\uFE0F]/u;
const EMOJI = /\p{Extended_Pictographic}/u;
const TOUCHE = /^[0-9#*]\uFE0F?\u20E3$/u;
const ETIQUETTE = /[\u{E0020}-\u{E007F}]/u;
/** Un drapeau de région (🏴 et une étiquette comme « gbeng », puis la fin d'étiquette) : la seule place permise des
 *  étiquettes, invisibles partout ailleurs (UTS #51, emoji_tag_sequence). */
const DRAPEAU_A_ETIQUETTES = /^\u{1F3F4}[\u{E0030}-\u{E0039}\u{E0061}-\u{E007A}]{3,6}\u{E007F}$/u;

/** Retirés de la forme du filtre : le joint, les étiquettes et les cadres (le cadre de touche U+20E3, le cercle U+20DD…),
 *  pour qu'un « 0️⃣6️⃣ » se lise « 06 ». */
const RETIRES_DU_FILTRE = /[\u200D\u{E0020}-\u{E007F}\p{Me}]/gu;
/** Deux apostrophes qu'Unicode range parmi les lettres : sans ce changement, « lʼenculé » resterait un seul mot. */
const APOSTROPHES_LETTRES = /[\u02BC\u02BB]/gu;
const LIEN = /http|www|:\/\/|@|[\p{L}\p{N}][.\u3002]\p{L}{2}/u;
/** 9 chiffres ou plus, séparés au plus par trois signes pris parmi l'espace, le point et les tirets. */
const SUITE_DE_CHIFFRES = /\p{Nd}(?:[ .\p{Pd}]{0,3}\p{Nd}){8,}/u;
const MOT = /[\p{L}\p{N}\p{M}@]+/gu;
const LETTRE = /\p{L}/u;
const CHIFFRE_POUR_LETTRE: Readonly<Record<string, string>> = { 0: 'o', 3: 'e', 4: 'a', 5: 's', '@': 'a' };

/** Une seule ligne, rien d'invisible : aucun caractère de contrôle (retours à la ligne compris), de format, de
 *  séparation de ligne ou de paragraphe, aucune moitié de paire, aucun caractère qui ne s'affiche pas ; le joint et le
 *  sélecteur seulement dans un émoji ou une touche ; les étiquettes seulement dans un drapeau. */
function uneLigneVisible(phrase: string): boolean {
  for (const signe of signes(phrase)) {
    if (ETIQUETTE.test(signe)) {
      if (!DRAPEAU_A_ETIQUETTES.test(signe)) return false;
      continue;
    }
    if (JOINT_OU_SELECTEUR.test(signe) && !EMOJI.test(signe) && !TOUCHE.test(signe)) return false;
    for (const c of signe) if (INTERDIT.test(c) && !PERMIS.has(c)) return false;
  }
  return true;
}

/** La forme d'avant `pseudoComparaison` : retraits, NFKC, sans marques combinantes. Elle garde les chiffres de toutes
 *  les écritures. */
function formeDesChiffres(s: string): string {
  return s.replace(RETIRES_DU_FILTRE, '').normalize('NFKC').replace(/\p{Mn}/gu, '');
}

/** La forme que lisent les filtres 4 à 7. */
function formeDuFiltre(s: string): string {
  return pseudoComparaison(s.replace(RETIRES_DU_FILTRE, '').replace(APOSTROPHES_LETTRES, "'").normalize('NFKC'));
}

/** Les lectures d'un mot de la forme du filtre : chiffres et « @ » mis pour des lettres relus en lettres, le 1 lu i
 *  puis l. Un mot sans lettre (un nombre) reste tel quel. */
function lecturesDuMot(mot: string): string[] {
  if (!LETTRE.test(mot)) return [mot];
  const lu = mot.replace(/[0345@]/g, (c) => CHIFFRE_POUR_LETTRE[c] ?? c);
  return lu.includes('1') ? [lu.replaceAll('1', 'i'), lu.replaceAll('1', 'l')] : [lu];
}

function enSuites(lecture: string): LectureDuMot {
  const signesDuMot: string[] = [];
  const fois: number[] = [];
  for (const c of lecture) {
    const dernier = signesDuMot.length - 1;
    if (signesDuMot[dernier] === c) fois[dernier] = (fois[dernier] ?? 0) + 1;
    else {
      signesDuMot.push(c);
      fois.push(1);
    }
  }
  return { signes: signesDuMot, fois };
}

/** Les mots de la forme du filtre, chacun avec ses lectures. */
function motsDuFiltre(s: string): MotDuFiltre[] {
  return (formeDuFiltre(s).match(MOT) ?? []).map((m) => ({ lectures: lecturesDuMot(m).map(enSuites) }));
}

/** La lecture d'un mot de la phrase est-elle celle d'un mot cherché ? Les mêmes signes, dans le même ordre, autant de
 *  fois chacun ; une lettre lue trois fois ou plus vaut aussi bien une fois que deux. */
function memeLecture(lu: LectureDuMot, cherche: LectureDuMot): boolean {
  if (lu.signes.length !== cherche.signes.length) return false;
  return lu.signes.every((c, i) => {
    const n = lu.fois[i] ?? 0;
    return c === cherche.signes[i] && (n === cherche.fois[i] || (n >= 3 && LETTRE.test(c)));
  });
}

/** Le mot de la phrase est le mot cherché si l'une de ses lectures est l'une des siennes. */
function memeMot(lu: MotDuFiltre, cherche: MotDuFiltre): boolean {
  return lu.lectures.some((a) => cherche.lectures.some((b) => memeLecture(a, b)));
}

/** Vrai si `suite` paraît, mot pour mot et dans l'ordre, dans `mots`. */
function contientLaSuite(mots: readonly MotDuFiltre[], suite: readonly MotDuFiltre[]): boolean {
  if (suite.length === 0) return false;
  for (let i = 0; i + suite.length <= mots.length; i++) {
    if (suite.every((m, j) => {
      const lu = mots[i + j];
      return lu !== undefined && memeMot(lu, m);
    })) return true;
  }
  return false;
}

/** Prépare une liste de mots interdits (src/serveur/injures.ts) : des mots seuls et des suites de mots. Une entrée sans
 *  aucune lettre ni aucun chiffre (un émoji seul) est une erreur de la liste : elle arrête le démarrage plutôt que
 *  d'être ignorée en silence. L'erreur dit son rang, jamais son contenu. */
export function motsInterdits(liste: readonly string[]): MotsInterdits {
  const suites = liste.map((entree, i) => {
    const suite = motsDuFiltre(entree);
    if (suite.length === 0) throw new RangeError(`liste de mots : l'entrée ${i + 1} n'a aucun mot`);
    return Object.freeze(suite);
  });
  return Object.freeze({ suites: Object.freeze(suites) });
}

/** La suite de mots d'un pseudo, ou null s'il est ignoré (moins de 3 signes, ou aucune lettre ni aucun chiffre). */
function suiteDuPseudo(pseudo: string): readonly MotDuFiltre[] | null {
  const mots = formeDuFiltre(pseudo).match(MOT) ?? [];
  return compterSignes(mots.join('')) < PSEUDO_SIGNES_MIN ? null : mots.map((m) => ({ lectures: lecturesDuMot(m).map(enSuites) }));
}

/**
 * L'examen d'une phrase écrite : la phrase normalisée (ou null, sans phrase), ou le premier motif de refus. Exemples,
 * avec « Inès » parmi les proches : « Trop  cher. » donne « Trop cher. » ; « Appelle le 06 12 34 56 78 » donne
 * « chiffres » ; « C'est l'avis d'Inès » donne « pseudo » ; « C'est normal » passe, même avec une proche nommée « Al ».
 */
export function examinerPhrase(brut: string, auteur: AuteurDeLaPhrase, interdits: MotsInterdits): ExamenDeLaPhrase {
  if (brut.length > UNITES_MAX_AVANT_NORMALISATION) return { ok: false, motif: 'longueur' };
  const phrase = normaliserPhrase(brut);
  if (phrase === '') return { ok: true, phrase: null };
  if (!longueurPermise(phrase)) return { ok: false, motif: 'longueur' };
  if (!uneLigneVisible(phrase)) return { ok: false, motif: 'lignes' };
  const forme = formeDuFiltre(phrase);
  if (LIEN.test(forme)) return { ok: false, motif: 'lien' };
  if (SUITE_DE_CHIFFRES.test(forme) || SUITE_DE_CHIFFRES.test(formeDesChiffres(phrase))) return { ok: false, motif: 'chiffres' };
  const mots = motsDuFiltre(phrase);
  if (interdits.suites.some((suite) => contientLaSuite(mots, suite))) return { ok: false, motif: 'mot' };
  for (const pseudo of [auteur.pseudo, ...auteur.proches]) {
    const suite = suiteDuPseudo(pseudo);
    if (suite !== null && contientLaSuite(mots, suite)) return { ok: false, motif: 'pseudo' };
  }
  return { ok: true, phrase: phrase as PhraseEcrite };
}

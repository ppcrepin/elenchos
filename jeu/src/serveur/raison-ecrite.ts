// La raison écrite, lot 2 : l'examen d'une phrase et son chiffrement (D-142 point 2 ;
// docs/etape-6/rapports/raison-ecrite-plan-backend.md, parties 1.3, 1.6 et 2.7). Ni base, ni route : rien ne l'appelle
// encore, hors de ses tests (tests/socle/raison-ecrite-sans-base.test.ts).
//
// L'examen (`examinerPhrase`), une seule fois, avant tout chiffrement, dans cet ordre :
// 1. la forme normale, celle de l'écran (public/phrase-ecrite.js) : NFC, espaces resserrées. Vide, c'est « aucune »,
//    sans phrase ;
// 2. « longueur » : 80 signes (graphèmes) et 320 octets au plus ;
// 3. « lignes » : une seule ligne, sans caractère de contrôle, ni caractère invisible, ni inverseur de sens. Le joint
//    d'émoji (U+200D) et le sélecteur d'émoji (U+FE0F) restent permis, comme les drapeaux de l'Angleterre, de l'Écosse
//    et du pays de Galles (des étiquettes invisibles, mais seulement dans cette forme-là) ;
// 4. « lien » : ni « http », ni « www », ni « :// », ni « @ », ni « mot.mot » (« exemple.fr ») ;
// 5. « chiffres » : aucune suite de 6 chiffres ou plus (« 06 12 34 56 78 ») ; « Les 35 heures » et « 2027 » passent ;
// 6. « mot » : aucun mot de la liste (src/serveur/injures.ts, provisoire), mot entier par mot entier ;
// 7. « pseudo » : aucun pseudo des cercles de l'auteur, le sien compris, mot entier par mot entier.
// Le premier motif trouvé est rendu ; la phrase n'est jamais écrite dans un message d'erreur.
//
// Les filtres 4 à 7 lisent une même forme, faite pour être difficile à tromper : le joint, les étiquettes et les
// cadres d'émoji retirés (« 0️⃣6️⃣ » devient « 06 »), puis NFKC (« ｗｗｗ » devient « www », « ① » devient « 1 »), puis
// `pseudoComparaison` (src/regles/cercle.ts : sans majuscules, sans accents, sans lettres imitées).
// Les filtres de mots (6 et 7) coupent cette forme en mots : des lettres, des chiffres et « @ ». Une apostrophe, droite
// ou courbe, un trait d'union, une espace séparent : « d'Inès » donne « d » et « ines », « lèche-cul » donne « leche » et
// « cul ». Les chiffres et « @ » restent dans le mot : « c0n » est un seul mot. Dans un mot qui a au moins une lettre, 0,
// 1, 3, 4, @ et 5 se lisent o, i, e, a, a et s (« c0n » se lit « con » ; 1 est un i, jamais un l) ; un nombre seul ne
// change pas (« 154 députés » ne devient pas « isa députés »). Enfin, une lettre écrite trois fois ou plus de suite se
// lit aussi bien une fois que deux : « connnnard » se lit « connard », « saloooope » se lit « salope ».
//
// Rien de la phrase n'est gardé : le module n'écrit dans aucun journal, ne compte rien, et aucune de ses erreurs ne la
// contient (un refus ne rend que son motif).
//
// Le chiffrement : la phrase, en UTF-8, bourrée à 322 octets (2 octets de longueur, la phrase, des zéros), puis la
// forme des réponses (src/serveur/crypto.ts) : AES-256-GCM, CLE_REPONSES, version de clé 1, IV de 12 octets, étiquette
// de 16. 351 octets toujours : la longueur stockée ne dit rien de la phrase. Les données associées,
// « elenchos-jeu:ecrite:{joueur}:{texte} », lient la phrase à sa ligne : recopiée sur une autre, elle ne s'ouvre pas.

import { compterSignes, longueurPermise, normaliserPhrase, OCTETS_MAX, signes } from '../../public/phrase-ecrite.js';
import { pseudoComparaison } from '../regles/cercle.ts';
import { chiffrerOctets, dechiffrerOctets } from './crypto.ts';

// --- L'examen ----------------------------------------------------------------------------------------------------

/** Les motifs d'un refus : une liste fermée (plan, 2.1), dans l'ordre où l'examen les cherche. */
export const MOTIFS_REFUS_ECRITE = ['longueur', 'lignes', 'lien', 'chiffres', 'mot', 'pseudo'] as const;
export type MotifRefusEcrite = (typeof MOTIFS_REFUS_ECRITE)[number];

/** Une phrase sortie de l'examen : normalisée, dans la limite, passée par les filtres. Seule forme que le
 *  chiffrement accepte : on ne chiffre jamais une phrase qui n'a pas été examinée. */
export type PhraseEcrite = string & { readonly __phraseEcrite: true };

/** `phrase: null` : la phrase était vide après nettoyage, la raison reste « aucune », sans phrase. */
export type ExamenDeLaPhrase =
  | { readonly ok: true; readonly phrase: PhraseEcrite | null }
  | { readonly ok: false; readonly motif: MotifRefusEcrite };

/** Ce que l'examen doit savoir de l'auteur. `proches` : les pseudos de tous les membres de tous ses cercles au moment
 *  d'écrire, puisque la phrase est lue partout (plan, 2.7). Son propre pseudo est à part, pour ne pas être oublié :
 *  sans lui, la carte « sans nom » porterait son nom. */
export type AuteurDeLaPhrase = { readonly pseudo: string; readonly proches: readonly string[] };

/** Un pseudo de moins de 3 signes (« Al », « Jo ») est ignoré : il refuserait des phrases ordinaires. */
export const PSEUDO_SIGNES_MIN = 3;

/** Au-delà, la phrase est trop longue sans même la lire : une forme normale de 320 octets n'a pas plus de 320 unités,
 *  et cette marge laisse les espaces en trop et les accents tapés en deux touches. Un garde-fou, pas une règle. */
const UNITES_MAX_AVANT_NORMALISATION = 4096;

const INTERDIT = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}\p{Cs}\p{Default_Ignorable_Code_Point}]/u;
const PERMIS = new Set(['\u200D', '\uFE0F']);
const ETIQUETTE = /[\u{E0020}-\u{E007F}]/u;
/** Un drapeau de région (🏴 et une étiquette comme « gbeng », puis la fin d'étiquette) : la seule place permise des
 *  étiquettes, invisibles partout ailleurs (UTS #51, emoji_tag_sequence). */
const DRAPEAU_A_ETIQUETTES = /^\u{1F3F4}[\u{E0030}-\u{E0039}\u{E0061}-\u{E007A}]{3,6}\u{E007F}$/u;

/** Retirés de la forme du filtre : le joint, les étiquettes et les cadres (le cadre de touche U+20E3, le cercle U+20DD…),
 *  pour qu'un « 0️⃣6️⃣ » se lise « 06 ». */
const RETIRES_DU_FILTRE = /[\u200D\u{E0020}-\u{E007F}\p{Me}]/gu;
const LIEN = /http|www|:\/\/|@|[\p{L}\p{N}][.\u3002]\p{L}{2}/u;
/** 6 chiffres ou plus, séparés au plus par trois signes pris parmi l'espace, le point et les tirets. */
const SUITE_DE_CHIFFRES = /\p{Nd}(?:[ .\p{Pd}]{0,3}\p{Nd}){5,}/u;
const MOT = /[\p{L}\p{N}\p{M}@]+/gu;
const LETTRE = /\p{L}/u;
const CHIFFRE_POUR_LETTRE: Readonly<Record<string, string>> = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', '@': 'a' };

/** Un mot du filtre, en suites de signes identiques : « connard » donne c, o, n, a, r, d, et 1, 1, 2, 1, 1, 1 fois. */
export type MotDuFiltre = { readonly signes: readonly string[]; readonly fois: readonly number[] };

/** Une liste de mots prête pour le filtre : chaque entrée, ramenée à la forme des mots. Préparée une fois. */
export type MotsInterdits = { readonly suites: readonly (readonly MotDuFiltre[])[] };

/** Une seule ligne, rien d'invisible : aucun caractère de contrôle (retours à la ligne compris), de format, de
 *  séparation de ligne ou de paragraphe, aucune moitié de paire, aucun caractère qui ne s'affiche pas, sauf les permis. */
function uneLigneVisible(phrase: string): boolean {
  for (const signe of signes(phrase)) {
    if (ETIQUETTE.test(signe)) {
      if (!DRAPEAU_A_ETIQUETTES.test(signe)) return false;
      continue;
    }
    for (const c of signe) if (INTERDIT.test(c) && !PERMIS.has(c)) return false;
  }
  return true;
}

/** La forme que lisent les filtres 4 à 7. */
function formeDuFiltre(s: string): string {
  return pseudoComparaison(s.replace(RETIRES_DU_FILTRE, '').normalize('NFKC'));
}

/** Les mots de la forme du filtre, chiffres et « @ » mis pour des lettres relus en lettres. Un mot sans lettre (un
 *  nombre) reste tel quel. */
function textesDuFiltre(s: string): string[] {
  return (formeDuFiltre(s).match(MOT) ?? []).map((m) => (LETTRE.test(m) ? m.replace(/[01345@]/g, (c) => CHIFFRE_POUR_LETTRE[c] ?? c) : m));
}

function enSuites(mot: string): MotDuFiltre {
  const signesDuMot: string[] = [];
  const fois: number[] = [];
  for (const c of mot) {
    const dernier = signesDuMot.length - 1;
    if (signesDuMot[dernier] === c) fois[dernier] = (fois[dernier] ?? 0) + 1;
    else {
      signesDuMot.push(c);
      fois.push(1);
    }
  }
  return { signes: signesDuMot, fois };
}

function motsDuFiltre(s: string): MotDuFiltre[] {
  return textesDuFiltre(s).map(enSuites);
}

/** Le mot lu dans la phrase est-il le mot cherché ? Les mêmes signes, dans le même ordre, autant de fois chacun ; une
 *  lettre lue trois fois ou plus vaut aussi bien une fois que deux (« connnnard », « saloooope »). */
function memeMot(lu: MotDuFiltre, cherche: MotDuFiltre): boolean {
  if (lu.signes.length !== cherche.signes.length) return false;
  return lu.signes.every((c, i) => {
    const n = lu.fois[i] ?? 0;
    return c === cherche.signes[i] && (n === cherche.fois[i] || (n >= 3 && LETTRE.test(c)));
  });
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

/** Prépare une liste de mots interdits (src/serveur/injures.ts, ou celle de Contenu) : des mots seuls et des suites de
 *  mots. Une entrée sans aucune lettre ni aucun chiffre est une erreur de la liste : refusée tout de suite, au
 *  démarrage, plutôt qu'ignorée en silence. L'erreur dit son rang, jamais son contenu. */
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
  const textes = textesDuFiltre(pseudo);
  return compterSignes(textes.join('')) < PSEUDO_SIGNES_MIN ? null : textes.map(enSuites);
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
  if (SUITE_DE_CHIFFRES.test(forme)) return { ok: false, motif: 'chiffres' };
  const mots = motsDuFiltre(phrase);
  if (interdits.suites.some((suite) => contientLaSuite(mots, suite))) return { ok: false, motif: 'mot' };
  for (const pseudo of [auteur.pseudo, ...auteur.proches]) {
    const suite = suiteDuPseudo(pseudo);
    if (suite !== null && contientLaSuite(mots, suite)) return { ok: false, motif: 'pseudo' };
  }
  return { ok: true, phrase: phrase as PhraseEcrite };
}

// --- Le chiffrement ----------------------------------------------------------------------------------------------

/** 2 octets de longueur, puis la place de la plus longue phrase. */
export const LONGUEUR_ECRITE_CLAIRE = 2 + OCTETS_MAX;
/** Version de clé, IV, étiquette, puis les 322 octets chiffrés : 351, toujours. */
export const LONGUEUR_ECRITE_CHIFFREE = 1 + 12 + 16 + LONGUEUR_ECRITE_CLAIRE;

const lieuEcrite = (joueur: string, texte: string) => `elenchos-jeu:ecrite:${joueur}:${texte}`;
const DECODEUR = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });

/** Chiffre une phrase examinée, pour la ligne (joueur, texte). `cle` : CLE_REPONSES. */
export function chiffrerEcrite(cle: Buffer, joueur: string, texte: string, phrase: PhraseEcrite): Buffer {
  const octets = Buffer.from(phrase, 'utf8');
  if (octets.length < 1 || octets.length > OCTETS_MAX) throw new RangeError('phrase');
  const clair = Buffer.alloc(LONGUEUR_ECRITE_CLAIRE);
  clair.writeUInt16BE(octets.length, 0);
  octets.copy(clair, 2);
  return chiffrerOctets(cle, lieuEcrite(joueur, texte), clair);
}

/** Ouvre une phrase chiffrée ; null si elle a été altérée, déplacée sur une autre ligne, chiffrée sous une autre clé,
 *  ou si son bourrage n'est pas exactement celui de `chiffrerEcrite`. */
export function dechiffrerEcrite(cle: Buffer, joueur: string, texte: string, chiffre: Buffer): PhraseEcrite | null {
  const clair = dechiffrerOctets(cle, lieuEcrite(joueur, texte), chiffre, LONGUEUR_ECRITE_CHIFFREE);
  if (clair === null || clair.length !== LONGUEUR_ECRITE_CLAIRE) return null;
  const n = clair.readUInt16BE(0);
  if (n < 1 || n > OCTETS_MAX || clair.subarray(2 + n).some((o) => o !== 0)) return null;
  try {
    return DECODEUR.decode(clair.subarray(2, 2 + n)) as PhraseEcrite;
  } catch {
    return null;
  }
}

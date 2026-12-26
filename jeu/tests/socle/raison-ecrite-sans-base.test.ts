// La raison écrite, lot 2 (src/serveur/raison-ecrite.ts, public/phrase-ecrite.js, le chiffrement dans crypto.ts, la
// liste dans injures.ts ; plan de la raison écrite, partie 5.1, « Validation, sans base » et « Chiffrement » ; D-154
// points 11 et 12 ; revue du lot, docs/etape-6/rapports/raison-ecrite-lot2-revue.md) : la forme normale, le compte des
// signes, les refus, les filtres, la fonction unique d'examen, la liste des mots, le chiffrement en 351 octets.
// Sans base, sans route.

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createCipheriv, randomBytes, randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';
import * as phraseDuServeur from '../../public/phrase-ecrite.js';
import { compterOctets, compterSignes, normaliserPhrase, OCTETS_MAX, SIGNES_MAX, signesParPointsDeCode } from '../../public/phrase-ecrite.js';
import { chiffrerEcrite, dechiffrerEcrite, LONGUEUR_ECRITE_CHIFFREE } from '../../src/serveur/crypto.ts';
import { INJURES, MOTS_SEULS, SUITES_DE_MOTS } from '../../src/serveur/injures.ts';
import {
  examinerPhrase, MOTIFS_REFUS_ECRITE, motsInterdits, type AuteurDeLaPhrase, type ExamenDeLaPhrase, type MotsInterdits, type PhraseEcrite,
} from '../../src/serveur/raison-ecrite.ts';
import { interfaceJs, PUBLIC } from '../interface/aides.ts';

const SERVEUR = join(import.meta.dirname, '..', '..', 'src', 'serveur');
const CLE = randomBytes(32);
const AUTRE_CLE = randomBytes(32);
const JOUEUR = randomUUID();
const TEXTE = randomUUID();
const SANS_PSEUDO: AuteurDeLaPhrase = { pseudo: 'Zz', proches: [] };
const SANS_MOT: MotsInterdits = motsInterdits([]);
/** Une petite liste à part, pour tester le mécanisme sans dépendre de la vraie liste. */
const MOTS_DU_TEST = motsInterdits(['con', 'connard', 'enculé', 'abruti', 'salope', 'fils de pute', 'lèche-cul']);
const VRAIE_LISTE = motsInterdits(INJURES);

const examiner = (s: string, auteur: AuteurDeLaPhrase = SANS_PSEUDO, mots: MotsInterdits = SANS_MOT): ExamenDeLaPhrase =>
  examinerPhrase(s, auteur, mots);
const motif = (s: string, auteur?: AuteurDeLaPhrase, mots?: MotsInterdits): string | null => {
  const r = examiner(s, auteur, mots);
  return r.ok ? null : r.motif;
};
/** Passe : la phrase normalisée. */
const passe = (s: string, auteur?: AuteurDeLaPhrase, mots?: MotsInterdits): PhraseEcrite => {
  const r = examiner(s, auteur, mots);
  assert.ok(r.ok, `refusée (${r.ok ? '' : r.motif}) : ${JSON.stringify(s)}`);
  assert.notEqual(r.phrase, null, `sans phrase : ${JSON.stringify(s)}`);
  return r.phrase as PhraseEcrite;
};
const refusee = (s: string, attendu: string, auteur?: AuteurDeLaPhrase, mots?: MotsInterdits) =>
  assert.equal(motif(s, auteur, mots), attendu, JSON.stringify(s));

const FAMILLE = '\u{1F468}\u200D\u{1F469}\u200D\u{1F467}\u200D\u{1F466}'; // 👨‍👩‍👧‍👦, 7 points de code, 25 octets
const DRAPEAU_FR = '\u{1F1EB}\u{1F1F7}';
const ANGLETERRE = '\u{1F3F4}\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}';
const COEUR = '\u2764\uFE0F';
const E_EN_UNE_TOUCHE = '\u00E9';
const E_EN_DEUX_TOUCHES = 'e\u0301';

// --- La forme normale -------------------------------------------------------------------------------------------

test('la forme normale : NFC, espaces du début et de la fin retirées, plusieurs espaces réduites à une', () => {
  assert.equal(normaliserPhrase('  Trop   cher.  '), 'Trop cher.');
  // Toute espace d'Unicode devient une espace ordinaire : insécable, fine, cadratin, idéographique.
  assert.equal(normaliserPhrase('Trop\u00A0cher\u202F!\u2003\u3000'), 'Trop cher !');
  assert.equal(normaliserPhrase(`Caf${E_EN_DEUX_TOUCHES}`), `Caf${E_EN_UNE_TOUCHE}`);
  // Un retour à la ligne n'est pas une espace : il reste, pour être refusé.
  assert.equal(normaliserPhrase('Trop\ncher'), 'Trop\ncher');
  assert.equal(normaliserPhrase('Trop cher\n'), 'Trop cher\n');
  // Appliquée deux fois, elle ne change rien.
  for (const s of ['  a  b ', `${E_EN_DEUX_TOUCHES}  ${FAMILLE} `, '\u00A0x\u202F']) assert.equal(normaliserPhrase(normaliserPhrase(s)), normaliserPhrase(s));
});

test('une phrase vide après nettoyage vaut « sans phrase » : la raison reste « aucune »', () => {
  for (const s of ['', ' ', '     ', '\u00A0\u202F\u3000']) assert.deepEqual(examiner(s), { ok: true, phrase: null }, JSON.stringify(s));
  // Un caractère invisible n'est pas une espace : la phrase n'est pas vide, elle est refusée.
  refusee('\u200B', 'lignes');
  assert.equal(passe('  Trop   cher.  '), 'Trop cher.');
});

// --- Le compte --------------------------------------------------------------------------------------------------

test('un signe est un graphème : une famille en émoji compte 1, un « é » tapé de deux façons compte 1', () => {
  assert.equal(compterSignes(FAMILLE), 1);
  assert.equal(compterOctets(FAMILLE), 25);
  assert.equal(compterSignes(E_EN_UNE_TOUCHE), 1);
  assert.equal(compterSignes(E_EN_DEUX_TOUCHES), 1);
  assert.equal(compterSignes(DRAPEAU_FR), 1);
  assert.equal(compterSignes(ANGLETERRE), 1);
  assert.equal(compterSignes(COEUR), 1);
  assert.equal(compterSignes('\u{1F44D}\u{1F3FD}'), 1); // 👍🏽
  assert.equal(compterSignes('1\uFE0F\u20E3'), 1); // 1️⃣
  assert.equal(compterSignes('Trop cher.'), 10);
  // Les deux « é » donnent la même phrase, et le même compte.
  assert.equal(passe(`Caf${E_EN_DEUX_TOUCHES} trop cher`), passe(`Caf${E_EN_UNE_TOUCHE} trop cher`));
  assert.equal(compterOctets(`Caf${E_EN_UNE_TOUCHE}`), 5);
});

test('la longueur : 80 signes et 320 octets au plus, comptés sur la forme normale', () => {
  assert.equal(SIGNES_MAX, 80);
  assert.equal(OCTETS_MAX, 320);
  passe('a'.repeat(80));
  refusee('a'.repeat(81), 'longueur');
  passe(`   ${'a'.repeat(80)}   `); // les espaces en trop ne comptent pas
  passe(`a${' '.repeat(50)}${'b'.repeat(78)}`); // 80 signes une fois resserrées
  passe(E_EN_DEUX_TOUCHES.repeat(80)); // 160 unités tapées, 80 signes, 160 octets
  passe('\u{1F600}'.repeat(80)); // 80 signes, 320 octets tout juste
  refusee('\u{1F600}'.repeat(81), 'longueur');
  // 13 familles : 13 signes, mais 325 octets. 12 passent (300 octets).
  passe(FAMILLE.repeat(12));
  refusee(FAMILLE.repeat(13), 'longueur');
  refusee(FAMILLE.repeat(80), 'longueur');
  // Une phrase énorme est refusée sans être lue.
  refusee('a'.repeat(100_000), 'longueur');
});

// --- Une seule ligne, rien d'invisible ----------------------------------------------------------------------------

test('les quatre formes de retour à la ligne sont refusées, au milieu comme à la fin', () => {
  for (const r of ['\n', '\r', '\r\n', '\u2028', '\u2029']) {
    refusee(`Trop${r}cher`, 'lignes');
    refusee(`Trop cher${r}`, 'lignes');
  }
});

test('les caractères de contrôle, les invisibles et les inverseurs de sens sont refusés', () => {
  const controles = ['\u0000', '\t', '\u000B', '\u000C', '\u001B', '\u007F', '\u0085', '\u009F'];
  const invisibles = [
    '\u200B', '\u2060', '\uFEFF', '\u00AD', '\u200C', '\u034F', '\u180E', '\u2061', '\u3164', '\uFFA0', '\u115F', '\uFE00', '\u{E0001}', '\u2800',
  ];
  const inverseurs = ['\u061C', '\u200E', '\u200F', '\u202A', '\u202B', '\u202C', '\u202D', '\u202E', '\u2066', '\u2067', '\u2068', '\u2069'];
  for (const c of [...controles, ...invisibles, ...inverseurs]) {
    refusee(`Trop${c}cher`, 'lignes');
    refusee(`${c}Trop cher`, 'lignes');
  }
  // Une moitié de paire (un émoji coupé) n'est pas un texte.
  refusee('Trop \uD83D cher', 'lignes');
  refusee('Trop cher \uDE00', 'lignes');
});

test('une phrase invisible est refusée : le joint, le sélecteur et le blanc braille seuls (revue, défaut 1)', () => {
  refusee('\u200D', 'lignes');
  refusee('\uFE0F', 'lignes');
  refusee('\u2800', 'lignes');
  refusee('\u200D\uFE0F\u200D', 'lignes');
  refusee('\u2800\u2800\u2800', 'lignes');
  // Collés à une lettre, hors d'un émoji : refusés aussi. « Quel c\u200Don » s'affiche « Quel con ».
  for (const s of ['Quel c\u200Don', 'Quel c\uFE0Fon', 'Voir h\u200Dttp', 'Trop\uFE0F cher', 'a\u200D', '1\uFE0F']) refusee(s, 'lignes');
});

test('le joint d’émoji U+200D et le sélecteur U+FE0F restent permis dans un émoji ou une touche, et les drapeaux', () => {
  assert.equal(passe(`Pour la ${FAMILLE}`), `Pour la ${FAMILLE}`);
  assert.equal(passe(`J’adore ${COEUR}`), `J’adore ${COEUR}`);
  passe('\u{1F9D1}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FF}'); // 🧑🏽‍🤝‍🧑🏿
  passe('\u{1F3F3}\uFE0F\u200D\u{1F308}'); // 🏳️‍🌈
  passe('\u2764\uFE0F\u200D\u{1F525}'); // ❤️‍🔥
  passe('\u00A9\uFE0F et \u2122\uFE0F'); // ©️ et ™️
  passe(`${DRAPEAU_FR} et ${ANGLETERRE}`);
  passe('Les touches : 1\uFE0F\u20E3 #\uFE0F\u20E3 *\u20E3');
  // Les étiquettes, invisibles, ne sont permises que dans un drapeau.
  refusee('Trop\u{E0041}\u{E0042}cher', 'lignes');
  refusee('\u{1F3F4}\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}', 'lignes'); // sans la fin d'étiquette
  refusee(`\u{1F3F4}${'\u{E0061}'.repeat(20)}\u{E007F}`, 'lignes'); // un texte caché dans un drapeau
});

// --- Sans lien, sans numéro --------------------------------------------------------------------------------------

test('sans lien : http, www, ://, mot.mot, « @ », sous toutes leurs formes', () => {
  for (const s of [
    'Voir http truc', 'Voir HTTPS', 'Tout est sur www', 'ftp://serveur', 'Lis exemple.fr', 'Lis EXEMPLE.FR', 'Va sur exemple.com/page',
    'jean@exemple.invalid', 'Écris à @jean', 'Lis exemple\u3002fr', 'Lis exemple\uFF0Efr', 'Lis exemple\u2024fr',
    '\uFF57\uFF57\uFF57', 'Écris à \uFF20jean', 'Écris à \uFE6Bjean', 'Voir htt\u0440', 'M.Dupont',
  ]) refusee(s, 'lien');
  // Écrit en lettres, ou avec une espace après le point, cela passe : la limite d'un filtre sans IA (D-043 point 3).
  for (const s of [
    'Tout est sur exemple point fr', 'Il a dit non. Puis oui.', 'Non...mais si', 'Non… mais si', 'Plus 3.5 % par an', 'U.S.A.',
    'p. ex. le budget', 'Les 35 heures', 'En 2027',
  ]) passe(s);
});

test('sans numéro de téléphone : aucune suite de 9 chiffres ou plus (revue, défaut 4)', () => {
  for (const s of [
    '06 12 34 56 78', '+33 6 12 34 56 78', '6 12 34 56 78', 'Appelle le 0612345678', '06.12.34.56.78', '06-12-34-56-78',
    '06\u00A012\u00A034\u00A056\u00A078', '06 – 12 – 34 – 56 – 78', '06\u201112\u201134\u201156\u201178', '612345678',
    '\u2460\u2461\u2462\u2463\u2464\u2465\u2466\u2467\u2468', // ①…⑨
    '\u{1D7CE}\u{1D7D4}\u{1D7CF}\u{1D7D0}\u{1D7D1}\u{1D7D2}\u{1D7D3}\u{1D7D4}\u{1D7D5}', // chiffres mathématiques
    [...'0612345678'].map((c) => `${c}\uFE0F\u20E3`).join(''), // en touches émoji
  ]) refusee(s, 'chiffres');
  // Les grands nombres et les années qui se suivent passent désormais ; seul un nombre de 9 chiffres reste refusé.
  for (const s of [
    'Les 35 heures', '2027', 'En 2027, et en 2032', '100 000 logements', '500 000 emplois', 'Le budget 2026-2027', '1 500 000',
    '35 h', '1,5 million', 'Le 12/05/2027', 'Le 12.05.2027', '06 12 34 56',
  ]) passe(s);
  refusee('100 000 000 €', 'chiffres');
});

test('un numéro en chiffres arabes, persans ou devanagari est refusé aussi (revue, défaut 3)', () => {
  refusee('\u0660\u0666\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668', 'chiffres'); // ٠٦١٢٣٤٥٦٧٨
  refusee('\u06F0\u06F6\u06F1\u06F2\u06F3\u06F4\u06F5\u06F6\u06F7\u06F8', 'chiffres'); // ۰۶۱۲۳۴۵۶۷۸
  refusee('\u0966\u096C\u0967\u0968\u0969\u096A\u096B\u096C\u096D\u096E', 'chiffres'); // ०६१२३४५६७८
  refusee('Appelle le \u0660\u0666 \u0661\u0662 \u0663\u0664 \u0665\u0666 \u0667\u0668', 'chiffres');
  passe('\u0662\u0660\u0662\u0667'); // ٢٠٢٧ : quatre chiffres
});

// --- Les mots interdits ------------------------------------------------------------------------------------------

test('les mots interdits : mot entier par mot entier, en suite pour une suite de mots', () => {
  for (const s of [
    'Quel con', 'QUEL CON', 'Quel \u0441on', 'Un con, voilà', 'Espèce d’enculé', 'Espèce d’ENCULÉ', 'Espèce d’encule', 'Fils de pute',
    'fils   de   pute', 'FILS DE PUTE',
  ]) refusee(s, 'mot', SANS_PSEUDO, MOTS_DU_TEST);
  // « con » ne refuse ni « conseil », ni « Conseil d’État », ni « cons » (absent de cette petite liste). Une suite ne se
  // trouve que mot après mot, dans l'ordre.
  for (const s of ['Un bon conseil', 'Le Conseil d’État', 'Les cons', 'Lacon', 'Fils de Pierre', 'De pute en fils']) passe(s, SANS_PSEUDO, MOTS_DU_TEST);
});

test('l’apostrophe et le trait d’union coupent les mots : « l’enculé », « lèche-cul » (Juridique, consigne 1)', () => {
  for (const s of [
    "C'est l'enculé", 'C’est l’enculé', 'C’est l’ENCULE', 'C\u02BCest l\u02BCenculé', 'C\u02BBest l\u02BBenculé', 'Quel lèche-cul',
    'Quel lèche cul', 'Quel LECHE-CUL', 'Quel lèche\u2010cul',
  ]) refusee(s, 'mot', SANS_PSEUDO, MOTS_DU_TEST);
  for (const s of ['Quel lèche-vitrine', 'Le cul-de-sac', 'Lèche les bottes']) passe(s, SANS_PSEUDO, MOTS_DU_TEST);
});

test('les chiffres mis pour des lettres, gardés dans le mot : 0, 3, 4, @, 5 (plan, 2.7) ; un nombre seul ne change pas', () => {
  for (const s of ['Quel c0n', 'Quel C0N', 'Espèce d’3ncul3', 'Fil5 d3 put3', 'Quel 4bruti', 'Quel s4l0p3']) {
    refusee(s, 'mot', SANS_PSEUDO, MOTS_DU_TEST);
  }
  // Un nombre seul n'est pas relu en lettres : « 35 » ne devient pas « es », « 154 » ne devient pas « isa ».
  passe('Les 35 heures', SANS_PSEUDO, motsInterdits(['es']));
  passe('Les 154 députés', { pseudo: 'Hugo', proches: ['Isa'] });
  refusee('Les 15a députés', 'pseudo', { pseudo: 'Hugo', proches: ['Isa'] });
});

test('provisoire, D-154 point 12 : le 1 se lit des deux façons, i et l', () => {
  refusee('Quel abrut1', 'mot', SANS_PSEUDO, MOTS_DU_TEST); // lu i
  refusee('Quel sa1ope', 'mot', SANS_PSEUDO, MOTS_DU_TEST); // lu l
  refusee('Quel 4bru71', 'mot', SANS_PSEUDO, motsInterdits(['abru7i'])); // lu i
  // Tous les 1 d'un mot se lisent pareil : « 1o1 » vaut « ioi » ou « lol », jamais « iol ».
  passe('Quel 1o1', SANS_PSEUDO, motsInterdits(['iol']));
  refusee('Quel 1o1', 'mot', SANS_PSEUDO, motsInterdits(['lol']));
  refusee('Quel 1o1', 'mot', SANS_PSEUDO, motsInterdits(['ioi']));
  refusee('In1s a tort', 'pseudo', { pseudo: 'Hugo', proches: ['Inis'] });
  refusee('1ea a tort', 'pseudo', { pseudo: 'Hugo', proches: ['Léa'] });
});

test('provisoire, D-154 point 12 : une lettre écrite trois fois ou plus vaut une ou deux ; deux restent deux', () => {
  for (const s of [
    'Quel connnnard', 'Quel CONNNNNARD', 'Quel c0nnnn4rd', 'Quel cooonnnnaaard', 'Quel saloooope', 'Quel cooon', 'Quel 3nnncul3',
  ]) refusee(s, 'mot', SANS_PSEUDO, MOTS_DU_TEST);
  // Deux lettres de suite restent deux : une lettre doublée n'est pas une lettre répétée.
  passe('Quel coon', SANS_PSEUDO, MOTS_DU_TEST);
  passe('Quel conard', SANS_PSEUDO, motsInterdits(['connard']));
  refusee('Quel conard', 'mot', SANS_PSEUDO, motsInterdits(['conard']));
  refusee('Innnès a tort', 'pseudo', { pseudo: 'Hugo', proches: ['Inès'] });
});

test('le code ne dépend pas de la liste : sans liste, rien n’est refusé pour un mot', () => {
  passe('Quel con', SANS_PSEUDO, SANS_MOT);
  refusee('Quel con', 'mot', SANS_PSEUDO, motsInterdits(['con']));
  refusee('Quel imbécile', 'mot', SANS_PSEUDO, motsInterdits(['imbécile']));
  // Une entrée sans aucun mot (un émoji seul) est une erreur de la liste, vue au démarrage ; l'erreur dit son rang, pas
  // son contenu.
  assert.throws(() => motsInterdits(['']), RangeError);
  assert.throws(() => motsInterdits(['ok', '\u{1F595}']), (e: unknown) => e instanceof RangeError && !e.message.includes('\u{1F595}') && e.message.includes('2'));
});

// --- La vraie liste (D-154 point 11) -------------------------------------------------------------------------------

test('la vraie liste : 279 mots seuls et 91 suites, sa source en tête, aucune entrée n’arrête le démarrage', () => {
  assert.equal(MOTS_SEULS.length, 279);
  assert.equal(SUITES_DE_MOTS.length, 91);
  assert.deepEqual(INJURES, [...MOTS_SEULS, ...SUITES_DE_MOTS]);
  assert.equal(new Set(INJURES).size, INJURES.length, 'aucun doublon');
  assert.ok(MOTS_SEULS.every((m) => !m.includes(' ')) && SUITES_DE_MOTS.every((m) => m.includes(' ')));
  const tete = readFileSync(join(SERVEUR, 'injures.ts'), 'utf8').split('\n').slice(0, 8).join('\n');
  assert.match(tete, /Source : Contenu/);
  assert.match(tete, /relu par Juridique/);
  assert.match(tete, /D-154 point 11/);
  assert.equal(VRAIE_LISTE.suites.length, 370);
  // Chaque entrée est refusée dans une phrase, et chaque suite de deux ou trois mots se cherche entière.
  for (const mot of INJURES) refusee(`C’est ${mot}, voilà`, 'mot', SANS_PSEUDO, VRAIE_LISTE);
});

test('la vraie liste : les mots ordinaires de débat passent, les injures sont refusées', () => {
  for (const s of [
    'Un bon conseil', 'Je vote contre', 'La salle est pleine', 'C’est bête', 'Ce projet est nul', 'Un discours fasciste',
    'Jouir d’un droit', "Jouir d'un droit", 'Les salles de classe', 'Le Conseil constitutionnel', 'Les cotisations sociales',
    'Il faut contrer la fraude', 'Sale temps pour les retraites', 'Les 35 heures', 'Le budget 2026-2027',
    // La phrase du cercle de démonstration (D-154 point 7).
    'Je pense d’abord à ce que ça changerait dans la vie de tous les jours.',
  ]) passe(s, SANS_PSEUDO, VRAIE_LISTE);
  for (const s of ["C'est l'enculé", 'Quel lèche-cul', 'Sale juif', 'SALES JUIFS', 'Quel c0n', 'Une tchoin', 'Ferme ta gueule', 'T4 GUEULE']) {
    refusee(s, 'mot', SANS_PSEUDO, VRAIE_LISTE);
  }
  // « sale » seul, ou suivi d'un mot qui n'est pas dans la liste, passe : la liste nomme les groupes, pas « sale ».
  for (const s of ['Ta voiture', 'La gueule de bois', 'Gueule ta', 'C’est sale', 'Sale gosse']) passe(s, SANS_PSEUDO, VRAIE_LISTE);
});

// --- Les pseudos -------------------------------------------------------------------------------------------------

test('les pseudos : casse, accents, lettres imitées, plusieurs mots, mot entier', () => {
  const auteur: AuteurDeLaPhrase = { pseudo: 'Hugo', proches: ['Inès', 'Jean-Pierre', 'Marie Claire', 'Marc'] };
  for (const s of [
    'Inès a tort', 'INES a tort', 'ines a tort', 'C’est l’avis d’Inès', "C'est l'avis d'Inès", 'C\u02BCest l\u02BCavis d\u02BCInès',
    'Comme Inès.', `In${E_EN_DEUX_TOUCHES}s a tort`, '\u0406n\u00E8s a tort', 'In3s a tort', 'Jean-Pierre a raison', 'jean pierre a raison',
    'Jean–Pierre', 'Marie Claire pense ça', 'marie-claire', 'Marc a raison',
  ]) refusee(s, 'pseudo', auteur);
  // Mot entier : un pseudo dans un mot plus long ne refuse rien. Un pseudo de plusieurs mots se cherche en suite.
  for (const s of ['Inestimable', 'Le marché', 'Il faut marcher', 'Marie pense ça', 'C’est clair', 'Pierre et Jean', 'Claire Marie']) passe(s, auteur);
});

test('son propre pseudo est refusé : sinon la carte « sans nom » porterait son nom', () => {
  refusee('Hugo a raison', 'pseudo', { pseudo: 'Hugo', proches: [] });
  refusee('Moi, Hugo, je dis non', 'pseudo', { pseudo: 'Hugo', proches: ['Inès'] });
});

test('les pseudos de moins de 3 signes sont ignorés ; « Al » ne bloque pas « normal »', () => {
  const courts: AuteurDeLaPhrase = { pseudo: 'Jo', proches: ['Al', 'A', 'J.P', 'Zoé'] };
  for (const s of ['C’est normal', 'Al a raison', 'Jo a raison', 'J.P a raison', 'A ou B']) passe(s, courts);
  // 3 signes suffisent.
  refusee('Zoé a raison', 'pseudo', courts);
  refusee('ZOE a raison', 'pseudo', courts);
  // Mot entier aussi pour un pseudo assez long : « Mal » ne bloque pas « normal ».
  passe('C’est normal', { pseudo: 'Mal', proches: [] });
  // Limite : un pseudo sans lettre ni chiffre (des émojis) ne se cherche pas.
  passe('\u{1F98A}\u{1F98A}\u{1F98A}', { pseudo: '\u{1F98A}\u{1F98A}\u{1F98A}', proches: [] });
});

// --- La fonction unique ------------------------------------------------------------------------------------------

test('une seule fonction : la phrase normalisée, ou un motif tiré de la liste fermée, dans l’ordre de la liste', () => {
  assert.deepEqual([...MOTIFS_REFUS_ECRITE], ['longueur', 'lignes', 'lien', 'chiffres', 'mot', 'pseudo']);
  const auteur: AuteurDeLaPhrase = { pseudo: 'Hugo', proches: ['Inès'] };
  const examen = (s: string) => motif(s, auteur, MOTS_DU_TEST);
  // Chaque phrase porte tous les défauts à partir du sien : le premier de la liste l'emporte.
  assert.equal(examen(`Inès con 06 12 34 56 78 exemple.fr\n${'a'.repeat(80)}`), 'longueur');
  assert.equal(examen('Inès con 06 12 34 56 78 exemple.fr\nx'), 'lignes');
  assert.equal(examen('Inès con 06 12 34 56 78 exemple.fr'), 'lien');
  assert.equal(examen('Inès con 06 12 34 56 78'), 'chiffres');
  assert.equal(examen('Inès con'), 'mot');
  assert.equal(examen('Inès a tort'), 'pseudo');
  assert.deepEqual(examiner('  Trop   cher.  ', auteur, MOTS_DU_TEST), { ok: true, phrase: 'Trop cher.' });
});

/** Un tirage exact, rejouable (mulberry32) : des entiers de 32 bits, sans perte (revue, défaut 2). */
function mulberry32(graine: number): () => number {
  let a = graine >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

test('une phrase refusée n’est gardée nulle part : un motif seul, aucun journal, aucune erreur (Juridique, consigne 2)', () => {
  const auteur: AuteurDeLaPhrase = { pseudo: 'Hugo', proches: ['Inès'] };
  for (const s of ['a'.repeat(81), 'x\ny', 'www', '061234567', 'con', 'Inès']) {
    const r = examiner(s, auteur, MOTS_DU_TEST);
    assert.deepEqual(Object.keys(r).sort(), ['motif', 'ok'], JSON.stringify(s));
  }
  // Le module n'importe aucun journal et n'écrit nulle part ; l'écran non plus.
  for (const f of [join(SERVEUR, 'raison-ecrite.ts'), join(SERVEUR, 'crypto.ts'), join(PUBLIC, 'phrase-ecrite.js')]) {
    const source = readFileSync(f, 'utf8');
    assert.doesNotMatch(source, /^import .*journal/m, f);
    assert.doesNotMatch(source, /console\.|process\.(stdout|stderr)/, f);
  }
  // Une erreur du chiffrement ne contient pas la phrase.
  const secrete = `Secret${'x'.repeat(320)}`;
  assert.throws(() => chiffrerEcrite(CLE, JOUEUR, TEXTE, secrete as PhraseEcrite), (e: unknown) => e instanceof RangeError && !e.message.includes('Secret'));
});

test('l’examen ne lève jamais d’erreur, et chaque issue sort au moins une fois (tirages exacts, revue, défaut 2)', () => {
  const auteur: AuteurDeLaPhrase = { pseudo: 'Hugo', proches: ['Inès'] };
  // Deux alphabets : des caractères, refusés compris ; des morceaux sans aucun caractère refusé, pour atteindre les
  // filtres 4 à 7.
  const caracteres = [
    ...'aeiouéèçAZ09 .-’\'@:/,!?', '\n', '\u200B', '\u200D', '\uFE0F', '\u0301', '\uD83D', '\uDE00', '\u{1F600}', '\u{E0061}', '\u3000',
    '\u2800', FAMILLE,
  ];
  const morceaux = [
    'Inès', 'Hugo', 'con', 'c0n', 'sale', 'juif', 'www', 'exemple.fr', '@', '06', '12', '34', '56', '78', ' ', ' ', ' ', ' ', 'a', 'é',
    'Trop', 'cher', '.', '-', '’', FAMILLE, COEUR, '2027', '35', 'heures', 'conseil', 'Al', 'normal',
  ];
  const issues = new Map<string, number>();
  for (const [alphabet, longueurMax, graine] of [[caracteres, 120, 1], [morceaux, 30, 2]] as const) {
    const tirer = mulberry32(graine);
    const rang = (n: number) => Math.floor(tirer() * n);
    for (let i = 0; i < 3000; i++) {
      const s = Array.from({ length: rang(longueurMax) }, () => alphabet[rang(alphabet.length)]).join('');
      const r = examinerPhrase(s, auteur, VRAIE_LISTE);
      const issue = r.ok ? (r.phrase === null ? 'sans phrase' : 'passe') : r.motif;
      if (r.ok) assert.ok(r.phrase === null || compterSignes(r.phrase) <= SIGNES_MAX);
      else assert.ok(MOTIFS_REFUS_ECRITE.includes(r.motif));
      issues.set(issue, (issues.get(issue) ?? 0) + 1);
    }
  }
  for (const issue of [...MOTIFS_REFUS_ECRITE, 'passe']) assert.ok((issues.get(issue) ?? 0) > 0, `${issue} ne sort jamais : ${JSON.stringify([...issues])}`);
});

// --- L'écran et le serveur ---------------------------------------------------------------------------------------

/** Le corpus du compte, gardé pour le passage dans WebKit du lot 5. */
const CORPUS: readonly (readonly [string, number])[] = [
  ['Trop cher.', 10], [E_EN_UNE_TOUCHE, 1], [E_EN_DEUX_TOUCHES, 1], [FAMILLE, 1], [DRAPEAU_FR, 1], [ANGLETERRE, 1], [COEUR, 1],
  ['\u{1F44D}\u{1F3FD}', 1], ['1\uFE0F\u20E3', 1], ['Ça coûte 35 € !', 15], ['\u{1F600}'.repeat(80), 80], [`${FAMILLE} x`, 3],
  ['  Trop   cher.  ', 10],
];

test('le même corpus compté par l’écran et par le serveur : un seul module, chargé comme WebKit le lit', async () => {
  const ecran = await interfaceJs<typeof phraseDuServeur>('phrase-ecrite.js');
  // Le même module, pas une copie : les fonctions sont les mêmes objets.
  assert.equal(ecran.compterSignes, phraseDuServeur.compterSignes);
  assert.equal(ecran.normaliserPhrase, phraseDuServeur.normaliserPhrase);
  for (const [s, n] of CORPUS) {
    assert.equal(ecran.compterSignes(ecran.normaliserPhrase(s)), n, JSON.stringify(s));
    assert.equal(compterSignes(normaliserPhrase(s)), n, JSON.stringify(s));
  }
  // Le fichier des types nomme exactement ce que le module exporte (les noms seulement, pas les signatures).
  const declares = [...readFileSync(join(PUBLIC, 'phrase-ecrite.d.ts'), 'utf8').matchAll(/^export (?:const|function) (\w+)/gm)].map((m) => m[1]);
  assert.deepEqual(declares.sort(), Object.keys(ecran).sort());
});

test('le repli sans Intl.Segmenter compte au moins autant de signes, jamais moins (revue, défaut 5)', () => {
  for (const [s] of CORPUS) {
    const p = normaliserPhrase(s);
    assert.ok(signesParPointsDeCode(p).length >= compterSignes(p), JSON.stringify(s));
  }
  assert.equal(signesParPointsDeCode(FAMILLE).length, 7);
  assert.equal(signesParPointsDeCode(E_EN_DEUX_TOUCHES).length, 2);
});

test('sans Intl.Segmenter, l’écran prend le repli, et le serveur refuse de charger l’examen (revue, défaut 5)', () => {
  const ecran = pathToFileURL(join(PUBLIC, 'phrase-ecrite.js')).href;
  const examen = pathToFileURL(join(SERVEUR, 'raison-ecrite.ts')).href;
  const script = `delete Intl.Segmenter;
const e = await import(${JSON.stringify(ecran)});
let chargement = 'chargé';
try { await import(${JSON.stringify(examen)}); } catch (x) { chargement = 'refus : ' + x.message; }
process.stdout.write(JSON.stringify({ famille: e.compterSignes(${JSON.stringify(FAMILLE)}), chargement }));`;
  const r = spawnSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  const sortie = JSON.parse(r.stdout) as { famille: number; chargement: string };
  assert.equal(sortie.famille, 7, 'le repli compte les points de code');
  assert.equal(sortie.chargement, 'refus : raison écrite : Intl.Segmenter manque, le compte des signes serait faux');
});

// --- Le chiffrement (crypto.ts) ------------------------------------------------------------------------------------

/** La forme des réponses, refaite ici à la main avec node:crypto : version 1, IV de 12 octets, étiquette de 16. */
function chiffrerALaMain(cle: Buffer, lieu: string, clair: Buffer): Buffer {
  const iv = randomBytes(12);
  const c = createCipheriv('aes-256-gcm', cle, iv);
  c.setAAD(Buffer.from(lieu, 'utf8'));
  const corps = Buffer.concat([c.update(clair), c.final()]);
  return Buffer.concat([Buffer.from([1]), iv, c.getAuthTag(), corps]);
}

test('351 octets toujours : pour 1 signe comme pour 80, pour 320 octets comme pour 1', () => {
  assert.equal(LONGUEUR_ECRITE_CHIFFREE, 351);
  for (const s of ['a', 'a'.repeat(80), E_EN_UNE_TOUCHE, FAMILLE, '\u{1F600}'.repeat(80), 'Trop cher, et injuste.']) {
    const p = passe(s);
    const c = chiffrerEcrite(CLE, JOUEUR, TEXTE, p);
    assert.equal(c.length, 351, JSON.stringify(s));
    assert.equal(c[0], 1, 'version de clé 1');
    assert.equal(dechiffrerEcrite(CLE, JOUEUR, TEXTE, c), p, 'le bourrage est retiré, rien de plus');
  }
  // Deux chiffrements de la même phrase diffèrent (IV tiré au hasard).
  const p = passe('Trop cher.');
  assert.notDeepEqual(chiffrerEcrite(CLE, JOUEUR, TEXTE, p), chiffrerEcrite(CLE, JOUEUR, TEXTE, p));
});

test('une phrase déplacée sur une autre ligne ne s’ouvre pas ; une autre clé rend vide ; une altération aussi', () => {
  const c = chiffrerEcrite(CLE, JOUEUR, TEXTE, passe('Trop cher.'));
  assert.equal(dechiffrerEcrite(CLE, randomUUID(), TEXTE, c), null, 'autre joueur');
  assert.equal(dechiffrerEcrite(CLE, JOUEUR, randomUUID(), c), null, 'autre texte');
  assert.equal(dechiffrerEcrite(CLE, TEXTE, JOUEUR, c), null, 'joueur et texte échangés');
  assert.equal(dechiffrerEcrite(AUTRE_CLE, JOUEUR, TEXTE, c), null, 'autre clé');
  for (const i of [0, 1, 12, 13, 28, 29, 30, 350]) {
    const altere = Buffer.from(c);
    altere[i] = (altere[i] ?? 0) ^ 1;
    assert.equal(dechiffrerEcrite(CLE, JOUEUR, TEXTE, altere), null, `octet ${i}`);
  }
  assert.equal(dechiffrerEcrite(CLE, JOUEUR, TEXTE, c.subarray(0, 350)), null, '350 octets');
  assert.equal(dechiffrerEcrite(CLE, JOUEUR, TEXTE, Buffer.concat([c, Buffer.from([0])])), null, '352 octets');
});

test('les données associées valent « elenchos-jeu:ecrite:{joueur}:{texte} » ; un bourrage faux ne s’ouvre pas', () => {
  const lieu = `elenchos-jeu:ecrite:${JOUEUR}:${TEXTE}`;
  const clair = (longueur: number, corps: Buffer, bourrage = 0) => {
    const b = Buffer.alloc(322, bourrage);
    b.writeUInt16BE(longueur, 0);
    corps.copy(b, 2);
    return b;
  };
  const ouvrir = (chiffre: Buffer) => dechiffrerEcrite(CLE, JOUEUR, TEXTE, chiffre);
  // Fait à la main, sans le code du jeu : il s'ouvre, ce sont donc bien cette forme, ces données associées et ce
  // bourrage.
  assert.equal(ouvrir(chiffrerALaMain(CLE, lieu, clair(4, Buffer.from('Non.')))), 'Non.');
  // Tout autre bourrage est refusé, même chiffré avec la bonne clé.
  assert.equal(ouvrir(chiffrerALaMain(CLE, lieu, clair(4, Buffer.from('Non.'), 1))), null, 'bourrage non nul');
  assert.equal(ouvrir(chiffrerALaMain(CLE, lieu, clair(0, Buffer.alloc(0)))), null, 'longueur 0');
  assert.equal(ouvrir(chiffrerALaMain(CLE, lieu, clair(321, Buffer.alloc(0)))), null, 'longueur 321');
  assert.equal(ouvrir(chiffrerALaMain(CLE, lieu, clair(2, Buffer.from([0xC3, 0x28])))), null, 'UTF-8 illisible');
  assert.equal(ouvrir(chiffrerALaMain(CLE, lieu, Buffer.alloc(321))), null, '321 octets clairs');
  // Le lieu d'une réponse n'ouvre pas une phrase.
  assert.equal(ouvrir(chiffrerALaMain(CLE, `elenchos-jeu:reponse:${JOUEUR}:${TEXTE}`, clair(4, Buffer.from('Non.')))), null, 'lieu d’une réponse');
});

test('le chiffrement refuse ce qui n’a pas la forme d’une phrase examinée, et une clé illisible', () => {
  assert.throws(() => chiffrerEcrite(CLE, JOUEUR, TEXTE, '' as PhraseEcrite), RangeError);
  assert.throws(() => chiffrerEcrite(CLE, JOUEUR, TEXTE, 'a'.repeat(321) as PhraseEcrite), RangeError);
  assert.throws(() => chiffrerEcrite(randomBytes(16), JOUEUR, TEXTE, passe('Trop cher.')), /clé des réponses illisible/);
});

// La raison écrite, lot 2 (src/serveur/raison-ecrite.ts, public/phrase-ecrite.js ; plan de la raison écrite, partie
// 5.1, « Validation, sans base » et « Chiffrement », et les consignes de Juridique du 26 décembre 2026) : la forme
// normale, le compte des signes, les refus, les filtres, la fonction unique d'examen, le chiffrement en 351 octets.
// Sans base, sans route.

import assert from 'node:assert/strict';
import { randomBytes, randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import * as phraseDuServeur from '../../public/phrase-ecrite.js';
import { compterOctets, compterSignes, normaliserPhrase, OCTETS_MAX, SIGNES_MAX } from '../../public/phrase-ecrite.js';
import { chiffrerOctets } from '../../src/serveur/crypto.ts';
import { INJURES, LISTE_PROVISOIRE } from '../../src/serveur/injures.ts';
import {
  chiffrerEcrite, dechiffrerEcrite, examinerPhrase, LONGUEUR_ECRITE_CHIFFREE, MOTIFS_REFUS_ECRITE, motsInterdits,
  type AuteurDeLaPhrase, type ExamenDeLaPhrase, type MotsInterdits, type PhraseEcrite,
} from '../../src/serveur/raison-ecrite.ts';
import { interfaceJs, PUBLIC } from '../interface/aides.ts';

const SERVEUR = join(import.meta.dirname, '..', '..', 'src', 'serveur');
const CLE = randomBytes(32);
const AUTRE_CLE = randomBytes(32);
const JOUEUR = randomUUID();
const TEXTE = randomUUID();
const SANS_PSEUDO: AuteurDeLaPhrase = { pseudo: 'Zz', proches: [] };
const SANS_MOT: MotsInterdits = motsInterdits([]);
const MOTS_DU_TEST = motsInterdits(['con', 'connard', 'enculé', 'abruti', 'salope', 'fils de pute', 'lèche-cul']);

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
  const invisibles = ['\u200B', '\u2060', '\uFEFF', '\u00AD', '\u200C', '\u034F', '\u180E', '\u2061', '\u3164', '\uFFA0', '\u115F', '\uFE00', '\u{E0001}'];
  const inverseurs = ['\u061C', '\u200E', '\u200F', '\u202A', '\u202B', '\u202C', '\u202D', '\u202E', '\u2066', '\u2067', '\u2068', '\u2069'];
  for (const c of [...controles, ...invisibles, ...inverseurs]) {
    refusee(`Trop${c}cher`, 'lignes');
    refusee(`${c}Trop cher`, 'lignes');
  }
  // Une moitié de paire (un émoji coupé) n'est pas un texte.
  refusee('Trop \uD83D cher', 'lignes');
  refusee('Trop cher \uDE00', 'lignes');
});

test('le joint d’émoji U+200D et le sélecteur U+FE0F restent permis, et les drapeaux de région', () => {
  assert.equal(passe(`Pour la ${FAMILLE}`), `Pour la ${FAMILLE}`);
  assert.equal(passe(`J’adore ${COEUR}`), `J’adore ${COEUR}`);
  passe('\u{1F9D1}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FF}'); // 🧑🏽‍🤝‍🧑🏿
  passe(`${DRAPEAU_FR} et ${ANGLETERRE}`);
  passe('Le sélecteur aussi : 1\uFE0F\u20E3');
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
    '\uFF57\uFF57\uFF57', 'Écris à \uFF20jean', 'Écris à \uFE6Bjean', 'Voir htt\u0440', 'Voir h\u200Dttp', 'M.Dupont',
  ]) refusee(s, 'lien');
  // Écrit en lettres, ou avec une espace après le point, cela passe : la limite d'un filtre sans IA (D-043 point 3).
  for (const s of [
    'Tout est sur exemple point fr', 'Il a dit non. Puis oui.', 'Non...mais si', 'Non… mais si', 'Plus 3.5 % par an', 'U.S.A.',
    'p. ex. le budget', 'Les 35 heures', 'En 2027',
  ]) passe(s);
});

test('sans numéro : aucune suite de 6 chiffres ou plus ; « Les 35 heures » et « 2027 » passent', () => {
  for (const s of [
    '06 12 34 56 78', 'Appelle le 0612345678', '06.12.34.56.78', '06-12-34-56-78', '+33 6 12 34 56 78', '06\u00A012\u00A034',
    '06 – 12 – 34 – 56 – 78', '06\u201112\u201134', '123456', '\u2460\u2461\u2462\u2463\u2464\u2465',
    '\u{1D7CE}\u{1D7D4}\u{1D7CF}\u{1D7D0}\u{1D7D1}\u{1D7D2}', [...'061234'].map((c) => `${c}\uFE0F\u20E3`).join(''),
  ]) refusee(s, 'chiffres');
  for (const s of ['Les 35 heures', '2027', 'En 2027, et en 2032', '12 345 emplois', '35 h', '1,5 million', 'Le 12/05/2027']) passe(s);
  // Limite dite franchement : une règle qui ne lit pas le sens refuse aussi les grands nombres et les années qui se
  // suivent (6 chiffres ou plus), comme le prévoit le plan.
  refusee('100 000 logements', 'chiffres');
  refusee('Le budget 2026-2027', 'chiffres');
});

// --- Les mots interdits ------------------------------------------------------------------------------------------

test('les mots interdits : mot entier par mot entier, en suite pour une suite de mots', () => {
  for (const s of [
    'Quel con', 'QUEL CON', 'Quel \u0441on', 'Quel c\u200Don', 'Quel c\uFE0Fon', 'Un con, voilà', 'Espèce d’enculé', 'Espèce d’ENCULÉ',
    'Espèce d’encule', 'Fils de pute', 'fils   de   pute', 'FILS DE PUTE',
  ]) refusee(s, 'mot', SANS_PSEUDO, MOTS_DU_TEST);
  // « con » ne refuse ni « conseil », ni « Conseil d’État », ni « cons » (les pluriels sont à écrire dans la liste). Une
  // suite ne se trouve que mot après mot, dans l'ordre.
  for (const s of ['Un bon conseil', 'Le Conseil d’État', 'Les cons', 'Lacon', 'Fils de Pierre', 'De pute en fils']) passe(s, SANS_PSEUDO, MOTS_DU_TEST);
});

test('l’apostrophe et le trait d’union coupent les mots : « l’enculé », « lèche-cul » (Juridique, consigne 1)', () => {
  for (const s of ["C'est l'enculé", 'C’est l’enculé', 'C’est l’ENCULE', "Quel lèche-cul", 'Quel lèche cul', 'Quel LECHE-CUL', 'Quel lèche\u2010cul']) {
    refusee(s, 'mot', SANS_PSEUDO, MOTS_DU_TEST);
  }
  for (const s of ['Quel lèche-vitrine', 'Le cul-de-sac', 'Lèche les bottes']) passe(s, SANS_PSEUDO, MOTS_DU_TEST);
});

test('les substitutions 0, 1, 3, 4, @, 5, chiffres gardés dans le mot ; trois lettres répétées ou plus (consigne 2)', () => {
  for (const s of [
    'Quel c0n', 'Quel C0N', 'Espèce d’3ncul3', 'Fil5 d3 put3', 'Quel 4bruti', 'Quel abrut1', 'Quel s4l0p3', 'Quel connnnard',
    'Quel CONNNNNARD', 'Quel c0nnnn4rd', 'Quel cooonnnnaaard', 'Quel saloooope', 'Quel cooon', 'Quel 3nnncul3',
  ]) refusee(s, 'mot', SANS_PSEUDO, MOTS_DU_TEST);
  // Deux lettres de suite restent deux : une lettre doublée n'est pas une lettre répétée.
  passe('Quel coon', SANS_PSEUDO, MOTS_DU_TEST);
  // Le 1 est un i, jamais un l : « sa1ope » se lit « saiope » (consigne de Juridique).
  passe('Quel sa1ope', SANS_PSEUDO, MOTS_DU_TEST);
  // Deux lettres doublées restent deux : « conard » (une seule n) ne devient pas « connard », ni l'inverse.
  passe('Quel conard', SANS_PSEUDO, motsInterdits(['connard']));
  refusee('Quel conard', 'mot', SANS_PSEUDO, motsInterdits(['conard']));
  // Un nombre seul n'est pas relu en lettres : « 35 » ne devient pas « es », « 154 » ne devient pas « isa ».
  passe('Les 35 heures', SANS_PSEUDO, motsInterdits(['es']));
  passe('Les 154 députés', { pseudo: 'Hugo', proches: ['Isa'] });
  refusee('Les 15a députés', 'pseudo', { pseudo: 'Hugo', proches: ['Isa'] });
});

test('le code ne dépend pas de la liste : sans liste, rien n’est refusé pour un mot', () => {
  passe('Quel con', SANS_PSEUDO, SANS_MOT);
  refusee('Quel con', 'mot', SANS_PSEUDO, motsInterdits(['con']));
  refusee('Quel imbécile', 'mot', SANS_PSEUDO, motsInterdits(['imbécile']));
  // Une entrée sans aucun mot est une erreur de la liste, vue au démarrage ; l'erreur dit son rang, pas son contenu.
  assert.throws(() => motsInterdits(['']), RangeError);
  assert.throws(() => motsInterdits(['ok', '?!?']), (e: unknown) => e instanceof RangeError && !e.message.includes('?!?') && e.message.includes('2'));
});

test('la liste provisoire : cinq mots et une suite de deux mots, marquée provisoire, chacun refusé dans une phrase', () => {
  assert.equal(LISTE_PROVISOIRE, true);
  assert.equal(INJURES.length, 6);
  assert.equal(INJURES.filter((m) => !m.includes(' ')).length, 5);
  assert.deepEqual(INJURES.filter((m) => m.includes(' ')).map((m) => m.split(' ').length), [2]);
  assert.match(readFileSync(join(SERVEUR, 'injures.ts'), 'utf8'), /^\/\/ PROVISOIRE, À REMPLACER PAR LA LISTE DE CONTENU\./);
  const liste = motsInterdits(INJURES);
  for (const mot of INJURES) refusee(`C’est ${mot}, voilà`, 'mot', SANS_PSEUDO, liste);
  // La suite de deux mots : refusée ensemble, permise mot par mot.
  refusee('Ferme ta  gueule', 'mot', SANS_PSEUDO, liste);
  refusee('T4 GUEULE', 'mot', SANS_PSEUDO, liste);
  for (const s of ['Ta voiture', 'La gueule de bois', 'Gueule ta']) passe(s, SANS_PSEUDO, liste);
});

// --- Les pseudos -------------------------------------------------------------------------------------------------

test('les pseudos : casse, accents, lettres imitées, plusieurs mots, mot entier', () => {
  const auteur: AuteurDeLaPhrase = { pseudo: 'Hugo', proches: ['Inès', 'Jean-Pierre', 'Marie Claire', 'Marc'] };
  for (const s of [
    'Inès a tort', 'INES a tort', 'ines a tort', 'C’est l’avis d’Inès', "C'est l'avis d'Inès", 'Comme Inès.', `In${E_EN_DEUX_TOUCHES}s a tort`,
    '\u0406n\u00E8s a tort', 'In3s a tort', 'Innnès a tort', 'Jean-Pierre a raison', 'jean pierre a raison', 'Jean–Pierre',
    'Marie Claire pense ça', 'marie-claire', 'Marc a raison',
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

test('une phrase refusée n’est gardée nulle part : un motif seul, aucun journal, aucune erreur (consigne 3)', () => {
  const auteur: AuteurDeLaPhrase = { pseudo: 'Hugo', proches: ['Inès'] };
  for (const s of ['a'.repeat(81), 'x\ny', 'www', '123456', 'con', 'Inès']) {
    const r = examiner(s, auteur, MOTS_DU_TEST);
    assert.deepEqual(Object.keys(r).sort(), ['motif', 'ok'], JSON.stringify(s));
  }
  // Le module n'importe aucun journal et n'écrit nulle part ; l'écran non plus.
  for (const f of [join(SERVEUR, 'raison-ecrite.ts'), join(PUBLIC, 'phrase-ecrite.js')]) {
    const source = readFileSync(f, 'utf8');
    assert.doesNotMatch(source, /^import .*journal/m, f);
    assert.doesNotMatch(source, /console\.|process\.(stdout|stderr)/, f);
  }
  // L'examen ne lève jamais d'erreur, quelle que soit la phrase (tirages fixés, donc rejouables).
  const alphabet = [...'aeiouéèçAZ09 .-’\'@:/,!?', '\n', '\u200B', '\u200D', '\uFE0F', '\u0301', '\uD83D', '\uDE00', '\u{1F600}', '\u{E0061}', '\u3000', FAMILLE];
  let graine = 42;
  const tirer = (n: number) => {
    graine = (graine * 1103515245 + 12345) % 2147483648;
    return graine % n;
  };
  for (let i = 0; i < 3000; i++) {
    const s = Array.from({ length: tirer(120) }, () => alphabet[tirer(alphabet.length)]).join('');
    const r = examiner(s, auteur, MOTS_DU_TEST);
    if (r.ok) assert.ok(r.phrase === null || compterSignes(r.phrase) <= SIGNES_MAX);
    else assert.ok(MOTIFS_REFUS_ECRITE.includes(r.motif));
  }
  // Une erreur du chiffrement ne contient pas la phrase.
  const secrete = `Secret${'x'.repeat(320)}`;
  assert.throws(() => chiffrerEcrite(CLE, JOUEUR, TEXTE, secrete as PhraseEcrite), (e: unknown) => e instanceof RangeError && !e.message.includes('Secret'));
});

// --- L'écran et le serveur ---------------------------------------------------------------------------------------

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
  // Le serveur a toujours `Intl.Segmenter` : le repli de l'écran (les points de code) n'y sert jamais.
  assert.equal(typeof Intl.Segmenter, 'function');
  // Le fichier des types nomme exactement ce que le module exporte.
  const declares = [...readFileSync(join(PUBLIC, 'phrase-ecrite.d.ts'), 'utf8').matchAll(/^export (?:const|function) (\w+)/gm)].map((m) => m[1]);
  assert.deepEqual(declares.sort(), Object.keys(ecran).sort());
});

// --- Le chiffrement ----------------------------------------------------------------------------------------------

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
  // Fait à la main avec la forme de crypto.ts : il s'ouvre, ce sont donc bien ces données associées et ce bourrage.
  assert.equal(dechiffrerEcrite(CLE, JOUEUR, TEXTE, chiffrerOctets(CLE, lieu, clair(4, Buffer.from('Non.')))), 'Non.');
  // Tout autre bourrage est refusé, même chiffré avec la bonne clé.
  assert.equal(dechiffrerEcrite(CLE, JOUEUR, TEXTE, chiffrerOctets(CLE, lieu, clair(4, Buffer.from('Non.'), 1))), null, 'bourrage non nul');
  assert.equal(dechiffrerEcrite(CLE, JOUEUR, TEXTE, chiffrerOctets(CLE, lieu, clair(0, Buffer.alloc(0)))), null, 'longueur 0');
  assert.equal(dechiffrerEcrite(CLE, JOUEUR, TEXTE, chiffrerOctets(CLE, lieu, clair(321, Buffer.alloc(0)))), null, 'longueur 321');
  assert.equal(dechiffrerEcrite(CLE, JOUEUR, TEXTE, chiffrerOctets(CLE, lieu, clair(2, Buffer.from([0xC3, 0x28])))), null, 'UTF-8 illisible');
  assert.equal(dechiffrerEcrite(CLE, JOUEUR, TEXTE, chiffrerOctets(CLE, lieu, Buffer.alloc(321))), null, '321 octets clairs');
  // Le lieu d'une réponse n'ouvre pas une phrase.
  const lieuReponse = `elenchos-jeu:reponse:${JOUEUR}:${TEXTE}`;
  assert.equal(dechiffrerEcrite(CLE, JOUEUR, TEXTE, chiffrerOctets(CLE, lieuReponse, clair(4, Buffer.from('Non.')))), null, 'lieu d’une réponse');
});

test('le chiffrement refuse ce qui n’a pas la forme d’une phrase examinée, et une clé illisible', () => {
  assert.throws(() => chiffrerEcrite(CLE, JOUEUR, TEXTE, '' as PhraseEcrite), RangeError);
  assert.throws(() => chiffrerEcrite(CLE, JOUEUR, TEXTE, 'a'.repeat(321) as PhraseEcrite), RangeError);
  assert.throws(() => chiffrerEcrite(randomBytes(16), JOUEUR, TEXTE, passe('Trop cher.')), /clé des réponses illisible/);
});

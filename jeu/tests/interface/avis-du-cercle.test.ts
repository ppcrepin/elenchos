// Le mot sous le trait de l'avis du cercle, sans navigateur (D-133 point 1 ; D-134 ; public/ecrans/revelation.js,
// `motSousLeTrait` et son tableau `MOT_DU_MILIEU`) : les dix paires de réponses du milieu différentes, une par ligne du
// tableau ci-dessous, et jamais « entre … et … ». L'écran et la règle 10 (src/regles/revelation.ts, `motDuMilieu`, d'où
// la phrase « Ton cercle… » suit le mot, D-134 point 5) ont chacun ce tableau : ils doivent dire le même mot, pour que
// la phrase et le mot ne se contredisent jamais. Puis ce que VoiceOver lit de la barre (`avisLu`), à la lettre d'UX
// et de Game design (voiceover-barre-d134-ux.md, parties 2 à 4). Le même mot et la même lecture à l'écran, dans
// Chromium : tests/navigateur/avis-du-cercle.test.ts. Enfin, les quatre nuances nouvelles de la barre restent dans la
// barre (D-128 modifie D-012 pour la barre et sa légende seulement).

import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { test } from 'node:test';
import { avisDuCercle, MOT_DU_MILIEU as MOT_DU_SERVEUR, motDuMilieu } from '../../src/regles/revelation.ts';
import { interfaceJs, PUBLIC } from './aides.ts';

type Position = 1 | 2 | 3 | 4 | 5;
type Avis = { ligne: string; comptes: readonly [number, number, number, number, number]; milieu: readonly Position[] };
const R = await interfaceJs<{
  MOT_DU_MILIEU: Readonly<Record<string, Position>>; motSousLeTrait(milieu: readonly Position[]): Position | null; avisLu(a: Avis): string;
}>('ecrans/revelation.js');

/** Les dix paires et le niveau qui s'écrit sous le trait (D-134, le tableau du point 1 au point 3). */
const PAIRES: readonly [Position, Position, Position][] = [
  // Voisines : celle des deux qui est la plus près de Neutre (D-134 point 2).
  [1, 2, 2], // Très défavorable et Défavorable : Défavorable
  [2, 3, 3], // Défavorable et Neutre : Neutre
  [3, 4, 3], // Neutre et Favorable : Neutre
  [4, 5, 4], // Favorable et Très favorable : Favorable
  // Un niveau juste au milieu : lui (D-133 point 1 ; D-134 point 1).
  [1, 3, 2], // Très défavorable et Neutre : Défavorable
  [2, 4, 3], // Défavorable et Favorable : Neutre
  [3, 5, 4], // Neutre et Très favorable : Favorable
  [1, 5, 3], // Très défavorable et Très favorable : Neutre
  // Deux niveaux entre elles : Neutre (D-134 point 3).
  [1, 4, 3], // Très défavorable et Favorable : Neutre
  [2, 5, 3], // Défavorable et Très favorable : Neutre
];

test('le mot sous le trait : les dix paires de réponses du milieu différentes, toujours un seul niveau (D-134)', () => {
  assert.equal(PAIRES.length, 10);
  assert.deepEqual(Object.keys(R.MOT_DU_MILIEU).sort(), PAIRES.map(([a, b]) => `${a}-${b}`).sort());
  for (const [a, b, mot] of PAIRES) {
    assert.equal(R.motSousLeTrait([a, b]), mot, `${a} et ${b}`);
    // L'ordre des deux ne compte pas.
    assert.equal(R.motSousLeTrait([b, a]), mot, `${b} et ${a}`);
    // Le mot est toujours l'une des deux réponses ou un niveau entre elles, jamais au-delà.
    assert.ok(mot >= a && mot <= b, `${a} et ${b} : ${mot}`);
  }
});

test('un seul milieu, ou deux fois le même : la réponse où tombe le trait ; aucun milieu : rien', () => {
  for (const p of [1, 2, 3, 4, 5] as const) {
    assert.equal(R.motSousLeTrait([p]), p);
    assert.equal(R.motSousLeTrait([p, p]), p);
  }
  assert.equal(R.motSousLeTrait([]), null);
});

test('l’écran et la règle 10 disent le même mot, pour chaque milieu (la phrase suit le mot de la règle)', () => {
  assert.deepEqual({ ...R.MOT_DU_MILIEU }, { ...MOT_DU_SERVEUR });
  const tous = [1, 2, 3, 4, 5] as const;
  const milieux: Position[][] = [[], ...tous.map((p) => [p]), ...tous.flatMap((x) => tous.map((y) => [x, y]))];
  for (const m of milieux) assert.equal(R.motSousLeTrait(m), motDuMilieu(m), m.join(' et '));
});

// Ce que lit VoiceOver (voiceover-barre-d134-ux.md) : « Au milieu du cercle : {niveau}. », le mot écrit sous le trait,
// puis les parts et « Aucune réponse », sans changement. L'avis est celui que le serveur enverrait (règle 10).
const NOMS = ['Très défavorable', 'Défavorable', 'Neutre', 'Favorable', 'Très favorable'] as const;
const avis = (niveaux: readonly Position[]): Avis => {
  const a = avisDuCercle(niveaux, 'adopte');
  assert.ok(a !== null);
  return { ligne: a.phrase, comptes: a.comptes, milieu: a.milieu as Position[] };
};
// Les espaces insécables de la typographie (avant « : ») se lisent comme des espaces.
const lu = (a: Avis) => R.avisLu(a).replace(/\s+/g, ' ');
/** Les phrases d'une lecture : le milieu, les parts, et « Aucune réponse » s'il y a lieu. */
const phrases = (l: string) => l.split(/(?<=\.) (?=[A-ZÀ])/);
/** Combien de fois un nom est dit (« Favorable » n'est pas dans « Très favorable », ni « Défavorable » dans « Très
 *  défavorable » : la casse les sépare). */
const fois = (l: string, nom: string) => l.split(new RegExp(`(?<!\\p{L})${nom}(?!\\p{L})`, 'u')).length - 1;

test('VoiceOver : les cinq exemples d’UX, mot pour mot (voiceover-barre-d134-ux.md, partie 3)', () => {
  // Les répartitions dans l'ordre TD, D, N, F, TF : [1, 1, 0, 3, 0], [0, 1, 0, 2, 1], [1, 1, 0, 1, 1], [0, 0, 2, 2, 0],
  // [2, 0, 0, 1, 1].
  const exemples: [Position[], string][] = [
    [[1, 2, 4, 4, 4], 'Au milieu du cercle : Favorable. Le plus souvent : Favorable ; puis Très défavorable et Défavorable, à égalité. Aucune réponse : Neutre, Très favorable.'],
    [[2, 4, 4, 5], 'Au milieu du cercle : Favorable. Le plus souvent : Favorable ; puis Défavorable et Très favorable, à égalité. Aucune réponse : Très défavorable, Neutre.'],
    [[1, 2, 4, 5], 'Au milieu du cercle : Neutre. À parts égales : Très défavorable, Défavorable, Favorable et Très favorable. Aucune réponse : Neutre.'],
    [[3, 3, 4, 4], 'Au milieu du cercle : Neutre. À parts égales : Neutre et Favorable. Aucune réponse : Très défavorable, Défavorable, Très favorable.'],
    [[1, 1, 4, 5], 'Au milieu du cercle : Neutre. Le plus souvent : Très défavorable ; puis Favorable et Très favorable, à égalité. Aucune réponse : Défavorable, Neutre.'],
  ];
  for (const [niveaux, attendu] of exemples) assert.equal(lu(avis(niveaux)), attendu, niveaux.join(','));
});

test('VoiceOver, les dix paires : le mot revient une seconde fois, dans « Aucune réponse » seulement quand il n’a pas de morceau', () => {
  let sansMorceau = 0;
  for (const [x, y, mot] of PAIRES) {
    // Deux cercles par paire : les deux réponses seules, deux fois chacune ; puis entourées des deux extrêmes.
    for (const niveaux of [[x, x, y, y], [1, 1, x, y, 5, 5]] as Position[][]) {
      const a = avis(niveaux);
      assert.deepEqual(a.milieu, [x, y], niveaux.join(','));
      const nom = NOMS[mot - 1]!;
      const [milieu, parts, aucune, ...rien] = phrases(lu(a));
      assert.deepEqual(rien, [], niveaux.join(','));
      assert.equal(milieu, `Au milieu du cercle : ${nom}.`, niveaux.join(','));
      // Une seconde fois, et une seule, après la première phrase.
      assert.equal(fois(`${parts} ${aucune ?? ''}`, nom), 1, `${niveaux.join(',')} : ${lu(a)}`);
      const aUnMorceau = (a.comptes[mot - 1] ?? 0) > 0;
      // Le mot n'a pas de morceau quand les deux réponses du milieu ne sont pas voisines (UX, partie 2).
      if (niveaux.length === 4) assert.equal(aUnMorceau, y - x === 1, niveaux.join(','));
      if (aUnMorceau) {
        assert.equal(fois(parts ?? '', nom), 1, `${niveaux.join(',')} : ${lu(a)}`);
      } else {
        assert.ok(aucune?.startsWith('Aucune réponse : '), `${niveaux.join(',')} : ${lu(a)}`);
        assert.equal(fois(aucune ?? '', nom), 1, `${niveaux.join(',')} : ${lu(a)}`);
        sansMorceau += 1;
      }
    }
  }
  // Six paires sans morceau pour le mot (un niveau juste au milieu, l'écart de trois), dans les deux cercles.
  assert.equal(sansMorceau, 12);
});

test('VoiceOver, tous les cercles de 3 à 7 réponses : le mot sous le trait d’abord, jamais « entre », le mot une seconde fois', () => {
  const cercles = (n: number, de: number): Position[][] => (n === 0 ? [[]]
    : ([1, 2, 3, 4, 5] as const).filter((x) => x >= de).flatMap((x) => cercles(n - 1, x).map((r) => [x, ...r])));
  let vues = 0;
  for (let n = 3; n <= 7; n++) {
    for (const niveaux of cercles(n, 1)) {
      const a = avis(niveaux);
      const l = lu(a);
      assert.ok(!/entre/i.test(l), l);
      const nom = NOMS[(R.motSousLeTrait(a.milieu) ?? 0) - 1]!;
      const [milieu, ...suite] = phrases(l);
      assert.equal(milieu, `Au milieu du cercle : ${nom}.`, niveaux.join(','));
      assert.equal(fois(suite.join(' '), nom), 1, `${niveaux.join(',')} : ${l}`);
      vues += 1;
    }
  }
  assert.ok(vues > 400, String(vues));
});

// Les quatre nuances que D-128 ajoute pour la barre (Très défavorable, Défavorable, Neutre, Très favorable) ne servent
// que dans la barre et sa légende (D-012, modifiée par D-128 ; la revue de code, lot-barre-tours1-2-revue-code.md,
// partie 4, remarque 7) : dans style.css, dans les seules règles `.avis-n1` à `.avis-n5`, et dans aucun autre fichier
// de l'interface. Le miel (#E9B45A, Favorable) servait déjà ailleurs : il n'est pas compté ici.
const NUANCES = { '#9A7640': [154, 118, 64], '#B38A48': [179, 138, 72], '#CD9F51': [205, 159, 81], '#F2CF8E': [242, 207, 142] } as const;
/** Le texte porte-t-il une des quatre nuances, en hexadécimal (toute casse) ou en rgb() ? */
const porteUneNuance = (texte: string) => Object.entries(NUANCES).some(([h, [r, v, b]]) =>
  texte.toUpperCase().includes(h) || new RegExp(`rgba?\\(\\s*${r}[\\s,]+${v}[\\s,]+${b}(?!\\d)`).test(texte));
/** Les sélecteurs des règles de la feuille, hors commentaires, qui portent une des quatre nuances hors de la barre. */
function horsDeLaBarre(css: string): string[] {
  const fautes: string[] = [];
  for (const m of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selecteur = (m[1] ?? '').trim();
    if (porteUneNuance(m[2] ?? '') && !/^\.avis-n[1-5]$/.test(selecteur)) fautes.push(selecteur);
  }
  return fautes;
}

test('les quatre nuances nouvelles restent dans la barre : style.css, règles .avis-n1 à .avis-n5 ; aucun autre fichier', () => {
  const css = readFileSync(join(PUBLIC, 'style.css'), 'utf8');
  assert.deepEqual(horsDeLaBarre(css), []);
  // Chacune est bien dans sa règle.
  for (const [k, h] of [[1, '#9A7640'], [2, '#B38A48'], [3, '#CD9F51'], [5, '#F2CF8E']] as const) {
    assert.match(css, new RegExp(`\\.avis-n${k} \\{ background: ${h}; \\}`), `.avis-n${k}`);
  }
  // Aucun autre fichier de l'interface (scripts, page, mots) ne les reprend.
  const autres = readdirSync(PUBLIC, { recursive: true, encoding: 'utf8' })
    .filter((f) => ['.js', '.html', '.json', '.txt'].includes(extname(f)) && porteUneNuance(readFileSync(join(PUBLIC, f), 'utf8')));
  assert.deepEqual(autres, []);
  // Contre-épreuves : une nuance reprise dans une autre règle, en hexadécimal ou en rgb(), se voit ; dans un
  // commentaire, non.
  assert.deepEqual(horsDeLaBarre(`${css}\n.ttl { color: #b38a48; }`), ['.ttl']);
  assert.deepEqual(horsDeLaBarre(`${css}\n@media (min-width: 400px) { .avis-nom { border-color: rgb(205, 159, 81); } }`), ['.avis-nom']);
  assert.deepEqual(horsDeLaBarre(`${css}\n/* .ttl { color: #9A7640; } */`), []);
  assert.ok(porteUneNuance('const c = "#F2CF8E";'));
});

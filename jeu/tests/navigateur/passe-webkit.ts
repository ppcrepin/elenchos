// La passe WebKit (étape 2, travail 2-0 ; DECISIONS-TECHNIQUES 1.11 ; reprise de harnais/passe-webkit.js du second
// essai). WebKit est le moteur de l'iPhone ; Playwright ne le fait tourner que sur une machine macOS, celle de GitHub
// (.github/workflows/app-passe-webkit.yml, lancé à la main, sans aucun secret).
// Elle rejoue dans WebKit les tests des pages (pages.test.ts : les deux tailles, les trois palettes, les écrans du
// socle et le cadre du jeu, avec un répondeur à la place du serveur : aucune base, aucune donnée de joueur) et ceux de
// l'application face à un jeu coupé et de la page /coupure (coupure.test.ts, D-102 : le vrai serveur, sans base ; sa
// partie « porte web » reste dans Chromium).
// Le journal ne dit que « juste », « réussi » ou « échoué », et le nom des tests en échec :
// - « juste » : le navigateur s'ouvre, avant tout test (sinon, rien d'autre n'est lancé) ;
// - un « réussi » ou un « échoué » par fichier : chacun tourne seul, l'un après l'autre, pour qu'un écran du socle en
//   échec dans WebKit ne cache pas le résultat de la coupure. Un fichier sans aucun test, ou un test sauté, compte comme
//   un échec : la passe dit ce qu'elle a rejoué, pas moins ;
// - puis la passe entière.
//
//   PLAYWRIGHT_BROWSERS_PATH=… node tests/navigateur/passe-webkit.ts            WebKit (sur macOS)
//   PLAYWRIGHT_BROWSERS_PATH=… node tests/navigateur/passe-webkit.ts --chromium essai à blanc, dans Chromium
//
// Playwright : la même version que les tests dans Chromium (`playwright-core` 1.63.0, package.json), qui porte un
// WebKit construit pour macOS 14, 15 et 26.

import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium, webkit } from 'playwright-core';

const DOSSIER = import.meta.dirname;
/** Les fichiers rejoués, dans cet ordre. */
const FICHIERS = ['pages.test.ts', 'coupure.test.ts'] as const;
/** Le temps laissé à chaque fichier (quelques secondes suffisent dans Chromium) : l'outil de test arrête lui-même le
 *  fichier ; une minute de plus, et la passe arrête l'outil de test. */
const DELAI_PAR_FICHIER_MS = 10 * 60_000;

const navigateur = process.argv.includes('--chromium') ? 'chromium' : 'webkit';
const moteur = navigateur === 'webkit' ? 'WebKit' : 'Chromium';
const version = (JSON.parse(readFileSync(join(DOSSIER, '..', '..', 'node_modules', 'playwright-core', 'package.json'), 'utf8')) as { version: string }).version;
const ecrire = (ligne: string) => process.stdout.write(`${ligne}\n`);

/** Le navigateur s'ouvre : sa version, ou null. */
async function ouvrirLeNavigateur(): Promise<string | null> {
  try {
    const b = await (navigateur === 'webkit' ? webkit : chromium).launch();
    const v = b.version();
    await b.close();
    return v;
  } catch {
    return null;
  }
}

/** « 1 test », « 13 tests ». */
const tests = (n: number) => `${n} test${n > 1 ? 's' : ''}`;

/** Un fichier de tests, seul, dans le navigateur de la passe : réussi ou non, le nombre de tests, et ceux en échec. */
function rejouer(fichier: string): { reussi: boolean; nombre: number; ligne: string; echecs: string[] } {
  const chemin = join(DOSSIER, fichier);
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=tap', `--test-timeout=${DELAI_PAR_FICHIER_MS}`, chemin], {
    env: { ...process.env, ELENCHOS_NAVIGATEUR: navigateur }, encoding: 'utf8', timeout: DELAI_PAR_FICHIER_MS + 60_000,
  });
  const sortie = `${r.stdout ?? ''}`;
  const lignes = sortie.split('\n');
  // Un fichier qui ne se charge pas, ou qui n'a aucun test, apparaît sous son chemin : seul son nom compte.
  const nom = (l: string) => l.trim().split(`${DOSSIER}/`).join('');
  const echecs = lignes.filter((l) => /^\s*not ok \d+ - /.test(l)).map((l) => nom(l.replace(/^\s*not ok \d+ - /, '')));
  const sautes = lignes.filter((l) => /^\s*ok \d+ - .* # (SKIP|TODO)\b/i.test(l))
    .map((l) => `${nom(l.replace(/^\s*ok \d+ - /, '').replace(/ # (SKIP|TODO)\b.*$/i, ''))} (sauté)`);
  const vide = lignes.some((l) => /^ok \d+ - /.test(l) && l.replace(/^ok \d+ - /, '').trim() === chemin);
  // Le bilan de l'outil de test, qui ne compte que les tests (pas leurs groupes).
  const compte = (quoi: string) => Number(new RegExp(`^# ${quoi} (\\d+)$`, 'm').exec(sortie)?.[1] ?? 0);
  const nombre = vide ? 0 : compte('tests');
  const manques = compte('fail') + compte('cancelled') + compte('skipped') + compte('todo');
  // Les noms : chaque test en échec, et le groupe qui le porte.
  const enEchec = [...echecs, ...sautes];
  const arrete = (r.error as NodeJS.ErrnoException | undefined)?.code === 'ETIMEDOUT'
    || (echecs.includes(fichier) && sortie.includes("failureType: 'testTimeoutFailure'"));
  if (arrete) {
    return { reussi: false, nombre, ligne: `échoué : ${fichier}, arrêté au bout de ${DELAI_PAR_FICHIER_MS / 60_000} minutes`, echecs: enEchec };
  }
  if (r.status === 0 && nombre > 0 && manques === 0 && enEchec.length === 0) {
    return { reussi: true, nombre, ligne: `réussi : ${fichier}, ${tests(nombre)} dans ${moteur}`, echecs: [] };
  }
  const detail = nombre === 0 && echecs.length === 0 ? 'aucun test n’a tourné'
    : manques > 0 ? `${manques} en échec sur ${tests(nombre)}` : `${tests(nombre)}, mais l’outil de test s’est arrêté en erreur`;
  return { reussi: false, nombre, ligne: `échoué : ${fichier}, ${detail} dans ${moteur}`, echecs: enEchec };
}

const versionDuMoteur = await ouvrirLeNavigateur();
if (versionDuMoteur === null) {
  ecrire(`échoué : ${moteur} ne s’ouvre pas (Playwright ${version}) ; aucun test lancé`);
  process.exitCode = 1;
} else {
  ecrire(`juste : ${moteur} ${versionDuMoteur} s’ouvre (Playwright ${version})`);
  let total = 0;
  let toutReussi = true;
  for (const fichier of FICHIERS) {
    const r = rejouer(fichier);
    ecrire(r.ligne);
    for (const e of r.echecs) ecrire(`- en échec : ${e}`);
    toutReussi &&= r.reussi;
    total += r.nombre;
  }
  ecrire(toutReussi ? `réussi : passe ${navigateur}, ${tests(total)}` : `échoué : passe ${navigateur}`);
  process.exitCode = toutReussi ? 0 : 1;
}

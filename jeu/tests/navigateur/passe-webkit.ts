// La passe WebKit (étape 2, travail 2-0 ; DECISIONS-TECHNIQUES 1.11 ; reprise de harnais/passe-webkit.js du second
// essai). WebKit est le moteur de l'iPhone ; Playwright ne le fait tourner que sur une machine macOS, celle de GitHub
// (un workflow lancé à la main, sans aucun secret ; son texte est proposé au porteur, il n'est pas dans le dépôt).
// Elle rejoue dans WebKit les tests des pages (pages.test.ts : les deux tailles, les trois palettes, les écrans du
// socle et le cadre du jeu, avec un répondeur à la place du serveur : aucune base, aucune donnée de joueur) et ceux de
// l'application face à un jeu coupé et de la page /coupure (coupure.test.ts, D-102 : le vrai serveur, sans base ; sa
// partie « porte web » reste dans Chromium), et ne dit que « réussi » ou « échoué », avec le nom des tests en échec.
//
//   PLAYWRIGHT_BROWSERS_PATH=… node tests/navigateur/passe-webkit.ts            WebKit (sur macOS)
//   PLAYWRIGHT_BROWSERS_PATH=… node tests/navigateur/passe-webkit.ts --chromium essai à blanc, dans Chromium
//
// Playwright : la même version que les tests dans Chromium (`playwright-core` 1.63.0, package.json), qui porte un
// WebKit construit pour macOS 14, 15 et 26.

import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const navigateur = process.argv.includes('--chromium') ? 'chromium' : 'webkit';
const version = (JSON.parse(readFileSync(join(import.meta.dirname, '..', '..', 'node_modules', 'playwright-core', 'package.json'), 'utf8')) as { version: string }).version;
const r = spawnSync(process.execPath, ['--test', '--test-reporter=tap', join(import.meta.dirname, 'pages.test.ts'), join(import.meta.dirname, 'coupure.test.ts')], {
  env: { ...process.env, ELENCHOS_NAVIGATEUR: navigateur }, encoding: 'utf8', timeout: 15 * 60_000,
});
const sortie = `${r.stdout ?? ''}`;
const echecs = sortie.split('\n').filter((l) => /^\s*not ok \d+ - /.test(l)).map((l) => l.replace(/^\s*not ok \d+ - /, '').trim());
const nombre = /^# tests (\d+)/m.exec(sortie)?.[1] ?? '?';
process.stdout.write(`passe ${navigateur} (Playwright ${version}) : ${r.status === 0 ? 'réussi' : 'échoué'}, ${nombre} tests\n`);
for (const e of echecs) process.stdout.write(`- en échec : ${e}\n`);
process.exitCode = r.status === 0 ? 0 : 1;

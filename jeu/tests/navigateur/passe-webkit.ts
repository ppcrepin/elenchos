// La passe WebKit (étape 2, travail 2-0 ; DECISIONS-TECHNIQUES 1.11 ; reprise de harnais/passe-webkit.js du second
// essai). WebKit est le moteur de l'iPhone ; Playwright ne le fait tourner que sur une machine macOS, celle de GitHub
// (.github/workflows/app-passe-webkit.yml, lancé à la main, sans aucun secret).
// Elle rejoue dans WebKit les tests des pages (pages.test.ts : les deux tailles, les trois palettes, les écrans du
// socle et le cadre du jeu, avec un répondeur à la place du serveur : aucune base, aucune donnée de joueur) et ceux de
// l'application face à un jeu coupé et de la page /coupure (coupure.test.ts, D-102 : le vrai serveur, sans base ; sa
// partie « porte web » reste dans Chromium).
// Les lignes écrites par la passe ne disent que « juste », « réussi » ou « échoué », et, pour chaque test en échec, son
// nom, le fichier et la ligne où il a échoué (« coupure.test.ts:137 ») et le type d'échec. Jamais le message d'une
// erreur : la passe lit les événements de l'outil de test (`run()` de node:test), pas son texte, et ne prend de la pile
// d'une erreur que le numéro de ligne.
// - « juste » : le navigateur s'ouvre, avant tout test (sinon, aucun test n'est lancé) ;
// - un « réussi » ou un « échoué » par fichier : chacun tourne seul, dans son processus, l'un après l'autre, pour qu'un
//   écran du socle en échec dans WebKit ne cache pas le résultat de la coupure. Un fichier sans aucun test, un test
//   sauté ou « à faire », un fichier arrêté au bout de son délai comptent comme un échec : la passe dit ce qu'elle a
//   rejoué, pas moins ;
// - puis la passe entière ; si la passe elle-même casse, « échoué : la passe s'est arrêtée en erreur ».
// Les types d'échec : « assertion » (une vérification du test), « délai d'attente » (le navigateur n'a pas montré à
// temps ce que le test attendait), « délai » (le test ou le fichier a dépassé son temps), « erreur » (toute autre
// erreur, dont un fichier qui ne se charge pas), « annulé » (arrêté avec son fichier), « abandonné » (par le filet de la
// passe), « avant ou après les tests » (une préparation ou un rangement), « sauté », « à faire ».
//
//   PLAYWRIGHT_BROWSERS_PATH=… node tests/navigateur/passe-webkit.ts            WebKit (sur macOS)
//   PLAYWRIGHT_BROWSERS_PATH=… node tests/navigateur/passe-webkit.ts --chromium essai à blanc, dans Chromium
//
// Playwright : la même version que les tests dans Chromium (`playwright-core` 1.63.0, package.json), qui porte un
// WebKit construit pour macOS 14, 15 et 26.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { run } from 'node:test';
import type { TestEvent } from 'node:test/reporters';
import type { Browser } from 'playwright-core';

const DOSSIER = import.meta.dirname;
/** Les fichiers rejoués, dans cet ordre. */
const FICHIERS = ['pages.test.ts', 'coupure.test.ts'] as const;
/** Le temps laissé à chaque fichier ; les deux en prennent quelques secondes dans Chromium. Au bout de ce temps, l'outil
 *  de test met le fichier en échec, et arrête son processus : `forceExit` (`--test-force-exit`), sans quoi un
 *  navigateur resté ouvert le garderait en vie (revue de code de la passe, constat 1). */
const DELAI_PAR_FICHIER_MS = 5 * 60_000;
/** Le filet : une minute de plus, et la passe abandonne le fichier elle-même. */
const FILET_MS = 60_000;

const navigateur = process.argv.includes('--chromium') ? 'chromium' : 'webkit';
const moteur = navigateur === 'webkit' ? 'WebKit' : 'Chromium';
const ecrire = (ligne: string) => process.stdout.write(`${ligne}\n`);
/** « 1 test », « 13 tests ». */
const tests = (n: number) => `${n} test${n > 1 ? 's' : ''}`;
/** « 5 minutes », « 1 minute », « 4 secondes ». */
function duree(ms: number): string {
  if (ms % 60_000 === 0) return `${ms / 60_000} minute${ms > 60_000 ? 's' : ''}`;
  const s = Math.round(ms / 1000);
  return `${s} seconde${s > 1 ? 's' : ''}`;
}

/** Le type d'un échec, d'après la sorte d'échec que donne l'outil de test et la classe de l'erreur, jamais son message. */
function typeDEchec(erreur: unknown): string {
  const e = erreur as { failureType?: unknown; cause?: { name?: unknown; code?: unknown } } | null | undefined;
  switch (e?.failureType) {
    case 'testTimeoutFailure': return 'délai';
    case 'testAborted': return 'abandonné';
    case 'cancelledByParent': return 'annulé';
    case 'hookFailure': return 'avant ou après les tests';
    case 'testCodeFailure':
      if (e.cause?.code === 'ERR_ASSERTION') return 'assertion';
      if (e.cause?.name === 'TimeoutError') return 'délai d’attente';
      return 'erreur';
    default: return 'erreur';
  }
}

/** Où le test a échoué : « coupure.test.ts:137 », la première ligne de ce fichier dans la pile de l'erreur (ses lignes
 *  « at », après son message, qui n'est jamais lu) ; à défaut, la ligne où le test est déclaré. */
function lieu(fichier: string, erreur: unknown, ligneDuTest: number | undefined): string {
  const cause = (erreur as { cause?: { stack?: unknown; message?: unknown } } | null | undefined)?.cause;
  const pile = typeof cause?.stack === 'string' ? cause.stack : '';
  const message = typeof cause?.message === 'string' ? cause.message : '';
  const debut = message === '' ? -1 : pile.indexOf(message);
  const cadres = debut === -1 ? pile : pile.slice(debut + message.length);
  const motif = new RegExp(`[/\\\\]${fichier.replace(/\./g, '\\.')}:(\\d+):\\d+`);
  for (const l of cadres.split('\n')) {
    const m = /^\s*at /.test(l) ? motif.exec(l) : null;
    if (m) return `${fichier}:${m[1]}`;
  }
  return ligneDuTest === undefined ? fichier : `${fichier}, test de la ligne ${ligneDuTest}`;
}

type Resultat = { reussi: boolean; nombre: number; ligne: string; echecs: string[] };

/** Un fichier de tests, seul, dans le navigateur de la passe : réussi ou non, le nombre de tests, et ceux en échec. */
async function rejouer(fichier: string): Promise<Resultat> {
  const chemin = join(DOSSIER, fichier);
  const echecs: string[] = [];
  let nombre = 0;
  let enEchec = 0;
  let vide = false;
  let arret: string | null = null;
  let fichierEnErreur = false;
  let succes = false;
  const flux = run({
    files: [chemin], isolation: 'process', timeout: DELAI_PAR_FICHIER_MS, forceExit: true,
    signal: AbortSignal.timeout(DELAI_PAR_FICHIER_MS + FILET_MS),
  });
  for await (const ev of flux as AsyncIterable<TestEvent>) {
    if (ev.type === 'test:summary') {
      if (ev.data.file === undefined) succes = ev.data.success;
      continue;
    }
    if (ev.type !== 'test:pass' && ev.type !== 'test:fail') continue;
    const d = ev.data;
    const groupe = (d.details as { type?: unknown }).type === 'suite';
    // L'outil de test parle du fichier lui-même, sous son chemin : il n'avait aucun test, ne s'est pas chargé, ou a été
    // arrêté.
    const leFichier = d.name === chemin;
    if (ev.type === 'test:pass') {
      if (groupe) continue;
      if (leFichier) {
        vide = true;
        continue;
      }
      nombre += 1;
      if (d.skip !== undefined || d.todo !== undefined) {
        enEchec += 1;
        echecs.push(`${d.name} (${fichier}:${d.line ?? '?'}, ${d.skip !== undefined ? 'sauté' : 'à faire'})`);
      }
      continue;
    }
    const erreur = ev.data.details.error as unknown;
    const type = d.todo !== undefined ? 'à faire' : typeDEchec(erreur);
    if (groupe && (erreur as { failureType?: unknown } | null)?.failureType === 'subtestsFailed') continue;
    if (leFichier) {
      if (type === 'délai') arret = `arrêté au bout de ${duree(DELAI_PAR_FICHIER_MS)}`;
      else if (type === 'abandonné') arret = `abandonné par la passe au bout de ${duree(DELAI_PAR_FICHIER_MS + FILET_MS)}`;
      else fichierEnErreur = true;
      echecs.push(`${fichier} (le fichier entier, ${type})`);
      continue;
    }
    if (!groupe) nombre += 1;
    enEchec += 1;
    echecs.push(`${d.name} (${lieu(fichier, erreur, d.line)}, ${type})`);
  }
  if (arret === null && !vide && !fichierEnErreur && succes && nombre > 0 && enEchec === 0) {
    return { reussi: true, nombre, ligne: `réussi : ${fichier}, ${tests(nombre)} dans ${moteur}`, echecs: [] };
  }
  const detail = arret ?? (vide ? 'aucun test n’a tourné'
    : fichierEnErreur ? 'le fichier s’est arrêté en erreur'
      : enEchec > 0 ? `${enEchec} en échec sur ${tests(nombre)}`
        : nombre === 0 ? 'aucun test n’a tourné' : `${tests(nombre)}, mais l’outil de test s’est arrêté en erreur`);
  return { reussi: false, nombre, ligne: `échoué : ${fichier}, ${detail} dans ${moteur}`, echecs };
}

/** Le navigateur s'ouvre, puis chaque fichier ; vrai si tout a réussi. */
async function passe(): Promise<boolean> {
  // Lu par le harnais (harnais.ts) dans chaque fichier, que l'outil de test lance dans son propre processus.
  process.env.ELENCHOS_NAVIGATEUR = navigateur;
  const version = (JSON.parse(readFileSync(join(DOSSIER, '..', '..', 'node_modules', 'playwright-core', 'package.json'), 'utf8')) as { version: string }).version;
  const { chromium, webkit } = await import('playwright-core');
  let versionDuMoteur: string | null = null;
  let b: Browser | null = null;
  try {
    b = await (navigateur === 'webkit' ? webkit : chromium).launch();
    versionDuMoteur = b.version();
  } catch {
    versionDuMoteur = null;
  } finally {
    // Ouvert, il est toujours refermé ; un échec de la fermeture ne fait pas dire qu'il ne s'ouvre pas.
    await b?.close().catch(() => undefined);
  }
  if (versionDuMoteur === null) {
    ecrire(`échoué : ${moteur} ne s’ouvre pas (Playwright ${version}) ; aucun test lancé`);
    return false;
  }
  ecrire(`juste : ${moteur} ${versionDuMoteur} s’ouvre (Playwright ${version})`);
  let total = 0;
  let toutReussi = true;
  for (const fichier of FICHIERS) {
    const r = await rejouer(fichier);
    ecrire(r.ligne);
    for (const e of r.echecs) ecrire(`- en échec : ${e}`);
    toutReussi &&= r.reussi;
    total += r.nombre;
  }
  ecrire(toutReussi ? `réussi : passe ${navigateur}, ${tests(total)}` : `échoué : passe ${navigateur}`);
  return toutReussi;
}

try {
  process.exitCode = (await passe()) ? 0 : 1;
} catch {
  ecrire('échoué : la passe s’est arrêtée en erreur');
  process.exitCode = 1;
}

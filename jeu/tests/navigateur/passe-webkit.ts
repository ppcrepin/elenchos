// La passe WebKit (étape 2, travail 2-0 ; DECISIONS-TECHNIQUES 1.11 ; reprise de harnais/passe-webkit.js du second
// essai). WebKit est le moteur de l'iPhone ; Playwright ne le fait tourner que sur une machine macOS, celle de GitHub
// (.github/workflows/app-passe-webkit.yml, lancé à la main, sans aucun secret).
// Elle rejoue dans WebKit les tests des pages (pages.test.ts : les deux tailles, les trois palettes, les écrans du
// socle et le cadre du jeu, avec un répondeur à la place du serveur : aucune base, aucune donnée de joueur) et ceux de
// l'application face à un jeu coupé et de la page /coupure (coupure.test.ts, D-102 : le vrai serveur, sans base ; sa
// partie « porte web », le retour par le cache du navigateur et le toucher large restent dans Chromium).
// Les lignes écrites par la passe ne disent que « juste », « réussi » ou « échoué », et, pour chaque test en échec, son
// nom, le fichier et la ligne où il a échoué (« coupure.test.ts:137 ») et le type d'échec. Jamais le message d'une
// erreur : la passe lit les événements de l'outil de test (`run()` de node:test), pas son texte, et ne prend de la pile
// d'une erreur que le numéro de ligne.
// - « juste » : le navigateur s'ouvre, avant tout test (sinon, aucun test n'est lancé) ;
// - un « réussi » ou un « échoué » par fichier : chacun tourne seul, dans son processus, l'un après l'autre, pour qu'un
//   écran du socle en échec dans WebKit ne cache pas le résultat de la coupure. La passe dit ce qu'elle a rejoué, pas
//   moins : comptent comme un échec un fichier sans aucun test, un test ou un groupe sauté ou « à faire », un fichier
//   arrêté au bout de son délai, un autre nombre de tests que celui de la liste `FICHIERS` ci-dessous, et un compte
//   rendu de l'outil de test qui n'arrive pas jusqu'au bout ;
// - puis la passe entière ; si la passe elle-même casse, « échoué : la passe s'est arrêtée en erreur ».
// Le bout du compte rendu (seconde revue de code de la passe, constat 1) : avec `forceExit`, le processus d'un fichier
// s'arrête dès ses tests finis, et la fin de ses événements peut se perdre en route (vu sur de gros faux fichiers, de
// 3000 tests). Un « réussi » exige donc le résumé propre au fichier (`test:summary` dont `file` est son chemin), le
// dernier événement qui vient du processus du fichier (sur tous les faux fichiers de la revue, seuls ceux de l'outil de
// test lui-même le suivent), et le nombre de tests attendu. Un flux coupé donne « échoué », jamais « réussi ».
// Seul le témoin de fin attrape aussi un rangement de groupe en échec (un `after` dans un `describe`, troisième revue,
// constat 6) dont l'événement se serait perdu : les deux résumés disent « succès », et sans cet événement le nombre de
// tests tombe juste. Ne pas retirer le témoin en croyant le nombre attendu suffisant.
// Après chaque fichier, la passe arrête le processus du fichier, s'il vit encore ; pas ce qu'il a lancé lui-même
// (`arreterLesRestes`). Au bout du délai et du filet, sa propre minuterie abandonne le fichier, même si son compte
// rendu ne finit pas (un petit-enfant qui garde la sortie du fichier, troisième revue, constat 4) ; elle continue avec
// le fichier suivant, puis sort par `process.exit`, qu'un tuyau resté ouvert ne retient pas. Arrêtée par SIGINT ou
// SIGTERM, elle arrête le processus du fichier en cours, écrit « échoué : la passe a été arrêtée » et sort avec le
// code 1 (constat 3).
// Ce que la passe ne voit pas (seconde revue, constat 5) : une erreur lancée après la fin du dernier test d'un fichier,
// par une minuterie par exemple. `forceExit` arrête le processus avant qu'elle n'arrive ; la même erreur pendant un
// test est bien vue.
// Les types d'échec : « assertion » (une vérification du test), « délai d'attente » (le navigateur n'a pas montré à
// temps ce que le test attendait), « délai » (le test ou le fichier a dépassé son temps), « erreur » (toute autre
// erreur, dont un fichier qui ne se charge pas), « annulé » (arrêté avec son fichier), « abandonné » (par la minuterie
// de la passe, au bout du délai et du filet), « avant ou après les tests » (une préparation ou un rangement), « sauté »,
// « à faire ».
//
//   PLAYWRIGHT_BROWSERS_PATH=… node tests/navigateur/passe-webkit.ts            WebKit (sur macOS)
//   PLAYWRIGHT_BROWSERS_PATH=… node tests/navigateur/passe-webkit.ts --chromium essai à blanc, dans Chromium
//
// Playwright : la même version que les tests dans Chromium (`playwright-core` 1.63.0, package.json), qui porte un
// WebKit construit pour macOS 14, 15 et 26.

import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { run } from 'node:test';
import type { TestEvent } from 'node:test/reporters';
import type { Browser } from 'playwright-core';

const DOSSIER = import.meta.dirname;
/** Les fichiers rejoués, dans cet ordre, et le nombre de tests que chacun fait tourner dans WebKit et dans Chromium
 *  (l'essai à blanc). Le nombre de WebKit est celui de Chromium moins les tests réservés à Chromium (pour
 *  coupure.test.ts, quatre : la porte web, le retour par le cache du navigateur, et le toucher large, à chacune des
 *  deux tailles) ; l'essai à blanc ne vérifie que celui de Chromium, le Mac celui de WebKit.
 *  À mettre à jour à chaque test ajouté ou retiré : un autre nombre est un échec (« 7 tests au lieu de 5 dans WebKit :
 *  si c’est voulu, mettre à jour FICHIERS dans passe-webkit.ts »), pour qu'aucun test ne se perde sans le dire. */
const FICHIERS: readonly { fichier: string; attendus: { webkit: number; chromium: number } }[] = [
  { fichier: 'pages.test.ts', attendus: { webkit: 13, chromium: 13 } },
  { fichier: 'coupure.test.ts', attendus: { webkit: 16, chromium: 20 } },
];
/** Le temps laissé à chaque fichier ; les deux en prennent quelques secondes dans Chromium. Au bout de ce temps, l'outil
 *  de test met le fichier en échec et envoie à son processus le signal d'arrêt ; s'il survit, la passe l'arrête
 *  (`arreterLesRestes`). `forceExit` (`--test-force-exit`), lui, arrête le processus d'un fichier dès ses tests finis,
 *  sans quoi un navigateur resté ouvert le garderait en vie (revue de code de la passe, constat 1). */
const DELAI_PAR_FICHIER_MS = 5 * 60_000;
/** Le filet : une minute de plus, et la passe abandonne le fichier elle-même, par sa propre minuterie, que le compte
 *  rendu du fichier finisse ou non. */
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
    case 'hookFailed': return 'avant ou après les tests';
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

/** Arrête le processus du fichier, s'il vit encore ; pas ce qu'il a lancé lui-même : seuls les enfants directs de la
 *  passe sont visés, pour ne toucher à rien d'autre sur la machine. Le processus du fichier survit à son compte rendu
 *  quand un test ne rend jamais la main : au bout du délai, l'outil de test lui envoie le signal d'arrêt et passe à la
 *  suite, mais Playwright prend ce signal pour fermer ses navigateurs, et le processus survit si une minuterie ou un
 *  serveur le garde en vie (vu sur un faux fichier, avec `forceExit` comme sans). Sans cela, il continuerait après la
 *  passe, sans plus personne pour compter son délai. */
function arreterLesRestes(): void {
  // `ps` donne la même chose sur macOS et sur Linux : « pid ppid », une ligne par processus ; `ps` lui-même, enfant de
  // la passe le temps de répondre, est mis à part.
  const r = spawnSync('ps', ['-A', '-o', 'pid=', '-o', 'ppid='], { encoding: 'utf8' });
  const enfants = `${r.stdout ?? ''}`.split('\n').map((l) => l.trim().split(/\s+/).map(Number))
    .filter(([pid, parent]) => parent === process.pid && pid !== r.pid && Number.isInteger(pid) && pid! > 0)
    .map(([pid]) => pid!);
  for (const pid of enfants) {
    try {
      process.kill(pid, 'SIGKILL');
    } catch {
      // déjà fini
    }
  }
}

/** Un fichier de tests, seul, dans le navigateur de la passe : réussi ou non, le nombre de tests, et ceux en échec. */
async function rejouer(fichier: string, attendu: number): Promise<Resultat> {
  const chemin = join(DOSSIER, fichier);
  const echecs: string[] = [];
  let nombre = 0;
  let enEchec = 0;
  let vide = false;
  let arret: string | null = null;
  let fichierEnErreur = false;
  let succes = false;
  /** Le résumé propre au fichier est arrivé : le compte rendu est allé jusqu'au bout. */
  let complet = false;
  // La minuterie de la passe : au bout du délai et du filet, elle arrête l'outil de test et cesse d'attendre son compte
  // rendu, qui peut ne jamais finir si un processus lancé par le fichier garde sa sortie ouverte.
  const abandon = new AbortController();
  let minuterie: NodeJS.Timeout | undefined;
  const auBout = new Promise<'abandon'>((fin) => {
    minuterie = setTimeout(() => {
      abandon.abort();
      fin('abandon');
    }, DELAI_PAR_FICHIER_MS + FILET_MS);
  });
  const flux = run({
    files: [chemin], isolation: 'process', timeout: DELAI_PAR_FICHIER_MS, forceExit: true, signal: abandon.signal,
  });
  const lecteur = (flux as AsyncIterable<TestEvent>)[Symbol.asyncIterator]();
  try {
    for (;;) {
      const suivant = await Promise.race([lecteur.next(), auBout]);
      if (suivant === 'abandon') {
        arret = `abandonné par la passe au bout de ${duree(DELAI_PAR_FICHIER_MS + FILET_MS)}`;
        echecs.push(`${fichier} (le fichier entier, abandonné)`);
        lecteur.return?.().catch(() => undefined);
        break;
      }
      if (suivant.done === true) break;
      const ev = suivant.value;
      if (ev.type === 'test:summary') {
        if (ev.data.file === undefined) succes = ev.data.success;
        else if (ev.data.file === chemin) complet = true;
        continue;
      }
      if (ev.type !== 'test:pass' && ev.type !== 'test:fail') continue;
      const d = ev.data;
      const groupe = (d.details as { type?: unknown }).type === 'suite';
      // L'outil de test parle du fichier lui-même, sous son chemin : il n'avait aucun test, ne s'est pas chargé, ou a
      // été arrêté.
      const leFichier = d.name === chemin;
      if (ev.type === 'test:pass') {
        const saute = d.skip !== undefined || d.todo !== undefined;
        // Un groupe (`describe`) ne compte que s'il est sauté ou « à faire », ou en échec plus bas : ses tests, eux, ne
        // sont alors pas tous annoncés. Il compte alors pour un, dans le nombre de tests comme dans ceux en échec.
        if (groupe && !saute) continue;
        if (leFichier) {
          vide = true;
          continue;
        }
        nombre += 1;
        if (saute) {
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
      nombre += 1;
      enEchec += 1;
      echecs.push(`${d.name} (${lieu(fichier, erreur, d.line)}, ${type})`);
    }
  } finally {
    clearTimeout(minuterie);
    arreterLesRestes();
  }
  const reussi = complet && succes && arret === null && !vide && !fichierEnErreur && enEchec === 0 && nombre > 0
    && nombre === attendu;
  if (reussi) {
    return { reussi: true, nombre, ligne: `réussi : ${fichier}, ${tests(nombre)} dans ${moteur}`, echecs: [] };
  }
  // Le seul écart restant est le nombre de tests : un test ajouté ou retiré sans mettre à jour la liste `FICHIERS`.
  const autreNombre = arret === null && !vide && !fichierEnErreur && enEchec === 0 && complet && succes && nombre > 0;
  const detail = arret ?? (vide ? 'aucun test n’a tourné'
    : fichierEnErreur ? 'le fichier s’est arrêté en erreur'
      : enEchec > 0 ? `${enEchec} en échec sur ${tests(nombre)}`
        : !complet ? `${tests(nombre)}, mais le compte rendu de l’outil de test s’est arrêté avant la fin`
          : !succes ? `${tests(nombre)}, mais l’outil de test s’est arrêté en erreur`
            : nombre === 0 ? 'aucun test n’a tourné' : `${tests(nombre)} au lieu de ${attendu}`);
  const conseil = autreNombre ? ' : si c’est voulu, mettre à jour FICHIERS dans passe-webkit.ts' : '';
  return { reussi: false, nombre, ligne: `échoué : ${fichier}, ${detail} dans ${moteur}${conseil}`, echecs };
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
  for (const { fichier, attendus } of FICHIERS) {
    const r = await rejouer(fichier, attendus[navigateur]);
    ecrire(r.ligne);
    for (const e of r.echecs) ecrire(`- en échec : ${e}`);
    toutReussi &&= r.reussi;
    total += r.nombre;
  }
  ecrire(toutReussi ? `réussi : passe ${navigateur}, ${tests(total)}` : `échoué : passe ${navigateur}`);
  return toutReussi;
}

/** Sort une fois les lignes écrites (sur macOS, l'écriture vers un tuyau n'est pas immédiate), par `process.exit` : un
 *  fichier abandonné peut laisser un tuyau ouvert, qui garderait la passe en vie. */
function sortir(code: number): void {
  process.stdout.write('', () => process.exit(code));
}

// Arrêtée par un signal (Ctrl-C, ou GitHub qui annule), la passe arrête d'abord le processus du fichier en cours, qui
// sinon continuerait sans plus personne pour compter son délai (troisième revue, constat 3).
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => {
    arreterLesRestes();
    ecrire(`échoué : la passe a été arrêtée (${signal})`);
    sortir(1);
  });
}

try {
  sortir((await passe()) ? 0 : 1);
} catch {
  ecrire('échoué : la passe s’est arrêtée en erreur');
  sortir(1);
}

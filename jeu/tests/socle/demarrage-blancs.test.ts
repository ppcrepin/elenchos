// Le démarrage du vrai processus (src/serveur/principal.ts) nomme dans le journal les blancs de la carte et de N6 qui
// manquent (revue de code, seconde passe, F3 ; CONTRAT.md, 2.14) : en ligne, sans RESPONSABLE_PRENOM ou
// RESPONSABLE_CONTACT, `/confidentialite` répond 503 ; le journal le dit au démarrage, par le nom des réglages, jamais
// par leur valeur. Le serveur est lancé comme chez Scalingo (`node src/serveur/principal.ts`), avec une base
// injoignable : la ligne est écrite avant la base, puis il s'arrête. Aucune base de test n'est nécessaire. Hors de la
// fabrication chez Scalingo (le nom ne finit pas par « -sans-base ») : il lance des processus et attend leur fin.

import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { join } from 'node:path';
import { test } from 'node:test';
import { b64url } from '../../src/serveur/crypto.ts';

const PRINCIPAL = join(import.meta.dirname, '..', '..', 'src', 'serveur', 'principal.ts');
/** Une base qui ne répond jamais : le port 1 de la machine. */
const BASE_INJOIGNABLE = 'postgresql://inutile@127.0.0.1:1/inutile';
const BLANCS = { RESPONSABLE: 'Camille Trace-F3', RESPONSABLE_PRENOM: 'Camille-F3', RESPONSABLE_CONTACT: 'trace-f3@exemple.invalid' };

type Ligne = { evenement?: string; detail?: string; manquants?: string[] };

/** Lance le serveur avec ces réglages seulement, jusqu'à ce qu'il s'arrête (la base est injoignable). */
async function demarrer(reglages: Record<string, string>): Promise<{ sortie: string; lignes: Ligne[] }> {
  const enfant = spawn(process.execPath, [PRINCIPAL], {
    env: {
      PATH: process.env.PATH ?? '', DATABASE_URL: BASE_INJOIGNABLE, PORT: '0',
      SECRET_SESSION: b64url(randomBytes(32)), CLE_REPONSES: b64url(randomBytes(32)), CLE_IDENTITES: b64url(randomBytes(32)),
      ...reglages,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let sortie = '';
  enfant.stdout.on('data', (m: Buffer) => { sortie += m.toString('utf8'); });
  enfant.stderr.on('data', (m: Buffer) => { sortie += m.toString('utf8'); });
  const minuterie = setTimeout(() => enfant.kill('SIGKILL'), 30_000);
  const code = await new Promise<number | null>((r) => enfant.on('exit', r));
  clearTimeout(minuterie);
  assert.equal(code, 1, sortie);
  return { sortie, lignes: sortie.split('\n').filter((l) => l.trim() !== '').map((l) => JSON.parse(l) as Ligne) };
}

/** Les lignes qui nomment un blanc de la carte ou de N6. */
const lignesDesBlancs = (lignes: Ligne[]): Ligne[] => lignes.filter((l) => l.evenement === 'reglages'
  && (l.manquants ?? []).some((n) => n === 'RESPONSABLE' || n === 'RESPONSABLE_PRENOM' || n === 'RESPONSABLE_CONTACT'));

const EN_LIGNE = { CONTAINER: 'web-1', ADRESSE_PUBLIQUE: 'https://elenchos.exemple.invalid' };

test('en ligne, sans RESPONSABLE_PRENOM ni RESPONSABLE_CONTACT : une ligne « reglages incomplets » les nomme, sans aucune valeur', async () => {
  const { sortie, lignes } = await demarrer({ ...EN_LIGNE, RESPONSABLE: BLANCS.RESPONSABLE });
  assert.deepEqual(lignesDesBlancs(lignes), [
    { evenement: 'reglages', detail: 'reglages incomplets', manquants: ['RESPONSABLE_PRENOM', 'RESPONSABLE_CONTACT'] },
  ]);
  assert.ok(!sortie.includes(BLANCS.RESPONSABLE) && !sortie.includes('Trace-F3'), 'aucune valeur dans le journal');
});

test('en ligne, sans aucun des trois : une seule ligne nomme les trois ; avec les trois, aucune', async () => {
  const sans = await demarrer(EN_LIGNE);
  assert.deepEqual(lignesDesBlancs(sans.lignes), [
    { evenement: 'reglages', detail: 'reglages incomplets', manquants: ['RESPONSABLE', 'RESPONSABLE_PRENOM', 'RESPONSABLE_CONTACT'] },
  ]);
  const avec = await demarrer({ ...EN_LIGNE, ...BLANCS });
  assert.deepEqual(lignesDesBlancs(avec.lignes), []);
  for (const v of Object.values(BLANCS)) assert.ok(!avec.sortie.includes(v), v);
});

test('en local, sans les trois : aucune ligne (des blancs visibles les remplacent, la carte aussi)', async () => {
  const { lignes } = await demarrer({});
  assert.deepEqual(lignesDesBlancs(lignes), []);
});

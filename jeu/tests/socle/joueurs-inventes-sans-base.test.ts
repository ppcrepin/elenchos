// L'outil des joueurs inventés (outils/joueurs-inventes.ts ; étape 2, travail 2-0), sans base : ses verrous (jamais
// chez l'hébergeur ni sur GitHub, jamais une base d'une autre machine, P-19) et ses codes d'essai. Ce qu'il écrit dans
// une base est vérifié par dev.test.ts.

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { test } from 'node:test';
import { baseLocale, codeEssai } from '../../outils/joueurs-inventes.ts';
import { lireConfig, normaliserCode } from '../../src/serveur/config.ts';

const OUTIL = join(import.meta.dirname, '..', '..', 'outils', 'joueurs-inventes.ts');
const CLE = 'A'.repeat(43);

function lancer(env: Record<string, string>): { code: number | null; sortie: string } {
  const r = spawnSync(process.execPath, [OUTIL, '--graine', 'essai-local-0001-x', '--joueurs', '3'], {
    env: { PATH: process.env.PATH ?? '', ...env }, encoding: 'utf8', timeout: 20_000,
  });
  return { code: r.status, sortie: `${r.stdout}${r.stderr}` };
}

test('les codes d’essai : la forme que le serveur accepte, les mêmes pour la même graine', () => {
  const codes = [0, 1, 2].map((i) => codeEssai('graine-de-test-00001', i));
  assert.deepEqual(codes, [0, 1, 2].map((i) => codeEssai('graine-de-test-00001', i)));
  assert.equal(new Set(codes).size, 3);
  for (const c of codes) assert.match(c, /^[a-z0-9]{8,40}$/);
  const config = lireConfig({ DATABASE_URL: 'postgresql://x@127.0.0.1:1/x', CODES_ESSAI_LOCAUX: codes.join(';') });
  assert.deepEqual(config.local.codesEssai, codes.map(normaliserCode));
});

test('une base de cette machine seulement', () => {
  for (const u of ['postgresql://postgres@127.0.0.1:54329/postgres', 'postgresql://x@localhost/y', 'postgresql://x@[::1]:5432/y']) assert.ok(baseLocale(u), u);
  for (const u of ['postgresql://x@base-distante:5432/y', 'postgresql://x@10.0.0.4/y', 'pas une adresse']) assert.equal(baseLocale(u), false, u);
});

test('l’outil refuse de tourner chez l’hébergeur ou sur GitHub, et sur une base d’une autre machine', () => {
  const local = { DATABASE_URL: 'postgresql://x@127.0.0.1:1/x', CLE_REPONSES: CLE, CLE_IDENTITES: CLE };
  const marqueurs: Record<string, string>[] = [{ CI: 'true' }, { GITHUB_ACTIONS: 'true' }, { CONTAINER: 'web-1' }, { SCALINGO_POSTGRESQL_URL: 'postgresql://x@127.0.0.1:1/x' }];
  for (const marqueur of marqueurs) {
    const r = lancer({ ...local, ...marqueur });
    assert.equal(r.code, 1, JSON.stringify(marqueur));
    assert.match(r.sortie, /ne tourne qu’en local/);
  }
  const ailleurs = lancer({ ...local, DATABASE_URL: 'postgresql://x@base-distante:5432/y' });
  assert.equal(ailleurs.code, 1);
  assert.match(ailleurs.sortie, /base de cette machine/);
});

// Le fichier d'association des liens universels (`GET /.well-known/apple-app-site-association` ; src/serveur/
// association.ts ; étape 2, travail 2-11 ; CONTRAT.md, 2.2 et 2.14). Sans base : la navigation ne lit ni session ni
// table. Le fichier ne porte aucune donnée de joueur (liste fermée : l'équipe, l'application, le chemin
// `/invitation`), ce qui tient d'office le cloisonnement des cercles et « rien avant 18h » ; le test le vérifie mot
// pour mot.

import assert from 'node:assert/strict';
import { generateKeyPairSync, randomBytes } from 'node:crypto';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { test } from 'node:test';
import type pg from 'pg';
import { CHEMIN_ASSOCIATION, fichierAssociation } from '../../src/serveur/association.ts';
import { lireConfig } from '../../src/serveur/config.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { horlogeReglable } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { creerServeur } from '../../src/serveur/serveur.ts';

const EQUIPE = 'ABCDE12345';
const APPLICATION = 'io.github.ppcrepin.elenchos';

function env(complements: Record<string, string | undefined> = {}): NodeJS.ProcessEnv {
  const { privateKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const e: NodeJS.ProcessEnv = {
    ADRESSE_PUBLIQUE: 'https://elenchos.exemple.invalid', DATABASE_URL: 'postgresql://inutile@127.0.0.1:1/inutile',
    SECRET_SESSION: b64url(randomBytes(32)), CLE_REPONSES: b64url(randomBytes(32)), CLE_IDENTITES: b64url(randomBytes(32)),
    APPLE_ID_EQUIPE: EQUIPE, APPLE_ID_APPLICATION: APPLICATION, APPLE_ID_CLE_MESSAGES: 'KEY1234567',
    APPLE_CLE_MESSAGES: Buffer.from(privateKey.export({ type: 'pkcs8', format: 'pem' }).toString()).toString('base64'),
    FABRICATION_MINIMALE: '0', FIN_DU_TEST: '2027-03-31',
  };
  for (const [k, v] of Object.entries(complements)) {
    if (v === undefined) delete e[k];
    else e[k] = v;
  }
  return e;
}

/** Le serveur du jeu sans base : une navigation ne touche ni aux sessions ni aux routes. */
async function serveur(e: NodeJS.ProcessEnv) {
  const lignes: string[] = [];
  const config = lireConfig(e);
  const s = creerServeur({
    config, pools: { comptes: null as unknown as pg.Pool }, horloge: horlogeReglable(new Date('2026-12-21T09:00:00Z')),
    vitesse: 1, journal: creerJournal((t) => lignes.push(t)), table: {}, recu: async () => {},
  });
  await new Promise<void>((r) => s.listen(0, '127.0.0.1', r));
  const port = (s.address() as AddressInfo).port;
  const demande = (methode: string, chemin: string, entetes: Record<string, string> = {}) =>
    new Promise<{ statut: number; entetes: http.IncomingHttpHeaders; texte: string }>((resoudre, rejeter) => {
      const req = http.request({ host: '127.0.0.1', port, method: methode, path: chemin, headers: entetes }, (res) => {
        const morceaux: Buffer[] = [];
        res.on('data', (m: Buffer) => morceaux.push(m));
        res.on('end', () => resoudre({ statut: res.statusCode ?? 0, entetes: res.headers, texte: Buffer.concat(morceaux).toString('utf8') }));
      });
      req.on('error', rejeter);
      req.end();
    });
  return { config, lignes, demande, fin: () => new Promise<void>((r) => s.close(() => r())) };
}

const ATTENDU = {
  applinks: { details: [{ appIDs: [`${EQUIPE}.${APPLICATION}`], components: [{ '/': '/invitation' }] }] },
};

test('le contenu : l’application et le seul chemin /invitation, rien d’autre', () => {
  assert.deepEqual(JSON.parse(fichierAssociation({ idEquipe: EQUIPE, idApplication: APPLICATION })), ATTENDU);
  assert.equal(CHEMIN_ASSOCIATION, '/.well-known/apple-app-site-association');
});

test('servi tel quel, en JSON, sans redirection ni cookie, avec Referrer-Policy: no-referrer ; noté au journal sous sa route', async () => {
  const s = await serveur(env());
  try {
    const r = await s.demande('GET', CHEMIN_ASSOCIATION);
    assert.equal(r.statut, 200);
    assert.equal(r.entetes['content-type'], 'application/json');
    assert.equal(r.entetes['set-cookie'], undefined);
    assert.equal(r.entetes['referrer-policy'], 'no-referrer');
    assert.equal(r.entetes['access-control-allow-origin'], undefined);
    assert.deepEqual(JSON.parse(r.texte), ATTENDU);
    const ligne = JSON.parse(s.lignes.at(-1) ?? '{}') as { route?: string; statut?: number };
    assert.equal(ligne.route, 'GET /.well-known/apple-app-site-association');
    assert.equal(ligne.statut, 200);
    // Une question après le chemin n'est jamais lue (P-08) : le même fichier.
    assert.deepEqual(JSON.parse((await s.demande('GET', `${CHEMIN_ASSOCIATION}?mode=developer`)).texte), ATTENDU);
  } finally {
    await s.fin();
  }
});

test('en ligne, derrière le routeur de Scalingo en https : servi (Apple le lit en https, sans suivre de redirection)', async () => {
  const s = await serveur(env({ CONTAINER: 'web-1' }));
  try {
    const r = await s.demande('GET', CHEMIN_ASSOCIATION, { 'x-forwarded-proto': 'https' });
    assert.equal(r.statut, 200);
    assert.deepEqual(JSON.parse(r.texte), ATTENDU);
    assert.equal(r.entetes['strict-transport-security'], 'max-age=31536000');
  } finally {
    await s.fin();
  }
});

test('sans l’équipe ou sans l’application : introuvable, sans corps', async () => {
  for (const manque of ['APPLE_ID_EQUIPE', 'APPLE_ID_APPLICATION']) {
    const s = await serveur(env({ [manque]: undefined }));
    try {
      assert.equal(s.config.association, null, manque);
      const r = await s.demande('GET', CHEMIN_ASSOCIATION);
      assert.equal(r.statut, 404, manque);
      assert.equal(r.texte, '', manque);
    } finally {
      await s.fin();
    }
  }
});

test('seul GET sert le fichier ; les autres navigations restent introuvables', async () => {
  const s = await serveur(env());
  try {
    assert.equal((await s.demande('POST', CHEMIN_ASSOCIATION)).statut, 404);
    assert.equal((await s.demande('GET', '/.well-known/apple-app-site-association.json')).statut, 404);
    assert.equal((await s.demande('GET', '/apple-app-site-association')).statut, 404);
  } finally {
    await s.fin();
  }
});

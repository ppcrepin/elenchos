// La révélation, sans base (travail 2-7 ; src/serveur/routes/revelation.ts) : le jour qui se révèle, le moment où les
// titres du dimanche se figent (18h10), le dernier dimanche pour le planificateur, la reprise quand une étape a disparu
// (E3 ; CONTRAT.md, 2.9 : « le serveur donne la suivante »), la ligne d'erratum (règle 20), et `rien_a_reveler` avec
// `sansTexte` (le soir sans texte, D-198 point 5 ; revue de code des écrans, constat 1), jusque dans l'enveloppe.

import assert from 'node:assert/strict';
import { generateKeyPairSync, randomBytes } from 'node:crypto';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { test } from 'node:test';
import type pg from 'pg';
import type { EtapeRevelation } from '../../src/contrat.ts';
import { lireConfig } from '../../src/serveur/config.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { horlogeReglable, instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { typographier } from '../../src/serveur/phrases.ts';
import {
  dernierDimanche, jourRevele, ligneErratum, remplaceLaMarque, repriseDans, rienAReveler, titresFigeables,
} from '../../src/serveur/routes/revelation.ts';
import type { TableDesRoutes } from '../../src/serveur/routeur.ts';
import { creerServeur, ORIGINE_APPLICATION } from '../../src/serveur/serveur.ts';

const A = (jour: string, h: number, m = 0, s = 0) => new Date(instantParis(jour, h, m).getTime() + s * 1000);

test('le jour qui se révèle : celui qui a fini au dernier 18h (17:59:59 contre 18:00:00, changement d’heure compris)', () => {
  assert.equal(jourRevele(A('2026-10-19', 17, 59, 59)), '2026-10-18');
  assert.equal(jourRevele(A('2026-10-19', 18)), '2026-10-19');
  assert.equal(jourRevele(A('2026-10-20', 9)), '2026-10-19');
  // Le dimanche 25 octobre 2026, Paris passe à l'heure d'hiver : 18h y est à 17h UTC.
  assert.equal(jourRevele(new Date('2026-10-25T16:59:59Z')), '2026-10-24');
  assert.equal(jourRevele(new Date('2026-10-25T17:00:00Z')), '2026-10-25');
});

test('les titres d’un dimanche se figent à 18h11 (la fin du retard permis, et une minute) ; le planificateur prend le dernier dimanche', () => {
  assert.equal(titresFigeables('2026-10-25', A('2026-10-25', 18, 10, 59)), false);
  assert.equal(titresFigeables('2026-10-25', A('2026-10-25', 18, 11)), true);
  assert.equal(dernierDimanche(A('2026-10-26', 4, 5)), '2026-10-25');
  assert.equal(dernierDimanche(A('2026-10-31', 17)), '2026-10-25');
  assert.equal(dernierDimanche(A('2026-11-01', 18, 5)), '2026-10-25');
  assert.equal(dernierDimanche(A('2026-11-01', 18, 10)), '2026-10-25');
  assert.equal(dernierDimanche(A('2026-11-01', 18, 11)), '2026-11-01');
});

test('la reprise : l’étape vue ; disparue, la suivante ; à la fin ou sans étape vue, depuis le début', () => {
  const F = '00000000-0000-4000-8000-0000000000f1';
  const M = '00000000-0000-4000-8000-0000000000a2';
  const e = (id: string) => ({ id }) as EtapeRevelation;
  const etapes = [e(`a-${F}-1`), e(`a-${F}-3`), e(`a-${M}-1`), e('vote'), e('auteurs'), e(`t-${F}-devin`), e(`s-${F}`), e(`t-${M}-fidele`)];
  const cercles = [F, M];
  assert.equal(repriseDans(null, etapes, cercles), null);
  assert.equal(repriseDans('fin', etapes, cercles), null);
  assert.equal(repriseDans('vote', etapes, cercles), 'vote');
  // La carte 2 de F est partie avec son auteur : on reprend à la carte 3.
  assert.equal(repriseDans(`a-${F}-2`, etapes, cercles), `a-${F}-3`);
  // Un cercle quitté : ses attributions sont parties ; on reprend à la première attribution (second tour, constat 5 :
  // avant, « on reprend au vote », qui sautait celles des cercles d'après lui).
  const Q = '00000000-0000-4000-8000-0000000000c3';
  assert.equal(repriseDans(`a-${Q}-1`, etapes, cercles), `a-${F}-1`);
  // Un titre d'un cercle quitté : le premier titre du premier cercle, pas l'étape d'après tous les titres.
  assert.equal(repriseDans(`t-${Q}-devin`, etapes, cercles), `t-${F}-devin`);
  // Un cercle quitté puis retrouvé le même soir : au dernier rang, sans étape ; de même.
  assert.equal(repriseDans(`t-${Q}-devin`, etapes, [F, M, Q]), `t-${F}-devin`);
  // Le Mystère de F n'a plus de titulaire : on reprend à la surprise de F.
  assert.equal(repriseDans(`t-${F}-mystere`, etapes, cercles), `s-${F}`);
  // La dernière étape a disparu : on reprend à celle qui reste en dernier.
  assert.equal(repriseDans(`t-${M}-mystere`, etapes.slice(0, 7), cercles), `s-${F}`);
  assert.equal(repriseDans('quelconque', etapes, cercles), null);
});

test('la ligne d’erratum : « Corrigé le … : … » ; rien pour une erreur d’étiquette, qui ne se montre pas', () => {
  assert.equal(ligneErratum(null), null);
  assert.equal(ligneErratum({ date: '2026-11-12', sorte: 'revele', texte: 'le vote a eu lieu le 3 juin, pas le 3 mai' }),
    typographier('Corrigé le 12 novembre : le vote a eu lieu le 3 juin, pas le 3 mai.'));
  assert.equal(ligneErratum({ date: '2026-11-01', sorte: 'repondu', texte: 'la mesure touchait les collèges.' }),
    typographier('Corrigé le 1er novembre : la mesure touchait les collèges.'));
  assert.equal(ligneErratum({ date: '2026-11-12', sorte: 'etiquette', texte: 'un pôle' }), null);
});

test('la marque de la révélation ne recule pas ; « fin » reste ; une étape qui n’est plus dans la révélation se place avant les cercles de sa sorte', () => {
  const A = '00000000-0000-4000-8000-00000000000a';
  const B = '00000000-0000-4000-8000-00000000000b';
  const Q = '00000000-0000-4000-8000-00000000000c'; // quitté
  const miens = [A, B];
  // Les étapes de la révélation du moment : Le Mystère de B n'y est plus (son titulaire est parti).
  const presentes = new Set(['vote', `b-${A}-sans_faute`, `b-${B}-pas_de_cote`, `b-${B}-sans_faute`, `t-${A}-devin`, `t-${A}-fidele`,
    `t-${B}-devin`, 'phrase']);
  assert.equal(remplaceLaMarque('vote', `t-${A}-devin`, miens, (id) => presentes.has(id)), false, '« Revoir » repart du début');
  assert.equal(remplaceLaMarque(`b-${B}-pas_de_cote`, `b-${A}-sans_faute`, miens, (id) => presentes.has(id)), true);
  assert.equal(remplaceLaMarque(`t-${A}-fidele`, `t-${B}-devin`, miens, (id) => presentes.has(id)), false, 'un cercle d’avant');
  assert.equal(remplaceLaMarque(`t-${A}-devin`, `t-${A}-devin`, miens, (id) => presentes.has(id)), true);
  assert.equal(remplaceLaMarque('fin', 'phrase', miens, (id) => presentes.has(id)), true);
  assert.equal(remplaceLaMarque('phrase', 'fin', miens, (id) => presentes.has(id)), false);
  assert.equal(remplaceLaMarque(`t-${A}-devin`, `t-${Q}-fidele`, miens, (id) => presentes.has(id)), true, 'quitté : avant les titres de tous les cercles');
  assert.equal(remplaceLaMarque(`b-${B}-sans_faute`, `t-${Q}-fidele`, miens, (id) => presentes.has(id)), false, 'mais après les badges');
  // Une étape qui n'est plus dans la révélation, même d'un cercle resté, se place de même (second tour, constat 5).
  assert.equal(remplaceLaMarque(`t-${A}-devin`, `t-${B}-mystere`, miens, (id) => presentes.has(id)), true, 'partie : avant les titres de tous les cercles');
  assert.equal(remplaceLaMarque(`b-${B}-sans_faute`, `t-${B}-mystere`, miens, (id) => presentes.has(id)), false, 'mais après les badges');
  assert.equal(remplaceLaMarque(`t-${A}-devin`, `t-${B}-devin`, miens, (id) => presentes.has(id)), false, 'présente : à son rang');
});

/** Un faux client de base : le calendrier ne tient que `jours` ; garde chaque jour demandé. */
function calendrier(jours: readonly string[]) {
  const demandes: unknown[] = [];
  const c = {
    async query(texte: string, valeurs: unknown[]) {
      assert.equal(texte, 'SELECT 1 FROM calendrier WHERE jour = $1');
      demandes.push(valeurs[0]);
      return { rowCount: jours.includes(valeurs[0] as string) ? 1 : 0, rows: [] };
    },
  } as unknown as pg.ClientBase;
  return { c, demandes };
}

test('rien à révéler : `sansTexte` dit si un texte s’est ouvert au 18h du jour révélé (le jour de jeu suivant a un texte)', async () => {
  // Jeudi 7 janvier 2027 à 18h05, le jour révélé est le 7 : un texte s'y ouvre s'il y a un texte du jour de jeu du 8.
  const jour = jourRevele(A('2027-01-07', 18, 5));
  assert.equal(jour, '2027-01-07');
  const vide = calendrier(['2027-01-07', '2027-01-09']);
  assert.deepEqual(await rienAReveler(vide.c, jour), { erreur: 'rien_a_reveler', sansTexte: true });
  assert.deepEqual(vide.demandes, ['2027-01-08']);
  const ordinaire = calendrier(['2027-01-08']);
  assert.deepEqual(await rienAReveler(ordinaire.c, jour), { erreur: 'rien_a_reveler', sansTexte: false });
});

/** Le serveur sans base, avec une seule route servie : `GET /api/revelation`, qui rend `rendu`. */
async function serveurQuiRend(rendu: { erreur: 'rien_a_reveler'; sansTexte: boolean } | { erreur: 'non_connecte' }) {
  const { privateKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const config = lireConfig({
    ADRESSE_PUBLIQUE: 'https://elenchos.exemple.invalid', DATABASE_URL: 'postgresql://inutile@127.0.0.1:1/inutile',
    SECRET_SESSION: b64url(randomBytes(32)), CLE_REPONSES: b64url(randomBytes(32)), CLE_IDENTITES: b64url(randomBytes(32)),
    APPLE_ID_EQUIPE: 'ABCDE12345', APPLE_ID_APPLICATION: 'fr.exemple.elenchos', APPLE_ID_CLE_MESSAGES: 'KEY1234567',
    APPLE_CLE_MESSAGES: Buffer.from(privateKey.export({ type: 'pkcs8', format: 'pem' }).toString()).toString('base64'),
    FABRICATION_MINIMALE: '0', FIN_DU_TEST: '2027-03-31',
  });
  const table: TableDesRoutes = { 'GET /api/revelation': { lire: () => null, traiter: async () => rendu } };
  const s = creerServeur({
    config, pools: { comptes: null as unknown as pg.Pool }, horloge: horlogeReglable(A('2027-01-07', 18, 5)),
    vitesse: 1, journal: creerJournal(() => {}), table, recu: async () => {},
  });
  await new Promise<void>((r) => s.listen(0, '127.0.0.1', r));
  const port = (s.address() as AddressInfo).port;
  try {
    return await new Promise<{ statut: number; corps: Record<string, unknown> }>((resoudre, rejeter) => {
      const req = http.request({ host: '127.0.0.1', port, method: 'GET', path: '/api/revelation', headers: { origin: ORIGINE_APPLICATION } }, (res) => {
        const morceaux: Buffer[] = [];
        res.on('data', (m: Buffer) => morceaux.push(m));
        res.on('end', () => resoudre({ statut: res.statusCode ?? 0, corps: JSON.parse(Buffer.concat(morceaux).toString('utf8')) as Record<string, unknown> }));
      });
      req.on('error', rejeter);
      req.end();
    });
  } finally {
    await new Promise<void>((r) => { s.close(() => r()); s.closeAllConnections(); });
  }
}

test('l’enveloppe de `rien_a_reveler` porte `sansTexte`, vrai ou faux ; une autre erreur ne le porte pas', async () => {
  for (const sansTexte of [true, false]) {
    const r = await serveurQuiRend({ erreur: 'rien_a_reveler', sansTexte });
    assert.equal(r.statut, 409);
    assert.deepEqual(Object.keys(r.corps).sort(), ['erreur', 'fabricationMinimale', 'horloge', 'ok', 'sansTexte']);
    assert.equal(r.corps.ok, false);
    assert.equal(r.corps.erreur, 'rien_a_reveler');
    assert.equal(r.corps.sansTexte, sansTexte);
  }
  const autre = await serveurQuiRend({ erreur: 'non_connecte' });
  assert.equal(autre.statut, 401);
  assert.deepEqual(Object.keys(autre.corps).sort(), ['erreur', 'fabricationMinimale', 'horloge', 'ok']);
});

// De bout en bout, dans Chromium, contre le vrai serveur du jeu sur une base d'essai (étape 2, travail 2-0) : la page
// embarquée, le faux pont de Capacitor, la connexion d'essai par code (POST /dev/connexion, développement local
// seulement) d'un joueur inventé par l'outil des joueurs inventés. C'est le chemin que prendront les parcours de 2-12
// (quatre joueurs inventés, horloge accélérée). Exige BASE_DE_TEST_URL et Chromium ; jamais sauté.

import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, before, describe, test } from 'node:test';
import { codeEssai, inventerJoueurs } from '../../outils/joueurs-inventes.ts';
import { baseDeTest, CLE_REPONSES_TEST, contenuPublic, type BaseDeTest } from '../socle/aides.ts';
import { serveurDeTest, type ServeurDeTest } from '../socle/aides-serveur.ts';
import { attendreEcran, fermerLesNavigateurs, ouvrirPage, verifierEcran } from './harnais.ts';

const MARDI_15H = new Date('2026-10-20T13:00:00Z');
const GRAINE = 'graine-bout-en-bout-01';

describe('la page embarquée contre le vrai serveur', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  let adresse: string;

  before(async () => {
    base = await baseDeTest('roles');
    await contenuPublic(base);
    s = await serveurDeTest(base, MARDI_15H, { CODES_ESSAI_LOCAUX: [0, 1, 2].map((i) => codeEssai(GRAINE, i)).join(';') });
    await inventerJoueurs({ jeu: base.module('jeu'), comptes: base.module('comptes') },
      { reponses: CLE_REPONSES_TEST, identites: s.config.cleIdentites as Buffer },
      { graine: GRAINE, joueurs: 3, cercle: 'Famille', jusqua: '2026-10-20', instant: MARDI_15H });
    adresse = `http://127.0.0.1:${(s.serveur.address() as AddressInfo).port}`;
  });
  after(async () => {
    await fermerLesNavigateurs();
    await s?.fin();
    await base?.fin();
  });

  test('sans session : l’accueil, servi par le vrai serveur', async () => {
    const o = await ouvrirPage({ api: { serveur: adresse } });
    try {
      await attendreEcran(o.page, 'accueil');
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('un joueur inventé, connecté par son code d’essai : le jeu et ses onglets', async () => {
    const r = await s.demande('POST', '/dev/connexion', { corps: { code: codeEssai(GRAINE, 1) } });
    assert.equal(r.statut, 200);
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: r.json.donnees.jeton }, api: { serveur: adresse } });
    try {
      await attendreEcran(o.page, 'aujourdhui');
      assert.deepEqual(o.demandes.slice(0, 2), ['GET /api/etat', 'GET /api/aujourdhui']);
      assert.equal(await o.page.locator('[aria-current="page"]').innerText(), 'Aujourd’hui');
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
      // Le journal du serveur ne porte ni le jeton, ni le pseudo.
      const journal = s.journal.join('');
      assert.ok(!journal.includes(r.json.donnees.jeton));
      assert.ok(!journal.includes('Marie'));
    } finally {
      await o.fermer();
    }
  });
});

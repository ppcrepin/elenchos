// `POST /api/compteur` (travail 2-10 ; src/serveur/routes/web.ts ; CONTRAT.md, 2.15), sur une base d'essai, par le vrai
// serveur HTTP :
// - la page d'invitation (son origine, l'adresse publique) et l'application (sans session, sur un iPad) comptent une
//   visite au compteur du jour de jeu de sa sorte, un total sans personne ; la réponse est `{ note: true }`, rien d'autre ;
// - une sorte hors liste, un champ en trop, une autre origine : refusés, rien n'est compté ;
// - avec une session, la base écarte celui qui a refusé qu'on compte ses gestes (D-066, point 3) ;
// - 17:59:59 contre 18:00:00 : le jour de jeu change à 18h ;
// - la ligne rouge : la réponse ne dépend ni du joueur, ni de son cercle, ni de l'heure (hors de l'horloge de
//   l'enveloppe) ; la route ne lit aucune réponse, donc rien avant 18h ne peut en sortir.

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { SORTES_COMPTEUR } from '../../src/contrat.ts';
import { enTransaction } from '../../src/base/connexion.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { baseDeTest, commeJoueur, peupler, type BaseDeTest, type Monde } from './aides.ts';
import { ADRESSE_PUBLIQUE, serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

describe('POST /api/compteur (2-10)', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  let monde: Monde;
  const MIDI = instantParis('2027-02-10', 12, 0);
  const compteur = async (sorte: string, jour: string) => Number((await base.admin.query<{ n: number }>(
    'SELECT nombre AS n FROM compteur WHERE sorte = $1 AND jour = $2', [sorte, jour])).rows[0]?.n ?? 0);
  const session = (joueur: string) => enTransaction(base.module('comptes'), {}, (c) =>
    ouvrirSession(c, s.config.secretSession as Buffer, joueur, new Date(MIDI.getTime() + 30 * 86_400_000)));

  before(async () => {
    base = await baseDeTest('roles');
    monde = await peupler(base);
    s = await serveurDeTest(base, MIDI);
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  test('sans session, depuis la page d’invitation ou l’application : une visite comptée au jour de jeu ; la réponse, `{ note: true }`', async () => {
    for (const sorte of SORTES_COMPTEUR) {
      const avant = await compteur(sorte, '2027-02-10');
      const page = await s.demande('POST', '/api/compteur', { origine: ADRESSE_PUBLIQUE, corps: { sorte } });
      assert.equal(page.statut, 200, page.texte);
      assert.deepEqual(page.json.donnees, { note: true });
      assert.equal(page.entetes['set-cookie'], undefined);
      const app = await s.demande('POST', '/api/compteur', { corps: { sorte } });
      assert.equal(app.statut, 200);
      assert.equal(await compteur(sorte, '2027-02-10'), avant + 2, sorte);
    }
  });

  test('une sorte hors liste, un champ en trop, rien, une autre origine, aucune origine, « ? » : refusés, rien n’est compté', async () => {
    const avant = (await base.admin.query('SELECT sum(nombre)::int AS n FROM compteur')).rows[0]?.n;
    for (const corps of [{ sorte: 'iphone' }, { sorte: 'ipad', pseudo: 'x' }, {}, { sorte: 3 }, { sorte: ['ipad'] }]) {
      assert.deepEqual([(await s.demande('POST', '/api/compteur', { corps })).json.erreur], ['requete_invalide'], JSON.stringify(corps));
    }
    assert.equal((await s.demande('POST', '/api/compteur', { brut: 'sorte=ipad', type: 'application/x-www-form-urlencoded' })).json.erreur, 'requete_invalide');
    assert.equal((await s.demande('POST', '/api/compteur', { origine: 'https://ailleurs.exemple.invalid', corps: { sorte: 'ipad' } })).json.erreur, 'origine_refusee');
    assert.equal((await s.demande('POST', '/api/compteur', { origine: null, corps: { sorte: 'ipad' } })).json.erreur, 'origine_refusee');
    assert.equal((await s.demande('POST', '/api/compteur?sorte=ipad', { corps: { sorte: 'ipad' } })).json.erreur, 'requete_invalide');
    assert.equal((await s.demande('GET', '/api/compteur')).json.erreur, 'introuvable');
    assert.equal((await base.admin.query('SELECT sum(nombre)::int AS n FROM compteur')).rows[0]?.n, avant);
  });

  test('avec une session : compté pour un joueur, jamais pour qui a refusé qu’on compte ses gestes', async () => {
    const marie = monde.marie;
    const paul = monde.paul;
    await commeJoueur(base, paul.id, (c) => c.query('INSERT INTO mesures_refusees (joueur_id) VALUES ($1) ON CONFLICT DO NOTHING', [paul.id]));
    const avant = await compteur('ipad', '2027-02-10');
    assert.equal((await s.demande('POST', '/api/compteur', { jeton: await session(paul.id), corps: { sorte: 'ipad' } })).statut, 200);
    assert.equal(await compteur('ipad', '2027-02-10'), avant);
    assert.equal((await s.demande('POST', '/api/compteur', { jeton: await session(marie.id), corps: { sorte: 'ipad' } })).statut, 200);
    assert.equal(await compteur('ipad', '2027-02-10'), avant + 1);
  });

  test('17:59:59 contre 18:00:00 : la visite de 18h compte pour le jour de jeu suivant', async () => {
    s.horloge.regler(new Date(instantParis('2027-02-10', 18, 0).getTime() - 1000));
    const [a, b] = [await compteur('android', '2027-02-10'), await compteur('android', '2027-02-11')];
    await s.demande('POST', '/api/compteur', { corps: { sorte: 'android' } });
    assert.deepEqual([await compteur('android', '2027-02-10'), await compteur('android', '2027-02-11')], [a + 1, b]);
    s.horloge.regler(instantParis('2027-02-10', 18, 0));
    await s.demande('POST', '/api/compteur', { corps: { sorte: 'android' } });
    assert.deepEqual([await compteur('android', '2027-02-10'), await compteur('android', '2027-02-11')], [a + 1, b + 1]);
    s.horloge.regler(MIDI);
  });

  test('la ligne rouge : la même réponse pour tous, de tout cercle, à toute heure ; aucune donnée d’un joueur', async () => {
    const reponses = new Set<string>();
    for (const [joueur, heure] of [[monde.marie.id, 9], [monde.lea.id, 17], [monde.hugo.id, 19], [null, 12]] as const) {
      s.horloge.regler(instantParis('2027-02-10', heure, 0));
      const r = await s.demande('POST', '/api/compteur', { ...(joueur ? { jeton: await session(joueur) } : {}), corps: { sorte: 'ordinateur' } });
      reponses.add(JSON.stringify(r.json.donnees));
      for (const j of Object.values(monde)) {
        if (j && typeof j === 'object' && 'pseudo' in j) assert.ok(!r.texte.includes(String(j.pseudo)));
      }
    }
    assert.deepEqual([...reponses], ['{"note":true}']);
    s.horloge.regler(MIDI);
  });
});

// Les routes du développement local (src/serveur/dev.ts ; CONTRAT.md, partie 5 ; étape 2, travail 2-0), sur une base
// d'essai, et l'outil des joueurs inventés qui leur donne des joueurs (outils/joueurs-inventes.ts) :
// - en local : la connexion d'essai par code rend une session d'un joueur inventé ; un code hors de la liste, ou sans
//   joueur, est faux ; l'horloge saute au prochain 18h, dix secondes avant, ou au dimanche 18h ;
// - les trois verrous : leurs réglages font refuser le démarrage dans un environnement protégé ; elles n'y sont pas
//   montées, et répondent `introuvable` chez Scalingo comme sur GitHub ; ce test le vérifie.

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { codeEssai, inventerJoueurs } from '../../outils/joueurs-inventes.ts';
import { lireConfig } from '../../src/serveur/config.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { creerRoutes } from '../../src/serveur/routes.ts';
import { baseDeTest, CLE_REPONSES_TEST, contenuPublic, type BaseDeTest } from './aides.ts';
import { envDeTest, serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

const MARDI_15H = new Date('2026-10-20T13:00:00Z');
const GRAINE = 'graine-de-dev-test-0001';
const CODES = [0, 1, 2, 3].map((i) => codeEssai(GRAINE, i));

describe('les routes /dev/ et les joueurs inventés', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;

  before(async () => {
    base = await baseDeTest('roles');
    await contenuPublic(base);
    // Le dernier code n'a pas de joueur : il est dans la liste du serveur, mais l'outil n'en crée que trois.
    s = await serveurDeTest(base, MARDI_15H, { CODES_ESSAI_LOCAUX: CODES.join(';') });
    await inventerJoueurs({ jeu: base.module('jeu'), comptes: base.module('comptes') },
      { reponses: CLE_REPONSES_TEST, identites: s.config.cleIdentites as Buffer },
      { graine: GRAINE, joueurs: 3, cercle: 'Famille', jusqua: '2026-10-20', instant: MARDI_15H });
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  test('en local, la connexion d’essai rend la session d’un joueur inventé, qui est au jeu', async () => {
    const r = await s.demande('POST', '/dev/connexion', { corps: { code: CODES[1] } });
    assert.equal(r.statut, 200);
    assert.deepEqual(Object.keys(r.json.donnees), ['jeton']);
    assert.match(r.json.donnees.jeton, /^[A-Za-z0-9_-]{43}$/);
    const etat = await s.demande('GET', '/api/etat', { jeton: r.json.donnees.jeton });
    assert.equal(etat.json.donnees.session, 'compte');
    assert.deepEqual(etat.json.donnees.parcours, { etape: 'jeu' });
    assert.equal(etat.json.donnees.accordAJour, true);
    // Le code se tape aussi en majuscules, avec des tirets (normaliserCode).
    const majuscules = await s.demande('POST', '/dev/connexion', { corps: { code: CODES[0]?.toUpperCase().replace(/(.{5})/, '$1-') } });
    assert.equal(majuscules.statut, 200);
  });

  test('un code hors de la liste, ou sans joueur, est faux ; un corps mal formé est refusé', async () => {
    for (const code of [codeEssai('autre-graine-de-test', 0), CODES[3] as string]) {
      const r = await s.demande('POST', '/dev/connexion', { corps: { code } });
      assert.equal(r.statut, 422);
      assert.equal(r.json.erreur, 'code_faux');
    }
    for (const corps of [{}, { code: 12 }, { code: 'x', autre: 1 }, { code: '' }]) {
      assert.equal((await s.demande('POST', '/dev/connexion', { corps })).json.erreur, 'requete_invalide');
    }
  });

  test('l’horloge saute au prochain 18h, à dix secondes avant, au dimanche 18h, et le serveur la suit', async () => {
    const saut = async (aller: string) => (await s.demande('POST', '/dev/horloge', { corps: { aller } })).json;
    const a = await saut('dix_secondes_avant');
    assert.equal(a.donnees.instant, '2026-10-20T15:59:50.000Z'); // mardi 17:59:50 à Paris (UTC+2)
    assert.equal(a.horloge.instant, MARDI_15H.toISOString()); // l'enveloppe porte l'heure d'avant le saut
    assert.equal(s.horloge.maintenant().toISOString(), '2026-10-20T15:59:50.000Z');
    const etat = await s.demande('GET', '/api/etat');
    assert.equal(etat.json.horloge.instant, '2026-10-20T15:59:50.000Z');
    assert.equal(etat.json.horloge.bascule, '2026-10-20T16:00:00.000Z');
    assert.equal((await saut('bascule')).donnees.instant, '2026-10-20T16:00:00.000Z');
    // Le dimanche 25 octobre, l'heure d'hiver revient : 18h à Paris vaut 17h UTC.
    assert.equal((await saut('dimanche_bascule')).donnees.instant, '2026-10-25T17:00:00.000Z');
    assert.equal((await s.demande('POST', '/dev/horloge', { corps: { aller: 'demain' } })).json.erreur, 'requete_invalide');
    s.horloge.regler(MARDI_15H);
  });

  test('premier verrou : leurs réglages font refuser le démarrage chez Scalingo et sur GitHub', () => {
    for (const marqueur of [{ CI: 'true' }, { GITHUB_ACTIONS: 'true' }, { CONTAINER: 'web-1' }, { SOURCE_VERSION: 'abc' }]) {
      for (const reglage of ['CODES_ESSAI_LOCAUX', 'HORLOGE_VITESSE', 'HORLOGE_DEPART']) {
        const c = lireConfig(envDeTest({ ...marqueur, [reglage]: reglage === 'HORLOGE_DEPART' ? '2026-10-20T10:00:00Z' : '168' }));
        assert.ok(c.refuses.includes(reglage), `${Object.keys(marqueur)[0]} ${reglage}`);
      }
    }
  });

  test('deuxième et troisième verrous : en ligne, les routes /dev/ ne sont pas montées et répondent introuvable', async () => {
    const pools = { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') };
    for (const marqueur of [{ CI: 'true' }, { CONTAINER: 'web-1' }]) {
      const config = lireConfig(envDeTest(marqueur));
      assert.equal(config.protege, true);
      const { table } = creerRoutes({ pools, config, verificateur: null, journal: creerJournal(() => {}), gardeDesBadges: null, estCoupe: () => false });
      assert.deepEqual(Object.keys(table).filter((r) => r.includes('/dev/')), []);
      const enLigne = await serveurDeTest(base, MARDI_15H, marqueur);
      try {
        for (const [chemin, corps] of [['/dev/connexion', { code: CODES[0] }], ['/dev/horloge', { aller: 'bascule' }], ['/dev/inventee', {}]] as const) {
          const r = await enLigne.demande('POST', chemin, { corps, entetes: { 'x-forwarded-proto': 'https' } });
          assert.equal(r.statut, 404, `${Object.keys(marqueur)[0]} ${chemin}`);
          assert.equal(r.json.erreur, 'introuvable');
        }
        assert.equal(enLigne.horloge.maintenant().toISOString(), MARDI_15H.toISOString());
      } finally {
        await enLigne.fin();
      }
    }
  });

  test('l’outil a créé trois comptes dans un cercle, leurs réponses d’entrée et du jour, et rien d’autre de personnel', async () => {
    const joueurs = await base.admin.query<{ etat: string; pseudo: string }>('SELECT etat, pseudo FROM joueur ORDER BY pseudo');
    assert.deepEqual(joueurs.rows.map((j) => [j.etat, j.pseudo]), [['compte', 'Hugo'], ['compte', 'Marie'], ['compte', 'Thomas']]);
    const membres = await base.admin.query<{ n: number; ronds: string[] }>('SELECT count(*)::int AS n, array_agg(rond ORDER BY rond) AS ronds FROM membre');
    assert.deepEqual(membres.rows[0], { n: 3, ronds: ['H', 'M', 'T'] });
    const entree = await base.admin.query<{ n: number }>("SELECT count(*)::int AS n FROM reponse WHERE moment = 'entree'");
    assert.equal(entree.rows[0]?.n, 9);
    // Le calendrier d'essai a deux textes jusqu'au mardi : environ 85 % de réponses, jamais plus de deux par joueur.
    const jour = await base.admin.query<{ n: number }>("SELECT count(*)::int AS n FROM reponse WHERE moment = 'jour'");
    assert.ok((jour.rows[0]?.n ?? 0) <= 6);
    const identites = await base.admin.query<{ voie: string }>('SELECT voie FROM identite');
    assert.deepEqual(identites.rows.map((l) => l.voie), ['email', 'email', 'email']);
  });
});

// Le limiteur et l'entrée sans invitation (corrections de la revue de code du 21 décembre 2026 : A1, A4, I1, I2, I4 ;
// docs/etape-6/rapports/sortie-revue-code.md). Les preuves de la revue (scratchpad « revue-tests »), retournées :
// - A4 : un client qui envoie 300 demandes sans session ne bloque que lui ; les refus ne prolongent rien ; ce qu'un
//   client écrit lui-même dans `X-Forwarded-For` ne change pas son compteur ; la limite haute commune tient ; la
//   mémoire reste bornée (I1), et un client bloqué ne se libère pas en faisant défiler d'autres adresses ;
// - I2 : des jetons de session inventés ne coûtent qu'un nombre borné de lectures de la base, par client ;
// - A1 : sans aucun lien, « Créer mon cercle » (`POST /api/creer`) mène au bout du parcours du créateur (la carte, les
//   trois textes, le bilan, le compte, le nom du cercle, « Inviter ») ; un créateur d'un autre cercle n'en reçoit rien ;
//   la cadence de `POST /api/creer` et l'accord sans session d'un même lien (I4) sont bornés ;
// - F2 (seconde revue, sortie-revue-code-2.md) : l'accord sans session, qui crée un joueur provisoire, compte dans les
//   mêmes seaux que `POST /api/creer`, par client et en tout ; un accord que la route refuse est rendu à tous.
// Les premiers tests montent le serveur seul, sans base (une table de routes jouée par le test) ; les derniers, sur une
// base d'essai, avec les vraies routes.

import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, before, describe, test } from 'node:test';
import type pg from 'pg';
import { lotInvente } from '../../outils/lot-invente.ts';
import { composerLaCarte, enregistrerLaCarte } from '../../src/serveur/accord.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { horlogeReglable, instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { adresseDuClient, adresseNormale, creerCompteur, passer, PAS_DE_L_OUBLI_MS } from '../../src/serveur/limiteur.ts';
import { empreinteDuLien } from '../../src/serveur/routes/entree.ts';
import type { TableDesRoutes } from '../../src/serveur/routeur.ts';
import { creerServeur, LIMITES, ORIGINE_APPLICATION } from '../../src/serveur/serveur.ts';
import { importerLot } from '../../src/serveur/textes.ts';
import { contenuJuste, jetonApple } from './aides-apple.ts';
import { baseDeTest, CLE_REPONSES_TEST, toutLeContenu, type BaseDeTest } from './aides.ts';
import { TABLES_DU_JEU } from './aides-lectures.ts';
import { ADRESSE_PUBLIQUE, CLE_APPLE, serveurDeTest, verificateurEtDefi, type ServeurDeTest } from './aides-serveur.ts';

const DEPART = instantParis('2027-02-10', 10, 0);
const QUART = 15 * 60_000;

// --- Le serveur seul ----------------------------------------------------------------------------------------------

/** Un serveur sans base : `GET /api/etat`, `POST /api/creer` et `POST /api/accord` répondent tout de suite ; la
 *  session se cherche dans un faux pool, qui compte ses lectures et ne connaît aucun jeton. */
async function serveurSeul(o: { derriereLeRouteur: boolean; limites?: Partial<typeof LIMITES> }) {
  const avant = { ...LIMITES };
  Object.assign(LIMITES, o.limites ?? {});
  const horloge = horlogeReglable(DEPART);
  const lectures = { n: 0 };
  /** Vrai : l'accord est refusé par la route (une carte qui a changé), comme le ferait la vraie. */
  const accord = { refuser: false };
  const comptes = { query: async () => { lectures.n += 1; return { rows: [] }; } } as unknown as pg.Pool;
  const table = {
    'GET /api/etat': { lire: () => null, traiter: async () => ({ donnees: { ok: true } }) },
    'POST /api/creer': { lire: () => null, traiter: async () => ({ donnees: { jeton: 'x' } }) },
    'POST /api/accord': {
      lire: (c: Record<string, unknown> | null) => (c && typeof c.jeton === 'string' ? { jeton: c.jeton } : undefined),
      traiter: async () => (accord.refuser ? { erreur: 'accord_perime' } : { donnees: { jeton: null } }),
    },
  } as unknown as TableDesRoutes;
  const lignes: string[] = [];
  const serveur = creerServeur({
    config: { enLigne: false, protege: false, adressePublique: ADRESSE_PUBLIQUE, secretSession: randomBytes(32), fabricationMinimale: 0, association: null },
    pools: { comptes }, horloge, vitesse: 1, journal: creerJournal((t) => lignes.push(t)), table, recu: async () => {},
    derriereLeRouteur: o.derriereLeRouteur,
  });
  Object.assign(LIMITES, avant);
  await new Promise<void>((r) => serveur.listen(0, '127.0.0.1', r));
  const port = (serveur.address() as AddressInfo).port;
  /** Une demande ; `xff` : l'en-tête X-Forwarded-For tel que le routeur le transmettrait. Rend le statut. */
  const demande = (methode: string, chemin: string, x: { xff?: string; jeton?: string; corps?: unknown } = {}) =>
    new Promise<number>((resoudre, rejeter) => {
      const entetes: Record<string, string> = { origin: ORIGINE_APPLICATION };
      if (x.xff !== undefined) entetes['x-forwarded-for'] = x.xff;
      if (x.jeton !== undefined) entetes.authorization = `Bearer ${x.jeton}`;
      if (x.corps !== undefined) entetes['content-type'] = 'application/json';
      const req = http.request({ host: '127.0.0.1', port, method: methode, path: chemin, headers: entetes }, (res) => {
        res.resume();
        res.on('end', () => resoudre(res.statusCode ?? 0));
      });
      req.on('error', rejeter);
      if (x.corps !== undefined) req.write(JSON.stringify(x.corps));
      req.end();
    });
  /** n demandes ; rend le nombre de refus (429). */
  const rafale = async (n: number, x: Parameters<typeof demande>[2] = {}, chemin = '/api/etat', methode = 'GET') => {
    let refus = 0;
    for (let i = 0; i < n; i += 1) if ((await demande(methode, chemin, x)) === 429) refus += 1;
    return refus;
  };
  return {
    horloge, lectures, accord, demande, rafale, journal: lignes,
    fin: () => new Promise<void>((r) => { serveur.close(() => r()); serveur.closeAllConnections(); }),
  };
}

describe('le limiteur, par client (A4, I1, I2)', () => {
  test('300 demandes sans session d’un client ne bloquent que lui ; un autre client entre ; les refus ne prolongent rien', async () => {
    const s = await serveurSeul({ derriereLeRouteur: true });
    try {
      const A = { xff: '203.0.113.7' };
      assert.equal(await s.rafale(LIMITES.sansSession, A), 0);
      assert.equal(await s.demande('GET', '/api/etat', A), 429);
      assert.equal(await s.demande('POST', '/api/creer', { xff: '198.51.100.20' }), 200, 'un nouveau venu, ailleurs, entre');
      // Il insiste : 1 000 demandes de plus, toutes refusées, aucune comptée.
      assert.equal(await s.rafale(1000, A), 1000);
      // Une minute plus tard, son seau a repris une minute de débit (20 demandes), pas davantage.
      s.horloge.avancer(60_000);
      assert.equal(await s.rafale(25, A), 5);
      // Un quart d'heure après sa dernière demande comptée, il retrouve toute sa limite : les refus n'ont rien prolongé.
      s.horloge.avancer(QUART);
      assert.equal(await s.rafale(LIMITES.sansSession, A), 0);
      assert.ok(!s.journal.join('').includes('203.0.113'), 'aucune adresse au journal');
    } finally {
      await s.fin();
    }
  });

  test('ce que le client écrit lui-même dans X-Forwarded-For ne compte pas : seule l’adresse ajoutée par le routeur', async () => {
    const s = await serveurSeul({ derriereLeRouteur: true });
    try {
      // Le routeur ajoute l'adresse de la connexion au bout de la liste ; un saut interne de Scalingo peut suivre.
      for (let i = 0; i < LIMITES.sansSession; i += 1) {
        const faux = `198.51.100.${i % 250}, 10.0.0.${i % 250}`;
        assert.equal(await s.demande('GET', '/api/etat', { xff: i % 2 ? `${faux}, 203.0.113.9` : `${faux}, 203.0.113.9, 10.1.2.3` }), 200);
      }
      assert.equal(await s.demande('GET', '/api/etat', { xff: '192.0.2.1, 203.0.113.9' }), 429, 'toujours le même client');
      assert.equal(await s.demande('GET', '/api/etat', { xff: '203.0.113.10' }), 200);
      // Une IPv6 compte pour son préfixe /64 : changer la fin de l'adresse ne donne pas un autre seau.
      assert.equal(await s.rafale(LIMITES.sansSession, { xff: '2001:db8:1:2::1' }), 0);
      assert.equal(await s.demande('GET', '/api/etat', { xff: '2001:db8:1:2:ffff:abcd:1:9' }), 429);
      assert.equal(await s.demande('GET', '/api/etat', { xff: '2001:db8:1:3::1' }), 200);
    } finally {
      await s.fin();
    }
    // Hors du routeur (en local), l'en-tête est ignoré : c'est l'adresse de la connexion qui compte.
    const l = await serveurSeul({ derriereLeRouteur: false });
    try {
      for (let i = 0; i < LIMITES.sansSession; i += 1) await l.demande('GET', '/api/etat', { xff: `203.0.113.${i % 250}` });
      assert.equal(await l.demande('GET', '/api/etat', { xff: '198.51.100.1' }), 429);
    } finally {
      await l.fin();
    }
  });

  test('la limite haute commune tient contre des milliers d’adresses à la fois', async () => {
    const s = await serveurSeul({ derriereLeRouteur: true, limites: { sansSessionEnTout: 40 } });
    try {
      let refus = 0;
      for (let i = 0; i < 50; i += 1) if ((await s.demande('GET', '/api/etat', { xff: `198.51.${100 + i}.1` })) === 429) refus += 1;
      assert.equal(refus, 10);
      s.horloge.avancer(QUART);
      assert.equal(await s.demande('GET', '/api/etat', { xff: '198.51.200.1' }), 200);
    } finally {
      await s.fin();
    }
  });

  test('des jetons de session inventés : une lecture de la base chacun, pas plus de 30 par client et par quart d’heure (I2)', async () => {
    const s = await serveurSeul({ derriereLeRouteur: true });
    try {
      const A = '203.0.113.7';
      for (let i = 0; i < 100; i += 1) await s.demande('GET', '/api/etat', { xff: A, jeton: b64url(randomBytes(32)) });
      assert.equal(s.lectures.n, LIMITES.jetonsInconnus);
      assert.equal(await s.demande('GET', '/api/etat', { xff: A }), 200, 'sans jeton, il reste un client ordinaire');
      assert.equal(await s.demande('GET', '/api/etat', { xff: '198.51.100.3', jeton: b64url(randomBytes(32)) }), 200);
      assert.equal(s.lectures.n, LIMITES.jetonsInconnus + 1, 'la session d’un autre client est cherchée');
      // Un jeton mal formé ne coûte rien à la base.
      await s.rafale(50, { xff: '198.51.100.4', jeton: 'court' });
      assert.equal(s.lectures.n, LIMITES.jetonsInconnus + 1);
    } finally {
      await s.fin();
    }
  });

  test('« Créer mon cercle » et l’accord d’un même lien ont leur cadence ; un refus de l’un ne bloque pas le reste', async () => {
    const s = await serveurSeul({ derriereLeRouteur: true });
    try {
      const A = { xff: '203.0.113.7' };
      assert.equal(await s.rafale(LIMITES.creer + 3, A, '/api/creer', 'POST'), 3);
      assert.equal(await s.demande('GET', '/api/etat', A), 200, 'le client garde ses autres demandes');
      assert.equal(await s.demande('POST', '/api/creer', { xff: '198.51.100.8' }), 200, 'un autre client crée son cercle');
      const lien = { jeton: 'L'.repeat(43) };
      // Les accords que la route refuse (rien n'est créé) sont rendus : seuls comptent les joueurs créés.
      s.accord.refuser = true;
      assert.equal(await s.rafale(10, { xff: '198.51.100.9', corps: lien }, '/api/accord', 'POST'), 0);
      s.accord.refuser = false;
      assert.equal(await s.rafale(LIMITES.accordParLien + 2, { xff: '198.51.100.9', corps: lien }, '/api/accord', 'POST'), 2);
      assert.equal(await s.demande('POST', '/api/accord', { xff: '198.51.100.10', corps: lien }), 429, 'par lien, d’où qu’on vienne');
      assert.equal(await s.demande('POST', '/api/accord', { xff: '198.51.100.10', corps: { jeton: 'M'.repeat(43) } }), 200);
      // F2 : un accord sans session crée un joueur, et coûte autant qu'un lien de créateur. A, qui a déjà tiré ses dix
      // liens de ce quart d'heure, n'en crée plus par un accord, même sur un lien neuf.
      assert.equal(await s.demande('POST', '/api/accord', { ...A, corps: { jeton: 'N'.repeat(43) } }), 429);
    } finally {
      await s.fin();
    }
  });

  test('l’accord sans session et « Créer mon cercle » partagent leurs seaux, par client et en tout ; un accord refusé par la route est rendu à tous (F2)', async () => {
    const s = await serveurSeul({ derriereLeRouteur: true, limites: { creerEnTout: 4 } });
    try {
      // Deux liens de créateur et deux accords, de quatre clients : la limite commune est atteinte, pour les deux routes.
      assert.equal(await s.demande('POST', '/api/creer', { xff: '198.51.100.31' }), 200);
      assert.equal(await s.demande('POST', '/api/creer', { xff: '198.51.100.32' }), 200);
      assert.equal(await s.demande('POST', '/api/accord', { xff: '198.51.100.33', corps: { jeton: 'A'.repeat(43) } }), 200);
      assert.equal(await s.demande('POST', '/api/accord', { xff: '198.51.100.34', corps: { jeton: 'B'.repeat(43) } }), 200);
      assert.equal(await s.demande('POST', '/api/creer', { xff: '198.51.100.35' }), 429);
      assert.equal(await s.demande('POST', '/api/accord', { xff: '198.51.100.35', corps: { jeton: 'C'.repeat(43) } }), 429);
      // Un peu plus d'un quart d'heure plus tard (le seau est alors plein, arrondis compris) : vingt accords que la route
      // refuse (rien n'est créé) ne coûtent rien ; puis quatre accords acceptés remplissent de nouveau la limite commune.
      s.horloge.avancer(QUART + 1_000);
      s.accord.refuser = true;
      assert.equal(await s.rafale(20, { xff: '198.51.100.36', corps: { jeton: 'D'.repeat(43) } }, '/api/accord', 'POST'), 0);
      s.accord.refuser = false;
      for (const x of ['E', 'F', 'G', 'H']) {
        assert.equal(await s.demande('POST', '/api/accord', { xff: '198.51.100.37', corps: { jeton: x.repeat(43) } }), 200, x);
      }
      assert.equal(await s.demande('POST', '/api/creer', { xff: '198.51.100.38' }), 429);
    } finally {
      await s.fin();
    }
  });

  test('la mémoire est bornée, et un client bloqué ne se libère pas en faisant défiler d’autres adresses (I1)', () => {
    const horloge = horlogeReglable(DEPART);
    const c = creerCompteur(horloge, 5, { clesMax: 100 });
    for (let i = 0; i < 5; i += 1) assert.equal(passer([[c, 'bloque']]), true);
    assert.equal(passer([[c, 'bloque']]), false);
    for (let i = 0; i < 10_000; i += 1) passer([[c, `autre-${i}`]]);
    assert.ok(c.taille() <= 100, String(c.taille()));
    assert.equal(c.permis('bloque'), false, 'toujours bloqué');
    // Deux compteurs ensemble : un refus de l'un n'est compté dans aucun.
    const d = creerCompteur(horloge, 1);
    const e = creerCompteur(horloge, 10);
    assert.equal(passer([[d, 'k'], [e, 'k']]), true);
    for (let i = 0; i < 20; i += 1) assert.equal(passer([[d, 'k'], [e, 'k']]), false);
    assert.equal(e.permis('k'), true);
    horloge.avancer(QUART);
    for (let i = 0; i < 9; i += 1) assert.equal(passer([[e, 'k']]), true);
  });

  test('l’oubli dans le temps : aucune empreinte en mémoire plus d’un quart d’heure après sa dernière demande comptée', () => {
    const horloge = horlogeReglable(DEPART);
    const c = creerCompteur(horloge, 300);
    assert.equal(passer([[c, 'ancien']]), true);
    horloge.avancer(5 * 60_000);
    assert.equal(passer([[c, 'recent']]), true);
    horloge.avancer(QUART - PAS_DE_L_OUBLI_MS - 5 * 60_000 - 1);
    c.oublier();
    assert.equal(c.taille(), 2, 'avant 14 min 30 s, rien n’est oublié');
    horloge.avancer(1);
    c.oublier();
    assert.equal(c.taille(), 1, 'à 14 min 30 s, le premier est oublié');
    assert.equal(passer([[c, 'recent']]), true, 'une demande comptée remet le client au bout');
    horloge.avancer(10 * 60_000);
    c.oublier();
    assert.equal(c.taille(), 1, 'le client revenu reste');
    horloge.avancer(5 * 60_000);
    c.oublier();
    assert.equal(c.taille(), 0, 'puis il est oublié à son tour');
    // Un client bloqué, oublié au plus tôt 14 min 30 s après sa dernière demande acceptée, avait de nouveau au moins
    // 29 trentièmes de sa limite : l'oublier ne lui rend presque rien.
    const d = creerCompteur(horloge, 30);
    for (let i = 0; i < 30; i += 1) assert.equal(passer([[d, 'bloque']]), true);
    assert.equal(d.permis('bloque'), false);
    horloge.avancer(QUART - PAS_DE_L_OUBLI_MS);
    for (let i = 0; i < 29; i += 1) assert.equal(passer([[d, 'bloque']]), true);
  });

  test('l’adresse d’un client : la forme, les sauts internes, les valeurs fausses', () => {
    const req = (xff: string | undefined, socket: string) =>
      ({ headers: xff === undefined ? {} : { 'x-forwarded-for': xff }, socket: { remoteAddress: socket } }) as unknown as http.IncomingMessage;
    assert.equal(adresseDuClient(req('1.2.3.4, 203.0.113.5', '10.0.0.1'), true), '203.0.113.5');
    assert.equal(adresseDuClient(req('203.0.113.5, 10.0.0.2, 172.16.4.4', '10.0.0.1'), true), '203.0.113.5');
    assert.equal(adresseDuClient(req('pas une adresse', '10.0.0.1'), true), '10.0.0.1');
    assert.equal(adresseDuClient(req(undefined, '::ffff:203.0.113.5'), true), '203.0.113.5');
    assert.equal(adresseDuClient(req('203.0.113.5', '127.0.0.1'), false), '127.0.0.1');
    assert.equal(adresseDuClient(req('[2001:db8:a:b:1:2:3:4]:443', '10.0.0.1'), true), '2001:db8:a:b::/64');
    assert.equal(adresseDuClient(req('2001:db8::1', '10.0.0.1'), true), '2001:db8:0:0::/64');
    assert.equal(adresseNormale('203.0.113.5:8080'), '203.0.113.5');
    assert.equal(adresseNormale('fe80::1%eth0'), 'fe80::1');
    assert.equal(adresseNormale('1.2.3'), null);
  });
});

// --- L'entrée sans invitation, sur une base -------------------------------------------------------------------------

const P = '2027-02-08';
const RESPONSABLE = 'Prénom Testeur-Q9';

describe('« Créer mon cercle », sans aucun lien (A1, I4)', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;

  before(async () => {
    base = await baseDeTest('roles');
    const lot = lotInvente({ premierJour: P });
    const r = await importerLot(base.module('proprietaire'), {
      octets: Buffer.from(JSON.stringify(lot)), confirmations: new Set(), premierJour: P, maintenant: DEPART, enLigne: false,
    });
    assert.equal(r.issue, 'importe');
    await enregistrerLaCarte(base.module('proprietaire'), composerLaCarte(RESPONSABLE));
    s = await serveurDeTest(base, DEPART, { CLE_REPONSES: b64url(CLE_REPONSES_TEST), RESPONSABLE });
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  /** Tout ce qu'un créateur a reçu du serveur, pour le traceur du cloisonnement. */
  const recu = new Map<string, string[]>();
  const appel = async (qui: string, jeton: string | null, methode: 'GET' | 'POST', chemin: string, corps?: unknown) => {
    const r = await s.demande(methode, chemin, { ...(jeton ? { jeton } : {}), ...(corps === undefined ? {} : { corps }) });
    recu.set(qui, [...(recu.get(qui) ?? []), r.texte]);
    return r;
  };

  /** Le parcours du créateur, de l'accueil à « Inviter » : rend son cercle et sa session. */
  async function createur(qui: string, pseudo: string, nomDuCercle: string, sub: string) {
    const c = await appel(qui, null, 'POST', '/api/creer');
    assert.equal(c.statut, 200, c.texte);
    assert.deepEqual(Object.keys(c.json.donnees), ['jeton'], 'le jeton, et rien d’autre');
    const lien = c.json.donnees.jeton as string;
    assert.match(lien, /^[A-Za-z0-9_-]{43}$/);
    const o = (await appel(qui, null, 'POST', '/api/lien', { jeton: lien })).json.donnees;
    assert.deepEqual([o.etat, o.mode, o.invitant, o.dejaInscrit, o.premierTexte.id], ['ouvert', 'createur', null, false, 'T01']);
    const carte = (await appel(qui, null, 'GET', '/api/accord')).json.donnees;
    const a = await appel(qui, null, 'POST', '/api/accord', { version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: lien });
    assert.equal(a.statut, 200, a.texte);
    const provisoire = a.json.donnees.jeton as string;
    assert.equal((await appel(qui, provisoire, 'POST', '/api/creer')).json.erreur, 'etape_incorrecte', 'un défi à la fois');
    for (const t of ['T01', 'T02', 'T03']) {
      const r = await appel(qui, provisoire, 'POST', '/api/entree/repondre', { texte: t, reponse: { position: 4, raison: 1 }, pari: null, jeton: null });
      assert.equal(r.statut, 200, r.texte);
      assert.deepEqual([r.json.donnees.pari, r.json.donnees.reponseInvitant], [null, null], 'révélation immédiate, sans pari');
    }
    assert.equal((await appel(qui, provisoire, 'GET', '/api/entree/bilan')).json.donnees.mode, 'createur');
    assert.equal((await appel(qui, provisoire, 'POST', '/api/compte/pseudo', { pseudo })).statut, 200);
    const { verificateur, defi } = verificateurEtDefi();
    const debut = await appel(qui, provisoire, 'POST', '/api/connexion/debut', { voie: 'apple', but: 'creation', defi });
    assert.equal(debut.statut, 200, debut.texte);
    const fin = await appel(qui, provisoire, 'POST', '/api/connexion/apple', {
      jetonIdentite: jetonApple(CLE_APPLE, contenuJuste(s.horloge.maintenant(), debut.json.donnees.nonce, sub)), verificateur });
    assert.equal(fin.json.donnees.etat, 'connecte', fin.texte);
    const compte = fin.json.donnees.jeton as string;
    assert.deepEqual((await appel(qui, compte, 'GET', '/api/etat')).json.donnees.parcours, { etape: 'nommer_cercle', premierCercle: true });
    assert.equal((await appel(qui, compte, 'POST', '/api/creer')).json.erreur, 'etape_incorrecte', 'un compte crée son cercle depuis Le Cercle');
    const cercle = (await appel(qui, compte, 'POST', '/api/cercle', { nom: nomDuCercle })).json.donnees.cercle;
    assert.equal(cercle.nom, nomDuCercle);
    assert.equal((await appel(qui, compte, 'POST', '/api/inviter/voir', { cercle: cercle.id })).statut, 200);
    const inv = await appel(qui, compte, 'POST', '/api/inviter', { cercle: cercle.id, accordVersion: '1' });
    assert.equal(inv.statut, 200, inv.texte);
    assert.match(inv.json.donnees.lien, /#lien=[A-Za-z0-9_-]{43}$/);
    // Tous les créateurs de ce test viennent de la même adresse, et chacun y dépense quatre demandes du seau des
    // créations (deux `POST /api/creer` refusés par la route, le sien, et son accord sans session : F2). Le suivant
    // arrive un quart d'heure plus tard, comme deux personnes distinctes.
    s.horloge.avancer(QUART);
    return { lien, compte, cercle: cercle as { id: string; nom: string } };
  }

  test('de l’accueil à « Inviter » : la carte, les trois textes, le bilan, le compte, le cercle ; seul le hachage du lien en base', async () => {
    const t = await createur('camille', 'Camille-Q9', 'Les Lilas-Q9', '001111.camille7q2.0001');
    const h = empreinteDuLien(s.config.secretSession as Buffer, t.lien);
    const l = (await base.admin.query<{ sorte: string; fin: Date; cercle: string | null; lie: boolean }>(
      'SELECT sorte, expire_le AS fin, cercle_id AS cercle, lie_le IS NOT NULL AS lie FROM invitation WHERE empreinte_jeton = $1', [h])).rows;
    assert.deepEqual(l.map((x) => ({ ...x })), [{ sorte: 'createur', fin: new Date(DEPART.getTime() + 7 * 86_400_000), cercle: null, lie: true }]);
    assert.ok(!(await toutLeContenu(base, TABLES_DU_JEU)).includes(t.lien), 'le jeton n’est nulle part en base');
    // Les trois cercles par joueur tiennent toujours.
    for (const nom of ['Deux-Q9', 'Trois-Q9']) assert.equal((await appel('camille', t.compte, 'POST', '/api/cercle', { nom })).statut, 200);
    assert.equal((await appel('camille', t.compte, 'POST', '/api/cercle', { nom: 'Quatre-Q9' })).json.erreur, 'trois_cercles');
  });

  test('un créateur d’un autre cercle ne reçoit rien du premier', async () => {
    const a = await createur('anna', 'Anna-Q9', 'Famille-Q9', '001111.anna7q2.0002');
    const b = await createur('bruno', 'Bruno-Q9', 'Amis-Q9', '001111.bruno7q2.0003');
    assert.equal((await appel('bruno', b.compte, 'POST', '/api/cercle/voir', { cercle: a.cercle.id })).json.erreur, 'introuvable');
    assert.equal((await appel('bruno', b.compte, 'POST', '/api/inviter/voir', { cercle: a.cercle.id })).json.erreur, 'introuvable');
    assert.equal((await appel('bruno', b.compte, 'POST', '/api/inviter', { cercle: a.cercle.id, accordVersion: '1' })).json.erreur, 'introuvable');
    // Le lien d'Anna, déjà lié à elle, ne mène Bruno à rien.
    assert.equal((await appel('bruno', null, 'POST', '/api/lien', { jeton: a.lien })).json.donnees.etat, 'deja_servi');
    const tout = (recu.get('bruno') ?? []).join('\n');
    for (const x of ['Anna-Q9', 'Famille-Q9', a.cercle.id]) assert.ok(!tout.includes(x), `${x} reçu par Bruno`);
  });

  test('la cadence : dix liens de créateur et joueurs provisoires ensemble, par client et par quart d’heure ; trois accords sans session par lien (I4, F2)', async () => {
    const t = await serveurDeTest(base, DEPART, { CLE_REPONSES: b64url(CLE_REPONSES_TEST), RESPONSABLE });
    try {
      const provisoires = async () => Number((await base.admin.query<{ n: string }>("SELECT count(*) AS n FROM joueur WHERE etat = 'provisoire'")).rows[0]?.n);
      const jetons: string[] = [];
      for (let i = 0; i < 5; i += 1) {
        const r = await t.demande('POST', '/api/creer');
        assert.equal(r.statut, 200, r.texte);
        jetons.push(r.json.donnees.jeton);
      }
      const carte = (await t.demande('GET', '/api/accord')).json.donnees;
      const accepter = (jeton: string) => t.demande('POST', '/api/accord', {
        corps: { version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton } });
      const avant = await provisoires();
      // Trois accords au plus par lien : le quatrième est refusé, et n'est compté nulle part.
      for (let i = 0; i < LIMITES.accordParLien; i += 1) assert.equal((await accepter(jetons[0] as string)).statut, 200);
      assert.equal((await accepter(jetons[0] as string)).json.erreur, 'trop_de_demandes');
      assert.equal(await provisoires() - avant, LIMITES.accordParLien, 'pas un joueur provisoire de plus');
      // Cinq liens et trois joueurs : il en reste deux à ce client pour ce quart d'heure.
      const autre = await accepter(jetons[1] as string);
      assert.equal(autre.statut, 200, 'un autre lien, lui, s’accepte');
      assert.equal((await accepter(jetons[2] as string)).statut, 200);
      // F2 : le joueur suivant serait le onzième lien ou joueur neuf du quart d'heure : refusé, comme un onzième lien.
      assert.equal((await accepter(jetons[3] as string)).json.erreur, 'trop_de_demandes');
      assert.equal((await t.demande('POST', '/api/creer')).json.erreur, 'trop_de_demandes');
      assert.equal(await provisoires() - avant, LIMITES.accordParLien + 2, 'pas un joueur provisoire de plus');
      assert.equal((await t.demande('GET', '/api/etat')).statut, 200, 'le reste de l’entrée reste ouvert');
      assert.equal((await t.demande('POST', '/api/creer', { jeton: autre.json.donnees.jeton })).json.erreur, 'trop_de_demandes',
        'une session ne contourne pas la cadence des créations');
      t.horloge.avancer(QUART);
      assert.equal((await accepter(jetons[3] as string)).statut, 200, 'un quart d’heure après, de nouveau');
      assert.equal((await t.demande('POST', '/api/creer')).statut, 200);
    } finally {
      await t.fin();
    }
  });
});

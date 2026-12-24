// De bout en bout, dans Chromium, contre le vrai serveur du jeu sur une base d'essai (étape 2, travail 2-0) : la page
// embarquée, le faux pont de Capacitor, la connexion d'essai par code (POST /dev/connexion, développement local
// seulement) d'un joueur inventé par l'outil des joueurs inventés. C'est le chemin que prendront les parcours de 2-12
// (quatre joueurs inventés, horloge accélérée). Exige BASE_DE_TEST_URL et Chromium ; jamais sauté.

import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, before, describe, test } from 'node:test';
import { codeEssai, inventerJoueurs } from '../../outils/joueurs-inventes.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { baseDeTest, CLE_REPONSES_TEST, contenuPublic, type BaseDeTest } from '../socle/aides.ts';
import { serveurDeTest, type ServeurDeTest } from '../socle/aides-serveur.ts';
import { attendreEcran, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Repondeur } from './harnais.ts';

const MARDI_15H = new Date('2026-10-20T13:00:00Z');
const GRAINE = 'graine-bout-en-bout-01';
// Un second cercle, « Cousins », dont les invités sont entrés aujourd'hui, à l'heure du test, sans réponse du jour : comme
// un invité qui vient d'entrer, ils n'ont rien à deviner, et la journée commence par Répondre.
const GRAINE_DU_JOUR = 'graine-bout-en-bout-02';

describe('la page embarquée contre le vrai serveur', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  let adresse: string;
  let cousins: string;

  before(async () => {
    base = await baseDeTest('roles');
    await contenuPublic(base);
    // La clé des réponses : celle avec laquelle l'outil chiffre les réponses des joueurs inventés. Sans elle, le serveur ne
    // les lit pas, et `GET /api/aujourdhui` échouait (500) : l'onglet restait sur « Bientôt ici » (cinquième tour du lot A).
    s = await serveurDeTest(base, MARDI_15H, { CLE_REPONSES: b64url(CLE_REPONSES_TEST), CODES_ESSAI_LOCAUX: [GRAINE, GRAINE_DU_JOUR].flatMap((g) => [0, 1, 2].map((i) => codeEssai(g, i))).join(';') });
    await inventerJoueurs({ jeu: base.module('jeu'), comptes: base.module('comptes') },
      { reponses: CLE_REPONSES_TEST, identites: s.config.cleIdentites as Buffer },
      { graine: GRAINE, joueurs: 3, cercle: 'Famille', jusqua: '2026-10-20', instant: MARDI_15H });
    cousins = (await inventerJoueurs({ jeu: base.module('jeu'), comptes: base.module('comptes') },
      { reponses: CLE_REPONSES_TEST, identites: s.config.cleIdentites as Buffer },
      { graine: GRAINE_DU_JOUR, joueurs: 3, cercle: 'Cousins', jusqua: null, instant: MARDI_15H })).cercle;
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
      // L'attente du jour, lue du vrai serveur : « Bientôt ici », l'attente du chargement et l'état du système portent le
      // nom de l'onglet, `aujourdhui` ; l'attente a le sien. Ses phrases disent ce que le serveur a lu : le cercle rejoint,
      // et qui a déjà répondu, dont les réponses sont chiffrées (revue de code du cinquième tour du lot A, constat 3).
      await attendreEcran(o.page, 'en_attendant');
      const ecran = (await o.page.locator('section.ecran').innerText()).replace(/\s+/g, ' ');
      assert.ok(ecran.includes('Tu as rejoint Famille.'), ecran);
      // Dans l'ordre de leurs réponses, inventées au même instant.
      assert.match(ecran, /(Thomas et Hugo|Hugo et Thomas) ont déjà joué\./);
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

  /** Un relais vers le vrai serveur : chaque demande y passe, telle quelle ; `retenir`, une route qu'il garde jusqu'à ce
   *  que le test la lâche. `vus` : les routes passées, et le corps de `POST /api/vu`. */
  function relais(retenir: string | null) {
    const vus: string[] = [];
    let tenir: () => void = () => {};
    const tenue = new Promise<void>((r) => { tenir = r; });
    let lacher: () => void = () => {};
    const lachee = new Promise<void>((r) => { lacher = r; });
    const repondre: Repondeur = async (d) => {
      vus.push(d.route === 'POST /api/vu' ? `${d.route} ${JSON.stringify(d.corps)}` : d.route);
      if (d.route === retenir) { tenir(); await lachee; }
      const [methode, chemin] = d.route.split(' ') as [string, string];
      const r = await s.demande(methode, chemin, { fabrication: '1', ...(d.jeton !== null ? { jeton: d.jeton } : {}), ...(methode === 'GET' ? {} : { corps: d.corps }) });
      return { statut: r.statut, corps: r.json };
    };
    return { repondre, vus, tenue, lacher };
  }

  // La phrase d'arrivée qui attend (lotA-garde-arrivee-serveur-muet-ux.md, partie 2). Le réseau tombe pendant que le jour
  // arrive : le message du réseau tient la ligne de l'en-tête, « Tu as rejoint Cousins. » attend dans la mémoire de
  // l'écran, sans être notée vue ; l'application se ferme avant le retour du réseau. Au chargement suivant, le serveur la
  // renvoie, parce que rien ne l'a notée vue (routes/cercles.ts, `journee`) ; rien n'est gardé dans le téléphone. Puis,
  // montrée et notée vue, elle ne revient plus.
  test('« Tu as rejoint Cousins. », jamais montrée (le réseau tombé), revient au chargement suivant, l’application fermée entre-temps ; puis plus', async () => {
    const c = await s.demande('POST', '/dev/connexion', { corps: { code: codeEssai(GRAINE_DU_JOUR, 1) } });
    assert.equal(c.statut, 200);
    const jeton = c.json.donnees.jeton as string;
    // Le texte du jour répondu, hors de l'application (comme sur un autre appareil) : la journée est l'attente, la seule
    // étape où la phrase prend la ligne de l'en-tête et peut attendre (cercles.js, `ligneArrivee`). Sur Répondre, elle
    // se montre dans le corps de l'écran, même sous le message du réseau, et se note vue.
    for (const [chemin, corps] of [['/api/repondre/ouvrir', { texte: 'T05' }], ['/api/repondre', { texte: 'T05', position: 2, raison: 1 }]] as const) {
      const r = await s.demande('POST', chemin, { jeton, fabrication: '1', corps });
      assert.equal(r.statut, 200, `${chemin} : ${r.texte}`);
    }
    const ecranDuJour = 'section[data-ecran="en_attendant"]';
    // 1. Le jour retenu, le réseau tombe, puis le jour arrive.
    const r1 = relais('GET /api/aujourdhui');
    let o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton }, api: r1.repondre });
    try {
      await r1.tenue;
      await o.page.evaluate("Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => false }); window.dispatchEvent(new Event('offline'))");
      r1.lacher();
      await o.page.waitForSelector(ecranDuJour);
      await o.page.waitForTimeout(500);
      const tout = await o.page.locator('#application').innerText();
      assert.ok(tout.includes('Pas de connexion'), `le message du réseau : ${tout}`);
      assert.ok(!tout.includes('Tu as rejoint'), 'la phrase attend');
      assert.deepEqual(r1.vus.filter((x) => x.startsWith('POST /api/vu {"objet":"arrivee"')), [], 'ni montrée, ni notée vue');
    } finally {
      await o.fermer();
    }
    // 2. L'application rouverte, le réseau revenu : la phrase revient, et se note vue.
    const r2 = relais(null);
    o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton }, api: r2.repondre });
    try {
      await o.page.waitForSelector(ecranDuJour);
      await o.page.getByText('Tu as rejoint Cousins.').waitFor();
      await o.page.waitForTimeout(300);
      assert.deepEqual(r2.vus.filter((x) => x.startsWith('POST /api/vu {"objet":"arrivee"')), [`POST /api/vu {"objet":"arrivee","cercle":"${cousins}"}`]);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
    // 3. Notée vue : elle ne revient plus.
    const r3 = relais(null);
    o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton }, api: r3.repondre });
    try {
      await o.page.waitForSelector(ecranDuJour);
      await o.page.waitForTimeout(500);
      assert.ok(!(await o.page.locator('#application').innerText()).includes('Tu as rejoint'));
      assert.deepEqual(r3.vus.filter((x) => x.startsWith('POST /api/vu {"objet":"arrivee"')), []);
    } finally {
      await o.fermer();
    }
  });
});

// La porte web contre le vrai serveur du jeu (D-094 ; CONTRAT.md, partie 12 ; intégration du 22 décembre 2026), dans
// Chromium, sur une base d'essai : réglage VOIE_WEB=oui, deux clés VAPID tirées pour l'occasion, le vrai dossier du
// navigateur (jeu/web/), et l'adresse publique du serveur égale à celle que le navigateur ouvre
// (`http://localhost:port`). Le navigateur parle au serveur directement : la page d'invitation et son script, la page
// de /jouer/ et sa table d'import, le manifeste, le service worker, le retour de Google et l'API. Trois choses
// seulement sont jouées (harnais.ts, « La porte web ») : l'abonnement au service d'envoi de Chrome (avec de vraies clés
// P-256, que le serveur vérifie et avec lesquelles le test déchiffre), la page de connexion de Google (qui poste son
// formulaire au vrai serveur ; l'échange du code va à un faux Google, côté serveur), et la fenêtre d'accord de Chrome.
// Le service d'envoi de Chrome est remplacé par un faux, côté serveur : le message chiffré par le vrai envoyeur y est
// pris, déchiffré avec la clé du navigateur, et livré tel quel au service worker par le protocole d'outils de Chromium.
// Ce qui est prouvé :
// - un invité, de bout en bout, aux deux tailles d'Android : le lien (C10 : le script de l'invitation mène au jeu, la
//   visite comptée « android »), la carte, les trois textes, le bilan, le compte par Google (C6 : la page part chez
//   Google, revient par le serveur, échange son code), le texte du jour, l'accord et l'abonnement (C5, C7 : la clé du
//   serveur donnée à Chrome, l'abonnement gardé en base), le message de 18h (C8 : fait par le planificateur, chiffré,
//   déchiffré, affiché par sw.js, sa réception signalée et comptée), le toucher, « Qui, durée, droits » avec les lignes
//   du navigateur, la déconnexion (l'abonnement part de la base) ;
// - chaque demande à l'API porte `Elenchos-Porte: web` et la fabrication, depuis la même adresse (C3, C4) ;
// - un ordinateur et un iPhone devant l'invitation (C10, C2) ; « Retrouver ton compte » avec un compte Google inconnu,
//   sans « Créer mon cercle » (C11) ; un refus chez Google (ses mots, sans Apple) ; une connexion perdue (le retour sans
//   code) ;
// - un serveur sans les clés VAPID : la page ne propose pas le message.
// Exige BASE_DE_TEST_URL et Chromium ; jamais sauté. Pseudos inventés, marqués « -W8 » ; aucune clé réelle (D-048).

import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { after, before, describe, test } from 'node:test';
import type { Page } from 'playwright-core';
import { lotInvente } from '../../outils/lot-invente.ts';
import { enTransaction } from '../../src/base/connexion.ts';
import { MESSAGES_18H, type MessageWeb } from '../../src/contrat.ts';
import { composerLaCarte, enregistrerLaCarte } from '../../src/serveur/accord.ts';
import type { EnvoyeurApns } from '../../src/serveur/apns.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { creerEnvoyeurWeb, tirerClesVapid } from '../../src/serveur/message-web.ts';
import { creerPlanificateur } from '../../src/serveur/planificateur.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot } from '../../src/serveur/textes.ts';
import { baseDeTest, CLE_REPONSES_TEST, commeJoueur, creerCercle, nouveauJoueur, repondre, type BaseDeTest, type Cercle, type Joueur } from '../socle/aides.ts';
import { dechiffrer, fauxGoogle, fauxNavigateur, fauxServiceWeb } from '../socle/aides-porte-web.ts';
import { portLibre, serveurDeTest, type ServeurDeTest } from '../socle/aides-serveur.ts';
import {
  attendreEcran, attendreEcranCharge, fermerLesNavigateurs, livrerMessage, notificationsAffichees, ouvrirPage, toucherLaNotification, verifierEcran,
  type PageOuverte, type Taille,
} from './harnais.ts';

const P = '2027-02-08';
const JOUR = '2027-02-10';
const MERCREDI_11H = instantParis(JOUR, 11, 0);
const RESPONSABLE = 'Hélène Dupré-Lœuvre';
const ID_GOOGLE = 'client-google-de-test.apps.googleusercontent.com';

const m = (s: string) => s.toLowerCase().replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ');
const texte = async (page: Page) => m(await page.locator('#application').innerText());
const contient = (tout: string, mots: string[]) => { for (const x of mots) assert.ok(tout.includes(m(x)), `« ${x} » dans « ${tout} »`); };
/** Aucun mot de l'application iPhone sur un écran de la porte web. */
const sansMotsDeLIphone = (tout: string, ecran: string) => {
  for (const x of ['iphone', 'ipad', 'app store', 'apple', 'android']) assert.ok(!tout.includes(x), `« ${x} » sur ${ecran} : « ${tout} »`);
};
async function verifie(page: Page, ecran: string): Promise<void> {
  await attendreEcranCharge(page, ecran);
  assert.deepEqual(await verifierEcran(page), [], ecran);
  sansMotsDeLIphone(await texte(page), ecran);
}
async function attendre(condition: () => Promise<boolean> | boolean, delaiMs = 10_000): Promise<void> {
  const fin = Date.now() + delaiMs;
  while (!(await condition())) {
    if (Date.now() > fin) throw new Error('condition jamais remplie');
    await new Promise((r) => setTimeout(r, 50));
  }
}
const stockage = (page: Page) => page.evaluate(`({ local: Object.keys(localStorage).sort(), jeton: localStorage.getItem('elenchos.jeton'),
  session: Object.keys(sessionStorage) })`) as Promise<{ local: string[]; jeton: string | null; session: string[] }>;

/** Chaque demande de la page de /jouer/ porte la porte web et sa fabrication, depuis la même adresse (C3, C4). Celles de
 *  la page d'invitation (`POST /api/compteur`) et du service worker (`POST /api/recu`) n'en ont pas besoin. Et le serveur
 *  n'en a refusé aucune : ni `origine_refusee` (403 : un `GET` sans `Origin` passe par `Sec-Fetch-Site`, que Chrome
 *  écrit lui-même et que Playwright ne relève pas), ni `requete_invalide` (400 : la porte refusée). */
function verifierLesEntetes(o: PageOuverte, journal: string[]): void {
  assert.equal(o.entetes.length, o.demandes.length);
  o.demandes.forEach((d, i) => {
    if (d === 'POST /api/compteur' || d === 'POST /api/recu') return;
    const e = o.entetes[i] ?? {};
    assert.equal(e['elenchos-porte'], 'web', d);
    assert.equal(e['elenchos-fabrication'], '0', d);
    // La génération des écrans de la page (C3) : une page d'avant ne l'envoie pas (routes/entree.ts, routes/revelation.ts).
    assert.equal(e['elenchos-ecrans'], '1', d);
    if (e.origin !== undefined) assert.equal(e.origin, o.adresse, d);
  });
  const api = journal.map((l) => JSON.parse(l) as { route?: string; statut?: number })
    .filter((l) => l.route?.startsWith('GET /api/') || l.route?.startsWith('POST /api/'));
  assert.ok(api.some((l) => l.route === 'GET /api/etat' && l.statut === 200), 'le journal relevé est bien celui des demandes');
  assert.deepEqual(api.filter((l) => l.statut === 403 || l.statut === 400), []);
}

describe('la porte web contre le vrai serveur (VOIE_WEB=oui)', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  let sansCles: ServeurDeTest;
  let adresse = '';
  let adresseSansCles = '';
  let google: ReturnType<typeof fauxGoogle>;
  let famille: Cercle;
  let thomas: Joueur;
  const vapid = tirerClesVapid();
  let sessionThomas = '';

  const reglages = (adressePublique: string, cles: Record<string, string>) => ({
    ADRESSE_PUBLIQUE: adressePublique, CLE_REPONSES: b64url(CLE_REPONSES_TEST), RESPONSABLE,
    GOOGLE_ID_CLIENT: ID_GOOGLE, GOOGLE_SECRET_CLIENT: 'secret-google-de-test', VOIE_WEB: 'oui', ...cles,
  });
  /** Un lien d'invitation de Thomas, fait par la vraie route (`POST /api/inviter`), depuis l'application. */
  const lienDeThomas = async (): Promise<string> => {
    const r = await s.demande('POST', '/api/inviter', { jeton: sessionThomas, corps: { cercle: famille.id, accordVersion: '1' } });
    assert.equal(r.statut, 200, r.texte);
    const lien = r.json.donnees.lien as string;
    assert.ok(lien.startsWith(`${adresse}/invitation#lien=`), lien);
    return lien.slice(lien.indexOf('#lien=') + '#lien='.length);
  };
  const compteur = async (sorte: string) => (await base.admin.query<{ nombre: number }>(
    'SELECT nombre FROM compteur WHERE sorte = $1 AND jour = $2', [sorte, JOUR])).rows[0]?.nombre ?? 0;
  /** La page de Google, jouée : le code qu'elle rend est donné au faux Google du serveur, pour ce `nonce` et ce compte. */
  const pageDeGoogle = (sub: string, codes: string[]) => ({
    preparer: ({ nonce }: { state: string; nonce: string }) => {
      const code = `code-google-${randomBytes(6).toString('hex')}`;
      google.preparer(code, { nonce, sub });
      codes.push(code);
      return code;
    },
  });

  before(async () => {
    base = await baseDeTest('roles');
    const lot = lotInvente({ premierJour: P });
    const r = await importerLot(base.module('proprietaire'), {
      octets: Buffer.from(JSON.stringify(lot)), confirmations: new Set(), premierJour: P, maintenant: MERCREDI_11H, enLigne: false,
    });
    assert.equal(r.issue, 'importe');
    assert.equal(await enregistrerLaCarte(base.module('proprietaire'), composerLaCarte(RESPONSABLE)), 1);
    let horloge: () => Date = () => MERCREDI_11H;
    google = fauxGoogle(() => horloge(), ID_GOOGLE);
    adresse = `http://localhost:${await portLibre()}`;
    s = await serveurDeTest(base, MERCREDI_11H, reglages(adresse, { VAPID_CLE_PUBLIQUE: vapid.publique, VAPID_CLE_PRIVEE: vapid.privee }),
      { fetch: google.fetch, pages: true, porteWeb: {}, port: Number(new URL(adresse).port) });
    horloge = () => s.horloge.maintenant();
    adresseSansCles = `http://localhost:${await portLibre()}`;
    sansCles = await serveurDeTest(base, MERCREDI_11H, reglages(adresseSansCles, {}),
      { fetch: google.fetch, pages: true, porteWeb: {}, port: Number(new URL(adresseSansCles).port) });
    // Thomas, l'invitant : ses trois réponses d'entrée, son cercle, une session (celle de son application).
    thomas = await nouveauJoueur(base, 'Thomas-W8', 'T');
    await commeJoueur(base, thomas.id, async (c) => {
      for (const [t, position, raison] of [['T01', 2, 1], ['T02', 3, 0], ['T03', 5, 2]] as const) {
        await repondre(c, thomas, t, { position, raison }, 'entree');
      }
    }, undefined, MERCREDI_11H);
    famille = await creerCercle(base, thomas, 'Famille-W8');
    sessionThomas = await enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, thomas.id, new Date(MERCREDI_11H.getTime() + 30 * 86_400_000)));
  });
  after(async () => {
    await fermerLesNavigateurs();
    await s?.fin();
    await sansCles?.fin();
    await base?.fin();
  });

  for (const [n, taille] of (['pixel7', 'android360'] as Taille[]).entries()) {
    test(`${taille} : du lien au message de 18h, par le vrai serveur (chiffré, déchiffré, affiché, compté) ; le toucher ; « Qui, durée, droits » ; la déconnexion`, async () => {
      s.horloge.regler(MERCREDI_11H);
      const lien = await lienDeThomas();
      const nav = fauxNavigateur(`W8${n}`);
      const codes: string[] = [];
      const sub = `sub-google-w8-${n}`;
      const androidAvant = await compteur('android');
      const o = await ouvrirPage({
        porte: 'web', taille, api: { serveur: adresse },
        web: { ouvrir: `/invitation#lien=${lien}`, google: pageDeGoogle(sub, codes), abonnement: { adresse: nav.adresse, cles: nav.cles } },
      });
      try {
        const page = o.page;
        // C10 : le script de la page d'invitation mène au jeu ; le jeton, après « # », est retiré de l'adresse.
        await verifie(page, 'entree_texte');
        assert.equal(page.url(), `${adresse}/jouer/`);
        await attendre(async () => (await compteur('android')) === androidAvant + 1);
        assert.ok(o.demandes.includes('POST /api/lien'));
        contient(await texte(page), ['Défi de Thomas-W8 · Texte 1 sur 3', 'Donner mon avis']);

        // L'avis (D-114, points 1 et 6), la carte, puis les trois textes et le bilan, avec les vrais textes du lot.
        await page.getByRole('button', { name: 'Donner mon avis' }).click();
        await verifie(page, 'entree_avis');
        contient(await texte(page), ['Ton avis ?']);
        await page.getByRole('button', { name: 'Favorable', exact: true }).click();
        await verifie(page, 'entree_carte');
        await page.getByRole('button', { name: /ans ou plus, j’accepte$/ }).click();
        for (let t = 1; t <= 3; t++) {
          if (t > 1) {
            await verifie(page, 'entree_texte');
            await page.getByRole('button', { name: 'Donner mon avis' }).click();
            await verifie(page, 'entree_avis');
            await page.getByRole('button', { name: 'Neutre', exact: true }).click();
          } else await verifie(page, 'entree_avis');
          await page.getByRole('button', { name: 'Suivant' }).click();
          await verifie(page, 'entree_raison');
          await page.getByRole('button', { name: /^« / }).first().click();
          await page.getByRole('button', { name: 'Valider' }).click();
          await verifie(page, 'entree_pari');
          await page.getByRole('button', { name: 'Défavorable', exact: true }).click();
          await page.getByRole('button', { name: 'Voir sa réponse' }).click();
          await verifie(page, 'entree_revele');
          await page.getByRole('button', { name: t < 3 ? 'Texte suivant' : 'Continuer' }).click();
        }
        await verifie(page, 'entree_bilan');
        await page.getByRole('button', { name: 'Créer mon compte' }).click();

        // Le compte par Google seul, en bouton principal (C5) ; la page part chez Google et revient par le serveur (C6).
        await verifie(page, 'compte');
        assert.equal(await page.locator('.btn1', { hasText: 'Continuer avec Google' }).count(), 1);
        await page.getByLabel('Ton pseudo').fill(`Hélène-W8${n}`);
        await page.getByRole('button', { name: 'Continuer avec Google' }).click();
        await attendreEcran(page, 'repondre');
        assert.equal(o.google.length, 1);
        const versGoogle = new URL(o.google[0] ?? '');
        assert.equal(versGoogle.origin + versGoogle.pathname, 'https://accounts.google.com/o/oauth2/v2/auth');
        assert.equal(versGoogle.searchParams.get('redirect_uri'), `${adresse}/connexion/google/retour`);
        assert.match(versGoogle.searchParams.get('state') ?? '', /^web-/);
        assert.equal(codes.length, 1);
        assert.equal(page.url(), `${adresse}/jouer/`, 'le code est retiré de l’adresse');
        let st = await stockage(page);
        assert.deepEqual([st.local, st.session], [['elenchos.jeton'], []], 'seul le jeton du compte ; la garde de Google est effacée');
        const joueur = (await base.admin.query<{ id: string; etat: string }>('SELECT id, etat FROM joueur WHERE pseudo = $1', [`Hélène-W8${n}`])).rows[0];
        assert.equal(joueur?.etat, 'compte');

        // Le texte du jour, puis l'accord de Chrome et l'abonnement (C5, C7).
        await verifie(page, 'repondre');
        await page.getByRole('button', { name: 'Donner mon avis' }).click();
        await attendreEcran(page, 'avis');
        await page.getByRole('button', { name: 'Favorable', exact: true }).click();
        await page.getByRole('button', { name: 'Suivant' }).click();
        await attendreEcran(page, 'raison');
        await page.getByRole('button', { name: /^« / }).first().click();
        await page.getByRole('button', { name: 'Valider' }).click();
        await verifie(page, 'en_attendant');
        contient(await texte(page), ['Recevoir le message de 18h', 'Pas de relance. Ton téléphone va te demander ton accord.']);
        await page.getByRole('button', { name: 'Recevoir le message de 18h' }).click();
        await attendre(async () => (await texte(page)).includes(m('C’est fait. À 18h.')));
        assert.equal(await page.evaluate('globalThis.__porteWeb.cle'), vapid.publique, 'la clé du serveur, donnée à Chrome');
        const abonnements = (await base.admin.query<{ jeton_web: string; cle_publique: string; cle_auth: string }>(
          'SELECT jeton_web, cle_publique, cle_auth FROM abonnement_web WHERE joueur_id = $1', [joueur?.id])).rows;
        assert.deepEqual(abonnements, [{ jeton_web: nav.chemin, cle_publique: nav.cles.p256dh, cle_auth: nav.cles.auth }]);

        // C8 : 18h. Le vrai planificateur et le vrai envoyeur ; le service de Chrome est un faux, qui garde le message.
        s.horloge.regler(instantParis(JOUR, 18, 0));
        const fcm = fauxServiceWeb();
        const apple: EnvoyeurApns = { envoyer: async () => ({ statut: 200, raison: null, retirer: false }), fermer() {} };
        const p = creerPlanificateur({
          pools: { envoi: base.module('envoi'), menage: base.module('menage') }, envoyeur: apple, horloge: s.horloge, journal: creerJournal(() => {}),
          web: { envoyeur: creerEnvoyeurWeb({ vapid: s.config.vapid as NonNullable<typeof s.config.vapid>, adressePublique: adresse, horloge: s.horloge, fetch: fcm.fetch }), adressePublique: adresse },
        });
        await p.tic();
        await p.attendreLeWeb();
        const pourLui = fcm.demandes.filter((d) => d.url === nav.adresse);
        assert.equal(pourLui.length, 1, 'un message pour ce navigateur');
        const clair = dechiffrer(pourLui[0]?.corps as Buffer, nav);
        const message = JSON.parse(clair) as MessageWeb;
        assert.ok((MESSAGES_18H as readonly string[]).includes(message.notification.body));
        assert.equal(message.notification.navigate, `${adresse}/jouer/`);
        const recusAvant = await compteur('message_recu');
        await livrerMessage(o, clair);
        await attendre(async () => (await base.admin.query('SELECT 1 FROM envoi_web WHERE id = $1 AND recu_a IS NOT NULL', [message.notification.data.envoi])).rowCount === 1);
        assert.equal(await compteur('message_recu'), recusAvant + 1);
        assert.deepEqual(await notificationsAffichees(o), [{ titre: 'Elenchos', texte: message.notification.body, donnees: { ouvrir: '/jouer/' } }]);
        const recu = o.demandes.indexOf('POST /api/recu');
        assert.ok(recu >= 0);
        assert.equal(o.entetes[recu]?.authorization, undefined, 'sans session');
        assert.equal(o.entetes[recu]?.['elenchos-porte'], 'web');

        // Le toucher : l'onglet est ramené, prévenu, et relit l'état.
        const etatsAvant = o.demandes.filter((d) => d === 'GET /api/etat').length;
        await toucherLaNotification(o);
        await attendre(() => o.demandes.filter((d) => d === 'GET /api/etat').length > etatsAvant);

        // « Qui, durée, droits » dans le navigateur : les lignes de la porte web (WEB.n6), jamais « ton iPhone ».
        await page.goto(`${adresse}/jouer/`);
        await attendre(async () => (await page.locator('[data-ecran]').count()) > 0);
        await page.getByRole('button', { name: 'Moi' }).click();
        await attendreEcran(page, 'moi');
        await page.getByRole('button', { name: /^Réglages/ }).click();
        await verifie(page, 'reglages');
        // « Qui, durée, droits » est sur la sous-page « Tes données » (D-115, point 3).
        await page.getByRole('button', { name: /^Tes données/ }).click();
        await verifie(page, 'tes_donnees');
        await page.getByRole('button', { name: 'Qui, durée, droits' }).click();
        await attendreEcranCharge(page, 'droits');
        // En pages, depuis l'intégration 3 (`QDD_EN_PAGES`) : l'ouverture, puis chaque partie, écran par écran.
        await page.locator('.sommaire-n6').waitFor();
        let droits = await texte(page);
        const titres = await page.locator('.sommaire-n6 li > button').allInnerTexts();
        assert.equal(titres.length, 11, 'onze titres qui s’ouvrent');
        for (const titre of titres) {
          await page.locator('.sommaire-n6').getByRole('button', { name: titre.trim(), exact: true }).click();
          await page.locator('[data-ligne-n6]').first().waitFor();
          for (;;) {
            droits += ' ' + await texte(page);
            const suivant = page.getByRole('button', { name: 'Suivant ›' });
            if (await suivant.count() === 0) break;
            const avant = await page.locator('[data-ligne-n6]').first().textContent();
            await suivant.click();
            await attendre(async () => (await page.locator('[data-ligne-n6]').first().textContent()) !== avant);
          }
          await page.getByRole('button', { name: '← Qui, durée, droits' }).click();
          await page.locator('.sommaire-n6').waitFor();
        }
        contient(droits, [
          'Dans un navigateur, le message de 18h passe par Google, qui achemine les messages de Chrome.',
          'Ton navigateur garde un jeton de connexion : un code qui te reconnaît, pour que tu n’aies pas à te reconnecter.',
          'l’adresse technique où ton téléphone reçoit le message de 18h.',
          'le dernier échange entre ton téléphone et le jeu.',
          RESPONSABLE,
        ]);
        assert.ok(!droits.includes('ton iphone'));
        // Ni le Mac, ni l'App Store, ni le relecteur d'Apple (WEB.n6.retirer ; D-105, point 3).
        for (const x of ['sur un mac', 'app store', 'quand apple vérifie']) assert.ok(!droits.includes(x), x);
        await page.getByRole('button', { name: '← Tes données' }).click();
        await verifie(page, 'tes_donnees');
        await page.getByRole('button', { name: '← Réglages' }).click();

        // La déconnexion : le jeton part du navigateur, l'abonnement de la base (il part avec la session).
        await verifie(page, 'reglages');
        await page.getByRole('button', { name: 'Me déconnecter' }).click();
        await verifie(page, 'reglages_deconnexion');
        await page.getByRole('button', { name: 'Me déconnecter' }).click();
        await attendreEcran(page, 'accueil');
        st = await stockage(page);
        assert.deepEqual([st.local, st.session], [[], []]);
        assert.equal((await base.admin.query('SELECT 1 FROM abonnement_web WHERE joueur_id = $1', [joueur?.id])).rowCount, 0);
        assert.ok(o.demandes.includes('POST /api/deconnexion'));

        verifierLesEntetes(o, s.journal);
        assert.ok(!o.demandes.includes('POST /api/abonnement'), 'jamais la route d’Apple');
        assert.deepEqual(o.refusees, []);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
        s.horloge.regler(MERCREDI_11H);
      }
    });
  }

  test('un ordinateur devant l’invitation : N2 de la porte web (« se joue sur un téléphone »), le lien reste ; /jouer/ dit la même chose', async () => {
    const lien = await lienDeThomas();
    const avant = await compteur('ordinateur');
    const o = await ouvrirPage({ porte: 'web', taille: 'ordinateur', api: { serveur: adresse }, web: { ouvrir: `/invitation#lien=${lien}` } });
    try {
      const page = o.page;
      await page.locator('#ailleurs').waitFor({ state: 'visible' });
      assert.equal(new URL(page.url()).pathname, '/invitation');
      const ailleurs = m(await page.locator('#ailleurs').innerText());
      contient(ailleurs, ['Elenchos se joue sur un téléphone.', 'Ouvre ce lien sur le tien.']);
      assert.ok(!ailleurs.includes('iphone') && !ailleurs.includes('tu ne peux pas jouer'), ailleurs);
      const apercu = await page.locator('meta[property="og:description"]').getAttribute('content');
      assert.ok(apercu?.startsWith('Un jeu entre proches') && !apercu.includes('iPhone'), apercu ?? '');
      await attendre(async () => (await compteur('ordinateur')) === avant + 1);
      await page.goto(`${adresse}/jouer/`);
      await attendreEcran(page, 'appareil');
      contient(await texte(page), ['Elenchos se joue sur un téléphone']);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('un iPhone devant l’invitation : les gestes de l’App Store, comme avant ; la page ne mène pas au jeu', async () => {
    const lien = await lienDeThomas();
    const o = await ouvrirPage({ porte: 'web', taille: 'iphone15', api: { serveur: adresse }, web: { ouvrir: `/invitation#lien=${lien}` } });
    try {
      const page = o.page;
      await page.locator('#sur-iphone').waitFor({ state: 'visible' });
      await new Promise((r) => setTimeout(r, 300));
      assert.equal(new URL(page.url()).pathname, '/invitation');
      contient(m(await page.locator('#sur-iphone').innerText()), ['D’abord, installe Elenchos']);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('« Retrouver ton compte » avec un compte Google que le jeu ne connaît pas : la phrase sans « Créer mon cercle » (C11) ; puis un refus chez Google, puis une connexion perdue', async () => {
    const codes: string[] = [];
    const o = await ouvrirPage({ porte: 'web', api: { serveur: adresse }, web: { google: pageDeGoogle('sub-google-inconnu-w8', codes) } });
    try {
      const page = o.page;
      await verifie(page, 'accueil');
      const accueil = await texte(page);
      assert.ok(!accueil.includes(m('Créer mon cercle')), accueil);
      await page.getByRole('button', { name: 'J’ai déjà un compte' }).click();
      await verifie(page, 'connexion');
      await page.getByRole('button', { name: 'Continuer avec Google' }).click();
      await attendre(async () => (await texte(page)).includes(m('Aucun compte Elenchos n’est lié à ce compte Google.')));
      const tout = await texte(page);
      contient(tout, ['touche le lien d’invitation qu’un proche t’a envoyé']);
      assert.ok(!tout.includes(m('Créer mon cercle')), tout);
      assert.equal(codes.length, 1);
      assert.equal(page.url(), `${adresse}/jouer/`);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
    // Le joueur refuse chez Google : le code rendu par le serveur porte ce refus ; la page le dit avec ses mots, sans Apple.
    const refus = await ouvrirPage({ porte: 'web', api: { serveur: adresse }, web: { google: { preparer: () => null } } });
    try {
      const page = refus.page;
      await verifie(page, 'accueil');
      await page.getByRole('button', { name: 'J’ai déjà un compte' }).click();
      await page.getByRole('button', { name: 'Continuer avec Google' }).click();
      await attendre(async () => (await texte(page)).includes(m('La connexion avec Google n’a pas abouti. Tu peux recommencer.')));
      await verifie(page, 'connexion');
      assert.ok(refus.demandes.includes('POST /api/connexion/echanger'));
      assert.equal(page.url(), `${adresse}/jouer/`);
      assert.deepEqual(refus.refusees, []);
      assert.deepEqual(refus.erreurs, []);
    } finally {
      await refus.fermer();
    }
    // Une connexion perdue (un état que le serveur ne connaît pas) : il mène à /jouer/connexion sans code ; la page le
    // dit, sans rien échanger.
    const perdue = await ouvrirPage({ porte: 'web', api: { serveur: adresse },
      web: { google: { preparer: () => ({ state: `web-${randomBytes(24).toString('base64url')}`, code: 'code-google-perdu' }) } } });
    try {
      const page = perdue.page;
      await verifie(page, 'accueil');
      await page.getByRole('button', { name: 'J’ai déjà un compte' }).click();
      await page.getByRole('button', { name: 'Continuer avec Google' }).click();
      await attendre(() => perdue.google.length === 1);
      await attendre(async () => (await texte(page)).includes(m('Ça n’a pas marché')));
      await verifie(page, 'connexion');
      assert.ok(!perdue.demandes.includes('POST /api/connexion/echanger'));
      assert.equal(page.url(), `${adresse}/jouer/`);
      assert.deepEqual(perdue.refusees, []);
      assert.deepEqual(perdue.erreurs, []);
    } finally {
      await perdue.fermer();
    }
  });

  test('un serveur sans les clés VAPID : la porte marche, sans proposer le message de 18h', async () => {
    const joueur = await nouveauJoueur(base, 'Ines-W8', 'I');
    const jeton = await enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, sansCles.config.secretSession as Buffer, joueur.id, new Date(MERCREDI_11H.getTime() + 30 * 86_400_000)));
    const etat = await sansCles.demande('GET', '/api/etat', { origine: adresseSansCles, jeton, entetes: { 'elenchos-porte': 'web', 'sec-fetch-site': 'same-origin' } });
    assert.equal(etat.statut, 200, etat.texte);
    assert.deepEqual(etat.json.donnees.message, { disponible: false });
    const o = await ouvrirPage({ porte: 'web', api: { serveur: adresseSansCles }, web: { jeton } });
    try {
      const page = o.page;
      await attendre(async () => (await page.locator('[data-ecran]').count()) > 0 && !(await page.locator('[aria-busy="true"]').count()));
      await attendre(() => o.demandes.includes('GET /api/etat'));
      await new Promise((r) => setTimeout(r, 500));
      assert.ok(!(await texte(page)).includes(m('Recevoir le message de 18h')));
      assert.ok(!o.demandes.includes('POST /api/abonnement/web'));
      assert.equal(await page.evaluate('globalThis.__porteWeb.abonnements'), 0);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

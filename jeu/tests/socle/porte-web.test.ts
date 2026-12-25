// La porte web côté serveur (D-094 ; CONTRAT.md, partie 12 ; docs/etape-6/android-construction.md, partie 2, C1 à
// C11), sur une base d'essai, par le vrai serveur HTTP, avec un lot inventé, un faux Google, de faux envoyeurs (Apple et
// navigateurs) et un dossier de faux fichiers du navigateur (aides-porte-web.ts ; `jeu/web/` est écrit par Front-end) :
// - RÈGLE 0 : réglage VOIE_WEB absent, ou « non » avec les deux clés posées, rien ne change : `/jouer/`, ses fichiers,
//   `/preparer-message` répondent comme une adresse inconnue ; `POST /api/abonnement/web` comme une route inconnue ;
//   `GET /api/etat` est le même avec ou sans les en-têtes du navigateur, sans `cleWeb` ; Google revient à
//   `elenchos://` ; la réception d'un envoi par le web ne compte rien ; le planificateur sans envoyeur web n'envoie rien
//   aux navigateurs ; le démarrage ne nomme pas les clés VAPID ;
// - un test au moins par point, réglage allumé : C1 et C2 (la page, ses fichiers), C3 (l'en-tête de la porte), C4 (sans
//   `Origin`), C5 (`GET /api/etat`, les voies), C6 (Google revient à la page), C7 (l'abonnement, ses refus, ce qui
//   l'efface), C8 (le message de 18h et l'annonce d'arrivée par le web, la réception, le ménage, le fichier du
//   joueur), C9 (la page des clés, le démarrage), C10 (la marque de l'invitation), C11 (pas de lien de créateur).
// Pseudos inventés, marqués « -W7Q2 » ; aucune donnée réelle, aucune clé réelle (D-048) : les clés sont tirées ici.

import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { generateKeyPairSync, randomBytes, randomUUID, sign } from 'node:crypto';
import { rmSync } from 'node:fs';
import { join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import { lotInvente } from '../../outils/lot-invente.ts';
import { enTransaction } from '../../src/base/connexion.ts';
import { toutEffacer } from '../../src/base/effacement.ts';
import { passerLeMenage } from '../../src/base/menage.ts';
import { MESSAGES_18H, type MessageApns, type MessageWeb } from '../../src/contrat.ts';
import { composerLaCarte, enregistrerLaCarte } from '../../src/serveur/accord.ts';
import type { EnvoyeurApns, ResultatApns } from '../../src/serveur/apns.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { tirerClesVapid, type AbonnementWeb, type EnvoyeurWeb, type ResultatWeb } from '../../src/serveur/message-web.ts';
import { creerPlanificateur } from '../../src/serveur/planificateur.ts';
import { MARQUE_PORTE_WEB } from '../../src/serveur/pages.ts';
import { pagePreparerMessage, CSP_PREPARER_MESSAGE } from '../../src/serveur/preparer-message.ts';
import { creerCercles } from '../../src/serveur/routes/cercles.ts';
import { lireSession, ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot } from '../../src/serveur/textes.ts';
import { baseDeTest, CLE_REPONSES_TEST, nouveauJoueur, type BaseDeTest, type Joueur } from './aides.ts';
import { dossierWebDeTest, fauxNavigateur, type FauxNavigateur } from './aides-porte-web.ts';
import { ADRESSE_PUBLIQUE, avecSaRevelation, serveurDeTest, verificateurEtDefi, type ServeurDeTest } from './aides-serveur.ts';

const P = '2027-02-08';
const MERCREDI_11H = instantParis('2027-02-10', 11, 0);
const RESPONSABLE = 'Hélène Dupré-Lœuvre';
const ID_GOOGLE = 'client-google-de-test.apps.googleusercontent.com';
const PRINCIPAL = join(import.meta.dirname, '..', '..', 'src', 'serveur', 'principal.ts');
/** Les en-têtes qu'écrit la page du navigateur (CONTRAT.md, partie 12, C3) et le navigateur lui-même (C4). */
const ENTETES_WEB = { 'elenchos-porte': 'web', 'sec-fetch-site': 'same-origin' } as const;

/** Un faux Google : le point d'échange des codes. */
function fauxGoogle(horloge: () => Date) {
  const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
  const codes = new Map<string, Record<string, unknown>>();
  const jeton = (rev: Record<string, unknown>) => {
    const t = Math.floor(horloge().getTime() / 1000);
    const contenu = { iss: 'https://accounts.google.com', aud: ID_GOOGLE, iat: t, exp: t + 600, ...rev };
    const m = `${b64url(Buffer.from(JSON.stringify({ alg: 'RS256', kid: 'g1', typ: 'JWT' })))}.${b64url(Buffer.from(JSON.stringify(contenu)))}`;
    return `${m}.${b64url(sign('sha256', Buffer.from(m), privateKey))}`;
  };
  const faux: typeof fetch = async (entree, init) => {
    const url = entree instanceof Request ? entree.url : String(entree);
    const corps = init?.body === undefined || init.body === null ? '' : String(init.body);
    if (url === 'https://oauth2.googleapis.com/token') {
      const rev = codes.get(new URLSearchParams(corps).get('code') ?? '');
      if (!rev) return new Response(JSON.stringify({ error: 'invalid_grant' }), { status: 400, headers: { 'content-type': 'application/json' } });
      return new Response(JSON.stringify({ access_token: 'a', token_type: 'Bearer', expires_in: 3600, id_token: jeton(rev) }),
        { status: 200, headers: { 'content-type': 'application/json' } });
    }
    return new Response('', { status: 404 });
  };
  return { fetch: faux, preparer: (code: string, rev: Record<string, unknown>) => codes.set(code, rev) };
}

/** Un faux envoyeur vers Apple : note chaque message. */
function fauxApple() {
  const envoyes: { jeton: string; message: MessageApns }[] = [];
  const envoyeur: EnvoyeurApns = {
    async envoyer(jeton, message): Promise<ResultatApns> {
      envoyes.push({ jeton, message });
      return { statut: 200, raison: null, retirer: false };
    },
    fermer() {},
  };
  return { envoyeur, envoyes };
}

/** Un faux envoyeur vers les navigateurs : note chaque message ; `reponse` décide du résultat, et peut faire attendre. */
function fauxWeb(reponse: (ab: AbonnementWeb) => ResultatWeb | Promise<ResultatWeb> = () => ({ statut: 201, raison: null, retirer: false })) {
  const envoyes: { abonnement: AbonnementWeb; message: MessageWeb }[] = [];
  const envoyeur: EnvoyeurWeb = {
    async envoyer(abonnement, message) {
      envoyes.push({ abonnement, message });
      return reponse(abonnement);
    },
  };
  return { envoyeur, envoyes };
}

type Ligne = { evenement?: string; route?: string; detail?: string; nombre?: number; statut?: number; erreur?: string; manquants?: string[] };
const lignes = (s: ServeurDeTest | string[]): Ligne[] => (Array.isArray(s) ? s : s.journal).map((l) => JSON.parse(l) as Ligne);
/** Les en-têtes d'une réponse, sans la date. */
const sansDate = (e: Record<string, unknown>) => Object.fromEntries(Object.entries(e).filter(([k]) => k !== 'date'));

describe('la porte web, côté serveur (D-094)', () => {
  let base: BaseDeTest;
  let google: ReturnType<typeof fauxGoogle>;
  const dossierWeb = dossierWebDeTest();
  const vapid = tirerClesVapid();
  const webDesArrivees = fauxWeb();
  /** Réglage absent ; réglage « non » avec les deux clés posées : la règle 0. */
  let absent: ServeurDeTest;
  let non: ServeurDeTest;
  /** Réglage allumé, avec les deux clés ; sans les clés. */
  let w: ServeurDeTest;
  let sansCles: ServeurDeTest;
  const J: Record<string, Joueur> = {};
  const jetons = new Map<string, string>();

  const reglages = (voieWeb: Record<string, string | undefined>) => ({
    CLE_REPONSES: b64url(CLE_REPONSES_TEST), RESPONSABLE, GOOGLE_ID_CLIENT: ID_GOOGLE, GOOGLE_SECRET_CLIENT: 'secret-google-de-test', ...voieWeb,
  });
  /** La session d'un joueur, ouverte une fois (celle de son navigateur). Le même secret pour tous les serveurs. */
  const sessionDe = async (j: Joueur): Promise<string> => {
    const deja = jetons.get(j.id);
    if (deja) return deja;
    const jeton = await enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, w.config.secretSession as Buffer, j.id, new Date(MERCREDI_11H.getTime() + 60 * 86_400_000)));
    jetons.set(j.id, jeton);
    return jeton;
  };
  const idDeSession = async (j: Joueur): Promise<string> =>
    (await lireSession(base.module('comptes'), w.config.secretSession as Buffer, await sessionDe(j), MERCREDI_11H))?.id as string;
  /** Une demande de la page du navigateur : l'adresse publique, `Elenchos-Porte: web`, `Sec-Fetch-Site`. */
  const web = async (s: ServeurDeTest, methode: string, chemin: string, o: { joueur?: Joueur; corps?: unknown; entetes?: Record<string, string> } = {}) =>
    s.demande(methode, chemin, {
      origine: ADRESSE_PUBLIQUE, entetes: { ...ENTETES_WEB, ...o.entetes },
      ...(o.joueur ? { jeton: await sessionDe(o.joueur) } : {}), ...(o.corps === undefined ? {} : { corps: o.corps }),
    });
  /** La même demande, par l'application. */
  const app = async (s: ServeurDeTest, methode: string, chemin: string, o: { joueur?: Joueur; corps?: unknown } = {}) =>
    s.demande(methode, chemin, { ...(o.joueur ? { jeton: await sessionDe(o.joueur) } : {}), ...(o.corps === undefined ? {} : { corps: o.corps }) });
  const abonner = async (j: Joueur, nav: FauxNavigateur, s: ServeurDeTest = w) =>
    web(s, 'POST', '/api/abonnement/web', { joueur: j, corps: { adresse: nav.adresse, cles: nav.cles } });
  const abonnementsDe = async (j: Joueur) => (await base.admin.query<{ id: string; session_id: string; jeton_web: string; cle_publique: string; cle_auth: string }>(
    'SELECT id, session_id, jeton_web, cle_publique, cle_auth FROM abonnement_web WHERE joueur_id = $1', [j.id])).rows;
  const compteur = async (sorte: string, jour: string) => (await base.admin.query<{ nombre: number }>(
    'SELECT nombre FROM compteur WHERE sorte = $1 AND jour = $2', [sorte, jour])).rows[0]?.nombre ?? 0;
  /** Une connexion Google commencée par cette demande : son adresse chez Google, puis le retour par formulaire. */
  const connexionGoogle = async (s: ServeurDeTest, demande: typeof web | typeof app, sub: string) => {
    const { verificateur, defi } = verificateurEtDefi();
    const d = await demande(s, 'POST', '/api/connexion/debut', { corps: { voie: 'google', but: 'connexion', defi } });
    assert.equal(d.statut, 200, d.texte);
    const adresse = new URL(d.json.donnees.adresse as string);
    const etat = adresse.searchParams.get('state') ?? '';
    const code = `code-google-${randomBytes(6).toString('hex')}`;
    google.preparer(code, { nonce: adresse.searchParams.get('nonce'), sub });
    const r = await s.demande('POST', '/connexion/google/retour', {
      origine: 'https://accounts.google.com', brut: new URLSearchParams({ code, state: etat, scope: 'openid' }).toString(),
      type: 'application/x-www-form-urlencoded',
    });
    assert.equal(r.statut, 303);
    return { debut: d.json.donnees, etat, lieu: r.entetes.location as string, corps: r.texte, verificateur };
  };

  before(async () => {
    base = await baseDeTest('roles');
    const lot = lotInvente({ premierJour: P });
    const r = await importerLot(base.module('proprietaire'), {
      octets: Buffer.from(JSON.stringify(lot)), confirmations: new Set(), premierJour: P, maintenant: MERCREDI_11H, enLigne: false,
    });
    assert.equal(r.issue, 'importe');
    assert.equal(await enregistrerLaCarte(base.module('proprietaire'), composerLaCarte(RESPONSABLE)), 1);
    let horloge: () => Date = () => MERCREDI_11H;
    google = fauxGoogle(() => horloge());
    const externes = { fetch: google.fetch, pages: true, porteWeb: { dossierWeb } };
    const cles = { VAPID_CLE_PUBLIQUE: vapid.publique, VAPID_CLE_PRIVEE: vapid.privee };
    w = await serveurDeTest(base, MERCREDI_11H, reglages({ VOIE_WEB: 'oui', ...cles }), { ...externes, envoyeurWeb: webDesArrivees.envoyeur });
    // Le même secret de session partout : une session ouverte vaut sur les quatre serveurs.
    const secret = { SECRET_SESSION: b64url(w.config.secretSession as Buffer), CLE_IDENTITES: b64url(w.config.cleIdentites as Buffer) };
    absent = await serveurDeTest(base, MERCREDI_11H, reglages({ ...secret }), externes);
    non = await serveurDeTest(base, MERCREDI_11H, reglages({ ...secret, VOIE_WEB: 'non', ...cles }), externes);
    sansCles = await serveurDeTest(base, MERCREDI_11H, reglages({ ...secret, VOIE_WEB: 'oui' }), externes);
    horloge = () => w.horloge.maintenant();
    for (const [nom, pseudo, rond] of [['helene', 'Helene-W7Q2', 'H'], ['paul', 'Paul-W7Q2', 'P'], ['lea', 'Lea-W7Q2', 'L'],
      ['ines', 'Ines-W7Q2', 'I'], ['zoe', 'Zoe-W7Q2', 'Z'], ['hugo', 'Hugo-W7Q2', 'U']] as const) {
      J[nom] = await nouveauJoueur(base, pseudo, rond);
    }
    // Tous dans un même cercle : le message du soir ne part qu'à qui a un cercle (lot 7, quitter.test.ts).
    const veille = randomUUID();
    await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, 'Veille-W7Q2', 'T01', 'T02', 'T03')", [veille]);
    for (const [i, j] of Object.values(J).entries()) {
      await base.admin.query('INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES ($1, $2, $3, $4, $5, now())',
        [randomUUID(), veille, j.id, j.rond, i === 0]);
    }
  });
  after(async () => {
    for (const s of [w, absent, non, sansCles]) await s?.fin();
    await base?.fin();
    rmSync(dossierWeb, { recursive: true, force: true });
  });

  // --- Règle 0 : réglage éteint, rien ne change ------------------------------------------------------------------------

  for (const [nom, s] of [['absent', () => absent], ['« non », clés posées', () => non]] as const) {
    test(`règle 0 (VOIE_WEB ${nom}) : \`/jouer/\`, ses fichiers et \`/preparer-message\` répondent comme une adresse inconnue`, async () => {
      const reference = { GET: await s().demande('GET', '/adresse-inconnue-w7q2', { origine: null }),
        HEAD: await s().demande('HEAD', '/adresse-inconnue-w7q2', { origine: null }) };
      assert.equal(reference.GET.statut, 404);
      for (const chemin of ['/jouer/', '/jouer', '/jouer/connexion', '/jouer/sw.js', '/jouer/natif-web.js', '/jouer/manifest.webmanifest',
        '/jouer/app.js', '/jouer/icones/icone-192.png', '/preparer-message']) {
        for (const methode of ['GET', 'HEAD'] as const) {
          const r = await s().demande(methode, chemin, { origine: null, entetes: { 'sec-fetch-site': 'same-origin' } });
          assert.equal(r.statut, 404, `${methode} ${chemin}`);
          assert.equal(r.texte, '');
          assert.deepEqual(sansDate(r.entetes), sansDate(reference[methode].entetes), `${methode} ${chemin}`);
        }
      }
      const routes = lignes(s()).filter((l) => l.route !== undefined).map((l) => l.route);
      assert.ok(routes.length > 0 && routes.every((r) => r === '(autre)'), JSON.stringify(routes));
    });

    test(`règle 0 (VOIE_WEB ${nom}) : \`POST /api/abonnement/web\` répond comme une route inconnue, et rien n'est écrit`, async () => {
      const avant = s().journal.length;
      const reference = await web(s(), 'POST', '/api/route-inconnue-w7q2', { joueur: J.helene as Joueur, corps: { adresse: 'x', cles: {} } });
      const r = await abonner(J.helene as Joueur, fauxNavigateur(), s());
      assert.equal(r.statut, 404);
      assert.deepEqual([r.statut, r.json], [reference.statut, reference.json]);
      assert.equal(r.json.erreur, 'introuvable');
      // Par l'application aussi.
      const parApp = await app(s(), 'POST', '/api/abonnement/web', { joueur: J.helene as Joueur, corps: { adresse: fauxNavigateur().adresse, cles: fauxNavigateur().cles } });
      assert.deepEqual([parApp.statut, parApp.json.erreur], [404, 'introuvable']);
      assert.equal((await abonnementsDe(J.helene as Joueur)).length, 0);
      const ecrites = lignes(s().journal.slice(avant)).filter((l) => l.route !== undefined);
      assert.ok(ecrites.every((l) => l.route === '(autre)' && l.detail === undefined), JSON.stringify(ecrites));
    });

    test(`règle 0 (VOIE_WEB ${nom}) : \`GET /api/etat\` est le même avec ou sans les en-têtes du navigateur ; jamais de \`cleWeb\``, async () => {
      for (const joueur of [undefined, J.helene as Joueur]) {
        const o = joueur ? { joueur } : {};
        const parApp = await app(s(), 'GET', '/api/etat', o);
        assert.equal(parApp.statut, 200);
        assert.deepEqual(parApp.json.donnees.message, { disponible: true });
        assert.equal(parApp.json.donnees.voies.apple, true);
        assert.ok(!parApp.texte.includes('cleWeb'));
        // L'en-tête de la porte, de l'application ou de l'adresse publique : ignoré.
        const avecPorte = await s().demande('GET', '/api/etat', { ...(joueur ? { jeton: await sessionDe(joueur) } : {}), entetes: { 'elenchos-porte': 'web' } });
        assert.deepEqual(avecPorte.json, parApp.json);
        const depuisLAdresse = await web(s(), 'GET', '/api/etat', o);
        assert.deepEqual(depuisLAdresse.json, parApp.json);
        assert.deepEqual((await web(s(), 'GET', '/api/etat', { ...o, entetes: { 'elenchos-porte': 'autre-valeur' } })).json, parApp.json);
      }
      // Sans `Origin`, `Sec-Fetch-Site` ne vaut rien : refusé, comme sans lui.
      const sans = await s().demande('GET', '/api/etat', { origine: null });
      const avec = await s().demande('GET', '/api/etat', { origine: null, entetes: { 'sec-fetch-site': 'same-origin' } });
      assert.equal(sans.statut, 403);
      assert.deepEqual([avec.statut, avec.json], [sans.statut, sans.json]);
      // L'écran du compte : Apple reste offert.
      assert.equal((await web(s(), 'GET', '/api/compte')).json.donnees.voies.apple, true);
    });

    test(`règle 0 (VOIE_WEB ${nom}) : Google revient à \`elenchos://\`, même commencé avec l'en-tête du navigateur`, async () => {
      const g = await connexionGoogle(s(), web, '1111-w7q2-inconnu');
      assert.ok(!g.etat.startsWith('web-'));
      assert.match(g.lieu, /^elenchos:\/\/connexion#code=[A-Za-z0-9_-]{43}$/);
      assert.equal((await base.admin.query("SELECT 1 FROM connexion_en_cours WHERE porte IS NOT NULL")).rowCount, 0);
      const perdu = await s().demande('POST', '/connexion/google/retour', {
        origine: 'https://accounts.google.com', brut: `code=x&state=web-${'a'.repeat(30)}`, type: 'application/x-www-form-urlencoded',
      });
      assert.equal(perdu.entetes.location, 'elenchos://connexion');
    });

    test(`règle 0 (VOIE_WEB ${nom}) : l'invitation sans la marque ; \`POST /api/creer\` comme avant ; la réception d'un envoi web ne compte rien`, async () => {
      const invitation = await s().demande('GET', '/invitation', { origine: null });
      assert.equal(invitation.statut, 200);
      assert.ok(!invitation.texte.includes('elenchos-porte-web'));
      // La marque de la porte web (C10) est son script : ni sur la page, ni servi.
      assert.ok(!invitation.texte.includes(MARQUE_PORTE_WEB) && !invitation.texte.includes('porte-web'));
      assert.equal((await s().demande('GET', '/pages/porte-web.js', { origine: null })).statut, 404);
      const creer = await web(s(), 'POST', '/api/creer');
      assert.equal(creer.statut, 200, creer.texte);
      assert.ok(typeof creer.json.donnees.jeton === 'string');
      // Un envoi par le web (écrit ici à la main) : sa réception n'est jamais cherchée.
      const helene = J.helene as Joueur;
      const nav = fauxNavigateur();
      const ab = randomUUID();
      const envoi = randomUUID();
      await base.admin.query(`INSERT INTO abonnement_web (id, joueur_id, session_id, jeton_web, cle_publique, cle_auth) VALUES ($1, $2, $3, $4, $5, $6)`,
        [ab, helene.id, helene.sessionId, nav.chemin, nav.cles.p256dh, nav.cles.auth]);
      await base.admin.query(`INSERT INTO envoi_web (id, abonnement_web_id, sorte, jour, envoye_a, reponse_code) VALUES ($1, $2, 'soir', '2027-02-09', $3, 201)`,
        [envoi, ab, instantParis('2027-02-09', 18, 0)]);
      const avant = await compteur('message_recu', '2027-02-09');
      const recu = await s().demande('POST', '/api/recu', { origine: ADRESSE_PUBLIQUE, corps: { envoi } });
      assert.equal(recu.statut, 204);
      assert.equal((await base.admin.query('SELECT recu_a FROM envoi_web WHERE id = $1', [envoi])).rows[0]?.recu_a, null);
      assert.equal(await compteur('message_recu', '2027-02-09'), avant);
      await base.admin.query('DELETE FROM abonnement_web WHERE id = $1', [ab]);
    });
  }

  test('règle 0 : le planificateur sans envoyeur web n’envoie rien aux navigateurs ; la file d’Apple est celle d’avant', async () => {
    const helene = J.helene as Joueur;
    assert.equal((await abonner(helene, fauxNavigateur())).statut, 200);
    const apple = fauxApple();
    const nav = fauxWeb();
    const horloge = { maintenant: () => instantParis('2027-02-13', 18, 0) };
    const p = creerPlanificateur({ pools: { envoi: base.module('envoi'), menage: base.module('menage') }, envoyeur: apple.envoyeur, horloge, journal: creerJournal(() => {}) });
    await p.tic();
    await p.attendreLeWeb();
    assert.ok(apple.envoyes.length >= Object.keys(J).length, 'Apple : un message par abonnement');
    assert.equal(nav.envoyes.length, 0);
    assert.equal((await base.admin.query("SELECT 1 FROM envoi_web WHERE jour = '2027-02-13'")).rowCount, 0);
    await base.admin.query('DELETE FROM abonnement_web');
  });

  // --- C1, C2 : la page et ses fichiers --------------------------------------------------------------------------------

  test('C1, C2 : la page à `/jouer/` et `/jouer/connexion`, ses en-têtes, ses fichiers ; `/jouer` y mène ; rien après « ? »', async () => {
    const page = await w.demande('GET', '/jouer/', { origine: null });
    assert.equal(page.statut, 200);
    assert.equal(page.entetes['content-type'], 'text/html; charset=utf-8');
    assert.equal(page.entetes['cache-control'], 'no-cache');
    assert.match(String(page.entetes.etag), /^"[A-Za-z0-9_-]{27}"$/);
    assert.equal(page.entetes['x-content-type-options'], 'nosniff');
    assert.equal(page.entetes['referrer-policy'], 'no-referrer');
    assert.equal(page.entetes['set-cookie'], undefined);
    const meta = /<meta http-equiv="Content-Security-Policy" content="([^"]*)">/.exec(page.texte)?.[1] as string;
    assert.equal(page.entetes['content-security-policy'], `${meta}; frame-ancestors 'none'`);
    assert.ok(page.texte.includes(`<meta name="elenchos-serveur" content="${ADRESSE_PUBLIQUE}">`));
    assert.ok(page.texte.includes('<script type="importmap">'));
    assert.ok(page.texte.includes('<link rel="manifest" href="/jouer/manifest.webmanifest">'));
    const connexion = await w.demande('GET', '/jouer/connexion', { origine: null });
    assert.equal(connexion.texte, page.texte);
    // Les fichiers : du navigateur, puis de l'application.
    const sw = await w.demande('GET', '/jouer/sw.js', { origine: null });
    assert.equal(sw.statut, 200);
    assert.equal(sw.entetes['content-type'], 'text/javascript; charset=utf-8');
    assert.equal(sw.entetes['content-security-policy'], "default-src 'none'; connect-src 'self'");
    assert.match(sw.texte, /faux service worker/);
    assert.equal((await w.demande('GET', '/jouer/app.js', { origine: null })).statut, 200);
    assert.equal((await w.demande('GET', '/jouer/manifest.webmanifest', { origine: null })).entetes['content-type'], 'application/manifest+json');
    const tete = await w.demande('HEAD', '/jouer/sw.js', { origine: null });
    assert.deepEqual([tete.statut, tete.texte, tete.entetes['content-length']], [200, '', String(Buffer.byteLength(sw.texte))]);
    // Le navigateur redemande : 304, sans corps.
    const encore = await w.demande('GET', '/jouer/sw.js', { origine: null, entetes: { 'if-none-match': String(sw.entetes.etag) } });
    assert.deepEqual([encore.statut, encore.texte], [304, '']);
    // `/jouer` mène à `/jouer/`.
    const court = await w.demande('GET', '/jouer', { origine: null });
    assert.deepEqual([court.statut, court.entetes.location], [308, '/jouer/']);
    // Jamais servi.
    for (const chemin of ['/jouer/?x=1', '/jouer/sw.js?v=2', '/jouer/page.html', '/jouer/.cache.js', '/jouer/donnees.json', '/jouer/../package.json',
      '/jouer/%2e%2e/package.json', '/jouer/ecrans/', '/jouer/inconnu.js']) {
      const r = await w.demande('GET', chemin, { origine: null });
      assert.deepEqual([r.statut, r.texte], [404, ''], chemin);
    }
    assert.equal((await w.demande('POST', '/jouer/', { origine: ADRESSE_PUBLIQUE, corps: {} })).statut, 404);
    const routes = new Set(lignes(w).map((l) => l.route));
    for (const r of ['GET /jouer/', 'GET /jouer/connexion', 'GET (fichier)']) assert.ok(routes.has(r), r);
  });

  // --- C3, C4 : la porte, l'origine ------------------------------------------------------------------------------------

  test('C3 : `Elenchos-Porte: web` de l’adresse publique fait la porte web ; une autre valeur, ou de l’application, est refusée', async () => {
    assert.ok('cleWeb' in (await web(w, 'GET', '/api/etat')).json.donnees.message);
    assert.ok(!('cleWeb' in (await w.demande('GET', '/api/etat', { origine: ADRESSE_PUBLIQUE })).json.donnees.message), 'sans l’en-tête : pas la porte web');
    for (const valeur of ['autre', 'WEB', 'web,web', 'app', '']) {
      const r = await web(w, 'GET', '/api/etat', { entetes: { 'elenchos-porte': valeur } });
      assert.deepEqual([r.statut, r.json.erreur], [400, 'requete_invalide'], JSON.stringify(valeur));
    }
    const parApp = await w.demande('GET', '/api/etat', { entetes: { 'elenchos-porte': 'web' } });
    assert.deepEqual([parApp.statut, parApp.json.erreur], [400, 'requete_invalide']);
    // Le navigateur intégré de l'application ne peut pas l'envoyer : sa demande préalable est refusée.
    const prealable = await w.demande('OPTIONS', '/api/etat', {
      entetes: { 'access-control-request-method': 'GET', 'access-control-request-headers': 'authorization, elenchos-porte' },
    });
    assert.equal(prealable.statut, 403);
    assert.equal(prealable.entetes['access-control-allow-origin'], undefined);
    // L'application, sans l'en-tête, reçoit ce qu'elle recevait.
    assert.deepEqual((await w.demande('GET', '/api/etat')).json.donnees.message, { disponible: true });
  });

  test('C4 : sans `Origin`, `Sec-Fetch-Site: same-origin` vaut l’adresse publique ; une autre valeur, non', async () => {
    const r = await w.demande('GET', '/api/etat', { origine: null, entetes: { ...ENTETES_WEB } });
    assert.equal(r.statut, 200, r.texte);
    assert.ok('cleWeb' in r.json.donnees.message);
    for (const valeur of ['cross-site', 'same-site', 'none']) {
      const refus = await w.demande('GET', '/api/etat', { origine: null, entetes: { 'sec-fetch-site': valeur } });
      assert.deepEqual([refus.statut, refus.json.erreur], [403, 'origine_refusee'], valeur);
    }
    assert.equal((await w.demande('GET', '/api/etat', { origine: null })).statut, 403);
    // Une autre origine, même avec `Sec-Fetch-Site`, reste refusée.
    assert.equal((await w.demande('GET', '/api/etat', { origine: 'https://exemple.invalid', entetes: { 'sec-fetch-site': 'same-origin' } })).statut, 403);
  });

  // --- C5 : l'état, les voies ------------------------------------------------------------------------------------------

  test('C5 : sur la porte web, jamais Apple ; le message avec la clé publique, ou indisponible sans les clés ; l’application inchangée', async () => {
    for (const joueur of [undefined, J.helene as Joueur]) {
      const o = joueur ? { joueur } : {};
      const e = (await web(w, 'GET', '/api/etat', o)).json.donnees;
      assert.deepEqual(e.voies, { apple: false, google: true, email: false });
      assert.deepEqual(e.message, { disponible: true, cleWeb: vapid.publique });
      const s = (await web(sansCles, 'GET', '/api/etat', o)).json.donnees;
      assert.deepEqual(s.message, { disponible: false });
      assert.equal(s.voies.apple, false);
      const a = (await app(w, 'GET', '/api/etat', o)).json.donnees;
      assert.deepEqual(a.voies, { apple: true, google: true, email: false });
      assert.deepEqual(a.message, { disponible: true });
    }
    assert.equal((await web(w, 'GET', '/api/compte')).json.donnees.voies.apple, false);
    assert.equal((await app(w, 'GET', '/api/compte')).json.donnees.voies.apple, true);
    const { defi } = verificateurEtDefi();
    const parApple = await web(w, 'POST', '/api/connexion/debut', { corps: { voie: 'apple', but: 'connexion', defi } });
    assert.deepEqual([parApple.statut, parApple.json.erreur], [503, 'indisponible']);
  });

  // --- C6 : Google revient à la page -----------------------------------------------------------------------------------

  test('C6 : une connexion Google de la porte web revient à `/jouer/connexion`, le code après « # » ; l’échange par la page', async () => {
    const g = await connexionGoogle(w, web, '2222-w7q2-inconnu');
    assert.match(g.etat, /^web-[A-Za-z0-9_-]{16,}$/);
    const code = new RegExp(`^${ADRESSE_PUBLIQUE.replaceAll('.', '\\.')}/jouer/connexion#code=([A-Za-z0-9_-]{43})$`).exec(g.lieu)?.[1];
    assert.ok(code, g.lieu);
    assert.ok(g.corps.includes(`url=${g.lieu}`), 'la page de retour mène au même endroit');
    const fin = await web(w, 'POST', '/api/connexion/echanger', { corps: { code, verificateur: g.verificateur } });
    assert.deepEqual(fin.json.donnees, { etat: 'compte_inconnu' });
    // La connexion s'écrit avec sa porte.
    const { defi } = verificateurEtDefi();
    const d = await web(w, 'POST', '/api/connexion/debut', { corps: { voie: 'google', but: 'connexion', defi } });
    const etat = new URL(d.json.donnees.adresse).searchParams.get('state');
    assert.equal((await base.admin.query('SELECT porte FROM connexion_en_cours WHERE etat_google = $1', [etat])).rows[0]?.porte, 'web');
    // Perdue (échue, effacée, déjà servie) : la page, sans code, jamais `elenchos://`.
    for (const corps of [`code=x&state=web-${'b'.repeat(30)}`, `state=web-court`, `error=access_denied&state=web-${'c'.repeat(30)}`]) {
      const r = await w.demande('POST', '/connexion/google/retour', { origine: 'https://accounts.google.com', brut: corps, type: 'application/x-www-form-urlencoded' });
      assert.equal(r.entetes.location, `${ADRESSE_PUBLIQUE}/jouer/connexion`, corps);
    }
    // Celle de l'application, sur le même serveur, revient toujours à l'application.
    const parApp = await connexionGoogle(w, app, '3333-w7q2-inconnu');
    assert.ok(!parApp.etat.startsWith('web-'));
    assert.match(parApp.lieu, /^elenchos:\/\/connexion#code=[A-Za-z0-9_-]{43}$/);
    assert.equal((await w.demande('POST', '/connexion/google/retour', {
      origine: 'https://accounts.google.com', brut: `code=x&state=${'d'.repeat(30)}`, type: 'application/x-www-form-urlencoded',
    })).entetes.location, 'elenchos://connexion');
  });

  // --- C7 : l'abonnement -----------------------------------------------------------------------------------------------

  test('C7 : l’abonnement d’un navigateur, lié à la session : le chemin seul, les deux clés ; renvoyé, rien ne change ; nouveau, il remplace', async () => {
    const helene = J.helene as Joueur;
    const nav = fauxNavigateur();
    const r = await abonner(helene, nav);
    assert.deepEqual([r.statut, r.json.donnees], [200, { abonne: true }]);
    const [ligne, ...autres] = await abonnementsDe(helene);
    assert.equal(autres.length, 0);
    assert.deepEqual({ ...ligne, id: undefined }, {
      id: undefined, session_id: await idDeSession(helene), jeton_web: nav.chemin, cle_publique: nav.cles.p256dh, cle_auth: nav.cles.auth,
    });
    assert.notEqual(ligne?.session_id, helene.sessionId, 'la session du navigateur, pas celle de l’iPhone');
    // Renvoyé à chaque ouverture : la même ligne. Les clés avec « = » : les mêmes.
    assert.equal((await web(w, 'POST', '/api/abonnement/web', { joueur: helene, corps: { adresse: nav.adresse, cles: { p256dh: `${nav.cles.p256dh}=`, auth: `${nav.cles.auth}==` } } })).statut, 200);
    assert.deepEqual(await abonnementsDe(helene), [ligne]);
    // Un nouvel abonnement du même navigateur : il remplace l'ancien, sur la même ligne.
    const nouveau = fauxNavigateur();
    assert.equal((await abonner(helene, nouveau)).statut, 200);
    const apres = await abonnementsDe(helene);
    assert.equal(apres.length, 1);
    assert.equal(apres[0]?.id, ligne?.id);
    assert.equal(apres[0]?.jeton_web, nouveau.chemin);
    // L'abonnement d'Apple n'est pas touché.
    assert.equal((await base.admin.query('SELECT 1 FROM abonnement WHERE joueur_id = $1', [helene.id])).rowCount, 1);
    await base.admin.query('DELETE FROM abonnement_web');
  });

  test('C7 : les refus : hors de la porte web, sans les clés, sans session, un autre service, des clés fausses, un corps de trop', async () => {
    const helene = J.helene as Joueur;
    const nav = fauxNavigateur();
    const corps = { adresse: nav.adresse, cles: nav.cles };
    const jetonHelene = await sessionDe(helene);
    const attendus: [() => Promise<{ statut: number; json: unknown }>, number, string][] = [
      [() => app(w, 'POST', '/api/abonnement/web', { joueur: helene, corps }), 503, 'indisponible'],
      [() => w.demande('POST', '/api/abonnement/web', { origine: ADRESSE_PUBLIQUE, jeton: jetonHelene, corps }), 503, 'indisponible'],
      [() => abonner(helene, nav, sansCles), 503, 'indisponible'],
      [() => web(w, 'POST', '/api/abonnement/web', { corps }), 401, 'non_connecte'],
      [() => web(w, 'POST', '/api/abonnement/web', { joueur: helene, corps: { ...corps, adresse: `https://updates.push.services.mozilla.com/wpush/v2/${'a'.repeat(40)}` } }), 422, 'abonnement_invalide'],
      [() => web(w, 'POST', '/api/abonnement/web', { joueur: helene, corps: { ...corps, adresse: `http://fcm.googleapis.com${nav.chemin}` } }), 422, 'abonnement_invalide'],
      [() => web(w, 'POST', '/api/abonnement/web', { joueur: helene, corps: { ...corps, cles: { p256dh: nav.cles.p256dh, auth: 'court' } } }), 422, 'abonnement_invalide'],
      [() => web(w, 'POST', '/api/abonnement/web', { joueur: helene, corps: { ...corps, cles: { p256dh: nav.cles.auth, auth: nav.cles.auth } } }), 422, 'abonnement_invalide'],
      [() => web(w, 'POST', '/api/abonnement/web', { joueur: helene, corps: { ...corps, expirationTime: null } }), 400, 'requete_invalide'],
      [() => web(w, 'POST', '/api/abonnement/web', { joueur: helene, corps: { adresse: nav.adresse, cles: { ...nav.cles, autre: 'x' } } }), 400, 'requete_invalide'],
      [() => web(w, 'POST', '/api/abonnement/web', { joueur: helene, corps: { adresse: nav.adresse, cles: [nav.cles.p256dh, nav.cles.auth] } }), 400, 'requete_invalide'],
      [() => web(w, 'POST', '/api/abonnement/web', { joueur: helene, corps: { adresse: 42, cles: nav.cles } }), 400, 'requete_invalide'],
    ];
    for (const [i, [demande, statut, erreur]] of attendus.entries()) {
      const r = await demande() as { statut: number; json: { erreur?: string } };
      assert.deepEqual([r.statut, r.json.erreur], [statut, erreur], String(i));
    }
    assert.equal((await abonnementsDe(helene)).length, 0);
  });

  test('C7 : l’abonnement part avec la session (déconnexion), avec le joueur (Tout effacer), et ses envois avec lui', async () => {
    const paul = J.paul as Joueur;
    assert.equal((await abonner(paul, fauxNavigateur())).statut, 200);
    const [ab] = await abonnementsDe(paul);
    await base.admin.query("INSERT INTO envoi_web (id, abonnement_web_id, sorte, jour, envoye_a) VALUES ($1, $2, 'arrivee', '2027-02-10', $3)",
      [randomUUID(), ab?.id, MERCREDI_11H]);
    const sortie = await web(w, 'POST', '/api/deconnexion', { joueur: paul });
    assert.equal(sortie.statut, 200);
    jetons.delete(paul.id);
    assert.equal((await abonnementsDe(paul)).length, 0);
    assert.equal((await base.admin.query('SELECT 1 FROM envoi_web WHERE abonnement_web_id = $1', [ab?.id])).rowCount, 0);
    // Tout effacer (le joueur part) : son abonnement aussi.
    const hugo = J.hugo as Joueur;
    assert.equal((await abonner(hugo, fauxNavigateur())).statut, 200);
    await toutEffacer(base.module('menage'), hugo.id, MERCREDI_11H);
    assert.equal((await abonnementsDe(hugo)).length, 0);
    delete J.hugo;
  });

  // --- C8 : le message par le web --------------------------------------------------------------------------------------

  test('C8 : à 18h, un message par navigateur abonné (deux comptes, un navigateur : un seul), jamais deux fois, sauf s’il l’a coupé', async () => {
    const [helene, paul, lea, ines, zoe] = [J.helene, J.paul, J.lea, J.ines, J.zoe] as [Joueur, Joueur, Joueur, Joueur, Joueur];
    const navs = { helene: fauxNavigateur(), paul: fauxNavigateur(), partage: fauxNavigateur(), zoe: fauxNavigateur() };
    for (const [j, nav] of [[helene, navs.helene], [paul, navs.paul], [lea, navs.partage], [ines, navs.partage], [zoe, navs.zoe]] as const) {
      assert.equal((await abonner(j, nav)).statut, 200);
    }
    await base.admin.query('INSERT INTO message_coupe (joueur_id) VALUES ($1)', [zoe.id]);
    const jour = '2027-02-10';
    const apple = fauxApple();
    const nav = fauxWeb();
    const journal: string[] = [];
    let maintenant = instantParis(jour, 18, 0);
    const p = creerPlanificateur({
      pools: { envoi: base.module('envoi'), menage: base.module('menage') }, envoyeur: apple.envoyeur, horloge: { maintenant: () => maintenant },
      journal: creerJournal((t) => journal.push(t)), web: { envoyeur: nav.envoyeur, adressePublique: ADRESSE_PUBLIQUE },
    });
    const envoyesAvant = await compteur('message_envoye', jour);
    await p.tic();
    await p.attendreLeWeb();
    assert.deepEqual(nav.envoyes.map((e) => e.abonnement.jetonWeb).sort(), [navs.helene.chemin, navs.paul.chemin, navs.partage.chemin].sort());
    for (const e of nav.envoyes) {
      assert.ok((MESSAGES_18H as readonly string[]).includes(e.message.notification.body), 'liste fermée (P-05)');
      assert.equal(e.message.notification.navigate, `${ADRESSE_PUBLIQUE}/jouer/`);
      const enBase = (await base.admin.query('SELECT sorte, jour::text AS jour, reponse_code FROM envoi_web WHERE id = $1', [e.message.notification.data.envoi])).rows[0];
      assert.deepEqual({ ...enBase }, { sorte: 'soir', jour, reponse_code: 201 });
      const n = [navs.helene, navs.paul, navs.partage].find((x) => x.chemin === e.abonnement.jetonWeb);
      assert.deepEqual({ p256dh: e.abonnement.p256dh, auth: e.abonnement.auth }, n?.cles, 'les clés de ce navigateur');
    }
    assert.ok(!apple.envoyes.some((e) => e.jeton === zoe.jeton), 'Zoé l’a coupé, pour Apple aussi');
    assert.equal(await compteur('message_envoye', jour), envoyesAvant + apple.envoyes.length + 3);
    // Jamais deux fois, même à la minute suivante.
    maintenant = instantParis(jour, 18, 1);
    await p.tic();
    await p.attendreLeWeb();
    assert.equal(nav.envoyes.length, 3);
    const l = lignes(journal);
    assert.equal(l.filter((x) => x.detail === 'creneau web').length, 3);
    assert.deepEqual(l.filter((x) => x.detail === 'soir web fini').map((x) => x.nombre), [3]);
    assert.ok(!journal.join('\n').includes(navs.helene.chemin) && !journal.join('\n').includes('W7Q2'), 'ni chemin ni pseudo au journal');
    // La suite : Hélène, Paul, et le navigateur partagé de Léa et Inès.
    await base.admin.query('DELETE FROM message_coupe WHERE joueur_id = $1', [zoe.id]);
    await base.admin.query('DELETE FROM abonnement_web WHERE joueur_id = $1', [zoe.id]);
  });

  test('C8 : un service web qui ne répond pas ne retarde jamais la file d’Apple ; une seule file web à la fois', async () => {
    const jour = '2027-02-11';
    const apple = fauxApple();
    let liberer: () => void = () => {};
    const attente = new Promise<void>((r) => { liberer = r; });
    const nav = fauxWeb(async () => { await attente; return { statut: 201, raison: null, retirer: false }; });
    let maintenant = instantParis(jour, 18, 0);
    const p = creerPlanificateur({
      pools: { envoi: base.module('envoi'), menage: base.module('menage') }, envoyeur: apple.envoyeur, horloge: { maintenant: () => maintenant },
      journal: creerJournal(() => {}), web: { envoyeur: nav.envoyeur, adressePublique: ADRESSE_PUBLIQUE },
    });
    await p.tic();
    assert.ok(apple.envoyes.length >= 5, 'Apple a fini, le web attend encore');
    // Attendre que les envois web aient commencé.
    for (let i = 0; i < 100 && nav.envoyes.length < 3; i++) await new Promise((r) => setTimeout(r, 10));
    assert.equal(nav.envoyes.length, 3);
    maintenant = instantParis(jour, 18, 1);
    await p.tic();
    assert.equal(nav.envoyes.length, 3, 'pas de seconde file');
    liberer();
    await p.attendreLeWeb();
    assert.equal((await base.admin.query("SELECT 1 FROM envoi_web WHERE jour = $1 AND sorte = 'soir' AND reponse_code = 201", [jour])).rowCount, 3);
  });

  test('C7, C8 : un abonnement que le service déclare inconnu ou expiré (404, 410) est retiré, et rien n’est compté pour lui', async () => {
    const [helene, paul] = [J.helene, J.paul] as [Joueur, Joueur];
    const jour = '2027-02-12';
    const cheminsRetires = new Set((await base.admin.query<{ jeton_web: string }>('SELECT jeton_web FROM abonnement_web WHERE joueur_id = ANY($1)', [[helene.id, paul.id]])).rows.map((r) => r.jeton_web));
    assert.equal(cheminsRetires.size, 2);
    const statuts = [404, 410];
    const nav = fauxWeb((ab) => {
      if (!cheminsRetires.has(ab.jetonWeb)) return { statut: 201, raison: null, retirer: false };
      const statut = statuts.shift() as number;
      return { statut, raison: 'refus', retirer: true };
    });
    const journal: string[] = [];
    const p = creerPlanificateur({
      pools: { envoi: base.module('envoi'), menage: base.module('menage') }, envoyeur: null, horloge: { maintenant: () => instantParis(jour, 18, 0) },
      journal: creerJournal((t) => journal.push(t)), web: { envoyeur: nav.envoyeur, adressePublique: ADRESSE_PUBLIQUE },
    });
    const avant = await compteur('message_envoye', jour);
    await p.tic();
    await p.attendreLeWeb();
    assert.equal(nav.envoyes.length, 3, 'la file web tourne même sans envoyeur Apple');
    assert.equal((await abonnementsDe(helene)).length, 0);
    assert.equal((await abonnementsDe(paul)).length, 0);
    assert.equal(await compteur('message_envoye', jour), avant + 1);
    assert.equal(lignes(journal).filter((x) => x.detail === 'abonnement web retire').length, 2);
  });

  test('C8 : l’annonce d’arrivée part aussi vers les navigateurs de l’invitant ; 410 retire ; sans envoyeur web, rien', async () => {
    const helene = J.helene as Joueur;
    const nav = fauxNavigateur();
    assert.equal((await abonner(helene, nav)).statut, 200);
    const apple = fauxApple();
    const statuts: number[] = [201, 410];
    const webFaux = fauxWeb(() => {
      const statut = statuts.shift() as number;
      return { statut, raison: statut === 201 ? null : 'refus', retirer: statut === 410 };
    });
    const journal: string[] = [];
    const cercles = avecSaRevelation(creerCercles, {
      pools: { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') },
      config: w.config, verificateur: null, journal: creerJournal((t) => journal.push(t)), envoyeur: apple.envoyeur, envoyeurWeb: webFaux.envoyeur,
      gardeDesBadges: null, estCoupe: () => false,
    });
    const texte = 'Paul-W7Q2 a relevé ton défi.';
    await cercles.arrivee.envoyer({ invitant: helene.id, texte }, MERCREDI_11H);
    assert.equal(apple.envoyes.length, 1);
    assert.equal(webFaux.envoyes.length, 1);
    const m = webFaux.envoyes[0]?.message;
    assert.equal(m?.notification.body, texte);
    assert.equal(m?.notification.navigate, `${ADRESSE_PUBLIQUE}/jouer/`);
    const envoi = (await base.admin.query('SELECT sorte, reponse_code FROM envoi_web WHERE id = $1', [m?.notification.data.envoi])).rows[0];
    assert.deepEqual({ ...envoi }, { sorte: 'arrivee', reponse_code: 201 });
    assert.equal(lignes(journal).filter((l) => l.detail === 'arrivee web').length, 1);
    // La réception de l'annonce : notée, jamais comptée (seul le message de 18h l'est).
    const avant = await compteur('message_recu', '2027-02-10');
    assert.equal((await w.demande('POST', '/api/recu', { origine: ADRESSE_PUBLIQUE, corps: { envoi: m?.notification.data.envoi } })).statut, 204);
    assert.notEqual((await base.admin.query('SELECT recu_a FROM envoi_web WHERE id = $1', [m?.notification.data.envoi])).rows[0]?.recu_a, null);
    assert.equal(await compteur('message_recu', '2027-02-10'), avant);
    // 410 : retiré.
    await cercles.arrivee.envoyer({ invitant: helene.id, texte }, MERCREDI_11H);
    assert.equal((await abonnementsDe(helene)).length, 0);
    assert.equal(lignes(journal).filter((l) => l.detail === 'abonnement web retire').length, 1);
    // Sans envoyeur web : rien ne part par le web.
    assert.equal((await abonner(helene, fauxNavigateur())).statut, 200);
    const cerclesSansWeb = avecSaRevelation(creerCercles, {
      pools: { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') },
      config: w.config, verificateur: null, journal: creerJournal(() => {}), envoyeur: apple.envoyeur, gardeDesBadges: null, estCoupe: () => false,
    });
    await cerclesSansWeb.arrivee.envoyer({ invitant: helene.id, texte }, MERCREDI_11H);
    // Réglage éteint, même avec un envoyeur web (une retouche du câblage) : rien ne part par le web (revue de la fusion,
    // constat 3).
    const eteintAvecEnvoyeur = fauxWeb();
    const cerclesEteints = avecSaRevelation(creerCercles, {
      pools: { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') },
      config: absent.config, verificateur: null, journal: creerJournal(() => {}), envoyeur: apple.envoyeur, envoyeurWeb: eteintAvecEnvoyeur.envoyeur,
      gardeDesBadges: null, estCoupe: () => false,
    });
    await cerclesEteints.arrivee.envoyer({ invitant: helene.id, texte }, MERCREDI_11H);
    assert.equal(eteintAvecEnvoyeur.envoyes.length, 0);
    assert.equal(apple.envoyes.length, 4, 'Apple, chaque fois');
    assert.equal((await base.admin.query("SELECT 1 FROM envoi_web WHERE sorte = 'arrivee'")).rowCount, 0,
      'les deux premières sont parties avec leur abonnement ; aucune sans envoyeur web');
  });

  test('C8 : la réception signalée par la page (service worker) compte « message reçu » une fois, au nom du joueur', async () => {
    const helene = J.helene as Joueur;
    const [ab] = await abonnementsDe(helene);
    assert.ok(ab);
    const envoi = randomUUID();
    const jour = '2027-02-09';
    await base.admin.query("INSERT INTO envoi_web (id, abonnement_web_id, sorte, jour, envoye_a, reponse_code) VALUES ($1, $2, 'soir', $3, $4, 201)",
      [envoi, ab.id, jour, instantParis(jour, 18, 0)]);
    const avant = await compteur('message_recu', jour);
    for (let i = 0; i < 2; i++) {
      const r = await w.demande('POST', '/api/recu', { origine: ADRESSE_PUBLIQUE, corps: { envoi } });
      assert.deepEqual([r.statut, r.texte], [204, '']);
    }
    assert.equal(await compteur('message_recu', jour), avant + 1, 'une fois');
    assert.notEqual((await base.admin.query('SELECT recu_a FROM envoi_web WHERE id = $1', [envoi])).rows[0]?.recu_a, null);
    // Un numéro inconnu : 204 aussi, rien ne change.
    assert.equal((await w.demande('POST', '/api/recu', { origine: ADRESSE_PUBLIQUE, corps: { envoi: randomUUID() } })).statut, 204);
    assert.equal(await compteur('message_recu', jour), avant + 1);
  });

  test('C8 : le fichier du joueur montre son navigateur abonné et ses envois par le web', async () => {
    const helene = J.helene as Joueur;
    const r = await web(w, 'GET', '/api/reglages/donnees', { joueur: helene });
    assert.equal(r.statut, 200, r.texte);
    const f = JSON.parse(r.json.donnees.contenu as string);
    assert.equal(f.appareils.filter((a: { message_de_18h_abonne: boolean }) => a.message_de_18h_abonne).length, 2, 'l’iPhone et le navigateur');
    assert.ok(f.envois_du_message.some((e: { jour: string; sorte: string }) => e.jour === '2027-02-09' && e.sorte === 'message de 18h'));
    assert.ok(!r.texte.includes('fcm.googleapis.com') && !r.texte.includes((await abonnementsDe(helene))[0]?.jeton_web ?? '§'), 'ni adresse ni clé');
  });

  // --- C9 : la page des clés, le démarrage -----------------------------------------------------------------------------

  test('C9 : `/preparer-message` n’existe que porte allumée et clés absentes ; servie avec sa règle de chargement', async () => {
    const r = await sansCles.demande('GET', '/preparer-message', { origine: null });
    assert.equal(r.statut, 200);
    assert.equal(r.texte, pagePreparerMessage().toString('utf8'));
    assert.equal(r.entetes['content-security-policy'], CSP_PREPARER_MESSAGE);
    assert.equal(r.entetes['cache-control'], 'no-store');
    assert.ok(lignes(sansCles).some((l) => l.route === 'GET /preparer-message'));
    assert.equal((await sansCles.demande('GET', '/preparer-message?x', { origine: null })).statut, 404);
    assert.equal((await w.demande('GET', '/preparer-message', { origine: null })).statut, 404, 'les clés posées : elle n’existe plus');
    assert.ok(!r.texte.includes(vapid.publique));
  });

  // --- C10, C11 --------------------------------------------------------------------------------------------------------

  test('C10 : la page d’invitation porte la marque de la porte web ; C11 : pas de lien de créateur dans le navigateur', async () => {
    const invitation = await w.demande('GET', '/invitation', { origine: null });
    assert.equal(invitation.statut, 200);
    assert.equal(invitation.texte.split(MARQUE_PORTE_WEB).length, 2);
    const script = await w.demande('GET', '/pages/porte-web.js', { origine: null });
    assert.deepEqual([script.statut, script.entetes['content-type']], [200, 'text/javascript; charset=utf-8']);
    const creer = await web(w, 'POST', '/api/creer');
    assert.deepEqual([creer.statut, creer.json.erreur], [409, 'etape_incorrecte']);
    const parApp = await app(w, 'POST', '/api/creer');
    assert.equal(parApp.statut, 200, parApp.texte);
  });

  // --- Le ménage -------------------------------------------------------------------------------------------------------

  test('le ménage efface les envois par le web de plus de 7 jours, et les compte avec ceux d’Apple', async () => {
    const helene = J.helene as Joueur;
    const [ab] = await abonnementsDe(helene);
    assert.ok(ab);
    const instant = instantParis('2027-02-20', 5, 0);
    const vieux = randomUUID();
    const recent = randomUUID();
    await base.admin.query(`INSERT INTO envoi_web (id, abonnement_web_id, sorte, jour, envoye_a) VALUES
      ($1, $3, 'soir', '2027-02-12', $4), ($2, $3, 'soir', '2027-02-18', $5)`,
    [vieux, recent, ab.id, instantParis('2027-02-12', 18, 0), instantParis('2027-02-18', 18, 0)]);
    const bilan = await passerLeMenage(base.module('menage'), instant);
    assert.ok(bilan.envois >= 1);
    assert.equal((await base.admin.query('SELECT 1 FROM envoi_web WHERE id = $1', [vieux])).rowCount, 0);
    assert.equal((await base.admin.query('SELECT 1 FROM envoi_web WHERE id = $1', [recent])).rowCount, 1);
  });
});

// --- Le démarrage (C5, C9) : le vrai processus, avec une base injoignable ------------------------------------------------

/** Lance le serveur avec ces réglages, jusqu'à ce qu'il s'arrête (la base est injoignable). */
async function demarrer(reglages: Record<string, string>): Promise<{ sortie: string; lignes: Ligne[] }> {
  const enfant = spawn(process.execPath, [PRINCIPAL], {
    env: {
      PATH: process.env.PATH ?? '', DATABASE_URL: 'postgresql://inutile@127.0.0.1:1/inutile', PORT: '0',
      SECRET_SESSION: b64url(randomBytes(32)), CLE_REPONSES: b64url(randomBytes(32)), CLE_IDENTITES: b64url(randomBytes(32)), ...reglages,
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
const nommeesVapid = (l: Ligne[]) => l.flatMap((x) => (x.manquants ?? []).filter((n) => n.startsWith('VAPID_')));

test('C9, règle 0 : au démarrage, VOIE_WEB=oui sans les clés les nomme ; avec, rien ; éteint, jamais ; aucune valeur au journal', async () => {
  const p = tirerClesVapid();
  assert.deepEqual(nommeesVapid((await demarrer({ VOIE_WEB: 'oui' })).lignes).sort(), ['VAPID_CLE_PRIVEE', 'VAPID_CLE_PUBLIQUE']);
  const avec = await demarrer({ VOIE_WEB: 'oui', VAPID_CLE_PUBLIQUE: p.publique, VAPID_CLE_PRIVEE: p.privee });
  assert.deepEqual(nommeesVapid(avec.lignes), []);
  assert.ok(!avec.sortie.includes(p.privee) && !avec.sortie.includes(p.publique), 'aucune clé au journal');
  for (const r of [{}, { VOIE_WEB: 'non' }, { VAPID_CLE_PUBLIQUE: 'illisible' }] as Record<string, string>[]) {
    const eteint = await demarrer(r);
    assert.deepEqual(nommeesVapid(eteint.lignes), [], JSON.stringify(r));
  }
});

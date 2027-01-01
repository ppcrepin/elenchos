// La coupure en un geste, sans base (D-102 ; CONTRAT.md, partie 13 ; src/serveur/coupure.ts ; rapport
// docs/etape-6/rapports/coupure-en-un-geste.md, « La vérification », point 1). Sans base : ce fichier tourne aussi dans
// `npm run build`, chez Scalingo, avant chaque installation ; s'il échoue, l'installation échoue et l'ancienne version
// continue. La ligne d'état est tenue par une fausse base en mémoire, qui répond aux trois requêtes de coupure.ts.
//
// Ce qui est vérifié :
// - jeu coupé, chaque route `/api/…` et `/dev/…` du journal (la demande préalable et `POST /api/recu` compris) répond
//   503, en texte nu, avec `Retry-After`, sans `Access-Control-Allow-Origin`, sans qu'aucune route soit appelée ;
// - jeu coupé, les pages fixes, le fichier d'association et les fichiers de la porte web restent servis, octet pour
//   octet comme jeu ouvert ; le retour de Google mène à l'application (ou à la page de la porte) sans appeler la base ;
// - un faux jeton, un corps mal formé, une autre origine sont refusés ; aucun jeton ni empreinte n'entre au journal ;
// - couper puis rouvrir par le lien : l'état, l'heure, le journal, le planificateur ; une fois rouvert, tout redevient
//   normal ;
// - règle 0 : jeu ouvert, le serveur répond octet pour octet comme le serveur sans coupure ;
// - la relecture : toutes les 10 secondes ; la base en panne, le dernier état tient ; avant la première lecture, coupé ;
//   une relecture partie avant un changement ne le défait pas ;
// - le planificateur arrêté puis relancé pendant un tour ne fait jamais deux boucles ;
// - le limiteur : un jeton juste n'est jamais refusé ; les refus ont leurs seaux, à part de ceux des joueurs
//   (revue de code de la coupure, constat 2) ;
// - 18h : coupé pendant la lecture du texte du soir, rien ne part ; coupé entre un verrou et son envoi, rien ne part, et
//   l'envoi retenu part à la réouverture, sous son verrou, une fois (revue de code de la coupure, constat 1) ;
// - le matin : coupé pendant les titres, ni ménage, ni compte des jours, ni démonstration ne commencent ; coupé pendant
//   le compte des jours, la démonstration ne commence pas ; rouvert, ce qui reste tourne (revue de code de
//   l'intégration 1, constat 3).

import assert from 'node:assert/strict';
import { generateKeyPairSync, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import http from 'node:http';
import net, { type AddressInfo } from 'node:net';
import { join } from 'node:path';
import { test } from 'node:test';
import type pg from 'pg';
import type { EnvoyeurApns } from '../../src/serveur/apns.ts';
import { lireConfig } from '../../src/serveur/config.ts';
import {
  CHEMIN_COUPURE, creerCoupure, DELAI_ECRITURE_COUPURE_MS, DELAI_GESTE_COUPURE_MS, DELAI_REQUETE_COUPURE_MS, empreinteDuLienDeCoupure, heureDeLaCoupure, lienDeCoupureValable, MOTS_COUPURE,
  PERIODE_RELECTURE_MS, phraseDeLaCoupure, type Coupure,
} from '../../src/serveur/coupure.ts';
import { b64url, jetonAuHasard } from '../../src/serveur/crypto.ts';
import { horlogeReglable, instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal, ROUTES } from '../../src/serveur/journal.ts';
import type { EnvoyeurWeb } from '../../src/serveur/message-web.ts';
import { creerPages, CSP_INVITATION } from '../../src/serveur/pages.ts';
import { typographier } from '../../src/serveur/phrases.ts';
import { creerPlanificateur, type Minuteur } from '../../src/serveur/planificateur.ts';
import { creerPorteWeb } from '../../src/serveur/porte-web.ts';
import { DOSSIER_PAGES } from '../../src/serveur/preparation.ts';
import type { TableDesRoutes } from '../../src/serveur/routeur.ts';
import { ATTENTE_COUPURE_S, creerServeur, LIMITES, ORIGINE_APPLICATION } from '../../src/serveur/serveur.ts';

const ADRESSE = 'https://elenchos.exemple.invalid';
const MIDI = instantParis('2026-12-23', 12, 0);
const TRANSPORT = new Set(['date', 'content-length', 'connection', 'keep-alive', 'transfer-encoding']);

function env(complements: Record<string, string | undefined> = {}): NodeJS.ProcessEnv {
  const { privateKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const e: NodeJS.ProcessEnv = {
    ADRESSE_PUBLIQUE: ADRESSE, DATABASE_URL: 'postgresql://inutile@127.0.0.1:1/inutile',
    SECRET_SESSION: b64url(randomBytes(32)), CLE_REPONSES: b64url(randomBytes(32)), CLE_IDENTITES: b64url(randomBytes(32)),
    APPLE_ID_EQUIPE: 'ABCDE12345', APPLE_ID_APPLICATION: 'io.github.ppcrepin.elenchos', APPLE_ID_CLE_MESSAGES: 'KEY1234567',
    APPLE_CLE_MESSAGES: Buffer.from(privateKey.export({ type: 'pkcs8', format: 'pem' }).toString()).toString('base64'),
    FABRICATION_MINIMALE: '0', FIN_DU_TEST: '2027-03-31',
    RESPONSABLE: 'Prénom Nom-K1', RESPONSABLE_PRENOM: 'Prénom-K1', RESPONSABLE_CONTACT: 'contact-k1@exemple.invalid',
  };
  for (const [k, v] of Object.entries(complements)) {
    if (v === undefined) delete e[k];
    else e[k] = v;
  }
  return e;
}

// --- La fausse base : la seule ligne de la table `coupure` (migration 0013) ------------------------------------------

type Ligne = { coupe_depuis: Date | null; empreinte_lien: string | null };
type Requete = { text: string; values?: unknown[]; query_timeout?: number };
function fausseBase(ligne: Ligne) {
  const b = {
    ligne, panne: false, requetes: 0,
    /** Une lecture retenue : elle prend l'état au moment où elle part, et ne rend qu'à `lacher()`. */
    retenue: null as null | { lacher(): void },
    /** La base valide l'écriture, puis sa réponse se perd (seconde revue, constat C). */
    validationPerdue: false,
    /** Les lectures de la ligne, et une panne des seules écritures (troisième revue, constat 2). */
    lectures: 0,
    ecriturePanne: false,
    /** Les écritures : chacune dans sa transaction, sous le délai de la base ; une connexion cassée n'est jamais reprise. */
    transactions: [] as { requetes: string[]; fin: 'validee' | 'cassee' | 'rendue' | null }[],
    pool: null as unknown as Pick<pg.Pool, 'query' | 'connect'>,
  };
  const rendre = (rows: Ligne[]) => ({ rows, rowCount: rows.length }) as unknown as pg.QueryResult;
  /** Chaque requête de la coupure porte son délai (constat 4 de la revue). */
  const verifier = (q: Requete) => {
    if (q.query_timeout !== DELAI_REQUETE_COUPURE_MS) throw new Error('requête sans délai');
    b.requetes += 1;
    if (b.panne) throw Object.assign(new Error('base muette'), { code: '57P01' });
  };
  /** Les deux écritures, sur une copie de la ligne : rien ne change avant la validation. */
  const changer = (texte: string, valeurs: unknown[], copie: Ligne): Ligne[] => {
    if (texte.startsWith('UPDATE coupure SET coupe_depuis = coalesce(coupe_depuis, $1) WHERE empreinte_lien = $2')) {
      if (valeurs[1] !== copie.empreinte_lien) return [];
      copie.coupe_depuis ??= valeurs[0] as Date;
      return [{ ...copie }];
    }
    if (texte.startsWith('UPDATE coupure SET coupe_depuis = NULL WHERE empreinte_lien = $1')) {
      if (valeurs[0] !== copie.empreinte_lien) return [];
      copie.coupe_depuis = null;
      return [{ ...copie }];
    }
    throw new Error('requête inattendue');
  };
  b.pool = {
    query: (async (q: Requete) => {
      verifier(q);
      if (q.text.startsWith('SELECT coupe_depuis, empreinte_lien FROM coupure')) {
        b.lectures += 1;
        const vue = { ...b.ligne };
        if (b.retenue === null) return rendre([vue]);
        return new Promise((r) => { b.retenue = { lacher: () => r(rendre([vue])) }; });
      }
      throw new Error(q.text.startsWith('UPDATE') ? 'écriture hors transaction' : 'requête inattendue');
    }) as unknown as Pick<pg.Pool, 'query'>['query'],
    connect: (async () => {
      const t = { requetes: [] as string[], fin: null as 'validee' | 'cassee' | 'rendue' | null };
      b.transactions.push(t);
      let copie: Ligne | null = null;
      return {
        query: async (q: Requete) => {
          if (t.fin !== null) throw new Error('connexion rendue');
          verifier(q);
          if (b.ecriturePanne) throw Object.assign(new Error('écriture impossible'), { code: '57P01' });
          t.requetes.push(q.text);
          if (q.text === 'BEGIN') { copie = { ...b.ligne }; return rendre([]); }
          if (copie === null) throw new Error('hors transaction');
          if (q.text === `SET LOCAL statement_timeout = ${DELAI_ECRITURE_COUPURE_MS}`) return rendre([]);
          if (q.text === 'COMMIT') {
            Object.assign(b.ligne, copie);
            if (b.validationPerdue) throw Object.assign(new Error('Query read timeout'), {});
            return rendre([]);
          }
          if (t.requetes[1] !== `SET LOCAL statement_timeout = ${DELAI_ECRITURE_COUPURE_MS}`) throw new Error('écriture sans délai côté base');
          return rendre(changer(q.text, q.values ?? [], copie));
        },
        release: (casse?: Error | boolean) => { t.fin = casse ? 'cassee' : t.requetes.at(-1) === 'COMMIT' ? 'validee' : 'rendue'; },
      };
    }) as unknown as Pick<pg.Pool, 'connect'>['connect'],
  };
  return b;
}

/** Un minuteur qu'on fait avancer à la main : il garde les attentes en cours. */
function minuteurAMain() {
  const attentes = new Set<{ ms: number; suite: () => void }>();
  const m: Minuteur & { attentes: typeof attentes; toutLacher(): void } = {
    attentes,
    attendre(ms, suite) {
      const a = { ms, suite };
      attentes.add(a);
      return { annuler: () => { attentes.delete(a); } };
    },
    toutLacher() {
      const maintenant = [...attentes];
      attentes.clear();
      for (const a of maintenant) a.suite();
    },
  };
  return m;
}

const fauxPlanificateur = () => {
  const p = { demarrages: 0, arrets: 0, demarrer() { p.demarrages += 1; }, arreter() { p.arrets += 1; } };
  return p;
};

// --- Le serveur, sans base ------------------------------------------------------------------------------------------

const ROUTES_D_ECHANGE = ROUTES.filter((r) => r.includes(' /api/') || r.includes(' /dev/'));

/** Une table où chaque route du contrat répond, sans base, et compte ses appels. */
function tableQuiCompte() {
  const appels: string[] = [];
  const table = Object.fromEntries(ROUTES_D_ECHANGE.filter((r) => r !== 'POST /api/recu').map((r) => [r, {
    lire: () => ({}),
    traiter: async () => { appels.push(r); return { donnees: { route: r } }; },
  }])) as unknown as TableDesRoutes;
  return { table, appels };
}

type Rep = { statut: number; entetes: Record<string, string>; corps: Buffer };
type Monte = {
  demande(methode: string, chemin: string, o?: { entetes?: Record<string, string>; corps?: string }): Promise<Rep>;
  journal: string[]; appels: string[]; recus: number; google: number; coupure: Coupure | null; port: number; fin(): Promise<void>;
};

async function monter(o: { base?: ReturnType<typeof fausseBase> | null; complements?: Record<string, string | undefined>; porteWeb?: boolean;
  planificateur?: ReturnType<typeof fauxPlanificateur> } = {}): Promise<Monte> {
  const e = env(o.complements);
  const config = lireConfig(e);
  const lignes: string[] = [];
  const journal = creerJournal((t) => lignes.push(t));
  const horloge = horlogeReglable(MIDI);
  const { table, appels } = tableQuiCompte();
  const etat = { recus: 0, google: 0 };
  const coupure = o.base ? creerCoupure({ pool: o.base.pool, journal, horloge, ...(o.planificateur ? { planificateur: o.planificateur } : {}) }) : null;
  if (coupure) await coupure.lire();
  const pages = await creerPages({ config, lienAppStore: null, ...(o.porteWeb ? { porteWeb: true } : {}) });
  const porteWeb = o.porteWeb ? creerPorteWeb({ config }) : undefined;
  const s = creerServeur({
    config, pools: { comptes: null as unknown as pg.Pool }, horloge, vitesse: 1, journal, table, pages,
    recu: async () => { etat.recus += 1; },
    retourGoogle: async () => { etat.google += 1; return 'elenchos://connexion#code=depuis-la-base'; },
    ...(porteWeb ? { porteWeb } : {}), ...(coupure ? { coupure } : {}),
  });
  await new Promise<void>((r) => s.listen(0, '127.0.0.1', r));
  const port = (s.address() as AddressInfo).port;
  const enLigne = e.CONTAINER !== undefined;
  const demande = (methode: string, chemin: string, x: { entetes?: Record<string, string>; corps?: string } = {}): Promise<Rep> =>
    new Promise((resoudre, rejeter) => {
      const h = { ...(enLigne ? { 'x-forwarded-proto': 'https', 'x-forwarded-for': '203.0.113.7' } : {}), ...x.entetes };
      const req = http.request({ host: '127.0.0.1', port, method: methode, path: chemin, headers: h }, (res) => {
        const morceaux: Buffer[] = [];
        res.on('data', (m: Buffer) => morceaux.push(m));
        res.on('end', () => resoudre({
          statut: res.statusCode ?? 0,
          entetes: Object.fromEntries(Object.entries(res.headers).filter(([k]) => !TRANSPORT.has(k)).map(([k, v]) => [k, String(v)])),
          corps: Buffer.concat(morceaux),
        }));
      });
      req.on('error', rejeter);
      if (x.corps !== undefined) req.write(x.corps);
      req.end();
    });
  return {
    demande, journal: lignes, appels, coupure, port,
    get recus() { return etat.recus; }, get google() { return etat.google; },
    fin: () => new Promise<void>((r) => { coupure?.arreter(); s.close(() => r()); s.closeAllConnections(); }),
  };
}

const lignesDe = (m: Monte) => m.journal.map((l) => JSON.parse(l) as Record<string, unknown>);
const derniere = (m: Monte) => lignesDe(m).at(-1) as Record<string, unknown>;
const app = { origin: ORIGINE_APPLICATION };
const json = { 'content-type': 'application/json' };
/** Un lien neuf : son jeton, et la fausse base qui en garde l'empreinte, jeu ouvert ou coupé. */
function lienEtBase(coupeDepuis: Date | null = null) {
  const jeton = jetonAuHasard();
  return { jeton, base: fausseBase({ coupe_depuis: coupeDepuis, empreinte_lien: empreinteDuLienDeCoupure(jeton) }) };
}
const poster = (m: Monte, corps: unknown, entetes: Record<string, string> = { origin: ADRESSE }) =>
  m.demande('POST', CHEMIN_COUPURE, { entetes: { ...json, ...entetes }, corps: typeof corps === 'string' ? corps : JSON.stringify(corps) });

/** Chaque demande d'échange qu'on essaie : chaque route du journal, et quelques cas de bord. */
function echanges(): [string, string, { entetes?: Record<string, string>; corps?: string }][] {
  const cas: [string, string, { entetes?: Record<string, string>; corps?: string }][] = ROUTES_D_ECHANGE.map((r) => {
    const [methode, chemin] = r.split(' ') as [string, string];
    return [methode, chemin, { entetes: { ...app, ...(methode === 'POST' ? json : {}) }, ...(methode === 'POST' ? { corps: '{}' } : {}) }];
  });
  cas.push(
    ['OPTIONS', '/api/etat', { entetes: { ...app, 'access-control-request-method': 'GET', 'access-control-request-headers': 'authorization, content-type, elenchos-fabrication' } }],
    ['POST', '/api/recu', { entetes: json, corps: '{"envoi":"00000000-0000-4000-8000-000000000000"}' }], // l'extension, sans origine
    ['GET', '/api/etat', { entetes: { origin: ADRESSE } }],
    ['GET', '/api/etat?x=1', { entetes: app }],
    ['GET', '/api/adresse-inconnue', { entetes: app }],
    ['GET', '/api/compte', { entetes: { ...app, authorization: `Bearer ${jetonAuHasard()}` } }],
    ['HEAD', '/api/etat', { entetes: app }],
    ['GET', '/api/etat', { entetes: { 'sec-fetch-site': 'same-origin', 'elenchos-porte': 'web' } }],
  );
  return cas;
}

/** Les adresses fixes, servies coupé comme ouvert. */
const FIXES = ['/', '/confidentialite', '/invitation', '/pages/pages.css', '/pages/invitation.js', '/polices/alegreya-700.woff2',
  '/polices/OFL-alegreya.txt', '/.well-known/apple-app-site-association', '/adresse-inconnue'];
const FIXES_DE_LA_PORTE = ['/jouer/', '/jouer/connexion', '/jouer/natif-web.js', '/jouer/sw.js', '/preparer-message', '/pages/porte-web.js'];

// --- Jeu coupé -------------------------------------------------------------------------------------------------------

test('jeu coupé : chaque échange (/api/, /dev/, demande préalable, réception) répond 503 en texte nu, avec Retry-After, sans Access-Control-Allow-Origin, sans appeler aucune route', async () => {
  for (const [mode, complements] of [['local', {}], ['en ligne', { CONTAINER: '1' }]] as const) {
    const { base } = lienEtBase(new Date(MIDI.getTime() - 3_600_000));
    // La porte web allumée : ses routes aussi (`POST /api/abonnement/web`, les demandes qui portent `Elenchos-Porte`).
    const m = await monter({ base, complements: { ...complements, VOIE_WEB: 'oui' }, porteWeb: true });
    try {
      const avant = base.requetes;
      for (const [methode, chemin, o] of echanges()) {
        const r = await m.demande(methode, chemin, o);
        const quoi = `${mode} : ${methode} ${chemin}`;
        assert.equal(r.statut, 503, quoi);
        assert.equal(r.entetes['content-type'], 'text/plain; charset=utf-8', quoi);
        assert.equal(r.entetes['retry-after'], String(ATTENTE_COUPURE_S), quoi);
        assert.equal(r.entetes['access-control-allow-origin'], undefined, quoi);
        assert.equal(r.entetes['cache-control'], 'no-store', quoi);
        assert.equal(r.corps.toString('utf8'), methode === 'HEAD' ? '' : 'Service indisponible.\n', quoi);
        assert.ok(!r.corps.toString('utf8').includes('{'), `${quoi} : sans la forme du contrat`);
        const l = derniere(m);
        assert.equal(l.detail, 'jeu coupe', quoi);
        assert.equal(l.statut, 503, quoi);
        const cle = `${methode} ${chemin.split('?')[0] as string}`;
        assert.equal(l.route, (ROUTES as readonly string[]).includes(cle) ? cle : '(autre)', quoi);
      }
      assert.deepEqual(m.appels, [], `${mode} : aucune route appelée`);
      assert.equal(m.recus, 0, `${mode} : aucune réception comptée`);
      assert.equal(base.requetes, avant, `${mode} : pas une requête de plus à la base`);
      assert.equal(ATTENTE_COUPURE_S, 300);
    } finally {
      await m.fin();
    }
  }
});

test('jeu coupé : les pages fixes, leurs fichiers, le fichier d’association et ceux de la porte web restent servis, octet pour octet comme jeu ouvert', async () => {
  for (const [mode, complements] of [['local', {}], ['en ligne', { CONTAINER: '1' }]] as const) {
    for (const porteWeb of [false, true]) {
      const reglages = { ...complements, ...(porteWeb ? { VOIE_WEB: 'oui' } : {}) };
      const coupe = await monter({ base: lienEtBase(MIDI).base, complements: reglages, porteWeb });
      const sans = await monter({ base: null, complements: reglages, porteWeb });
      try {
        for (const chemin of [...FIXES, ...(porteWeb ? FIXES_DE_LA_PORTE : [])]) {
          for (const methode of ['GET', 'HEAD']) {
            const [a, b] = [await coupe.demande(methode, chemin, { entetes: { 'sec-fetch-site': 'same-origin' } }), await sans.demande(methode, chemin, { entetes: { 'sec-fetch-site': 'same-origin' } })];
            const quoi = `${mode}, porte ${porteWeb ? 'allumée' : 'éteinte'} : ${methode} ${chemin}`;
            assert.deepEqual([a.statut, a.entetes, a.corps.toString('base64')], [b.statut, b.entetes, b.corps.toString('base64')], quoi);
            if (chemin !== '/adresse-inconnue' && methode === 'GET') assert.equal(a.statut, 200, quoi);
          }
        }
      } finally {
        await coupe.fin();
        await sans.fin();
      }
    }
  }
});

test('jeu coupé : le retour de Google mène à l’application, ou à la page de la porte web pour un état « web- », sans appeler la base', async () => {
  const m = await monter({ base: lienEtBase(MIDI).base, complements: { VOIE_WEB: 'oui' }, porteWeb: true });
  try {
    const formulaire = { origin: 'https://accounts.google.com', 'content-type': 'application/x-www-form-urlencoded' };
    const app_ = await m.demande('POST', '/connexion/google/retour', { entetes: formulaire, corps: 'code=x&state=abc' });
    assert.equal(app_.statut, 303);
    assert.equal(app_.entetes.location, 'elenchos://connexion');
    const web = await m.demande('POST', '/connexion/google/retour', { entetes: formulaire, corps: 'code=x&state=web-abc' });
    assert.equal(web.statut, 303);
    assert.equal(web.entetes.location, `${ADRESSE}/jouer/connexion`);
    assert.equal(m.google, 0, 'la connexion n’est jamais lue ni écrite');
    assert.equal(derniere(m).detail, 'jeu coupe');
    assert.equal(derniere(m).route, 'POST /connexion/google/retour');
  } finally {
    await m.fin();
  }
  // Témoin : jeu ouvert, le même formulaire va jusqu'à la base.
  const ouvert = await monter({ base: lienEtBase(null).base });
  try {
    const r = await ouvert.demande('POST', '/connexion/google/retour', {
      entetes: { origin: 'https://accounts.google.com', 'content-type': 'application/x-www-form-urlencoded' }, corps: 'code=x&state=abc' });
    assert.equal(r.entetes.location, 'elenchos://connexion#code=depuis-la-base');
    assert.equal(ouvert.google, 1);
  } finally {
    await ouvert.fin();
  }
});

// --- Le lien ---------------------------------------------------------------------------------------------------------

test('un faux jeton, un lien retiré, un corps mal formé ou une autre origine sont refusés ; ni le jeton ni son empreinte n’entrent jamais au journal', async () => {
  const { jeton, base } = lienEtBase(null);
  const p = fauxPlanificateur();
  const m = await monter({ base, planificateur: p });
  try {
    const faux = jetonAuHasard();
    for (const corps of [{ jeton: faux, action: 'couper' }, { jeton: faux, action: 'lire' }, { jeton: jeton.slice(1) + 'A', action: 'couper' },
      { jeton, action: 'effacer' }, { jeton: 42, action: 'couper' }, { action: 'couper' }, { jeton: `${jeton}=`, action: 'couper' },
      { jeton: null, action: 'couper' }, {}]) {
      const r = await poster(m, corps);
      assert.equal(r.statut, 403, JSON.stringify(corps));
      assert.deepEqual(JSON.parse(r.corps.toString('utf8')), { etat: 'refuse' });
      assert.deepEqual(derniere(m), { evenement: 'requete', route: 'POST /coupure', statut: 403, duree_ms: derniere(m).duree_ms, requete: derniere(m).requete, detail: 'lien de coupure refuse' });
    }
    // Une autre origine, sans origine, l'application, ou « ? » : refusés avant même de lire le lien.
    for (const [entetes, statut] of [[{ origin: 'https://ailleurs.invalid' }, 403], [{}, 403], [app, 403]] as const) {
      const r = await poster(m, { jeton, action: 'couper' }, entetes);
      assert.equal(r.statut, statut, JSON.stringify(entetes));
      assert.equal(JSON.parse(r.corps.toString('utf8')).erreur, 'origine_refusee');
    }
    assert.equal((await m.demande('POST', `${CHEMIN_COUPURE}?x=1`, { entetes: { ...json, origin: ADRESSE }, corps: JSON.stringify({ jeton, action: 'couper' }) })).statut, 400);
    assert.equal((await poster(m, 'pas du json')).statut, 400);
    assert.equal((await poster(m, [jeton, 'couper'])).statut, 400);
    assert.equal((await poster(m, '')).statut, 403, 'un corps vide : aucun lien');
    assert.equal((await m.demande('POST', CHEMIN_COUPURE, { entetes: { origin: ADRESSE, 'content-type': 'text/plain' }, corps: JSON.stringify({ jeton, action: 'couper' }) })).statut, 400);
    assert.equal(m.coupure?.estCoupe(), false, 'rien de tout cela ne coupe');
    assert.equal(p.arrets, 0);
    // Le lien retiré (`--retirer`) : le bon jeton ne vaut plus.
    base.ligne.empreinte_lien = null;
    assert.equal((await poster(m, { jeton, action: 'couper' })).statut, 403);
    assert.equal(m.coupure?.estCoupe(), false);
    // Puis un nouveau lien : l'ancien ne vaut pas, le nouveau oui.
    const nouveau = jetonAuHasard();
    base.ligne.empreinte_lien = empreinteDuLienDeCoupure(nouveau);
    assert.equal((await poster(m, { jeton, action: 'lire' })).statut, 403);
    assert.equal((await poster(m, { jeton: nouveau, action: 'lire' })).statut, 200);
    const tout = m.journal.join('');
    for (const secret of [jeton, faux, nouveau, empreinteDuLienDeCoupure(jeton), empreinteDuLienDeCoupure(nouveau)]) {
      assert.ok(!tout.includes(secret) && !tout.includes(secret.slice(0, 12)), 'un jeton ou une empreinte au journal');
    }
  } finally {
    await m.fin();
  }
  // La comparaison elle-même.
  const j = jetonAuHasard();
  assert.equal(lienDeCoupureValable(j, empreinteDuLienDeCoupure(j)), true);
  assert.equal(lienDeCoupureValable(j, null), false);
  assert.equal(lienDeCoupureValable(j, empreinteDuLienDeCoupure(jetonAuHasard())), false);
  assert.equal(lienDeCoupureValable('court', empreinteDuLienDeCoupure('court')), false);
  assert.equal(lienDeCoupureValable(j, 'pas-une-empreinte'), false);
});

test('couper puis rouvrir par le lien : l’état et son heure, le journal, le planificateur ; une fois rouvert, tout redevient normal', async () => {
  const { jeton, base } = lienEtBase(null);
  const p = fauxPlanificateur();
  const m = await monter({ base, planificateur: p });
  try {
    m.coupure?.demarrer();
    assert.equal(p.demarrages, 1, 'jeu ouvert : le planificateur démarre');
    assert.deepEqual(JSON.parse((await poster(m, { jeton, action: 'lire' })).corps.toString('utf8')), { etat: 'ouvert' });
    assert.equal((await m.demande('GET', '/api/etat', { entetes: app })).statut, 200);

    const coupe = await poster(m, { jeton, action: 'couper' });
    assert.equal(coupe.statut, 200);
    const phrase = typographier('Le jeu est coupé depuis 12 h 00.');
    assert.deepEqual(JSON.parse(coupe.corps.toString('utf8')), { etat: 'coupe', phrase });
    assert.ok(phrase.includes('12\u00a0h\u00a000'));
    assert.equal(m.coupure?.estCoupe(), true);
    assert.equal(p.arrets, 1, 'coupé : le planificateur s’arrête');
    assert.deepEqual(base.ligne.coupe_depuis, MIDI);
    assert.equal((await m.demande('GET', '/api/etat', { entetes: app })).statut, 503);
    // Couper deux fois ne change pas l'heure de la coupure.
    assert.deepEqual(JSON.parse((await poster(m, { jeton, action: 'couper' })).corps.toString('utf8')), { etat: 'coupe', phrase });
    assert.equal(p.arrets, 1);

    const rouvert = await poster(m, { jeton, action: 'rouvrir' });
    assert.deepEqual([rouvert.statut, JSON.parse(rouvert.corps.toString('utf8'))], [200, { etat: 'ouvert' }]);
    assert.equal(m.coupure?.estCoupe(), false);
    assert.equal(p.demarrages, 2, 'rouvert : le planificateur repart');
    const etat = await m.demande('GET', '/api/etat', { entetes: app });
    assert.equal(etat.statut, 200);
    assert.equal(etat.entetes['access-control-allow-origin'], ORIGINE_APPLICATION);
    assert.deepEqual(JSON.parse(etat.corps.toString('utf8')).donnees, { route: 'GET /api/etat' });
    assert.deepEqual(m.appels, ['GET /api/etat', 'GET /api/etat']);
    assert.deepEqual(lignesDe(m).filter((l) => l.evenement === 'coupure'), [
      { evenement: 'coupure', detail: 'jeu coupe' }, { evenement: 'coupure', detail: 'jeu rouvert' },
    ]);
  } finally {
    await m.fin();
  }
});

test('l’heure de la coupure : « 21 h 04 » le jour même, la date un autre jour, l’année une autre année (heure de Paris)', () => {
  const coupe = instantParis('2026-12-23', 21, 4);
  assert.equal(heureDeLaCoupure(coupe, instantParis('2026-12-23', 23, 59)), '21 h 04');
  assert.equal(heureDeLaCoupure(coupe, instantParis('2026-12-24', 0, 1)), 'le 23 décembre à 21 h 04');
  assert.equal(heureDeLaCoupure(instantParis('2027-01-01', 9, 30), instantParis('2027-01-02', 9, 0)), 'le 1er janvier à 9 h 30');
  assert.equal(heureDeLaCoupure(coupe, instantParis('2027-01-02', 9, 0)), 'le 23 décembre 2026 à 21 h 04');
  // L'été : Paris à UTC+2.
  assert.equal(heureDeLaCoupure(new Date('2027-07-14T06:05:00Z'), new Date('2027-07-14T10:00:00Z')), '8 h 05');
  assert.equal(phraseDeLaCoupure(coupe, coupe), 'Le jeu est coupé depuis 21\u00a0h\u00a004.');
});

test('la page /coupure : fixe, ses mots et leur ordre, sa règle de chargement ; son script et sa feuille ; rien d’elle sans la coupure', async () => {
  const { base } = lienEtBase(null);
  for (const coupee of [false, true]) {
    if (coupee) base.ligne.coupe_depuis = MIDI;
    const m = await monter({ base });
    try {
      const page = await m.demande('GET', CHEMIN_COUPURE);
      assert.equal(page.statut, 200);
      assert.equal(page.entetes['content-security-policy'], CSP_INVITATION);
      assert.equal(page.entetes['content-type'], 'text/html; charset=utf-8');
      assert.equal(page.entetes['cache-control'], 'no-store');
      assert.equal(page.entetes['referrer-policy'], 'no-referrer');
      const html = page.corps.toString('utf8');
      for (const mot of Object.values(MOTS_COUPURE)) {
        if (mot.includes('{')) continue; // l'heure arrive par l'échange
        assert.ok(html.includes(typographier(mot).replace(/'/g, '&#39;')), mot);
      }
      // L'ordre d'UX (coupure-mots-ux.md, réponses 1 et 2) : « Un instant… » d'abord, seul visible ; la condition
      // au-dessus du lien ; la question, cachée, après lui ; l'erreur sur trois lignes ; les états dans une zone annoncée.
      const place = (mot: string) => html.indexOf(typographier(mot));
      const ordre = [MOTS_COUPURE.attente, MOTS_COUPURE.ouvert, MOTS_COUPURE.couper, MOTS_COUPURE.ouvertSuite, MOTS_COUPURE.coupeSuite,
        MOTS_COUPURE.rouvrir, MOTS_COUPURE.rouvrirQuestion, MOTS_COUPURE.rouvrirOui, MOTS_COUPURE.rouvrirNon, MOTS_COUPURE.refuse,
        MOTS_COUPURE.refuseReessayer, MOTS_COUPURE.refuseSecours].map(place);
      assert.deepEqual(ordre, [...ordre].sort((x, y) => x - y), 'l’ordre des mots dans la page');
      assert.ok(html.includes('<div id="etats" aria-live="polite">\n<div id="attente">\n'), '« Un instant… » visible d’abord');
      for (const id of ['ouvert', 'coupe', 'confirmation', 'refuse']) assert.ok(html.includes(`<div id="${id}" hidden>`), id);
      assert.ok(html.includes('<script src="/pages/coupure.js" defer></script>'));
      assert.equal(derniere(m).route, 'GET /coupure');
      // Même page, jeu coupé ou non : elle ne dit rien d'elle-même ; l'état arrive par l'échange.
      assert.equal((await m.demande('GET', `${CHEMIN_COUPURE}?apercu=1`)).corps.toString('base64'), page.corps.toString('base64'));
      const tete = await m.demande('HEAD', CHEMIN_COUPURE);
      assert.deepEqual([tete.statut, tete.corps.length], [200, 0]);
      for (const f of ['coupure.js', 'coupure.css']) {
        const r = await m.demande('GET', `/pages/${f}`);
        assert.equal(r.statut, 200, f);
        assert.deepEqual(r.corps, readFileSync(join(DOSSIER_PAGES, f)), f);
        assert.equal(derniere(m).route, 'GET (fichier)');
      }
      // La confirmation est dans la page, jamais dans une fenêtre du système.
      assert.doesNotMatch(readFileSync(join(DOSSIER_PAGES, 'coupure.js'), 'utf8').replace(/^\s*\/\/.*$/gm, ''), /\b(confirm|alert|prompt)\s*\(/);
    } finally {
      await m.fin();
    }
  }
  // Sans coupure montée : des adresses inconnues, comme avant.
  const sans = await monter({ base: null });
  try {
    for (const [methode, chemin] of [['GET', CHEMIN_COUPURE], ['POST', CHEMIN_COUPURE], ['GET', '/pages/coupure.js'], ['GET', '/pages/coupure.css']]) {
      const r = await sans.demande(methode as string, chemin as string, { entetes: { origin: ADRESSE } });
      assert.equal(r.statut, 404, `${methode} ${chemin}`);
      assert.equal(derniere(sans).route, '(autre)', `${methode} ${chemin}`);
    }
  } finally {
    await sans.fin();
  }
});

// --- Règle 0 ---------------------------------------------------------------------------------------------------------

test('règle 0 : jeu ouvert, chaque réponse est celle du serveur sans coupure, octet pour octet, et le journal dit la même chose', async () => {
  for (const [mode, complements] of [['local', {}], ['en ligne', { CONTAINER: '1' }]] as const) {
    for (const porteWeb of [false, true]) {
      const reglages = { ...complements, ...(porteWeb ? { VOIE_WEB: 'oui' } : {}) };
      const ouvert = await monter({ base: lienEtBase(null).base, complements: reglages, porteWeb });
      const sans = await monter({ base: null, complements: reglages, porteWeb });
      try {
        const cas: [string, string, { entetes?: Record<string, string>; corps?: string }][] = [
          ...echanges(),
          ...[...FIXES, ...FIXES_DE_LA_PORTE].map((c): [string, string, object] => ['GET', c, { entetes: { 'sec-fetch-site': 'same-origin' } }]),
          ['POST', '/connexion/google/retour', { entetes: { origin: 'https://accounts.google.com', 'content-type': 'application/x-www-form-urlencoded' }, corps: 'code=x&state=web-abc' }],
          ['GET', '/jouer/connexion?x=1', {}],
        ];
        for (const [methode, chemin, o] of cas) {
          const a = await ouvert.demande(methode, chemin, o);
          const b = await sans.demande(methode, chemin, o);
          const quoi = `${mode}, porte ${porteWeb ? 'allumée' : 'éteinte'} : ${methode} ${chemin}`;
          assert.deepEqual([a.statut, a.entetes, a.corps.toString('base64')], [b.statut, b.entetes, b.corps.toString('base64')], quoi);
          const sansBruit = (l: Record<string, unknown>) => ({ ...l, duree_ms: 0, requete: '' });
          assert.deepEqual(sansBruit(derniere(ouvert)), sansBruit(derniere(sans)), quoi);
        }
        assert.deepEqual(ouvert.appels, sans.appels);
        assert.equal(ouvert.recus, sans.recus);
        assert.equal(ouvert.google, sans.google);
        assert.ok(!ouvert.journal.some((l) => l.includes('"coupure"')), 'jeu ouvert : rien de la coupure au journal');
      } finally {
        await ouvert.fin();
        await sans.fin();
      }
    }
  }
});

// --- La relecture ----------------------------------------------------------------------------------------------------

test('la relecture : toutes les 10 secondes ; un changement fait par un autre serveur coupe et arrête le planificateur ; la base en panne, le dernier état tient', async () => {
  assert.equal(PERIODE_RELECTURE_MS, 10_000);
  const { base } = lienEtBase(null);
  const minuteur = minuteurAMain();
  const lignes: string[] = [];
  const p = fauxPlanificateur();
  const c = creerCoupure({ pool: base.pool, journal: creerJournal((t) => lignes.push(t)), horloge: horlogeReglable(MIDI), planificateur: p, minuteur });
  await c.lire();
  c.demarrer();
  assert.deepEqual([...minuteur.attentes].map((a) => a.ms), [10_000], 'par défaut, 10 secondes');
  assert.equal(p.demarrages, 1);
  const tour = async () => { minuteur.toutLacher(); await new Promise((r) => setImmediate(r)); await new Promise((r) => setImmediate(r)); };
  // Un autre serveur coupe : celui-ci le voit au tour suivant.
  base.ligne.coupe_depuis = MIDI;
  await tour();
  assert.equal(c.estCoupe(), true);
  assert.equal(p.arrets, 1);
  assert.equal(minuteur.attentes.size, 1, 'la relecture continue, une seule à la fois');
  // La base ne répond plus : le jeu reste coupé, une seule ligne au journal pour toute la panne.
  base.panne = true;
  await tour();
  await tour();
  await tour();
  assert.equal(c.estCoupe(), true);
  assert.equal(p.demarrages, 1);
  assert.equal(lignes.filter((l) => l.includes('"erreur"')).length, 1, lignes.join(''));
  // Rouverte par un autre serveur pendant la panne : vu au retour de la base, et le planificateur repart.
  base.ligne.coupe_depuis = null;
  base.panne = false;
  await tour();
  assert.equal(c.estCoupe(), false);
  assert.equal(p.demarrages, 2);
  // Jeu ouvert et base en panne : le jeu reste ouvert (le dernier état connu tient, dans les deux sens).
  base.panne = true;
  await tour();
  assert.equal(c.estCoupe(), false);
  assert.deepEqual(lignes.map((l) => JSON.parse(l)).filter((l) => l.detail !== undefined), [
    { evenement: 'coupure', detail: 'jeu coupe' }, { evenement: 'coupure', detail: 'jeu rouvert' },
  ]);
  // Arrêtée, plus de relecture.
  c.arreter();
  assert.equal(minuteur.attentes.size, 0);
  // Arrêtée puis relancée pendant une relecture : une seule boucle.
  base.panne = false;
  c.demarrer();
  minuteur.toutLacher(); // une relecture part
  c.arreter();
  c.demarrer();
  await tour();
  assert.equal(minuteur.attentes.size, 1, 'une seule boucle');
  c.arreter();
});

test('avant la première lecture, le jeu compte pour coupé ; une première lecture qui échoue lève (le serveur ne démarre pas)', async () => {
  const { base } = lienEtBase(null);
  const c = creerCoupure({ pool: base.pool, journal: creerJournal(() => {}), horloge: horlogeReglable(MIDI) });
  assert.equal(c.estCoupe(), true);
  base.panne = true;
  await assert.rejects(c.lire());
  assert.equal(c.estCoupe(), true);
  base.panne = false;
  await c.lire();
  assert.equal(c.estCoupe(), false);
  // Une table vide (la ligne effacée à la main) : une erreur, jamais « ouvert ».
  const vide = creerCoupure({ pool: { query: (async () => ({ rows: [], rowCount: 0 })) as unknown as Pick<pg.Pool, 'query'>['query'], connect: base.pool.connect },
    journal: creerJournal(() => {}), horloge: horlogeReglable(MIDI) });
  await assert.rejects(vide.lire());
  assert.equal(vide.estCoupe(), true);
});

test('les deux gestes passent chacun dans une transaction, sous le délai de la base ; un geste dont la réponse se perd après la validation : une relecture part aussitôt (seconde revue, constat C)', async () => {
  assert.ok(DELAI_ECRITURE_COUPURE_MS < DELAI_REQUETE_COUPURE_MS, 'la base abandonne avant le client');
  const { jeton, base } = lienEtBase(null);
  const p = fauxPlanificateur();
  const minuteur = minuteurAMain();
  const c = creerCoupure({ pool: base.pool, journal: creerJournal(() => {}), horloge: horlogeReglable(MIDI), planificateur: p, minuteur });
  await c.lire();
  c.demarrer();
  assert.equal((await c.traiter({ jeton, action: 'couper' })).statut, 200);
  assert.equal((await c.traiter({ jeton, action: 'rouvrir' })).statut, 200);
  const SET = `SET LOCAL statement_timeout = ${DELAI_ECRITURE_COUPURE_MS}`;
  assert.deepEqual(base.transactions.map((t) => [t.requetes.length, t.requetes[0], t.requetes[1], t.requetes[3], t.fin]),
    [[4, 'BEGIN', SET, 'COMMIT', 'validee'], [4, 'BEGIN', SET, 'COMMIT', 'validee']]);
  // La base valide « couper », puis sa réponse se perd : la page dira « Ce lien n'a pas marché. ».
  base.validationPerdue = true;
  const lectures = base.requetes;
  await assert.rejects(c.traiter({ jeton, action: 'couper' }), /Query read timeout/);
  base.validationPerdue = false;
  assert.equal(base.transactions.at(-1)?.fin, 'cassee', 'la connexion est fermée, jamais rendue au pool');
  assert.notEqual(base.ligne.coupe_depuis, null, 'la base a coupé');
  // La relecture part aussitôt, sans que le minuteur des 10 secondes n'avance.
  for (let i = 0; i < 20 && !c.estCoupe(); i += 1) await new Promise((r) => setImmediate(r));
  assert.equal(c.estCoupe(), true, 'ce serveur le voit tout de suite');
  assert.equal(p.arrets, 2);
  assert.equal(base.requetes - lectures, 1 + 4 + 1, 'la lecture du geste, sa transaction, puis la relecture');
  // Un geste refusé ne relance pas de relecture ; une lecture qui échoue non plus.
  base.panne = true;
  await assert.rejects(c.traiter({ jeton, action: 'lire' }));
  base.panne = false;
  const avant = base.requetes;
  for (let i = 0; i < 5; i += 1) await new Promise((r) => setImmediate(r));
  assert.equal(base.requetes, avant);
  c.arreter();
});

/** La fausse base, ralentie : `ms` par aller-retour, lectures et requêtes de la transaction comprises. */
function ralentie(base: ReturnType<typeof fausseBase>, ms: number) {
  const lent = () => new Promise((r) => setTimeout(r, ms));
  type Client = { query(q: unknown): Promise<unknown>; release(e?: unknown): void };
  return {
    query: (async (q: unknown) => { await lent(); return (base.pool.query as (q: unknown) => Promise<unknown>)(q); }) as unknown as Pick<pg.Pool, 'query'>['query'],
    connect: (async () => {
      const c = await (base.pool.connect as () => Promise<Client>)();
      return { query: async (q: unknown) => { await lent(); return c.query(q); }, release: (e?: unknown) => c.release(e) };
    }) as unknown as Pick<pg.Pool, 'connect'>['connect'],
  };
}

test('un geste a une échéance d’ensemble, prise à son arrivée : passée avant la validation, il est annulé et lève ; l’attente dans la file et celle d’une connexion comptent ; hors délai à son tour, il ne lit rien, et seul un échec après `BEGIN` demande une relecture (troisième revue, constat 1 ; quatrième, constat 2)', { timeout: 20_000 }, async () => {
  assert.equal(DELAI_GESTE_COUPURE_MS, 8_000);
  assert.ok(DELAI_GESTE_COUPURE_MS + DELAI_REQUETE_COUPURE_MS < 15_000, 'validé avant l’échéance, le geste répond avant que la page abandonne');
  // Une base lente sans être muette : 100 ms par aller-retour, cinq allers-retours pour un geste.
  const { jeton, base } = lienEtBase(null);
  const lente = creerCoupure({ pool: ralentie(base, 100), journal: creerJournal(() => {}), horloge: horlogeReglable(MIDI), delaiGesteMs: 350 });
  await lente.lire();
  const t0 = performance.now();
  await assert.rejects(lente.traiter({ jeton, action: 'couper' }), /hors délai/);
  assert.ok(performance.now() - t0 < 1_000);
  assert.equal(base.ligne.coupe_depuis, null, 'rien n’est validé');
  const derniere = base.transactions.at(-1);
  assert.deepEqual([derniere?.requetes.includes('COMMIT'), derniere?.fin], [false, 'cassee'], 'la connexion est fermée, sans COMMIT');
  // La même base, une échéance plus large : le geste passe.
  const large = creerCoupure({ pool: ralentie(base, 100), journal: creerJournal(() => {}), horloge: horlogeReglable(MIDI), delaiGesteMs: 2_000 });
  await large.lire();
  assert.equal((await large.traiter({ jeton, action: 'couper' })).statut, 200);
  assert.notEqual(base.ligne.coupe_depuis, null);
  assert.equal((await large.traiter({ jeton, action: 'rouvrir' })).statut, 200);

  // L'attente dans la file compte : un geste arrivé derrière une lecture qui tarde 400 ms, échéance à 300 ms.
  const c = creerCoupure({ pool: base.pool, journal: creerJournal(() => {}), horloge: horlogeReglable(MIDI), delaiGesteMs: 300 });
  await c.lire();
  base.retenue = { lacher() {} };
  const lecture = c.relire();
  await new Promise((r) => setImmediate(r));
  const retenue = base.retenue;
  base.retenue = null;
  const geste = c.traiter({ jeton, action: 'couper' });
  await new Promise((r) => setTimeout(r, 400));
  const lecturesAvant = base.lectures;
  retenue.lacher();
  await lecture;
  await assert.rejects(geste, /hors délai/);
  assert.equal(base.ligne.coupe_depuis, null);
  // Hors délai à son tour : il ne lit même pas la ligne, et rien ne demande de relecture (quatrième revue, constat 2).
  await c.relire();
  assert.equal(base.lectures - lecturesAvant, 1, 'seule la relecture de l’essai lit la ligne');

  // L'attente d'une connexion compte : le pool ne rend la sienne qu'après l'échéance, et elle lui revient aussitôt.
  let donner: (client: unknown) => void = () => {};
  const rendues: unknown[] = [];
  const pool = {
    query: base.pool.query,
    connect: (() => new Promise((r) => { donner = r; })) as unknown as Pick<pg.Pool, 'connect'>['connect'],
  };
  const sansConnexion = creerCoupure({ pool, journal: creerJournal(() => {}), horloge: horlogeReglable(MIDI), delaiGesteMs: 200 });
  await sansConnexion.lire();
  const t1 = performance.now();
  const lecturesSansConnexion = base.lectures;
  await assert.rejects(sansConnexion.traiter({ jeton, action: 'couper' }), /hors délai/);
  const duree = performance.now() - t1;
  assert.ok(duree >= 150 && duree < 1_000, `${duree} ms`);
  // `BEGIN` n'est jamais parti : rien n'a pu être validé, aucune relecture n'est demandée (quatrième revue, constat 2).
  await sansConnexion.relire();
  assert.equal(base.lectures - lecturesSansConnexion, 1 + 1, 'la lecture du geste, puis la relecture de l’essai');
  donner({ query: async () => { throw new Error('jamais'); }, release: (e?: unknown) => { rendues.push(e ?? 'rendue'); } });
  await new Promise((r) => setImmediate(r));
  assert.deepEqual(rendues, ['rendue'], 'la connexion venue trop tard est rendue au pool, intacte');
  assert.equal(base.ligne.coupe_depuis, null);
});

test('une relecture ne suit que l’échec d’une écriture, et une seule attend à la fois (troisième revue, constat 2)', async () => {
  const { jeton, base } = lienEtBase(null);
  const c = creerCoupure({ pool: base.pool, journal: creerJournal(() => {}), horloge: horlogeReglable(MIDI) });
  await c.lire();
  // Base en panne, trente faux jetons « couper » : chacun échoue à la lecture, aucun ne demande de relecture.
  base.panne = true;
  const requetes = base.requetes;
  await Promise.all(Array.from({ length: 30 }, () => assert.rejects(c.traiter({ jeton: jetonAuHasard(), action: 'couper' }))));
  await c.relire();
  assert.equal(base.requetes - requetes, 30 + 1, 'une lecture par demande, puis la relecture de l’essai ; rien d’autre');
  base.panne = false;
  // Les écritures seules en panne, cinq vrais gestes ensemble : cinq échecs d'écriture, une seule relecture.
  base.ecriturePanne = true;
  const lectures = base.lectures;
  await Promise.all(Array.from({ length: 5 }, () => assert.rejects(c.traiter({ jeton, action: 'couper' }), /écriture impossible/)));
  await c.relire(); // en file derrière la relecture demandée
  assert.equal(base.lectures - lectures, 5 + 1 + 1, 'les cinq lectures des gestes, une relecture, puis celle de l’essai');
  // Une fois la relecture passée, un nouvel échec en redemande une.
  await assert.rejects(c.traiter({ jeton, action: 'rouvrir' }), /écriture impossible/);
  await c.relire();
  assert.equal(base.lectures - lectures, 7 + 1 + 1 + 1);
  base.ecriturePanne = false;
  assert.equal((await c.traiter({ jeton, action: 'couper' })).statut, 200);
});

test('une relecture partie avant une coupure ne la défait pas : lectures et changements passent l’un après l’autre', async () => {
  const { jeton, base } = lienEtBase(null);
  const lignes: string[] = [];
  const p = fauxPlanificateur();
  const c = creerCoupure({ pool: base.pool, journal: creerJournal((t) => lignes.push(t)), horloge: horlogeReglable(MIDI), planificateur: p, minuteur: minuteurAMain() });
  await c.lire();
  c.demarrer();
  // Une relecture part : elle voit le jeu ouvert, et sa réponse tarde.
  base.retenue = { lacher() {} };
  const relecture = c.relire();
  await new Promise((r) => setImmediate(r));
  const retenue = base.retenue;
  base.retenue = null;
  // Le porteur coupe pendant ce temps.
  const coupure = c.traiter({ jeton, action: 'couper' });
  retenue.lacher();
  await relecture;
  const r = await coupure;
  assert.equal(r.statut, 200);
  assert.equal(c.estCoupe(), true);
  assert.equal(p.demarrages, 1, 'jamais relancé par la vieille lecture');
  assert.deepEqual(lignes.map((l) => JSON.parse(l)), [{ evenement: 'coupure', detail: 'jeu coupe' }]);
  c.arreter();
});

test('le planificateur arrêté puis relancé pendant un tour (la coupure, puis la réouverture) ne fait jamais deux boucles', async () => {
  const minuteur = minuteurAMain();
  // 2 h du matin à Paris : ni message ni ménage, le tour ne touche pas la base.
  const nuit = horlogeReglable(instantParis('2026-12-23', 2, 0));
  const p = creerPlanificateur({ pools: { envoi: null as unknown as pg.Pool, menage: null as unknown as pg.Pool }, envoyeur: null, horloge: nuit, journal: creerJournal(() => {}), minuteur });
  const attendre = async () => { for (let i = 0; i < 5; i++) await new Promise((r) => setImmediate(r)); };
  p.demarrer();
  p.arreter();
  p.demarrer();
  await attendre();
  assert.equal(minuteur.attentes.size, 1, 'une seule boucle');
  minuteur.toutLacher();
  await attendre();
  assert.equal(minuteur.attentes.size, 1, 'toujours une seule boucle au tour suivant');
  p.arreter();
  assert.equal(minuteur.attentes.size, 0);
  await attendre();
  assert.equal(minuteur.attentes.size, 0, 'arrêté : plus rien');
});

// --- 18h : la coupure qui tombe pendant le tour (revue de code de la coupure, constat 1) ------------------------------

/** Une fausse base pour le planificateur : `n` appareils et `n` navigateurs abonnés, et les verrous du soir (la ligne
 *  « envoi » ou « envoi_web » de chacun : son numéro d'envoi). */
function fausseBaseDuSoir(n: number) {
  const joueur = (i: number) => `00000000-0000-4000-8000-${String(i).padStart(12, '0')}`;
  const verrous = { apple: new Map<string, string>(), web: new Map<string, string>() };
  const insertions = { apple: 0, web: 0 };
  /** Ce qui change pendant une coupure : un abonnement retiré, un joueur qui coupe le message, un jeton remplacé. */
  const retires = new Set<string>();
  const coupes = new Set<string>();
  const jetons = new Map<string, string>();
  /** Des verrous qui tardent : chaque `INSERT` attend `retenue`, s'il y en a une ; `enCours` les compte. */
  const lent = { retenue: null as Promise<void> | null, enCours: 0 };
  const rendre = (rows: unknown[]) => ({ rows, rowCount: rows.length }) as unknown as pg.QueryResult;
  const client = { query: async () => rendre([]), release() {} };
  const visible = (a: { id: string; joueur_id: string }) => !retires.has(a.id) && !coupes.has(a.joueur_id);
  const apple = () => Array.from({ length: n }, (_, i) => ({ id: `a${i}`, jeton: jetons.get(`a${i}`) ?? `j${i}`, joueur_id: joueur(i) })).filter(visible);
  const web = () => Array.from({ length: n }, (_, i) => ({ id: `w${i}`, jeton_web: `https://push.exemple.invalid/${i}`, p256dh: 'p', auth: 'a', joueur_id: joueur(i) })).filter(visible);
  const pool = {
    query: async (texte: string, v: unknown[] = []) => {
      // La reprise des envois retenus : les abonnements demandés, s'ils existent encore et que le message n'est pas coupé.
      if (texte.includes('a.id = ANY($1)')) {
        const ids = new Set(v[0] as string[]);
        return rendre((texte.includes('FROM abonnement_web a') ? web() : apple()).filter((a) => ids.has(a.id)));
      }
      if (texte.includes('FROM abonnement a')) return rendre(apple().filter((a) => !verrous.apple.has(a.id)));
      if (texte.includes('FROM abonnement_web a')) return rendre(web().filter((a) => !verrous.web.has(a.id)));
      const sorte = texte.startsWith('INSERT INTO envoi_web ') ? 'web' : texte.startsWith('INSERT INTO envoi ') ? 'apple' : null;
      if (sorte === null) throw new Error(`requête inattendue : ${texte.slice(0, 40)}`);
      insertions[sorte] += 1;
      if (lent.retenue) {
        lent.enCours += 1;
        await lent.retenue;
      }
      if (verrous[sorte].has(v[1] as string)) return rendre([]);
      verrous[sorte].set(v[1] as string, v[0] as string);
      return rendre([{ id: v[0] }]);
    },
    connect: async () => client,
  } as unknown as pg.Pool;
  return { pool, verrous, insertions, retires, coupes, jetons, lent, joueur };
}

/** Le planificateur au soir du 23 décembre, 18h00, avec la fausse base et deux faux envoyeurs (Apple et le web), qui
 *  notent chaque message parti : l'appareil, et le numéro d'envoi qu'il porte. */
function soirDuPlanificateur(o: { texteCeSoir?: (jour: string) => Promise<boolean>; ceQuiAttend?: () => Promise<{ avaitDesCartes: boolean; avaitReponduAuTexteRevele: boolean; titresCeSoir: boolean }> }) {
  const base = fausseBaseDuSoir(20);
  const horloge = horlogeReglable(instantParis('2026-12-23', 18, 0));
  const lignes: string[] = [];
  const partis = { apple: [] as { appareil: string; envoi: string }[], web: [] as { appareil: string; envoi: string }[] };
  const pause = () => new Promise((r) => setTimeout(r, 1));
  const apple: EnvoyeurApns = {
    async envoyer(appareil, m) { partis.apple.push({ appareil, envoi: m.envoi }); await pause(); return { statut: 200, raison: null, retirer: false }; },
    fermer() {},
  };
  const web: EnvoyeurWeb = {
    async envoyer(a, m) { partis.web.push({ appareil: a.jetonWeb, envoi: m.notification.data.envoi }); await pause(); return { statut: 201, raison: null, retirer: false }; },
  };
  const p = creerPlanificateur({
    pools: { envoi: base.pool, menage: base.pool }, envoyeur: apple, web: { envoyeur: web, adressePublique: ADRESSE },
    horloge, journal: creerJournal((t) => lignes.push(t)), minuteur: minuteurAMain(),
    ...(o.texteCeSoir ? { texteCeSoir: o.texteCeSoir } : {}), ...(o.ceQuiAttend ? { ceQuiAttend: o.ceQuiAttend } : {}),
  });
  const fins = (detail: string) => lignes.filter((l) => JSON.parse(l).detail === detail).length;
  const attendre = async (vrai: () => boolean, quoi: string) => {
    const debut = Date.now();
    while (!vrai() && Date.now() - debut < 5_000) await new Promise((r) => setTimeout(r, 5));
    assert.ok(vrai(), `${quoi} : ${lignes.join('')}`);
  };
  return { p, base, partis, fins, attendre, horloge };
}

test('18h : coupé pendant la lecture du texte du soir, rien ne part, ni vers Apple ni par le web, et rien ne s’écrit ; rouvert, le message part, une fois par appareil', async () => {
  let lectures = 0;
  let lacher = () => {};
  const retenue = new Promise<void>((r) => { lacher = r; });
  const s = soirDuPlanificateur({ texteCeSoir: async () => { lectures += 1; await retenue; return true; } });
  // Jeu ouvert : le tour de 18h00 part, et lit « un texte s'ouvre-t-il ce soir ? », une fois pour les deux files (Apple
  // et le web) depuis le soir sans texte (D-198 point 2).
  s.p.demarrer();
  await s.attendre(() => lectures === 1, 'la lecture est en cours');
  s.p.arreter(); // le porteur coupe pendant cette lecture
  lacher();
  await new Promise((r) => setTimeout(r, 100));
  await s.p.attendreLeWeb();
  assert.equal(s.partis.apple.length, 0, 'aucun message vers Apple après la coupure');
  assert.equal(s.partis.web.length, 0, 'aucun message par le web après la coupure');
  assert.deepEqual([s.base.insertions.apple, s.base.insertions.web], [0, 0], 'aucun verrou pris pendant la coupure');
  // Rouvert à 18h00 : le message part, une fois par appareil.
  s.p.demarrer();
  await s.attendre(() => s.fins('soir fini') === 1 && s.fins('soir web fini') === 1, 'le message part');
  for (const sorte of ['apple', 'web'] as const) {
    assert.equal(s.partis[sorte].length, 20, sorte);
    assert.equal(new Set(s.partis[sorte].map((x) => x.appareil)).size, 20, `${sorte} : une fois par appareil`);
  }
  s.p.arreter();
});

test('18h : coupé entre le verrou et l’envoi, rien ne part ; rouvert le même soir, les envois retenus partent d’abord, sous leur verrou, une fois', async () => {
  let attentes = 0;
  let lacher = () => {};
  const retenue = new Promise<void>((r) => { lacher = r; });
  const rien = { avaitDesCartes: false, avaitReponduAuTexteRevele: false, titresCeSoir: false };
  const s = soirDuPlanificateur({ ceQuiAttend: async () => { attentes += 1; await retenue; return rien; } });
  s.p.demarrer();
  // Huit ouvriers par file : huit verrous pris de chaque côté, chacun en train de lire ce qui attend son joueur.
  await s.attendre(() => attentes === 16, 'seize envois entre leur verrou et leur départ');
  s.p.arreter();
  lacher();
  await s.attendre(() => s.fins('soir fini') === 1 && s.fins('soir web fini') === 1, 'les deux files s’arrêtent');
  assert.deepEqual([s.partis.apple.length, s.partis.web.length], [0, 0], 'aucun message après la coupure');
  assert.deepEqual([s.base.verrous.apple.size, s.base.verrous.web.size], [8, 8], 'huit verrous de chaque côté, sans réponse');
  const pris = { apple: new Map(s.base.verrous.apple), web: new Map(s.base.verrous.web) };
  // Rouvert : chaque appareil reçoit le message une fois ; les huit retenus partent sous le numéro de leur verrou.
  s.p.demarrer();
  await s.attendre(() => s.fins('soir fini') === 2 && s.fins('soir web fini') === 2, 'le message part');
  for (const sorte of ['apple', 'web'] as const) {
    assert.equal(s.partis[sorte].length, 20, sorte);
    assert.equal(new Set(s.partis[sorte].map((x) => x.appareil)).size, 20, `${sorte} : une fois par appareil`);
    assert.equal(s.base.insertions[sorte], 20, `${sorte} : un seul verrou par appareil, jamais repris`);
    const envoiDe = new Map(s.partis[sorte].map((x) => [x.envoi, true]));
    for (const id of pris[sorte].values()) assert.ok(envoiDe.has(id), `${sorte} : l’envoi retenu part sous son verrou`);
    assert.deepEqual(s.partis[sorte].slice(0, 8).map((x) => x.envoi).sort(), [...pris[sorte].values()].sort(), `${sorte} : les retenus d’abord`);
  }
  s.p.arreter();
});

// --- Le matin : la coupure qui tombe pendant le ménage (revue de code de l'intégration 1, constat 3) ------------------

/** Le planificateur au matin du 23 décembre, 4h00, dans le créneau du ménage, sans message de 18h. Le ménage tourne sur
 *  une fausse base qui le dit déjà passé (`menageDuJour` rend null) ; les titres, le compte des jours et la démonstration
 *  sont de faux travaux. Chacun note son début dans `debuts`. `retenir` : le travail qui attend `lacher()` avant de
 *  rendre. */
function matinDuPlanificateur(retenir: 'titres' | 'jours') {
  const debuts: string[] = [];
  let lacher = () => {};
  const retenue = new Promise<void>((r) => { lacher = r; });
  const rendre = (rows: unknown[]) => ({ rows, rowCount: rows.length }) as unknown as pg.QueryResult;
  const client = { query: async () => rendre([]), release() {} };
  const menage = { connect: async () => { debuts.push('menage'); return client; } } as unknown as pg.Pool;
  const lignes: string[] = [];
  const p = creerPlanificateur({
    pools: { envoi: null as unknown as pg.Pool, menage }, envoyeur: null, horloge: horlogeReglable(instantParis('2026-12-23', 4, 0)),
    journal: creerJournal((t) => lignes.push(t)), minuteur: minuteurAMain(),
    titresEnAttente: async () => { debuts.push('titres'); if (retenir === 'titres') await retenue; },
    joursAServir: async () => { debuts.push('jours'); if (retenir === 'jours') await retenue; return 30; },
    demonstration: async () => { debuts.push('demonstration'); },
  });
  const attendre = async (vrai: () => boolean, quoi: string) => {
    const debut = Date.now();
    while (!vrai() && Date.now() - debut < 5_000) await new Promise((r) => setTimeout(r, 5));
    assert.ok(vrai(), `${quoi} : ${debuts.join(', ')} ; ${lignes.join('')}`);
  };
  /** Le temps que le tour coupé aille au bout de ce qui lui reste. */
  const laisserFinir = () => new Promise((r) => setTimeout(r, 50));
  return { p, debuts, lacher, attendre, laisserFinir, lignes };
}

test('le matin : coupé pendant les titres, ni ménage, ni compte des jours, ni démonstration ne commencent ; rouvert, les trois tournent (constat 3)', async () => {
  const m = matinDuPlanificateur('titres');
  m.p.demarrer(); // jeu ouvert : le tour de 4h00 fige les titres avant le ménage
  await m.attendre(() => m.debuts.length === 1, 'les titres sont en cours');
  m.p.arreter(); // le porteur coupe pendant les titres
  m.lacher(); // les titres, déjà commencés, vont au bout
  await m.laisserFinir();
  assert.deepEqual(m.debuts, ['titres'], 'rien de neuf après la coupure');
  assert.ok(!m.lignes.join('').includes('"evenement":"menage"'), 'aucune ligne du ménage au journal');
  // Rouvert : le tour suivant reprend tout, dans l'ordre.
  m.p.demarrer();
  await m.attendre(() => m.debuts.length === 5, 'le matin reprend');
  assert.deepEqual(m.debuts, ['titres', 'titres', 'menage', 'jours', 'demonstration']);
  m.p.arreter();
});

test('le matin : coupé pendant le compte des jours, la démonstration ne commence pas ; rouverte, elle tourne, sans refaire le ménage (constat 3)', async () => {
  const m = matinDuPlanificateur('jours');
  m.p.demarrer();
  await m.attendre(() => m.debuts.length === 3, 'le compte des jours est en cours');
  assert.deepEqual(m.debuts, ['titres', 'menage', 'jours']);
  m.p.arreter(); // le porteur coupe pendant le compte des jours
  m.lacher();
  await m.laisserFinir();
  assert.deepEqual(m.debuts, ['titres', 'menage', 'jours'], 'la démonstration ne commence pas après la coupure');
  // Rouvert : le ménage et le compte des jours sont faits pour aujourd'hui ; seule la démonstration reste.
  m.p.demarrer();
  await m.attendre(() => m.debuts.length === 4, 'la démonstration tourne');
  assert.deepEqual(m.debuts, ['titres', 'menage', 'jours', 'demonstration']);
  m.p.arreter();
});

// --- Le limiteur (revue de code de la coupure, constat 2) -------------------------------------------------------------

test('le limiteur : un jeton juste n’est jamais refusé, même après une avalanche de faux jetons ; les refus ont leurs seaux, et la coupure ne puise pas dans ceux des joueurs', async () => {
  assert.deepEqual([LIMITES.coupureRefus, LIMITES.coupureRefusEnTout], [30, 300]);
  // La limite haute des demandes sans session, abaissée pour l'essai : si la coupure y puisait encore, l'avalanche la
  // viderait, et le jeton juste comme l'application recevraient 429.
  const avant = LIMITES.sansSessionEnTout;
  LIMITES.sansSessionEnTout = 100;
  const { jeton, base } = lienEtBase(null);
  let m: Monte;
  try {
    m = await monter({ base, complements: { CONTAINER: '1' } });
  } finally {
    LIMITES.sansSessionEnTout = avant;
  }
  const depuis = (client: string) => ({ origin: ADRESSE, 'x-forwarded-for': client });
  try {
    // Un client : trente faux jetons refusés (403), puis 429.
    for (let i = 0; i < 30; i += 1) assert.equal((await poster(m, { jeton: jetonAuHasard(), action: 'couper' }, depuis('198.51.100.1'))).statut, 403);
    assert.equal((await poster(m, { jeton: jetonAuHasard(), action: 'couper' }, depuis('198.51.100.1'))).statut, 429);
    assert.equal(derniere(m).detail, 'trop de demandes');
    // Neuf autres : le seau de tous les refus est vide (300) ; un faux jeton d'un client neuf reçoit 429.
    for (let c = 2; c <= 10; c += 1) {
      for (let i = 0; i < 30; i += 1) assert.equal((await poster(m, { jeton: jetonAuHasard(), action: 'lire' }, depuis(`198.51.100.${c}`))).statut, 403);
    }
    assert.equal((await poster(m, { jeton: jetonAuHasard(), action: 'couper' }, depuis('198.51.100.99'))).statut, 429);
    const lectures = base.requetes;
    // Le jeton juste passe, du client bloqué comme d'un autre, autant de fois qu'il faut.
    for (let i = 0; i < 40; i += 1) assert.equal((await poster(m, { jeton, action: 'lire' }, depuis('198.51.100.1'))).statut, 200);
    assert.equal((await poster(m, { jeton, action: 'couper' }, depuis('198.51.100.99'))).statut, 200);
    assert.equal(m.coupure?.estCoupe(), true);
    assert.equal((await poster(m, { jeton, action: 'rouvrir' }, depuis('198.51.100.1'))).statut, 200);
    assert.ok(base.requetes > lectures);
    // Les seaux des joueurs n'ont pas bougé : l'application passe, d'un client de l'avalanche comme d'un client neuf.
    assert.equal((await m.demande('GET', '/api/etat', { entetes: { ...app, 'x-forwarded-for': '198.51.100.1' } })).statut, 200);
    assert.equal((await m.demande('GET', '/api/etat', { entetes: { ...app, 'x-forwarded-for': '198.51.100.200' } })).statut, 200);
    // Un lien refait à l'instant (l'outil, sur un autre conteneur) : tant que ce serveur ne l'a pas relu, il passe par les
    // seaux des refus, ici vides ; dès la relecture (10 secondes au plus), il passe.
    const nouveau = jetonAuHasard();
    base.ligne.empreinte_lien = empreinteDuLienDeCoupure(nouveau);
    assert.equal((await poster(m, { jeton: nouveau, action: 'lire' }, depuis('198.51.100.1'))).statut, 429);
    await m.coupure?.relire();
    assert.equal((await poster(m, { jeton: nouveau, action: 'lire' }, depuis('198.51.100.1'))).statut, 200);
    assert.ok(!m.journal.join('').includes(jeton) && !m.journal.join('').includes(nouveau));
  } finally {
    await m.fin();
  }
});

test('le limiteur : une base qui ne répond pas ne remplit pas le seau des refus (seconde revue, constat E)', async () => {
  const { base } = lienEtBase(null);
  const m = await monter({ base, complements: { CONTAINER: '1' } });
  const depuis = { origin: ADRESSE, 'x-forwarded-for': '198.51.100.7' };
  try {
    base.panne = true;
    for (let i = 0; i < 40; i += 1) assert.equal((await poster(m, { jeton: jetonAuHasard(), action: 'couper' }, depuis)).statut, 500);
    base.panne = false;
    // Le seau est plein : trente refus, puis 429, comme si la panne n'avait pas eu lieu.
    for (let i = 0; i < 30; i += 1) assert.equal((await poster(m, { jeton: jetonAuHasard(), action: 'lire' }, depuis)).statut, 403);
    assert.equal((await poster(m, { jeton: jetonAuHasard(), action: 'lire' }, depuis)).statut, 429);
  } finally {
    await m.fin();
  }
});

test('POST /coupure : un corps qui n’arrive pas est refusé au bout du délai, et sa connexion fermée (seconde revue, constat D)', async () => {
  assert.equal(LIMITES.coupureCorpsMs, 10_000);
  const avant = LIMITES.coupureCorpsMs;
  LIMITES.coupureCorpsMs = 300; // abaissé pour l'essai
  const { jeton, base } = lienEtBase(null);
  const m = await monter({ base });
  try {
    const t0 = Date.now();
    const reponse = await new Promise<{ texte: string; ferme: boolean }>((resoudre, rejeter) => {
      const morceaux: Buffer[] = [];
      const sock = net.connect(m.port, '127.0.0.1', () => {
        // Un corps annoncé, jamais envoyé.
        sock.write(`POST ${CHEMIN_COUPURE} HTTP/1.1\r\nHost: 127.0.0.1\r\nOrigin: ${ADRESSE}\r\nContent-Type: application/json\r\nContent-Length: 100\r\n\r\n`);
      });
      const garde = setTimeout(() => { sock.destroy(); resoudre({ texte: Buffer.concat(morceaux).toString(), ferme: false }); }, 3_000);
      sock.on('data', (b: Buffer) => morceaux.push(b));
      sock.on('close', () => { clearTimeout(garde); resoudre({ texte: Buffer.concat(morceaux).toString(), ferme: true }); });
      sock.on('error', rejeter);
    });
    assert.match(reponse.texte, /^HTTP\/1\.1 400 /);
    assert.equal(reponse.ferme, true, 'la connexion est fermée');
    assert.ok(Date.now() - t0 < 2_000);
    // Un corps qui arrive à temps passe, lui, comme avant.
    assert.equal((await poster(m, { jeton, action: 'lire' })).statut, 200);
  } finally {
    LIMITES.coupureCorpsMs = avant;
    await m.fin();
  }
});

test('18h : coupé pendant un verrou, l’envoi est retenu tout de suite, sans lire ce qui attend le joueur (seconde revue, constat A)', async () => {
  let lectures = 0;
  const rien = { avaitDesCartes: false, avaitReponduAuTexteRevele: false, titresCeSoir: false };
  const s = soirDuPlanificateur({ ceQuiAttend: async () => { lectures += 1; return rien; } });
  let lacher = () => {};
  s.base.lent.retenue = new Promise<void>((r) => { lacher = r; });
  s.p.demarrer();
  await s.attendre(() => s.base.lent.enCours === 16, 'seize verrous en cours');
  s.p.arreter(); // le porteur coupe pendant que la base prend les verrous
  s.base.lent.retenue = null;
  lacher();
  await s.attendre(() => s.fins('soir fini') === 1 && s.fins('soir web fini') === 1, 'les deux files s’arrêtent');
  assert.equal(lectures, 0, 'aucune lecture de ce qui attend après la coupure');
  assert.deepEqual([s.partis.apple.length, s.partis.web.length], [0, 0]);
  assert.equal(s.p.retenusEnMemoire(), 16);
  s.p.demarrer();
  await s.attendre(() => s.fins('soir fini') === 2 && s.fins('soir web fini') === 2, 'le message part');
  assert.deepEqual([s.partis.apple.length, s.partis.web.length], [20, 20]);
  assert.equal(lectures, 40);
  assert.equal(s.p.retenusEnMemoire(), 0);
  s.p.arreter();
});

test('18h : à la reprise, un envoi retenu ne part que si l’abonnement existe encore et que le message n’est pas coupé, au jeton relu ; un autre soir, les retenus quittent la mémoire (seconde revue, constat B)', async () => {
  let attentes = 0;
  let lacher = () => {};
  const retenue = new Promise<void>((r) => { lacher = r; });
  const rien = { avaitDesCartes: false, avaitReponduAuTexteRevele: false, titresCeSoir: false };
  const s = soirDuPlanificateur({ ceQuiAttend: async () => { attentes += 1; await retenue; return rien; } });
  s.p.demarrer();
  await s.attendre(() => attentes === 16, 'seize envois entre leur verrou et leur départ');
  s.p.arreter();
  lacher();
  await s.attendre(() => s.fins('soir fini') === 1 && s.fins('soir web fini') === 1, 'les deux files s’arrêtent');
  assert.equal(s.p.retenusEnMemoire(), 16);
  const retenusApple = [...s.base.verrous.apple.keys()];
  const retenusWeb = [...s.base.verrous.web.keys()];
  assert.deepEqual(retenusApple, ['a0', 'a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7']);
  // Pendant la coupure (un second conteneur, dans ses 10 secondes) : un iPhone retire son abonnement, un joueur coupe le
  // message, un navigateur retire le sien, un iPhone change de jeton.
  s.base.retires.add('a0');
  s.base.coupes.add(s.base.joueur(1));
  s.base.retires.add('w2');
  s.base.jetons.set('a3', 'j3-nouveau');
  s.p.demarrer();
  await s.attendre(() => s.fins('soir fini') === 2 && s.fins('soir web fini') === 2, 'le message part');
  const appareils = (sorte: 'apple' | 'web') => new Set(s.partis[sorte].map((x) => x.appareil));
  assert.ok(!appareils('apple').has('j0') && !appareils('apple').has('j1'), 'ni l’abonnement retiré, ni le message coupé');
  assert.ok(!appareils('web').has('https://push.exemple.invalid/1') && !appareils('web').has('https://push.exemple.invalid/2'));
  assert.ok(appareils('apple').has('j3-nouveau') && !appareils('apple').has('j3'), 'le jeton relu');
  assert.deepEqual([s.partis.apple.length, s.partis.web.length], [18, 18]);
  assert.equal(new Set(s.partis.apple.map((x) => x.envoi)).size, 18, 'une fois chacun');
  assert.ok(retenusWeb.length === 8);
  s.p.arreter();

  // Un autre soir : retenus pendant une coupure, puis rouverts le lendemain à midi ; ils quittent la mémoire.
  let lacher2 = () => {};
  const retenue2 = new Promise<void>((r) => { lacher2 = r; });
  let attentes2 = 0;
  const t = soirDuPlanificateur({ ceQuiAttend: async () => { attentes2 += 1; await retenue2; return rien; } });
  t.p.demarrer();
  await t.attendre(() => attentes2 === 16, 'seize envois retenus');
  t.p.arreter();
  lacher2();
  await t.attendre(() => t.fins('soir fini') === 1 && t.fins('soir web fini') === 1, 'les deux files s’arrêtent');
  assert.equal(t.p.retenusEnMemoire(), 16);
  t.horloge.regler(instantParis('2026-12-24', 12, 0));
  t.p.demarrer();
  assert.equal(t.p.retenusEnMemoire(), 0, 'rouvert un autre jour : plus rien en mémoire');
  t.p.arreter();
});

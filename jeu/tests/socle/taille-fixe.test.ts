// La taille fixe des réponses (DECISIONS-TECHNIQUES.md, 1.18 ; src/serveur/serveur.ts, `TAILLES_FIXES` ; audit de
// Back-end du 26 décembre 2026, docs/etape-6/rapports/taille-des-reponses-audit-backend.md). La preuve : quatre cercles
// de trois proches inventés, chacun avec une Marie qui répond et devine autrement, jouent la même journée sur le même
// serveur, le mercredi 21 octobre 2026. Marie répond au texte du jour par l'API (deux positions de classes différentes,
// la raison la plus courte, la plus longue, « aucune ») ; sa réponse de la veille, révélée à 18h, change de même ; elle
// devine juste, faux, ou passe. Chaque route de la liste rend, à chaque fois, exactement le nombre d'octets de sa taille
// (`Content-Length` compris), refus 409 compris, alors que le JSON seul, lui, change de longueur : la phrase du jour,
// « Ta raison… », le verdict. Et rien ne contourne la taille : ni HEAD, ni une demande conditionnelle (aucun ETag, aucun
// 304), ni un envoi par morceaux.

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { enTransaction } from '../../src/base/connexion.ts';
import type { Aujourdhui, EtapeDeviner, EtapeRevelation } from '../../src/contrat.ts';
import { b64url, chiffrerReponse } from '../../src/serveur/crypto.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import type { Route } from '../../src/serveur/journal.ts';
import { TAILLES_FIXES } from '../../src/serveur/serveur.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import { baseDeTest, CLE_IDENTITES_TEST, CLE_REPONSES_TEST, contenuPublic, nouveauJoueur, type BaseDeTest } from './aides.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

type Choix = { position: 1 | 2 | 3 | 4 | 5; raison: 0 | 1 | 2 | 3 | 4 }; // 0 : « aucune »
type Devinette = 'juste' | 'faux' | 'passer';
type Variante = { nom: string; hier: Choix; aujourdhui: Choix; devine: Devinette };

// Les raisons de T05 et T06 du lot inventé (aides.ts, `contenuPublic` : l'ordre d'affichage est r1 à r4), rangées de la
// plus courte à la plus longue : le rang (1 à 4) de chacune.
const LOT = lotInvente({ jours: 3, reserves: 0 });
function rangsParLongueur(id: string): [court: 1 | 2 | 3 | 4, long: 1 | 2 | 3 | 4] {
  const t = LOT.textes.find((x) => x.id === id);
  assert.ok(t);
  const rangs = t.raisons.map((r, i) => ({ rang: (i + 1) as 1 | 2 | 3 | 4, n: Buffer.byteLength(r.texte) })).sort((a, b) => a.n - b.n);
  const [court, long] = [rangs[0], rangs[rangs.length - 1]];
  assert.ok(court && long && court.n < long.n, `${id} : deux raisons de longueurs différentes`);
  return [court.rang, long.rang];
}
const [HIER_COURT, HIER_LONG] = rangsParLongueur('T05');
const [JOUR_COURT, JOUR_LONG] = rangsParLongueur('T06');

const VARIANTES: Variante[] = [
  { nom: '1', hier: { position: 5, raison: HIER_LONG }, aujourdhui: { position: 5, raison: JOUR_LONG }, devine: 'juste' },
  { nom: '2', hier: { position: 3, raison: 0 }, aujourdhui: { position: 3, raison: 0 }, devine: 'faux' },
  { nom: '3', hier: { position: 1, raison: HIER_COURT }, aujourdhui: { position: 1, raison: JOUR_COURT }, devine: 'passer' },
  { nom: '4', hier: { position: 2, raison: 0 }, aujourdhui: { position: 4, raison: 0 }, devine: 'faux' },
];

/** Ce qu'une route a rendu : le statut, le nombre d'octets reçus, la longueur annoncée, et le JSON sans les espaces. */
type Mesure = { route: Route; statut: number; octets: number; longueur: string | undefined; json: string; entetes: Record<string, unknown> };

describe('la taille fixe des réponses : une route rend toujours le même nombre d’octets', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  const mesures = new Map<string, Mesure[]>(); // variante → mesures, dans l'ordre de la journée
  const phrases = new Map<string, string | null>();
  const tesRaisons = new Map<string, string | null>();
  const verdicts = new Map<string, string[]>();
  let uneSession = '';

  before(async () => {
    base = await baseDeTest('roles');
    await contenuPublic(base);
    s = await serveurDeTest(base, instantParis('2026-10-21', 10, 0), { CLE_REPONSES: b64url(CLE_REPONSES_TEST), CLE_IDENTITES: b64url(CLE_IDENTITES_TEST) });
    const cercles: { v: Variante; cercle: string; jeton: string; membre: Record<string, string>; auteur: (carte: string) => Promise<string> }[] = [];
    for (const v of VARIANTES) {
      // Des pseudos et des noms de même longueur dans chaque variante : seules les réponses diffèrent.
      const J = {
        Marie: await nouveauJoueur(base, `Marie-${v.nom}`, 'M'), Paul: await nouveauJoueur(base, `Paul-${v.nom}`, 'P'),
        Hugo: await nouveauJoueur(base, `Hugo-${v.nom}`, 'H'),
      };
      const cercle = `00000000-0000-4000-8000-0000000017a${v.nom}`;
      await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [cercle, `Famille-${v.nom}`]);
      const membre: Record<string, string> = {};
      for (const [i, [nom, j]] of Object.entries(J).entries()) {
        const r = await base.admin.query<{ id: string }>(`INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le)
          VALUES (gen_random_uuid(), $1, $2, $3, $4, $5) RETURNING id`, [cercle, j.id, j.rond, i === 0, new Date(Date.UTC(2026, 9, 5, 8, 0, i))]);
        membre[nom] = (r.rows[0] as { id: string }).id;
      }
      // Mardi (T05, révélé mercredi à 18h) : trois réponses différentes, chaque carte n'a qu'un auteur. Mercredi (T06) :
      // Paul et Hugo ont répondu ; Marie répondra par l'API.
      const reponses: [keyof typeof J, string, Choix][] = [
        ['Marie', 'T05', v.hier], ['Paul', 'T05', { position: 4, raison: 1 }], ['Hugo', 'T05', { position: 1, raison: 3 }],
        ['Paul', 'T06', { position: 5, raison: 1 }], ['Hugo', 'T06', { position: 2, raison: 3 }],
      ];
      for (const [nom, texte, r] of reponses) {
        await base.admin.query("INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, 'jour', $3, $4)",
          [J[nom].id, texte, chiffrerReponse(CLE_REPONSES_TEST, J[nom].id, texte, r), J[nom].consentement]);
      }
      const jeton = await enTransaction(base.module('comptes'), {}, (c) => ouvrirSession(c, s.config.secretSession as Buffer, J.Marie.id, new Date('2027-03-01T00:00:00Z')));
      const auteur = async (carte: string) => {
        const l = await base.admin.query<{ auteur: string }>('SELECT auteur_membre_id AS auteur FROM carte WHERE id = $1', [carte]);
        return (l.rows[0] as { auteur: string }).auteur;
      };
      cercles.push({ v, cercle, jeton, membre, auteur });
      uneSession = jeton;
    }

    const mesurer = async (v: Variante, jeton: string, methode: 'GET' | 'POST', chemin: string, corps?: unknown): Promise<any> => {
      const r = await s.demande(methode, chemin, { jeton, ...(corps === undefined ? {} : { corps }) });
      const route = `${methode} ${chemin}` as Route;
      const liste = mesures.get(v.nom) ?? [];
      liste.push({ route, statut: r.statut, octets: Buffer.byteLength(r.texte), longueur: r.entetes['content-length'], json: r.texte.trimEnd(), entetes: r.entetes });
      mesures.set(v.nom, liste);
      return r.json;
    };

    // Mercredi 10h : Marie ouvre sa manche, devine, valide, répond, regarde ; puis les refus.
    for (const { v, cercle, jeton, membre, auteur } of cercles) {
      await mesurer(v, jeton, 'GET', '/api/aujourdhui');
      const ouverte = (await mesurer(v, jeton, 'POST', '/api/deviner/ouvrir', { cercle })).donnees as Aujourdhui;
      const e = ouverte.etape as Extract<EtapeDeviner, { ouverte: true }>;
      assert.ok(e.type === 'deviner' && e.ouverte, `${v.nom} : la manche`);
      for (const carte of e.cartes) {
        const vrai = await auteur(carte.id);
        const faux = Object.values(membre).find((m) => m !== vrai && m !== membre.Marie) as string;
        if (v.devine === 'passer') {
          await mesurer(v, jeton, 'POST', '/api/deviner/passer', { carte: carte.id });
          continue;
        }
        await mesurer(v, jeton, 'POST', '/api/deviner/poser', { carte: carte.id, visage: v.devine === 'juste' ? vrai : faux });
        if (carte.raison === 'cachee') await mesurer(v, jeton, 'POST', '/api/deviner/pourquoi', { carte: carte.id, raison: v.devine === 'juste' ? 1 : 4 });
      }
      await mesurer(v, jeton, 'POST', '/api/deviner/valider', { cercle });
      await mesurer(v, jeton, 'POST', '/api/deviner/poser', { carte: e.cartes[0]?.id, visage: null }); // 409 : déjà validée
      await mesurer(v, jeton, 'GET', '/api/aujourdhui');
      const choix = v.aujourdhui;
      const fait = await mesurer(v, jeton, 'POST', '/api/repondre', { texte: 'T06', position: choix.position, raison: choix.raison === 0 ? 'aucune' : choix.raison });
      const attente = fait.donnees.aujourdhui.etape;
      assert.equal(attente.type, 'en_attendant', `${v.nom} : En attendant`);
      phrases.set(v.nom, attente.phraseDuJour);
      await mesurer(v, jeton, 'GET', '/api/aujourdhui');
      await mesurer(v, jeton, 'POST', '/api/repondre', { texte: 'T06', position: choix.position, raison: 'aucune' }); // 409 : déjà répondu
      await mesurer(v, jeton, 'POST', '/api/fiche', { texte: 'T06' });
      await mesurer(v, jeton, 'GET', '/api/moi');
      await mesurer(v, jeton, 'GET', '/api/moi/titres');
      await mesurer(v, jeton, 'POST', '/api/cercle/voir', { cercle });
    }
    // Mercredi 19h : la révélation du texte de mardi, la fiche, Moi, Le Cercle, l'écran d'un proche.
    s.horloge.regler(instantParis('2026-10-21', 19, 0));
    for (const { v, cercle, jeton, membre } of cercles) {
      const rev = await mesurer(v, jeton, 'GET', '/api/revelation');
      const etapes = rev.donnees.etapes as EtapeRevelation[];
      tesRaisons.set(v.nom, (etapes.find((x) => x.type === 'auteurs') as Extract<EtapeRevelation, { type: 'auteurs' }>).taRaison);
      verdicts.set(v.nom, etapes.filter((x) => x.type === 'attribution').map((x) => (x as Extract<EtapeRevelation, { type: 'attribution' }>).carte.verdict));
      await mesurer(v, jeton, 'POST', '/api/fiche', { texte: 'T05' });
      await mesurer(v, jeton, 'GET', '/api/moi');
      await mesurer(v, jeton, 'GET', '/api/moi/titres');
      await mesurer(v, jeton, 'POST', '/api/cercle/voir', { cercle });
      await mesurer(v, jeton, 'POST', '/api/proche', { cercle, membre: membre.Paul });
      await mesurer(v, jeton, 'POST', '/api/repondre', { texte: 'T06', position: 3, raison: 'aucune' }); // 409 : texte fermé
    }
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  test('les variantes jouent bien des réponses différentes : la phrase du jour, « Ta raison… » et le verdict changent', () => {
    const longueurs = (m: Map<string, unknown>) => new Set([...m.values()].map((x) => (x === null ? -1 : Buffer.byteLength(String(x)))));
    assert.ok(longueurs(phrases).size >= 2, `la phrase du jour : ${JSON.stringify([...phrases.values()])}`);
    assert.ok(longueurs(tesRaisons).size >= 3, `« Ta raison… » : ${JSON.stringify([...tesRaisons.values()])}`);
    assert.ok([...tesRaisons.values()].includes(null), '« aucune » : pas de « Ta raison… »');
    const tous = [...verdicts.values()].flat();
    assert.ok(tous.some((x) => x.startsWith('juste')) && tous.includes('faux') && tous.includes('passe'), `les verdicts : ${tous.join(', ')}`);
  });

  test('chaque route de la liste rend sa taille, à l’octet, refus compris, quelle que soit la réponse ; le JSON seul, lui, change', () => {
    const routesVues = new Set<string>();
    /** La longueur du JSON seul, par geste : la route et son rang dans la journée de la variante. */
    const jsonParGeste = new Map<string, Set<number>>();
    for (const v of VARIANTES) {
      const rangs = new Map<string, number>();
      for (const m of mesures.get(v.nom) as Mesure[]) {
        const taille = TAILLES_FIXES[m.route];
        assert.ok(taille !== undefined, `${m.route} : dans la liste`);
        assert.equal(m.octets, taille, `${v.nom} : ${m.route} (${m.statut}) rend ${m.octets} octets`);
        assert.equal(m.longueur, String(taille), `${v.nom} : ${m.route}, Content-Length`);
        assert.equal(m.entetes['transfer-encoding'], undefined, `${v.nom} : ${m.route}, jamais par morceaux`);
        assert.equal(m.entetes['cache-control'], 'no-store, no-transform', `${v.nom} : ${m.route}, Cache-Control`);
        assert.equal(m.entetes.etag, undefined, `${v.nom} : ${m.route}, aucun ETag`);
        assert.equal(m.entetes['content-encoding'], undefined, `${v.nom} : ${m.route}, aucune compression`);
        assert.doesNotThrow(() => JSON.parse(m.json), `${v.nom} : ${m.route}, du JSON`);
        routesVues.add(m.route);
        const rang = (rangs.get(m.route) ?? 0) + 1;
        rangs.set(m.route, rang);
        const cle = `${m.route} #${rang}`;
        jsonParGeste.set(cle, (jsonParGeste.get(cle) ?? new Set()).add(Buffer.byteLength(m.json)));
      }
    }
    assert.deepEqual([...routesVues].sort(), Object.keys(TAILLES_FIXES).sort(), 'toutes les routes de la liste sont jouées');
    // Sans la taille fixe, la longueur aurait trahi la réponse : sur ces gestes, le JSON seul change d'une variante à
    // l'autre (« En attendant » et sa phrase du jour, « Ta raison… » et les verdicts, la réponse sur la fiche).
    for (const cle of ['POST /api/repondre #1', 'GET /api/aujourdhui #3', 'GET /api/revelation #1', 'POST /api/fiche #1', 'POST /api/fiche #2']) {
      assert.ok((jsonParGeste.get(cle)?.size ?? 0) >= 2, `${cle} : le JSON seul change de longueur (${[...(jsonParGeste.get(cle) ?? [])].join(', ')})`);
    }
    const refus = [...mesures.values()].flat().filter((m) => m.statut === 409);
    assert.equal(refus.length, 3 * VARIANTES.length, 'trois refus 409 par variante : déjà validée, déjà répondu, texte fermé');
  });

  test('rien ne contourne la taille : HEAD n’est pas servi, une demande conditionnelle reçoit la réponse entière', async () => {
    const tete = await s.demande('HEAD', '/api/aujourdhui', { jeton: uneSession });
    assert.equal(tete.statut, 404, 'HEAD : une adresse inconnue');
    assert.equal(tete.texte, '');
    const conditions = { 'if-none-match': '*', 'if-modified-since': 'Wed, 21 Oct 2026 08:00:00 GMT', range: 'bytes=0-9' };
    for (const jeton of [uneSession, undefined]) {
      const cond = await s.demande('GET', '/api/aujourdhui', { entetes: conditions, ...(jeton === undefined ? {} : { jeton }) });
      assert.equal(cond.statut, jeton === undefined ? 401 : 200, 'la réponse ordinaire, jamais 304 ni 206');
      assert.equal(Buffer.byteLength(cond.texte), TAILLES_FIXES['GET /api/aujourdhui']);
      assert.equal(cond.entetes.etag, undefined);
    }
    // Hors de la liste, rien ne change : l'état garde son JSON nu et son en-tête.
    const etat = await s.demande('GET', '/api/etat');
    assert.equal(etat.texte, etat.texte.trimEnd());
    assert.equal(etat.entetes['cache-control'], 'no-store');
  });
});

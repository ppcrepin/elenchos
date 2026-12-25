// Deviner, servi par le serveur (travail 2-5 ; CONTRAT.md, 2.8 ; src/serveur/routes/deviner.ts), sur une base d'essai et
// par le vrai serveur HTTP :
// - les journées J1 à J6 de docs/etape-6/regles.md (section 6), rejouées par le serveur et plus seulement par le moteur :
//   le décor (« Famille » et « Amis »), les huit textes A à H, les réponses du tableau, les tirages donnés comme des
//   entrées ; on suit Marie. Le serveur doit retrouver les mêmes cartes, le même ordre, les mêmes visages, les mêmes
//   verdicts, et les comptes de la semaine qui en découlent (Le Devin, Le Mystère, Le Sans-Faute, la surprise) ;
// - 17:59:59 contre 18:00:00 (J5) : la manche se ferme telle qu'elle est ;
// - le brouillon gardé à chaque geste ; « Valider » fige ; deux appareils en même temps ;
// - rien avant 18h (P-26) : aucune réponse ne porte un auteur ni un verdict ; les réponses inversées ; les numéros des
//   cartes tirés pour chaque joueur, cercle et jour ;
// - un membre longtemps absent et un membre absent la veille donnent la même chose aux autres (P-27) ;
// - la ligne rouge du cloisonnement : un membre d'un autre cercle ne reçoit rien, un autre devineur du même cercle non plus ;
// - `POST /api/geste` compté une fois par manche ; les lectures ne changent rien ; l'accroche des départs (règle 4) ;
// - R3 compte avec le curseur que voit le cercle, celui des barres du Cercle (règle 8, règle 19 lecture A ; revue du
//   lot 4, constat 5 : une seule lecture, `portraitsVus` ; intégration 2), dans les deux modes de la base.
// Textes, joueurs et réponses sont inventés (lot inventé, jamais le vrai lot).

import assert from 'node:assert/strict';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, before, describe, test } from 'node:test';
import type pg from 'pg';
import { enTransaction } from '../../src/base/connexion.ts';
import type { Aujourdhui, CarteADeviner, EtapeDeviner, FichierTextes } from '../../src/contrat.ts';
import { creerTirage, jourDeDate, type Hasard } from '../../src/regles/index.ts';
import { lireConfig } from '../../src/serveur/config.ts';
import { b64url, chiffrerReponse, dechiffrerPourquoi } from '../../src/serveur/crypto.ts';
import { horlogeReglable, instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { assembler } from '../../src/serveur/routes.ts';
import { creerAujourdhui, type LireAujourdhui } from '../../src/serveur/routes/aujourdhui.ts';
import { creerCercles } from '../../src/serveur/routes/cercles.ts';
import type { DependancesRoutes } from '../../src/serveur/routes/commun.ts';
import { creerDeviner } from '../../src/serveur/routes/deviner.ts';
import { creerServeur, ORIGINE_APPLICATION } from '../../src/serveur/serveur.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot } from '../../src/serveur/textes.ts';
import { commeLeJoueur } from '../../src/serveur/transaction.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import type { ModeRoles } from '../../src/serveur/config.ts';
import { baseDeTest, CLE_REPONSES_TEST, contenuPublic, empreinteDe, nouveauJoueur, type BaseDeTest, type Joueur } from './aides.ts';
import { lecturesSansEffet } from './aides-lectures.ts';
import { avecSaRevelation, envDeTest, type ServeurDeTest } from './aides-serveur.ts';

// ------------------------------------------------------------------------------------------------------------------
// Le décor de regles.md, section 6

const P = '2026-10-17'; // le texte de rang 1 est celui du jour de jeu P + 1 = dimanche 18 octobre (le texte A)
const LUNDI = '2026-10-19';
const JOUR = (n: number) => { const d = new Date(`${LUNDI}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const A_PARIS = (jour: string, h: number, m = 0, s = 0) => new Date(instantParis(jour, h, m).getTime() + s * 1000);

/** Les huit textes A à H : identifiant du lot inventé, tension, sens, raisons « p0 pa c1 c0 » (regles.md). */
const TEXTES = {
  A: ['T04', 'S', 0, 'p0 pa c1 c0'], B: ['T05', 'P', 1, 'p1 p1 c0 c0'], C: ['T06', 'T', 0, 'p0 p1 c1 ca'], D: ['T07', 'L', 1, 'p1 p1 c0 c0'],
  E: ['T08', 'P', 0, 'p0 p0 c1 c1'], F: ['T09', 'S', 1, 'p1 pa c0 c1'], G: ['T10', 'L', 0, 'p0 pa c1 c0'], H: ['T11', 'T', 1, 'p1 p1 c0 c0'],
} as const;
type Lettre = keyof typeof TEXTES;
const id = (t: Lettre) => TEXTES[t][0];

/** Le tableau des réponses (« — » : pas de réponse). */
const TABLE: Record<Lettre, Record<string, string | null>> = {
  A: { Thomas: 'F · R1', Marie: 'D · R3', Hugo: 'TF · R2', Ines: 'D · R3', Paul: 'D · R4', Lea: null },
  B: { Thomas: 'F · R1', Marie: 'F · R2', Hugo: 'D · R3', Ines: 'TF · R2', Paul: 'D · R3', Lea: null },
  C: { Thomas: null, Marie: 'F · R1', Hugo: 'D · R3', Ines: 'D · R3', Paul: 'N · R4', Lea: null },
  D: { Thomas: 'F · R1', Marie: 'D · R3', Hugo: 'TF · R2', Ines: 'F · R2', Paul: 'D · R4', Lea: null },
  E: { Thomas: 'F · R1', Marie: 'D · R3', Hugo: 'F · R2', Ines: 'TD · R4', Paul: 'N · R1', Lea: 'F · R1' },
  F: { Thomas: 'TF · R1', Marie: 'F · R2', Hugo: 'D · R4', Ines: 'N · R3', Paul: 'D · R3', Lea: null },
  G: { Thomas: 'D · R3', Marie: 'F · R1', Hugo: null, Ines: 'F · R2', Paul: 'F · R1', Lea: null },
  H: { Thomas: 'N · R3', Marie: 'N · R1', Hugo: 'D · R3', Ines: 'F · R1', Paul: 'F · R2', Lea: null },
};
const NIVEAUX: Record<string, 1 | 2 | 3 | 4 | 5> = { TD: 1, D: 2, N: 3, F: 4, TF: 5 };
function claire(s: string): { position: 1 | 2 | 3 | 4 | 5; raison: 0 | 1 | 2 | 3 | 4 } {
  const [p, r] = s.split(' · ') as [string, string];
  return { position: NIVEAUX[p] as 1 | 2 | 3 | 4 | 5, raison: r === 'aucune' ? 0 : (Number(r.slice(1)) as 1 | 2 | 3 | 4) };
}

/** Le lot inventé, dont les huit premiers textes du jour reçoivent la tension, le sens et les raisons des textes A à H
 *  (ordre d'affichage : r1 à r4, pour que « R1 » soit la raison de rang 1). */
async function poserLesTextes(base: BaseDeTest): Promise<void> {
  const lot: FichierTextes = lotInvente({ premierJour: P });
  const r = await importerLot(base.module('proprietaire'), {
    octets: Buffer.from(JSON.stringify(lot)), confirmations: new Set(), premierJour: P, maintenant: new Date('2026-10-01T08:00:00Z'), enLigne: false,
  });
  assert.equal(r.issue, 'importe');
  for (const [lettre, [tid, tension, sens, raisons]] of Object.entries(TEXTES)) {
    const l = (await base.admin.query<{ contenu: Record<string, any> }>('SELECT contenu FROM texte WHERE id = $1', [tid])).rows[0];
    assert.ok(l);
    const c = l.contenu;
    raisons.split(' ').forEach((code, i) => {
      c.raisons[i].cote = code[0] === 'p' ? 'pour' : 'contre';
      c.raisons[i].pole = code[1] === 'a' ? 'aucun' : Number(code[1]);
      c.raisons[i].texte = `Raison ${i + 1} du texte ${lettre}.`;
    });
    c.ordreRaisons = ['r1', 'r2', 'r3', 'r4'];
    c.titre = `Texte ${lettre}`;
    await base.admin.query('UPDATE texte SET tension = $2, sens = $3, contenu = $4 WHERE id = $1', [tid, tension, sens, JSON.stringify(c)]);
  }
}

/** Les tirages de regles.md, donnés comme des entrées (comme `hasardEcrit`, tests/regles/aides.ts) : pour une clé
 *  écrite, l'ordre voulu ; les autres clés passent au repli. Les journées se rejouent par le serveur, qui recompose le
 *  plan du jour à chaque demande : après un départ, un élément écrit peut manquer ; il est alors noté, et ignoré. */
function tirageDesJournees(script: Readonly<Record<string, readonly string[]>>) {
  const repli = creerTirage('0123456789abcdef');
  const utilisees = new Set<string>();
  const manquants: string[] = [];
  const h: Hasard = {
    ordonner<T extends string>(prefixe: string, elements: readonly T[]): T[] {
      const base = repli.ordonner(prefixe, elements);
      const voulu = script[prefixe];
      if (!voulu) return base;
      utilisees.add(prefixe);
      for (const v of voulu) if (!elements.includes(v as T)) manquants.push(prefixe);
      const rang = (e: T): number => { const i = voulu.indexOf(e); return i < 0 ? voulu.length + base.indexOf(e) : i; };
      return [...elements].sort((a, b) => rang(a) - rang(b));
    },
  };
  return { hasard: h, utilisees, manquants };
}

// ------------------------------------------------------------------------------------------------------------------
// Un serveur du jeu avec Deviner, sans attendre Répondre (2-6) ni la révélation (2-7) : leurs parties sont remplacées
// ici par des parties d'essai, qui ne servent qu'à fermer l'assemblage d'Aujourd'hui.
// `avecLeCercle` : Le Cercle est servi aussi (`POST /api/cercle/voir`), pour lire les barres au même instant.

async function serveurDeviner(base: BaseDeTest, depart: Date, hasard: Hasard, o: { avecLeCercle?: boolean } = {}) {
  const lignes: string[] = [];
  const journal = creerJournal((t) => lignes.push(t));
  const config = lireConfig(envDeTest({ CLE_REPONSES: b64url(CLE_REPONSES_TEST) }));
  const horloge = horlogeReglable(depart);
  const pools = { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') };
  const d: DependancesRoutes = { pools, config, verificateur: null, journal, gardeDesBadges: null, estCoupe: () => false };
  let lire: LireAujourdhui = () => Promise.reject(new Error('pas encore branché'));
  const deviner = creerDeviner(d, { hasard, aujourdhui: (c, ctx) => lire(c, ctx) });
  const cercles = avecSaRevelation(creerCercles, d);
  const aujourdhui = creerAujourdhui(d, {
    deviner: deviner.partie,
    repondre: async () => null,
    enAttendant: async () => ({ type: 'en_attendant', phraseDuJour: null, compteARebours: 'revelation', dejaJoue: [] }),
    journee: cercles.journee,
    revoir: async () => null,
  });
  lire = aujourdhui.lireAujourdhui;
  const table = assembler({
    etat: {}, entree: {}, compte: {}, cercles: o.avecLeCercle ? cercles.table : {}, aujourdhui: aujourdhui.table, deviner: deviner.table,
    repondre: {}, revelation: {},
    vu: {}, reglages: {}, message: {}, web: {}, moi: {}, proche: {}, quitter: {}, dev: {},
  });
  const serveur = creerServeur({ config, pools, horloge, vitesse: 1, journal, table, recu: async () => {} });
  await new Promise<void>((r) => serveur.listen(0, '127.0.0.1', r));
  const port = (serveur.address() as AddressInfo).port;
  async function demande(methode: string, chemin: string, o: { jeton?: string; corps?: unknown } = {}) {
    const entetes: Record<string, string> = { origin: ORIGINE_APPLICATION };
    if (o.jeton !== undefined) entetes.authorization = `Bearer ${o.jeton}`;
    const corps = o.corps === undefined ? undefined : JSON.stringify(o.corps);
    if (corps !== undefined) entetes['content-type'] = 'application/json';
    return new Promise<{ statut: number; json: any; texte: string }>((resoudre, rejeter) => {
      const req = http.request({ host: '127.0.0.1', port, method: methode, path: chemin, headers: entetes }, (res) => {
        const m: Buffer[] = [];
        res.on('data', (x: Buffer) => m.push(x));
        res.on('end', () => {
          const texte = Buffer.concat(m).toString('utf8');
          let json: any = null;
          try { json = JSON.parse(texte); } catch { json = null; }
          resoudre({ statut: res.statusCode ?? 0, json, texte });
        });
      });
      req.on('error', rejeter);
      if (corps !== undefined) req.write(corps);
      req.end();
    });
  }
  return {
    config, horloge, journal: lignes, demande, deviner,
    fin: () => new Promise<void>((r) => { serveur.close(() => r()); serveur.closeAllConnections(); }),
  };
}

// ------------------------------------------------------------------------------------------------------------------

describe('Deviner, servi par le serveur (2-5)', () => {
  let base: BaseDeTest;
  let s: Awaited<ReturnType<typeof serveurDeviner>>;
  const J: Record<string, Joueur> = {};
  const FAMILLE = { id: '00000000-0000-4000-8000-00000000fa01', nom: 'Famille-K9' };
  const AMIS = { id: '00000000-0000-4000-8000-00000000a301', nom: 'Amis-K9' };
  const AUTRE = { id: '00000000-0000-4000-8000-0000000a0701', nom: 'Autre-Z3' };
  /** membre → joueur, et l'inverse, par cercle. */
  const membreDe = new Map<string, string>(); // `${cercle}:${nom}` → membre
  const nomDuMembre = new Map<string, string>(); // membre → nom
  const jetons = new Map<string, string>();
  let ecrit: ReturnType<typeof tirageDesJournees>;
  let clesEcrites: string[] = [];

  const sessionDe = async (nom: string): Promise<string> => {
    const deja = jetons.get(nom);
    if (deja) return deja;
    const jeton = await enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, (J[nom] as Joueur).id, new Date('2027-03-01T00:00:00Z')));
    jetons.set(nom, jeton);
    return jeton;
  };
  const appel = async (nom: string, methode: 'GET' | 'POST', chemin: string, corps?: unknown) =>
    s.demande(methode, chemin, { jeton: await sessionDe(nom), ...(corps === undefined ? {} : { corps }) });
  const aujourdhui = async (nom: string): Promise<Aujourdhui> => {
    const r = await appel(nom, 'GET', '/api/aujourdhui');
    assert.equal(r.statut, 200, r.texte);
    return r.json.donnees as Aujourdhui;
  };
  const ouvert = (a: Aujourdhui): Extract<EtapeDeviner, { ouverte: true }> => {
    assert.equal(a.etape.type, 'deviner', JSON.stringify(a.etape));
    assert.equal((a.etape as EtapeDeviner).ouverte, true);
    return a.etape as Extract<EtapeDeviner, { ouverte: true }>;
  };
  const geste = async (nom: string, route: string, corps: unknown, statut = 200) => {
    const r = await appel(nom, 'POST', route, corps);
    assert.equal(r.statut, statut, `${route} ${JSON.stringify(corps)} : ${r.texte}`);
    return r.json;
  };
  /** Ouvre la manche du cercle et rend l'étape ouverte. */
  const ouvrir = async (nom: string, cercle: string) => ouvert((await geste(nom, '/api/deviner/ouvrir', { cercle })).donnees as Aujourdhui);
  const membre = (cercle: string, nom: string) => membreDe.get(`${cercle}:${nom}`) as string;
  /** L'auteur de chaque carte, lu en base (l'application ne le reçoit jamais). */
  const auteursDe = async (cartes: readonly CarteADeviner[]) => {
    const r = await base.admin.query<{ id: string; auteur: string }>('SELECT id, auteur_membre_id AS auteur FROM carte WHERE id = ANY ($1::uuid[])',
      [cartes.map((k) => k.id)]);
    const m = new Map(r.rows.map((l) => [l.id, nomDuMembre.get(l.auteur)]));
    return cartes.map((k) => m.get(k.id));
  };
  const verdictsDe = async (cartes: readonly CarteADeviner[]) => {
    const r = await base.admin.query<{ id: string; verdict: string | null }>('SELECT id, verdict FROM carte WHERE id = ANY ($1::uuid[])', [cartes.map((k) => k.id)]);
    const m = new Map(r.rows.map((l) => [l.id, l.verdict]));
    return cartes.map((k) => m.get(k.id));
  };
  const comptes = async (cercle: string, nom: string, semaine = '2026-10-25') => {
    const r = (await base.admin.query(
      `SELECT points, raisons_trouvees, tentatives_subies, erreurs_subies, jours_avec_cartes, erreurs_faites, passes_faites
         FROM compte_semaine WHERE membre_id = $1 AND semaine = $2`, [membre(cercle, nom), semaine])).rows[0];
    return r ?? { points: 0, raisons_trouvees: 0, tentatives_subies: 0, erreurs_subies: 0, jours_avec_cartes: 0, erreurs_faites: 0, passes_faites: 0 };
  };
  const compteTexte = async (cercle: string, t: Lettre) =>
    (await base.admin.query('SELECT attributions, fausses FROM compte_texte_cercle WHERE cercle_id = $1 AND texte_id = $2', [cercle, id(t)])).rows[0]
      ?? { attributions: 0, fausses: 0 };
  const poser = (nom: string, carte: CarteADeviner, qui: string | null, cercle = FAMILLE.id) =>
    geste(nom, '/api/deviner/poser', { carte: carte.id, visage: qui === null ? null : membre(cercle, qui) });
  const pourquoi = (nom: string, carte: CarteADeviner, raison: number) => geste(nom, '/api/deviner/pourquoi', { carte: carte.id, raison });
  const valider = (nom: string, cercle: string) => geste(nom, '/api/deviner/valider', { cercle });
  const pseudos = (e: Extract<EtapeDeviner, { ouverte: true }>) => e.proposes.map((v) => nomDuMembre.get(v.id));

  // Les clés de tirage de regles.md, pour Marie (cercles.ts du moteur : clesChoix ; R8 : « r8|… »).
  const cles = (cercle: string, jour: string) => {
    const k = `|${cercle}|${(J.Marie as Joueur).id}|${jourDeDate(jour)}|`;
    return { surprise: `surprise${k}`, hasard: `hasard${k}`, cachee: `cachee${k}`, ordre: `ordre${k}` };
  };

  before(async () => {
    base = await baseDeTest('roles');
    await poserLesTextes(base);
    await base.module('proprietaire').query('INSERT INTO carte_accord (version, empreinte, nouvel_accord) VALUES (1, $1, true)', ['c'.repeat(64)]);
    for (const [nom, rond] of [['Thomas', 'T'], ['Marie', 'M'], ['Hugo', 'H'], ['Ines', 'I'], ['Paul', 'P'], ['Lea', 'L']] as const) {
      J[nom] = await nouveauJoueur(base, `${nom}-K9`, rond);
    }
    // Le cercle à part porte un autre traceur.
    for (const [nom, rond] of [['Zoe', 'Z'], ['Yann', 'Y'], ['Xavier', 'X'], ['Wanda', 'W']] as const) J[nom] = await nouveauJoueur(base, `${nom}-Z3`, rond);
    const n = (nom: string) => (J[nom] as Joueur);
    // Le tirage de regles.md : les journées donnent leurs tirages comme des entrées (noms → identifiants des joueurs).
    const ids = (...noms: string[]) => noms.map((x) => n(x).id);
    const script: Record<string, string[]> = {};
    const poser1 = (jour: string, cercle: string, o: { surprise?: string[]; hasard?: string[]; cachee?: string[]; ordre?: string[] }) => {
      const k = cles(cercle, jour);
      if (o.surprise) script[k.surprise] = ids(...o.surprise);
      if (o.hasard) script[k.hasard] = ids(...o.hasard);
      if (o.cachee) script[k.cachee] = ids(...o.cachee);
      if (o.ordre) script[k.ordre] = ids(...o.ordre);
    };
    poser1(JOUR(0), FAMILLE.id, { surprise: ['Paul', 'Ines', 'Thomas'], hasard: ['Ines', 'Thomas'], cachee: ['Paul'], ordre: ['Ines', 'Hugo'] });
    poser1(JOUR(1), FAMILLE.id, { surprise: ['Hugo', 'Paul', 'Thomas'], hasard: ['Paul', 'Thomas'], cachee: ['Thomas'], ordre: ['Hugo', 'Ines'] });
    poser1(JOUR(2), FAMILLE.id, { cachee: ['Ines'], ordre: ['Paul', 'Hugo'] });
    poser1(JOUR(3), FAMILLE.id, { cachee: ['Ines'], ordre: ['Paul', 'Thomas'] });
    poser1(JOUR(4), FAMILLE.id, { surprise: ['Paul', 'Hugo', 'Thomas'], hasard: ['Hugo', 'Thomas'], cachee: ['Hugo'], ordre: ['Ines', 'Paul'] });
    script[`r8|${n('Marie').id}|${jourDeDate(JOUR(4))}|${n('Hugo').id}|`] = [FAMILLE.id];
    poser1(JOUR(5), FAMILLE.id, { cachee: ['Thomas'] });
    poser1(JOUR(6), FAMILLE.id, { cachee: ['Thomas'], ordre: ['Paul', 'Ines'] });
    ecrit = tirageDesJournees(script);
    clesEcrites = Object.keys(script);
    s = await serveurDeviner(base, A_PARIS(JOUR(0), 8), ecrit.hasard);

    // Les cercles, et leurs membres dans l'ordre d'arrivée : « Famille » a deux semaines ; « Amis » est créé par Léa le
    // mercredi à midi, et Marie puis Hugo y entrent l'après-midi même.
    const placer = async (cercle: { id: string; nom: string }, noms: readonly string[], arrivees: readonly Date[]) => {
      await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [cercle.id, cercle.nom]);
      for (const [i, nom] of noms.entries()) {
        const r = await base.admin.query<{ id: string }>(
          `INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, $4, $5) RETURNING id`,
          [cercle.id, n(nom).id, n(nom).rond, i === 0, arrivees[i]]);
        membreDe.set(`${cercle.id}:${nom}`, (r.rows[0] as { id: string }).id);
        nomDuMembre.set((r.rows[0] as { id: string }).id, nom);
      }
    };
    const famille = ['Thomas', 'Marie', 'Hugo', 'Ines', 'Paul'];
    await placer(FAMILLE, famille, famille.map((_x, i) => new Date(Date.UTC(2026, 9, 5, 8, 0, i))));
    await placer(AMIS, ['Lea', 'Marie', 'Hugo'], [A_PARIS(JOUR(2), 12), A_PARIS(JOUR(2), 15), A_PARIS(JOUR(2), 16)]);
    // Un cercle à part : Zoé, Yann et Xavier n'ont rien à voir avec Famille ni Amis.
    await placer(AUTRE, ['Zoe', 'Yann', 'Xavier', 'Wanda'], [0, 1, 2, 3].map((i) => new Date(Date.UTC(2026, 9, 5, 9, 0, i))));

    // Les réponses du tableau. Inès a répondu à F à 18h04 : en retard, acceptée (règle 6).
    for (const t of Object.keys(TABLE) as Lettre[]) {
      for (const [nom, r] of Object.entries(TABLE[t])) {
        if (r === null) continue;
        await base.admin.query(
          'INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, en_retard, consentement_id) VALUES ($1, $2, $3, $4, $5, $6)',
          [n(nom).id, id(t), 'jour', chiffrerReponse(CLE_REPONSES_TEST, n(nom).id, id(t), claire(r)), t === 'F' && nom === 'Ines', n(nom).consentement]);
      }
      // Le cercle à part répond aussi, toujours la même chose.
      for (const nom of ['Zoe', 'Yann', 'Xavier', 'Wanda']) {
        await base.admin.query('INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, $3, $4, $5)',
          [n(nom).id, id(t), 'jour', chiffrerReponse(CLE_REPONSES_TEST, n(nom).id, id(t), { position: 4, raison: 1 }), n(nom).consentement]);
      }
    }
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  // ----------------------------------------------------------------------------------------------------------------

  describe('les journées J1 à J6 de regles.md, rejouées par le serveur', () => {
    test('J1 · lundi : une manche ordinaire, curseurs flous (médiane 1/2, R3, carte « qui et pourquoi » en dernier)', async () => {
      s.horloge.regler(A_PARIS(JOUR(0), 8));
      const a = await aujourdhui('Marie');
      // Avant l'ouverture : la manche existe, sans cartes (R10) ; « Amis » n'existe pas encore pour le jeu (endormi).
      assert.deepEqual(a.etape, { type: 'deviner', ouverte: false, cercle: FAMILLE, rang: 1, total: 1 });
      assert.deepEqual([a.repere.deviner, a.repere.cercles], ['en_cours', []]);
      assert.equal((await base.admin.query('SELECT 1 FROM manche')).rowCount, 0, 'GET n’écrit rien');
      const e = await ouvrir('Marie', FAMILLE.id);
      assert.deepEqual(await auteursDe(e.cartes), ['Ines', 'Hugo', 'Paul']);
      assert.deepEqual(e.cartes.map((k) => k.raison === 'cachee' ? 'cachee' : k.raison === 'aucune' ? 'aucune' : k.raison.rang), [3, 2, 'cachee']);
      assert.deepEqual(e.cartes.map((k) => k.position), [2, 5, 2]);
      assert.deepEqual(pseudos(e), ['Thomas', 'Hugo', 'Ines', 'Paul']);
      assert.equal(e.texteHier.id, id('A'));
      assert.equal(e.raisonsHier?.length, 4);
      // Marie : Thomas sur la carte d'Inès, Hugo sur la sienne, Paul et « R4 » sur la carte cachée ; puis Valider.
      await poser('Marie', e.cartes[0] as CarteADeviner, 'Thomas');
      await poser('Marie', e.cartes[1] as CarteADeviner, 'Hugo');
      await poser('Marie', e.cartes[2] as CarteADeviner, 'Paul');
      const apres = ouvert((await pourquoi('Marie', e.cartes[2] as CarteADeviner, 4)).donnees);
      assert.deepEqual(apres.cartes.map((k) => [k.pose && nomDuMembre.get(k.pose), k.pourquoi, k.passee]), [['Thomas', null, false], ['Hugo', null, false], ['Paul', 4, false]]);
      const v = (await valider('Marie', FAMILLE.id)).donnees as Aujourdhui;
      assert.equal(v.etape.type, 'en_attendant', 'plus rien à deviner : l’étape suivante');
      assert.equal(v.repere.deviner, 'fait');
      assert.deepEqual(await verdictsDe(e.cartes), ['faux', 'juste', 'juste_et_raison']);
      assert.deepEqual(await compteTexte(FAMILLE.id, 'A'), { attributions: 3, fausses: 1 });
      const m = await comptes(FAMILLE.id, 'Marie');
      assert.deepEqual([m.points, m.raisons_trouvees, m.erreurs_faites, m.passes_faites, m.jours_avec_cartes], [2, 1, 1, 0, 1]);
      assert.deepEqual([(await comptes(FAMILLE.id, 'Ines')).tentatives_subies, (await comptes(FAMILLE.id, 'Ines')).erreurs_subies], [1, 1]);
      // Le « pourquoi » est chiffré en base, lié à sa carte (P-02).
      const k = (await base.admin.query<{ pourquoi: Buffer }>('SELECT pourquoi FROM carte WHERE id = $1', [(e.cartes[2] as CarteADeviner).id])).rows[0];
      assert.equal(dechiffrerPourquoi(CLE_REPONSES_TEST, (e.cartes[2] as CarteADeviner).id, k?.pourquoi as Buffer), 4);
    });

    test('J2 · mardi : deux réponses identiques (Paul remplacé par Thomas, R4), puis un jumeau qui compte juste (D-024)', async () => {
      s.horloge.regler(A_PARIS(JOUR(1), 9));
      const e = await ouvrir('Marie', FAMILLE.id);
      assert.deepEqual(await auteursDe(e.cartes), ['Hugo', 'Ines', 'Thomas']);
      assert.equal(e.cartes[2]?.raison, 'cachee');
      await poser('Marie', e.cartes[0] as CarteADeviner, 'Paul');
      await poser('Marie', e.cartes[1] as CarteADeviner, 'Ines');
      await poser('Marie', e.cartes[2] as CarteADeviner, 'Thomas');
      await pourquoi('Marie', e.cartes[2] as CarteADeviner, 2);
      await valider('Marie', FAMILLE.id);
      assert.deepEqual(await verdictsDe(e.cartes), ['jumeau', 'juste', 'juste']);
      const m = await comptes(FAMILLE.id, 'Marie');
      assert.deepEqual([m.points, m.raisons_trouvees, m.erreurs_faites], [5, 1, 1]);
      // Le Mystère : une tentative sur la carte de Hugo, sans erreur ; ce n'est pas une « surprise » de Hugo.
      const h = await comptes(FAMILLE.id, 'Hugo');
      assert.deepEqual([h.tentatives_subies, h.erreurs_subies], [2, 0], 'lundi et mardi, sans erreur');
      assert.deepEqual(await compteTexte(FAMILLE.id, 'B'), { attributions: 3, fausses: 0 });
    });

    test('J3 · mercredi : deux cartes identiques servies ensemble ; redistribution ; Thomas, absent hier, proposé', async () => {
      s.horloge.regler(A_PARIS(JOUR(2), 8));
      const a = await aujourdhui('Marie');
      // « Amis » existe depuis midi... d'aujourd'hui seulement à 12h : à 8h, Marie n'y est pas encore. Une seule manche.
      assert.deepEqual(a.etape, { type: 'deviner', ouverte: false, cercle: FAMILLE, rang: 1, total: 1 });
      const e = await ouvrir('Marie', FAMILLE.id);
      assert.deepEqual(await auteursDe(e.cartes), ['Paul', 'Hugo', 'Ines']);
      assert.deepEqual(pseudos(e), ['Thomas', 'Hugo', 'Ines', 'Paul']);
      await poser('Marie', e.cartes[0] as CarteADeviner, 'Thomas');
      await poser('Marie', e.cartes[1] as CarteADeviner, 'Ines');
      await poser('Marie', e.cartes[2] as CarteADeviner, 'Hugo');
      await pourquoi('Marie', e.cartes[2] as CarteADeviner, 3);
      // À 17h, Marie est dans « Amis » (entrée l'après-midi) : le cercle est endormi aujourd'hui, il n'a pas de manche.
      s.horloge.regler(A_PARIS(JOUR(2), 17));
      const b = await aujourdhui('Marie');
      assert.deepEqual(b.repere.cercles, [], 'un cercle endormi n’est pas nommé');
      assert.equal(ouvert(b).total, 1);
      await valider('Marie', FAMILLE.id);
      assert.deepEqual(await verdictsDe(e.cartes), ['faux', 'juste', 'juste_et_raison']);
      // Pour Le Mystère, chaque auteur désigné devient celui de la carte où on l'a posé : Inès, puis Hugo.
      assert.deepEqual([(await comptes(FAMILLE.id, 'Paul')).erreurs_subies, (await comptes(FAMILLE.id, 'Ines')).tentatives_subies,
        (await comptes(FAMILLE.id, 'Hugo')).tentatives_subies], [1, 3, 3]);
      const m = await comptes(FAMILLE.id, 'Marie');
      assert.deepEqual([m.points, m.raisons_trouvees, m.erreurs_faites, m.jours_avec_cartes], [7, 2, 2, 3]);
    });

    test('J4 · jeudi : deux cercles, et Hugo dans les deux (R8 : servi dans « Amis », absent de « Famille »)', async () => {
      s.horloge.regler(A_PARIS(JOUR(3), 8));
      const a = await aujourdhui('Marie');
      assert.deepEqual(a.etape, { type: 'deviner', ouverte: false, cercle: FAMILLE, rang: 1, total: 2 });
      assert.deepEqual([a.repere.deviner, a.repere.cercles], ['en_cours', [{ nom: FAMILLE.nom, etat: 'en_cours' }, { nom: AMIS.nom, etat: 'a_venir' }]]);
      const f = await ouvrir('Marie', FAMILLE.id);
      assert.deepEqual(await auteursDe(f.cartes), ['Paul', 'Thomas', 'Ines']);
      assert.deepEqual(pseudos(f), ['Thomas', 'Ines', 'Paul'], 'le visage de Hugo n’est pas proposé dans « Famille »');
      await poser('Marie', f.cartes[0] as CarteADeviner, 'Paul');
      await poser('Marie', f.cartes[1] as CarteADeviner, 'Ines');
      await poser('Marie', f.cartes[2] as CarteADeviner, 'Thomas');
      const apres = (await valider('Marie', FAMILLE.id)).donnees as Aujourdhui;
      assert.deepEqual(apres.etape, { type: 'deviner', ouverte: false, cercle: { id: AMIS.id, nom: AMIS.nom }, rang: 2, total: 2 });
      assert.deepEqual(apres.repere.cercles, [{ nom: FAMILLE.nom, etat: 'fait' }, { nom: AMIS.nom, etat: 'en_cours' }]);
      const am = await ouvrir('Marie', AMIS.id);
      assert.equal(am.cercle.id, AMIS.id);
      assert.equal(am.rang, 2);
      assert.deepEqual(await auteursDe(am.cartes), ['Hugo']);
      assert.equal(am.cartes[0]?.raison, 'cachee', 'une manche d’une seule carte est la carte « qui et pourquoi »');
      assert.deepEqual(pseudos(am), ['Lea', 'Hugo']);
      await poser('Marie', am.cartes[0] as CarteADeviner, 'Hugo', AMIS.id);
      await pourquoi('Marie', am.cartes[0] as CarteADeviner, 1);
      await valider('Marie', AMIS.id);
      assert.deepEqual(await verdictsDe(f.cartes), ['juste', 'faux', 'faux']);
      assert.deepEqual(await verdictsDe(am.cartes), ['juste']);
      assert.equal((await comptes(FAMILLE.id, 'Marie')).points, 8);
      assert.equal((await comptes(AMIS.id, 'Marie')).points, 1, 'les points se comptent par cercle');
      const fin = await aujourdhui('Marie');
      assert.deepEqual([fin.repere.deviner, fin.repere.cercles], ['fait', [{ nom: FAMILLE.nom, etat: 'fait' }, { nom: AMIS.nom, etat: 'fait' }]]);
    });

    test('J5 · vendredi : R8 par tirage ; 18h arrive en pleine manche, 17:59:59 contre 18:00:00', async () => {
      s.horloge.regler(A_PARIS(JOUR(4), 12));
      const f = await ouvrir('Marie', FAMILLE.id);
      assert.deepEqual(await auteursDe(f.cartes), ['Ines', 'Paul', 'Hugo']);
      await poser('Marie', f.cartes[0] as CarteADeviner, 'Ines');
      await poser('Marie', f.cartes[1] as CarteADeviner, 'Thomas');
      // Marie ferme l'appli sans valider ; à 12h05, elle joue « Amis » (le serveur accepte l'ouverture de toute manche du
      // jour ; regles.md fait jouer « Amis » avant d'avoir validé « Famille »).
      s.horloge.regler(A_PARIS(JOUR(4), 12, 5));
      const r = (await geste('Marie', '/api/deviner/ouvrir', { cercle: AMIS.id })).donnees as Aujourdhui;
      // L'écran reste sur la manche de « Famille », la première pas validée (règle 3) : l'application ne montrerait
      // « Amis » qu'après. Le serveur, lui, accepte les gestes : on lit ici les cartes d'« Amis » en base.
      assert.equal(ouvert(r).cercle.id, FAMILLE.id);
      const am = { cartes: (await base.admin.query<{ id: string }>(
        `SELECT k.id FROM carte k JOIN manche m ON m.id = k.manche_id WHERE m.devineur_membre_id = $1 AND m.jour = $2 ORDER BY k.ordre`,
        [membre(AMIS.id, 'Marie'), JOUR(4)])).rows as unknown as CarteADeviner[] };
      assert.deepEqual(await auteursDe(am.cartes), ['Lea']);
      // Un seul visage proposé : celui de Hugo l'est dans « Famille » (R8).
      assert.equal((await geste('Marie', '/api/deviner/poser', { carte: (am.cartes[0] as CarteADeviner).id, visage: membre(AMIS.id, 'Hugo') }, 409)).erreur,
        'visage_non_propose');
      await poser('Marie', am.cartes[0] as CarteADeviner, 'Lea', AMIS.id);
      await pourquoi('Marie', am.cartes[0] as CarteADeviner, 1);
      await valider('Marie', AMIS.id);
      // L'étape reste la manche de « Famille », pas validée.
      const a = await aujourdhui('Marie');
      assert.equal(ouvert(a).cercle.id, FAMILLE.id);
      assert.deepEqual(a.repere.cercles, [{ nom: FAMILLE.nom, etat: 'en_cours' }, { nom: AMIS.nom, etat: 'fait' }]);
      // 17:59:59 : un geste passe encore (poser puis retirer Hugo sur la carte cachée : elle redevient vide).
      s.horloge.regler(A_PARIS(JOUR(4), 17, 59, 59));
      await poser('Marie', f.cartes[2] as CarteADeviner, 'Hugo');
      await poser('Marie', f.cartes[2] as CarteADeviner, null);
      // 18:00:00 : la manche est fermée, telle qu'elle était.
      s.horloge.regler(A_PARIS(JOUR(4), 18));
      for (const [route, corps] of [
        ['/api/deviner/poser', { carte: (f.cartes[2] as CarteADeviner).id, visage: membre(FAMILLE.id, 'Hugo') }],
        ['/api/deviner/pourquoi', { carte: (f.cartes[2] as CarteADeviner).id, raison: 2 }],
        ['/api/deviner/passer', { carte: (f.cartes[0] as CarteADeviner).id }],
        ['/api/deviner/valider', { cercle: FAMILLE.id }],
      ] as const) {
        assert.equal((await geste('Marie', route, corps, 409)).erreur, 'manche_fermee', route);
      }
      assert.deepEqual(await verdictsDe(f.cartes), ['juste', 'faux', 'passe']);
      assert.deepEqual(await verdictsDe(am.cartes), ['juste_et_raison']);
      const m = await comptes(FAMILLE.id, 'Marie');
      assert.deepEqual([m.points, m.erreurs_faites, m.passes_faites, m.jours_avec_cartes], [9, 5, 1, 5]);
      assert.deepEqual([(await comptes(AMIS.id, 'Marie')).points, (await comptes(AMIS.id, 'Marie')).raisons_trouvees], [2, 1]);
      // À 18h, le nouveau jour : la manche du samedi (texte F), pas encore ouverte.
      const nouveau = await aujourdhui('Marie');
      assert.deepEqual(nouveau.etape, { type: 'deviner', ouverte: false, cercle: FAMILLE, rang: 1, total: 2 });
    });

    test('J6 · samedi : la réponse en retard d’Inès n’est pas servie ; deux cartes ; Hugo n’ouvre pas le jeu', async () => {
      s.horloge.regler(A_PARIS(JOUR(5), 10));
      const f = await ouvrir('Marie', FAMILLE.id);
      assert.deepEqual(await auteursDe(f.cartes), ['Paul', 'Thomas']);
      assert.equal(f.cartes[1]?.raison, 'cachee', 'une manche à deux cartes met la carte « qui et pourquoi » en second');
      assert.deepEqual(pseudos(f), ['Thomas', 'Ines', 'Paul'], 'Inès, en retard, reste proposée ; Hugo est servi dans « Amis »');
      await poser('Marie', f.cartes[0] as CarteADeviner, 'Paul');
      await poser('Marie', f.cartes[1] as CarteADeviner, 'Thomas');
      await pourquoi('Marie', f.cartes[1] as CarteADeviner, 1);
      await valider('Marie', FAMILLE.id);
      const am = await ouvrir('Marie', AMIS.id);
      assert.deepEqual(await auteursDe(am.cartes), ['Hugo']);
      await poser('Marie', am.cartes[0] as CarteADeviner, 'Hugo', AMIS.id);
      await pourquoi('Marie', am.cartes[0] as CarteADeviner, 3);
      await valider('Marie', AMIS.id);
      assert.deepEqual(await verdictsDe(f.cartes), ['juste', 'juste_et_raison']);
      assert.deepEqual(await verdictsDe(am.cartes), ['juste']);
      // Hugo n'ouvre pas le jeu : sa manche n'existe pas, elle n'a pas de cartes (R10).
      s.horloge.regler(A_PARIS(JOUR(5), 18));
      assert.equal((await base.admin.query('SELECT 1 FROM manche WHERE devineur_membre_id = ANY ($1::uuid[]) AND jour = $2',
        [[membre(FAMILLE.id, 'Hugo'), membre(AMIS.id, 'Hugo')], JOUR(5)])).rowCount, 0);
    });

    test('les comptes de Marie après J1 à J6, dans « Famille » : ceux de regles.md (J7, moins sa manche du dimanche)', async () => {
      // regles.md, J7 : Marie finit la semaine à 14 justes, 5 erreurs, 1 passe, 4 raisons cachées, 7 jours avec cartes ;
      // sa manche du dimanche y ajoute 3 justes et une raison cachée.
      const m = await comptes(FAMILLE.id, 'Marie');
      assert.deepEqual([m.points, m.erreurs_faites, m.passes_faites, m.raisons_trouvees, m.jours_avec_cartes], [14 - 3, 5, 1, 4 - 1, 7 - 1]);
      // Les attributions de Marie, texte par texte (passes exclues), dans « Famille ».
      const t = await Promise.all((['A', 'B', 'C', 'D', 'E', 'F'] as Lettre[]).map((x) => compteTexte(FAMILLE.id, x)));
      assert.deepEqual(t.map((x) => [x.attributions, x.fausses]), [[3, 1], [3, 0], [3, 1], [3, 2], [2, 1], [2, 0]]);
      // Chaque tirage donné par regles.md pour J1 à J6 a servi.
      for (const k of clesEcrites.filter((x) => !x.includes(`|${jourDeDate(JOUR(6))}|`))) assert.ok(ecrit.utilisees.has(k), `tirage écrit non utilisé : ${k}`);
      assert.deepEqual(ecrit.manquants, [], 'chaque élément d’un tirage écrit était bien parmi ceux à ordonner');
    });
  });

  // ----------------------------------------------------------------------------------------------------------------

  describe('les gestes et leurs refus', () => {
    test('le brouillon gardé à chaque geste ; changer de visage garde le « pourquoi » ; passer et retirer l’effacent', async () => {
      s.horloge.regler(A_PARIS(JOUR(0), 10));
      const e = await ouvrir('Thomas', FAMILLE.id);
      const cachee = e.cartes.find((k) => k.raison === 'cachee') as CarteADeviner;
      const autre = e.cartes.find((k) => k.raison !== 'cachee') as CarteADeviner;
      assert.equal((await geste('Thomas', '/api/deviner/pourquoi', { carte: cachee.id, raison: 2 }, 409)).erreur, 'pourquoi_sans_visage');
      assert.equal((await geste('Thomas', '/api/deviner/pourquoi', { carte: autre.id, raison: 2 }, 409)).erreur, 'carte_inconnue');
      await poser('Thomas', cachee, 'Hugo');
      await pourquoi('Thomas', cachee, 2);
      let x = ouvert((await poser('Thomas', cachee, 'Ines')).donnees).cartes.find((k) => k.id === cachee.id) as CarteADeviner;
      assert.deepEqual([x.pose && nomDuMembre.get(x.pose), x.pourquoi], ['Ines', 2], 'changer de visage garde le « pourquoi »');
      // Un visage une fois : Inès est sur la carte cachée.
      assert.equal((await geste('Thomas', '/api/deviner/poser', { carte: autre.id, visage: membre(FAMILLE.id, 'Ines') }, 409)).erreur, 'visage_deja_pose');
      x = ouvert((await geste('Thomas', '/api/deviner/passer', { carte: cachee.id })).donnees).cartes.find((k) => k.id === cachee.id) as CarteADeviner;
      assert.deepEqual([x.pose, x.pourquoi, x.passee], [null, null, true], 'passer efface le visage et le « pourquoi »');
      await poser('Thomas', autre, 'Ines');
      const troisieme = e.cartes.find((k) => k.id !== cachee.id && k.id !== autre.id) as CarteADeviner;
      assert.equal((await geste('Thomas', '/api/deviner/poser', { carte: troisieme.id, visage: membre(FAMILLE.id, 'Ines') }, 409)).erreur, 'visage_deja_pose');
      // Thomas ne se propose pas à lui-même ; un membre d'un autre cercle non plus.
      for (const v of [membre(FAMILLE.id, 'Thomas'), membre(AUTRE.id, 'Zoe'), 'inconnu']) {
        assert.equal((await geste('Thomas', '/api/deviner/poser', { carte: troisieme.id, visage: v }, 409)).erreur, 'visage_non_propose');
      }
      assert.equal((await geste('Thomas', '/api/deviner/poser', { carte: 'inconnue', visage: null }, 409)).erreur, 'carte_inconnue');
      await valider('Thomas', FAMILLE.id);
      assert.equal((await geste('Thomas', '/api/deviner/poser', { carte: troisieme.id, visage: null }, 409)).erreur, 'deja_validee');
      assert.equal((await geste('Thomas', '/api/deviner/valider', { cercle: FAMILLE.id }, 409)).erreur, 'deja_validee');
      // Une carte passée compte contre Le Sans-Faute ; une carte où rien n'est posé aussi (règle 10).
      const t = await comptes(FAMILLE.id, 'Thomas');
      assert.equal(t.passes_faites, 2);
      // `ouvrir` sur une manche déjà ouverte : sans effet.
      const r = await geste('Thomas', '/api/deviner/ouvrir', { cercle: FAMILLE.id });
      assert.equal(r.ok, true);
      assert.equal((await comptes(FAMILLE.id, 'Thomas')).jours_avec_cartes, 1);
      assert.equal((await geste('Thomas', '/api/deviner/ouvrir', { cercle: AMIS.id }, 404)).erreur, 'introuvable');
      // Des corps mal formés.
      for (const corps of [{ carte: cachee.id }, { carte: cachee.id, visage: 3 }, { carte: cachee.id, visage: null, x: 1 }]) {
        assert.equal((await geste('Thomas', '/api/deviner/poser', corps, 400)).erreur, 'requete_invalide');
      }
      assert.equal((await geste('Thomas', '/api/deviner/pourquoi', { carte: cachee.id, raison: 5 }, 400)).erreur, 'requete_invalide');
      assert.equal((await geste('Thomas', '/api/deviner/pourquoi', { carte: cachee.id, raison: 'aucune' }, 400)).erreur, 'requete_invalide');
      assert.equal((await s.demande('POST', '/api/deviner/poser', { corps: { carte: cachee.id, visage: null } })).json.erreur, 'non_connecte');
    });

    test('deux appareils en même temps : une seule manche ; deux gestes à la suite, jamais l’un sur l’autre', async () => {
      s.horloge.regler(A_PARIS(JOUR(0), 11));
      const [a, b] = await Promise.all([geste('Paul', '/api/deviner/ouvrir', { cercle: FAMILLE.id }), geste('Paul', '/api/deviner/ouvrir', { cercle: FAMILLE.id })]);
      const ea = ouvert(a.donnees);
      assert.deepEqual(ouvert(b.donnees).cartes.map((k) => k.id), ea.cartes.map((k) => k.id));
      assert.equal((await base.admin.query('SELECT 1 FROM manche WHERE devineur_membre_id = $1', [membre(FAMILLE.id, 'Paul')])).rowCount, 1);
      assert.equal((await comptes(FAMILLE.id, 'Paul')).jours_avec_cartes, 1);
      // Deux appareils posent le même visage sur deux cartes en même temps : l'un passe, l'autre est refusé.
      const [k1, k2] = ea.cartes as [CarteADeviner, CarteADeviner];
      const r = await Promise.all([
        appel('Paul', 'POST', '/api/deviner/poser', { carte: k1.id, visage: membre(FAMILLE.id, 'Hugo') }),
        appel('Paul', 'POST', '/api/deviner/poser', { carte: k2.id, visage: membre(FAMILLE.id, 'Hugo') }),
      ]);
      assert.deepEqual(r.map((x) => x.statut).sort(), [200, 409]);
      const poses = (await base.admin.query('SELECT count(*)::int AS n FROM carte WHERE visage_membre_id = $1 AND id = ANY ($2::uuid[])',
        [membre(FAMILLE.id, 'Hugo'), ea.cartes.map((k) => k.id)])).rows[0];
      assert.equal(poses?.n, 1);
      const p = await comptes(FAMILLE.id, 'Paul');
      assert.equal(p.points + p.erreurs_faites + p.passes_faites, ea.cartes.length, 'chaque carte comptée une fois, ni plus ni moins');
    });

    test('`POST /api/geste` : Le Cercle regardé pendant une manche ouverte, compté une fois par manche', async () => {
      s.horloge.regler(A_PARIS(JOUR(0), 12));
      const total = async () => ((await base.admin.query("SELECT nombre FROM compteur WHERE sorte = 'cercle_pendant_deviner'")).rows[0]?.nombre ?? 0) as number;
      const avant = await total();
      // Hugo n'a pas encore ouvert sa manche : rien à compter.
      assert.deepEqual((await geste('Hugo', '/api/geste', { geste: 'cercle_pendant_deviner' })).donnees, { note: true });
      assert.equal(await total(), avant);
      await ouvrir('Hugo', FAMILLE.id);
      await geste('Hugo', '/api/geste', { geste: 'cercle_pendant_deviner' });
      await geste('Hugo', '/api/geste', { geste: 'cercle_pendant_deviner' });
      assert.equal(await total(), avant + 1);
      assert.equal((await geste('Hugo', '/api/geste', { geste: 'autre' }, 400)).erreur, 'requete_invalide');
    });
  });

  // ----------------------------------------------------------------------------------------------------------------

  describe('rien avant 18h, cloisonnement, liste fermée', () => {
    test('liste fermée : l’étape, la carte, le visage, le repère ; aucun auteur, aucun verdict, aucune pause', async () => {
      s.horloge.regler(A_PARIS(JOUR(0), 13));
      const e = await ouvrir('Ines', FAMILLE.id);
      assert.deepEqual(Object.keys(e).sort(), ['cartes', 'cercle', 'ouverte', 'proposes', 'raisonsHier', 'rang', 'texteHier', 'total', 'type']);
      for (const k of e.cartes) assert.deepEqual(Object.keys(k).sort(), ['id', 'passee', 'pose', 'position', 'pourquoi', 'raison']);
      for (const v of e.proposes) assert.deepEqual(Object.keys(v).sort(), ['id', 'pseudo', 'rond']);
      assert.deepEqual(Object.keys(e.texteHier).sort(), ['id', 'lignes', 'titre']);
      const tout = JSON.stringify(await aujourdhui('Ines'));
      for (const mot of ['verdict', 'auteur', 'juste', 'jumeau', 'faux', 'pause', 'vote', 'tension', 'sens', 'Groupe inventé', 'depute']) {
        assert.ok(!tout.includes(mot), `« ${mot} » dans Aujourd’hui`);
      }
    });

    test('les numéros des cartes sont tirés pour chaque joueur, chaque cercle et chaque jour', async () => {
      const r = await base.admin.query<{ id: string; auteur: string; devineur: string; jour: string }>(
        'SELECT k.id, k.auteur_membre_id AS auteur, m.devineur_membre_id AS devineur, m.jour::text AS jour FROM carte k JOIN manche m ON m.id = k.manche_id');
      assert.ok(r.rows.length > 20);
      assert.equal(new Set(r.rows.map((l) => l.id)).size, r.rows.length);
      for (const l of r.rows) assert.match(l.id, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
      // La carte de Hugo, le lundi, servie à Marie et à Thomas : deux numéros sans rapport.
      const deHugo = r.rows.filter((l) => l.auteur === membre(FAMILLE.id, 'Hugo') && l.jour === JOUR(0));
      assert.ok(deHugo.length >= 2);
      assert.equal(new Set(deHugo.map((l) => l.id)).size, deHugo.length);
      // Un autre devineur du même cercle ne peut rien faire d'une carte de Marie (la base la lui montrerait : le serveur
      // ne regarde que les manches du joueur).
      s.horloge.regler(A_PARIS(JOUR(5), 11));
      const deMarie = (await base.admin.query<{ id: string }>(
        'SELECT k.id FROM carte k JOIN manche m ON m.id = k.manche_id WHERE m.devineur_membre_id = $1 AND m.jour = $2', [membre(FAMILLE.id, 'Marie'), JOUR(5)])).rows;
      for (const k of deMarie) {
        assert.equal((await geste('Thomas', '/api/deviner/passer', { carte: k.id }, 409)).erreur, 'carte_inconnue');
        assert.equal((await geste('Thomas', '/api/deviner/pourquoi', { carte: k.id, raison: 1 }, 409)).erreur, 'carte_inconnue');
        assert.equal((await geste('Zoe', '/api/deviner/poser', { carte: k.id, visage: null }, 409)).erreur, 'carte_inconnue');
        assert.equal((await geste('Zoe', '/api/deviner/pourquoi', { carte: k.id, raison: 2 }, 409)).erreur, 'carte_inconnue');
        assert.equal((await geste('Zoe', '/api/deviner/passer', { carte: k.id }, 409)).erreur, 'carte_inconnue');
      }
    });

    test('la ligne rouge : un membre d’un autre cercle ne reçoit rien, et le traceur ne passe jamais d’un cercle à l’autre', async () => {
      s.horloge.regler(A_PARIS(JOUR(5), 12));
      for (const [route, corps] of [['/api/deviner/ouvrir', { cercle: FAMILLE.id }], ['/api/deviner/valider', { cercle: FAMILLE.id }],
        ['/api/deviner/ouvrir', { cercle: AMIS.id }]] as const) {
        const r = await geste('Zoe', route, corps, 404);
        assert.equal(r.erreur, 'introuvable');
        assert.deepEqual(Object.keys(r).sort(), ['erreur', 'fabricationMinimale', 'horloge', 'ok']);
      }
      const z = await aujourdhui('Zoe');
      const e = z.etape.type === 'deviner' && z.etape.ouverte === false ? await ouvrir('Zoe', AUTRE.id) : ouvert(z);
      const tout = JSON.stringify([z, e, await aujourdhui('Zoe')]);
      for (const mot of ['K9', FAMILLE.id, AMIS.id, ...[...membreDe.entries()].filter(([k]) => !k.startsWith(AUTRE.id)).map(([, v]) => v)]) {
        assert.ok(!tout.includes(mot), `${mot} chez Zoé`);
      }
      // Et l'inverse : rien du cercle à part chez Marie.
      const m = JSON.stringify(await aujourdhui('Marie'));
      for (const mot of ['Z3', AUTRE.id, membre(AUTRE.id, 'Zoe')]) assert.ok(!m.includes(mot), `${mot} chez Marie`);
    });

    test('les réponses inversées (P-26) : ce que Thomas reçoit avant 18h ne dépend ni des réponses du jour de Marie, ni de ses devinettes', async () => {
      s.horloge.regler(A_PARIS(JOUR(5), 13));
      const voir = async () => JSON.stringify(await aujourdhui('Thomas'));
      const avant = await voir();
      // Marie change sa réponse au texte du jour (G) et ses devinettes de « Famille » (elle est validée : on les change en base).
      await base.admin.query('UPDATE reponse SET chiffre = $3 WHERE joueur_id = $1 AND texte_id = $2',
        [(J.Marie as Joueur).id, id('G'), chiffrerReponse(CLE_REPONSES_TEST, (J.Marie as Joueur).id, id('G'), { position: 1, raison: 3 })]);
      await base.admin.query(`UPDATE carte k SET verdict = 'faux' FROM manche m WHERE m.id = k.manche_id AND m.devineur_membre_id = $1 AND m.jour = $2`,
        [membre(FAMILLE.id, 'Marie'), JOUR(5)]);
      assert.equal(await voir(), avant);
      const e = await ouvrir('Thomas', FAMILLE.id);
      await base.admin.query('UPDATE reponse SET chiffre = $3 WHERE joueur_id = $1 AND texte_id = $2',
        [(J.Marie as Joueur).id, id('G'), chiffrerReponse(CLE_REPONSES_TEST, (J.Marie as Joueur).id, id('G'), { position: 5, raison: 0 })]);
      assert.equal(JSON.stringify(ouvert(await aujourdhui('Thomas'))), JSON.stringify(e));
    });

    test('un membre longtemps absent et un membre absent la veille seulement : les autres reçoivent la même chose (P-27)', async () => {
      // Dans le cercle à part : Yann n'a répondu à rien depuis huit jours, Xavier seulement pas hier ; Wanda répond.
      // Puis l'inverse.
      s.horloge.regler(A_PARIS(JOUR(6), 10)); // dimanche : on devine G
      const yann = (J.Yann as Joueur).id;
      const xavier = (J.Xavier as Joueur).id;
      const effacer = (joueur: string, lettres: Lettre[]) => base.admin.query('DELETE FROM reponse WHERE joueur_id = $1 AND texte_id = ANY ($2::text[])', [joueur, lettres.map(id)]);
      const remettre = async (joueur: string, lettres: Lettre[]) => {
        for (const t of lettres) {
          await base.admin.query('INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, $3, $4, $5) ON CONFLICT DO NOTHING',
            [joueur, id(t), 'jour', chiffrerReponse(CLE_REPONSES_TEST, joueur, id(t), { position: 4, raison: 1 }), joueur === yann ? (J.Yann as Joueur).consentement : (J.Xavier as Joueur).consentement]);
        }
      };
      const vu = async () => {
        const a = await aujourdhui('Zoe');
        await base.admin.query('DELETE FROM manche WHERE devineur_membre_id = $1 AND jour = $2', [membre(AUTRE.id, 'Zoe'), JOUR(6)]);
        const avantOuverture = JSON.stringify(a);
        const e = await ouvrir('Zoe', AUTRE.id);
        const sansNumeros = JSON.stringify({ ...e, cartes: e.cartes.map((k) => ({ ...k, id: 'x' })) });
        await base.admin.query('DELETE FROM manche WHERE devineur_membre_id = $1 AND jour = $2', [membre(AUTRE.id, 'Zoe'), JOUR(6)]);
        return [avantOuverture, sansNumeros];
      };
      await effacer(yann, ['A', 'B', 'C', 'D', 'E', 'F', 'G']);
      await effacer(xavier, ['G']);
      const premier = await vu();
      await remettre(yann, ['A', 'B', 'C', 'D', 'E', 'F']);
      await effacer(xavier, ['A', 'B', 'C', 'D', 'E', 'F']);
      const second = await vu();
      assert.deepEqual(second, premier);
    });

    test('les lectures ne changent rien : `GET /api/aujourdhui`, avant et après l’ouverture, chez trois joueurs', async () => {
      s.horloge.regler(A_PARIS(JOUR(6), 11));
      const demandes = [];
      for (const nom of ['Marie', 'Thomas', 'Zoe']) demandes.push(['GET', '/api/aujourdhui', { jeton: await sessionDe(nom) }] as const);
      const statuts = await lecturesSansEffet(s as unknown as ServeurDeTest, base, demandes);
      assert.ok(statuts.every((x) => x === 200));
    });
  });

  // ----------------------------------------------------------------------------------------------------------------

  describe('l’accroche des départs (règle 4)', () => {
    test('un départ avant 18h retire des comptes la carte du partant et la carte où il était posé ; après 18h, rien ne bouge', async () => {
      // Dimanche (J7, texte G) : Marie pose Paul sur la carte d'Inès et Inès sur celle de Paul (deux erreurs), Thomas sur
      // la sienne (juste).
      s.horloge.regler(A_PARIS(JOUR(6), 12));
      const e = await ouvrir('Marie', FAMILLE.id);
      const auteurs = await auteursDe(e.cartes);
      assert.deepEqual([...auteurs].sort(), ['Ines', 'Paul', 'Thomas']);
      const carteDe = (nom: string) => e.cartes[auteurs.indexOf(nom)] as CarteADeviner;
      await poser('Marie', carteDe('Ines'), 'Paul');
      await poser('Marie', carteDe('Paul'), 'Ines');
      await poser('Marie', carteDe('Thomas'), 'Thomas');
      const avant = await comptes(FAMILLE.id, 'Marie');
      const g = await compteTexte(FAMILLE.id, 'G');
      // Paul quitte « Famille » à 13h : l'accroche, puis le départ, dans la même transaction, au nom de Paul.
      s.horloge.regler(A_PARIS(JOUR(6), 13));
      const ctx = { maintenant: s.horloge.maintenant(), session: { id: 'x', joueur: (J.Paul as Joueur).id, etat: 'compte' as const, expireLe: new Date('2027-03-01') }, lecture: false };
      await commeLeJoueur(base.module('jeu'), ctx, async (c: pg.PoolClient) => {
        await s.deviner.avantDepart(c, (J.Paul as Joueur).id, ctx.maintenant, [FAMILLE.id]);
        await c.query('DELETE FROM membre WHERE joueur_id = $1 AND cercle_id = $2', [(J.Paul as Joueur).id, FAMILLE.id]);
      });
      const apres = await comptes(FAMILLE.id, 'Marie');
      assert.deepEqual([apres.points - avant.points, apres.erreurs_faites - avant.erreurs_faites, apres.passes_faites - avant.passes_faites], [0, -2, 0],
        'les deux erreurs partent ; la carte vidée n’est pas une passe');
      assert.deepEqual(await compteTexte(FAMILLE.id, 'G'), { attributions: g.attributions - 2, fausses: g.fausses - 2 });
      // La carte vidée se repose, et se compte de nouveau.
      const a = ouvert(await aujourdhui('Marie'));
      assert.equal(a.cartes.length, 2);
      assert.ok(!a.proposes.some((v) => nomDuMembre.get(v.id) === 'Paul'));
      const videe = a.cartes.find((k) => k.id === carteDe('Ines').id) as CarteADeviner;
      assert.deepEqual([videe.pose, videe.passee], [null, false]);
      await poser('Marie', videe, 'Ines');
      await valider('Marie', FAMILLE.id);
      const fin = await comptes(FAMILLE.id, 'Marie');
      assert.deepEqual([fin.points - avant.points, fin.erreurs_faites - avant.erreurs_faites], [1, -2]);
      // Après 18h, Inès part : sa manche du dimanche est jouée, ses points restent (« scores figés »).
      s.horloge.regler(A_PARIS(JOUR(6), 18, 5));
      const avantInes = await comptes(FAMILLE.id, 'Marie');
      const ctx2 = { ...ctx, maintenant: s.horloge.maintenant(), session: { ...ctx.session, joueur: (J.Ines as Joueur).id } };
      await commeLeJoueur(base.module('jeu'), ctx2, async (c: pg.PoolClient) => {
        await s.deviner.avantDepart(c, (J.Ines as Joueur).id, ctx2.maintenant, [FAMILLE.id]);
        await c.query('DELETE FROM membre WHERE joueur_id = $1 AND cercle_id = $2', [(J.Ines as Joueur).id, FAMILLE.id]);
      });
      assert.deepEqual(await comptes(FAMILLE.id, 'Marie'), avantInes);
    });
  });
});

// ------------------------------------------------------------------------------------------------------------------
// R3 et le curseur que voit le cercle (intégration 2 ; revue du lot 4, constat 5)
//
// Le décor, jour de jeu du mardi 17 novembre 2026, 10h : « Voisins » (Marie, Paul, Hugo, Inès, Léa) ; dix-huit textes
// de la tension L, sens 0, T07 à T24, un par jour du 31 octobre au 17 novembre, toutes raisons hors tension (chaque
// réponse non neutre pèse 1/2, règle 17). Paul a répondu « Tout à fait d'accord » de T07 (31 octobre) à T22 (15 novembre,
// le jour D − 2) : seize penchants vers le pôle 0, W = 8, son curseur est net, au centre 2/12 = 1/6. Les autres n'ont
// que l'entrée, Neutre. Marie devine T23 (le 16) : Hugo « Tout à fait d'accord » (x = 0), Paul « Plutôt pas d'accord »
// (x = 3/4), Inès « Pas du tout d'accord » (x = 1), Léa Neutre (x = 1/2) ; médiane 5/8.
// - Curseur de Paul net (le bon) : surprises Hugo 5/8, Paul |3/4 − 1/6| = 7/12, Inès 3/8, Léa 1/8. Les deux plus
//   surprenants, Hugo et Paul ; le troisième, tiré parmi Inès et Léa.
// - Curseur de Paul ignoré (médiane pour tous) : Hugo 5/8, Inès 3/8, Paul 1/8, Léa 1/8. Hugo et Inès ; le troisième,
//   tiré parmi Paul et Léa.
// Le tirage du troisième est écrit : Léa d'abord. La carte de Paul n'est donc servie que si R3 compte avec son curseur
// net, et celle d'Inès, que s'il ne le fait pas. Le seizième penchant de Paul est au jour D − 2 : une lecture qui
// s'arrêterait avant le laisserait flou (W = 15/2).

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Deviner, R3 et le curseur que voit le cercle (intégration 2), mode « ${mode} »`, () => {
    type Nom = 'Marie' | 'Paul' | 'Hugo' | 'Ines' | 'Lea';
    type R = { position: 1 | 2 | 3 | 4 | 5; raison: 0 | 1 | 2 | 3 | 4 };
    let base: BaseDeTest;
    let s: Awaited<ReturnType<typeof serveurDeviner>>;
    const J = {} as Record<Nom, Joueur>;
    const M = {} as Record<Nom, string>; // le membre de chacun dans « Voisins »
    const VOISINS = '00000000-0000-4000-8000-0000000b0151';
    const MARDI_10H = A_PARIS('2026-11-17', 10);
    const T = (n: number) => `T${String(n).padStart(2, '0')}`;
    const poser = (nom: Nom, texte: string, r: R, moment: 'entree' | 'jour' = 'jour') => base.admin.query(
      'INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, $3, $4, $5)',
      [J[nom].id, texte, moment, chiffrerReponse(CLE_REPONSES_TEST, J[nom].id, texte, r), J[nom].consentement]);
    const jeton = (nom: Nom) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, J[nom].id, new Date('2027-03-01T00:00:00Z')));

    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
      const lot = lotInvente({ jours: 21, reserves: 0 });
      for (let n = 7; n <= 24; n++) {
        const t = lot.textes.find((x) => x.id === T(n));
        if (!t) throw new Error(`lot inventé : ${T(n)} manque`);
        const { id: _i, role: _r, tension: _t, sens: _s, empreinte: _e, erratum: _er, ...contenu } = t;
        const raisons = contenu.raisons.map((r) => ({ ...r, pole: 'aucun' }));
        await base.module('proprietaire').query(
          "INSERT INTO texte (id, role, tension, sens, contenu, empreinte) VALUES ($1, 'jour', 'L', 0, $2, $3)",
          [T(n), JSON.stringify({ ...contenu, raisons, titre: `Texte ${T(n)}`, ordreRaisons: ['r1', 'r2', 'r3', 'r4'] }), empreinteDe(T(n))]);
        const jour = new Date(Date.UTC(2026, 9, 31 + n - 7)).toISOString().slice(0, 10);
        await base.module('proprietaire').query('INSERT INTO calendrier (jour, texte_id) VALUES ($1, $2)', [jour, T(n)]);
      }
      const noms: readonly Nom[] = ['Marie', 'Paul', 'Hugo', 'Ines', 'Lea'];
      for (const nom of noms) J[nom] = await nouveauJoueur(base, `${nom}-R3V`, nom[0] as string);
      await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, 'Voisins-R3V', 'T01', 'T02', 'T03')", [VOISINS]);
      for (const [i, nom] of noms.entries()) {
        M[nom] = ((await base.admin.query<{ id: string }>(
          `INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, $4, $5) RETURNING id`,
          [VOISINS, J[nom].id, J[nom].rond, i === 0, new Date(Date.UTC(2026, 9, 5, 8, 0, i))])).rows[0] as { id: string }).id;
        for (const t of ['T01', 'T02', 'T03']) await poser(nom, t, { position: 3, raison: 1 }, 'entree');
      }
      for (let n = 7; n <= 22; n++) await poser('Paul', T(n), { position: 5, raison: 0 });
      await poser('Marie', T(23), { position: 4, raison: 0 });
      await poser('Hugo', T(23), { position: 5, raison: 0 });
      await poser('Paul', T(23), { position: 2, raison: 0 });
      await poser('Ines', T(23), { position: 1, raison: 0 });
      await poser('Lea', T(23), { position: 3, raison: 0 });
      // Le troisième tirage de R3 (« hasard ») : Léa d'abord ; les autres tirages passent au repli.
      const tirage = tirageDesJournees({ [`hasard|${VOISINS}|${J.Marie.id}|${jourDeDate('2026-11-17')}|`]: [J.Lea.id] });
      s = await serveurDeviner(base, MARDI_10H, tirage.hasard, { avecLeCercle: true });
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('Le Cercle montre le curseur net de Paul ; Deviner sert sa carte, parce que R3 compte avec ce même curseur', async () => {
      const marie = await jeton('Marie');
      // Le Cercle, ce mardi à 10h : sur L, seul Paul est net, au centre 1/6.
      const vu = await s.demande('POST', '/api/cercle/voir', { jeton: marie, corps: { cercle: VOISINS } });
      assert.equal(vu.statut, 200, vu.texte);
      const barreL = vu.json.donnees.barres.find((b: { tension: string }) => b.tension === 'L');
      assert.deepEqual(barreL, { tension: 'L', nets: [{ membre: M.Paul, centre: 167 }], flous: [M.Marie, M.Hugo, M.Ines, M.Lea] });
      // Deviner, au même instant : la manche de Marie sur T23.
      const r = await s.demande('POST', '/api/deviner/ouvrir', { jeton: marie, corps: { cercle: VOISINS } });
      assert.equal(r.statut, 200, r.texte);
      const auteurs = (await base.admin.query<{ auteur: string }>(
        `SELECT k.auteur_membre_id AS auteur FROM carte k JOIN manche m ON m.id = k.manche_id
          WHERE m.devineur_membre_id = $1 AND m.jour = '2026-11-17' AND m.texte_id = 'T23'`, [M.Marie])).rows.map((l) => l.auteur);
      const nomDe = new Map(Object.entries(M).map(([nom, membre]) => [membre, nom]));
      assert.deepEqual(auteurs.map((a) => nomDe.get(a)).sort(), ['Hugo', 'Lea', 'Paul'],
        'Hugo et Paul, les plus surprenants avec le curseur net de Paul ; Léa, tirée ; Inès ne l’est que si ce curseur est ignoré');
    });
  });
}

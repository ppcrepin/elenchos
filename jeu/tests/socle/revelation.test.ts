// La révélation de 18h et les titres du dimanche, servis par le serveur (travail 2-7 ; CONTRAT.md, 2.9 ;
// src/serveur/routes/revelation.ts), sur une base d'essai et par le vrai serveur HTTP (toutes les routes du jeu) :
// - les journées J1 à J7 de docs/etape-6/regles.md (section 6), vues à 18h par le serveur : les cartes de Marie telles
//   que Deviner les a jugées (les verdicts des tableaux), l'ordre des étapes (D-011, règle 10), « C'était … » après la
//   redistribution (R4, J3), le jumeau (D-024, J2), « Sa raison » (R5), les points du jour et de la semaine, l'avis de
//   chaque cercle (D-025, règle 10, seuil de trois, réponse en retard comprise), la révélation qui commence au vote d'une
//   manche jamais ouverte (R10, J6), les titres du dimanche (règle 12, J7), figés à partir de 18h11, une fois, et la
//   phrase de la semaine de Marie (règle 18, J7 ; lot 3), dont la lecture se garde dès sa première lecture ;
// - rien avant 18h (P-26) : 17:59:59 contre 18:00:00, la fiche d'un texte avant et après, les réponses inversées ;
// - la reprise (E3), « déjà vu » et les compteurs du soir même (D-066, point 4) ;
// - la ligne rouge : un membre d'un autre cercle ne reçoit rien ; le cas de Hugo (CONTRAT.md, partie 3) ;
// - les départs : à 17h, le partant n'apparaît dans aucune révélation à 18h ; après 18h, le point reste et le pari ne se
//   montre plus (D-067) ; parti puis revenu, il entre comme un nouveau membre ; un titulaire parti ;
// - les titres figés par le planificateur avant le lundi 18h, même si personne n'ouvre le jeu ;
// - les lectures ne changent rien ; le journal ne reçoit aucune valeur de joueur.
// Textes, joueurs et réponses sont inventés (lot inventé, jamais le vrai lot).

import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { after, before, describe, test } from 'node:test';
import { enTransaction } from '../../src/base/connexion.ts';
import type { EtapeRevelation, FichierTextes, Revelation, Visage } from '../../src/contrat.ts';
import { b64url, chiffrerPourquoi, chiffrerReponse } from '../../src/serveur/crypto.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { proposePar, taRaison, typographier, voteAffiche } from '../../src/serveur/phrases.ts';
import { creerPlanificateur } from '../../src/serveur/planificateur.ts';
import { curseurDepuis } from '../../src/regles/portrait.ts';
import { curseurAffiche } from '../../src/serveur/routes/entree.ts';
import { creerRevelation, figerLesTitresEnAttente, tirageDuServeur, titresCeSoir } from '../../src/serveur/routes/revelation.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot, lireTexte, raisonDeRang, type TexteGarde } from '../../src/serveur/textes.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import { baseDeTest, CLE_REPONSES_TEST, commeJoueur, nouveauJoueur, type BaseDeTest, type Joueur } from './aides.ts';
import { lecturesSansEffet } from './aides-lectures.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

// ------------------------------------------------------------------------------------------------------------------
// Le décor de regles.md, section 6 (comme tests/socle/deviner.test.ts, 2-5)

const P = '2026-10-17'; // le texte de rang 1 est celui du jour de jeu P + 1 = dimanche 18 octobre (le texte A)
const LUNDI = '2026-10-19';
const JOUR = (n: number) => { const d = new Date(`${LUNDI}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const A_PARIS = (jour: string, h: number, m = 0, s = 0) => new Date(instantParis(jour, h, m).getTime() + s * 1000);

const TEXTES = {
  A: ['T04', 'S', 0, 'p0 pa c1 c0'], B: ['T05', 'P', 1, 'p1 p1 c0 c0'], C: ['T06', 'T', 0, 'p0 p1 c1 ca'], D: ['T07', 'L', 1, 'p1 p1 c0 c0'],
  E: ['T08', 'P', 0, 'p0 p0 c1 c1'], F: ['T09', 'S', 1, 'p1 pa c0 c1'], G: ['T10', 'L', 0, 'p0 pa c1 c0'], H: ['T11', 'T', 1, 'p1 p1 c0 c0'],
} as const;
type Lettre = keyof typeof TEXTES;
const id = (t: Lettre) => TEXTES[t][0];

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

/** Le lot inventé, dont les textes A à H reçoivent la tension, le sens et les raisons de regles.md (rang k = « Rk »). */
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

type Carte = [auteur: string, visage: string | null, verdict: string, cachee?: boolean, pourquoi?: 1 | 2 | 3 | 4];

describe('la révélation de 18h et les titres du dimanche (2-7)', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  const J: Record<string, Joueur> = {};
  const FAMILLE = { id: '00000000-0000-4000-8000-00000000fa07', nom: 'Famille-K9' };
  const AMIS = { id: '00000000-0000-4000-8000-00000000a307', nom: 'Amis-K9' };
  const AUTRE = { id: '00000000-0000-4000-8000-0000000a0707', nom: 'Autre-Z3' };
  const CAS_HUGO = { id: '00000000-0000-4000-8000-00000000c407', nom: 'CasHugo-Y5' };
  const membres = new Map<string, string>(); // `${cercle}:${nom}` → membre
  const jetons = new Map<string, string>();
  const textes = new Map<Lettre, TexteGarde>();

  const n = (nom: string) => J[nom] as Joueur;
  const membre = (cercle: string, nom: string) => membres.get(`${cercle}:${nom}`) as string;
  const visage = (cercle: string, nom: string): Visage => ({ id: membre(cercle, nom), pseudo: n(nom).pseudo, rond: n(nom).rond });
  const sessionDe = async (nom: string): Promise<string> => {
    const deja = jetons.get(nom);
    if (deja) return deja;
    const jeton = await enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, n(nom).id, new Date('2027-03-01T00:00:00Z')));
    jetons.set(nom, jeton);
    return jeton;
  };
  const appel = async (nom: string, methode: 'GET' | 'POST', chemin: string, corps?: unknown) =>
    s.demande(methode, chemin, { jeton: await sessionDe(nom), ...(corps === undefined ? {} : { corps }) });
  const revelation = async (nom: string): Promise<Revelation> => {
    const r = await appel(nom, 'GET', '/api/revelation');
    assert.equal(r.statut, 200, r.texte);
    return r.json.donnees as Revelation;
  };
  const rien = async (nom: string) => {
    const r = await appel(nom, 'GET', '/api/revelation');
    assert.equal(r.statut, 409, r.texte);
    assert.equal(r.json.erreur, 'rien_a_reveler');
  };
  /** La ligne au-dessus de la barre (règle 10 ; D-130 point 3) : « aussi » quand le cercle penche du côté du vote du
   *  texte (A, C, E et G adoptés, B, D, F et H rejetés : le lot inventé), « lui » de l'autre côté, « partagé » inchangé. */
  const avisLigne = (x: 'adopte' | 'rejete' | 'partage' | 'aussi_adopte') => typographier({
    adopte: "Ton cercle, lui, l'aurait adopté.", rejete: "Ton cercle, lui, l'aurait rejeté.", partage: 'Ton cercle, lui, était partagé.',
    aussi_adopte: "Ton cercle aussi l'aurait adopté.",
  }[x]);
  const raison = (t: Lettre, k: 1 | 2 | 3 | 4) => ({ rang: k, texte: typographier(`Raison ${k} du texte ${t}.`) });
  /** Les étapes « vote » et « auteurs » attendues, pour la réponse de `nom` à ce texte. */
  const voteEtAuteurs = (t: Lettre, nom: string, avis: { cercle: { id: string; nom: string }; avis: unknown }[]): EtapeRevelation[] => {
    const x = textes.get(t) as TexteGarde;
    const sa = TABLE[t][nom];
    const r = sa === null || sa === undefined ? null : claire(sa).raison;
    return [
      { id: 'vote', type: 'vote', vote: voteAffiche(x.vote), avis } as EtapeRevelation,
      { id: 'auteurs', type: 'auteurs', auteurTexte: proposePar(x.auteur), taRaison: taRaison(r === null || r === 0 ? null : raisonDeRang(x, r)) },
    ];
  };
  /** Une carte révélée attendue. */
  const carte = (cercle: string, t: Lettre, auteur: string, o: { pari?: string | null | 'parti'; pourquoi?: 1 | 2 | 3 | 4; verdict: string;
    cachee?: boolean; saRaison?: 1 | 2 | 3 | 4; reponseDe?: string }) => {
    const r = claire(TABLE[t][o.reponseDe ?? auteur] as string);
    const pari = o.pari === undefined || o.pari === null ? null : o.pari === 'parti' ? 'parti'
      : { visage: visage(cercle, o.pari), pourquoi: o.pourquoi === undefined ? null : raison(t, o.pourquoi) };
    return {
      position: r.position, raison: o.cachee ? 'cachee' : r.raison === 0 ? 'aucune' : raison(t, r.raison as 1 | 2 | 3 | 4), pari,
      auteur: visage(cercle, auteur), verdict: o.verdict, saRaison: o.saRaison === undefined ? null : raison(t, o.saRaison),
    };
  };
  const attribution = (cercle: { id: string; nom: string }, ordre: number, rang: number, total: number, c: unknown, points: [number, number] | null) => ({
    id: `a-${cercle.id}-${ordre}`, type: 'attribution', cercle, rang, total, carte: c,
    points: points === null ? null : { aujourdhui: points[0], semaine: points[1] },
  });

  /** Une manche de Marie (ou d'un autre), telle que Deviner l'aurait écrite : cartes, visages posés, verdicts. */
  async function manche(cercle: string, devineur: string, jour: string, t: Lettre, cartes: readonly Carte[]): Promise<void> {
    const m = randomUUID();
    await base.admin.query('INSERT INTO manche (id, cercle_id, devineur_membre_id, jour, texte_id, validee) VALUES ($1, $2, $3, $4, $5, true)',
      [m, cercle, membre(cercle, devineur), jour, id(t)]);
    for (const [i, [auteur, visageDe, verdict, cachee, pourquoi]] of cartes.entries()) {
      const k = randomUUID();
      await base.admin.query(
        `INSERT INTO carte (id, manche_id, cercle_id, ordre, auteur_membre_id, qui_et_pourquoi, visage_membre_id, pourquoi, passee, verdict)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, false, $9)`,
        [k, m, cercle, i + 1, membre(cercle, auteur), cachee === true, visageDe === null ? null : membre(cercle, visageDe),
          pourquoi === undefined ? null : chiffrerPourquoi(CLE_REPONSES_TEST, k, pourquoi), verdict]);
    }
  }
  /** Les comptes de la semaine d'un membre, tels que Deviner et Répondre les tiennent au geste. */
  async function comptes(cercle: string, nom: string, c: { points?: number; raisons?: number; tentatives?: number; erreursSubies?: number;
    jours?: number; erreurs?: number; passes?: number; repondus?: number }, semaine = '2026-10-25'): Promise<void> {
    await base.admin.query(
      `INSERT INTO compte_semaine (cercle_id, membre_id, semaine, points, raisons_trouvees, tentatives_subies, erreurs_subies, jours_avec_cartes,
         erreurs_faites, passes_faites, textes_repondus) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       ON CONFLICT (membre_id, semaine) DO UPDATE SET points = $4, raisons_trouvees = $5, tentatives_subies = $6, erreurs_subies = $7,
         jours_avec_cartes = $8, erreurs_faites = $9, passes_faites = $10, textes_repondus = $11`,
      [cercle, membre(cercle, nom), semaine, c.points ?? 0, c.raisons ?? 0, c.tentatives ?? 0, c.erreursSubies ?? 0, c.jours ?? 0,
        c.erreurs ?? 0, c.passes ?? 0, c.repondus ?? 0]);
  }
  /** Les points que Deviner a déjà ajoutés à la semaine de `nom` pour la manche du jour de jeu qui suit le jour révélé :
   *  dès 18h, elle s'ouvre, et ses gestes entrent au compte de la semaine. Le serveur les retire du total montré (revue
   *  de code du 21 décembre 2026, B2 : rien d'une manche pas encore révélée ; `pointsReveles`, revelation.ts) ; les
   *  comptes que pose le test les y ajoutent donc, comme Deviner l'aurait fait, pour que le total montré reste celui des
   *  jours déjà révélés. (Le décor pose aussi les manches des jours d'après, qui ne pourraient pas encore exister : le
   *  serveur n'en lit pas les réponses, dont le texte n'est pas fermé, et ne les compte pas.) */
  const pointsAVenir = async (cercle: string, nom: string, revele: string): Promise<number> => (await base.admin.query<{ n: number }>(
    `SELECT count(*)::int AS n FROM carte k JOIN manche m ON m.id = k.manche_id
      WHERE m.devineur_membre_id = $1 AND m.jour = $2::date + 1 AND m.jour <= '2026-10-25'
        AND k.verdict IN ('juste', 'juste_et_raison', 'jumeau', 'jumeau_et_raison')
        AND EXISTS (SELECT 1 FROM reponse r JOIN membre a ON a.joueur_id = r.joueur_id WHERE a.id = k.auteur_membre_id AND r.texte_id = m.texte_id)`,
    [membre(cercle, nom), revele])).rows[0]?.n ?? 0;
  /** Les points de la semaine de Marie, vus à la révélation du jour `revele` : `p`, plus ceux de la manche suivante. */
  const pointsDeMarie = async (cercle: string, p: number, revele: string) =>
    comptes(cercle, 'Marie', { points: p + (await pointsAVenir(cercle, 'Marie', revele)) });
  /** Les seuls points de la semaine (les autres comptes restent), vus à la révélation du jour `revele`. */
  const seulsPoints = async (cercle: string, nom: string, p: number, revele: string) => base.admin.query(
    'UPDATE compte_semaine SET points = $3 WHERE membre_id = $1 AND semaine = $2',
    [membre(cercle, nom), '2026-10-25', p + (await pointsAVenir(cercle, nom, revele))]);
  const enOrdre = <T>(l: T[]): T[] => l.sort((a, b) => (JSON.stringify(a) < JSON.stringify(b) ? -1 : 1));
  const titresEnBase = async (cercle: string) => enOrdre((await base.admin.query<{ sorte: string; membre: string | null; texte: string | null }>(
    "SELECT sorte, membre_id AS membre, texte_id AS texte FROM titre WHERE cercle_id = $1 AND jour = '2026-10-25'", [cercle])).rows);
  const compteur = async (sorte: string, jour: string) => Number((await base.admin.query<{ n: number }>(
    'SELECT nombre AS n FROM compteur WHERE sorte = $1 AND jour = $2', [sorte, jour])).rows[0]?.n ?? 0);

  before(async () => {
    base = await baseDeTest('roles');
    await poserLesTextes(base);
    await base.module('proprietaire').query('INSERT INTO carte_accord (version, empreinte, nouvel_accord) VALUES (1, $1, true)', ['c'.repeat(64)]);
    for (const [nom, rond] of [['Thomas', 'T'], ['Marie', 'M'], ['Hugo', 'H'], ['Ines', 'I'], ['Paul', 'P'], ['Lea', 'L']] as const) {
      J[nom] = await nouveauJoueur(base, `${nom}-K9`, rond);
    }
    // Les autres cercles portent un autre traceur.
    for (const [nom, rond] of [['Zoe', 'Z'], ['Yann', 'Y'], ['Xavier', 'X'], ['Wanda', 'W']] as const) J[nom] = await nouveauJoueur(base, `${nom}-Z3`, rond);
    for (const [nom, rond] of [['Uma', 'U'], ['Vic', 'V']] as const) J[nom] = await nouveauJoueur(base, `${nom}-Y5`, rond);
    const lecteur = await base.admin.connect();
    try {
      for (const t of Object.keys(TEXTES) as Lettre[]) textes.set(t, (await lireTexte(lecteur, id(t))) as TexteGarde);
    } finally {
      lecteur.release();
    }
    s = await serveurDeTest(base, A_PARIS(JOUR(0), 8), { CLE_REPONSES: b64url(CLE_REPONSES_TEST) });

    const placer = async (cercle: { id: string; nom: string }, noms: readonly string[], arrivees: readonly Date[]) => {
      await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [cercle.id, cercle.nom]);
      for (const [i, nom] of noms.entries()) {
        const r = await base.admin.query<{ id: string }>(
          'INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, $4, $5) RETURNING id',
          [cercle.id, n(nom).id, n(nom).rond, i === 0, arrivees[i]]);
        membres.set(`${cercle.id}:${nom}`, (r.rows[0] as { id: string }).id);
      }
    };
    const famille = ['Thomas', 'Marie', 'Hugo', 'Ines', 'Paul'];
    await placer(FAMILLE, famille, famille.map((_x, i) => new Date(Date.UTC(2026, 9, 5, 8, 0, i))));
    // « Amis » : Léa le crée le mercredi à midi ; Marie, puis Hugo, y entrent l'après-midi même (regles.md, le décor).
    await placer(AMIS, ['Lea', 'Marie', 'Hugo'], [A_PARIS(JOUR(2), 12), A_PARIS(JOUR(2), 15), A_PARIS(JOUR(2), 16)]);
    await placer(AUTRE, ['Zoe', 'Yann', 'Xavier', 'Wanda'], [0, 1, 2, 3].map((i) => new Date(Date.UTC(2026, 9, 5, 9, 0, i))));
    // Le cas de Hugo (CONTRAT.md, partie 3) : il entre dans un troisième cercle le lundi à 10h, après la fermeture de A.
    await placer(CAS_HUGO, ['Uma', 'Vic', 'Hugo'], [new Date(Date.UTC(2026, 9, 5, 10, 0, 0)), new Date(Date.UTC(2026, 9, 5, 10, 0, 1)), A_PARIS(JOUR(0), 10)]);

    // Les réponses du tableau ; Inès a répondu à F à 18h04, en retard, acceptée (règle 6). Les autres cercles répondent
    // toujours la même chose (Wanda, jamais) ; Uma et Vic, seulement à A.
    for (const t of Object.keys(TABLE) as Lettre[]) {
      for (const [nom, r] of Object.entries(TABLE[t])) {
        if (r === null) continue;
        await base.admin.query('INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, en_retard, consentement_id) VALUES ($1, $2, $3, $4, $5, $6)',
          [n(nom).id, id(t), 'jour', chiffrerReponse(CLE_REPONSES_TEST, n(nom).id, id(t), claire(r)), t === 'F' && nom === 'Ines', n(nom).consentement]);
      }
      for (const nom of ['Zoe', 'Yann', 'Xavier', ...(t === 'A' ? ['Uma', 'Vic'] : [])]) {
        await base.admin.query('INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, $3, $4, $5)',
          [n(nom).id, id(t), 'jour', chiffrerReponse(CLE_REPONSES_TEST, n(nom).id, id(t), { position: 4, raison: 1 }), n(nom).consentement]);
      }
    }
    // Marie a répondu au premier texte d'entrée (règle 15).
    await base.admin.query("INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, 'T01', 'entree', $2, $3)",
      [n('Marie').id, chiffrerReponse(CLE_REPONSES_TEST, n('Marie').id, 'T01', { position: 2, raison: 0 }), n('Marie').consentement]);

    // Les manches de Marie, telles que Deviner les a jugées (regles.md, J1 à J7 : les tableaux « Ce que fait Marie »).
    await manche(FAMILLE.id, 'Marie', JOUR(0), 'A', [['Ines', 'Thomas', 'faux'], ['Hugo', 'Hugo', 'juste'], ['Paul', 'Paul', 'juste_et_raison', true, 4]]);
    await manche(FAMILLE.id, 'Marie', JOUR(1), 'B', [['Hugo', 'Paul', 'jumeau'], ['Ines', 'Ines', 'juste'], ['Thomas', 'Thomas', 'juste', true, 2]]);
    await manche(FAMILLE.id, 'Marie', JOUR(2), 'C', [['Paul', 'Thomas', 'faux'], ['Hugo', 'Ines', 'juste'], ['Ines', 'Hugo', 'juste_et_raison', true, 3]]);
    await manche(FAMILLE.id, 'Marie', JOUR(3), 'D', [['Paul', 'Paul', 'juste'], ['Thomas', 'Ines', 'faux'], ['Ines', 'Thomas', 'faux', true]]);
    await manche(AMIS.id, 'Marie', JOUR(3), 'D', [['Hugo', 'Hugo', 'juste', true, 1]]);
    await manche(FAMILLE.id, 'Marie', JOUR(4), 'E', [['Ines', 'Ines', 'juste'], ['Paul', 'Thomas', 'faux'], ['Hugo', null, 'passe', true]]);
    await manche(AMIS.id, 'Marie', JOUR(4), 'E', [['Lea', 'Lea', 'juste_et_raison', true, 1]]);
    await manche(FAMILLE.id, 'Marie', JOUR(5), 'F', [['Paul', 'Paul', 'juste'], ['Thomas', 'Thomas', 'juste_et_raison', true, 1]]);
    await manche(AMIS.id, 'Marie', JOUR(5), 'F', [['Hugo', 'Hugo', 'juste', true, 3]]);
    await manche(FAMILLE.id, 'Marie', JOUR(6), 'G', [['Paul', 'Paul', 'juste'], ['Ines', 'Ines', 'juste'], ['Thomas', 'Thomas', 'juste_et_raison', true, 3]]);
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  // ----------------------------------------------------------------------------------------------------------------

  describe('les journées de regles.md, vues à 18h', () => {
    test('J1 · lundi : rien avant 18h (17:59:59), puis à 18h00 les attributions, le vote et l’avis, les auteurs', async () => {
      await pointsDeMarie(FAMILLE.id, 2, JOUR(0));
      s.horloge.regler(A_PARIS(JOUR(0), 17, 59, 59));
      await rien('Marie');
      // La fiche de A, avant 18h : le texte et la réponse de Marie, rien d'autre (P-26).
      const avant = await appel('Marie', 'POST', '/api/fiche', { texte: id('A') });
      assert.equal(avant.statut, 200, avant.texte);
      assert.deepEqual(avant.json.donnees.revelation, { faite: false, quand: typographier('Le vote et les auteurs : lundi à 18h') });
      for (const mot of ['Proposé', 'assemblee-nationale', 'Texte adopté', 'Texte rejeté', 'Groupe']) assert.ok(!avant.texte.includes(mot), mot);
      assert.equal((await appel('Marie', 'GET', '/api/etat')).json.donnees.revelationAOuvrir, false);

      s.horloge.regler(A_PARIS(JOUR(0), 18, 0, 0));
      const r = await revelation('Marie');
      assert.deepEqual(r.texte, { id: id('A'), titre: 'Texte A' });
      assert.equal(r.reprise, null);
      assert.deepEqual(r.etapes, [
        attribution(FAMILLE, 1, 1, 3, carte(FAMILLE.id, 'A', 'Ines', { pari: 'Thomas', verdict: 'faux' }), null),
        attribution(FAMILLE, 2, 2, 3, carte(FAMILLE.id, 'A', 'Hugo', { pari: 'Hugo', verdict: 'juste' }), null),
        attribution(FAMILLE, 3, 3, 3, carte(FAMILLE.id, 'A', 'Paul', { pari: 'Paul', pourquoi: 4, verdict: 'juste_et_raison', cachee: true }), [2, 2]),
        ...voteEtAuteurs('A', 'Marie', [{ cercle: FAMILLE, avis: { ligne: avisLigne('rejete'), comptes: [0, 3, 0, 1, 1], milieu: [2] } }]),
      ]);
      // La liste fermée (P-27) : chaque étape a exactement ses clés.
      for (const e of r.etapes) {
        const cles = { attribution: ['carte', 'cercle', 'id', 'points', 'rang', 'total', 'type'], vote: ['avis', 'id', 'type', 'vote'],
          auteurs: ['auteurTexte', 'id', 'taRaison', 'type'] }[e.type as 'vote'];
        assert.deepEqual(Object.keys(e).sort(), cles);
        if (e.type === 'attribution') assert.deepEqual(Object.keys(e.carte).sort(), ['auteur', 'pari', 'position', 'raison', 'saRaison', 'verdict']);
      }
      assert.deepEqual(Object.keys(r).sort(), ['etapes', 'jour', 'reprise', 'sansTexte', 'texte']);
      assert.equal(r.sansTexte, false, 'un texte s’ouvre ce soir (D-198 point 4)');
      // La fiche de A, après : le vote, l'auteur, les quatre raisons et leurs députés, le lien.
      const apres = await appel('Marie', 'POST', '/api/fiche', { texte: id('A') });
      const A = textes.get('A') as TexteGarde;
      assert.equal(apres.json.donnees.revelation.faite, true);
      assert.equal(apres.json.donnees.revelation.quand, typographier('révélé lundi'));
      assert.deepEqual(apres.json.donnees.revelation.vote, voteAffiche(A.vote));
      assert.equal(apres.json.donnees.revelation.lienScrutin, A.lienScrutin);
      assert.equal(apres.json.donnees.revelation.raisons.length, 4);
      assert.deepEqual(apres.json.donnees.taReponse, { position: 2, raison: raison('A', 3) });
    });

    test('J1 · l’ouverture (E3) : « vu » une fois, les compteurs du soir même, la reprise, « Finir » puis « Revoir »', async () => {
      s.horloge.regler(A_PARIS(JOUR(0), 18, 5));
      assert.equal((await appel('Marie', 'GET', '/api/etat')).json.donnees.revelationAOuvrir, true);
      assert.equal((await appel('Marie', 'GET', '/api/aujourdhui')).json.donnees.revoirRevelation, 'finir');
      const avant = [await compteur('revelation_ouverte', JOUR(0)), await compteur('revelation_ouverte_le_soir', JOUR(0))];
      for (let i = 0; i < 2; i++) assert.deepEqual((await appel('Marie', 'POST', '/api/vu', { objet: 'revelation', cercle: null })).json.donnees, { note: true });
      assert.deepEqual([await compteur('revelation_ouverte', JOUR(0)), await compteur('revelation_ouverte_le_soir', JOUR(0))], [avant[0]! + 1, avant[1]! + 1]);
      assert.equal((await appel('Marie', 'GET', '/api/etat')).json.donnees.revelationAOuvrir, false);
      // Un cercle donné n'a pas de sens pour la révélation.
      assert.equal((await appel('Marie', 'POST', '/api/vu', { objet: 'revelation', cercle: FAMILLE.id })).json.erreur, 'introuvable');
      // Hugo l'ouvre le lendemain à 0h05 : elle compte, mais pas le soir même.
      s.horloge.regler(A_PARIS(JOUR(1), 0, 5));
      await appel('Hugo', 'POST', '/api/vu', { objet: 'revelation', cercle: null });
      assert.deepEqual([await compteur('revelation_ouverte', JOUR(0)), await compteur('revelation_ouverte_le_soir', JOUR(0))], [avant[0]! + 2, avant[1]! + 1]);

      s.horloge.regler(A_PARIS(JOUR(0), 18, 6));
      const etape2 = `a-${FAMILLE.id}-2`;
      assert.deepEqual((await appel('Marie', 'POST', '/api/revelation/etape', { etape: etape2 })).json.donnees, { note: true });
      assert.equal((await revelation('Marie')).reprise, etape2);
      assert.equal((await appel('Marie', 'GET', '/api/aujourdhui')).json.donnees.revoirRevelation, 'finir');
      await appel('Marie', 'POST', '/api/revelation/etape', { etape: 'fin' });
      assert.equal((await revelation('Marie')).reprise, null);
      assert.equal((await appel('Marie', 'GET', '/api/aujourdhui')).json.donnees.revoirRevelation, 'revoir');
      // Ce qui n'est pas une étape de ses cercles n'est pas gardé ; une forme illisible est refusée.
      await appel('Marie', 'POST', '/api/revelation/etape', { etape: `a-${AUTRE.id}-1` });
      await appel('Marie', 'POST', '/api/revelation/etape', { etape: 'quelconque' });
      assert.equal((await base.admin.query<{ etape: string }>('SELECT etape FROM reprise_revelation WHERE joueur_id = $1', [n('Marie').id])).rows[0]?.etape, 'fin');
      for (const corps of [{}, { etape: 3 }, { etape: 'a b' }, { etape: 'x', autre: 1 }, { etape: 'a'.repeat(65) }]) {
        assert.equal((await appel('Marie', 'POST', '/api/revelation/etape', corps)).json.erreur, 'requete_invalide', JSON.stringify(corps));
      }
    });

    test('J1 · le verdict d’une carte, vu (lot 4, lecture 4) : la marque a passé sa carte ; rien avant 18h ; tout au 18h suivant', async () => {
      // Marie a retourné ses trois cartes et lu jusqu'à la fin (le test d'avant) : sa marque est mise de côté, puis remise.
      const rev = creerRevelation({ pools: { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') },
        config: s.config, verificateur: null, journal: creerJournal(() => {}), gardeDesBadges: null, estCoupe: () => false });
      const verdictsVus = async (nom: string, maintenant: Date, cercle = FAMILLE): Promise<number[]> => {
        const vus: number[] = [];
        for (const ordre of [1, 2, 3]) {
          if (await commeJoueur(base, n(nom).id, (c) => rev.aVuLeVerdict(c, n(nom).id, cercle.id, JOUR(0), ordre, maintenant), undefined, maintenant)) vus.push(ordre);
        }
        return vus;
      };
      const ici = A_PARIS(JOUR(0), 18, 10);
      s.horloge.regler(ici);
      const gardee = (await base.admin.query<{ etape: string }>('SELECT etape FROM reprise_revelation WHERE joueur_id = $1 AND jour = $2',
        [n('Marie').id, JOUR(0)])).rows[0]?.etape;
      await base.admin.query('DELETE FROM reprise_revelation WHERE joueur_id = $1 AND jour = $2', [n('Marie').id, JOUR(0)]);
      try {
        const etape = async (id: string) => assert.deepEqual((await appel('Marie', 'POST', '/api/revelation/etape', { etape: id })).json.donnees, { note: true });
        assert.deepEqual(await verdictsVus('Marie', ici), []);
        // La carte d'Inès s'affiche, fermée : son verdict (faux) n'est pas encore vu.
        await etape(`a-${FAMILLE.id}-1`);
        assert.deepEqual(await verdictsVus('Marie', ici), []);
        // « Suivant » l'a retournée, puis montre la carte de Hugo.
        await etape(`a-${FAMILLE.id}-2`);
        assert.deepEqual(await verdictsVus('Marie', ici), [1]);
        await etape('vote');
        assert.deepEqual(await verdictsVus('Marie', ici), [1, 2, 3]);
        // « Revoir » repart de la première carte : rien ne redevient caché.
        await etape(`a-${FAMILLE.id}-1`);
        assert.deepEqual(await verdictsVus('Marie', ici), [1, 2, 3]);
        // Avant le 18h du jour, rien ; une carte qui n'est pas la sienne (« Amis » : pas de manche ce jour-là), au 18h suivant.
        assert.deepEqual(await verdictsVus('Marie', A_PARIS(JOUR(0), 17, 59, 59)), []);
        assert.deepEqual(await verdictsVus('Marie', ici, AMIS), []);
        assert.deepEqual(await verdictsVus('Marie', A_PARIS(JOUR(1), 17, 59, 59), AMIS), []);
        assert.deepEqual(await verdictsVus('Marie', A_PARIS(JOUR(1), 18), AMIS), [1, 2, 3]);
      } finally {
        await base.admin.query(
          `INSERT INTO reprise_revelation (joueur_id, jour, etape) VALUES ($1, $2, $3) ON CONFLICT (joueur_id, jour) DO UPDATE SET etape = EXCLUDED.etape`,
          [n('Marie').id, JOUR(0), gardee ?? 'fin']);
      }
    });

    test('J1 · rouverte à 17h58, « Suivant » à 18h00:30 : le signal de la révélation d’hier ne déplace pas la reprise de celle du jour', async () => {
      // Revue du lot 3, constat 2. Marie rouvre la révélation de lundi mardi à 17h58, puis touche « Suivant » à 18h00:30,
      // et va jusqu'à la fin : la révélation de mardi, tombée à 18h, garde sa reprise au début.
      const marque = async (jour: string) => (await base.admin.query<{ etape: string }>(
        'SELECT etape FROM reprise_revelation WHERE joueur_id = $1 AND jour = $2', [n('Marie').id, jour])).rows[0]?.etape ?? null;
      const signal = async (corps: Record<string, unknown>) => (await appel('Marie', 'POST', '/api/revelation/etape', corps)).json;
      const lundi = await marque(JOUR(0));
      assert.equal(await marque(JOUR(1)), null);
      try {
        s.horloge.regler(A_PARIS(JOUR(1), 17, 58));
        const hier = await revelation('Marie');
        assert.equal(hier.jour, JOUR(0));
        s.horloge.regler(A_PARIS(JOUR(1), 18, 0, 30));
        for (const etape of ['vote', 'fin']) assert.deepEqual((await signal({ etape, jour: hier.jour })).donnees, { note: true });
        assert.equal(await marque(JOUR(1)), null, 'la reprise de mardi ne bouge pas');
        assert.equal(await marque(JOUR(0)), lundi, 'celle de lundi non plus : son 18h est passé');
        // Le jour du moment, le signal se garde ; sans jour (une application d'avant la revue), aussi, comme avant.
        await signal({ etape: 'vote', jour: JOUR(1) });
        assert.equal(await marque(JOUR(1)), 'vote');
        await base.admin.query('DELETE FROM reprise_revelation WHERE joueur_id = $1 AND jour = $2', [n('Marie').id, JOUR(1)]);
        await signal({ etape: 'vote' });
        assert.equal(await marque(JOUR(1)), 'vote');
        for (const corps of [{ etape: 'vote', jour: 'mardi' }, { etape: 'vote', jour: 3 }, { jour: JOUR(1) }, { etape: 'vote', jour: JOUR(1), autre: 1 }]) {
          assert.equal((await signal(corps)).erreur, 'requete_invalide', JSON.stringify(corps));
        }
      } finally {
        await base.admin.query('DELETE FROM reprise_revelation WHERE joueur_id = $1 AND jour = $2', [n('Marie').id, JOUR(1)]);
      }
    });

    test('J2 · mardi : le jumeau compte juste et se dit (D-024) ; « Sa raison » sous une raison cachée manquée (R5)', async () => {
      await pointsDeMarie(FAMILLE.id, 5, JOUR(1));
      s.horloge.regler(A_PARIS(JOUR(1), 18, 5));
      const r = await revelation('Marie');
      assert.deepEqual(r.etapes, [
        attribution(FAMILLE, 1, 1, 3, carte(FAMILLE.id, 'B', 'Hugo', { pari: 'Paul', verdict: 'jumeau' }), null),
        attribution(FAMILLE, 2, 2, 3, carte(FAMILLE.id, 'B', 'Ines', { pari: 'Ines', verdict: 'juste' }), null),
        attribution(FAMILLE, 3, 3, 3, carte(FAMILLE.id, 'B', 'Thomas', { pari: 'Thomas', pourquoi: 2, verdict: 'juste', cachee: true, saRaison: 1 }), [3, 5]),
        ...voteEtAuteurs('B', 'Marie', [{ cercle: FAMILLE, avis: { ligne: avisLigne('adopte'), comptes: [0, 2, 0, 2, 1], milieu: [4] } }]),
      ]);
    });

    test('J3 · mercredi : deux cartes identiques servies ensemble, « C’était … » après la redistribution (R4) ; avis pair et partagé', async () => {
      await pointsDeMarie(FAMILLE.id, 7, JOUR(2));
      s.horloge.regler(A_PARIS(JOUR(2), 18, 5));
      const r = await revelation('Marie');
      assert.deepEqual(r.etapes, [
        attribution(FAMILLE, 1, 1, 3, carte(FAMILLE.id, 'C', 'Paul', { pari: 'Thomas', verdict: 'faux' }), null),
        // La carte de Hugo, où Marie a posé Inès : c'était Inès ; celle d'Inès, où elle a posé Hugo : c'était Hugo.
        attribution(FAMILLE, 2, 2, 3, carte(FAMILLE.id, 'C', 'Ines', { pari: 'Ines', verdict: 'juste', reponseDe: 'Hugo' }), null),
        attribution(FAMILLE, 3, 3, 3, carte(FAMILLE.id, 'C', 'Hugo', { pari: 'Hugo', pourquoi: 3, verdict: 'juste_et_raison', cachee: true, reponseDe: 'Ines' }), [2, 7]),
        // « Amis » n'existait pas à la fermeture de C (mardi 18h) : pas d'avis (en-tête de revelation.ts).
        ...voteEtAuteurs('C', 'Marie', [{ cercle: FAMILLE, avis: { ligne: avisLigne('partage'), comptes: [0, 2, 1, 1, 0], milieu: [2, 3] } }]),
      ]);
    });

    test('J4 · jeudi : deux cercles, « Famille » puis « Amis », puis le vote et les auteurs une fois ; « Amis » sous le seuil', async () => {
      await pointsDeMarie(FAMILLE.id, 8, JOUR(3));
      await pointsDeMarie(AMIS.id, 1, JOUR(3));
      s.horloge.regler(A_PARIS(JOUR(3), 18, 5));
      const r = await revelation('Marie');
      assert.deepEqual(r.etapes, [
        attribution(FAMILLE, 1, 1, 3, carte(FAMILLE.id, 'D', 'Paul', { pari: 'Paul', verdict: 'juste' }), null),
        attribution(FAMILLE, 2, 2, 3, carte(FAMILLE.id, 'D', 'Thomas', { pari: 'Ines', verdict: 'faux' }), null),
        attribution(FAMILLE, 3, 3, 3, carte(FAMILLE.id, 'D', 'Ines', { pari: 'Thomas', verdict: 'faux', cachee: true, saRaison: 2 }), [1, 8]),
        attribution(AMIS, 1, 1, 1, carte(AMIS.id, 'D', 'Hugo', { pari: 'Hugo', pourquoi: 1, verdict: 'juste', cachee: true, saRaison: 2 }), [1, 1]),
        ...voteEtAuteurs('D', 'Marie', [{ cercle: FAMILLE, avis: { ligne: avisLigne('adopte'), comptes: [0, 2, 0, 2, 1], milieu: [4] } }]),
      ]);
      // Léa n'a ni carte ni réponse à D : rien à révéler ; et rien de « Famille » ne lui parvient jamais.
      await rien('Lea');
      assert.equal((await appel('Lea', 'GET', '/api/etat')).json.donnees.revelationAOuvrir, false);
    });

    test('J5 · vendredi : une carte passée (« Tu avais passé. », sa raison) ; l’avis d’« Amis » au seuil de trois', async () => {
      await pointsDeMarie(FAMILLE.id, 9, JOUR(4));
      await pointsDeMarie(AMIS.id, 2, JOUR(4));
      s.horloge.regler(A_PARIS(JOUR(4), 18, 5));
      const r = await revelation('Marie');
      const avis = [
        { cercle: FAMILLE, avis: { ligne: avisLigne('partage'), comptes: [1, 1, 1, 2, 0], milieu: [3] } },
        { cercle: AMIS, avis: { ligne: avisLigne('aussi_adopte'), comptes: [0, 1, 0, 2, 0], milieu: [4] } },
      ];
      assert.deepEqual(r.etapes, [
        attribution(FAMILLE, 1, 1, 3, carte(FAMILLE.id, 'E', 'Ines', { pari: 'Ines', verdict: 'juste' }), null),
        attribution(FAMILLE, 2, 2, 3, carte(FAMILLE.id, 'E', 'Paul', { pari: 'Thomas', verdict: 'faux' }), null),
        attribution(FAMILLE, 3, 3, 3, carte(FAMILLE.id, 'E', 'Hugo', { pari: null, verdict: 'passe', cachee: true, saRaison: 2 }), [1, 9]),
        attribution(AMIS, 1, 1, 1, carte(AMIS.id, 'E', 'Lea', { pari: 'Lea', pourquoi: 1, verdict: 'juste_et_raison', cachee: true }), [1, 2]),
        ...voteEtAuteurs('E', 'Marie', avis),
      ]);
      // Léa, sans manche, a répondu à E : le vote, l'avis de son seul cercle, les auteurs.
      const l = await revelation('Lea');
      assert.deepEqual(l.etapes, voteEtAuteurs('E', 'Lea', [avis[1] as (typeof avis)[number]]));
      assert.ok(!JSON.stringify(l).includes('Famille-K9'));
    });

    test('J6 · samedi : une manche à deux cartes ; la manche jamais ouverte de Hugo : sa révélation commence au vote (R10) ; le retard compte', async () => {
      await pointsDeMarie(FAMILLE.id, 11, JOUR(5));
      await pointsDeMarie(AMIS.id, 3, JOUR(5));
      s.horloge.regler(A_PARIS(JOUR(5), 18, 5));
      const avisF = [{ cercle: FAMILLE, avis: { ligne: avisLigne('partage'), comptes: [0, 2, 1, 1, 1], milieu: [3] } }];
      const r = await revelation('Marie');
      assert.deepEqual(r.etapes, [
        attribution(FAMILLE, 1, 1, 2, carte(FAMILLE.id, 'F', 'Paul', { pari: 'Paul', verdict: 'juste' }), null),
        attribution(FAMILLE, 2, 2, 2, carte(FAMILLE.id, 'F', 'Thomas', { pari: 'Thomas', pourquoi: 1, verdict: 'juste_et_raison', cachee: true }), [2, 11]),
        attribution(AMIS, 1, 1, 1, carte(AMIS.id, 'F', 'Hugo', { pari: 'Hugo', pourquoi: 3, verdict: 'juste', cachee: true, saRaison: 4 }), [1, 3]),
        ...voteEtAuteurs('F', 'Marie', avisF),
      ]);
      const h = await revelation('Hugo');
      assert.deepEqual(h, { texte: { id: id('F'), titre: 'Texte F' }, etapes: voteEtAuteurs('F', 'Hugo', avisF), reprise: null, jour: JOUR(5), sansTexte: false });
    });

    test('J7 · dimanche : entre 18h et 18h11, les titres se calculent sans s’écrire ; à 18h11, ils se figent, une fois', async () => {
      await comptes(FAMILLE.id, 'Thomas', { points: 9, erreurs: 4, passes: 0, raisons: 2, jours: 6, tentatives: 15, erreursSubies: 4, repondus: 6 });
      await comptes(FAMILLE.id, 'Marie', { points: 14, erreurs: 5, passes: 1, raisons: 4, jours: 7, tentatives: 16, erreursSubies: 4, repondus: 7 });
      await comptes(FAMILLE.id, 'Hugo', { points: 11, erreurs: 0, passes: 2, raisons: 2, jours: 6, tentatives: 16, erreursSubies: 4, repondus: 6 });
      await comptes(FAMILLE.id, 'Ines', { points: 9, erreurs: 8, passes: 1, raisons: 1, jours: 7, tentatives: 18, erreursSubies: 6, repondus: 7 });
      await comptes(FAMILLE.id, 'Paul', { points: 14, erreurs: 6, passes: 0, raisons: 3, jours: 7, tentatives: 15, erreursSubies: 5, repondus: 7 });
      for (const [t, a, f] of [['A', 14, 4], ['B', 13, 2], ['C', 9, 3], ['D', 10, 5], ['E', 8, 4], ['F', 12, 3], ['G', 14, 2]] as const) {
        await base.admin.query('INSERT INTO compte_texte_cercle (cercle_id, texte_id, attributions, fausses) VALUES ($1, $2, $3, $4)', [FAMILLE.id, id(t), a, f]);
      }
      // « Amis » : les manches de Marie du jeudi au samedi ; personne n'y répond aux sept textes (le cercle est né mercredi).
      await comptes(AMIS.id, 'Marie', { points: 3, raisons: 1, jours: 3, repondus: 5 });
      await comptes(AMIS.id, 'Hugo', { tentatives: 2, repondus: 4 });
      await comptes(AMIS.id, 'Lea', { tentatives: 1, repondus: 1 });

      const etapesAttendues = (): unknown[] => [
        attribution(FAMILLE, 1, 1, 3, carte(FAMILLE.id, 'G', 'Paul', { pari: 'Paul', verdict: 'juste' }), null),
        attribution(FAMILLE, 2, 2, 3, carte(FAMILLE.id, 'G', 'Ines', { pari: 'Ines', verdict: 'juste' }), null),
        attribution(FAMILLE, 3, 3, 3, carte(FAMILLE.id, 'G', 'Thomas', { pari: 'Thomas', pourquoi: 3, verdict: 'juste_et_raison', cachee: true }), [3, 14]),
        ...voteEtAuteurs('G', 'Marie', [{ cercle: FAMILLE, avis: { ligne: avisLigne('aussi_adopte'), comptes: [0, 1, 0, 3, 0], milieu: [4] } }]),
        // Le Devin : Marie (14 points, comme Paul ; 4 raisons cachées contre 3). Le Mystère : Inès (1/3, comme Paul ; 6 erreurs
        // contre 5). Le Fidèle : Marie, Inès, Paul, dans l'ordre d'arrivée. La surprise : D (1/2, comme E ; 5 erreurs contre 4).
        { id: `t-${FAMILLE.id}-devin`, type: 'titre', cercle: FAMILLE, titre: 'devin', titulaires: [visage(FAMILLE.id, 'Marie')] },
        { id: `t-${FAMILLE.id}-mystere`, type: 'titre', cercle: FAMILLE, titre: 'mystere', titulaires: [visage(FAMILLE.id, 'Ines')] },
        { id: `t-${FAMILLE.id}-fidele`, type: 'titre', cercle: FAMILLE, titre: 'fidele',
          titulaires: [visage(FAMILLE.id, 'Marie'), visage(FAMILLE.id, 'Ines'), visage(FAMILLE.id, 'Paul')] },
        { id: `s-${FAMILLE.id}`, type: 'surprise_semaine', cercle: FAMILLE, texte: { id: id('D'), titre: 'Texte D' } },
        { id: `t-${AMIS.id}-devin`, type: 'titre', cercle: AMIS, titre: 'devin', titulaires: [visage(AMIS.id, 'Marie')] },
        // La phrase de la semaine de Marie (regles.md, J7), sur les textes B à H : P et L à égalité, l'ordre retient P ;
        // son curseur P, entrée et textes A à H : B et E, deux arbitrages nets vers l'innovation (W = 2, Σwπ = 2).
        { id: 'phrase', type: 'phrase_semaine', phrase: typographier("Cette semaine, entre précaution et innovation, tu as le plus souvent choisi l'innovation."),
          curseur: curseurAffiche('P', curseurDepuis(2, 2)) },
      ];
      const lectureGardee = async (nom: string) => (await base.admin.query<{ jour: string; nettes: number }>(
        'SELECT jour::text AS jour, nettes FROM portrait_dimanche WHERE joueur_id = $1', [n(nom).id])).rows;

      // Avant 18h, ce qui attend Marie (le compte à rebours, le message de 18h) : des titres ce soir ; pas pour Wanda, ni
      // la veille.
      const ceSoir = (nom: string, instant: Date) => commeJoueur(base, n(nom).id,
        (c) => titresCeSoir(c, tirageDuServeur(s.config.secretSession), n(nom).id, instant, null), undefined, instant);
      assert.equal(await ceSoir('Marie', A_PARIS(JOUR(6), 17)), true);
      assert.equal(await ceSoir('Wanda', A_PARIS(JOUR(6), 17)), false);
      assert.equal(await ceSoir('Marie', A_PARIS(JOUR(5), 17)), false);
      assert.equal((await base.admin.query("SELECT 1 FROM titre WHERE jour = '2026-10-25'")).rowCount, 0, 'rien n’est écrit');

      // 18:10:59 : le retard permis est fini, la minute de marge non (revue du lot 2).
      s.horloge.regler(A_PARIS(JOUR(6), 18, 10, 59));
      assert.deepEqual((await revelation('Marie')).etapes, etapesAttendues());
      assert.deepEqual(await titresEnBase(FAMILLE.id), [], 'avant 18h11, rien n’est écrit');
      // La lecture de la phrase, elle, se garde dès la première lecture qui montre la révélation : ce dimanche, aucune
      // tension nette (règle 18 ; donnees.md ; lot 3, second tour de la revue, constat 1).
      assert.deepEqual(await lectureGardee('Marie'), [{ jour: JOUR(6), nettes: 0 }]);
      assert.equal((await base.admin.query("SELECT 1 FROM journee_cercle WHERE jour = '2026-10-25'")).rowCount, 0);

      // À 18h11, deux lectures en même temps : une seule écrit.
      s.horloge.regler(A_PARIS(JOUR(6), 18, 11, 0));
      const [m, p] = await Promise.all([revelation('Marie'), revelation('Paul')]);
      assert.deepEqual(m.etapes, etapesAttendues());
      const titres = await titresEnBase(FAMILLE.id);
      const attendus = enOrdre([
        { sorte: 'devin', membre: membre(FAMILLE.id, 'Marie'), texte: null },
        ...['Marie', 'Ines', 'Paul'].map((x) => ({ sorte: 'fidele', membre: membre(FAMILLE.id, x), texte: null as string | null })),
        { sorte: 'mystere', membre: membre(FAMILLE.id, 'Ines'), texte: null },
        { sorte: 'surprise', membre: null as string | null, texte: id('D') as string | null },
      ]);
      assert.deepEqual(titres, attendus);
      assert.deepEqual(await titresEnBase(AMIS.id), [{ sorte: 'devin', membre: membre(AMIS.id, 'Marie'), texte: null }]);
      // La lecture de la phrase ne change pas.
      assert.deepEqual(await lectureGardee('Marie'), [{ jour: JOUR(6), nettes: 0 }]);
      // Paul : ses cartes à lui (aucune ici), le vote et les auteurs de G, puis les mêmes titres.
      assert.deepEqual(p.etapes.filter((e) => e.type === 'titre' || e.type === 'surprise_semaine'), etapesAttendues().slice(5, 9));
      // Relue, la révélation est la même, et rien ne s'écrit de plus.
      assert.deepEqual((await revelation('Ines')).etapes.filter((e) => e.type === 'titre' || e.type === 'surprise_semaine'), etapesAttendues().slice(5, 9));
      assert.equal((await titresEnBase(FAMILLE.id)).length, 6);
      assert.deepEqual((await revelation('Marie')).etapes, etapesAttendues());
      assert.deepEqual(await lectureGardee('Marie'), [{ jour: JOUR(6), nettes: 0 }]);
      // Les tempéraments de chaque cercle se sont figés dans la même prise, sans erreur (règle 13 ; lot 1).
      assert.ok(!s.journal.some((l) => l.includes('"evenement":"erreur"')), s.journal.join('\n'));
    });

    // Écrit à l'aveugle le 1er janvier 2027 (aucune base là où il a été écrit ; revue de code du soir sans texte, constat 4).
    // Le lot inventé couvre 63 jours : la ligne du lundi (le texte qui s'ouvre ce dimanche à 18h) est retirée le temps
    // du test, puis remise.
    test('D-198 · la révélation du dimanche sans texte à son 18h : `sansTexte` vrai ; la ligne remise, faux', async () => {
      s.horloge.regler(A_PARIS(JOUR(6), 18, 12));
      const lundi = JOUR(7);
      const ligne = (await base.admin.query<{ texte_id: string }>('SELECT texte_id FROM calendrier WHERE jour = $1', [lundi])).rows[0];
      assert.ok(ligne, 'la ligne du lundi');
      await base.admin.query('DELETE FROM calendrier WHERE jour = $1', [lundi]);
      try {
        const r = await revelation('Marie');
        assert.equal(r.sansTexte, true);
        assert.equal(r.jour, JOUR(6));
      } finally {
        await base.admin.query('INSERT INTO calendrier (jour, texte_id) VALUES ($1, $2)', [lundi, ligne.texte_id]);
      }
      assert.equal((await revelation('Marie')).sansTexte, false);
    });

    test('J7 · les titres figés se lisent dans Le Cercle (2-4), sous les visages et dans « la surprise de la semaine », une fois vus annoncés, ou au 18h suivant (D-115 point 22)', async () => {
      const leCercle = async (quand: Date) => {
        s.horloge.regler(quand);
        const r = await appel('Marie', 'POST', '/api/cercle/voir', { cercle: FAMILLE.id });
        assert.equal(r.statut, 200, r.texte);
        const d = r.json.donnees;
        const sous = (nom: string) => d.membres.find((x: { visage: Visage }) => x.visage.id === membre(FAMILLE.id, nom)).distinctions;
        return { sous: [sous('Marie'), sous('Ines'), sous('Paul'), sous('Thomas')], surprise: d.surpriseSemaine };
      };
      const etape = async (id: string) => assert.deepEqual((await appel('Marie', 'POST', '/api/revelation/etape', { etape: id })).json.donnees, { note: true });
      const oublierLaMarque = () => base.admin.query('DELETE FROM reprise_revelation WHERE joueur_id = $1 AND jour = $2', [n('Marie').id, JOUR(6)]);
      const titres = [['devin', 'fidele'], ['mystere', 'fidele'], ['fidele'], []];
      const surprise = { id: id('D'), titre: 'Texte D' };
      const rien = { sous: [[], [], [], []], surprise: null };
      await oublierLaMarque();
      try {
        // Le lundi à 10h : Marie a lu sa révélation à 18h11 sans la parcourir (aucune étape signalée) : rien encore.
        const lundi = A_PARIS(JOUR(7), 10);
        assert.deepEqual(await leCercle(lundi), rien, 'pas encore vus annoncés');
        // Le Mystère affiché : Le Devin et Le Mystère ; Le Fidèle, l'étape d'après, pas encore ; la surprise, après lui.
        await etape(`t-${FAMILLE.id}-mystere`);
        assert.deepEqual(await leCercle(lundi), { sous: [['devin'], ['mystere'], [], []], surprise: null });
        await etape(`t-${FAMILLE.id}-fidele`);
        assert.deepEqual(await leCercle(lundi), { sous: titres, surprise: null });
        await etape(`s-${FAMILLE.id}`);
        assert.deepEqual(await leCercle(lundi), { sous: titres, surprise });
        // Sans la marque : au 18h suivant, le lundi à 18h.
        await oublierLaMarque();
        assert.deepEqual(await leCercle(A_PARIS(JOUR(7), 17, 59, 59)), rien);
        assert.deepEqual(await leCercle(A_PARIS(JOUR(7), 18)), { sous: titres, surprise }, 'au 18h suivant');
      } finally {
        await oublierLaMarque();
        s.horloge.regler(A_PARIS(JOUR(7), 10));
      }
    });
  });

  describe('qui voit quoi', () => {
    test('le planificateur fige, avant le lundi 18h, les titres des cercles où personne n’a ouvert la révélation', async () => {
      // « Autre » : Zoé a le plus de points ; personne n'y a lu la révélation du dimanche.
      await comptes(AUTRE.id, 'Zoe', { points: 2, jours: 1 });
      assert.deepEqual(await titresEnBase(AUTRE.id), []);
      const lignes: string[] = [];
      const journal = creerJournal((t) => lignes.push(t));
      const horloge = { maintenant: () => A_PARIS(JOUR(7), 4, 5) };
      const p = creerPlanificateur({
        pools: { envoi: base.module('envoi'), menage: base.module('menage') }, envoyeur: null, horloge, journal,
        titresEnAttente: (m) => figerLesTitresEnAttente({
          garde: null, pools: { jeu: base.module('jeu'), menage: base.module('menage') }, hasard: tirageDuServeur(s.config.secretSession), journal, maintenant: m,
          cle: CLE_REPONSES_TEST,
        }),
      });
      await p.tic();
      assert.deepEqual(await titresEnBase(AUTRE.id), [{ sorte: 'devin', membre: membre(AUTRE.id, 'Zoe'), texte: null }]);
      // « CasHugo » n'avait pas de titres : le cercle est figé quand même (sans titre), une fois.
      assert.equal((await base.admin.query("SELECT titres_calcules FROM journee_cercle WHERE cercle_id = $1 AND jour = '2026-10-25'", [CAS_HUGO.id])).rows[0]?.titres_calcules, true);
      assert.equal(await figerLesTitresEnAttente({ garde: null, pools: { jeu: base.module('jeu'), menage: base.module('menage') },
        hasard: tirageDuServeur(s.config.secretSession), journal, maintenant: A_PARIS(JOUR(7), 4, 6), cle: CLE_REPONSES_TEST }), 0);
      assert.ok(!lignes.some((l) => l.includes('"evenement":"erreur"')), lignes.join('\n'));
    });

    test('la ligne rouge : un membre d’un autre cercle ne reçoit rien ; le cas de Hugo (une arrivée ne change pas l’avis d’un texte fermé)', async () => {
      s.horloge.regler(A_PARIS(JOUR(0), 18, 10));
      const z = await revelation('Zoe');
      assert.deepEqual(z.etapes, [
        { id: 'vote', type: 'vote', vote: voteAffiche((textes.get('A') as TexteGarde).vote),
          avis: [{ cercle: AUTRE, avis: { ligne: avisLigne('aussi_adopte'), comptes: [0, 0, 0, 3, 0], milieu: [4] } }] },
        { id: 'auteurs', type: 'auteurs', auteurTexte: proposePar((textes.get('A') as TexteGarde).auteur), taRaison: taRaison(raisonDeRang(textes.get('A') as TexteGarde, 1)) },
      ]);
      const tout = JSON.stringify(z) + (await appel('Zoe', 'POST', '/api/fiche', { texte: id('A') })).texte + (await appel('Zoe', 'GET', '/api/etat')).texte;
      for (const mot of ['-K9', FAMILLE.id, AMIS.id, ...[...membres.entries()].filter(([k]) => !k.startsWith(AUTRE.id)).map(([, v]) => v)]) {
        assert.ok(!tout.includes(mot), mot);
      }
      // Wanda n'a ni réponse ni manche : rien, et son « vu » ne trouve rien.
      await rien('Wanda');
      assert.equal((await appel('Wanda', 'POST', '/api/vu', { objet: 'revelation', cercle: null })).json.erreur, 'introuvable');
      assert.equal((await appel('Wanda', 'POST', '/api/revelation/etape', { etape: 'fin' })).json.erreur, 'rien_a_reveler');
      // Le cas de Hugo : il a répondu à A dans « Famille », puis est entré dans « CasHugo » le lundi à 10h, avant la
      // révélation. Sa réponse compte dans l'avis de « Famille », pas dans celui de « CasHugo », qui reste sous le seuil.
      const u = await revelation('Uma');
      assert.deepEqual((u.etapes[0] as Extract<EtapeRevelation, { type: 'vote' }>).avis, []);
      const h = await revelation('Hugo');
      const vote = h.etapes.find((e) => e.type === 'vote') as Extract<EtapeRevelation, { type: 'vote' }>;
      assert.deepEqual(vote.avis.map((a) => a.cercle.id), [FAMILLE.id]);
      assert.ok(!JSON.stringify(h).includes('Uma-Y5'));
    });

    test('rien avant 18h : les réponses inversées d’un proche au texte du jour ne changent rien d’octet à ce que reçoit Marie', async () => {
      s.horloge.regler(A_PARIS(JOUR(1), 17));
      const lire = async () => [(await appel('Marie', 'GET', '/api/revelation')).texte, (await appel('Marie', 'POST', '/api/fiche', { texte: id('B') })).texte,
        (await appel('Marie', 'GET', '/api/etat')).texte];
      const avant = await lire();
      const changer = (r: { position: 1 | 2 | 3 | 4 | 5; raison: 0 | 1 | 2 | 3 | 4 }) => base.admin.query(
        'UPDATE reponse SET chiffre = $3 WHERE joueur_id = $1 AND texte_id = $2', [n('Hugo').id, id('B'), chiffrerReponse(CLE_REPONSES_TEST, n('Hugo').id, id('B'), r)]);
      await changer({ position: 5, raison: 1 });
      assert.deepEqual(await lire(), avant);
      await changer(claire(TABLE.B.Hugo as string));
      // La fiche de B avant sa révélation : ni vote, ni auteur, ni lien.
      const f = JSON.parse(avant[1] as string).donnees;
      assert.deepEqual(Object.keys(f).sort(), ['id', 'lignes', 'revelation', 'taReponse', 'titre']);
      assert.deepEqual(Object.keys(f.revelation).sort(), ['faite', 'quand']);
    });

    test('la fiche : un texte à venir, de réserve ou inconnu ; un texte d’entrée ; la ligne d’erratum (règle 20)', async () => {
      s.horloge.regler(A_PARIS(JOUR(7), 10));
      const fiche = (texte: string) => appel('Marie', 'POST', '/api/fiche', { texte });
      assert.equal((await fiche('T20')).json.erreur, 'pas_encore_revele');
      assert.equal((await fiche('T67')).json.erreur, 'pas_encore_revele');
      assert.equal((await fiche('T99')).json.erreur, 'introuvable');
      assert.equal((await fiche('T02')).json.erreur, 'pas_encore_revele');
      assert.equal((await fiche('x')).json.erreur, 'requete_invalide');
      const e = (await fiche('T01')).json.donnees;
      assert.deepEqual([e.taReponse, e.revelation.faite, e.revelation.quand], [{ position: 2, raison: 'aucune' }, true, typographier('Pour commencer · 1er octobre')]);
      // Le texte du dimanche (H), fermé dimanche à 18h, deviné ce lundi : servi, pas encore révélé.
      assert.equal((await fiche(id('H'))).json.donnees.revelation.faite, false);
      await base.admin.query(`UPDATE texte SET erratum = $2 WHERE id = $1`, [id('B'), JSON.stringify({ date: '2026-10-21', sorte: 'revele', texte: 'le vote a eu lieu le 3 juin, pas le 3 mai' })]);
      assert.equal((await fiche(id('B'))).json.donnees.revelation.erratum, typographier('Corrigé le 21 octobre : le vote a eu lieu le 3 juin, pas le 3 mai.'));
      await base.admin.query(`UPDATE texte SET erratum = $2 WHERE id = $1`, [id('B'), JSON.stringify({ date: '2026-10-21', sorte: 'etiquette', texte: 'un pôle' })]);
      assert.equal((await fiche(id('B'))).json.donnees.revelation.erratum, null);
      await base.admin.query('UPDATE texte SET erratum = NULL WHERE id = $1', [id('B')]);
      // Sans session : non connecté.
      assert.equal((await s.demande('POST', '/api/fiche', { corps: { texte: id('A') } })).json.erreur, 'non_connecte');
      assert.equal((await s.demande('GET', '/api/revelation')).json.erreur, 'non_connecte');
    });

    test('les lectures ne changent rien (titres déjà figés), et le journal ne reçoit aucune valeur de joueur', async () => {
      s.horloge.regler(A_PARIS(JOUR(6), 18, 30));
      const demandes = [];
      for (const nom of ['Marie', 'Paul', 'Zoe', 'Wanda']) {
        const jeton = await sessionDe(nom);
        demandes.push(['GET', '/api/revelation', { jeton }] as const, ['GET', '/api/etat', { jeton }] as const, ['GET', '/api/aujourdhui', { jeton }] as const,
          ['POST', '/api/fiche', { jeton, corps: { texte: id('G') } }] as const);
      }
      const statuts = await lecturesSansEffet(s, base, demandes);
      assert.ok(statuts.every((x) => x < 500), statuts.join(' '));
      const tout = s.journal.join('');
      for (const v of [...Object.values(J).flatMap((j) => [j.pseudo, j.id]), FAMILLE.id, ...membres.values()]) assert.ok(!tout.includes(v), v);
    });
  });

  describe('les départs (règle 4, D-067)', () => {
    test('un départ à 17h : à 18h, le partant n’apparaît dans aucune révélation ; la carte où il était posé est passée', async () => {
      // Thomas quitte « Famille » le vendredi à 17h, au milieu du jour de jeu de la manche E de Marie.
      await commeJoueur(base, n('Thomas').id, (c) => c.query('DELETE FROM membre WHERE id = $1', [membre(FAMILLE.id, 'Thomas')]), undefined, A_PARIS(JOUR(4), 17));
      await seulsPoints(FAMILLE.id, 'Marie', 14, JOUR(4));
      s.horloge.regler(A_PARIS(JOUR(4), 18, 5));
      const r = await revelation('Marie');
      const famille = r.etapes.filter((e) => e.type === 'attribution' && e.cercle.id === FAMILLE.id);
      assert.deepEqual(famille, [
        attribution(FAMILLE, 1, 1, 3, carte(FAMILLE.id, 'E', 'Ines', { pari: 'Ines', verdict: 'juste' }), null),
        attribution(FAMILLE, 2, 2, 3, carte(FAMILLE.id, 'E', 'Paul', { pari: null, verdict: 'passe' }), null),
        attribution(FAMILLE, 3, 3, 3, carte(FAMILLE.id, 'E', 'Hugo', { pari: null, verdict: 'passe', cachee: true, saRaison: 2 }), [1, 14]),
      ]);
      const vote = r.etapes.find((e) => e.type === 'vote') as Extract<EtapeRevelation, { type: 'vote' }>;
      // Sa réponse est partie avec lui : TD (Inès), D (Marie), N (Paul), F (Hugo).
      assert.deepEqual(vote.avis[0]?.avis, { ligne: avisLigne('partage'), comptes: [1, 1, 1, 1, 0], milieu: [2, 3] });
      for (const nom of ['Marie', 'Paul', 'Hugo', 'Ines']) {
        const x = JSON.stringify(await revelation(nom));
        assert.ok(!x.includes('Thomas-K9') && !x.includes(membre(FAMILLE.id, 'Thomas')), nom);
      }
    });

    test('un départ après 18h : le point reste, le pari ne se montre plus (D-067) ; parti puis revenu, il entre comme un nouveau membre', async () => {
      // Paul quitte « Famille » le mardi à 18h30, une demi-heure après la révélation de B, où Marie l'avait désigné en
      // jumeau sur la carte de Hugo.
      await commeJoueur(base, n('Paul').id, (c) => c.query('DELETE FROM membre WHERE id = $1', [membre(FAMILLE.id, 'Paul')]), undefined, A_PARIS(JOUR(1), 18, 30));
      await seulsPoints(FAMILLE.id, 'Marie', 14, JOUR(1));
      s.horloge.regler(A_PARIS(JOUR(1), 18, 31));
      const r = await revelation('Marie');
      assert.deepEqual(r.etapes.slice(0, 2), [
        attribution(FAMILLE, 1, 1, 2, carte(FAMILLE.id, 'B', 'Hugo', { pari: 'parti', verdict: 'juste' }), null),
        attribution(FAMILLE, 2, 2, 2, carte(FAMILLE.id, 'B', 'Ines', { pari: 'Ines', verdict: 'juste' }), [2, 14]),
      ]);
      assert.ok(!JSON.stringify(r).includes('Paul-K9'));
      // Le titre de Paul reste dans l'historique sous « un ancien membre » ; il n'a plus d'étape.
      s.horloge.regler(A_PARIS(JOUR(6), 18, 40));
      const fidele = (await revelation('Marie')).etapes.find((e) => e.type === 'titre' && e.titre === 'fidele') as Extract<EtapeRevelation, { type: 'titre' }>;
      assert.deepEqual(fidele.titulaires, [visage(FAMILLE.id, 'Marie'), visage(FAMILLE.id, 'Ines')]);
      // Paul revient le mercredi à 10h : un nouveau membre. Sa réponse à C, fermé mardi à 18h, n'entre pas dans l'avis.
      const nouveau = randomUUID();
      await base.admin.query("INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES ($1, $2, $3, 'P', false, $4)",
        [nouveau, FAMILLE.id, n('Paul').id, A_PARIS(JOUR(2), 10)]);
      membres.set(`${FAMILLE.id}:Paul`, nouveau);
      s.horloge.regler(A_PARIS(JOUR(2), 18, 5));
      const avis = ((await revelation('Marie')).etapes.find((e) => e.type === 'vote') as Extract<EtapeRevelation, { type: 'vote' }>).avis;
      // Marie F, Hugo D, Inès D (Thomas et l'ancien Paul sont partis ; le nouveau Paul n'y était pas) : rejeté.
      assert.deepEqual(avis, [{ cercle: FAMILLE, avis: { ligne: avisLigne('rejete'), comptes: [0, 2, 0, 1, 0], milieu: [2] } }]);
      // Lui-même : le vote et les auteurs du texte auquel il a répondu, sans l'avis d'un cercle où il n'était pas.
      const p = await revelation('Paul');
      assert.deepEqual(p.etapes.map((e) => e.type), ['vote', 'auteurs']);
      assert.deepEqual((p.etapes[0] as Extract<EtapeRevelation, { type: 'vote' }>).avis, []);
    });
  });
});

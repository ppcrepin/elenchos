// Le premier jour des badges rares (Game design, 24 décembre 2026, pas-de-cote-avant-mise-en-ligne-game-design.md ;
// src/serveur/badges.ts, en tête, et `avantLesBadges` ; src/base/installation.ts, `lireLePremierJourDesBadges` ;
// CONTRAT.md, 2.9, étape 4), sur une base d'essai et par le vrai serveur HTTP. Aucun badge rare n'est écrit pour une
// révélation que la nouvelle version n'a pas servie dès 18h, par aucun chemin : ni le planificateur et son rattrapage, ni
// la lecture de la révélation, ni un recalcul des titres. Le scénario daté de l'avis :
// - l'ancienne version sert les révélations jusqu'au lundi 28 décembre 2026 compris. Le lundi à 18h05, Léa touche
//   « Finir », Paul ferme sur les auteurs, Sami n'ouvre pas ;
// - la nouvelle version démarre le mardi 29 décembre à 10h : le premier jour est le mardi 29. À 10h, le planificateur
//   n'écrit rien pour les révélations du 25 au 28 (Le Pas de Côté de Léa, révélé lundi ; celui de Nina, révélé dimanche,
//   que le rattrapage aurait repris), ni Le Sans-Faute de Sami pour la semaine close le dimanche 27 ; à midi, Paul rouvre
//   la révélation de lundi : aucun écran de badge ; Léa, qui a touché « Finir » sous l'ancienne version, ne voit rien,
//   ni dans Mes titres, ni sous les visages, ni dans les titres passés, même au 18h suivant ;
// - mardi 29 à 18h05, la première révélation qui calcule un badge : Le Pas de Côté de Paul (le texte du lundi),
//   annoncé, puis dans Mes titres une fois son étape vue ;
// - dimanche 3 janvier 2027, Le Sans-Faute de Sami, normalement, sur la semaine entière, cartes d'avant comprises ;
// - démarrée le mardi à 20h, la nouvelle version a pour premier jour le mercredi 30 : la révélation du mardi, servie par
//   l'ancienne, n'a pas de Pas de Côté, ni à la lecture, ni par le planificateur ;
// - démarrée le dimanche 27 à 17h50, dans la marge : le premier jour est le lundi 28 (l'ancienne version a pu servir le
//   18h) ; la révélation du dimanche n'a ni Pas de Côté ni Sans-Faute, et le message de 18h ne compte pas un Sans-Faute
//   seul parmi « des titres ce soir » ;
// - la date se relève dans la base (`migration.jouee_le`, la migration venue avec les badges) : 10h, le jour même ;
//   17h44, le jour même ; 17h50 ou 20h, le lendemain ; la ligne absente, le serveur ne démarre pas.
// Textes, joueurs et réponses sont inventés (lot inventé, jamais le vrai lot).

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { enTransaction } from '../../src/base/connexion.ts';
import { lireLePremierJourDesBadges } from '../../src/base/installation.ts';
import type { EtapeRevelation, FichierTextes, Revelation } from '../../src/contrat.ts';
import { avantLesBadges } from '../../src/serveur/badges.ts';
import { b64url, chiffrerReponse } from '../../src/serveur/crypto.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { creerCeQuiAttend } from '../../src/serveur/attente.ts';
import { figerLesTitresEnAttente, tirageDuServeur } from '../../src/serveur/routes/revelation.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot } from '../../src/serveur/textes.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import { baseDeTest, CLE_REPONSES_TEST, nouveauJoueur, type BaseDeTest, type Joueur } from './aides.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

// ------------------------------------------------------------------------------------------------------------------
// Le décor : le texte de rang k (« T{k+3} ») est celui du jour P + k (vérifié dans le calendrier, plus bas). Tous
// portent sur sécurité / liberté (comme badges.test.ts).

const P = '2026-12-15';
const JOUR = (n: number) => { const d = new Date(`${P}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const T = (rang: number) => `T${String(rang + 3).padStart(2, '0')}`;
const A_PARIS = (jour: string, h: number, m = 0, s = 0) => new Date(instantParis(jour, h, m).getTime() + s * 1000);
const DIMANCHE_27 = '2026-12-27';
const LUNDI_28 = '2026-12-28';
const MARDI_29 = '2026-12-29';
const MERCREDI_30 = '2026-12-30';
const DIMANCHE_3 = '2027-01-03';
const DERNIER_RANG = 20; // le texte du lundi 4 janvier

const SECURITE = { position: 4, raison: 1 } as const;
const LIBERTE = { position: 2, raison: 3 } as const;
type R = typeof SECURITE | typeof LIBERTE;
const rangs = (de: number, a: number) => Array.from({ length: a - de + 1 }, (_x, i) => de + i);
const dix = (de: number): [number, R][] => rangs(de, de + 9).map((k) => [k, SECURITE]);

/** Les réponses, par rang (le jour P + rang). Chacun reste hors pause jusqu'au dimanche 3 janvier : le cercle est
 *  éveillé les deux dimanches (au moins trois membres ont répondu à l'un des sept derniers textes). */
const REPONSES: Record<string, readonly [number, R][]> = {
  // Dix sécurités (16 au 25 décembre), puis une liberté le 26 : Le Pas de Côté, révélé le dimanche 27.
  Nina: [...dix(1), [11, LIBERTE]],
  // Dix sécurités (17 au 26 décembre), puis une liberté le 27 : Le Pas de Côté, révélé le lundi 28.
  Lea: [...dix(2), [12, LIBERTE]],
  // Dix sécurités (18 au 27 décembre), puis une liberté le 28 : Le Pas de Côté, révélé le mardi 29.
  Paul: [...dix(3), [13, LIBERTE]],
  // Toujours la sécurité : jamais de Pas de Côté.
  Sami: rangs(1, DERNIER_RANG).map((k) => [k, SECURITE]),
};

type Etape<K extends EtapeRevelation['type']> = Extract<EtapeRevelation, { type: K }>;

/** Un monde : une base neuve, le cercle « Proches-PJ » (Nina, Léa, Paul, Sami) et ses réponses, puis le serveur de la
 *  nouvelle version, démarré à `miseEnLigne` : le premier jour des badges est relevé dans la base, comme au démarrage
 *  (principal.ts). */
async function monde(miseEnLigne: Date) {
  const base: BaseDeTest = await baseDeTest('roles');
  const lot: FichierTextes = lotInvente({ premierJour: P });
  const r = await importerLot(base.module('proprietaire'), {
    octets: Buffer.from(JSON.stringify(lot)), confirmations: new Set(), premierJour: P, maintenant: new Date('2026-12-01T08:00:00Z'), enLigne: false,
  });
  assert.equal(r.issue, 'importe');
  for (const k of rangs(1, DERNIER_RANG)) {
    const l = (await base.admin.query<{ contenu: Record<string, any> }>('SELECT contenu FROM texte WHERE id = $1', [T(k)])).rows[0];
    assert.ok(l);
    const c = l.contenu;
    (['pour', 'pour', 'contre', 'contre'] as const).forEach((cote, i) => { c.raisons[i].cote = cote; c.raisons[i].pole = [0, 'aucun', 1, 'aucun'][i]; });
    c.ordreRaisons = ['r1', 'r2', 'r3', 'r4'];
    await base.admin.query("UPDATE texte SET tension = 'S', sens = 0, contenu = $2 WHERE id = $1", [T(k), JSON.stringify(c)]);
  }
  for (const [jour, rang] of [[DIMANCHE_27, 12], [LUNDI_28, 13], [DIMANCHE_3, 19]] as const) {
    assert.equal((await base.admin.query<{ t: string }>('SELECT texte_id AS t FROM calendrier WHERE jour = $1', [jour])).rows[0]?.t, T(rang), jour);
  }
  await base.module('proprietaire').query('INSERT INTO carte_accord (version, empreinte, nouvel_accord) VALUES (1, $1, true)', ['c'.repeat(64)]);
  const J: Record<string, Joueur> = {};
  for (const [nom, rond] of [['Nina', 'N'], ['Lea', 'L'], ['Paul', 'P'], ['Sami', 'S']] as const) J[nom] = await nouveauJoueur(base, `${nom}-PJ`, rond);
  const n = (nom: string) => J[nom] as Joueur;
  const CERCLE = { id: '00000000-0000-4000-8000-0000000d1a01', nom: 'Proches-PJ' };
  await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [CERCLE.id, CERCLE.nom]);
  const membres = new Map<string, string>();
  for (const [i, nom] of ['Nina', 'Lea', 'Paul', 'Sami'].entries()) {
    const l = await base.admin.query<{ id: string }>(
      'INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, $4, $5) RETURNING id',
      [CERCLE.id, n(nom).id, n(nom).rond, i === 0, new Date(Date.UTC(2026, 11, 1, 8, 0, i))]);
    membres.set(nom, (l.rows[0] as { id: string }).id);
  }
  for (const [nom, liste] of Object.entries(REPONSES)) {
    for (const [k, x] of liste) {
      await base.admin.query("INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, 'jour', $3, $4)",
        [n(nom).id, T(k), chiffrerReponse(CLE_REPONSES_TEST, n(nom).id, T(k), x as never), n(nom).consentement]);
    }
  }
  // Le Sans-Faute de Sami, les deux semaines : des cartes cinq jours, aucune erreur, aucune passe (règle 14). La semaine
  // du 3 janvier compte en entier, ses cartes du lundi 28, révélées par l'ancienne version, comprises.
  for (const semaine of [DIMANCHE_27, DIMANCHE_3]) {
    await base.admin.query(
      `INSERT INTO compte_semaine (cercle_id, membre_id, semaine, points, raisons_trouvees, tentatives_subies, erreurs_subies, jours_avec_cartes,
         erreurs_faites, passes_faites, textes_repondus) VALUES ($1, $2, $3, 2, 0, 0, 0, 5, 0, 0, 0)`, [CERCLE.id, membres.get('Sami'), semaine]);
  }
  // Ce que l'ancienne version a laissé le lundi 28 à 18h05 : Léa a touché « Finir », Paul a fermé sur les auteurs.
  await base.admin.query("INSERT INTO reprise_revelation (joueur_id, jour, etape) VALUES ($1, $3, 'fin'), ($2, $3, 'auteurs')",
    [n('Lea').id, n('Paul').id, LUNDI_28]);

  // Le premier démarrage de la nouvelle version : la base a joué la migration venue avec les badges à cette heure-là.
  await base.admin.query("UPDATE migration SET jouee_le = $1 WHERE nom LIKE '%-lecture-d-avant.sql'", [miseEnLigne]);
  const badgesDepuis = await lireLePremierJourDesBadges(base.urlProprietaire, base.mode, { schema: base.schema });
  const s: ServeurDeTest = await serveurDeTest(base, miseEnLigne, { CLE_REPONSES: b64url(CLE_REPONSES_TEST) }, { badgesDepuis });

  const jetons = new Map<string, string>();
  const appel = async (nom: string, methode: 'GET' | 'POST', chemin: string, corps?: unknown) => {
    let jeton = jetons.get(nom);
    if (!jeton) {
      jeton = await enTransaction(base.module('comptes'), {}, (c) =>
        ouvrirSession(c, s.config.secretSession as Buffer, n(nom).id, new Date('2027-03-01T00:00:00Z')));
      jetons.set(nom, jeton);
    }
    const x = await s.demande(methode, chemin, { jeton, ...(corps === undefined ? {} : { corps }) });
    assert.equal(x.statut, 200, `${chemin} ${x.texte}`);
    return x.json.donnees;
  };
  const revelation = async (nom: string, quand: Date): Promise<Revelation | null> => {
    s.horloge.regler(quand);
    return (await appel(nom, 'GET', '/api/revelation')) as Revelation | null;
  };
  const badges = (r: Revelation | null) => (r?.etapes ?? []).filter((e): e is Etape<'badge'> => e.type === 'badge')
    .map((b) => `${b.badge} ${b.titulaires.map((v) => v.pseudo.replace(/-PJ$/, '')).join(' ')}`);
  /** Le planificateur du matin (principal.ts, `titresEnAttente`) : les titres du dernier dimanche, puis Le Pas de Côté de
   *  la dernière révélation et des trois d'avant. */
  const planificateur = (quand: Date) => figerLesTitresEnAttente({
    pools: { jeu: base.module('jeu'), menage: base.module('menage') }, hasard: tirageDuServeur(s.config.secretSession),
    journal: creerJournal(() => {}), maintenant: quand, cle: CLE_REPONSES_TEST, badgesDepuis,
  });
  /** Les badges écrits en base, tous jours confondus. */
  const badgesEnBase = async () => (await base.admin.query<{ jour: string; sorte: string; joueur: string | null }>(
    `SELECT t.jour::text AS jour, t.sorte, j.pseudo AS joueur FROM titre t LEFT JOIN membre m ON m.id = t.membre_id LEFT JOIN joueur j ON j.id = m.joueur_id
      WHERE t.sorte IN ('pas_de_cote', 'sans_faute') ORDER BY 1, 2, 3`)).rows.map((l) => `${l.jour} ${l.sorte} ${(l.joueur ?? '').replace(/-PJ$/, '')}`);
  /** Ce qu'un joueur voit des badges rares, hors révélation : sous les visages (Le Cercle), l'écran de chaque proche, les
   *  titres passés, Mes titres. */
  const badgesVus = async (nom: string, quand: Date) => {
    s.horloge.regler(quand);
    const vu: string[] = [];
    const rare = (d: string) => d === 'pas_de_cote' || d === 'sans_faute';
    const pseudo = (p: string) => p.replace(/-PJ$/, '');
    const c = await appel(nom, 'POST', '/api/cercle/voir', { cercle: CERCLE.id });
    for (const m of c.membres as { visage: { id: string; pseudo: string }; distinctions: string[] }[]) {
      for (const d of m.distinctions.filter(rare)) vu.push(`sous ${pseudo(m.visage.pseudo)} : ${d}`);
      if (m.visage.id === membres.get(nom)) continue;
      const p = await appel(nom, 'POST', '/api/proche', { cercle: CERCLE.id, membre: m.visage.id });
      for (const d of (p.distinctions as string[]).filter(rare)) vu.push(`l’écran de ${pseudo(m.visage.pseudo)} : ${d}`);
    }
    const t = await appel(nom, 'POST', '/api/cercle/titres', { cercle: CERCLE.id });
    for (const w of t.semaines as { semaine: string; lignes: { distinction: string; titulaires: { pseudo: string }[] }[] }[]) {
      for (const l of w.lignes.filter((x) => rare(x.distinction))) vu.push(`titres passés : ${l.distinction} ${l.titulaires.map((v) => pseudo(v.pseudo)).join(' ')}`);
    }
    const moi = await appel(nom, 'GET', '/api/moi/titres');
    for (const w of moi.semaines as { titres: { distinction: string }[] }[]) {
      for (const x of w.titres.filter((y) => rare(y.distinction))) vu.push(`Mes titres : ${x.distinction}`);
    }
    return vu.sort();
  };
  const fin = async () => { await s.fin(); await base.fin(); };
  return { base, s, CERCLE, badgesDepuis, appel, revelation, badges, planificateur, badgesEnBase, badgesVus, fin, n };
}

type Monde = Awaited<ReturnType<typeof monde>>;

describe('le premier jour des badges rares : la nouvelle version démarrée le mardi 29 décembre à 10h', () => {
  let m: Monde;
  before(async () => { m = await monde(A_PARIS(MARDI_29, 10)); });
  after(async () => { await m?.fin(); });

  test('le premier jour, relevé dans la base au démarrage : le mardi 29', () => {
    assert.equal(m.badgesDepuis, MARDI_29);
  });

  test('mardi 10h, le planificateur : rien pour les révélations du 25 au 28, ni Le Sans-Faute de la semaine close dimanche', async () => {
    // Les titres du dimanche 27 se figent (Le Devin de Sami), sans Sans-Faute ; aucun Pas de Côté, ni celui de Léa (la
    // révélation de lundi), ni celui de Nina (dimanche), que le rattrapage aurait repris.
    await m.planificateur(A_PARIS(MARDI_29, 10, 5));
    assert.deepEqual(await m.badgesEnBase(), []);
    const titres = (await m.base.admin.query<{ sorte: string }>('SELECT sorte FROM titre WHERE cercle_id = $1 AND jour = $2', [m.CERCLE.id, DIMANCHE_27])).rows;
    assert.deepEqual(titres.map((l) => l.sorte), ['devin']);
    assert.equal((await m.base.admin.query<{ f: boolean }>('SELECT titres_calcules AS f FROM journee_cercle WHERE cercle_id = $1 AND jour = $2',
      [m.CERCLE.id, DIMANCHE_27])).rows[0]?.f, true);
  });

  test('mardi midi : Paul rouvre la révélation de lundi, aucun écran de badge ; rien ne s’écrit', async () => {
    const r = await m.revelation('Paul', A_PARIS(MARDI_29, 12));
    assert.ok(r !== null);
    assert.equal(r.jour, LUNDI_28);
    assert.deepEqual(r.etapes.map((e) => e.type), ['vote', 'auteurs']);
    assert.deepEqual(m.badges(r), []);
    assert.deepEqual(await m.badgesEnBase(), []);
  });

  test('« Finir », touché par Léa sous l’ancienne version : rien dans Mes titres, sous les visages ni dans les titres passés, même au 18h suivant', async () => {
    assert.deepEqual(await m.badgesVus('Lea', A_PARIS(MARDI_29, 12, 5)), []);
    assert.deepEqual(await m.badgesVus('Sami', A_PARIS(MARDI_29, 12, 5)), []);
    // Mardi 18h : tout ce que la révélation de lundi a montré ou aurait montré se voit désormais (D-115 point 22). Rien
    // n'en est : seul Le Pas de Côté de Paul, celui de la révélation de mardi, existe, et Léa ne l'a pas encore vu
    // annoncé (elle n'a pas répondu au texte de lundi : sa révélation de mardi ne le montre pas ; il se voit au 18h
    // suivant).
    await m.revelation('Paul', A_PARIS(MARDI_29, 18, 5));
    assert.deepEqual(await m.badgesVus('Lea', A_PARIS(MARDI_29, 18, 6)), []);
    assert.deepEqual(await m.badgesEnBase(), [`${MARDI_29} pas_de_cote Paul`]);
  });

  test('mardi 18h05 : la première révélation qui calcule un badge, Le Pas de Côté de Paul, annoncé ; dans Mes titres une fois son étape vue', async () => {
    const r = await m.revelation('Paul', A_PARIS(MARDI_29, 18, 7));
    assert.ok(r !== null);
    assert.equal(r.jour, MARDI_29);
    assert.deepEqual(r.etapes.map((e) => e.id), ['vote', 'auteurs', `b-${m.CERCLE.id}-pas_de_cote`]);
    assert.deepEqual(m.badges(r), ['pas_de_cote Paul']);
    // Pas encore vu annoncé : Paul n'a pas atteint son étape.
    assert.deepEqual(await m.badgesVus('Paul', A_PARIS(MARDI_29, 18, 8)), []);
    m.s.horloge.regler(A_PARIS(MARDI_29, 18, 9));
    assert.deepEqual(await m.appel('Paul', 'POST', '/api/revelation/etape', { etape: `b-${m.CERCLE.id}-pas_de_cote` }), { note: true });
    assert.deepEqual(await m.badgesVus('Paul', A_PARIS(MARDI_29, 18, 10)), ['Mes titres : pas_de_cote', 'sous Paul : pas_de_cote']);
    // Léa le voit au 18h suivant, comme tout ce que sa révélation ne montrait pas ; toujours rien du lundi.
    assert.deepEqual(await m.badgesVus('Lea', A_PARIS(MERCREDI_30, 18, 1)), ['l’écran de Paul : pas_de_cote', 'sous Paul : pas_de_cote']);
    // Le planificateur du mercredi matin ne rattrape rien d'avant le premier jour.
    await m.planificateur(A_PARIS(MERCREDI_30, 4, 5));
    assert.deepEqual(await m.badgesEnBase(), [`${MARDI_29} pas_de_cote Paul`]);
  });

  test('dimanche 3 janvier : Le Sans-Faute de Sami, normalement, sur la semaine entière, cartes d’avant comprises', async () => {
    const r = await m.revelation('Sami', A_PARIS(DIMANCHE_3, 18, 15));
    assert.ok(r !== null);
    assert.deepEqual(m.badges(r), ['sans_faute Sami']);
    await m.planificateur(A_PARIS('2027-01-04', 4, 5));
    assert.deepEqual(await m.badgesEnBase(), [`${MARDI_29} pas_de_cote Paul`, `${DIMANCHE_3} sans_faute Sami`]);
  });
});

describe('le premier jour des badges rares : la nouvelle version démarrée le mardi 29 décembre à 20h', () => {
  let m: Monde;
  before(async () => { m = await monde(A_PARIS(MARDI_29, 20)); });
  after(async () => { await m?.fin(); });

  test('le premier jour est le mercredi 30 : la révélation de mardi, servie par l’ancienne version, n’a pas de Pas de Côté', async () => {
    assert.equal(m.badgesDepuis, MERCREDI_30);
    await m.planificateur(A_PARIS(MARDI_29, 20, 5));
    const r = await m.revelation('Paul', A_PARIS(MARDI_29, 20, 10));
    assert.ok(r !== null);
    assert.equal(r.jour, MARDI_29);
    assert.deepEqual(m.badges(r), []);
    await m.planificateur(A_PARIS(MERCREDI_30, 4, 5));
    assert.deepEqual(await m.badgesEnBase(), []);
    assert.deepEqual(await m.badgesVus('Paul', A_PARIS(MERCREDI_30, 18, 5)), []);
  });

  test('dimanche 3 janvier : Le Sans-Faute de Sami, sur la semaine entière', async () => {
    const r = await m.revelation('Sami', A_PARIS(DIMANCHE_3, 18, 15));
    assert.deepEqual(m.badges(r), ['sans_faute Sami']);
  });
});

describe('le premier jour des badges rares : la nouvelle version démarrée le dimanche 27 décembre à 17h50, dans la marge', () => {
  let m: Monde;
  before(async () => {
    m = await monde(A_PARIS(DIMANCHE_27, 17, 50));
    // Sami sans point cette semaine-là : Le Sans-Faute serait son seul titre du dimanche (ni Devin, ni Mystère, ni Fidèle,
    // ni surprise).
    await m.base.admin.query('UPDATE compte_semaine SET points = 0 WHERE semaine = $1 AND membre_id IN (SELECT id FROM membre WHERE joueur_id = $2)',
      [DIMANCHE_27, m.n('Sami').id]);
  });
  after(async () => { await m?.fin(); });

  test('le premier jour est le lundi 28 : « des titres ce soir » ne compte pas un Sans-Faute seul ; la révélation du dimanche n’a aucun badge', async () => {
    assert.equal(m.badgesDepuis, LUNDI_28);
    const attente = (badgesDepuis: string | null) => creerCeQuiAttend({
      pool: m.base.module('jeu'), hasard: () => tirageDuServeur(m.s.config.secretSession), badgesDepuis })(m.n('Sami').id, DIMANCHE_27);
    assert.equal((await attente(m.badgesDepuis)).titresCeSoir, false);
    // Témoin, sans borne : Le Sans-Faute seul suffirait.
    assert.equal((await attente(null)).titresCeSoir, true);
    // À 18h05, la nouvelle version sert la révélation du dimanche : ni Le Pas de Côté de Nina, ni Le Sans-Faute de Sami.
    const r = await m.revelation('Sami', A_PARIS(DIMANCHE_27, 18, 5));
    assert.ok(r !== null);
    assert.equal(r.jour, DIMANCHE_27);
    assert.deepEqual(m.badges(r), []);
    await m.revelation('Sami', A_PARIS(DIMANCHE_27, 18, 15));
    await m.planificateur(A_PARIS(LUNDI_28, 4, 5));
    assert.deepEqual(await m.badgesEnBase(), []);
    // Lundi 18h05, le premier jour : Le Pas de Côté de Léa, normalement.
    assert.deepEqual(m.badges(await m.revelation('Lea', A_PARIS(LUNDI_28, 18, 5))), ['pas_de_cote Lea']);
  });
});

describe('le premier jour des badges rares : relevé dans la base, au démarrage', () => {
  let base: BaseDeTest;
  before(async () => { base = await baseDeTest('roles'); });
  after(async () => { await base?.fin(); });

  const premierJour = async (jouee: Date) => {
    await base.admin.query("UPDATE migration SET jouee_le = $1 WHERE nom LIKE '%-lecture-d-avant.sql'", [jouee]);
    return lireLePremierJourDesBadges(base.urlProprietaire, base.mode, { schema: base.schema });
  };

  test('le jour de jeu du premier 18h qui suit le premier démarrage, avec quinze minutes de marge', async () => {
    assert.equal(await premierJour(A_PARIS(MARDI_29, 10)), MARDI_29);
    assert.equal(await premierJour(A_PARIS(MARDI_29, 17, 44, 59)), MARDI_29);
    assert.equal(await premierJour(A_PARIS(MARDI_29, 17, 45)), MERCREDI_30, 'moins de quinze minutes avant 18h : le lendemain');
    assert.equal(await premierJour(A_PARIS(MARDI_29, 17, 50)), MERCREDI_30);
    assert.equal(await premierJour(A_PARIS(MARDI_29, 20)), MERCREDI_30);
    assert.equal(await premierJour(A_PARIS(MERCREDI_30, 0, 30)), MERCREDI_30);
    // Une seule migration porte ce nom, quel que soit son numéro.
    assert.equal((await base.admin.query("SELECT count(*)::int AS n FROM migration WHERE nom LIKE '%-lecture-d-avant.sql'")).rows[0]?.n, 1);
  });

  test('la ligne absente : une erreur, le serveur ne démarre pas (principal.ts)', async () => {
    await base.admin.query("UPDATE migration SET nom = 'renommee.sql' WHERE nom LIKE '%-lecture-d-avant.sql'");
    await assert.rejects(lireLePremierJourDesBadges(base.urlProprietaire, base.mode, { schema: base.schema }), /la migration des badges manque/);
  });

  test('la borne : avant le premier jour, rien ; à partir de lui, tout ; sans borne (null : les tests, le serveur local), tout', () => {
    assert.equal(avantLesBadges(LUNDI_28, MARDI_29), true);
    assert.equal(avantLesBadges(MARDI_29, MARDI_29), false);
    assert.equal(avantLesBadges(DIMANCHE_3, MARDI_29), false);
    assert.equal(avantLesBadges('2026-01-01', null), false);
  });
});

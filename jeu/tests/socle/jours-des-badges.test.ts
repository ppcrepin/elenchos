// Les jours des badges rares (Game design, 24 décembre 2026, pas-de-cote-avant-mise-en-ligne-game-design.md ; D-140
// point 4 ; src/serveur/badges.ts, en tête, `serveurDu18h`, `badgesDuJour`, `creerNoteDuJourDesBadges` ; la migration
// des jours des badges ; CONTRAT.md, 2.9, étape 4), sur une base d'essai et par le vrai serveur HTTP. Aucun badge rare
// n'est écrit pour une révélation que cette version n'a pas servie dès 18h, par aucun chemin : ni le planificateur et
// son rattrapage, ni la lecture de la révélation, ni un recalcul des titres. Un serveur « démarré » à une heure donnée,
// c'est ici la garde que le serveur de test reçoit ; un redémarrage la change, et refait la note du planificateur (sa
// mémoire part avec le processus). L'ancienne version ne fait rien ici : on ne touche pas au serveur pendant qu'elle
// sert, et ses marques (« Finir ») sont posées à la main.
// - La mise en ligne, le scénario daté de l'avis : démarrée le mardi 29 décembre 2026 à 10h, rien pour les révélations
//   du 25 au 28 (Le Pas de Côté de Léa, révélé lundi, après son « Finir » sous l'ancienne version ; celui de Nina, révélé
//   dimanche, que le rattrapage aurait repris), ni Le Sans-Faute de Sami pour la semaine close le 27 ; Paul rouvre la
//   révélation de lundi à midi : aucun écran de badge ; mardi 18h, Le Pas de Côté de Paul, annoncé ; dimanche 3 janvier,
//   Le Sans-Faute de Sami, sur la semaine entière, cartes d'avant comprises. Démarrée à 20h : rien pour mardi.
// - Une installation qui échoue après ses migrations (le lundi à 10h), puis réussit (le mardi à 10h) : rien pour lundi.
// - Un retour arrière qui enjambe un 18h : la nouvelle version sert lundi, l'ancienne revient mardi, la nouvelle de
//   nouveau mercredi : rien pour mardi ; de même pour un dimanche (Le Sans-Faute).
// - Un retour en arrière fait après 18h, à 18h02 (une limite, constatée, pas fermée : DECISIONS-TECHNIQUES.md, partie 5) :
//   la ligne de mardi existe ; la nouvelle version, revenue mercredi, écrit Le Pas de Côté de Paul, et Paul, qui a touché
//   « Finir » sous l'ancienne, le voit sans qu'il lui ait été annoncé.
// - Un redémarrage autour de 18h : à 17h50, les badges du jour sont perdus (accepté) ; à 18h03, après la note du
//   planificateur, ils restent. Le dimanche à 17h50 : ni badge, ni « des titres ce soir » pour un Sans-Faute seul.
// - La base tient la règle : une ligne ne s'écrit jamais avant 18h ce jour-là, ni à partir du 18h suivant, ni par un
//   autre module que le ménage ; un jeu coupé à 18h et rouvert le lendemain avant 18h note encore son jour. Dans les
//   deux modes : « roles », et « repli », celui de la mise en ligne.
// - La garde prend son heure à l'écoute du port, jamais plus tôt, et se ferme à l'ordre d'arrêt (principal.ts).
// - Le vrai démarrage (`node src/serveur/principal.ts`, sur une base neuve) dit au journal si la garde est en place :
//   1 en ligne (CONTAINER), 0 en local ; avant « pret ».
// Textes, joueurs et réponses sont inventés (lot inventé, jamais le vrai lot).

import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import { creerPool, enTransaction } from '../../src/base/connexion.ts';
import type { EtapeRevelation, FichierTextes, Revelation } from '../../src/contrat.ts';
import { creerCeQuiAttend } from '../../src/serveur/attente.ts';
import { badgesDuJour, creerNoteDuJourDesBadges, demarrerLaGarde, fermerLaGarde, serveurDu18h, type GardeDesBadges } from '../../src/serveur/badges.ts';
import { b64url, chiffrerReponse } from '../../src/serveur/crypto.ts';
import { horlogeReglable, instantParis, partiesParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { creerPlanificateur, type Minuteur } from '../../src/serveur/planificateur.ts';
import { figerLesTitresEnAttente, tirageDuServeur } from '../../src/serveur/routes/revelation.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot } from '../../src/serveur/textes.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import { baseDeTest, CLE_REPONSES_TEST, nouveauJoueur, PROPRIETAIRE_DE_TEST, urlDeTest, type BaseDeTest, type Joueur } from './aides.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

// ------------------------------------------------------------------------------------------------------------------
// Le décor : le texte de rang k (« T{k+3} ») est celui du jour P + k (vérifié dans le calendrier, plus bas). Tous
// portent sur sécurité / liberté (comme badges.test.ts).

const P = '2026-12-15';
const T = (rang: number) => `T${String(rang + 3).padStart(2, '0')}`;
const A_PARIS = (jour: string, h: number, m = 0, s = 0) => new Date(instantParis(jour, h, m).getTime() + s * 1000);
const DIMANCHE_27 = '2026-12-27';
const LUNDI_28 = '2026-12-28';
const MARDI_29 = '2026-12-29';
const MERCREDI_30 = '2026-12-30';
const DIMANCHE_3 = '2027-01-03';
const LUNDI_4 = '2027-01-04';
const DERNIER_RANG = 20; // le texte du lundi 4 janvier

const SECURITE = { position: 4, raison: 1 } as const;
const LIBERTE = { position: 2, raison: 3 } as const;
type R = typeof SECURITE | typeof LIBERTE;
const rangs = (de: number, a: number) => Array.from({ length: a - de + 1 }, (_x, i) => de + i);
const dix = (de: number): [number, R][] => rangs(de, de + 9).map((k) => [k, SECURITE]);

/** Les réponses, par rang (le jour P + rang). Le cercle reste éveillé les deux dimanches. */
const REPONSES: Record<string, readonly [number, R][]> = {
  // Dix sécurités, puis une liberté le 26 : Le Pas de Côté, révélé le dimanche 27.
  Nina: [...dix(1), [11, LIBERTE]],
  // Le 27 : révélé le lundi 28.
  Lea: [...dix(2), [12, LIBERTE]],
  // Le 28 : révélé le mardi 29.
  Paul: [...dix(3), [13, LIBERTE]],
  // Le 29 : révélé le mercredi 30.
  Omar: [...dix(4), [14, LIBERTE]],
  // Toujours la sécurité : jamais de Pas de Côté.
  Sami: rangs(1, DERNIER_RANG).map((k) => [k, SECURITE]),
};

type Etape<K extends EtapeRevelation['type']> = Extract<EtapeRevelation, { type: K }>;

/** Un monde : une base neuve, le cercle « Proches-PJ » (Nina, Léa, Paul, Omar, Sami) et ses réponses, puis le serveur de
 *  cette version, démarré à `demarrage`. `jouee` : l'heure où la base a joué ses migrations, si elle diffère (une
 *  installation qui a échoué après elles). */
async function monde(demarrage: Date, o: { jouee?: Date } = {}) {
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
  for (const [nom, rond] of [['Nina', 'N'], ['Lea', 'L'], ['Paul', 'P'], ['Omar', 'O'], ['Sami', 'S']] as const) J[nom] = await nouveauJoueur(base, `${nom}-PJ`, rond);
  const n = (nom: string) => J[nom] as Joueur;
  const CERCLE = { id: '00000000-0000-4000-8000-0000000d1a01', nom: 'Proches-PJ' };
  await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [CERCLE.id, CERCLE.nom]);
  const membres = new Map<string, string>();
  for (const [i, nom] of ['Nina', 'Lea', 'Paul', 'Omar', 'Sami'].entries()) {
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
  // du 3 janvier compte en entier, ses cartes du lundi 28 comprises, quelle que soit la version qui les a révélées.
  for (const semaine of [DIMANCHE_27, DIMANCHE_3]) {
    await base.admin.query(
      `INSERT INTO compte_semaine (cercle_id, membre_id, semaine, points, raisons_trouvees, tentatives_subies, erreurs_subies, jours_avec_cartes,
         erreurs_faites, passes_faites, textes_repondus) VALUES ($1, $2, $3, 2, 0, 0, 0, 5, 0, 0, 0)`, [CERCLE.id, membres.get('Sami'), semaine]);
  }
  if (o.jouee) await base.admin.query('UPDATE migration SET jouee_le = $1', [o.jouee]);

  // La garde du serveur de test : l'heure de son « démarrage ». Un redémarrage la change (un nouveau processus, sa garde
  // ouverte), et refait la note du planificateur, dont la mémoire part avec le processus.
  const garde: NonNullable<GardeDesBadges> = { demarrage };
  let noter = creerNoteDuJourDesBadges({ pool: base.module('menage'), garde });
  const s: ServeurDeTest = await serveurDeTest(base, demarrage, { CLE_REPONSES: b64url(CLE_REPONSES_TEST) }, { gardeDesBadges: garde });
  const redemarrer = (quand: Date) => { garde.demarrage = quand; garde.fermee = false; noter = creerNoteDuJourDesBadges({ pool: base.module('menage'), garde }); };
  /** Un tour du planificateur, à `quand` : la note du jour des badges, puis, le matin, les titres et Le Pas de Côté
   *  (principal.ts, `jourDesBadges` et `titresEnAttente`). */
  const tour = async (quand: Date) => {
    await noter(quand);
    const { heure } = partiesParis(quand);
    if (heure >= 4 && heure < 17) {
      await figerLesTitresEnAttente({
        pools: { jeu: base.module('jeu'), menage: base.module('menage') }, hasard: tirageDuServeur(s.config.secretSession),
        journal: creerJournal(() => {}), maintenant: quand, cle: CLE_REPONSES_TEST, garde,
      });
    }
  };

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
  const revelation = async (nom: string, quand: Date): Promise<Revelation> => {
    s.horloge.regler(quand);
    const r = (await appel(nom, 'GET', '/api/revelation')) as Revelation | null;
    assert.ok(r !== null, `${nom} : une révélation`);
    return r;
  };
  const badges = (r: Revelation) => r.etapes.filter((e): e is Etape<'badge'> => e.type === 'badge')
    .map((b) => `${b.badge} ${b.titulaires.map((v) => v.pseudo.replace(/-PJ$/, '')).join(' ')}`);
  /** Ce que l'ancienne version a laissé : la marque de la révélation d'un joueur (« fin » : il a touché « Finir »). */
  const marquer = (nom: string, jour: string, etape: string) =>
    base.admin.query('INSERT INTO reprise_revelation (joueur_id, jour, etape) VALUES ($1, $2, $3)', [n(nom).id, jour, etape]);
  /** Les badges écrits en base, tous jours confondus. */
  const badgesEnBase = async () => (await base.admin.query<{ jour: string; sorte: string; joueur: string | null }>(
    `SELECT t.jour::text AS jour, t.sorte, j.pseudo AS joueur FROM titre t LEFT JOIN membre m ON m.id = t.membre_id LEFT JOIN joueur j ON j.id = m.joueur_id
      WHERE t.sorte IN ('pas_de_cote', 'sans_faute') ORDER BY 1, 2, 3`)).rows.map((l) => `${l.jour} ${l.sorte} ${(l.joueur ?? '').replace(/-PJ$/, '')}`);
  const joursNotes = async () => (await base.admin.query<{ jour: string }>('SELECT jour::text AS jour FROM jour_des_badges ORDER BY 1')).rows.map((l) => l.jour);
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
    for (const w of t.semaines as { lignes: { distinction: string; titulaires: { pseudo: string }[] }[] }[]) {
      for (const l of w.lignes.filter((x) => rare(x.distinction))) vu.push(`titres passés : ${l.distinction} ${l.titulaires.map((v) => pseudo(v.pseudo)).join(' ')}`);
    }
    const moi = await appel(nom, 'GET', '/api/moi/titres');
    for (const w of moi.semaines as { titres: { distinction: string }[] }[]) {
      for (const x of w.titres.filter((y) => rare(y.distinction))) vu.push(`Mes titres : ${x.distinction}`);
    }
    return vu.sort();
  };
  const fin = async () => { await s.fin(); await base.fin(); };
  return { base, s, CERCLE, garde, redemarrer, tour, appel, revelation, badges, marquer, badgesEnBase, joursNotes, badgesVus, fin, n };
}

type Monde = Awaited<ReturnType<typeof monde>>;

describe('les jours des badges : la mise en ligne, le mardi 29 décembre à 10h (le scénario daté de l’avis)', () => {
  let m: Monde;
  before(async () => {
    m = await monde(A_PARIS(MARDI_29, 10));
    // L'ancienne version a servi le lundi 28 à 18h05 : Léa a touché « Finir », Paul a fermé sur les auteurs.
    await m.marquer('Lea', LUNDI_28, 'fin');
    await m.marquer('Paul', LUNDI_28, 'auteurs');
  });
  after(async () => { await m?.fin(); });

  test('mardi 10h, le planificateur : rien pour les révélations du 25 au 28, ni Le Sans-Faute de la semaine close dimanche', async () => {
    // Les titres du dimanche 27 se figent (Le Devin de Sami), sans Sans-Faute ; aucun Pas de Côté, ni celui de Léa (la
    // révélation de lundi), ni celui de Nina (dimanche), que le rattrapage aurait repris. Aucun jour noté.
    await m.tour(A_PARIS(MARDI_29, 10, 5));
    assert.deepEqual(await m.badgesEnBase(), []);
    assert.deepEqual(await m.joursNotes(), []);
    const titres = (await m.base.admin.query<{ sorte: string }>('SELECT sorte FROM titre WHERE cercle_id = $1 AND jour = $2', [m.CERCLE.id, DIMANCHE_27])).rows;
    assert.deepEqual(titres.map((l) => l.sorte), ['devin']);
    assert.equal((await m.base.admin.query<{ f: boolean }>('SELECT titres_calcules AS f FROM journee_cercle WHERE cercle_id = $1 AND jour = $2',
      [m.CERCLE.id, DIMANCHE_27])).rows[0]?.f, true);
  });

  test('mardi midi : Paul rouvre la révélation de lundi, aucun écran de badge ; rien ne s’écrit', async () => {
    const r = await m.revelation('Paul', A_PARIS(MARDI_29, 12));
    assert.equal(r.jour, LUNDI_28);
    assert.deepEqual(r.etapes.map((e) => e.type), ['vote', 'auteurs']);
    assert.deepEqual(await m.badgesEnBase(), []);
  });

  test('« Finir », touché par Léa sous l’ancienne version : rien dans Mes titres, sous les visages ni dans les titres passés, même au 18h suivant', async () => {
    assert.deepEqual(await m.badgesVus('Lea', A_PARIS(MARDI_29, 12, 5)), []);
    assert.deepEqual(await m.badgesVus('Sami', A_PARIS(MARDI_29, 12, 5)), []);
    // Mardi 18h, le planificateur note le jour ; Paul ouvre la révélation de mardi. Seul son Pas de Côté existe, et Léa
    // ne l'a pas encore vu annoncé (elle n'a pas répondu au texte de lundi : il se voit au 18h suivant).
    await m.tour(A_PARIS(MARDI_29, 18, 0));
    assert.deepEqual(await m.joursNotes(), [MARDI_29]);
    await m.revelation('Paul', A_PARIS(MARDI_29, 18, 5));
    assert.deepEqual(await m.badgesVus('Lea', A_PARIS(MARDI_29, 18, 6)), []);
    assert.deepEqual(await m.badgesEnBase(), [`${MARDI_29} pas_de_cote Paul`]);
  });

  test('mardi 18h05 : le premier badge, Le Pas de Côté de Paul, annoncé ; dans Mes titres une fois son étape vue', async () => {
    const r = await m.revelation('Paul', A_PARIS(MARDI_29, 18, 7));
    assert.equal(r.jour, MARDI_29);
    assert.deepEqual(r.etapes.map((e) => e.id), ['vote', 'auteurs', `b-${m.CERCLE.id}-pas_de_cote`]);
    assert.deepEqual(m.badges(r), ['pas_de_cote Paul']);
    assert.deepEqual(await m.badgesVus('Paul', A_PARIS(MARDI_29, 18, 8)), []);
    m.s.horloge.regler(A_PARIS(MARDI_29, 18, 9));
    assert.deepEqual(await m.appel('Paul', 'POST', '/api/revelation/etape', { etape: `b-${m.CERCLE.id}-pas_de_cote` }), { note: true });
    assert.deepEqual(await m.badgesVus('Paul', A_PARIS(MARDI_29, 18, 10)), ['Mes titres : pas_de_cote', 'sous Paul : pas_de_cote']);
    // Léa le voit au 18h suivant ; toujours rien de lundi. Le planificateur du mercredi matin ne rattrape rien d'avant.
    await m.tour(A_PARIS(MERCREDI_30, 4, 5));
    assert.deepEqual(await m.badgesVus('Lea', A_PARIS(MERCREDI_30, 18, 1)), ['l’écran de Paul : pas_de_cote', 'sous Paul : pas_de_cote']);
    assert.deepEqual(await m.badgesEnBase(), [`${MARDI_29} pas_de_cote Paul`]);
  });

  test('dimanche 3 janvier : Le Sans-Faute de Sami, normalement, sur la semaine entière, cartes d’avant comprises', async () => {
    const r = await m.revelation('Sami', A_PARIS(DIMANCHE_3, 18, 15));
    assert.ok(m.badges(r).includes('sans_faute Sami'), m.badges(r).join(', '));
    await m.tour(A_PARIS(LUNDI_4, 4, 5));
    assert.ok((await m.badgesEnBase()).includes(`${DIMANCHE_3} sans_faute Sami`));
  });
});

describe('les jours des badges : la mise en ligne, le mardi 29 décembre à 20h', () => {
  let m: Monde;
  before(async () => { m = await monde(A_PARIS(MARDI_29, 20)); });
  after(async () => { await m?.fin(); });

  test('la révélation de mardi, servie par l’ancienne version, n’a pas de Pas de Côté ; celle de mercredi, oui', async () => {
    await m.tour(A_PARIS(MARDI_29, 20, 5));
    const r = await m.revelation('Paul', A_PARIS(MARDI_29, 20, 10));
    assert.equal(r.jour, MARDI_29);
    assert.deepEqual(m.badges(r), []);
    await m.tour(A_PARIS(MERCREDI_30, 4, 5));
    assert.deepEqual(await m.badgesEnBase(), []);
    assert.deepEqual(await m.badgesVus('Paul', A_PARIS(MERCREDI_30, 17)), []);
    await m.tour(A_PARIS(MERCREDI_30, 18, 0));
    assert.deepEqual(await m.joursNotes(), [MERCREDI_30]);
    assert.deepEqual(m.badges(await m.revelation('Omar', A_PARIS(MERCREDI_30, 18, 5))), ['pas_de_cote Omar']);
  });
});

describe('les jours des badges : une installation qui échoue après ses migrations', () => {
  let m: Monde;
  // Lundi 28 à 10h, la base joue les migrations, puis l'installation échoue : l'ancienne version sert lundi 18h. Mardi
  // à 10h, l'installation réussit.
  before(async () => {
    m = await monde(A_PARIS(MARDI_29, 10), { jouee: A_PARIS(LUNDI_28, 10) });
    await m.marquer('Lea', LUNDI_28, 'fin');
  });
  after(async () => { await m?.fin(); });

  test('rien pour lundi, ni au planificateur, ni à la lecture, ni sous les yeux de Léa ; mardi, normalement', async () => {
    await m.tour(A_PARIS(MARDI_29, 10, 5));
    assert.deepEqual(m.badges(await m.revelation('Paul', A_PARIS(MARDI_29, 11))), []);
    assert.deepEqual(await m.badgesEnBase(), []);
    assert.deepEqual(await m.badgesVus('Lea', A_PARIS(MARDI_29, 11, 5)), []);
    await m.tour(A_PARIS(MARDI_29, 18, 0));
    assert.deepEqual(m.badges(await m.revelation('Paul', A_PARIS(MARDI_29, 18, 5))), ['pas_de_cote Paul']);
    assert.deepEqual(await m.badgesEnBase(), [`${MARDI_29} pas_de_cote Paul`]);
  });
});

describe('les jours des badges : un retour arrière qui enjambe un 18h', () => {
  let m: Monde;
  before(async () => { m = await monde(A_PARIS(LUNDI_28, 10)); });
  after(async () => { await m?.fin(); });

  test('la nouvelle version sert lundi, l’ancienne mardi, la nouvelle de nouveau mercredi : rien pour mardi', async () => {
    // Lundi 18h : la nouvelle version note le jour ; Le Pas de Côté de Léa, annoncé.
    await m.tour(A_PARIS(LUNDI_28, 18, 0));
    assert.deepEqual(m.badges(await m.revelation('Lea', A_PARIS(LUNDI_28, 18, 5))), ['pas_de_cote Lea']);
    // Mardi 10h, retour à l'ancienne version : elle sert mardi 18h ; Paul touche « Finir ».
    await m.marquer('Paul', MARDI_29, 'fin');
    // Mercredi 10h, la nouvelle version revient.
    m.redemarrer(A_PARIS(MERCREDI_30, 10));
    await m.tour(A_PARIS(MERCREDI_30, 10, 5));
    assert.deepEqual(await m.joursNotes(), [LUNDI_28]);
    assert.deepEqual(await m.badgesEnBase(), [`${LUNDI_28} pas_de_cote Lea`]);
    const r = await m.revelation('Paul', A_PARIS(MERCREDI_30, 12));
    assert.equal(r.jour, MARDI_29);
    assert.deepEqual(m.badges(r), []);
    // Paul ne voit que Le Pas de Côté de Léa, celui de lundi ; rien à lui.
    assert.deepEqual(await m.badgesVus('Paul', A_PARIS(MERCREDI_30, 12, 5)), ['l’écran de Lea : pas_de_cote', 'sous Lea : pas_de_cote']);
    assert.deepEqual(await m.badgesEnBase(), [`${LUNDI_28} pas_de_cote Lea`]);
    // Mercredi 18h : normalement.
    await m.tour(A_PARIS(MERCREDI_30, 18, 0));
    assert.deepEqual(m.badges(await m.revelation('Omar', A_PARIS(MERCREDI_30, 18, 5))), ['pas_de_cote Omar']);
  });

  test('de même pour un dimanche : l’ancienne version sert le 3 janvier, Le Sans-Faute de Sami n’est pas écrit', async () => {
    // Samedi 2 janvier à 10h, retour à l'ancienne version ; lundi 4 à 10h, la nouvelle revient, et fige les titres du
    // dimanche.
    m.redemarrer(A_PARIS(LUNDI_4, 10));
    await m.tour(A_PARIS(LUNDI_4, 10, 5));
    const titres = (await m.base.admin.query<{ sorte: string }>('SELECT sorte FROM titre WHERE cercle_id = $1 AND jour = $2 ORDER BY 1', [m.CERCLE.id, DIMANCHE_3])).rows;
    assert.ok(titres.some((l) => l.sorte === 'devin'), 'les titres du dimanche sont figés');
    assert.ok(!titres.some((l) => l.sorte === 'sans_faute'), titres.map((l) => l.sorte).join(', '));
    assert.ok(!(await m.badgesVus('Sami', A_PARIS(LUNDI_4, 12))).some((x) => x.includes('sans_faute')));
  });
});

describe('les jours des badges : un retour en arrière fait après 18h (une limite, constatée, pas fermée)', () => {
  // Revue de la table des jours des badges, constat 1 ; gardé comme limite par délégation (DECISIONS-TECHNIQUES.md,
  // partie 5). La ligne du jour prouve que cette version servait la révélation à 18h, pas qu'elle l'a servie jusqu'au
  // 18h suivant. Ce test décrit ce qu'on voit ; il ne le ferme pas. Le jour où la limite serait fermée, il tomberait.
  let m: Monde;
  before(async () => { m = await monde(A_PARIS(LUNDI_28, 10)); });
  after(async () => { await m?.fin(); });

  test('mardi 18h00, la ligne ; 18h02, l’ancienne version ; mercredi 10h, la nouvelle écrit Le Pas de Côté de Paul, qui le voit sans qu’il lui ait été annoncé', async () => {
    await m.tour(A_PARIS(MARDI_29, 18, 0));
    assert.deepEqual(await m.joursNotes(), [MARDI_29]);
    // Mardi 18h02, retour à l'ancienne version : Paul ouvre la révélation sous elle et touche « Finir ». Elle ne montre
    // aucun Pas de Côté.
    await m.marquer('Paul', MARDI_29, 'fin');
    // Mercredi 10h, la nouvelle version revient : son planificateur rattrape la révélation de mardi, qui a sa ligne.
    m.redemarrer(A_PARIS(MERCREDI_30, 10));
    await m.tour(A_PARIS(MERCREDI_30, 10, 5));
    assert.deepEqual(await m.badgesEnBase(), [`${MARDI_29} pas_de_cote Paul`]);
    // Paul le voit sous son visage et dans Mes titres : « Finir » vaut, pour cette version, toutes les étapes vues.
    assert.deepEqual(await m.badgesVus('Paul', A_PARIS(MERCREDI_30, 12)), ['Mes titres : pas_de_cote', 'sous Paul : pas_de_cote']);
    // Léa, qui n'a pas ouvert la révélation de mardi, ne voit rien avant le 18h suivant ; ensuite, comme tout badge d'une
    // révélation qu'elle n'a pas ouverte.
    assert.deepEqual(await m.badgesVus('Lea', A_PARIS(MERCREDI_30, 12, 5)), []);
    assert.deepEqual(await m.badgesVus('Lea', A_PARIS(MERCREDI_30, 18, 1)), ['l’écran de Paul : pas_de_cote', 'sous Paul : pas_de_cote']);
  });
});

describe('les jours des badges : un retour en arrière lancé à 17h59, l’ordre d’arrêt reçu avant 18h', () => {
  // Revue de la table des jours des badges, constat 2. Mardi à 17h59:50, l'ancienne version reçoit les joueurs ; le
  // serveur sortant a reçu l'ordre d'arrêt, et vit encore à 18h00 : un tour de son planificateur, une demande déjà
  // ouverte. Sa garde est fermée (`fermerLaGarde`, comme principal.ts en tête du SIGTERM).
  let m: Monde;
  before(async () => { m = await monde(A_PARIS(LUNDI_28, 10)); });
  after(async () => { await m?.fin(); });

  test('à 18h00, ni la ligne de mardi, ni Le Pas de Côté de Paul ; mercredi, la nouvelle version revenue n’écrit rien pour mardi', async () => {
    await m.tour(A_PARIS(LUNDI_28, 18, 0));
    assert.deepEqual(await m.joursNotes(), [LUNDI_28]);
    fermerLaGarde(m.garde);
    await m.tour(A_PARIS(MARDI_29, 18, 0));
    assert.deepEqual(await m.joursNotes(), [LUNDI_28], 'le serveur sortant n’écrit pas la ligne de mardi');
    const r = await m.revelation('Paul', A_PARIS(MARDI_29, 18, 0, 5));
    assert.equal(r.jour, MARDI_29);
    assert.deepEqual(m.badges(r), [], 'une demande déjà ouverte : aucun Pas de Côté');
    assert.deepEqual(await m.badgesEnBase(), []);
    // L'ancienne version sert la révélation de mardi : Paul touche « Finir ». Mercredi 10h, la nouvelle revient.
    await m.marquer('Paul', MARDI_29, 'fin');
    m.redemarrer(A_PARIS(MERCREDI_30, 10));
    await m.tour(A_PARIS(MERCREDI_30, 10, 5));
    // Le rattrapage écrit Le Pas de Côté de Léa (lundi a sa ligne), jamais celui de Paul (mardi n'en a pas).
    assert.deepEqual(await m.badgesEnBase(), [`${LUNDI_28} pas_de_cote Lea`]);
    assert.deepEqual(await m.badgesVus('Paul', A_PARIS(MERCREDI_30, 12)), ['l’écran de Lea : pas_de_cote', 'sous Lea : pas_de_cote']);
  });
});

describe('les jours des badges : un redémarrage autour de 18h', () => {
  let m: Monde;
  before(async () => { m = await monde(A_PARIS(LUNDI_28, 10)); });
  after(async () => { await m?.fin(); });

  test('redémarré à 17h50 : les badges du jour sont perdus (accepté) ; le lendemain, normalement', async () => {
    await m.tour(A_PARIS(LUNDI_28, 18, 0));
    m.redemarrer(A_PARIS(MARDI_29, 17, 50));
    await m.tour(A_PARIS(MARDI_29, 18, 0));
    assert.deepEqual(await m.joursNotes(), [LUNDI_28]);
    assert.deepEqual(m.badges(await m.revelation('Paul', A_PARIS(MARDI_29, 18, 5))), []);
    // Le rattrapage du mercredi matin écrit Le Pas de Côté de Léa (lundi a sa ligne), jamais celui de Paul (mardi).
    await m.tour(A_PARIS(MERCREDI_30, 4, 5));
    assert.deepEqual(await m.badgesEnBase(), [`${LUNDI_28} pas_de_cote Lea`]);
    await m.tour(A_PARIS(MERCREDI_30, 18, 0));
    assert.deepEqual(await m.joursNotes(), [LUNDI_28, MERCREDI_30]);
  });

  test('redémarré à 18h03, après la note du planificateur : la ligne du jour fait foi, les badges restent', async () => {
    // Le serveur démarré mardi à 17h50 a noté mercredi à 18h00 ; il redémarre à 18h03, avant toute lecture.
    m.redemarrer(A_PARIS(MERCREDI_30, 18, 3));
    assert.deepEqual(m.badges(await m.revelation('Omar', A_PARIS(MERCREDI_30, 18, 5))), ['pas_de_cote Omar']);
    assert.deepEqual(await m.badgesEnBase(), [`${LUNDI_28} pas_de_cote Lea`, `${MERCREDI_30} pas_de_cote Omar`]);
  });
});

describe('les jours des badges : démarré le dimanche 27 décembre à 17h50', () => {
  let m: Monde;
  before(async () => {
    m = await monde(A_PARIS(DIMANCHE_27, 17, 50));
    // Sami sans point cette semaine-là : Le Sans-Faute serait son seul titre du dimanche (ni Devin, ni Mystère, ni Fidèle,
    // ni surprise).
    await m.base.admin.query('UPDATE compte_semaine SET points = 0 WHERE semaine = $1 AND membre_id IN (SELECT id FROM membre WHERE joueur_id = $2)',
      [DIMANCHE_27, m.n('Sami').id]);
  });
  after(async () => { await m?.fin(); });

  test('ni badge le dimanche, ni « des titres ce soir » pour un Sans-Faute seul ; lundi, normalement', async () => {
    const attente = (garde: { demarrage: Date } | null) => creerCeQuiAttend({
      pool: m.base.module('jeu'), hasard: () => tirageDuServeur(m.s.config.secretSession), garde })(m.n('Sami').id, DIMANCHE_27);
    assert.equal((await attente(m.garde)).titresCeSoir, false);
    // Témoin, sans garde : Le Sans-Faute seul suffirait.
    assert.equal((await attente(null)).titresCeSoir, true);
    await m.tour(A_PARIS(DIMANCHE_27, 18, 0));
    const r = await m.revelation('Sami', A_PARIS(DIMANCHE_27, 18, 5));
    assert.equal(r.jour, DIMANCHE_27);
    assert.deepEqual(m.badges(r), []);
    await m.revelation('Sami', A_PARIS(DIMANCHE_27, 18, 15));
    await m.tour(A_PARIS(LUNDI_28, 4, 5));
    assert.deepEqual(await m.badgesEnBase(), []);
    assert.deepEqual(await m.joursNotes(), []);
    await m.tour(A_PARIS(LUNDI_28, 18, 0));
    assert.deepEqual(m.badges(await m.revelation('Lea', A_PARIS(LUNDI_28, 18, 5))), ['pas_de_cote Lea']);
  });
});

describe('les jours des badges : la règle, et la base qui la tient', () => {
  let base: BaseDeTest;
  before(async () => { base = await baseDeTest('roles'); });
  after(async () => { await base?.fin(); });

  test('le serveur du 18h : démarré avant 17h45 ce jour-là, ou un jour d’avant ; sans garde, toujours', async () => {
    assert.equal(serveurDu18h(MARDI_29, { demarrage: A_PARIS(MARDI_29, 17, 44, 59) }), true);
    assert.equal(serveurDu18h(MARDI_29, { demarrage: A_PARIS(MARDI_29, 17, 45) }), false);
    assert.equal(serveurDu18h(MARDI_29, { demarrage: A_PARIS(LUNDI_28, 20) }), true);
    assert.equal(serveurDu18h(MARDI_29, { demarrage: A_PARIS(MERCREDI_30, 10) }), false);
    await enTransaction(base.module('jeu'), {}, async (c) => {
      assert.equal(await badgesDuJour(c, MARDI_29, null), true);
      assert.equal(await badgesDuJour(c, MARDI_29, { demarrage: A_PARIS(MERCREDI_30, 10) }), false);
    });
  });

  test('principal.ts : l’ordre d’arrêt ferme la garde avant tout le reste (revue de la table, constat 2)', () => {
    // Le vrai processus ne peut pas le montrer : en ligne, son horloge est celle du système (ni accélérée ni sautée,
    // principal.ts), et un test ne peut pas le placer à 18h ; après l'ordre d'arrêt, il n'accepte plus de connexion.
    // L'effet de la garde fermée est tenu plus haut et plus bas ; son appel, ici, dans le code du démarrage.
    const source = readFileSync(join(import.meta.dirname, '..', '..', 'src', 'serveur', 'principal.ts'), 'utf8');
    const debut = source.lastIndexOf("process.on('SIGTERM', () => {");
    assert.ok(debut > 0);
    const corps = source.slice(debut).split('\n').slice(1).map((l) => l.trim()).filter((l) => l !== '' && !l.startsWith('//'));
    assert.equal(corps[0], 'fermerLaGarde(gardeDesBadges);');
    assert.ok(corps.slice(0, 8).includes('planificateur.arreter();'), 'le gestionnaire du serveur du jeu, pas celui du mode préparation');
    assert.equal(source.match(/gardeDesBadges: GardeDesBadges = /g)?.length, 1, 'une seule garde, celle des routes et du planificateur');
  });

  test('principal.ts : la garde prend son heure à l’écoute du port, avant le journal et le planificateur (revue de la table, remarque d)', () => {
    const source = readFileSync(join(import.meta.dirname, '..', '..', 'src', 'serveur', 'principal.ts'), 'utf8');
    const debut = source.indexOf('serveur.listen(config.port, () => {');
    assert.ok(debut > 0);
    const corps = source.slice(debut).split('\n').slice(1).map((l) => l.trim()).filter((l) => l !== '' && !l.startsWith('//'));
    assert.equal(corps[0], 'demarrerLaGarde(gardeDesBadges, horloge.maintenant());');
    assert.ok(corps.indexOf('coupure.demarrer();') > 0 && corps.indexOf('coupure.demarrer();') < 6, 'le planificateur démarre après, dans le même rappel');
  });

  test('demarrerLaGarde : l’heure de l’écoute, jamais plus tôt ; une garde fermée le reste ; sans garde, rien', () => {
    const garde: NonNullable<GardeDesBadges> = { demarrage: A_PARIS(MARDI_29, 17, 44) };
    demarrerLaGarde(garde, A_PARIS(MARDI_29, 17, 46));
    assert.equal(garde.demarrage.getTime(), A_PARIS(MARDI_29, 17, 46).getTime());
    assert.equal(serveurDu18h(MARDI_29, garde), false, 'l’écoute après 17h45 : pas le serveur du 18h');
    demarrerLaGarde(garde, A_PARIS(MARDI_29, 17, 40));
    assert.equal(garde.demarrage.getTime(), A_PARIS(MARDI_29, 17, 46).getTime(), 'jamais plus tôt');
    fermerLaGarde(garde);
    demarrerLaGarde(garde, A_PARIS(MARDI_29, 17, 50));
    assert.deepEqual([garde.fermee, garde.demarrage.getTime()], [true, A_PARIS(MARDI_29, 17, 46).getTime()], 'fermée, elle le reste');
    demarrerLaGarde(null, A_PARIS(MARDI_29, 17, 50));
  });

  test('la note : après 18h seulement, une fois par jour, sous le ménage ; la base refuse une ligne écrite d’avance, ou par le jeu', async () => {
    const noter = creerNoteDuJourDesBadges({ pool: base.module('menage'), garde: { demarrage: A_PARIS(MARDI_29, 10) } });
    assert.equal(await noter(A_PARIS(MARDI_29, 17, 59, 59)), false, 'avant 18h : le jour de lundi, que ce serveur n’a pas servi');
    assert.equal(await noter(A_PARIS(MARDI_29, 18, 0)), true);
    assert.equal(await noter(A_PARIS(MARDI_29, 18, 1)), false, 'une fois par jour');
    assert.deepEqual((await base.admin.query<{ j: string }>('SELECT jour::text AS j FROM jour_des_badges')).rows, [{ j: MARDI_29 }]);
    // La base : jamais avant 18h ce jour-là, à l'heure déclarée ; jamais par le jeu.
    await assert.rejects(enTransaction(base.module('menage'), { instant: A_PARIS(MERCREDI_30, 17, 59) }, (c) =>
      c.query('INSERT INTO jour_des_badges (jour) VALUES ($1)', [MERCREDI_30])), /row-level security/);
    await assert.rejects(enTransaction(base.module('jeu'), { instant: A_PARIS(MERCREDI_30, 18, 5) }, (c) =>
      c.query('INSERT INTO jour_des_badges (jour) VALUES ($1)', [MERCREDI_30])), /permission denied|row-level security/);
    await enTransaction(base.module('jeu'), {}, async (c) => {
      assert.equal(await badgesDuJour(c, MARDI_29, { demarrage: A_PARIS(MERCREDI_30, 10) }), true, 'la ligne fait foi pour un serveur redémarré');
    });
  });

  test('la garde fermée (l’ordre d’arrêt) : plus de serveur du 18h ; seule la ligne écrite avant fait foi ; la note n’écrit plus rien', async () => {
    const garde: NonNullable<GardeDesBadges> = { demarrage: A_PARIS(LUNDI_28, 10) };
    assert.equal(serveurDu18h(MERCREDI_30, garde), true);
    fermerLaGarde(garde);
    fermerLaGarde(null);
    assert.equal(serveurDu18h(MERCREDI_30, garde), false);
    assert.equal(await creerNoteDuJourDesBadges({ pool: base.module('menage'), garde })(A_PARIS(MERCREDI_30, 18, 0)), false);
    assert.deepEqual((await base.admin.query<{ j: string }>('SELECT jour::text AS j FROM jour_des_badges ORDER BY 1')).rows, [{ j: MARDI_29 }]);
    await enTransaction(base.module('jeu'), {}, async (c) => {
      assert.equal(await badgesDuJour(c, MARDI_29, garde), true, 'mardi : sa ligne, écrite avant');
      assert.equal(await badgesDuJour(c, MERCREDI_30, garde), false, 'mercredi : ni la garde, ni la ligne');
    });
  });

  test('la borne haute : seul le dernier jour clos s’inscrit ; un jeu coupé à 18h, rouvert le lendemain avant 18h, note encore son jour (revue de la table, constat 5)', async () => {
    const [J, J1, K, K1] = ['2027-02-01', '2027-02-02', '2027-02-03', '2027-02-04'];
    const inscrire = (jour: string, instant: Date) => enTransaction(base.module('menage'), { instant }, (c) =>
      c.query('INSERT INTO jour_des_badges (jour) VALUES ($1)', [jour]));
    const lus = async (de: string) => (await base.admin.query<{ j: string }>('SELECT jour::text AS j FROM jour_des_badges WHERE jour >= $1 ORDER BY 1', [de])).rows.map((l) => l.j);
    await assert.rejects(inscrire('2020-01-01', A_PARIS(J, 18, 5)), /row-level security/, 'un jour ancien');
    await assert.rejects(inscrire(J, A_PARIS(J1, 18, 0)), /row-level security/, 'au 18h suivant');
    await inscrire(K, A_PARIS(K1, 17, 59, 59));
    assert.deepEqual(await lus(J), [K], 'jusqu’à la dernière seconde avant le 18h suivant');
    // Le jeu coupé avant le tour de 18h du lundi 1er février (le planificateur arrêté), rouvert le mardi à 17h40 : son
    // premier tour note le lundi, dont la révélation est encore en cours.
    const horloge = horlogeReglable(A_PARIS(J, 17, 50));
    const jamais: Minuteur = { attendre: () => ({ annuler() {} }) };
    const p = creerPlanificateur({ pools: { envoi: base.module('envoi'), menage: base.module('menage') }, envoyeur: null, horloge,
      journal: creerJournal(() => {}), minuteur: jamais,
      jourDesBadges: creerNoteDuJourDesBadges({ pool: base.module('menage'), garde: { demarrage: A_PARIS(J, 10) } }) });
    p.demarrer();
    p.arreter();
    horloge.regler(A_PARIS(J1, 17, 40));
    p.demarrer();
    const t0 = Date.now();
    while (!(await lus(J)).includes(J) && Date.now() - t0 < 10_000) await new Promise((r) => setTimeout(r, 20));
    p.arreter();
    assert.deepEqual(await lus(J), [J, K]);
  });
});

describe('les jours des badges : la règle de la base en mode « repli », celui de la mise en ligne (revue de la table, remarque a)', () => {
  let base: BaseDeTest;
  before(async () => { base = await baseDeTest('repli'); });
  after(async () => { await base?.fin(); });

  test('écrite par le ménage seul, à partir de 18h et avant le 18h suivant ; lue par le jeu et le ménage seuls ; jamais changée ni effacée', async () => {
    const MODULES = ['jeu', 'comptes', 'envoi', 'menage', 'proprietaire'] as const;
    const inscrire = (module: (typeof MODULES)[number], jour: string, instant: Date) => enTransaction(base.module(module), { instant }, (c) =>
      c.query('INSERT INTO jour_des_badges (jour) VALUES ($1)', [jour]));
    await assert.rejects(inscrire('menage', MARDI_29, A_PARIS(MARDI_29, 17, 59, 59)), /row-level security/, 'avant 18h');
    await assert.rejects(inscrire('menage', MARDI_29, A_PARIS(MERCREDI_30, 18, 0)), /row-level security/, 'au 18h suivant');
    await assert.rejects(inscrire('menage', '2020-01-01', A_PARIS(MARDI_29, 18, 5)), /row-level security/, 'un jour ancien');
    for (const autre of MODULES.filter((x) => x !== 'menage')) {
      await assert.rejects(inscrire(autre, MARDI_29, A_PARIS(MARDI_29, 18, 5)), /row-level security/, autre);
    }
    await inscrire('menage', MARDI_29, A_PARIS(MARDI_29, 18, 0));
    for (const module of MODULES) {
      const r = await enTransaction(base.module(module), {}, (c) => c.query('SELECT jour FROM jour_des_badges'));
      assert.equal(r.rowCount, module === 'jeu' || module === 'menage' ? 1 : 0, module);
      const u = await enTransaction(base.module(module), { instant: A_PARIS(MARDI_29, 18, 5) }, (c) => c.query('UPDATE jour_des_badges SET jour = jour - 1'));
      const e = await enTransaction(base.module(module), {}, (c) => c.query('DELETE FROM jour_des_badges'));
      assert.deepEqual([u.rowCount, e.rowCount], [0, 0], `${module} : ni changée ni effacée`);
    }
    assert.deepEqual((await base.admin.query<{ j: string }>('SELECT jour::text AS j FROM jour_des_badges')).rows, [{ j: MARDI_29 }]);
    // `badgesDuJour` au nom du jeu : la ligne fait foi. Au nom d'un autre module, faux sans erreur (remarque c : son
    // en-tête le dit ; aucun appel d'aujourd'hui ne passe par un autre module).
    const garde = { demarrage: A_PARIS(MERCREDI_30, 10) };
    assert.equal(await enTransaction(base.module('jeu'), {}, (c) => badgesDuJour(c, MARDI_29, garde)), true);
    assert.equal(await enTransaction(base.module('comptes'), {}, (c) => badgesDuJour(c, MARDI_29, garde)), false);
  });
});

describe('les jours des badges : le vrai démarrage dit au journal si la garde est en place (revue de la table, constat 4)', () => {
  /** `node src/serveur/principal.ts`, sur une base neuve qu'il installe lui-même, jusqu'à « pret » ; puis l'ordre d'arrêt.
   *  Rend les lignes du journal. */
  async function demarrerLeVrai(reglages: Record<string, string>) {
    const racine = creerPool(urlDeTest(), {}, { max: 1 });
    await racine.query(`DO $$ BEGIN
      IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = '${PROPRIETAIRE_DE_TEST}') THEN
        CREATE ROLE ${PROPRIETAIRE_DE_TEST} LOGIN CREATEROLE NOSUPERUSER NOBYPASSRLS;
      END IF; END $$`);
    const nom = `garde_${randomBytes(5).toString('hex')}`;
    await racine.query(`CREATE DATABASE ${nom} OWNER ${PROPRIETAIRE_DE_TEST}`);
    const u = new URL(urlDeTest());
    u.pathname = `/${nom}`;
    u.username = PROPRIETAIRE_DE_TEST;
    u.password = '';
    const cle = () => randomBytes(32).toString('base64url');
    const enfant = spawn(process.execPath, [join(import.meta.dirname, '..', '..', 'src', 'serveur', 'principal.ts')], {
      cwd: join(import.meta.dirname, '..', '..'), stdio: ['ignore', 'pipe', 'pipe'],
      env: { PATH: process.env.PATH ?? '', DATABASE_URL: u.toString(), PORT: '0', SECRET_SESSION: cle(), CLE_REPONSES: cle(), CLE_IDENTITES: cle(), ...reglages },
    });
    let sortie = '';
    enfant.stdout.on('data', (m: Buffer) => { sortie += m.toString('utf8'); });
    enfant.stderr.on('data', (m: Buffer) => { sortie += m.toString('utf8'); });
    try {
      const debut = Date.now();
      while (!sortie.includes('"detail":"pret"') && enfant.exitCode === null && Date.now() - debut < 60_000) await new Promise((r) => setTimeout(r, 50));
      assert.ok(sortie.includes('"detail":"pret"'), sortie);
      return sortie.split('\n').filter((l) => l.trim() !== '').map((l) => JSON.parse(l) as { evenement?: string; detail?: string; nombre?: number });
    } finally {
      if (enfant.exitCode === null) {
        const fini = new Promise((r) => enfant.once('exit', r));
        enfant.kill('SIGTERM');
        await fini;
      }
      await racine.query(`DROP DATABASE ${nom} WITH (FORCE)`);
      await racine.end();
    }
  }

  test('en ligne, « garde des badges » à 1 ; en local, à 0 ; une fois, avant « pret »', async () => {
    const cas = [['en ligne', { CONTAINER: 'web-1', ADRESSE_PUBLIQUE: 'https://elenchos.exemple.invalid' }, 1], ['en local', {}, 0]] as const;
    for (const [mode, reglages, nombre] of cas) {
      const lignes = await demarrerLeVrai(reglages);
      assert.deepEqual(lignes.filter((l) => l.detail === 'garde des badges'), [{ evenement: 'demarrage', detail: 'garde des badges', nombre }], mode);
      assert.ok(lignes.findIndex((l) => l.detail === 'garde des badges') < lignes.findIndex((l) => l.detail === 'pret'), mode);
    }
  });
});
